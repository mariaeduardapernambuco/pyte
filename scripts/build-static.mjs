import {seedCatalog} from '../db/seed.mjs'
import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {securityHeaders} from '../security.mjs'
const read=file=>readFileSync(file,'utf8')
const db=new DatabaseSync(':memory:')
db.exec(read('db/schema.sql'))
seedCatalog(db)
const catalog=db.prepare('SELECT body FROM catalog ORDER BY position').all().map(row=>JSON.parse(row.body))
db.close()
if(catalog.length<1400)throw Error('Catálogo inicial incompleto.')
const hosts=[...new Set(catalog.map(m=>new URL(m.cover).origin))].join(' ')
const data=JSON.stringify(catalog).replaceAll('<','\\u003c')
const html=read('public/index.html').replace('<html lang=', '<html data-offline lang=')
 .replace('<main class="wrap" id="main"></main>',()=>'<main class="wrap" id="main"><p role="status">Abrindo o Pyte…</p></main><script type="application/json" id="pyte-data">'+data+'</script>')
 .replace('Estante cultural','Estante local · Dados neste navegador')
const out='.vercel/output'
mkdirSync(out+'/static',{recursive:true})
function put(name,content){writeFileSync(out+'/static/'+name,content)}
put('index.html',html)
for(const file of ['app.css','app.js','film.js','theme.js'])put(file,read('public/'+file))
put('domain.js',read('domain.mjs').replace("import {randomUUID} from 'node:crypto'",'const randomUUID=()=>crypto.randomUUID()'))
put('local.js',read('browser/local.js'))
put('catalog.json',data)
const fn=out+'/functions/api/search.func'
mkdirSync(fn,{recursive:true})
execFileSync(process.execPath,['catalog/index.mjs',fn],{stdio:'inherit',timeout:155000})
for(const file of ['search.mjs','normalize.mjs'])writeFileSync(fn+'/'+file,read('catalog/'+file))
writeFileSync(fn+'/selection.json',JSON.stringify(catalog))
writeFileSync(fn+'/.vc-config.json',JSON.stringify({runtime:'nodejs24.x',handler:'search.mjs',launcherType:'Nodejs',maxDuration:15}))
const headers=securityHeaders('https://pyte.vercel.app',hosts)
delete headers['Strict-Transport-Security']
headers['Cache-Control']='public, max-age=0, must-revalidate'
writeFileSync(out+'/config.json',JSON.stringify({version:3,routes:[
 {src:'/(.*)',headers,continue:true},
 {src:'^/$',dest:'/index.html'},
 {src:'^/api/catalog$',dest:'/catalog.json'},
 {handle:'filesystem'}
]},null,2))
console.log('Catálogo pronto com '+catalog.length+' obras.')
