import assert from 'node:assert/strict'
import {search} from '../.vercel/output/functions/api/search.func/search.mjs'
const check=async options=>{
 const start=Date.now()
 const result=await search(new URLSearchParams(options))
 console.log('Lookup',options.q||'stats',Date.now()-start,'ms',result.items?.length||result)
 return result
}
const stats=await check({stats:1})
assert.ok(stats.movie>900000&&stats.game>100000&&stats.book>50000)
for(const q of ['Oppenheimer','Celeste','Jane Austen','Frankenstein']){
 const response=await check({q})
 assert.ok(response.items.length>0&&response.items.length<=24)
}
for(const q of ['TMDB:872585','Steam:440','PG:1342']){
 const data=await check({q,mode:'code'})
 assert.ok(data.items.some(m=>m.codes.includes(q)),q)
}

for(const type of ['movie','game','book']){
 const page=async n=>search(new URLSearchParams({mode:'browse',type,page:n}))
 const a=await page(0),b=await page(1),last=await page(Math.ceil(stats[type]/24)-1)
 assert.equal(a.items.length,24)
 assert.equal(b.items.length,24)
 assert.ok(a.more&&b.more&&last.items.length&&!last.more)
 assert.ok(!a.items.some(m=>b.items.some(n=>m.id===n.id)))
 assert.ok(last.items.every(m=>m.title&&m.type===type&&!m.title.includes('\uFFFD')))
 assert.equal((await page(-1)).items.length,0)
 console.log('Index pages',type,'ok')
}
