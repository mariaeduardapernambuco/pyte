export function tally(profiles,id,own){
  const seen=new Set(), votes=[],reviews=[]
  for(const p of profiles){
    if(!p.handle||p.handle===own||p.example||seen.has(p.handle))continue
    seen.add(p.handle)
    const event=p.history?.find(e=>e.media.id===id)
    const review=p.reviews?.find(e=>e.media.id===id)
    const item=p.lists?.flatMap(l=>l.items).find(e=>e.id===id&&e.rating)
    const r=event?.rating||review?.rating||item?.rating
    if(Number.isInteger(r)&&r>=1&&r<=10)votes.push(r)
    if(review?.text)reviews.push({handle:p.handle,text:review.text})
  }
  const counts=Array(10).fill(0)
  for(const n of votes)counts[n-1]++
  return {counts,total:votes.length,mean:votes.length?votes.reduce((a,b)=>a+b,0)/(2*votes.length):null,reviews}
}
export function movieScreen({root,m,waitMarkup,entry,viewer,local,edit,share,tip,api,poster,esc,icon}){
  if(!m||m.type!=='movie'){
    root.innerHTML='<div class="quiet">Filme indisponível. <button data-page="explore">Explorar</button></div>'
    return
  }
  const number=n=>Number(n).toLocaleString('pt-BR',{maximumFractionDigits:2})
  const external=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
  document.title=m.title+' • Pyte'
  root.innerHTML=`<section class="filmPage"><button class="link" data-page="explore">← Explorar</button>
    <section class="cineHead"><div class="cinePoster">${poster(m)}</div><div class="cineTitle">
      <small>${['Filme',m.year,m.total?Math.floor(m.total/60)+'h '+m.total%60+'min':''].filter(Boolean).map(esc).join(' · ')}</small>
      <h1>${esc(m.title)}</h1><p>${m.creator?'Direção de '+esc(m.creator):''}</p><small>${(m.genres||[]).map(esc).join(' · ')}</small>
      <div class="buttons"><button class="primary" id="logFilm">${icon(entry?'check':'plus',18)}${entry?'Editar registro':'Registrar filme'}</button>
      ${viewer&&!local?'<button class="secondary" id="tipFilm">Indicar</button>':''}<button class="secondary" id="sendFilm">${icon('share',17)} Compartilhar</button></div>
      ${entry?.rating?'<b>Sua nota ★ '+number(entry.rating/2)+' / 5</b>':''}</div>
    </section>
    <div class="filmBody"><div><section class="filmSummary"><h2>Sinopse</h2><p></p><small></small></section>
    <div class="filmBlock filmChart" aria-live="polite"><h2>Notas no Pyte</h2><small>${waitMarkup}</small></div><div class="filmReviews"></div></div>
    <div><section class="filmBlock"><h2>Onde assistir <small>Brasil</small></h2><div class="filmWatch"></div></section>
    <section class="filmBlock"><h2>Outros sites</h2><div class="filmScores"></div></section></div></div>
    <details><summary>Sobre as fontes</summary><p>Disponibilidade por JustWatch. Valores datados podem mudar. A média do Pyte considera uma nota por perfil, sem a sua e sem exemplos.</p><small>This product uses the TMDB API but is not endorsed or certified by TMDB.</small></details></section>`
  const node=root.querySelector('.filmPage'),q=s=>node.querySelector(s)
  const img=q('.cinePoster img')
  if(img){img.loading='eager';img.fetchPriority='high'}
  q('#logFilm').onclick=e=>edit(m,e.currentTarget)
  if(viewer&&!local)q('#tipFilm').onclick=()=>tip(m)
  q('#sendFilm').onclick=()=>share(m,entry?.rating||0,img?.src||'')
  function populate(d={}){
    q('.filmSummary p').textContent=d.summary||m.about||'Sinopse ainda indisponível.'
    q('.filmSummary small').textContent=d.summarySource||m.source||''
    if(d.backdrop&&!q('.filmBackdrop')){
      const pic=document.createElement('img')
      pic.className='filmBackdrop';pic.src=d.backdrop;pic.alt='';q('.cineHead').prepend(pic)
    }
    const labels={flatrate:'Assinatura',free:'Grátis',ads:'Com anúncios',rent:'Aluguel',buy:'Compra'}
    const offers=Object.entries(labels).map(([k,label])=>d.providers?.[k]?.length?
      '<div class="filmOffer"><b>'+label+'</b><div>'+d.providers[k].map(n=>'<span>'+esc(n)+'</span>').join('')+'</div></div>':'').join('')
    q('.filmWatch').innerHTML=(offers||'<p>Sem opções confirmadas.</p>')+
      external(d.watch||'https://www.justwatch.com/br/busca?q='+encodeURIComponent(m.title),'Conferir no JustWatch')+
      '<small>'+esc([d.liveWatch?'JustWatch via TMDB':'JustWatch',d.providerDate||d.date].filter(Boolean).join(' · '))+'</small>'
    const scores=[]
    const row=(label,value,url,note)=>scores.push('<div><span>'+(url?external(url,label):esc(label))+'<small>'+esc(note)+'</small></span><b>'+esc(value)+'</b></div>')
    if(d.score)row('IMDb',number(d.score)+'/10','https://www.imdb.com/title/'+d.imdb+'/',d.liveScore?'OMDb':'JustWatch · '+d.date)
    if(d.critic!=null)row('Rotten Tomatoes',d.critic+'%',d.rt,d.liveCritic?'Crítica · OMDb':'Crítica · '+d.date)
    if(d.audience!=null)row('Rotten Tomatoes',d.audience+'%',d.rt,'Público · '+d.date)
    if(d.tmScore)row('TMDB',number(d.tmScore)+'/10','https://www.themoviedb.org/movie/'+d.tmdb,'Público')
    if(d.metascore!=null)row('Metacritic',d.metascore+'/100','','OMDb')
    q('.filmScores').innerHTML=scores.join('')||[d.imdb?external('https://www.imdb.com/title/'+d.imdb+'/','Ver nota no IMDb'):'',d.tmdb?external('https://www.themoviedb.org/movie/'+d.tmdb,'Ver nota no TMDB'):''].join('')||'<small>Sem notas confirmadas.</small>'
  }
  populate(m.film)
  if(m.film&&!local)api('movie/'+encodeURIComponent(m.id)).then(d=>{if(node.isConnected)populate(d)}).catch(()=>{})
  if(local){
    q('.filmChart').innerHTML='<h2>Notas no Pyte</h2><small>O gráfico de outras pessoas fica disponível com a comunidade online.</small>'
    return
  }
  api('community').then(profiles=>{
    if(!node.isConnected)return
    const {counts,mean,total,reviews}=tally(profiles,m.id,viewer?.profile?.handle)
    const max=Math.max(...counts,1)
    q('.filmChart').innerHTML='<h2>Notas no Pyte <strong>'+(total?'★ '+number(mean):'—')+'</strong></h2><small>'+total+' '+(total===1?'avaliação':'avaliações')+' de outras pessoas</small>'+
      '<div class="filmBars">'+counts.map((n,i)=>`<div title="${number((i+1)/2)} estrelas · ${n} votos"><b>${n||''}</b><i style="height:${n?Math.max(5,90*n/max):2}px"></i><small>${number((i+1)/2)}</small></div>`).join('')+'</div>'+
      (total?'':'<small>Ainda não há notas compartilhadas com você.</small>')
    if(reviews.length)q('.filmReviews').innerHTML='<h2>Resenhas</h2>'+reviews.map(r=>`<article><button class="link" data-visit="${esc(r.handle)}">@${esc(r.handle)}</button><p>${esc(r.text)}</p></article>`).join('')
  }).catch(()=>q('.filmChart').textContent='Não foi possível carregar as avaliações.')
}
