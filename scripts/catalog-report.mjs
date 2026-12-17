// Public metadata for editorial selection. No access to accounts, no automated publication.
import {setTimeout as pause} from 'node:timers/promises'
async function get(url){
 try{
   const r=await fetch(url,{signal:AbortSignal.timeout(16000),headers:{'user-agent':'PyteCatalog/1.0 (+https://github.com/mariaeduardapernambuco/pyte)'}})
   if(!r.ok)throw Error('HTTP '+r.status)
   return await r.json()
 }catch(e){console.log('Fonte indisponível',url,e.cause?.code||e.message);return null}
}
const report=(type,fields)=>console.log('Item',type,JSON.stringify(fields).replace(/[\u2028\u2029]/g,' '))
async function jikan(){
 for(const [type,format,n] of [['anime','tv',4],['manhwa','manhwa',3],['novel','lightnovel',3],['comic','manga',2]]){
   for(let page=1;page<=n;page++){
    const path=type==='anime'?'anime':'manga'
    const doc=await get('https://api.jikan.moe/v4/top/'+path+'?type='+format+'&filter=bypopularity&sfw=true&page='+page)
    if(!doc?.data?.length)break
    for(const d of doc.data){
     const cover=d.images.jpg.image_url
     if(!cover||!d.mal_id||/hentai|erotica|ecchi/i.test(d.genres.map(i=>i.name).join(',')))continue
     report(type,[d.mal_id,d.title_english||d.title,d.title,d.year||d.published?.prop?.from?.year,d.episodes||d.chapters||0,(d.studios||d.authors||[]).map(e=>e.name).join(' • '),d.genres.map(e=>e.name),cover])
    }
    await pause(1400)
   }
 }
}
async function shows(){
 for(const page of [0,1,4,10,21,42,85,129,194,220,248]){
  const data=await get('https://api.tvmaze.com/shows?page='+page)
  if(!data)break
  for(const d of data.filter(x=>x.type==='Scripted'&&x.image&&x.premiered&&x.rating.average>=7&&x.externals.imdb).sort((a,b)=>b.weight-a.weight).slice(0,page===0?90:25)){
    report('series',[d.id,d.name,d.premiered.slice(0,4),d.network?.name||d.webChannel?.name||'',d.genres,d.image.medium,d.externals.imdb])
  }
  await pause(850)
 }
}
async function films(){
 const rows=await get('https://raw.githubusercontent.com/meilisearch/datasets/main/datasets/movies/movies.json')
 const ids=new Set([27205,157336,155,13,550,603,278,238,680,597,19995,299536,299534,324857,569094,346698,872585,438631,10681,862,12,508442,150540,354912,2062,14160,585,9806,10191,10193,8587,120,121,122,671,672,673,674,675,767,12444,12445,105,11,1891,1892,49521,634649,808,809,10138,118340,24428,1726,22,329,98,244786,313369,314365,372058,10515,4935,8392,128,12429,37797,471707,13398,598,666,1895,10315,143,100,664,424,475557,398978,68718,16869,77,272,49026,194,103,807,637,1124,11423,11324,152601,38,106646,264660,335984,78,76341,329865,286217,764,1091,38,361743,420818,337404,447332,419430,458723,381288,493922,530385,694,348,539,539885,185,129,122906,372754,86270,45269,20453,11362,993,274,62,18,4922,4348,283366,337339,118,4951,324786,607,18785,10719,11216,8966,76,10625,360814,517814,466272,334541,391713,12405,332562,316029,376867,194662,228150,11770,210577,64682,20352,6075])
 for(const x of rows||[])if(ids.has(x.id))report('movie',[x.id,x.title,x.release_date,x.poster,x.genres])
}
async function reading(){
 for(const format of ['manhwa','novel','manga']){
  const base='https://kitsu.app/api/edge/manga?filter[subtype]='+format+'&sort=-userCount&page[limit]=20'
  const res=await get(base)
  if(res?.data?.length)for(const {id,attributes:d} of res.data){
   if(d.nsfw||d.ageRating==='R18'||!d.posterImage||d.subtype!==format)continue
   report('kitsu',[format,id,d.titles?.en||d.canonicalTitle,d.canonicalTitle,d.startDate,d.posterImage.medium,d.chapterCount])
  }
  await pause(1200)
 }
}
async function comics(){
 for(const lang of ['ko','ja']){
  const res=await get('https://api.mangadex.org/manga?originalLanguage[]='+lang+'&contentRating[]=safe&includes[]=cover_art&includes[]=author&order[followedCount]=desc&limit=60')
  if(!res?.data)continue
  for(const {id,attributes:d,relationships:rels} of res.data){
   const title=d.title.en||Object.values(d.title)[0]
   const cover=rels.find(x=>x.type==='cover_art')?.attributes?.fileName
   if(!cover||d.contentRating!=='safe')continue
   report('manga',[lang,id,title,d.altTitles.find(x=>x['pt-br'])?.['pt-br'],d.year,rels.filter(x=>x.type==='author').map(x=>x.attributes?.name),d.tags.filter(x=>x.attributes.group==='genre').map(x=>x.attributes.name.en),cover,d.links?.mal,d.links?.al])
  }
  await pause(1500)
 }
}
const only=process.argv[2]
if(only==='full')await Promise.all([shows(),films()])
async function editions(){
 for(const type of ['manhwa','novel','manga']){
  for(let page=0;page<5;page++){
   let url='https://kitsu.app/api/edge/manga?filter[subtype]='+type+'&sort=-userCount&page[limit]=20&page[offset]='+page*20+'&include=genres,mappings,mangaStaff.person'
   let doc=await get(url)
   if(!doc?.data?.length)break
   let link=r=>doc.included?.find(x=>x.id===r?.id&&x.type===r?.type)
   for(const {id,attributes:d,relationships:rels} of doc.data){
    if(d.nsfw||d.ageRating==='R18'||!d.posterImage||d.subtype!==type)continue
    const related=name=>(rels[name]?.data||[]).map(link).filter(Boolean)
    const genres=related('genres').map(x=>x.attributes.name)
    const authors=related('mangaStaff').map(x=>link(x.relationships.person?.data)?.attributes?.name)
    const mal=related('mappings').find(x=>x.attributes.externalSite==='myanimelist/manga')?.attributes?.externalId
    report('edition',[type,id,d.titles?.en||d.canonicalTitle,d.canonicalTitle,d.startDate,d.posterImage.medium,d.chapterCount,authors,genres,mal])
   }
   await pause(1100)
  }
 }
}
async function images(){
 for(const url of ['https://m.media-amazon.com/images/P/6555320354.01._SX400_.jpg','https://covers.openlibrary.org/b/isbn/9786555320350-M.jpg?default=false','https://images-na.ssl-images-amazon.com/images/P/6555320354.01.L.jpg','https://m.media-amazon.com/images/P/8595084742.01._SX400_.jpg','https://cdn.jsdelivr.net/gh/MrrLexy/boardgame-assets@main/covers/13.png','https://media.kitsu.app/manga/poster_images/54114/medium.jpg']){
  try{const r=await fetch(url,{signal:AbortSignal.timeout(8000)});console.log('Capa',url,r.status,(await r.arrayBuffer()).byteLength)}catch{console.log('Sem imagem',url)}
 }
}
await Promise.all([editions(),comics(),images()])
if(only==='jikan')await jikan()
if(only==='basic')await reading()
