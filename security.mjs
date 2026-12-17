import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {check} from './domain.mjs'
const derive=promisify(scrypt)
export const digest=value=>createHash('sha256').update(value).digest('hex')
export const token=()=>randomBytes(32).toString('hex')
let active=0
export async function password(value,stored){
  check(typeof value==='string'&&value.length>=15&&value.length<=200,'Use entre 15 e 200 caracteres.')
  check(active<2,'O serviço está ocupado. Aguarde um momento.',429)
  const salt=stored?stored.split(':')[0]:token()
  active++
  try{
    const result=await derive(value,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})
    return stored?timingSafeEqual(result,Buffer.from(stored.split(':')[1],'hex')):salt+':'+result.toString('hex')
  }finally{active--}
}
export function limiter(){
  const records=new Map()
  const sweep=setInterval(()=>{for(const [k,v] of records)if(v.until<Date.now())records.delete(k)},60000)
  sweep.unref()
  return (key,max,period=60000)=>{
    const now=Date.now(),last=records.get(key)
    if(!last||last.until<=now){
      check(records.size<20000,'Tente mais tarde.',429)
      records.set(key,{until:now+period,count:1})
    }else check(++last.count<=max,'Muitas tentativas. Aguarde e tente novamente.',429)
  }
}
export function securityHeaders(origin,hosts){
  return {
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://covers.openlibrary.org https://m.media-amazon.com "+hosts+"; connect-src 'self' https://api.jikan.moe https://api.tvmaze.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'",
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
    'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Resource-Policy':'same-origin',
    'Cache-Control':'no-store',
    ...(origin.startsWith('https://')?{'Strict-Transport-Security':'max-age=31536000'}:{})
  }
}
export async function readBody(req,origin){
  check(req.headers.origin===origin&&(!req.headers['sec-fetch-site']||req.headers['sec-fetch-site']==='same-origin'),'Origem incompatível.',403)
  check(req.headers['x-pyte']==='1'&&req.headers['content-type']?.split(';')[0]==='application/json','Envie JSON.',415)
  const parts=[]
  let size=0
  for await(const chunk of req){
    size+=chunk.length
    check(size<=131072,'Requisição muito grande.',413)
    parts.push(chunk)
  }
  let body
  try{body=JSON.parse(Buffer.concat(parts).toString('utf8'))}catch{check(false,'JSON inválido.')}
  check(body&&typeof body==='object'&&!Array.isArray(body))
  return body
}
