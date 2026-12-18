// Serve only the generated bundle on the disposable Linux runner.
import {search} from '../.vercel/output/functions/api/search.func/search.mjs'
import {readdirSync} from 'node:fs'
import {createServer} from 'node:http'
import {spawn} from 'node:child_process'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'
const read=file=>readFileSync(file,'utf8')
const sandbox=mkdtempSync(join(tmpdir(),'pyte-e2e-'))
const root='.vercel/output/'
const headers=JSON.parse(read(root+'config.json')).routes[0].headers
const files=new Map(['index.html','app.js','theme.js','app.css','film.js','domain.js','local.js',...readdirSync(root+'static').filter(n=>n.endsWith('.json'))].map(name=>['/'+name,read(root+'static/'+name)]))
files.set('/flow.js',read('scripts/flow.js'))
files.set('/',files.get('/index.html').replace('</body>','<script type="module" src="/flow.js"></script></body>'))
let finish
const completed=new Promise(resolve=>{finish=resolve})
const srv=createServer(async(req,res)=>{
 if(req.url.startsWith('/api/search?')){
   const params=new URL(req.url,'http://localhost').searchParams
   const result=params.get('source')==='library'?{items:[],more:false}:await search(params)
   res.writeHead(200,{'Content-Type':'application/json'})
   res.end(JSON.stringify(result))
   return
 }
 if(req.method==='POST'&&req.url==='/result'){
   let report=''
   req.on('data',c=>report+=c)
   req.on('end',()=>{res.end();finish(report)})
   return
 }
 const name=req.url,body=files.get(name)
 if(!body){res.writeHead(404);res.end();return}
 const type=name.endsWith('.json')?'application/json':name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':'text/html'
 res.writeHead(200,{...headers,'Content-Type':type+'; charset=utf-8'})
 res.end(body)
})
srv.listen(0,'127.0.0.1')
await once(srv,'listening')
const child=spawn('google-chrome',['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+sandbox,'http://127.0.0.1:'+srv.address().port+'/'],{stdio:'inherit'})
const timer=setTimeout(()=>finish('tempo esgotado'),40000)
child.once('exit',code=>finish('Chrome encerrado '+code))
try{
 const status=await completed
 if(status!=='ok')throw Error('Interface local — '+status.slice(0,160))
 console.log('Interface local validada — olhos, espera, catálogo, filme, cadastro, registro, saída, login e estante')
}finally{
 clearTimeout(timer)
 if(child.exitCode===null&&child.signalCode===null){const exited=once(child,'exit');child.kill();await exited}
 srv.closeAllConnections();srv.close()
 rmSync(sandbox,{recursive:true,force:true,maxRetries:5})
}
