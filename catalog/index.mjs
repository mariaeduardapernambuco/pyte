import {gunzipSync,gzipSync} from 'node:zlib'
import {mkdirSync,writeFileSync} from 'node:fs'
import {normalize} from './normalize.mjs'
import {createInterface} from 'node:readline'
import {Readable} from 'node:stream'
import {createGunzip} from 'node:zlib'
const out=process.argv[2]||'.catalog'
mkdirSync(out,{recursive:true})
const stats={date:new Date().toISOString().slice(0,10)}
async function metadata(){
 const r=await resource('https://raw.githubusercontent.com/meilisearch/datasets/main/datasets/movies/movies.json')
 const rows=await r.json()
 const out={}
 for(const m of rows){
  if(!Number.isSafeInteger(m.id)||!/^https:\/\/image\.tmdb\.org\/t\/p\/w\d+\/[\w.-]+$/.test(m.poster))continue
  out[m.id]=[clean(m.title),m.release_date?String(new Date(m.release_date*1000).getUTCFullYear()):'',m.poster,clean(m.overview)]
 }
 writeFileSync(outDir+'/details.gz',gzipSync(JSON.stringify(out),{level:4}))
 console.log('Index posters',Object.keys(out).length)
}
const outDir=out
const clean=x=>String(x||'').replace(/[\x00-\x1F\x7F]+/g,' ').replace(/\s+/g,' ').trim().slice(0,225)
const ignored=/\b(hentai|porn(?:o|hub)?|nsfw|xxx|sex(?:ual)?|erotic|adult only|playtest|dedicated server|soundtrack|server tool|test server|beta test)\b/i
const save=(type,rows)=>{
 // Byte offsets allow direct access to any page without scanning preceding records.
 const offsets=Buffer.alloc(4*Math.ceil(rows.length/24))
 let offset=0
 for(let i=0;i<rows.length;i++){
   if(i%24===0)offsets.writeUInt32LE(offset,i/24*4)
   offset+=Buffer.byteLength(rows[i])+1
 }
 writeFileSync(out+'/'+type+'.offsets',offsets)
 const zip=gzipSync(rows.join('\n')+'\n',{level:4})
 writeFileSync(out+'/'+type+'.gz',zip)
 stats[type]=rows.length
 console.log('Index',type,rows.length,zip.length)
}
async function resource(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(45000),headers:{'User-Agent':'Pyte-Catalog/2 (+https://github.com/mariaeduardapernambuco/pyte)'}})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r
}
async function movies(){
 for(let offset=1;offset<=2;offset++){
  try{
   const [year,month,day]=new Date(Date.now()-offset*86400000).toISOString().slice(0,10).split('-')
   const date=month+'_'+day+'_'+year
   const r=await resource('https://files.tmdb.org/p/exports/movie_ids_'+date+'.json.gz')
   const lines=createInterface({input:Readable.fromWeb(r.body).pipe(createGunzip()),crlfDelay:Infinity})
   const buckets=Array.from({length:65},()=>[])
   let count=0
   for await(const line of lines){
    if(!line.trim())continue
    const m=JSON.parse(line)
    
    if(m.adult||m.video||!Number.isSafeInteger(m.id))continue
    const title=clean(m.original_title||m.title)
    if(!title||ignored.test(title))continue
    const key=normalize(title)
    if(!key)continue
    const bucket=Math.min(64,Math.max(0,Math.floor(8*Math.log2(1+(+m.popularity||0)))))
    buckets[bucket].push(key+'\t'+m.id+'\t'+title)
    count++
   }
   if(count<500000)throw Error('Incomplete export '+count)
   stats.tmdb=date
   save('movie',buckets.reverse().flat())
   return
  }catch(e){console.log('Index TMDB',e.cause?.code||e.message)}
 }
}
async function games(){
 const rows=await (await resource('https://raw.githubusercontent.com/Austrum-lab/steam-appdb/master/data/game.json')).json()
 const result=[]
 for(const item of rows){
   const id=Number(item.appid),title=clean(item.name)
   if(!Number.isSafeInteger(id)||id<=0||!title||ignored.test(title)||!normalize(title)||/^Steam (App|Sub) \d+/i.test(title))continue
   result.push(normalize(title)+'\t'+id+'\t'+title)
 }
 save('game',result)
}
function csv(line){
 const fields=[]
 let quoted=false,value=''
 for(let i=0;i<line.length;i++){
   const char=line[i]
   if(char==='"'){
    if(quoted&&line[i+1]==='"'){value+='"';i++}
    else quoted=!quoted
   }else if(!quoted&&char===','){fields.push(value);value=''}
   else value+=char
 }
 return [...fields,value]
}
async function books(){
 const r=await resource('https://www.gutenberg.org/cache/epub/feeds/pg_catalog.csv.gz')
 const data=gunzipSync(await r.arrayBuffer(),{maxOutputLength:64000000}).toString('utf8').split(/\r?\n/)
 const rows=[]
 console.log('Index Gutenberg fields',data.shift().slice(0,180))
 for(const line of data){
  const [id,kind,,name,lang,by]=csv(line)
  if(!/^\d+$/.test(id)||kind!=='Text'||!name||!by||ignored.test(name))continue
  const title=clean(name),author=clean(by.split(';')[0].replace(/,? \d{3,4}-.*/,'').split(', ').reverse().join(' '))
  if(!author||!normalize(title))continue
  rows.push(normalize(title)+' '+normalize(author)+'\t'+id+'\t'+title+'\t'+author+'\t'+clean(lang).slice(0,2))
 }
 save('book',rows)
}
await Promise.all([movies,games,books,metadata].map(async run=>{
 try{await run()}catch(e){console.log('Index unavailable',run.name,e.cause?.code||e.message)}
}))
writeFileSync(out+'/stats.json',JSON.stringify(stats))
console.log('Index ready',JSON.stringify(stats))
