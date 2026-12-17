// Read only the public page and resources used to start the catalog.
const origin='https://pyte.vercel.app'
for(const path of ['/','/app.js','/api/catalog']){
 const r=await fetch(origin+path,{signal:AbortSignal.timeout(15000),redirect:'error'})
 const type=r.headers.get('content-type')||''
 console.log('GET',path,r.status,type)
 const body=await r.text()
 if(path==='/')console.log('Página Pyte',body.includes('id="main"')&&body.includes('/app.js'))
 if(path==='/api/catalog'&&type.includes('json'))console.log('Catálogo',JSON.parse(body).length)
}
