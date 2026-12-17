import {readFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
export function seedCatalog(db){
 db.exec(read('catalog.sql'))
 const extra=JSON.parse(read('expanded.json'))
 const upsert=db.prepare('INSERT INTO catalog(id,position,body) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body,position=excluded.position')
 db.exec('BEGIN IMMEDIATE')
 try{
   const seen=new Set()
   for(const [i,m] of extra.entries()){
     if(seen.has(m.id)||!m.id.startsWith(m.type+':')||!m.title||!m.creator||!/^https:\/\//.test(m.cover))throw Error('Obra inválida em '+i)
     seen.add(m.id)
     upsert.run(m.id,10000+i,JSON.stringify(m))
   }
   db.exec('COMMIT')
 }catch(error){db.exec('ROLLBACK');throw error}
}
