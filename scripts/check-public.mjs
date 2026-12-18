import assert from 'node:assert/strict'
import {setTimeout as pause} from 'node:timers/promises'
import {execFileSync} from 'node:child_process'
const origin='https://pyte.vercel.app'
let ok=false
for(let i=0;i<38;i++){
 try{
   const r=await fetch(origin+'/',{signal:AbortSignal.timeout(9000),redirect:'error'})
   const html=await r.text()
   console.log('GET /',r.status,html.includes('id="pyte-data"')?'local':'anterior')
   if(r.ok&&html.includes('data-search="v3"')&&html.includes('Dando uma olhada…')&&html.includes('openingLook')){
    const meta=await fetch(origin+'/api/search?stats=1',{signal:AbortSignal.timeout(9000)})
    if(meta.ok){
      const stats=await meta.json()
      console.log('Index production',JSON.stringify(stats))
      if(stats.movie>900000&&stats.game>100000){ok=true;break}
    }else console.log('GET stats',meta.status)
   }
 }catch{console.log('Aguardando a publicação')}
 await pause(4500)
}
assert.ok(ok,'A publicação não carregou o Pyte local.')
for(const path of ['/app.js','/domain.js','/local.js','/film.js','/app.css','/episodes.json','/shelf-book.json','/api/catalog']){
 const r=await fetch(origin+path,{signal:AbortSignal.timeout(15000),redirect:'error'})
 console.log('GET',path,r.status,r.headers.get('content-type'))
 assert.equal(r.status,200)
 if(path==='/api/catalog')assert.ok((await r.json()).length>=1431)
}
const body=execFileSync('google-chrome',['--headless','--disable-gpu','--disable-background-networking','--virtual-time-budget=7500','--dump-dom',origin+'/'],{encoding:'utf8',timeout:40000,maxBuffer:4000000,stdio:['ignore','pipe','inherit']})
const main=body.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1]||''
console.log('Interface',main.length,'caracteres')
assert.ok(main.includes('catalogSearch')&&main.includes('movie:dune2')&&main.includes('movie:tmdb598')&&main.includes('book:9788535902778'),'Confira o carregamento da página.')

for(const [q,type] of [['Oppenheimer','movie'],['Stardew Valley','game'],['Frankenstein','book']]){
 const r=await fetch(origin+'/api/search?'+new URLSearchParams({q,type}),{signal:AbortSignal.timeout(18000)})
 const data=await r.json()
 console.log('Lookup production',type,r.status,data.items?.length,JSON.stringify(data).length)
 assert.ok(data.items.some(m=>m.type===type))
}
const page=await fetch(origin+'/api/search?mode=browse&type=movie&page=2')
const batch=await page.json()
assert.ok(batch.more&&batch.items.length===24)
console.log('Lookup production browse',page.status,batch.items.length)
const lib=await fetch(origin+'/api/search?source=library&type=book&q=Kindred+Octavia+Butler',{signal:AbortSignal.timeout(18000)})
console.log('Lookup production Open Library',lib.status,(await lib.json()).items?.length)
