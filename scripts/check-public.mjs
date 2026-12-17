import assert from 'node:assert/strict'
import {setTimeout as pause} from 'node:timers/promises'
import {execFileSync} from 'node:child_process'
const origin='https://pyte.vercel.app'
let ok=false
for(let i=0;i<15;i++){
 try{
   const r=await fetch(origin+'/',{signal:AbortSignal.timeout(9000),redirect:'error'})
   const html=await r.text()
   console.log('GET /',r.status,html.includes('id="pyte-data"')?'local':'anterior')
   if(r.ok&&html.includes('book:9788535902778')){ok=true;break}
 }catch{console.log('Aguardando a publicação')}
 await pause(5500)
}
assert.ok(ok,'A publicação não carregou o Pyte local.')
for(const path of ['/app.js','/domain.js','/local.js','/film.js','/app.css','/api/catalog']){
 const r=await fetch(origin+path,{signal:AbortSignal.timeout(15000),redirect:'error'})
 console.log('GET',path,r.status,r.headers.get('content-type'))
 assert.equal(r.status,200)
 if(path==='/api/catalog')assert.ok((await r.json()).length>=1431)
}
const body=execFileSync('google-chrome',['--headless','--disable-gpu','--disable-background-networking','--virtual-time-budget=7500','--dump-dom',origin+'/'],{encoding:'utf8',timeout:40000,maxBuffer:4000000,stdio:['ignore','pipe','inherit']})
const main=body.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1]||''
console.log('Interface',main.length,'caracteres')
assert.ok(main.includes('catalogSearch')&&main.includes('movie:dune2')&&main.includes('movie:tmdb598')&&main.includes('book:9788535902778'),'Confira o carregamento da página.')
