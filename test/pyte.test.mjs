import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {setTimeout as sleep} from 'node:timers/promises'
import {DatabaseSync} from 'node:sqlite'
import {tally} from '../public/film.js'
import {validateEntry} from '../domain.mjs'

test('O gráfico conta uma vez cada perfil e exclui a própria nota',()=>{
 const review=rating=>({media:{id:'a'},rating})
 const profiles=[{handle:'eu',reviews:[review(5)]},{handle:'ana',reviews:[review(10)]},
 {handle:'ana',reviews:[review(8)]},{handle:'bia',history:[review(6)]},{handle:'caio',example:true,reviews:[review(1)]}]
 const result=tally(profiles,'a','eu')
 assert.equal(result.total,2)
 assert.equal(result.mean,4)
 assert.equal(result.counts[9],1)
})

test('Validação de notas, datas e dados manuais',()=>{
 const media={id:'comic:123',title:'HQ',type:'comic',link:'invalid',cover:'invalid'}
 const base={media,date:'2026-12-15',rating:7}
 const entry=patch=>validateEntry({...base,...patch},new Map())
 for(const status of ['want','paused','active'])assert.throws(()=>entry({status}),{http:400})
 for(const status of ['done','dropped'])assert.equal(entry({status}).media.cover,'')
 assert.throws(()=>entry({status:'done',date:'2026-02-31'}),{http:400})
 assert.throws(()=>entry({status:'done',rating:11}),{http:400})
})

test('Servidor, SQLite, permissões e sessões', {timeout:60000}, async t=>{
 const temp=await mkdtemp(join(tmpdir(),'pyte-test-'))
 const port='38192',origin='http://127.0.0.1:'+port
 let child
 async function stop(){
   if(!child||child.exitCode!==null||child.signalCode!==null)return
   const exit=once(child,'exit')
   child.kill()
   await exit
 }
 t.after(async()=>{await stop();await rm(temp,{recursive:true,force:true})})
 async function start(){
   child=spawn(process.execPath,['server.mjs'],{stdio:'inherit',env:{...process.env,
     NODE_ENV:'test',PUBLIC_ORIGIN:origin,HOST:'127.0.0.1',DATA_DIR:temp,PORT:port,OMDB_KEY:'',TMDB_TOKEN:''}})
   for(let n=0;n<100;n++){
     await sleep(50)
     if(child.exitCode!==null)throw Error('Servidor interrompido')
     try{if((await fetch(origin+'/health')).ok)return}catch{}
   }
   throw Error('Tempo esgotado')
 }
 await start()
 function client(){
   let cookie=''
   return async (path,method='GET',body,status=200,headers={})=>{
     const res=await fetch(origin+'/api/'+path,{method,headers:{cookie,origin,'X-Pyte':'1','Content-Type':'application/json',...headers},
       body:body===undefined?undefined:JSON.stringify(body)})
     const data=await res.json()
     assert.equal(res.status,status,method+' '+path+' '+(data.error||''))
     const set=res.headers.get('set-cookie')
     if(set){
       assert.match(set,/HttpOnly/)
       assert.match(set,/SameSite=Lax/)
       cookie=set.split(';')[0]
     }
     return data
   }
 }
 const a=client(),b=client(),guest=client()
 const res=await fetch(origin+'/')
 assert.equal(res.status,200)
 assert.match(res.headers.get('content-security-policy'),/frame-ancestors 'none'/)
 assert.match(await res.text(),/app\.js/)
 for(const path of ['/.env','/db/catalog.sql','/server.mjs','/data/pyte.sqlite']){
   assert.equal((await fetch(origin+path)).status,404)
 }
 const catalog=await guest('catalog')
 assert.ok(catalog.length>=1431)
 assert.equal(new Set(catalog.map(m=>m.id)).size,catalog.length)
 assert.equal(new Set(catalog.map(m=>m.type)).size,9)
 for(const m of catalog){
   assert.ok(m.cover.startsWith('https://'))
   assert.equal(validateEntry({media:m,status:'want',date:'2026-12-17'},new Map([[m.id,m]])).media.id,m.id)
 }
 assert.ok(catalog.find(m=>m.id==='book:9788535902778').creator.includes('Machado de Assis'))
 const movies=catalog.filter(m=>m.type==='movie')
 assert.ok(movies.length>=81)
 assert.equal(movies.filter(m=>m.film.score).length,5)
 for(const m of movies){
   const movie=await guest('movie/'+encodeURIComponent(m.id))
   assert.ok(movie.summary&&movie.imdb&&movie.tmdb&&movie.watch)
 }
 const media=movies[0],id=media.id
 const account=handle=>({handle,name:handle,email:handle+'@example.test',password:randomUUID()})
 const first=account('alpha'),second=account('bravo')
 await guest('signup','POST',first,403,{origin:'https://example.invalid'})
 await guest('signup','POST',first,415,{'X-Pyte':''})
 await guest('entry','PUT',{},401)
 await a('signup','POST',first)
 await b('signup','POST',second)
 const record={media,status:'active',date:'2026-12-15',rating:9,review:'Gostei',note:'Privada',lists:['Cinema']}
 await a('entry','PUT',record,400)
 await a('entry','PUT',{...record,status:'done'})
 assert.equal((await a('me')).entries.length,1)
 assert.equal((await b('me')).entries.length,0)
 assert.deepEqual(await b('community'),[])
 const {profile}=(await a('me')).user
 await a('profile','PUT',{...profile,visible:true,history:'friends',friendReviews:[id]})
 await a('circle','POST',{op:'save',d:{scores:true}})
 const publicView=(await guest('community'))[0]
 assert.equal(publicView.history,null)
 assert.equal(publicView.reviews.length,0)
 await b('comment','POST',{handle:'alpha',id,text:'Oi'},404)
 await a('friend','PUT',{handle:'bravo',action:'invite'})
 await a('friend','PUT',{handle:'bravo',action:'accept'},403)
 await b('friend','PUT',{handle:'alpha',action:'accept'})
 const friend=(await b('community'))[0]
 assert.equal(friend.history[0].rating,9)
 assert.equal(friend.reviews[0].text,'Gostei')
 assert.ok(!JSON.stringify(friend).includes('Privada'))
 assert.ok(!JSON.stringify(friend).includes(first.email))
 const comment=await b('comment','POST',{handle:'alpha',id,text:'Oi'})
 assert.equal(comment.length,1)
 assert.equal((await a('reaction','PUT',{handle:'alpha',id,key:comment[0].key,liked:true})).total,1)
 const tip={op:'send',d:{handle:'bravo',media}}
 await a('circle','POST',tip,403)
 await b('circle','POST',{op:'save',d:{receive:true}})
 await a('circle','POST',tip)
 assert.equal((await b('circle','POST',{op:'read'})).mail.length,1)
 await b('friend','PUT',{handle:'alpha',action:'remove'})
 assert.deepEqual((await b('community'))[0].reviews,[])
 await stop()
 const db=new DatabaseSync(join(temp,'pyte.sqlite'))
 assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
 assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0)
 assert.notEqual(db.prepare('SELECT password FROM accounts WHERE handle=?').get(first.handle).password,first.password)
 db.close()
 await start()
 assert.equal((await a('me')).entries[0].rating,9)
 await a('activity','DELETE',{scope:'all',confirm:'APAGAR'})
 assert.equal((await a('me')).entries.length,0)
 await a('logout','POST',{})
 assert.equal((await a('me')).user,null)
 await a('login','POST',first)
 assert.equal((await a('me')).user.profile.handle,first.handle)
})
