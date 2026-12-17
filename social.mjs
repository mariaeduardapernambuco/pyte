import {randomUUID} from 'node:crypto'
import {check,handle,text,visible} from './domain.mjs'

export function social({one,all,run,catalog},uid) {
  const person=h=>one('SELECT id,handle,state FROM accounts WHERE handle=?',handle(h))
  const relation=id=>one('SELECT * FROM friendships WHERE (sender=? AND recipient=?) OR (sender=? AND recipient=?)',uid,id,id,uid)
  const friends=()=>all(`SELECT a.id,a.handle,f.accepted,f.sender FROM friendships f JOIN accounts a
    ON a.id=CASE WHEN f.sender=? THEN f.recipient ELSE f.sender END WHERE f.sender=? OR f.recipient=?`,uid,uid,uid)
  function friendship(d){
    const user=person(d.handle)
    check(user&&user.id!==uid,'Usuário indisponível.',404)
    const pair=relation(user.id)
    if(d.action==='invite'){
      check(!pair&&JSON.parse(user.state).profile.allowFriends,'Convite indisponível.',409)
      run('INSERT INTO friendships(sender,recipient) VALUES(?,?)',uid,user.id)
    }else if(d.action==='accept'){
      check(pair?.recipient===uid&&!pair.accepted,'Convite indisponível.',403)
      run('UPDATE friendships SET accepted=1 WHERE sender=? AND recipient=?',user.id,uid)
    }else if(d.action==='remove'&&pair){
      run('DELETE FROM friendships WHERE sender=? AND recipient=?',pair.sender,pair.recipient)
    }else check(false)
    return {}
  }
  function tips(s,{op,d={}}){
    const list=friends().filter(f=>f.accepted)
    const contacts=list.filter(f=>one("SELECT json_extract(state,'$.preferences.receive') AS opt FROM accounts WHERE id=?",f.id).opt===1)
    if(op==='save'){
      s.preferences={receive:d.receive===true,scores:d.scores===true,favorites:d.favorites===true}
    }else if(op==='send'){
      const to=contacts.find(c=>c.handle===d.handle),id=d.media?.id
      check(to,'Este amigo não recebe indicações.',403)
      check(catalog.has(id),'Indique uma obra do catálogo.')
      const result=run('INSERT OR IGNORE INTO recommendations VALUES(?,?,?,?,?,?)',randomUUID(),uid,to.id,id,text(d.note,280),Date.now())
      check(result.changes,'Já existe uma indicação desta obra.',409)
    }else if(op==='remove'){
      run('DELETE FROM recommendations WHERE id=? AND (sender=? OR recipient=?)',text(d.key),uid,uid)
    }else check(op==='read')
    const mail=all('SELECT * FROM recommendations WHERE sender=? OR recipient=? ORDER BY created DESC LIMIT 500',uid,uid)
      .flatMap(row=>{
        const sent=row.sender===uid,other=list.find(u=>u.id===(sent?row.recipient:row.sender))
        if(!other||!catalog.has(row.media))return []
        return [{sent,key:row.id,media:catalog.get(row.media),note:row.note,created:row.created,handle:other.handle}]
      })
    return {prefs:s.preferences,contacts:contacts.map(c=>({handle:c.handle})),mail}
  }
  function likes(owner,id,key=''){
    const r=one('SELECT count(*) AS total, max(author=?) AS liked FROM likes WHERE owner=? AND media=? AND comment=?',uid,owner,id,key)
    return {total:r.total,liked:!!r.liked}
  }
  function comments(owner,id){
    return all(`SELECT c.id AS key,c.body AS text,c.created,c.author,a.handle FROM comments c JOIN accounts a ON a.id=c.author
      WHERE c.owner=? AND c.media=? ORDER BY c.created LIMIT 300`,owner,id).map(({author,...c})=>({...c,canDelete:author===uid||owner===uid,...likes(owner,id,c.key)}))
  }
  function community(){
    const accepted=new Set(uid?friends().filter(r=>r.accepted).map(r=>r.id):[])
    const results=[]
    for(const a of all("SELECT id,state FROM accounts WHERE json_extract(state,'$.profile.visible')=1 OR id IN (SELECT CASE WHEN sender=? THEN recipient ELSE sender END FROM friendships WHERE (sender=? OR recipient=?) AND accepted=1)",uid,uid,uid)){
      const p=visible(JSON.parse(a.state),a.id===uid||accepted.has(a.id))
      if(!p)continue
      for(const r of p.reviews)Object.assign(r,likes(a.id,r.media.id),{comments:comments(a.id,r.media.id)})
      results.push(p)
    }
    return results
  }
  function interact(kind,method,d){
    const target=person(d.handle),owner=target?.id,id=text(d.id),key=text(d.key)
    const review=target&&visible(JSON.parse(target.state),owner===uid||!!relation(owner)?.accepted)?.reviews.find(r=>r.media.id===id)
    check(review,'Resenha indisponível.',404)
    const comment=key&&one('SELECT author FROM comments WHERE owner=? AND media=? AND id=?',owner,id,key)
    if(kind==='reaction'){
      check(!key||comment,'Comentário indisponível.',404)
      if(d.liked===true)run('INSERT OR IGNORE INTO likes VALUES(?,?,?,?)',owner,id,key,uid)
      else run('DELETE FROM likes WHERE owner=? AND media=? AND comment=? AND author=?',owner,id,key,uid)
      return likes(owner,id,key)
    }
    if(method==='POST'){
      const body=text(d.text,1001)
      check(body&&body.length<=1000,'Escreva um comentário de até 1000 caracteres.')
      run('INSERT INTO comments VALUES(?,?,?,?,?,?)',randomUUID(),owner,id,uid,body,Date.now())
    }else{
      check(comment&&(comment.author===uid||uid===owner),'Sem acesso.',403)
      run('DELETE FROM comments WHERE id=?',key)
    }
    return comments(owner,id)
  }
  return {friends:()=>friends().map(f=>({handle:f.handle,available:!!f.accepted,state:f.accepted?'friends':f.sender===uid?'sent':'received'})),friendship,tips,community,interact}
}
