import {seedCatalog} from './db/seed.mjs'
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,mkdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {createState,check,text,handle,validateEntry,profile,editList,cleanState} from './domain.mjs'
import {social} from './social.mjs'
import {password,token,digest,limiter,readBody,securityHeaders} from './security.mjs'
import {movieData} from './film.mjs'

process.umask(0o077)
const port=Number(process.env.PORT||3000)
const prod=process.env.NODE_ENV==='production'
const host=process.env.HOST||'127.0.0.1'
const origin=process.env.PUBLIC_ORIGIN||'http://127.0.0.1:'+port
const site=new URL(origin)
if(site.origin!==origin||(!origin.startsWith('https://')&&(prod||!['127.0.0.1','localhost'].includes(site.hostname)||host!=='127.0.0.1')))throw Error('Configure PUBLIC_ORIGIN com HTTPS e sem barra final.')
const dir=resolve(process.env.DATA_DIR||'./data')
const file=name=>readFileSync(new URL(name,import.meta.url),'utf8')
mkdirSync(dir,{recursive:true,mode:0o700})
const db=new DatabaseSync(join(dir,'pyte.sqlite'))
db.exec(file('./db/schema.sql'))
seedCatalog(db)
const one=(sql,...args)=>db.prepare(sql).get(...args)
const all=(sql,...args)=>db.prepare(sql).all(...args)
const run=(sql,...args)=>db.prepare(sql).run(...args)
const catalog=new Map(all('SELECT id,body FROM catalog ORDER BY position').map(r=>[r.id,JSON.parse(r.body)]))
if(process.argv.includes('--init')){
  console.log(catalog.size+' obras. Integridade: '+one('PRAGMA integrity_check').integrity_check)
  db.close()
  process.exit(0)
}
const hosts=[...new Set([...catalog.values()].map(m=>new URL(m.cover).origin))].join(' ')
const headers=securityHeaders(origin,hosts)
const files=new Map(Object.entries({'index.html':'text/html','app.css':'text/css','app.js':'text/javascript','film.js':'text/javascript','theme.js':'text/javascript','episodes.json':'application/json'}).map(([path,type])=>['/'+path,{type,body:file('public/'+path)}]))
const limit=limiter()
const cookieName=site.protocol==='https:'?'__Host-pyte':'pyte'
const cookie=(value,age)=>cookieName+'='+value+'; HttpOnly; SameSite=Lax; Path=/; Max-Age='+age+(site.protocol==='https:'?'; Secure':'')
function transaction(fn){
  db.exec('BEGIN IMMEDIATE')
  try{const result=fn();db.exec('COMMIT');return result}
  catch(error){db.exec('ROLLBACK');throw error}
}
const routes={
 'GET':['me','community','friends','suggestions','catalog'],
 'POST':['signup','login','logout','circle','comment'],
 'DELETE':['entry','comment','activity'],
 'PUT':['account','profile','friend','list','reaction','entry','appearance']
}
function mutate(user,path,d,method,soc){
 const s=JSON.parse(user.state),uid=user.id
 let result={}
 const eraseReview=id=>{
   run('DELETE FROM comments WHERE owner=? AND media=?',uid,id)
   run('DELETE FROM likes WHERE owner=? AND media=?',uid,id)
 }
 switch(path){
  case 'friend':return soc.friendship(d)
  case 'comment':case 'reaction':return soc.interact(path,method,d)
  case 'circle':
   result=soc.tips(s,d)
   if(d.op!=='save')return result
   break
  case 'appearance':
   check(['dark','cream'].includes(d.theme)&&['dense','clean'].includes(d.layout))
   s.appearance={theme:d.theme,layout:d.layout};break
  case 'profile':
   s.profile=profile(d,s.profile,s.entries)
   check(!one('SELECT id FROM accounts WHERE handle=? AND id<>?',s.profile.handle,uid),'Este usuário já existe.',409)
   result=s.profile;break
  case 'list':editList(s,d);break
  case 'entry':{
   const entry=method==='DELETE'?null:validateEntry(d,catalog)
   const id=entry?.media.id||text(d.id,180)
   const old=s.entries.find(e=>e.media.id===id)
   s.entries=s.entries.filter(e=>e.media.id!==id)
   if(!entry){
     check(old,'Registro indisponível.',404)
     s.events=s.events.filter(e=>e.id!==id);eraseReview(id)
   }else{
     if(old?.review&&!entry.review)eraseReview(id)
     s.entries.unshift(entry)
     if(!old||d.repeat||['rating','review','favorite','date','progress','status','total','note'].some(k=>entry[k]!==old[k])||JSON.stringify(entry.moods)!==JSON.stringify(old.moods)){
       const {media,lists,...event}=entry
       s.events.unshift({...event,id,eventKey:randomUUID()})
     }
   }
   break
  }
  case 'activity':{
   if(d.scope==='history'||d.scope==='event'){
    const hit=s.events.find(e=>e.eventKey===d.ref)
    check(d.scope==='history'||hit,'Registro não encontrado.',404)
    s.events=d.scope==='history'?[]:s.events.filter(e=>e!==hit)
    for(const e of s.entries)if(!hit||e.media.id===hit.id&&e.changed===hit.changed){e.note='';e.moods=[]}
   }else if(d.scope==='review'){
    const item=s.entries.find(e=>e.media.id===d.ref)
    check(item,'Registro indisponível.',404)
    item.review=''
    for(const e of s.events)if(e.id===d.ref)e.review=''
    eraseReview(d.ref)
   }else if(d.scope==='all'&&d.confirm==='APAGAR'){
    s.entries=[];s.events=[];s.meta=[]
    run('DELETE FROM comments WHERE owner=? OR author=?',uid,uid)
    run('DELETE FROM likes WHERE owner=? OR author=?',uid,uid)
    run('DELETE FROM recommendations WHERE sender=? OR recipient=?',uid,uid)
   }else check(false)
   break
  }
  default:check(false,'Rota inválida.',404)
 }
 cleanState(s)
 const body=JSON.stringify(s)
 check(Buffer.byteLength(body)<=5000000,'Limite de armazenamento da conta atingido.',413)
 run('UPDATE accounts SET state=?,handle=? WHERE id=?',body,s.profile.handle,uid)
 return result
}

