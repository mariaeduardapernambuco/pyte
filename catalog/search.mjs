import {gunzipSync} from 'node:zlib'
import {readFileSync,existsSync} from 'node:fs'
import {normalize} from './normalize.mjs'
const base=new URL('./',import.meta.url)
const dir=existsSync(new URL('stats.json',base))?base:new URL('../.catalog/',base)
const file=name=>new URL(name,dir)
const data=name=>JSON.parse(readFileSync(file(name),'utf8'))
const stats=existsSync(file('stats.json'))?data('stats.json'):{}
const selection=existsSync(file('selection.json'))?data('selection.json'):[]
const cache=new Map()
const size=24
function table(kind){
 if(!cache.has(kind)){
   const path=file(kind+'.gz')
   cache.set(kind,existsSync(path)?gunzipSync(readFileSync(path)):Buffer.alloc(0))
 }
 return cache.get(kind)
}
let details
function record(type,fields){
 const [,id,title,author,language]=fields
 if(!/^\d+$/.test(id)||!title)return
 const item={id:type+':'+id,type,title,creator:'',year:'',total:0,cover:'',codes:[],genres:[]}
 if(type==='game')return {...item,source:'Steam',total:100,codes:['Steam:'+id],
    link:'https://store.steampowered.com/app/'+id+'/',cover:'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+id+'/library_600x900.jpg'}
 if(type==='book')return {...item,id:'book:pg'+id,creator:author,source:'Project Gutenberg',link:'https://www.gutenberg.org/ebooks/'+id,
    languages:[({pt:'por',en:'eng',fr:'fre',es:'spa',de:'ger'})[language]||language],formats:['ebook'],codes:['PG:'+id]}
 details??=existsSync(file('details.gz'))?JSON.parse(table('details').toString()):{}
 const [alias,year,cover,about]=details[id]||[]
 return {...item,id:'movie:tmdb'+id,title:alias||title,alias:title,year:year||'',cover:cover||'',about:about||'',
   source:'TMDB',codes:['TMDB:'+id],link:'https://www.themoviedb.org/movie/'+id,
   film:{tmdb:+id,summarySource:'TMDB',watch:'https://www.justwatch.com/br/busca?q='+encodeURIComponent(alias||title)}}
}
// Search compressed sources only on demand. Never deserialize the full title list.
function matches(type,term,code,author,limit){
 const full=table(type)
 if(!full.length)return []
 const result=[[],[],[]],needle=Buffer.from(code?'\t'+term+'\t':term)
 let pos=0,examined=0
 while(pos<full.length){
   const hit=full.indexOf(needle,pos)
   if(hit<0)break
   const start=full.lastIndexOf(10,hit)+1,end=full.indexOf(10,hit)
   if(end<0)break
   pos=end+1
   if(!code&&hit>=full.indexOf(9,start))continue
   const fields=full.toString('utf8',start,end).split('\t')
   if(code&&fields[1]!==term)continue
   const name=normalize(author?fields[3]:fields[2])
   if(!code&&!name.includes(term)&&!(!author&&type==='book'&&fields[0].includes(term)))continue
   const rank=code||name===term?0:name.startsWith(term+' ')?1:2
   if(result[rank].length<limit)result[rank].push(fields)
   if(code||result[0].length>=limit||++examined>=Math.max(2500,limit*6))break
 }
 return result.flat().slice(0,limit).map(row=>record(type,row)).filter(Boolean)
}
const stamp=m=>m.type+':'+normalize(m.title)+'|'+(m.year||'')
function combine(items,limit){
 const seen=new Set(),output=[]
 for(const m of items){
   if(!m||seen.has(m.id))continue
   const ids=[m.id,...(m.codes||[]).map(k=>m.type+':'+k)]
   if(m.year)ids.push(stamp(m))
   if(ids.some(k=>seen.has(k)))continue
   ids.forEach(k=>seen.add(k))
   output.push(m)
   if(output.length>=limit)break
 }
 return output
}
const selected=selection.map(m=>({m,title:normalize(m.title),author:normalize(m.creator),keys:normalize([m.title,m.creator,m.alias].join(' '))}))
function queryIndex(q,type,mode,page){
 const term=normalize(q)
 const key=mode==='code'?q:''
 const kind=key.match(/^(TMDB|Steam|PG):(\d{1,10})$/)
 const author=mode==='author'
 const limit=(page+1)*size+1
 const initial=selected.filter(({m,author:creator,keys})=>(type==='all'||type===m.type)&&
   (key?m.codes?.includes(key)||m.id===key:author?creator.includes(term):keys.includes(term)))
   .map(({m})=>m)
 const sources=['movie','game','book'].filter(k=>(type==='all'||k===type)&&(!author||k==='book')&&
   (!key||kind&&({TMDB:'movie',Steam:'game',PG:'book'})[kind[1]]===k))
 const groups=sources.map(k=>matches(k,kind?.[2]||term,!!kind,author,limit+initial.length))
 const hits=initial.slice()
 for(let n=0;n<Math.max(0,...groups.map(g=>g.length));n++)for(const group of groups)if(group[n])hits.push(group[n])
 const score=m=>{
   const name=normalize(author?m.creator:m.title)
   return name===term?0:name.startsWith(term+' ')?1:name.includes(term)?2:3
 }
 if(!key)hits.sort((a,b)=>score(a)-score(b))
 const items=combine(hits,limit)
 return {items:items.slice(page*size,limit-1),more:items.length===limit}
}
const safe=x=>String(x||'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,200)
const booksCache=new Map()
let nextCall=0
async function library(q,type,mode,page){
 const params=new URLSearchParams({limit:String(size),page:String(page+1),lang:'pt',fields:'key,title,subtitle,author_name,first_publish_year,cover_i,language,number_of_pages_median,isbn,subject,format'})
 if(mode==='code'&&/^ISBN:\d{13}$/.test(q))params.set('isbn',q.slice(5))
 else if(mode==='code'&&/^OL\d+W$/.test(q))params.set('q','key:/works/'+q)
 else if(mode==='code')return {items:[],more:false}
 else params.set(mode==='author'?'author':'q',normalize(q))
 const key=type+params.toString()
 if(booksCache.get(key)?.until>Date.now())return booksCache.get(key).payload
 if(Date.now()<nextCall)throw Error('Intervalo de consulta')
 nextCall=Date.now()+1100
 const r=await fetch('https://openlibrary.org/search.json?'+params,{headers:{'user-agent':'Pyte/2.0 (+https://github.com/mariaeduardapernambuco/pyte)'},signal:AbortSignal.timeout(6500),redirect:'error'})
 if(!r.ok)throw Error('Biblioteca indisponível')
 const body=await r.json(),items=[]
 for(const d of body.docs){
  const ol=d.key?.match(/^\/works\/(OL\d+W)$/)?.[1]
  const title=safe(d.title)
  if(!ol||!title||!d.author_name?.length)continue
  const tags=normalize([title,d.subtitle,...(d.format||[])].join(' '))
  if(/\b(sketch ?books?|cadernos?|notebooks?|journals?|papelaria|stationery|blank books?|planners?|canetas?|pens?|pencils?|stickers?|agendas?|calendars?|calendarios?|memo pads?|coloring books?|puzzle books?|postcards?)\b/.test(tags))continue
  const comic=/\b(graphic novels?|comic books?|comics|manga|quadrinhos|gibis?)\b/.test(normalize([title,...(d.subject||[]).slice(0,35)].join(' ')))
  if(type==='comic'&&!comic)continue
  const category=comic?'comic':'book'
  const isbn=(d.isbn||[]).filter(x=>/^97[89]\d{10}$/.test(x)).slice(0,6)
  const codes=[ol,...isbn.map(x=>'ISBN:'+x)]
  if(mode==='code'&&q.startsWith('ISBN:')&&!codes.includes(q))codes.push(q)
  items.push({id:category+':'+ol,type:category,title,creator:safe(d.author_name.slice(0,4).join(', ')),year:safe(d.first_publish_year).slice(0,4),
    total:Number.isSafeInteger(d.number_of_pages_median)&&d.number_of_pages_median<100000?d.number_of_pages_median:0,
    cover:Number.isSafeInteger(d.cover_i)?'https://covers.openlibrary.org/b/id/'+d.cover_i+'-M.jpg':'',
    source:'Open Library',link:'https://openlibrary.org/works/'+ol,codes,languages:(d.language||[]).slice(0,15).map(safe),
    genres:comic?['Quadrinhos']:[],formats:(d.format||[]).slice(0,4).map(safe)})
 }
 const payload={items,more:body.numFound>(page+1)*size}
 if(booksCache.size>=50)booksCache.delete(booksCache.keys().next().value)
 booksCache.set(key,{payload,until:Date.now()+3600000})
 return payload
}
function browse(type,page){
 if(!['movie','game','book'].includes(type)||!Number.isSafeInteger(page)||page<0||page*size>=(stats[type]||0))return {items:[],more:false}
 const key=type+'.offsets'
 if(!cache.has(key))cache.set(key,readFileSync(file(key)))
 const offsets=cache.get(key),content=table(type)
 const start=offsets.readUInt32LE(page*4)
 const more=(page+1)*4<offsets.length
 const end=more?offsets.readUInt32LE((page+1)*4):content.length
 const items=content.toString('utf8',start,end-1).split('\n').map(line=>record(type,line.split('\t'))).filter(Boolean)
 return {items,more}
}
export async function search(params){
 if(params.get('stats')==='1')return stats
 const type=params.get('type')||'all',mode=params.get('mode')||'title',page=Number(params.get('page')||0)
 if(mode==='browse')return browse(type,page)
 const q=params.get('q')?.trim()||''
 if(!['movie','game','book','comic','series','anime','manhwa','board','novel','all'].includes(type)||
    !['title','author','code'].includes(mode)||q.length>100||!normalize(q)||!Number.isSafeInteger(page)||page<0||page>=100) return {items:[],more:false}
 if(params.get('source')==='library')return library(q,type,mode,page)
 return queryIndex(q,type,mode,page)
}
export default async function handler(req,res){
 const reply=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private,max-age=0','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))}
 if(req.method!=='GET'||req.url.length>1200)return reply(400,{error:'Consulta inválida.'})
 try{
   const params=new URL(req.url,'https://pyte.vercel.app').searchParams
   return reply(200,await search(params))
 }catch{return reply(503,{error:'Fonte temporariamente indisponível.'})}
}
