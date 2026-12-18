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
