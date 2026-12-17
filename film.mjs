// Only the curated numeric IDs in the local catalog can be used for outbound requests.
const cache=new Map()
async function read(url,headers={}){
  const r=await fetch(url,{headers,redirect:'error',signal:AbortSignal.timeout(5000)})
  if(!r.ok)throw new Error('Fonte indisponível')
  return r.json()
}
export async function movieData(item){
  const base=item.film
  if(!base)return {summary:item.about||'',providers:{}}
  const previous=cache.get(item.id)
  if(previous&&previous.expires>Date.now())return previous.value
  const value={...base,summary:item.about,summarySource:'Pyte',scoreSource:'IMDb via JustWatch'}
  const tasks=[]
  if(process.env.TMDB_TOKEN)tasks.push((async()=>{
    const x=await read('https://api.themoviedb.org/3/movie/'+base.tmdb+'?language=pt-BR&append_to_response=watch%2Fproviders',{Authorization:'Bearer '+process.env.TMDB_TOKEN})
    if(x.id!==base.tmdb)return
    if(x.overview){value.summary=x.overview;value.summarySource='TMDB'}
    if(x.vote_count&&x.vote_average>0)value.tmScore=x.vote_average
    if(/^\/[a-zA-Z0-9_.-]+$/.test(x.backdrop_path))value.backdrop='https://image.tmdb.org/t/p/w1280'+x.backdrop_path
    const countries=x['watch/providers']?.results
    if(!countries)return
    const br=countries.BR||{}
    value.providers=Object.fromEntries(['flatrate','rent','buy','ads','free'].map(k=>[k,[...new Set((br[k]||[]).map(p=>p.provider_name))]]))
    value.providerDate=new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'})
    value.liveWatch=true
  })())
  if(process.env.OMDB_KEY)tasks.push((async()=>{
    const x=await read('https://www.omdbapi.com/?i='+base.imdb+'&apikey='+encodeURIComponent(process.env.OMDB_KEY))
    if(x.imdbID!==base.imdb)return
    if(+x.imdbRating>0&&+x.imdbRating<=10){value.score=+x.imdbRating;value.scoreSource='IMDb via OMDb';value.liveScore=true}
    const critic=x.Ratings?.find(r=>r.Source==='Rotten Tomatoes')?.Value
    if(/^\d{1,3}%$/.test(critic)&&parseInt(critic)<=100){value.critic=parseInt(critic);value.liveCritic=true}
    if(/^\d{1,3}$/.test(x.Metascore))value.metascore=Number(x.Metascore)
  })())
  const outcomes=await Promise.allSettled(tasks)
  value.partial=outcomes.some(r=>r.status==='rejected')
  cache.set(item.id,{expires:Date.now()+(value.partial?60000:21600000),value})
  return value
}
