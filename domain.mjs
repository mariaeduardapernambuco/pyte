import {randomUUID} from 'node:crypto'
export function check(ok, message='Dados inválidos.', status=400) {
  if (!ok) throw Object.assign(new Error(message), {http:status})
}
export function text(v,n=200) {return typeof v==='string'?v.trim().slice(0,n):''}
export function handle(v) {
  const h=text(v,80).toLowerCase().replace(/^@/,'')
  check(/^[a-z0-9_]{3,24}$/.test(h)&&!h.startsWith('demo_'),'Confira o nome de usuário.')
  return h
}
function strings(values, n=50, size=60) {
  return Array.isArray(values)?[...new Set(values.slice(0,n).map(v=>text(v,size)).filter(Boolean))]:[]
}
export function profile(input, existing, entries) {
  const name=text(input.name,60)
  check(name,'Informe um nome.')
  const lists=new Set(entries.flatMap(e=>e.lists))
  const reviews=new Set(entries.filter(e=>e.review).map(e=>e.media.id))
  const valid=(key,values)=>strings(input[key],2000,180).filter(v=>values.has(v))
  const scope=k=>['friends','public'].includes(input[k])?input[k]:'private'
  const avatar=text(input.avatar,52001)
  check(!avatar||avatar.length<=52000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(avatar),'Imagem inválida.')
  return {
    name,handle:handle(input.handle),key:existing?.key||randomUUID(),bio:text(input.bio,220),avatar,
    color:['blue','melon','grape','mint','sun'].includes(input.color)?input.color:'blue',
    visible:input.visible===true,allowFriends:input.allowFriends===true,shareGenres:input.shareGenres===true,
    ratings:input.ratings===true,suggest:input.suggest===true,history:scope('history'),activity:scope('activity'),
    lists:valid('lists',lists),friendLists:valid('friendLists',lists),
    reviews:valid('reviews',reviews),friendReviews:valid('friendReviews',reviews)
  }
}
export function createState(data){
  const p=profile({name:data.name,handle:data.handle,allowFriends:true},null,[])
  return {profile:p,preferences:{receive:false,scores:false,favorites:false},appearance:null,entries:[],events:[],meta:[]}
}
export function validateEntry(v,catalog) {
  const m=v.media||{}
  check(typeof m.id==='string'&&/^(movie|book|anime|comic|game|series|manhwa|board|novel):[a-zA-Z0-9._:-]{1,150}$/.test(m.id)&&m.id.split(':')[0]===m.type)
  const original=catalog.get(m.id)
  check(original||text(m.title,230),'Informe um título.')
  const media=original?{...original}:{id:m.id,type:m.type,title:text(m.title,230),creator:text(m.creator),year:/^\d{4}$/.test(String(m.year))?String(m.year):'',source:'Cadastro manual',about:'',link:'',total:0,cover:''}
  check(['done','dropped','active','paused','want'].includes(v.status),'Status inválido.')
  const rating=v.rating??0
  check(Number.isInteger(rating)&&rating>=0&&rating<=10,'Nota inválida.')
  check(!rating||['done','dropped'].includes(v.status),'Conclua ou abandone a obra para avaliar.')
  const fixed=['anime','series','game'].includes(m.type)
  const total=fixed&&original?.total?original.total:v.total||0
  const progress=v.status==='done'&&total?total:v.progress||0
  for(const n of [total,progress])check(Number.isSafeInteger(n)&&n>=0&&n<=10000000)
  check(!total||progress<=total,'O progresso ultrapassa o total.')
  const date=text(v.date,10)
  check(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date,'Data inválida.')
  media.genres=strings(m.genres,12,48)
  media.total=total
  return {media,status:v.status,date,rating,favorite:v.favorite===true,progress,total,
    format:text(v.format,60),unit:['pages','chapters','volumes','issues'].includes(v.unit)?v.unit:'pages',
    review:text(v.review,5000),note:text(v.note,3000),moods:strings(v.moods,15,40),lists:strings(v.lists),changed:Date.now()}
}
export function cleanState(s) {
  const used=new Set(s.entries.flatMap(e=>e.lists))
  s.meta=s.meta.filter(m=>used.has(m.name))
  for (const name of used) if(!s.meta.some(m=>m.name===name))s.meta.push({key:randomUUID(),name,description:'',captions:{}})
  for(const m of s.meta)for(const k of Object.keys(m.captions))if(!s.entries.some(e=>e.media.id===k&&e.lists.includes(m.name)))delete m.captions[k]
  s.profile=profile(s.profile,s.profile,s.entries)
}
export function editList(s,d){
  const list=s.meta.find(m=>m.name===d.old),title=text(d.name,60)
  check(list,'Lista não encontrada.',404)
  check(d.remove===true||title&&!s.meta.some(m=>m!==list&&m.name===title),'Confira o nome da lista.')
  const ids=d.remove?[]:strings(d.ids,2000,180)
  check(d.remove||s.entries.some(e=>ids.includes(e.media.id)),'Adicione uma obra à lista.')
  for(const e of s.entries){
    e.lists=e.lists.filter(n=>n!==d.old)
    if(ids.includes(e.media.id))e.lists.push(title)
  }
  for(const key of ['lists','friendLists'])s.profile[key]=s.profile[key].map(n=>n===d.old?title:n).filter(Boolean)
  if(!d.remove)Object.assign(list,{name:title,description:text(d.description,400),captions:Object.fromEntries(s.entries.filter(e=>e.lists.includes(title)).map(e=>[e.media.id,text(d.captions?.[e.media.id],300)]))})
}
export function visible(s,friend=false){
  const p=s.profile, prefs=s.preferences
  if(!p.visible&&!friend)return null
  const allowed=key=>p.visible&&p[key]==='public'||friend&&p[key]==='friends'
  const set=(a,b)=>new Set([...(p.visible?p[a]:[]),...(friend?p[b]:[])])
  const lists=set('lists','friendLists'),reviews=set('reviews','friendReviews')
  const byId=new Map(s.entries.map(e=>[e.media.id,e]))
  const media=e=>{const {id,type,title,creator,year,source,total,cover,codes}=e.media;return {id,type,title,creator,year,source,total,cover,codes}}
  const logs=s.events.filter(e=>e.status!=='want'&&byId.has(e.id))
  const history=allowed('history')?logs.map(h=>{
    const e=byId.get(h.id)
    return {media:media(e),date:h.date,status:h.status,...prefs.scores?{rating:e.rating}:{},...prefs.favorites?{favorite:e.favorite}:{}}
  }).sort((a,b)=>b.date.localeCompare(a.date)):null
  const completed=new Set()
  const stats=allowed('activity')?logs.map(h=>{
    const m=byId.get(h.id).media
    const key=h.id+'|'+h.date,done=Number(h.status==='done'&&!completed.has(key))
    if(done)completed.add(key)
    return {date:h.date,type:m.type,records:1,done,...p.shareGenres?{genres:m.genres||[]}:{}}
  }):null
  return {
    handle:p.handle,name:p.name,key:p.key,bio:p.bio,avatar:p.avatar,color:p.color,allowFriends:p.allowFriends,
    lists:s.meta.filter(l=>lists.has(l.name)).map(l=>({
      title:l.name,key:l.key,description:l.description,items:s.entries.filter(e=>e.lists.includes(l.name)).map(e=>({...media(e),rating:p.ratings?e.rating:0,caption:l.captions[e.media.id]||''}))
    })),
    reviews:s.entries.filter(e=>reviews.has(e.media.id)&&e.review).map(e=>({media:media(e),text:e.review,rating:e.rating,changed:e.changed})),
    history,stats
  }
}