const srv=createServer(async(req,res)=>{
 const reply=(payload,status=200,type='application/json')=>{
   res.writeHead(status,{...headers,'Content-Type':type+'; charset=utf-8'})
   res.end(type==='application/json'?JSON.stringify(payload):payload)
 }
 try{
  const method=req.method,path=req.url==='/'?'/index.html':req.url
  const ip=req.socket.remoteAddress
  check(req.headers.host===site.host,'Domínio inválido.',400)
  limit('http:'+ip,1200)
  if(method==='GET'&&files.has(path)){
    const f=files.get(path);return reply(f.body,200,f.type)
  }
  if(path==='/health'&&method==='GET')return reply({ok:one('SELECT 1 AS ok').ok===1})
  if(method==='GET'&&path.startsWith('/api/movie/')){
    const id=decodeURIComponent(path.slice(11))
    const item=catalog.get(id)
    check(item?.type==='movie','Filme não encontrado.',404)
    return reply(await movieData(item))
  }
  const name=path.slice(5)
  check(path.startsWith('/api/')&&routes[method]?.includes(name),'Página não encontrada.',404)
  if(name==='catalog')return reply([...catalog.values()])
  const d=method==='GET'?{}:await readBody(req,origin)
  const key=digest(req.headers.cookie?.split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1)||'')
  const user=one('SELECT a.* FROM accounts a JOIN sessions s ON s.uid=a.id WHERE s.hash=? AND s.expires>?',key,Date.now())
  const uid=user?.id||null
  const soc=social({one,all,run,catalog},uid)
  if(name==='logout'){
    run('DELETE FROM sessions WHERE hash=?',key)
    res.setHeader('Set-Cookie',cookie('',0))
    return reply({})
  }
  if(['account','signup','login'].includes(name)){
    const email=text(d.email,256).toLowerCase()
    check(email.length<=255&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),'Confira o e-mail.')
    limit('auth:'+ip,35,600000)
    limit('mail:'+digest(email),10,600000)
    let id
    if(name==='account'){
     check(user,'Entre na sua conta.',401)
     limit('credentials:'+uid,8,600000)
     check(await password(d.currentPassword,user.password),'Senha atual incorreta.',403)
     const hash=d.newPassword?await password(d.newPassword):user.password
     transaction(()=>{
      check(!one('SELECT id FROM accounts WHERE email=? AND id<>?',email,uid),'E-mail indisponível.',409)
      check(one('SELECT uid FROM sessions WHERE hash=? AND expires>?',key,Date.now())?.uid===uid,'Sessão expirada.',401)
      run('UPDATE accounts SET password=?,email=? WHERE id=?',hash,email,uid)
      run('DELETE FROM sessions WHERE uid=?',uid)
     })
     id=uid
    }else if(name==='signup'){
     const state=createState(d),hash=await password(d.password)
     id=randomUUID()
     check(run('INSERT OR IGNORE INTO accounts VALUES(?,?,?,?,?)',id,email,hash,state.profile.handle,JSON.stringify(state)).changes,'E-mail ou usuário indisponível.',409)
    }else{
     const row=one('SELECT id,password FROM accounts WHERE email=?',email)
     const valid=await password(d.password,row?.password||'0000000000000000:'+('00'.repeat(64)))
     check(row&&valid&&one('SELECT id FROM accounts WHERE id=? AND password=? AND email=?',row.id,row.password,email),'E-mail ou senha incorretos.',401)
     id=row.id
    }
    const fresh=token()
    transaction(()=>{
      run('DELETE FROM sessions WHERE hash=? OR expires<=?',key,Date.now())
      run('INSERT INTO sessions VALUES(?,?,?)',digest(fresh),id,Date.now()+43200000)
    })
    res.setHeader('Set-Cookie',cookie(fresh,43200))
    return reply({})
  }
  if(name==='community')return reply(soc.community())
  if(name==='me'){
   if(!user)return reply({user:null,entries:[],events:[]})
   const {profile,appearance,meta,entries,events}=JSON.parse(user.state)
   return reply({user:{id:uid,name:profile.name,email:user.email,profile,appearance,meta,friends:soc.friends()},entries,events})
  }
  check(user,'Entre na sua conta.',401)
  if(name==='friends')return reply(soc.friends())
  if(name==='suggestions'){
   const matches=all("SELECT state FROM accounts WHERE id<>? AND json_extract(state,'$.profile.visible')=1 AND json_extract(state,'$.profile.suggest')=1 LIMIT 200",uid)
   return reply(matches.map(({state})=>{
     const {entries,profile:p}=JSON.parse(state)
     return entries.filter(e=>catalog.has(e.media.id)&&(p.reviews.includes(e.media.id)||e.lists.some(l=>p.lists.includes(l)))).map(e=>e.media.id)
   }).filter(ids=>ids.length))
  }
  limit('change:'+uid,100)
  return reply(transaction(()=>mutate(user,name,d,method,soc)))
 }catch(e){
   if(!res.headersSent)reply({error:e.http?e.message:'Falha ao processar a solicitação.'},e.http||500)
 }
})
srv.requestTimeout=15000
srv.headersTimeout=10000
srv.listen(port,host,()=>console.log('Pyte em '+origin))
