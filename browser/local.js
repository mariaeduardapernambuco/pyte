// Only the standalone Vercel build imports this module.
// Decryption keys live in this tab's memory until logout or reload.
import {createState,check,cleanState,editList,profile,validateEntry} from './domain.js'
const encoder=new TextEncoder()
const decoder=new TextDecoder()
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const equal=(a,b)=>a.length===b.length&&a.every((n,i)=>n===b[i])
let database
async function open(){
 if(database)return database
 const db=await new Promise((resolve,reject)=>{
   const req=indexedDB.open('pyte-private',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('accounts')
   req.onerror=()=>reject(Error('Habilite o armazenamento deste site para usar sua estante.'))
   req.onsuccess=()=>resolve(req.result)
 })
 db.onversionchange=()=>{db.close();database=null}
 database=db
 return db
}
async function lookup(id){
 const db=await open()
 return new Promise((resolve,reject)=>{
   const req=db.transaction('accounts').objectStore('accounts').get(id)
   req.onsuccess=()=>resolve(req.result)
   req.onerror=()=>reject(Error('Não foi possível abrir a estante.'))
 })
}
async function write(id,box,before){
 const db=await open()
 return new Promise((resolve,reject)=>{
   const tx=db.transaction('accounts','readwrite'),store=tx.objectStore('accounts')
   let message='Não foi possível salvar. Confira o espaço disponível no navegador.'
   tx.oncomplete=()=>resolve()
   tx.onabort=()=>reject(Error(message))
   const save=()=>{
     if(!before||before.id!==id){
       const check=store.getKey(id)
       check.onsuccess=()=>{
         if(check.result!==undefined){message='Já existe uma conta local com este e-mail.';tx.abort();return}
         if(before)store.delete(before.id)
         store.add(box,id)
       }
     }else store.put(box,id)
   }
   if(!before)return save()
   const old=store.get(before.id)
   old.onsuccess=()=>{
     if(old.result?.revision!==before.revision){
       message='A conta mudou em outra aba. Entre novamente antes de salvar.'
       tx.abort();return
     }
     save()
   }
 })
}
async function derive(password,salt){
 check(typeof password==='string'&&password.length>=15&&password.length<=200,'Use entre 15 e 200 caracteres.')
 const input=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits'])
 return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},input,256))
}
const importKey=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])
async function persist(state,id,salt,raw,before){
 const iv=random(12),revision=crypto.randomUUID(),key=await importKey(raw)
 const body=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(id)},key,encoder.encode(JSON.stringify(state)))
 await write(id,{salt,iv,body,revision},before)
 return {id,revision,salt,raw,state}
}
async function credentials(email){
 const address=String(email||'').trim().toLowerCase()
 check(address.length<=255&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address),'Confira o e-mail.')
 const hash=await crypto.subtle.digest('SHA-256',encoder.encode(address))
 return {address,id:Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')}
}
function change(s,path,method,d,catalog){
 if(path==='appearance')s.appearance={layout:d.layout,theme:d.theme}
 else if(path==='profile')s.profile=profile({...d,visible:false,allowFriends:false},s.profile,s.entries)
 else if(path==='list')editList(s,d)
 else if(path==='entry'){
   const entry=method==='DELETE'?null:validateEntry(d,catalog)
   const id=entry?.media.id||d.id
   const old=s.entries.find(e=>e.media.id===id)
   s.entries=s.entries.filter(e=>e.media.id!==id)
   if(!entry)s.events=s.events.filter(e=>e.id!==id)
   else{
     s.entries.unshift(entry)
     const keys=['rating','review','favorite','date','progress','status','total','note','moods']
     if(!old||d.repeat||keys.some(k=>JSON.stringify(old[k])!==JSON.stringify(entry[k]))){
       const {media,lists,...event}=entry
       s.events.unshift({...event,id,eventKey:crypto.randomUUID()})
     }
   }
 }else if(path==='activity'){
   if(d.scope==='all'&&d.confirm==='APAGAR'){s.entries=[];s.events=[];s.meta=[]}
   else if(d.scope==='review'){
     for(const e of s.entries)if(e.media.id===d.ref)e.review=''
     for(const e of s.events)if(e.id===d.ref)e.review=''
   }else if(d.scope==='event'||d.scope==='history'){
     const hit=s.events.find(e=>e.eventKey===d.ref)
     check(hit||d.scope==='history')
     s.events=d.scope==='history'?[]:s.events.filter(e=>e!==hit)
     for(const e of s.entries)if(!hit||e.media.id===hit.id&&e.changed===hit.changed){e.note='';e.moods=[]}
   }else check(false)
 }else throw Error('Este recurso requer o servidor da comunidade.')
 cleanState(s)
}
export function localAPI(media,find){
 let session=null,queue=Promise.resolve()
 const catalog={get:id=>find?.(id)||media.find(m=>m.id===id)}
 async function request(path,method,d={}){
   if(path==='me'){
     if(!session)return {user:null,entries:[],events:[]}
     const {profile,email,meta,appearance,entries,events}=session.state
     return structuredClone({user:{profile,id:profile.key,email,name:profile.name,meta,appearance,friends:[]},entries,events})
   }
   if(['friends','suggestions','community'].includes(path))return []
   if(path.startsWith('movie/'))return catalog.get(decodeURIComponent(path.slice(6)))?.film||{}
   if(path==='logout'){session?.raw.fill(0);session=null;return {}}
   if(['login','signup','account'].includes(path)){
     const {id,address}=await credentials(d.email)
     if(path==='login'){
       const box=await lookup(id)
       try{
         const raw=await derive(d.password,box.salt),key=await importKey(raw)
         const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:box.iv,additionalData:encoder.encode(id)},key,box.body)
         session={id,state:JSON.parse(decoder.decode(plain)),revision:box.revision,salt:box.salt,raw}
       }catch{throw Error('Confira o e-mail e a senha ou use o navegador em que criou a conta.')}
     }else{
       const before=path==='account'?session:null
       if(path==='account')check(before&&equal(await derive(d.currentPassword,before.salt),before.raw),'Senha atual incorreta.')
       const state=before?structuredClone(before.state):createState(d)
       state.email=address
       state.profile.allowFriends=false
       const salt=random(16),raw=await derive(before?d.newPassword||d.currentPassword:d.password,salt)
       session=await persist(state,id,salt,raw,before)
     }
     return {}
   }
   check(session,'Entre na conta local.')
   const state=structuredClone(session.state)
   change(state,path,method,d,catalog)
   session=await persist(state,session.id,session.salt,session.raw,session)
   return {}
 }
 return (...args)=>{
   const result=queue.then(()=>request(...args))
   queue=result.catch(()=>{})
   return result
 }
}
