import {movieScreen} from './film.js'
const waitMarkup=document.querySelector('#main .pyteWait')?.outerHTML||'Dando uma olhada…'
function pyteWait(context){
 return waitMarkup+(context?'<span class="lookContext"> '+g(context)+'</span>':'')
}
const standalone=document.documentElement.hasAttribute("data-offline")
const L=standalone?JSON.parse(document.getElementById("pyte-data").textContent):await Y("catalog")
let localProvider
const browserAPI=standalone?async(path,method,data)=>{
 if(!localProvider&&path==='me')return {user:null,entries:[],events:[]}
 if(!localProvider&&path.startsWith('movie/'))return V.get(decodeURIComponent(path.slice(6)))?.film||{}
 localProvider??=import('./local.js').then(({localAPI})=>localAPI(L,id=>Ye.get(id)||added.get(id)||w0(id)?.media))
 return (await localProvider)(path,method,data)
}:null
const initialIds=["movie:dune2","anime:52991","game:1145360","book:midnight","series:53647","manhwa:121496","novel:86769","board:catan","movie:spirited","game:367520","series:305","book:daisy","manhwa:132214","anime:32281","board:azul","novel:4570","series:38963","movie:interstellar","game:413150","book:poppy","manhwa:beauty","anime:21","novel:beginning","board:dixit","movie:parasite","game:1245620","series:5495","book:love","manhwa:empress","anime:16498","novel:74697","book:wind","game:1086940","movie:batman","comic:OL15479330M","comic:9780375714573","comic:lacos","comic:9780679406419","comic:9781607066019"]
const editorialIds=new Set(initialIds)
const latest=L.filter(m=>!editorialIds.has(m.id))
const itemsByType=new Map()
for(const item of L){
 if(!itemsByType.has(item.type))itemsByType.set(item.type,[])
 itemsByType.get(item.type).push(item)
}
var Vt=new Map(),e0={all:"Tudo",movie:"Filmes",series:"S\xE9ries",book:"Livros",comic:"HQs",game:"Videogames",board:"Jogos de mesa",anime:"Animes",manhwa:"Manhwas",novel:"Novels"},n0={movie:"Filme",series:"S\xE9rie",book:"Livro",game:"Videogame",board:"Jogo de mesa",anime:"Anime",manhwa:"Manhwa",novel:"Novel",comic:"HQ"},v0={movie:"Minutos",series:"Epis\xF3dios",book:"P\xE1ginas",comic:"P\xE1ginas",game:"Progresso (%)",board:"Partidas",anime:"Epis\xF3dios",manhwa:"Cap\xEDtulos",novel:"Cap\xEDtulos"},J={want:"Quero conhecer",active:"Em andamento",done:"Conclu\xEDdo",paused:"Em pausa",dropped:"Abandonei"},Q0={explore:"Explorar",shelf:"Minha estante",lists:"Listas",community:"Comunidade"},g=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),q=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\p{L}]+/gu," ").trim(),S=e=>g(String(e??"").replace(/(^|[\s([{—])"/gu,"$1\u201C").replace(/"/g,"\u201D").replace(/(^|[\s([{—])'(?=\S)/gu,"$1\u2018").replace(/'/g,"\u2019")),B0=e=>g(e).replace(/\b(ISBN|ASIN|BGG|TMDB|MAL|JPG|PNG|MB|HQs?)\b/g,"<abbr>$1</abbr>"),q0=e=>`<span class="wave">${Array.from(e,(a,t)=>`<span style="--step:${t}">${a===" "?"&nbsp;":g(a)}</span>`).join("")}</span>`,X=(e,a=!1)=>`<span class="tab" data-text="${g(e)}"><span>${a?q0(e):g(e)}</span></span>`,de='<svg class="inkLine" width="100%" height="9" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true"><path d="M3 7 Q76 0 197 5" pathLength="1" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>',Ut={eye:"M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0",camera:"M3 6H7L9 3H15L17 6H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",lock:"M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0V10M12 15v2",key:"M14 14a6 6 0 1 0-4-4L2 18v4h4v-3h3zM16 8h.1",palette:"M12 2a10 10 0 1 0 0 20c5 0-2-6 4-6 9 0 7-14-4-14M6 11h.1M9 7h.1M14 6h.1M18 10h.1",comment:"M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 1-2ZM8 9h9m-9 4h5",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",exit:"M10 3H4V21H10M9 12H22M17 7L22 12L17 17",gear:"M10 2h4l.7 2.7 2.1.9 2.5-1.2 2 3.5-2 2 .2 2.2-.2 2 2 2-2 3.5-2.5-1.2-2.1.9L14 22h-4l-.7-2.7-2.1-.9-2.5 1.2-2-3.5 2-2-.2-2 .2-2.2-2-2 2-3.5 2.5 1.2 2.1-.9zM15.5 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0",share:"M12 15V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2",filters:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",rows:"M3 4h5v6H3zM3 14h5v6H3zM12 5h9m-9 4h6m-6 6h9m-9 4h6",copy:"M9 8h11v13H9zM15 5V3H4v13h2",chart:"M4 4v16h17M9 15v-4m5 4V5m5 10V8",history:"M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2",arrow:"M4 12h16m-6-6 6 6-6 6",comic:"M3 3h18v18H3zM3 11h18M14 3l-3 8M9 11v10M13 15h5M13 18h2",community:"M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-1a8 6 0 0 1 16 0v1M17 4a4 4 0 0 1 0 8M20 15q3 2 3 5",explore:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16.5 7.5l-3 6-6 3 3-6z",shelf:"M3 4h4v16H3zM10 4v16M14 5l4-1 4 15-4 1z",diary:"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5zM3 7h4M3 12h4M3 17h4M11 8h6M11 12h4",lists:"M3 5h18M3 12h18M3 19h11M16 18l2 2 4-5",all:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",movie:"M3 10h18v9q0 2-2 2H5q-2 0-2-2zM3 10L2 6l17-4 1 4zM6 5l3 3M12 4l3 3",series:"M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 2l4 5 4-5M10 11l5 3-5 3z",book:"M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15",game:"M2 16L4 8Q5 4 10 6h4q5-2 6 2l2 8q0 6-5 1l-2-2H9l-2 2q-5 5-5-1M6 11h4M8 9v4M15 12h.3M18 10h.3",board:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M7.5 7.5h.4M16 7.5h.4M12 12h.4M7.5 16h.4M16 16h.4",anime:"M10 3Q11 11 19 12 11 13 10 21 9 13 2 12 9 11 10 3M19 2v5M16.5 4.5h5M19 17v4M17 19h4",manhwa:"M5 3h14q2 0 2 2v11q0 2-2 2h-6l-6 4v-4H5q-2 0-2-2V5q0-2 2-2M7 8h10M7 13h6",novel:"M4 19a2 2 0 0 1 2-2h14V3H6a2 2 0 0 0-2 2v14q0 2 2 2h14M10 3v9l3-2 3 2V3",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",person:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",plus:"M5 12h14M12 5v14",close:"M6 6l12 12M18 6L6 18",check:"M4 12l5 5L20 6",prev:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",heart:"M12 21L3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z",star:"M12 2l3 6.6 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1z",mix:"M3 6h2c6 0 7 12 14 12h2M17 14l4 4-4 4M3 18h2q2 0 4-3M14 9q3-3 5-3h2M17 2l4 4-4 4"};function T(e,a=20){return`<svg class="ico" width="${a}" height="${a}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${Ut[e]}"/></svg>`}function W(e){let src=e.cover;
return `<span class="poster ${g(e.type)}"><span class="art" aria-hidden="true"><b>${S(e.title)}</b></span>${src?`<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${g(src)}">`:""}</span>`
}
function G(e,a){return Object.entries(e).map(([t,o])=>`<option value="${g(t)}" ${t===a?"selected":""}>${g(o)}</option>`).join("")}var U=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),a0=e=>new Date(e+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"});function m0(e){e&&(e.classList.remove("hasError"),e.offsetWidth,e.classList.add("hasError"))}function X0(e,a=!1){let t=a?3:6;return`<div class="loadPanel" role="status">${pyteWait(e)}
 <div aria-hidden="true" class="${a?"dummyPeople":"dummyWorks"}">${"<div><i></i><i></i><i></i></div>".repeat(t)}</div></div>`}function Ca(){let e=document.getElementById("toast"),a;function t(){clearTimeout(a),e.classList.remove("show"),e.inert=!0}function o(){clearTimeout(a),a=setTimeout(t,3800)}return e.innerHTML=`<span role="status"></span><button aria-label="Fechar aviso">${T("close",17)}</button>`,e.inert=!0,e.querySelector("button").onclick=t,e.onmouseenter=e.onfocusin=()=>clearTimeout(a),e.onmouseleave=e.onfocusout=o,document.addEventListener("invalid",r=>{let i=r.target;i.form?.querySelector(":invalid")===i&&m0(i.closest("label")||i)},!0),document.addEventListener("input",r=>{r.target.closest(".hasError")?.classList.remove("hasError")}),(r,i=!1)=>{e.inert=!1,e.querySelector("span").textContent=r,e.classList.toggle("failure",i),e.classList.add("show"),o()}}function ba(root){
 if(!('IntersectionObserver' in window))return
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const selector='.pagehead h1,.sectionhead h2,.prefs>h1,.entryForm h2,.analysis .figures,.shelf,.activityRow,.socialGrid>article,.grid>article,.grid>.tile'
 const seen=new WeakSet()
 const io=new IntersectionObserver(list=>{
  for(const el of list)if(el.isIntersecting){
   const n=el.target
   io.unobserve(n);seen.add(n)
   if(n.isConnected&&!motion.matches)n.classList.add(n.matches('h1,h2')?'in-light':'pyte-enter')
  }
 },{rootMargin:'45px 0px'})
 let frame=0
 function rebuild(){
  frame=0;io.disconnect()
  if(!motion.matches)for(const el of root.querySelectorAll(selector))if(!seen.has(el))io.observe(el)
 }
 const mo=new MutationObserver(records=>{
  if(!frame&&!motion.matches&&records.some(r=>r.target===root||r.target.id==='results'||r.target.id==='feed'||r.target.matches?.('.analysis,.allCovers,.grid')))frame=requestAnimationFrame(rebuild)
 })
 mo.observe(root,{childList:true,subtree:true});motion.addEventListener('change',rebuild);rebuild()
}
function He(e){let a=matchMedia("(prefers-reduced-motion: reduce)"),t=0;function o(){cancelAnimationFrame(t);for(let i of e.children)i.style.removeProperty("--proximity")}function r(i){cancelAnimationFrame(t),!a.matches&&(t=requestAnimationFrame(()=>{if(e.classList.contains("dragging"))return o();let s=Array.from(e.children),c=s.map(h=>h.getBoundingClientRect()),n=c.filter(h=>h.width);if(!n.length)return;let A=n.length>1?(n.at(-1).right-n[0].left)/n.length:n[0].width;c.forEach(({left:h,width:l},f)=>{let d=Math.abs(i-h-l/2)/A,u=l&&d<1.72?(1+Math.cos(d*Math.PI/1.72))/2:0;s[f].style.getPropertyValue("--proximity")!==u.toFixed(2)&&s[f].style.setProperty("--proximity",u.toFixed(2))})}))}e.addEventListener("pointermove",i=>{(!i.buttons&&i.pointerType==="mouse")&&r(i.clientX)}),e.addEventListener("pointerdown",i=>{if(i.pointerType==="mouse")r(i.clientX)}),e.addEventListener("pointerup",i=>{i.pointerType!=="mouse"&&o()});for(let i of["pointerleave","pointercancel","focusout","scroll"])e.addEventListener(i,o);e.addEventListener("focusin",i=>{if(!i.target.matches(":focus-visible"))return;let s=i.target.getBoundingClientRect();r(s.left+s.width/2)})}var Oe=matchMedia("(prefers-reduced-motion: reduce)"),V0=new Map;Oe.addEventListener("change",()=>{for(let e of V0.values())e.cancel()});function U0(e,a){if(Oe.matches||!e.animate)return;V0.get(e)?.cancel();let t=e.tagName==="DIALOG",o=a?(a.left+a.width/2-innerWidth/2)*.36:0,r=a?(a.top+a.height/2-innerHeight/2)*.36:0,i=t?"center center":"50% 25vh",s=e.animate([{opacity:t?.22:.5,transformOrigin:i,transform:"translate("+o+"px,"+r+"px) scale("+(t?.94:.99)+")"},...t?[{offset:.74,opacity:1,transformOrigin:i,transform:"scale(1.014)"}]:[],{opacity:1,transformOrigin:i,transform:"none"}],{duration:t?190:135,easing:"ease-out"});V0.set(e,s),s.onfinish=s.oncancel=()=>{V0.get(e)===s&&V0.delete(e)}}function Ia(e,a){let t,o=()=>e.getAttribute("aria-expanded")==="true";function r(s){s!==o()&&(clearTimeout(t),e.setAttribute("aria-expanded",String(s)),e.setAttribute("aria-label",s?"Fechar menu":"Abrir menu"),a.inert=!s,a.classList.toggle("folding",!s),s?(a.hidden=!1,a.scrollTop=0):Oe.matches?a.hidden=!0:t=setTimeout(()=>a.hidden=!0,165))}e.addEventListener("click",s=>{r(!o()),o()&&!s.detail&&a.querySelector("button")?.focus()});let i=s=>{!e.contains(s.target)&&!a.contains(s.target)&&r(!1)};return document.addEventListener("click",i),document.addEventListener("focusin",i),a.addEventListener("click",s=>{s.target.closest("button")&&(r(!1),e.focus({preventScroll:!0}))}),document.addEventListener("keydown",s=>{if(!o())return;if(s.key==="Escape"){r(!1),e.focus();return}if(!["ArrowUp","ArrowDown","Home","End"].includes(s.key))return;s.preventDefault();let c=Array.from(a.querySelectorAll("button")),n=c.indexOf(document.activeElement),A=s.key==="Home"?0:s.key==="End"||n===-1&&s.key==="ArrowUp"?c.length-1:(n+c.length+(s.key==="ArrowDown"?1:-1))%c.length;c[A]?.focus()}),()=>r(!1)}function he(e,a){return`<button type="button" class="eraseIcon" data-erase="event" data-ref="${g(e)}" title="Apagar registro" aria-label="Apagar registro de ${g(a)}">${T("trash",18)}</button>`}function ya(e,a,t,o){let r={event:["Apagar registro?",t&&`${g(a.title)} \xB7 ${a0(t.date)} \xB7 ${J[t.status]}`,"Este registro sai do hist\xF3rico e dos gr\xE1ficos. A obra, o progresso atual e a resenha ficam na estante.","Apagar registro"],history:["Limpar hist\xF3rico?","","Todos os registros, anota\xE7\xF5es privadas e emo\xE7\xF5es ser\xE3o apagados. Os gr\xE1ficos ficar\xE3o vazios. Voc\xEA mant\xE9m a estante, o progresso atual, as notas, as resenhas, os favoritos e as listas.","Limpar hist\xF3rico"],review:["Apagar resenha?",g(a?.title),"O texto ser\xE1 apagado do perfil, da estante e dos registros anteriores desta obra. Coment\xE1rios e curtidas da resenha tamb\xE9m ser\xE3o removidos. Sua nota e seu progresso ser\xE3o mantidos.","Apagar resenha"],all:["Apagar minhas atividades?","","Isso apaga toda a estante, o hist\xF3rico, os favoritos, as notas, as anota\xE7\xF5es, as resenhas e as listas. Seus coment\xE1rios e curtidas tamb\xE9m ser\xE3o apagados."+(o?" Sua conta e seu perfil ser\xE3o mantidos.":" Sua conta, seu perfil e suas amizades ser\xE3o mantidos."),"Apagar atividades"]},[i,s,c,n]=r[e];return`<form method="dialog" id="confirmRemoval">
 <h2 id="eraseTitle">${i}</h2>${s?`<b>${s}</b>`:""}
 <p>${c}</p><strong>N\xE3o \xE9 poss\xEDvel desfazer.</strong>
 ${e==="all"?'<label>Digite APAGAR para confirmar<input required autocomplete="off" spellcheck="false" pattern="APAGAR" name="confirm"></label>':""}
 <div class="formMessage" role="alert"></div>
 <div class="buttons"><button type="button" class="secondary" autofocus>Cancelar</button><button class="primary removeNow">${n}</button></div>
 </form>`}var ue=e=>String(e||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\d]+/gu," ").trim(),Zt=/\b(?:sketch ?books?|sketch ?pads?|drawing pads?|blank books?|blank journals?|lined journals?|guided journals?|dot grid|notepads?|note cards?|boxed notes|sticky notes|stationery|writing sets?|pencil cases?|pencil sets?|pen sets?|gel pens?|ballpoint pens?|eraser sets?|postcard sets?|postcard books?|sticker sheets?|wall calendars?|weekly planners?|jigsaw puzzles?|cadernos? (?:de |para )(?:desenho|anotacoes|esbocos)|blocos? de notas|kits? de (?:lapis|canetas?|papelaria)|canetas? (?:gel|esferograficas)|lapis de cor|agendas? (?:escolares?|diarias?|semanais?)|calendarios? de parede)\b/,Pa=/(?:^| )(?:pencils|erasers|pens|notebooks|notebook set|journal set|planners?|postcards|bookmarks|magnets|stickers|lapis|canetas|borrachas|marcadores de pagina|adesivos)(?: set| pack| kit| \d+ pcs?)?$/,Jt=/^(?:stationery|non book|nonbook|calendar|cards|blank book|diary|journal|notebook|pencils?|pens?|erasers?|toy|accessory|miscellaneous supplies|poster|puzzle|papelaria|canetas?|lapis|borrachas?)$/,Kt=/\b(?:comics?|comic books?|comic strips?|graphic novels?|graphic nonfiction|graphic memoirs?|graphic adaptations?|sequential art|quadrinhos|gibis?|hqs?|banda desenhada|bande dessinee|historietas|manga)\b/;function M0(e){let a=ue(e.title),t=ue(e.subtitle),o=[].concat(e.subject||[],e.subjects||[]).map(ue),r=[].concat(e.format||[],e.physical_format||[]).map(ue),i=[a,t].filter(Boolean).join(" ");if(!a||Zt.test(i)||Pa.test(a)||Pa.test(t)||/\b(?:calendar|calendario|planner|agenda|diary|journal|notebook) (?:19|20)\d\d\b|\b(?:19|20)\d\d (?:calendar|calendario|planner|agenda|diary|journal|notebook)\b/.test(i)||/\b(?:calendars?|calendarios?|desk pads?|memo pads?|gift sets?|pencil pouches?|jogos de canetas|kits de papelaria)$/.test(a)||/^(?:canetas|lapis|borrachas|pens|pencils|erasers) (?:do |da |de |tematicas? |set |pack )/.test(i)||/\b(?:notebook|memo pad|pen pack|pencil pack|eraser pack|agenda escolar|diario em branco)$/.test(a)&&!/^(?:the|a|my) notebook$/.test(a)&&!o.some(n=>/\b(?:fiction|romance|ficcao|biography|poetry)\b/.test(n))||/\b(?:totoro|ghibli) (?:journal|diary|calendar|pencil|pen|eraser|agenda|caderno)$/.test(a)||r.length&&r.every(n=>Jt.test(n))||o.some(n=>/^(?:blank books|blank journals|stationery|papelaria|paper products|notebooks blank)$/.test(n)))return null;if(/^(?:the art of|a arte de|a arte do|a arte da|how to draw|como desenhar)\b|\b(?:art book|artbook|coloring book|picture book|livro de colorir)\b/.test(a))return"book";let s=o.some(n=>Kt.test(n)&&!/\b(?:criticism|history and criticism|study and teaching|how to|historia e critica)\b/.test(n)),c=/\b(?:graphic novels?|graphic memoir|em quadrinhos|gibi|hq|comic book|film comic|banda desenhada)\b/.test(i);return s||c?"comic":"book"}var L0={pages:"P\xE1ginas",issues:"Edi\xE7\xF5es",volumes:"Volumes",chapters:"Cap\xEDtulos"};function Sa(e){let a=null,t=!1;function o(){let i=e.scrollWidth>e.clientWidth;return e.classList.toggle("draggable",i),i}e.addEventListener("pointerenter",o),e.addEventListener("pointerdown",i=>{if(t=!1,i.pointerType!=="mouse"||i.button!==0||!o())return;(i.target.closest("button")||e).setPointerCapture(i.pointerId),a={id:i.pointerId,x:i.clientX,left:e.scrollLeft}}),e.addEventListener("pointermove",i=>{if(!a||a.id!==i.pointerId)return;let s=i.clientX-a.x;!t&&Math.abs(s)<6||(t=!0,e.classList.add("dragging"),e.scrollLeft=a.left-s)});function r(i){a?.id===i.pointerId&&(a=null,e.classList.remove("dragging"))}for(let i of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(i,r);e.addEventListener("click",i=>{!t||i.detail===0||(t=!1,i.preventDefault(),i.stopPropagation())},!0)}var wa=["Fic\xE7\xE3o cient\xEDfica, Aventura","Fantasia, Aventura, Drama","A\xE7\xE3o, RPG","Fantasia, Drama","Drama, Com\xE9dia","Fantasia, A\xE7\xE3o","Mist\xE9rio, Drama","Estrat\xE9gia","Fantasia, Aventura, Anima\xE7\xE3o","A\xE7\xE3o, Aventura","Fic\xE7\xE3o cient\xEDfica, Suspense","Drama, Romance","Fantasia, A\xE7\xE3o","Romance, Fantasia, Anima\xE7\xE3o","Estrat\xE9gia","Fantasia, A\xE7\xE3o","Drama, Terror","Fic\xE7\xE3o cient\xEDfica, Drama","Simula\xE7\xE3o, RPG","Fantasia, Guerra","Romance, Com\xE9dia","Aventura, Fantasia","Fantasia, Aventura","Festa","Drama, Suspense","RPG, A\xE7\xE3o","Fic\xE7\xE3o cient\xEDfica, Terror","Romance, Com\xE9dia","Fantasia, Romance","A\xE7\xE3o, Fantasia","Fantasia, Drama","Fantasia, Aventura","RPG, Fantasia","A\xE7\xE3o, Mist\xE9rio","Super-her\xF3is, Drama","Autobiografia, Hist\xF3ria","Aventura, Com\xE9dia","Biografia, Hist\xF3ria","Fic\xE7\xE3o cient\xEDfica, Fantasia"],$t=new Map(initialIds.map((id,i)=>[id,wa[i].split(", ")])),Ba=new Map(Object.entries({action:"A\xE7\xE3o",adventure:"Aventura",animation:"Anima\xE7\xE3o",comedy:"Com\xE9dia",fantasy:"Fantasia","science fiction":"Fic\xE7\xE3o cient\xEDfica","sci fi":"Fic\xE7\xE3o cient\xEDfica",thriller:"Suspense",horror:"Terror",mystery:"Mist\xE9rio",history:"Hist\xF3ria",sports:"Esporte",war:"Guerra",documentary:"Document\xE1rio",family:"Fam\xEDlia",supernatural:"Sobrenatural",music:"M\xFAsica","action adventure":"A\xE7\xE3o e aventura",psychological:"Psicol\xF3gico",historical:"Hist\xF3ria"}));for(let e of wa.flatMap(a=>a.split(", ")))Ba.set(q(e),e);function Z0(e){let t=(Array.isArray(e.genres)?e.genres:$t.get(e.id)||[]).map(o=>String(o).trim().slice(0,48)).filter(Boolean).map(o=>Ba.get(q(o))||o[0].toUpperCase()+o.slice(1));return[...new Set(t)].slice(0,12)}var Ma=["Alegre","Comovida","Curiosa","Tensa","Relaxada","Inspirada","Surpresa","Triste","Indiferente"];function La(e){return`<fieldset class="moodInput"><legend>Como voc\xEA se sentiu?</legend>${Ma.map((a,t)=>`<label class="mood shade${t%5}"><input type="checkbox" name="moods" value="${a}" ${e?.moods?.includes(a)?"checked":""}>${a}</label>`).join("")}</fieldset>
 <label>Nota privada ou cita\xE7\xE3o<textarea name="note" rows="2" maxlength="1600" placeholder="Guarde um trecho ou uma ideia deste momento."></textarea></label>`}function fe(e){return`<span class="moods">${(e.moods||[]).map(a=>`<span class="mood shade${Ma.indexOf(a)%5}">${g(a)}</span>`).join("")}</span>${e.note?`<span class="excerpt">${g(e.note)}</span>`:""}`}function ge(e,a,t=!0){if(e.type==="game")return a.progress+"%";let o=(e.type==="comic"?L0[a.unit]:null)||v0[e.type];return a.progress+(t&&a.total?" / "+a.total:"")+" "+o.toLowerCase()}function Re(e,a){let t=a.filter(r=>r.id===e.id).sort((r,i)=>i.date.localeCompare(r.date)||i.changed-r.changed);if(!t.length)return"<p>Ainda n\xE3o h\xE1 registros no hist\xF3rico desta obra.</p>";let o=[...new Set(t.flatMap(r=>r.moods||[]))];return`<details class="summary"><summary>Resumo da obra</summary><p>Primeiro registro em ${a0(t.at(-1).date)}. \xDAltimo registro em ${a0(t[0].date)}.</p>
 ${fe({moods:o})}${t.some(r=>r.note)?`<h3>Suas anota\xE7\xF5es</h3>${t.filter(r=>r.note).map(r=>`<p>${S(r.note)}</p>`).join("")}`:""}</details>
 <div class="timeline">${t.map(r=>{let i=r.total?Math.round(r.progress/r.total*100):0;return`<div>${he(r.eventKey,e.title)}<small>${a0(r.date)} \xB7 ${J[r.status]}${r.rating?" \xB7 \u2605 "+r.rating/2:""}</small>
  <b>${ge(e,r)}${r.total&&e.type!=="game"?" \xB7 "+i+"%":""}</b>
  ${fe(r)}${r.review?`<p>${S(r.review)}</p>`:""}</div>`}).join("")}</div>`}function za(e,a,t){let[o,r]=a.split("-").map(Number),i=new Date(o,r-1,1),s=new Date(o,r,0).getDate(),c=new Map,n=e.filter(l=>l.date.startsWith(a));for(let l of n)c.set(l.date,1+(c.get(l.date)||0));let A=new Set(n.filter(l=>l.status==="done").map(l=>l.id)).size,h=l=>a+"-"+String(l).padStart(2,"0");return`<aside class="calendar"><div class="controls"><button data-month="-1" aria-label="M\xEAs anterior">${T("prev",16)}</button><b>${i.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</b><button data-month="1" aria-label="Pr\xF3ximo m\xEAs" ${a>=U().slice(0,7)?"disabled":""}>${T("next",16)}</button></div>
 <div class="days">${"DSTQQSS".split("").map(l=>`<small>${l}</small>`).join("")}${"<span></span>".repeat(i.getDay())}${Array.from({length:s},(l,f)=>{let d=h(f+1);return`<button data-date="${d}" aria-pressed="${t===d}" ${c.has(d)?"":"disabled"} title="${c.get(d)||0} registros">${f+1}</button>`}).join("")}</div>
 <div class="totals"><span><b>${c.size}</b>${c.size===1?"dia ativo":"dias ativos"}</span><span><b>${A}</b>${A===1?"obra conclu\xEDda":"obras conclu\xEDdas"}</span></div>
 ${t?'<button class="link" data-date="">Mostrar todas as datas</button>':""}</aside>`}var Fe="Janeiro Fevereiro Mar\xE7o Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro".split(" "),Da=e=>String(e).padStart(2,"0"),xe=e=>e.genres?.length?e.genres:["Sem g\xEAnero"],J0=(e,a)=>a==="works"?new Set(e.map(t=>t.work)).size:e.reduce((t,o)=>t+o[a],0),me={works:"Obras",records:"Registros",done:"Conclus\xF5es"},Ga=()=>U().slice(0,4),_t=e=>e.reduce((a,t)=>t.date.slice(0,4)>a?t.date.slice(0,4):a,"")||Ga();function Ea(e,a,t){let o=new Map;for(let r of e)for(let i of a(r))o.has(i)||o.set(i,[]),o.get(i).push(r);return[...o].map(([r,i])=>[r,J0(i,t)]).filter(([,r])=>r).sort((r,i)=>i[1]-r[1])}function eo(e,a,{type:t="",genre:o="",metric:r="records"}={}){let i=a.length===7,s=e.filter(A=>A.date.startsWith(a)&&(!t||A.type===t)&&(!o||xe(A).includes(o))),c=i?new Date(+a.slice(0,4),+a.slice(5),0).getDate():12,n=Array.from({length:c},()=>[]);for(let A of s)n[Number(A.date.slice(i?8:5,i?10:7))-1].push(A);return{bins:n.map(A=>J0(A,r)),types:Ea(s,A=>[A.type],r),genres:Ea(s,xe,r),days:new Set(s.map(A=>A.date)).size,works:J0(s,"works"),records:J0(s,"records"),done:J0(s,"done")}}function pe(e,a,t,o){return`<label>${a}<select data-graph="${e}" aria-label="${a}">${(Array.isArray(t)?t:Object.entries(t)).map(([r,i])=>`<option value="${g(r)}" ${r===o?"selected":""}>${g(i)}</option>`).join("")}</select></label>`}function C0(e,a=_t(e),t={}){let o=a.slice(0,4),r=a.slice(5),i=e.every(P=>P.work!=null),s=e.every(P=>P.genres),{type:c="",genre:n="",metric:A=i?"works":"records",group:h="types"}=t,l=eo(e,a,{type:c,genre:n,metric:A}),f=Math.max(1,...l.bins),d=l[h],u=l[A],m=[...new Set(e.flatMap(xe))].sort((P,y)=>P.localeCompare(y,"pt-BR")),v=[...new Set([Ga(),o,...e.map(P=>P.date.slice(0,4))])].sort().reverse(),b=me[A],N=i?me:{records:me.records,done:me.done},k=h==="types"?"Por m\xEDdia":"Por g\xEAnero",$=r?Fe[+r-1]+" de "+o:o,C=P=>P===1?{works:"obra",records:"registro",done:"conclus\xE3o"}[A]:b.toLowerCase();return`<section class="analysis" data-period="${a}" aria-label="Gr\xE1ficos de atividade">
  <div class="chartFilters">
  ${pe("year","Ano",v.map(P=>[P,P]),o)}
  ${pe("month","Per\xEDodo",[["","Ano inteiro"],...Fe.map((P,y)=>[Da(y+1),P])],r)}
  ${pe("type","M\xEDdia",{"":"Todas as m\xEDdias",...Object.fromEntries(Object.entries(e0).slice(1))},c)}
  ${s?pe("genre","G\xEAnero",{"":"Todos os g\xEAneros",...Object.fromEntries(m.map(P=>[P,P]))},n):""}
  <button class="link resetGraph" data-reset-graph>Limpar filtros</button></div>
  <div class="metricTabs" aria-label="Contagem dos gr\xE1ficos">${Object.entries(N).map(([P,y])=>`<button data-metric="${P}" aria-pressed="${A===P}"><b>${l[P]}</b>${X(y)}</button>`).join("")}<span><b>${l.days}</b> Dias ativos</span></div>
  <div class="figures"><section><div class="plotHead"><h3>${b} por ${r?"dia":"m\xEAs"}</h3><small>${$}</small></div>
  <div class="bars ${r?"daily":""}">${l.bins.map((P,y)=>{let w=r?"Dia "+(y+1):Fe[y],p=w+" \xB7 "+P+" "+C(P);return`<button title="${p}" aria-label="${p}" ${r?"":'data-drill="'+Da(y+1)+'"'} style="--v:${P/f*100}%"><span>${P||""}</span><i></i><small>${r?!y||(y+1)%5===0?y+1:"":w.slice(0,3)}</small></button>`}).join("")}</div>
  <small class="graphHint" aria-live="polite">${l.records?u?r?"Selecione um dia para ver a quantidade.":"Selecione um m\xEAs para ver os dias.":"Nenhuma conclus\xE3o neste per\xEDodo.":"Nenhum registro de consumo neste per\xEDodo."}</small></section>
  <section><div class="plotHead"><h3>${k}</h3>${s?`<button class="link" data-group="${h==="types"?"genres":"types"}">${h==="types"?"Ver g\xEAneros":"Ver m\xEDdias"} ${T("arrow",15)}</button>`:""}</div>
  <div class="rankings">${d.map(([P,y],w)=>`<button data-rank="${g(P)}" style="--size:${100*y/d[0][1]}%"><span>${h==="types"?T(P,16)+e0[P]:g(P)}</span><b>${y}</b><i></i></button>`).join("")||"<p>Sem dados para os filtros escolhidos.</p>"}</div>
  ${h==="genres"?"<small>Uma obra pode aparecer em mais de um g\xEAnero.</small>":""}</section></div>
  <small class="metricInfo">${A==="works"?"Cada obra conta uma vez no per\xEDodo e uma vez em cada m\xEAs ou dia com atividade.":A==="records"?"Registros incluem atualiza\xE7\xF5es de progresso e repeti\xE7\xF5es.":"Cada conclus\xE3o conta uma vez por obra e por dia."} Inten\xE7\xF5es de consumo ficam de fora.</small>
 </section>`}function b0(e,a,t={}){let o=e.querySelector(".analysis");if(!o)return;let r=s=>o.querySelector('[data-graph="'+s+'"]')?.value||"";function i(s={},c=""){let{year:n,month:A,...h}={...t,year:r("year"),month:r("month"),type:r("type"),genre:r("genre"),...s};o.outerHTML=C0(a,n+(A?"-"+A:""),h),b0(e,a,h),c&&e.querySelector(".analysis "+c)?.focus({preventScroll:!0})}o.onchange=s=>i({},'[data-graph="'+s.target.dataset.graph+'"]'),o.onclick=s=>{let c=s.target.closest("button")?.dataset;if(c&&("resetGraph"in c&&(o.outerHTML=C0(a),b0(e,a)),c.metric&&i({metric:c.metric},'[data-metric="'+c.metric+'"]'),c.drill&&i({month:c.drill},"[data-graph=month]"),c.group&&i({group:c.group},"[data-group]"),c.rank)){let n=t.group==="genres"?"genre":"type";i({[n]:r(n)===c.rank?"":c.rank},"[data-graph="+n+"]")}},o.querySelectorAll(".bars button").forEach(s=>s.onfocus=s.onpointerenter=s.onclick=()=>o.querySelector(".graphHint").textContent=s.title)}var ao="Janeiro Fevereiro Mar\xE7o Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro".split(" "),ka=e=>String(e).padStart(2,"0"),Te=()=>U().split("-").map(Number),to=e=>Object.fromEntries(Array.from({length:Te()[0]-e+1},(a,t)=>[e+t,e+t])),ja=()=>`<div class="dateField"><b>Data do registro</b><input type="hidden" name="date" value="${U()}"><button id="dateBtn" type="button" aria-expanded="false">${T("diary",17)}<span>Hoje</span>${T("next",14)}</button></div>`;function Ha(e){let a=e.querySelector("#dateBtn"),t=e.querySelector("#dates"),o=e.elements.date,[r,i]=Te();function s(c){if(t.hidden=!c,a.setAttribute("aria-expanded",String(c)),!c)return;let n=new Date(r,i-1,1).getDay(),A=new Date(r,i,0).getDate(),h=l=>r+"-"+ka(i)+"-"+ka(l);t.innerHTML=`<div class="period"><button type="button" aria-label="M\xEAs anterior" data-step="-1" ${r===1900&&i===1?"disabled":""}>${T("prev")}</button>
   <select aria-label="M\xEAs">${G(Object.fromEntries(ao.map((l,f)=>[f+1,l])),String(i))}</select>
   <select aria-label="Ano">${G(to(1900),String(r))}</select>
   <button type="button" aria-label="Pr\xF3ximo m\xEAs" data-step="1" ${h(1).slice(0,7)>=U().slice(0,7)?"disabled":""}>${T("next")}</button></div>
   <div class="days">${[..."DSTQQSS"].map(l=>"<small>"+l+"</small>").join("")}${"<span></span>".repeat(n)}${Array.from({length:A},(l,f)=>`<button type="button" data-pick="${h(f+1)}" aria-pressed="${o.value===h(f+1)}" ${h(f+1)>U()?"disabled":""}>${f+1}</button>`).join("")}</div>
   <button type="button" class="link" data-pick="${U()}">Hoje \xB7 ${a0(U())}</button>`}a.onclick=()=>s(t.hidden),t.onchange=()=>{let c=t.querySelectorAll("select");r=+c[1].value,i=+c[0].value,r===Te()[0]&&(i=Math.min(i,Te()[1])),s(!0)},t.onclick=c=>{let n=c.target.closest("button")?.dataset;if(n?.step){let A=new Date(r,i-1+Number(n.step),1);r=A.getFullYear(),i=A.getMonth()+1,s(!0)}n?.pick&&(o.value=n.pick,a.querySelector("span").textContent=n.pick===U()?"Hoje":n.pick.split("-").reverse().join("/"),s(!1),a.focus())}}function Oa(e,a,t){let o=t.find(r=>r.name===e);return`<form id="editList"><h2>Editar lista</h2><input type="hidden" name="old" value="${g(e)}"><label>T\xEDtulo<input name="name" required maxlength="60" value="${g(e)}"></label>
 <label>Descri\xE7\xE3o<textarea name="description" maxlength="400" rows="2">${g(o?.description)}</textarea></label>
 <small>Selecione as obras da estante. As legendas acompanham a lista quando voc\xEA a compartilha.</small>
 <div>${[...a].sort((r,i)=>Number(i.lists.includes(e))-Number(r.lists.includes(e))).map(r=>`<div class="listItem"><label class="check"><input type="checkbox" name="ids" value="${r.media.id}" ${r.lists.includes(e)?"checked":""}>${W(r.media)}${g(r.media.title)} ${r.rating?"\u2605 "+r.rating/2:""}</label><input name="caption-${r.media.id}" maxlength="300" placeholder="Sua legenda" aria-label="Legenda de ${g(r.media.title)}" value="${g(o?.captions?.[r.media.id])}"></div>`).join("")}</div>
 <button class="primary">Salvar lista</button></form>`}var r0=(e,a="",t="")=>`<button class="link share" data-share="${[e.key||e.handle,a,t].filter(Boolean).map(encodeURIComponent).join("/")}">${T("share",17)} Compartilhar</button>`;function Ra(e,a,t){let o=a.filter(c=>c.lists.includes(e)),r=t.profile,i=t.meta.find(c=>c.name===e),s=r&&(r.visible&&r.lists.includes(e)||r.friendLists?.includes(e));return`<button class="link" data-page="lists">\u2190 Todas as listas</button><div class="sectionhead listHead"><h2>${S(e)}</h2><div class="buttons"><button class="primary" data-act="addList">+ Adicionar</button><button class="secondary" data-act="editList">Editar</button><button class="secondary" data-act="deleteList">Excluir</button></div></div>
 <p>${S(i?.description)}</p><div class="shareRow">${s?r0(r,"lista",i?.key||e):""}<button data-act="publishing" class="link">${s?"Visibilidade":"Compartilhar e definir acesso"}</button></div>
 <div class="grid">${o.map(c=>`<button class="tile" data-item="${c.media.id}">${W(c.media)}<b>${S(c.media.title)}</b><small>${J[c.status]} ${c.rating?" \xB7 \u2605 "+c.rating/2:""}</small><span class="caption">${S(i?.captions?.[c.media.id])}</span></button>`).join("")}</div>`}var Fa={};var Ne=e=>String(e||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),oo=e=>String(e||"").slice(0,4),ro=e=>e?.replace(/^http:/,"https:")||"",K0=new Map,ve=new Map;function D(e,a=5800){let t=K0.get(e);if(t?.until>Date.now())return Promise.resolve(t.data);if(ve.has(e))return ve.get(e);let o=fetch(e,{signal:AbortSignal.timeout(a),headers:typeof window<"u"?{}:{"User-Agent":"Pyte/1.0 (personal media catalog; Node.js)"}}).then(async r=>{if(!r.ok)throw Error("HTTP "+r.status);let i=await r.json();return K0.size>=180&&K0.delete(K0.keys().next().value),K0.set(e,{data:i,until:Date.now()+9e5}),i}).finally(()=>ve.delete(e));return ve.set(e,o),o}function Q(e,a,t,o,r,i,s,c,n,A){return a==="TVmaze"&&["53647","38963","5495"].includes(String(t))&&(t="tv"+t),{id:e+":"+t,type:e,title:Ne(o),creator:Ne(r),year:oo(i),cover:ro(s),total:Number(c)||0,about:Ne(n).slice(0,1300),source:a,link:A}}async function z0(e,a="q"){let t=await D("https://openlibrary.org/search.json?"+a+"="+e+"&lang=pt&limit=42&fields=key,title,subtitle,author_name,first_publish_year,cover_i,number_of_pages_median,subject,isbn,format,language,id_amazon"),o=r=>Number(/\b(?:coloring book|colouring book|livro de colorir|activity book)\b/i.test(r.title));return t.docs.flatMap(r=>{let i=M0(r);if(!i||!r.key)return[];let s=r.key.split("/").pop(),c=r.cover_i?"https://covers.openlibrary.org/b/id/"+r.cover_i+"-M.jpg":"",n=Q(i,"Open Library",s,r.title,r.author_name?.join(", "),r.first_publish_year,c,r.number_of_pages_median,r.subject?.slice(0,6).join(" \xB7 "),"https://openlibrary.org"+r.key),A=[].concat(r.id_amazon||[]).map(l=>String(l).toUpperCase());a==="id_amazon"&&A.includes(e)&&A.unshift(e);let h=[...new Set(A)].slice(0,4).map(l=>"ASIN:"+l);return[{...n,formats:r.format||[],languages:r.language||[],codes:[s,...h,...(r.isbn||[]).slice(0,12).map(l=>"ISBN:"+l)]}]}).sort((r,i)=>o(r)-o(i))}var I0={async movie(e){let a=async o=>(await D("https://itunes.apple.com/search?term="+e+"&country="+o+"&media=movie&entity=movie&limit=18")).results,t=[];try{t=await a("BR"),t.length||(t=await a("US"))}catch(o){if(typeof window>"u")throw o}return t.length?t.map(o=>({...Q("movie","iTunes",o.trackId,o.trackName,o.artistName,o.releaseDate,o.artworkUrl100?.replace("100x100","600x600"),Math.round(o.trackTimeMillis/6e4),o.longDescription,o.trackViewUrl),genres:[o.primaryGenreName].filter(Boolean)})):I0.board(e,"movie")},async series(e){return(await D("https://api.tvmaze.com/search/shows?q="+e)).map(({show:a})=>({...Q("series","TVmaze",a.id,a.name,a.network?.name||a.webChannel?.name||a.genres.join(", "),a.premiered,a.image?.medium,0,a.summary,a.url),genres:a.genres||[]}))},async book(e,a="q"){return(await z0(e,a)).filter(t=>t.type==="book")},async comic(e,a="q"){return(await z0(e,a)).filter(t=>t.type==="comic")},async game(e){return(await D("https://store.steampowered.com/api/storesearch/?term="+e+"&l=brazilian&cc=BR")).items.filter(t=>t.type==="app"||!t.type).map(t=>Q("game","Steam",t.id,t.name,"Steam","","https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/"+t.id+"/library_600x900.jpg",100,"","https://store.steampowered.com/app/"+t.id))},async board(e,a="board"){let t="https://www.wikidata.org/w/api.php?format=json&origin=*&action=wbsearchentities&type=item&language=",o=async n=>(await D(t+n+"&uselang="+n+"&limit=30&search="+e)).search,r={movie:/\bfilme\b|\bfilm\b|\bmovie\b/i,board:/board game|boardgame|tabletop|card game|dice game|jogo de (tabuleiro|cartas|mesa|dados)|role-playing game/i,game:/video game|videogame|jogo eletr[oô]nico|computer game/i,anime:/anime|japanese animated|animação japonesa/i,novel:/novel|romance|webnovel/i,manhwa:/manhwa|webtoon|korean comic|quadrinho[s]? sul-coreano/i}[a],i=n=>n.filter(A=>r.test(A.description)&&(a!=="movie"||/\d{4}/.test(A.description))),s=i(await o("pt"));if(s.length||(s=i(await o("en"))),!s.length)return[];let{entities:c}=await D("https://www.wikidata.org/w/api.php?format=json&origin=*&action=wbgetentities&props=claims&ids="+s.map(n=>n.id).join("|"));return s.map(n=>{let A=m=>c[n.id]?.claims?.[m]?.[0]?.mainsnak?.datavalue?.value,h=A("P18"),l=A("P1733"),f=A("P345"),d=a==="movie"&&/^tt\d+$/.test(f)?"https://images.metahub.space/poster/medium/"+f+"/img":l?"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/"+l+"/library_600x900.jpg":h?"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(h)+"?width=440":"",u=A("P2339");return{...Q(a,"Wikidata",n.id,n.label,n.description,A("P577")?.time?.slice(1),d,a==="game"?100:0,"","https://www.wikidata.org/wiki/"+n.id),codes:[n.id,f,l&&"Steam:"+l,u&&"BGG:"+u].filter(Boolean)}})}},xa=0;async function Na(e){let a=Math.max(Date.now(),xa);if(a>Date.now()+2400)throw Error("Limite de consultas");return xa=a+420,a>Date.now()&&await new Promise(t=>setTimeout(t,a-Date.now())),(await D("https://api.jikan.moe/v4/"+e)).data}for(let e of["anime","manhwa","novel"])I0[e]=async a=>{let t=await Na((e==="anime"?"anime?":"manga?type="+(e==="novel"?"lightnovel":"manhwa")+"&")+"sfw=true&limit=15&q="+a);if(e==="novel")try{t.push(...await Na("manga?type=novel&sfw=true&limit=10&q="+a))}catch{}return t.map(o=>({...Q(e,"MyAnimeList via Jikan",o.mal_id,o.title_english||o.title,(o.authors||o.studios||[]).map(r=>r.name).join(", "),o.year||o.aired?.from||o.published?.from,o.images?.jpg?.image_url,o.episodes||o.chapters,o.synopsis,o.url),genres:(o.genres||[]).map(r=>r.name)}))};async function io(e,a){let o="query($q:String){Page(perPage:15){media(search:$q,isAdult:false,"+(a==="anime"?"type:ANIME":a==="novel"?"type:MANGA,format:NOVEL":'type:MANGA,countryOfOrigin:"KR",format:MANGA')+"){id idMal title{romaji english} startDate{year} chapters episodes description siteUrl coverImage{large}}}}";return(await(await fetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:o,variables:{q:decodeURIComponent(e)}}),signal:AbortSignal.timeout(4500)})).json()).data.Page.media.map(s=>Q(a,"AniList",s.idMal||"al"+s.id,s.title.english||s.title.romaji,"",s.startDate.year,s.coverImage.large,s.episodes||s.chapters,s.description,s.siteUrl))}async function no(e,a){if(a==="game")try{let o=await D("https://www.cheapshark.com/api/1.0/games?title="+e+"&limit=15");if(o.length)return o.map(r=>Q("game","CheapShark",r.steamAppID||"cs"+r.gameID,r.external,"","",r.steamAppID?"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/"+r.steamAppID+"/library_600x900.jpg":r.thumb,100,"",r.steamAppID?"https://store.steampowered.com/app/"+r.steamAppID:""))}catch{}else try{return await io(e,a)}catch{}let t=await I0.board(e,a);if(!t.length)throw Error("Nenhuma alternativa dispon\xEDvel");return t}async function Ya(e,a,t){let o=t||(a==="all"?Object.keys(I0):[a]);if(!o.every(n=>Object.hasOwn(I0,n)))throw Error("Tipo inv\xE1lido");let r=encodeURIComponent(e),i=await Promise.allSettled(o.map(async n=>t&&["game","anime","novel","manhwa"].includes(n)?Promise.any([I0[n](r),no(r,n)]):I0[n](r))),s=o.filter((n,A)=>i[A].status==="rejected"),c=i.map(n=>n.value||[]);return{failed:s,items:Array.from({length:25},(n,A)=>c.map(h=>h[A])).flat().filter(n=>n?.title)}}var Wa={"anime:52991":69956,"anime:16498":919,"anime:21":1505,"series:53647":54198,"series:5495":2993,"series:38963":46562,"series:305":305},Ye=new Map(L.map(e=>[e.id,e])),y0=e=>["anime","series"].includes(e.type)&&(Ye.has(e.id)||e.source!=="Cadastro manual");function D0(e){if(!y0(e))return"";let a=e.id.split(":")[1];return Wa[e.id]&&e.source!=="TVmaze"?"tv"+Wa[e.id]:e.type==="series"&&e.source==="TVmaze"&&/^(tv)?\d+$/.test(a)?"tv"+a.replace(/^tv/,""):e.type==="anime"&&/^\d+$/.test(a)&&a!=="32281"?"mal"+a:""}function P0(e){let a=D0(e),t=(Fa[a.slice(2)]||[]).map(([o,r,i,s])=>({season:o,number:r,name:i,date:s}));return{total:t.length||Ye.get(e.id)?.total||e.total||0,rows:t}}async function Qa(e){let a=e.replace(/^(tv|mal)/,""),t=A=>A&&Date.parse(A)<=Date.now();if(/^tv\d+$/.test(e)){let A=await D("https://api.tvmaze.com/shows/"+a+"/episodes",16e3),h=A.filter(l=>l.number&&t(l.airstamp||l.airdate)).map(l=>({season:l.season,number:l.number,name:l.name,date:l.airdate}));if(!h.length&&A.length&&!A.some(l=>l.airdate))throw Error("Sem datas");return{total:h.length,rows:h}}if(!/^mal\d+$/.test(e))throw Error("Fonte inv\xE1lida");let o="https://api.jikan.moe/v4/anime/"+a,{data:r}=await D(o,16e3);if(r.status==="Finished Airing"&&r.episodes)return{total:r.episodes,rows:[]};if(r.status==="Not yet aired")return{total:0,rows:[]};let i=await D(o+"/episodes",16e3),s=i.pagination?.last_visible_page||1,n=(s===1?i:await D(o+"/episodes?page="+s)).data.filter(A=>t(A.aired));if(!n.length)throw Error("Sem datas");return{total:Math.max(...n.map(A=>A.mal_id)),rows:[]}}function qa(e,a){let t=e.media;if(!y0(t))return e;let o=Ye.get(t.id);o&&(t.title=o.title,t.alias=o.alias);let r=a?.total??P0(t).total;return t.total=r,e.total=r,e.status==="done"&&e.progress<r?e.status="active":r&&e.progress===r&&e.status==="active"&&(e.status="done"),e}var _0=encodeURIComponent,so={"movie:dune2":["tt15239678","TMDB:693134"],"movie:spirited":["tt0245429","TMDB:129"],"movie:interstellar":["tt0816692","TMDB:157336"],"movie:parasite":["tt6751668","TMDB:496243"],"movie:batman":["tt1877830","TMDB:414906"],"book:midnight":["ISBN:9786558380634"],"series:53647":["tt14452776","TVmaze:54198"],"series:305":["tt2085059","TVmaze:305"],"series:38963":["tt3581920","TVmaze:46562"],"series:5495":["tt4574334","TVmaze:2993"],"board:catan":["BGG:13"],"board:azul":["BGG:230802"],"board:dixit":["BGG:39856"]},Xa={book:"ISBN",movie:"TMDB",series:"TVmaze",board:"BGG",game:"Steam",anime:"MAL",manhwa:"MAL",novel:"MAL"},Ie={all:"ISBN, ASIN, tt0133093, Steam:620, BGG:13, MAL:20",comic:"ISBN 9780930289232 ou OL15479330M",book:"ISBN 9786558380634, ASIN ou OL45804W",movie:"tt0133093 ou TMDB:603",series:"TVmaze:82 ou tt0944947",board:"BGG:13 ou Q151955",game:"Steam:620",anime:"MAL:20 ou AniList:20",manhwa:"MAL:121496 ou AniList:105398",novel:"MAL:4570 ou AniList:34570"};function E0(e){let a=new Set(e.codes||[]),t=e.id.split(":")[1],o=e.source==="TVmaze"?t.replace(/^tv(?=\d+$)/,""):t;if(e.source!=="TVmaze")for(let i of so[e.id]||[])a.add(i);(/^Q\d+$/.test(o)||/^OL\d+[WM]$/.test(o))&&a.add(o),/^\d+$/.test(o)&&(e.type==="series"&&e.source==="TVmaze"&&a.add("TVmaze:"+o),e.type==="game"&&a.add("Steam:"+o),["anime","novel","manhwa"].includes(e.type)&&a.add("MAL:"+o),e.source==="iTunes"&&a.add("iTunes:"+o));let r=e.link?.match(/anilist\.co\/(?:anime|manga)\/(\d+)/);return r&&a.add("AniList:"+r[1]),[...a]}function We(e){if(!/^(?:\d{9}[\dX]|97[89]\d{10})$/.test(e))return"";let a=Array.from(e,t=>t==="X"?10:+t);if(a.length===10){if(a.reduce((o,r,i)=>o+r*(10-i),0)%11)return"";let t="978"+e.slice(0,9);return t+(10-Array.from(t).reduce((o,r,i)=>o+r*(i%2?3:1),0)%10)%10}return a.reduce((t,o,r)=>t+o*(r%2?3:1),0)%10?"":e}function G0(e,a="all",t=!1){let o=e.trim().toUpperCase().replace(/^ISBN(?:-?(?:10|13))?(?=[:\s-])/,"ISBN:").replace(/[\s-]/g,""),r=o.match(/(?:IMDB\.COM\/TITLE\/(TT\d+)|STEAMPOWERED\.COM\/APP\/(\d+)|BOARDGAMEGEEK\.COM\/BOARDGAME\/(\d+)|TVMAZE\.COM\/SHOWS\/(\d+)|MYANIMELIST\.NET\/(?:ANIME|MANGA)\/(\d+)|ANILIST\.CO\/(?:ANIME|MANGA)\/(\d+)|OPENLIBRARY\.ORG\/(?:WORKS|BOOKS)\/(OL\d+[WM]))/);r&&(o=r[1]||r[7]||["","","Steam","BGG","TVmaze","MAL","AniList"].map((c,n)=>c&&r[n]?c+":"+r[n]:"").join("").toUpperCase()),o=o.replace(/^HTTPS?:\/\/(?:WWW\.)?THEMOVIEDB\.ORG\/MOVIE\/(\d+).*$/,"TMDB:$1").replace(/^HTTPS?:\/\/(?:WWW\.)?KITSU\.(?:APP|IO)\/MANGA\/(\d+).*$/,"KITSU:$1").replace(/^IMDB:?/,"").replace(/^ISBN:+/,"ISBN:");let i=o.match(/^(?:ASIN:?)([A-Z0-9]{10})$/)||o.match(/^((?:B0)[A-Z0-9]{8})$/);if(i)return We(i[1])?"ISBN:"+We(i[1]):"ASIN:"+i[1];if(/^TT\d{7,10}$/.test(o))return o.toLowerCase();if(/^(?:OL\d+[WM]|Q\d+)$/.test(o))return o;if(/^(?:ISBN:?)?(?:\d{9}[\dX]|97[89]\d{10})$/.test(o)){let c=We(o.replace(/^ISBN:?/,""));return c?"ISBN:"+c:""}let s=o.match(/^(STEAM|APPID|TVMAZE|BGG|MAL|ANILIST|TMDB|ITUNES|KITSU|PG):?(\d{1,10})$/);return s?({KITSU:"Kitsu",APPID:"Steam",STEAM:"Steam",TVMAZE:"TVmaze",ANILIST:"AniList",ITUNES:"iTunes"}[s[1]]||s[1])+":"+s[2]:t&&a!=="book"&&Xa[a]&&/^\d{1,9}$/.test(o)?Xa[a]+":"+o:""}var Xe="https://www.wikidata.org/w/api.php?format=json&origin=*&",qe=(e,a)=>e.claims?.[a]?.[0]?.mainsnak?.datavalue?.value;async function Ce(e){if(!e.length)return[];let a=Xe+"action=wbgetentities&props=claims|labels|descriptions&languages=pt|en&ids="+e.join("|"),{entities:t}=await D(a);return e.map(o=>t[o]).filter(o=>o?.labels)}async function Ve(e,a){return(await D(Xe+"action=query&list=search&srnamespace=0&srlimit=18&srsearch="+_0("haswbstatement:"+e+"="+a))).query.search.map(o=>o.title).filter(o=>/^Q\d+$/.test(o))}var $0=e=>"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/"+e+"/library_600x900.jpg";function be(e,a,t){let o=d=>qe(e,d),r=e.labels.pt?.value||e.labels.en?.value,i=e.descriptions.pt?.value||e.descriptions.en?.value||"",s=o("P345"),c=o("P1733"),n=o("P2339"),A=o("P18"),h=n?"board":c?"game":o("P4983")||/television series|série de televis/i.test(i)?"series":o("P4947")||/\bfilm[e]?\b/i.test(i)?"movie":/board game|jogo de tabuleiro/i.test(i)?"board":/video game|jogo eletrônico/i.test(i)?"game":a;if(!r||!h||h==="all")return null;let l=c?$0(c):/^tt\d+$/.test(s)?"https://images.metahub.space/poster/medium/"+s+"/img":A?"https://commons.wikimedia.org/wiki/Special:FilePath/"+_0(A)+"?width=440":"",f=[e.id,s,c&&"Steam:"+c,n&&"BGG:"+n,o("P4947")&&"TMDB:"+o("P4947"),o("P4983")&&"TMDB:"+o("P4983")].filter(Boolean);return{...Q(h,"Wikidata",e.id,r,t||i,o("P577")?.time?.slice(1),l,h==="game"?100:0,t?i:"","https://www.wikidata.org/wiki/"+e.id),codes:f}}async function Ao(e,a){let t=(await D(Xe+"action=wbsearchentities&language=en&type=item&limit=6&search="+_0(e))).search,r=t.filter(n=>/director|filmmaker|developer|studio|game|designer|company|publisher|production/i.test(n.description))[0]||t[0];if(!r)return[];let i={movie:["P57"],game:["P178"],board:["P287","P170"]},s=await Promise.all(a.map(async n=>[n,(await Promise.all(i[n].map(A=>Ve(A,r.id)))).flat()]));return(await Ce([...new Set(s.flatMap(([,n])=>n))].slice(0,48))).map(n=>{let A=s.find(([,l])=>l.includes(n.id))[0],h=[n.descriptions.pt?.value,n.descriptions.en?.value].join(" ");return A==="game"&&(/distribution|distribuição|game engine|game development|platform|plataforma|software|digital rights/i.test(h)||!/video game|videogame|jogo eletrônico|computer game|jogo de computador/i.test(h)&&!qe(n,"P1733"))||A==="movie"&&/trilogy|trilogia|film series|série de filmes|filmography|filmografia/i.test(h)||A==="board"&&!qe(n,"P2339")&&!/board game|card game|tabletop|jogo de (tabuleiro|cartas|mesa)/i.test(h)?null:be(n,A,r.label)}).filter(n=>n&&a.includes(n.type))}function Va(e,a){let t=["TVmaze:"+e.id,e.externals?.imdb].filter(Boolean);return{...Q("series","TVmaze",e.id,e.name,a||e.network?.name||e.webChannel?.name,e.premiered,e.image?.medium,0,e.summary,e.url),codes:t}}async function lo(e){let[a]=await D("https://api.tvmaze.com/search/people?q="+_0(e));return a?(await D("https://api.tvmaze.com/people/"+a.person.id+"/crewcredits?embed=show")).filter(o=>o._embedded?.show&&/creator|writer|director|producer/i.test(o.type)).map(o=>Va(o._embedded.show,a.person.name+" \xB7 "+o.type)):[]}async function Qe(e,a,t){let o="id idMal type countryOfOrigin format isAdult title{romaji english} startDate{year} episodes chapters siteUrl coverImage{large} description",r=t[0]==="anime"?"ANIME":"MANGA",[i,s]=e.split(":"),c=a?"query($name:String){Staff(search:$name){name{full} staffMedia(perPage:40,sort:POPULARITY_DESC){nodes{"+o+"}}}}":"query($num:Int){Media("+(i==="MAL"?"idMal":"id")+":$num,type:"+r+",isAdult:false){"+o+"}}",n=await fetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:c,variables:a?{name:e}:{num:+s}}),signal:AbortSignal.timeout(7400)});if(n.status===404)return[];if(!n.ok)throw Error("AniList indispon\xEDvel");let{data:A}=await n.json();return((a?A.Staff?.staffMedia?.nodes:[A.Media])||[]).filter(l=>l&&!l.isAdult).map(l=>{let f=l.type==="ANIME"?"anime":l.format==="NOVEL"?"novel":l.countryOfOrigin==="KR"?"manhwa":null;if(!t.includes(f))return null;let d=["AniList:"+l.id,l.idMal&&"MAL:"+l.idMal].filter(Boolean);return{...Q(f,"AniList",l.idMal||"al"+l.id,l.title.english||l.title.romaji,A.Staff?.name?.full,l.startDate.year,l.coverImage.large,l.episodes||l.chapters,l.description,l.siteUrl),codes:d}}).filter(Boolean)}async function co(e){async function a(){let r=(await D("https://api.steamcmd.net/v1/info/"+e))?.data?.[e];if(!r?.common?.name)throw Error("Jogo n\xE3o encontrado");return[Q("game","SteamCMD",e,r.common.name,r.extended?.developer||"Steam","",$0(e),100,"","https://store.steampowered.com/app/"+e)]}if(typeof window<"u")try{return await a()}catch{}try{let r=(await D("https://store.steampowered.com/api/appdetails?appids="+e+"&l=brazilian"))[e]?.data;if(r)return[Q("game","Steam",e,r.name,r.developers?.join(", "),r.release_date?.date?.match(/\d{4}/)?.[0],$0(e),100,r.short_description,"https://store.steampowered.com/app/"+e)]}catch{}try{let r=(await D("https://www.cheapshark.com/api/1.0/deals?steamAppID="+e)).find(i=>String(i.steamAppID)===e);if(r)return[Q("game","CheapShark",e,r.title,"Steam","",$0(e),100,"","https://store.steampowered.com/app/"+e)]}catch{}try{let r=(await D("https://www.cheapshark.com/api/1.0/games?steamAppID="+e)).find(i=>String(i.steamAppID)===e);if(r)return[Q("game","CheapShark",e,r.external,"Steam","",$0(e),100,"","https://store.steampowered.com/app/"+e)]}catch{}let t=(await Ce(await Ve("P1733",e))).map(o=>be(o,"game")).filter(o=>o?.type==="game").map(o=>({...o,id:"game:"+e,codes:["Steam:"+e,...o.codes.filter(r=>r!=="Steam:"+e)]}));return!t.length&&typeof window>"u"?a():t}async function ho(e){if(e.startsWith("ISBN:"))return(await z0(e.slice(5),"isbn")).map(i=>({...i,codes:[e,...i.codes]}));let a="https://openlibrary.org/"+(e.endsWith("W")?"works/":"books/")+e,t=await D(a+".json"),o=M0(t);return o?[{...Q(o,"Open Library",e,t.title,t.by_statement,t.first_publish_date||t.publish_date,t.covers?.[0]?"https://covers.openlibrary.org/b/id/"+t.covers[0]+"-M.jpg":"",t.number_of_pages,t.description?.value||t.description,a),codes:[e]}]:[]}async function Ua(e,a,t,o){let r=[];function i(A,h){let l=A.filter(f=>(a==="all"||f===a)&&(!o||o.includes(f)));l.length&&r.push({wanted:l,run:h})}if(t==="author")i(["book","comic"],()=>z0(_0(e),"author")),i(["series"],()=>lo(e)),i(["movie","game","board"],A=>Ao(e,A)),i(["anime","novel","manhwa"],A=>Qe(e,!0,A));else{let A=G0(e,a,!0);if(!A)return{items:[],failed:[],invalid:!0};let[h,l]=A.split(":"),f=async(d,u,m)=>(await Ce(await Ve(d,u))).map(v=>be(v,m)).filter(Boolean);h==="ASIN"?i(["book","comic"],async()=>(await z0(l,"id_amazon")).filter(d=>d.codes.includes(A))):h==="ISBN"||A.startsWith("OL")?i(["book","comic"],()=>ho(A)):h==="Steam"?i(["game"],()=>co(l)):h==="BGG"?i(["board"],()=>f("P2339",l,"board")):h==="TVmaze"?i(["series"],async()=>[Va(await D("https://api.tvmaze.com/shows/"+l))]):h==="MAL"||h==="AniList"?(i(["anime"],d=>Qe(A,!1,d)),i(["manhwa","novel"],d=>Qe(A,!1,d))):A.startsWith("tt")?i(["movie","series"],()=>f("P345",A,"movie")):h==="TMDB"?(i(["movie"],()=>f("P4947",l,"movie")),i(["series"],()=>f("P4983",l,"series"))):h==="iTunes"?i(["movie"],async()=>(await D("https://itunes.apple.com/lookup?id="+l)).results.filter(d=>d.kind==="feature-movie").map(d=>Q("movie","iTunes",l,d.trackName,d.artistName,d.releaseDate,d.artworkUrl100?.replace("100x100","600x600"),Math.round(d.trackTimeMillis/6e4),d.longDescription,d.trackViewUrl))):A.startsWith("Q")&&i(["movie","series","board","game"],async()=>(await Ce([A])).map(d=>be(d,null)).filter(Boolean))}let s=await Promise.allSettled(r.map(A=>A.run(A.wanted))),c=r.flatMap((A,h)=>s[h].status==="rejected"?A.wanted:[]),n=s.flatMap((A,h)=>(A.value||[]).filter(l=>l?.title&&r[h].wanted.includes(l.type)));return{items:[...new Map(n.map(A=>[A.id,A])).values()],failed:c}}var Za={comic:["Impressa","Digital","Ambas"],game:["Digital","M\xEDdia f\xEDsica","Ambos"],book:["Impresso","E-book","Audiolivro"],board:["F\xEDsico","Digital"]},uo={comic:"Quero ler",game:"Quero jogar",board:"Quero jogar",movie:"Quero assistir",anime:"Quero assistir",series:"Quero assistir",book:"Quero ler",novel:"Quero ler",manhwa:"Quero ler"};function Ja(e,a,t,o,r){let i=`<div class="info">${W(e)}<div><small>${n0[e.type]} ${e.year?" \xB7 "+g(e.year):""}</small><h2>${S(e.title)}</h2><p>${S(e.creator)}</p>${e.link?`<a target="_blank" rel="noreferrer" href="${g(e.link)}">${g(e.source)}</a>`:`<small>${g(e.source)}</small>`}</div></div>${e.about?`<p class="synopsis">${S(e.about)}</p>`:""}`,s=E0(e),c=s.length?`<div class="mediaCodes">${s.slice(0,4).map(A=>`<button data-copy="${g(A)}" title="Copiar c\xF3digo"><span>${B0(A)}</span> ${T("copy",13)}</button>`).join("")}</div>`:"";if(!r)return i+c+(y0(e)&&P0(e).total?"<p>"+P0(e).total+" epis\xF3dios no cat\xE1logo</p>":"")+`<button class="primary wide" data-act="login">${T("plus")}Adicionar \xE0 estante</button>`;let n=[...new Set([...t,...o?[o]:[]])];return i+c+`<form id="editor">
 <div class="pair"><label>Status<select name="status">${G({...J,want:uo[e.type]},a?.status||"want")}</select></label> ${ja()}</div><div id="dates" hidden></div>
 ${Za[e.type]?`<label>Formato<select name="format">${G(Object.fromEntries(Za[e.type].map(A=>[A,A])),a?.format)}</select></label>`:""}
 ${e.type==="comic"?`<label>Acompanhar por<select name="unit">${G(L0,a?.unit||"pages")}</select></label>`:""}
 <div class="pair"><label><span id="progressName">${e.type==="comic"?L0[a?.unit]||v0.comic:v0[e.type]}</span><span class="stepper"><input aria-label="Progresso" value="${a?.progress||0}" name="progress" type="number" min="0" max="10000000" required><button type="button" id="increment" aria-label="Avan\xE7ar uma unidade">${T("plus",18)}</button></span></label>
 <label>Total<input name="total" type="number" value="${(a?.total??e.total)||""}" min="1" max="10000000" ${e.type==="game"||y0(e)?"readonly":""} placeholder="Em aberto"></label></div>
 ${y0(e)?'<small id="syncInfo">Total de epis\xF3dios lan\xE7ados \xB7 Consultando cat\xE1logo\u2026</small>':""}
 <div id="episodes"  hidden></div>
 <div class="ratings"><div><b>Minha nota</b><div class="stars" aria-label="Avalia\xE7\xE3o">${Array.from({length:5},(A,h)=>`<button class="rate" aria-label="${h+1} estrelas" type="button" data-score="${(h+1)*2}">${T("star",26)}</button>`).join("")}<output></output></div><input name="rating" type="hidden" value="${a?.rating||0}"></div><label class="fav" title="Alternar favorito"><input type="checkbox" name="favorite" ${a?.favorite?"checked":""}><span>${T("heart",23)}<b>Favoritar</b><b>Favoritado</b></span></label></div>
 <label>G\xEAneros<input name="genres" maxlength="600" placeholder="Ex. Fantasia, Aventura" value="${g(Z0(e).join(", "))}"></label>
 ${La(a)}
 <label>Resenha<textarea name="review" rows="3" maxlength="5000" placeholder="O que achou?">${g(a?.review)}</textarea></label>
 <small>${r.profile?.visible&&r.profile.reviews.includes(e.id)?"Resenha e nota p\xFAblicas.":r.profile?.friendReviews?.includes(e.id)?"Vis\xEDvel para amigos.":"Resenha privada."} ${r.profile&&(r.profile.visible&&r.profile.reviews.includes(e.id)||r.profile.friendReviews?.includes(e.id))?r0(r.profile,"resenha",e.id).replace("<button ",'<button type="button" '):"Gerencie o acesso em Meu perfil."}</small>
 <details ${o?"open":""}><summary>Listas ${a?.lists.length?"("+a.lists.length+")":""}</summary>
 ${n.map(A=>`<label class="check"><input type="checkbox" name="lists" value="${g(A)}" ${a?.lists.includes(A)||o===A?"checked":""}>${g(A)}${r.profile?.visible&&r.profile.lists.includes(A)?" \xB7 P\xFAblica":""}</label>`).join("")}
 <input name="newList" maxlength="60" placeholder="Nome de uma nova lista" aria-label="Nova lista"></details>
 ${a?'<label class="check"><input type="checkbox" name="repeat"> Registrar novamente no hist\xF3rico</label>':""}
 <div class="buttons">${a?'<button class="link" type="button" data-act="delete">Remover</button>':""}<button class="primary">${a?"Salvar altera\xE7\xF5es":"Adicionar \xE0 estante"}</button></div>
 </form>`}function Ka(e,a){let t=document.querySelector("#editor");if(!t)return;Ha(t);let{progress:o,total:r,status:i,rating:s}=t.elements,c=()=>{let d=Number(s.value);t.querySelectorAll(".rate").forEach(u=>{u.className="rate "+(d>=u.dataset.score?"full":d==u.dataset.score-1?"half":"")}),t.querySelector("output").textContent=d?String(d/2).replace(".",",")+"/5":""};c();for(let d of t.querySelectorAll(".rate"))d.onclick=u=>{if(!pyteCanRate(i.value))return;let m=Number(d.dataset.score)-(u.detail&&u.clientX-d.getBoundingClientRect().left<d.getBoundingClientRect().width/2-1?1:0);s.value=m===+s.value?0:m,c()};function n(){o.max=+r.value||1e7,+o.value&&+o.value==+r.value?i.value="done":+o.value&&["want","done"].includes(i.value)&&(i.value="active");let d=t.querySelector("#guide");d&&(d.value=o.value)}if(o.max=+r.value||1e7,r.oninput=o.oninput=n,e.type==="comic"){let d=t.elements.unit.value,u=new Map;t.elements.unit.onchange=()=>{u.set(d,[o.value,r.value,i.value]),d=t.elements.unit.value,t.querySelector("#progressName").textContent=L0[d];let m=d==="pages"?e.total:0;[o.value,r.value,i.value]=u.get(d)||[i.value==="done"?m:0,m||"",i.value],o.max=+r.value||1e7}}if(t.querySelector("#increment").onclick=()=>{o.stepUp(),n()},i.onchange=()=>{i.value==="done"&&r.value&&(o.value=r.value),i.value==="want"&&(o.value=0)},!y0(e))return;let A=D0(e),h=t.querySelector("#syncInfo");function l(d,u){if(!t.isConnected)return;let m=d.total;m!==+r.value&&(r.value=m||"",o.max=m||1e7,i.value==="done"&&+o.value<m&&(i.value="active"),m&&+o.value===m&&i.value==="active"&&(i.value="done")),!d.stale&&m===0&&u==="MyAnimeList"&&(o.max=0,o.placeholder="Ainda n\xE3o lan\xE7ado"),h.textContent=m?"Total fixo \xB7 "+u:"Total ainda n\xE3o informado pela fonte";let v=t.querySelector("#episodes");v.hidden=!d.rows.length,d.rows.length&&(v.innerHTML=`<label>\xDAltimo epis\xF3dio visto<select id="guide">${G({0:"Nenhum",...Object.fromEntries(d.rows.map((b,N)=>[N+1,"T"+b.season+" E"+b.number+" \xB7 "+b.name]))},o.value)}</select></label>`,v.querySelector("select").onchange=b=>{o.value=b.target.value,n()})}let f=P0(e);+r.value&&f.total!==+r.value&&(f.total=+r.value,f.rows=[]),l(f,A?"Atualizando epis\xF3dios\u2026":"Cat\xE1logo"),A&&(h.innerHTML=pyteWait('Atualizando episódios…')),A&&a(A).then(d=>l(d,d.stale?"\xDAltima atualiza\xE7\xE3o dispon\xEDvel":A.startsWith("tv")?"Lan\xE7ados no TVmaze":"MyAnimeList")).catch(()=>l(f,"\xDAltimo total dispon\xEDvel"))}function $a(e,a){let t=new FormData(a),o=Object.fromEntries(t);return typeof o.genres=="string"&&(e={...e,genres:Z0({genres:o.genres.split(/[,;]/)})}),{media:e,unit:o.unit,status:o.status,date:o.date,format:o.format||"",progress:+o.progress,total:+o.total,rating:pyteCanRate(o.status)?+o.rating:0,review:o.review,note:o.note,moods:t.getAll("moods"),favorite:!!o.favorite,lists:[...t.getAll("lists"),o.newList.trim()].filter(Boolean),repeat:!!o.repeat}}var ee=e=>[...new Set(e.flatMap(a=>a.lists))].sort(),k0=(e,a)=>typeof e=="string"?e.trim().slice(0,a):"";function ye(e,a=400){throw Object.assign(Error(e),{status:a})}function ae(e,a){let t=ee(a),o=a.filter(n=>n.review).map(n=>n.media.id),r=(n,A)=>A.filter(h=>Array.isArray(n)&&n.includes(h)),i=r(e.lists,t),s=r(e.reviews,o);return{avatar:typeof e.avatar=="string"&&e.avatar.length<=52e3&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(e.avatar)?e.avatar:"",shareGenres:e.shareGenres===!0,name:k0(e.name,60),bio:k0(e.bio,220),lists:i,reviews:s,friendLists:r(e.friendLists,t.filter(n=>!i.includes(n))),friendReviews:r(e.friendReviews,o.filter(n=>!s.includes(n))),history:["friends","public"].includes(e.history)?e.history:"private",activity:["friends","public"].includes(e.activity)?e.activity:"private",color:["blue","melon","grape","mint","sun"].includes(e.color)?e.color:"blue",allowFriends:e.allowFriends===!0,ratings:e.ratings===!0,suggest:e.suggest===!0}}function j0(e,a,t="summary"){let o=new Map(a.map(s=>[s.media.id,s.media])),r=new Set,i=new Map;for(let s of e){let c=o.get(s.id),n=c?.type;if(!n||s.status==="want")continue;let A=t==="summary"?{}:{genres:Z0(c)};t==="personal"&&(A.work=s.id);let h=JSON.stringify([s.date,n,A]);i.has(h)||i.set(h,{date:s.date,type:n,records:0,done:0,...A});let l=i.get(h);l.records++,s.status==="done"&&!r.has(s.id+s.date)&&(l.done++,r.add(s.id+s.date))}return[...i.values()]}function at(e,a,t,o){let r=k0(o.old,60),i=o.remove?"":k0(o.name,60),s=ee(e);s.includes(r)||ye("A lista j\xE1 n\xE3o existe.",404),!o.remove&&!i&&ye("D\xEA um t\xEDtulo \xE0 lista."),i!==r&&s.includes(i)&&ye("Esse t\xEDtulo j\xE1 est\xE1 em uso.");let c=e.filter(l=>o.ids?.includes?.(l.media.id)).map(l=>l.media.id);i&&!c.length&&ye("Escolha ao menos uma obra ou exclua a lista.");let n=new Map(a.map(l=>[l.name,l])),A=n.get(r);n.delete(r),i&&n.set(i,{name:i,key:A?.key||crypto.randomUUID(),description:k0(o.description,400),captions:Object.fromEntries(c.map(l=>[l,k0(o.captions?.[l],300)]))});let h=e.map(l=>{let f=l.lists.filter(d=>d!==r);return i&&c.includes(l.media.id)&&f.push(i),{...l,lists:f}});if(t)for(let l of["lists","friendLists"])t[l]=(t[l]||[]).map(f=>f===r?i:f).filter(Boolean);return{entries:h,meta:[...n.values()],profile:t}}var fo=["fic\xE7\xE3o cient\xEDfica|pol\xEDtica|deserto|poder","fantasia|aventura|magia|amizade|luto|viagem|mem\xF3ria","fantasia|mitologia|aventura|fam\xEDlia","fantasia|mem\xF3ria|tempo|escolhas","drama|fam\xEDlia|trabalho|gastronomia","fantasia|aventura|poder|magia","mist\xE9rio|hist\xF3ria|medicina|romance","estrat\xE9gia|negocia\xE7\xE3o","fantasia|magia|viagem|amizade","fantasia|aventura|mist\xE9rio","fic\xE7\xE3o cient\xEDfica|tecnologia|distopia","m\xFAsica|romance|drama","fantasia|aventura|distopia","romance|mem\xF3ria|tempo|fantasia","estrat\xE9gia|arte","aventura|tecnologia|fantasia","distopia|fam\xEDlia|sobreviv\xEAncia|viagem","fic\xE7\xE3o cient\xEDfica|tempo|viagem|fam\xEDlia","amizade|trabalho|romance","fantasia|guerra|poder","romance|amizade","aventura|amizade|viagem|fantasia","fantasia|magia|aventura","arte|imagina\xE7\xE3o","drama|fam\xEDlia|desigualdade","fantasia|aventura|magia","mist\xE9rio|amizade|fic\xE7\xE3o cient\xEDfica","romance|ci\xEAncia","romance|fantasia|pol\xEDtica","guerra|distopia|sobreviv\xEAncia","fantasia|tempo|magia","fantasia|magia|mem\xF3ria|aventura","fantasia|magia|aventura|amizade","mist\xE9rio|crime|poder","crime|pol\xEDtica|distopia","hist\xF3ria|guerra|mem\xF3ria","amizade|aventura|fam\xEDlia","hist\xF3ria|guerra|mem\xF3ria|fam\xEDlia","fic\xE7\xE3o cient\xEDfica|fantasia|fam\xEDlia"],go=new Map(initialIds.map((id,i)=>[id,fo[i].split("|")])),_a={fantasia:/fantas|wizard|elfa/,magia:/magi[ac]|spell/,aventura:/adventure|aventur/,mem\u00F3ria:/memor/,amizade:/friend|amizad/,viagem:/via[jg]|journey|travel/,romance:/romance|love|amor/,mist\u00E9rio:/myster|mister/,fam\u00EDlia:/famil/,tempo:/time|tempo/,guerra:/war\b|guerra/,drama:/drama/,crime:/crime|detective/,"fic\xE7\xE3o cient\xEDfica":/sci fi|science fiction|ficcao cientifica/};function et(e){let a=q([e.title,e.about,...e.genres||[]].join(" "));return[...new Set([...go.get(e.id)||[],...Z0(e).map(q),...Object.keys(_a).filter(t=>_a[t].test(a))])]}function tt(e,a=[]){let t=new Set(e.map(n=>n.media.id)),o=e.filter(n=>n.favorite||!["want","dropped"].includes(n.status)&&(!n.rating||n.rating>=5));if(!o.length)return[];let r=new Map;for(let n of o)for(let A of et(n.media))r.set(A,(r.get(A)||0)+(n.favorite?3:1)+(n.rating||0)/10);let i=[...r.values()].reduce((n,A)=>n+A,0),s=new Map(L.map(n=>[n.id,n])),c=new Map;for(let n of a)if(n.some(A=>o.some(h=>h.media.id===A.id)))for(let A of n)s.has(A.id)||s.set(A.id,A),c.set(A.id,(c.get(A.id)||0)+1);return[...s.values()].filter(n=>!t.has(n.id)).map(n=>{let A=et(n).filter(f=>r.has(f)).sort((f,d)=>r.get(d)-r.get(f)),h=c.get(n.id)||0,l=A.reduce((f,d)=>f+r.get(d),0)+h*6+(h?i:0)+(o.some(f=>f.media.type===n.type)?.5:0);return{media:n,score:l,reason:h?"Quem tem gostos parecidos tamb\xE9m registrou":A.slice(0,2).join(" \xB7 ")}}).filter(n=>n.reason).sort((n,A)=>A.score-n.score).slice(0,10)}var Ue=()=>j?{private:"S\xF3 eu",public:"P\xFAblico"}:{private:"S\xF3 eu",friends:"Amigos",public:"P\xFAblico"},te=(e,a,t)=>`<label class="check"><input type="checkbox" name="${e}" ${a?"checked":""}>${t}</label>`;function ot(e,a){let t=e.profile||{name:e.name},o=(r,i,s)=>{let c=r==="lists"?"friendLists":"friendReviews";return`<label class="permission"><span>${g(s)}</span><select data-scope="${r}" data-ref="${g(i)}">${G(Ue(),t[r]?.includes(i)?"public":t[c]?.includes(i)?"friends":"private")}</select></label>`};return`<form id="profileEditor"><h2>Meu perfil</h2>
 <div class="pair"><label>Nome de exibi\xE7\xE3o<input name="name" required maxlength="60" value="${g(t.name)}"></label>
 <label>Usu\xE1rio<input name="handle" value="${g(t.handle)}" pattern="[a-zA-Z0-9_]{3,24}" title="Use de 3 a 24 letras sem acento, n\xFAmeros ou sublinhados" placeholder="seu_usuario" required></label></div>
 <label>Sobre mim<textarea name="bio" maxlength="220" rows="2" placeholder="O que voc\xEA gosta de ler, assistir ou jogar?">${g(t.bio)}</textarea></label>
 <fieldset class="colors"><legend>Cor do perfil</legend>${Object.entries({blue:"Ameixa",melon:"Rom\xE3",mint:"Areia",sun:"Mostarda",grape:"Figo"}).map(([r,i])=>`<label title="${i}"><input aria-label="${i}" type="radio" name="color" value="${r}" ${(t.color||"blue")===r?"checked":""}><i class="${r}"></i></label>`).join("")}</fieldset>
 <fieldset><legend>Privacidade</legend>
 ${te("visible",t.visible,"Perfil p\xFAblico na comunidade")}
 ${j?"":"<small>Com o perfil privado, s\xF3 amigos aceitos veem sua bio e o que estiver marcado como Amigos. Itens p\xFAblicos ficam ocultos at\xE9 voc\xEA reativar o perfil p\xFAblico.</small>"}
 ${te("allowFriends",t.allowFriends,"Aceitar convites pelo meu @usu\xE1rio")}
 ${te("ratings",t.ratings,"Mostrar minhas notas nas listas compartilhadas")}
 ${j?"":te("suggest",t.suggest,"Usar minhas listas e resenhas p\xFAblicas em recomenda\xE7\xF5es para outros leitores")}
 <label class="permission">Gr\xE1ficos de atividade<select name="activity">${G(Ue(),t.activity||"private")}</select></label>
 ${te("shareGenres",t.shareGenres,"Incluir g\xEAneros nos gr\xE1ficos compartilhados")}
 <label class="permission">Hist\xF3rico de obras<select name="history">${G(Ue(),t.history||"private")}</select></label>
 <small>Os gr\xE1ficos mostram contagens por data e m\xEDdia. O hist\xF3rico inclui obras, datas e status. Anota\xE7\xF5es privadas e emo\xE7\xF5es ficam s\xF3 com voc\xEA.</small></fieldset>
 <fieldset><legend>Listas e legendas</legend>${ee(a).map(r=>o("lists",r,r)).join("")||"<small>Crie uma lista para configurar o acesso.</small>"}</fieldset>
 <fieldset><legend>Resenhas e notas</legend>${a.filter(r=>r.review).map(r=>o("reviews",r.media.id,r.media.title)).join("")||"<small>Escreva uma resenha para poder compartilh\xE1-la.</small>"}</fieldset>
 <small>Altera\xE7\xF5es nos itens compartilhados ficam vis\xEDveis para o p\xFAblico escolhido.</small><button class="primary">Salvar perfil</button></form>`}function rt(e){let a=new FormData(e),t={avatar:a.get("avatar")||"",name:a.get("name"),handle:a.get("handle"),bio:a.get("bio"),color:a.get("color"),activity:a.get("activity"),history:a.get("history"),lists:[],reviews:[],friendLists:[],friendReviews:[]};for(let o of["visible","shareGenres","allowFriends","ratings","suggest"])t[o]=a.has(o);for(let o of e.querySelectorAll("[data-scope]")){let r=o.dataset.scope;o.value==="public"&&t[r].push(o.dataset.ref),o.value==="friends"&&t[r==="lists"?"friendLists":"friendReviews"].push(o.dataset.ref)}return t}function oe(e,a){if(!e?.profile||a.example||e.profile.handle===a.handle)return"";let t=e.friends.find(r=>r.handle===a.handle)?.state,o=(r,i)=>`<button class="secondary" data-friend="${a.handle}" data-operation="${r}">${i}</button>`;return t==="received"?o("accept","Aceitar")+o("remove","Recusar"):t==="friends"?o("remove","Remover amizade"):t==="sent"?o("remove","Cancelar convite"):a.allowFriends?o("invite","Adicionar amigo"):""}function it(e,a,t,o){let r=e.profile,i=r?.name||e.name,s=a.filter(l=>l.favorite),c=e.friends,n=a.filter(l=>l.status==="done").length,A=ee(a);return`<section class="member ${r?.color||"blue"}">
 <div class="memberTop">${re(r||e)}<div class="memberName"><h2>${S(i)}</h2><small>${r?"@"+r.handle+" \xB7 "+(j?r.visible?"P\xFAblico neste navegador":"Privado neste navegador":r.visible?"P\xFAblico":"Privado"):"Complete seu perfil"}</small>${r?.bio?`<p>${S(r.bio)}</p>`:""}</div>
 <div class="memberButtons"><button class="primary" data-setting="profile">Editar perfil</button><button class="secondary" data-setting="account">${T("gear",17)} Configura\xE7\xF5es</button></div></div>
 <div class="memberStats">${[[a.length,"Na estante","shelf"],[n,"Conclu\xEDdas","done"],[s.length,"Favoritos","fav"],[A.length,"Listas","lists"]].map(([l,f,d])=>`<button ${["done","fav"].includes(d)?'data-collection-filter="'+d+'"':'data-page="'+d+'"'}><b>${l}</b>${f}</button>`).join("")}</div>
 <div class="memberFoot"><button class="link" data-setting="${r?"privacy":"profile"}">${T("lock",16)} Privacidade</button>${!j&&r&&(r.visible||e.friends.some(l=>l.state==="friends"))?r0(r):""}<button class="link" data-act="logout">${T("exit",16)} Sair</button></div></section>
 <div class="activityTabs">
 <button data-activity="charts" aria-pressed="${!o}">${T("chart",19)}${X("Gr\xE1ficos")}</button>
 <button data-activity="history" aria-pressed="${!!o}">${T("history",18)}${X("Hist\xF3rico")}</button>
 <button class="link" data-page="community">${T("community",19)} Ver perfis</button></div>
 ${o||C0(t)}
 <div class="sectionhead"><h2>Sua estante</h2><button class="link" data-page="shelf">Ver tudo \u2192</button></div>
 <div class="auto">${Object.keys(e0).filter(l=>l!=="all"&&a.some(f=>f.media.type===l)).map(l=>`<button class="secondary" data-shelf="${l}">${T(l)}${e0[l]} \xB7 ${a.filter(f=>f.media.type===l).length}</button>`).join("")||'<button class="secondary" data-page="explore">+ Adicionar a primeira obra</button>'}</div>
 ${s.length?`<div class="sectionhead"><h2>Favoritos</h2></div><div class="publicStrip">${s.map(l=>`<button data-item="${l.media.id}" title="${g(l.media.title)}">${W(l.media)}</button>`).join("")}</div>`:""}
 <div class="friendTools" ${standalone?"hidden":""}><div class="sectionhead"><h2>Amigos</h2></div>
 ${r?'<form id="invite"><input aria-label="Usu\xE1rio do amigo" name="handle" required placeholder="@usu\xE1rio"><button class="primary">Convidar</button></form>':"<p>Configure o perfil para enviar e receber convites.</p>"}
 ${c.map(l=>`<div class="friendRow">${l.available===!1?`<b>@${l.handle}</b>`:`<button class="link" data-visit="${l.handle}">@${l.handle}</button>`}<small>${{friends:"Amigos",sent:"Convite enviado",received:"Quer ser seu amigo"}[l.state]}</small>${oe(e,l)}</div>`).join("")}
 </div><div class="sectionhead"><h2>Minhas resenhas</h2></div>
 ${a.filter(l=>l.review).map(l=>`<article class="selfReview"><button class="link" data-item="${l.media.id}">${S(l.media.title)} ${l.rating?"\u2605 "+l.rating/2:""}</button><p>${S(l.review)}</p>${r&&(r.visible&&r.reviews.includes(l.media.id)||r.friendReviews?.includes(l.media.id))?r0(r,"resenha",l.media.id):'<button class="link" data-act="publishing">Compartilhar e definir acesso</button>'}<button class="eraseLink" data-erase="review" data-ref="${g(l.media.id)}">${T("trash",16)} Apagar resenha</button></article>`).join("")||"<p>Suas resenhas aparecer\xE3o aqui.</p>"}`}var j=typeof document<"u"&&document.documentElement.hasAttribute("data-offline");function ie(e,a,t,o=!0){return`<label>${e}<span class="passbox"><input type="password" autocomplete="${t}" name="${a}" ${o?"required":""} minlength="15" maxlength="200" placeholder="${t==="current-password"?"Sua senha":"M\xEDnimo de 15 caracteres"}"><button type="button" data-eye aria-label="Mostrar senha" aria-pressed="false"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="11 25 22 16" aria-hidden="true" class="pyteLook"><g fill="#ebdfc7" stroke="#42142e" stroke-width=".7"><ellipse cx="17" cy="33" rx="3.6" ry="6"/><ellipse cx="27" cy="33" rx="3.6" ry="6"/></g><g class="pupils" fill="#000000"><ellipse cx="18" cy="34" rx="1.9" ry="3.6"/><ellipse cx="28" cy="34" rx="1.9" ry="3.6"/></g></svg></button></span></label>`}function Je(e,a=!1){return`<form method="post" class="entryForm" id="${e?"registerForm":"loginForm"}">
 ${standalone?'<strong class="localNotice">Neste navegador</strong>':''}<div class="authTabs"><button type="button" data-act="signup" aria-pressed="${e}">${X("Criar conta")}</button><button type="button" data-act="login" aria-pressed="${!e}">${X("Entrar")}</button></div>
 <div><h2>${e?"Crie sua conta":"Que bom te ver!"}</h2><p>${e?"Seu perfil come\xE7a privado.":"Entre para continuar de onde parou."}</p></div>
 ${e?`<div class="pair"><label>Seu nome<input name="name" autocomplete="name" placeholder="Como te chamamos?" maxlength="60" required></label>
 <label>Usu\xE1rio<span class="username"><span>@</span><input autocomplete="username" name="handle" pattern="[a-zA-Z0-9_]{3,24}" title="Use de 3 a 24 letras sem acento, n\xFAmeros ou _" placeholder="seu_usuario" required maxlength="24"></span></label></div>`:""}
 <label>E-mail<input name="email" autocomplete="${e?"email":"username"}" type="email" placeholder="voce@exemplo.com" maxlength="255" required></label>
 ${ie("Senha","password",e?"new-password":"current-password")}
 ${e?ie("Confirmar senha","confirm","new-password"):""}
 ${e&&a?'<label class="check"><input type="checkbox" name="migrate"> Copiar para esta conta os registros da pr\xE9via anterior</label>':""}
 <p role="alert" class="formMessage"></p>
 <button class="primary">${e?"Criar minha conta":"Entrar no Pyte"} ${T("arrow",18)}</button>
 ${j?'<small class="localInfo">Conta local · Sua estante fica só neste navegador. Limpar os dados do site apaga os registros. Use uma senha exclusiva. Não há recuperação por e-mail.</small>':""}
 </form>`}function nt(e,a){return`<section class="access">
 <div class="intro"><h1 aria-label="Sua estante, do seu jeito.">${q0("Sua estante,")}<br><span class="underlined"><em>do seu jeito.</em>${de}</span></h1>
 <p>Guarde o que leu, assistiu e jogou. Anote o que sentiu e descubra o que vem depois.</p>
 <div class="fan" aria-hidden="true">${[1,3,2].map(t=>W(L[t])).join("")}</div>
 <button class="link exploreLink" data-page="explore">Ver cat\xE1logo ${T("arrow",17)}</button></div>
 <div class="accessForm">${Je(e,a)}</div></section>`}function re(e){return`<span class="portrait ${e.color||"blue"}">${e.avatar?`<img alt="" src="${g(e.avatar)}">`:g(e.name?.[0]?.toUpperCase()||"P")}</span>`}var Ze={profile:"Perfil",privacy:"Privacidade",appearance:"Apar\xEAncia",account:"Conta"};function mo(e,a,t){let o=document.createElement("template");o.innerHTML=ot(e,a);let r=o.content.querySelector("form");r.querySelector("h2").remove();let i=[...r.children],s=r.querySelector("fieldset:not(.colors)"),c=i.indexOf(s);return i.slice(0,-1).forEach((n,A)=>n.hidden=t==="profile"?A>=c:A<c),r.lastElementChild.textContent="Salvar altera\xE7\xF5es",r.querySelectorAll("[hidden] [required]").forEach(n=>n.required=!1),t==="profile"&&(r.insertAdjacentHTML("afterbegin",`<div class="avatarPick">${re(e.profile||e)}<div><label class="secondary" for="photo">${T("camera",18)} Escolher foto</label><input id="photo" type="file" accept="image/png,image/jpeg,image/webp"><button class="link" type="button" data-removephoto ${e.profile?.avatar?"":"hidden"}>Remover</button><span class="fileLabel" role="status" hidden><span class="name"></span><span class="ext"></span></span><small><abbr>JPG</abbr>, <abbr>PNG</abbr> ou WebP \xB7 at\xE9 8 <abbr>MB</abbr></small></div></div>`),r.querySelector("[name=handle]").insertAdjacentHTML("afterend","<small>3 a 24 letras sem acento, n\xFAmeros ou _</small>")),r.insertAdjacentHTML("afterbegin",`<input name="avatar" type="hidden" value="${g(e.profile?.avatar)}">`),r.insertAdjacentHTML("beforeend",'<p class="formMessage" role="alert"></p>'),r.outerHTML}function po(){let{theme:e,layout:a}=document.documentElement.dataset;return`<form id="lookForm">
 <fieldset><legend>Tema</legend><div class="themeOptions">${Object.entries({cream:"Creme",dark:"Escuro"}).map(([t,o])=>`<label><input type="radio" name="theme" value="${t}" ${e===t?"checked":""}><span class="swatch ${t}"><i></i><i></i><i></i></span>${o}</label>`).join("")}</div></fieldset>
 <fieldset><legend>Visualiza\xE7\xE3o</legend>${[["dense","Sebo cheio","Mais obras em cada fileira"],["clean","S\xF3 o suco","\xCDcones e menos contagens"]].map(([t,o,r])=>`<label class="look"><input type="radio" name="layout" value="${t}" ${a===t?"checked":""}><span>${o}<small>${r}</small></span></label>`).join("")}</fieldset>
 <button class="primary">Salvar apar\xEAncia</button><p class="formMessage" role="alert"></p></form>`}function st(e,a,t){
 if(standalone&&t==="privacy")return '<section class="prefs"><button class="link" data-act="profile">← Meu perfil</button><h1>Privacidade</h1><p>Sua conta é privada e fica guardada neste navegador, protegida pela sua senha. Limpar os dados deste site apaga a estante. Não há sincronização entre dispositivos ou recuperação por e-mail.</p><button data-setting="account" class="secondary">Minha conta</button></section>'
Object.hasOwn(Ze,t)||(t="profile"),t==="privacy"&&!e.profile&&(t="profile");let o;t==="account"?o=`<form method="post" id="credentials"><label>E-mail de acesso<input type="email" name="email" value="${g(e.email)}" autocomplete="username" maxlength="255" required></label>
  ${ie("Senha atual","currentPassword","current-password")}
  <small>Para trocar apenas o e-mail, deixe os pr\xF3ximos campos em branco.</small>
  ${ie("Nova senha","newPassword","new-password",!1)}
  ${ie("Confirmar nova senha","confirm","new-password",!1)}
  <p class="formMessage" role="alert"></p><button class="primary">Atualizar conta</button>
  <small>${j?"Esta conta fica neste arquivo e navegador. Limpar os dados do navegador pode apagar sua estante.":"Ao salvar, voc\xEA sai das outras sess\xF5es desta conta."}</small></form>
  <section class="manageActivity"><h3>Minhas atividades</h3>
  <p>Para remover um registro espec\xEDfico, abra o seu hist\xF3rico.</p>
  <button class="link" data-open-history>Ver hist\xF3rico ${T("arrow",16)}</button>
  <button class="eraseLink" data-erase="all">${T("trash",17)} Apagar minhas atividades</button></section>`:t==="appearance"?o=po():o=mo(e,a,t);let r={profile:"Escolha como voc\xEA aparece no Pyte.",privacy:"Decida o que outras pessoas podem ver.",account:"Gerencie seu e-mail e sua senha.",appearance:"Personalize a leitura e o cat\xE1logo."};return`<section class="prefs"><button class="link" data-act="profile">\u2190 Meu perfil</button><h1>Configura\xE7\xF5es</h1><div class="prefLayout">
 <div class="prefLinks">${Object.entries(Ze).map(([i,s],c)=>`<button data-setting="${i}" aria-current="${t===i}" ${i==="privacy"&&!e.profile?"disabled":""}>${T(["person","lock","palette","key"][c],19)}${X(s)}</button>`).join("")}
 <button data-act="logout">${T("exit",18)} Sair da conta</button></div>
 <section class="prefPane"><h2>${Ze[t]}</h2><p>${r[t]}</p>${j&&t==="privacy"?'<p class="localInfo">Neste arquivo, o perfil p\xFAblico e os itens marcados como p\xFAblicos ficam dispon\xEDveis sem senha neste navegador. Convites, indicações, comentários e curtidas tamb\xE9m ficam neste navegador. As permiss\xF5es exclusivas para amigos exigem o servidor.</p>':""}
 ${o}</section></div></section>`}function At(e){let a=e.querySelector("#photo");if(!a)return;let t=a.form,o=e.querySelector(".avatarPick .portrait"),r=e.querySelector("[data-removephoto]"),i=e.querySelector(".fileLabel");function s(n){let A=n.lastIndexOf(".");i.querySelector(".name").textContent=A>0?n.slice(0,A):n,i.querySelector(".ext").textContent=A>0?n.slice(A):"",i.title=n,i.hidden=!n}let c=()=>{let n=t.elements.avatar.value;o.className="portrait "+t.elements.color.value,o.innerHTML=n?`<img src="${g(n)}" alt="">`:g(t.elements.name.value.trim()[0]?.toUpperCase()||"P"),r.hidden=!n};t.oninput=c,r.onclick=()=>{t.elements.avatar.value="",a.value="",s(""),c()},a.onchange=async()=>{let n=a.files[0];if(!n)return;let A=t.querySelector(".formMessage"),h=t.querySelector(".primary");h.disabled=!0,a.disabled=!0,r.disabled=!0,A.textContent="";try{if(!["image/png","image/jpeg","image/webp"].includes(n.type)||n.size>8388608)throw Error();let l=await createImageBitmap(n),f=Math.min(l.width,l.height),d=document.createElement("canvas");d.width=d.height=200;let u=d.getContext("2d");u.fillStyle="#d9cbb0",u.fillRect(0,0,200,200),u.drawImage(l,(l.width-f)/2,(l.height-f)/2,f,f,0,0,200,200),l.close();let m=d.toDataURL("image/jpeg",.83);if(m.length>52e3)throw Error();t.elements.avatar.value=m,s(n.name),c()}catch{A.textContent="Escolha outra imagem JPG, PNG ou WebP de at\xE9 8 MB."}finally{h.disabled=!1,a.disabled=!1,r.disabled=!1,a.value=""}}}var lt=e=>`${T("heart",17)} ${e.liked?"Curti":"Curtir"}<span class="likesTotal">${e.total||""}</span>`;function ct(e){return`<button type="button" class="react" data-heart="${g(e.key||"")}" aria-pressed="${!!e.liked}" aria-label="Curtir ${e.key?"coment\xE1rio":"resenha"}">${lt(e)}</button>`}function dt(e){return(e.comments||[]).map(a=>`<div class="reply">
 <b>@${g(a.handle)}</b><p>${S(a.text)}</p><div class="reactionRow">${ct(a)}
 ${a.canDelete?`<button type="button" data-delete-comment="${g(a.key)}">Excluir</button>`:""}</div></div>`).join("")}function ht(e){let a=e.comments?.length||0;return T("comment",17)+(a?a+(a===1?" coment\xE1rio":" coment\xE1rios"):"Comentar")}function ut(e,a,t){return`<section class="discussion" data-writer="${e.handle}" data-post="${g(a.media.id)}">
 <div class="reactionRow">${ct(a)}<button data-replies aria-expanded="${!!t}">${ht(a)}</button>
 ${e.example||j?"":r0(e,"resenha",a.media.id)}</div>
 <div class="conversation" ${t?"":"hidden"}>
 <div class="replyList">${dt(a)}</div>
 <form class="addComment"><textarea name="comment" rows="2" maxlength="1000" required aria-label="Seu coment\xE1rio" placeholder="Escreva um coment\xE1rio\u2026"></textarea>
 <div><small>${e.example?"Demonstra\xE7\xE3o vis\xEDvel apenas nesta conta e navegador.":"Quem puder ler a resenha ver\xE1 seu @usu\xE1rio e o coment\xE1rio."}</small><button class="primary">Comentar</button></div><p class="formMessage" role="alert"></p></form>
 </div></section>`}function ft(e,{get:a,api:t,login:o,user:r,toast:i,demoStore:s}){function c(n){let A=n.closest(".discussion"),{writer:h,post:l}=A.dataset,f=a(h),d=f.reviews.find(v=>v.media.id===l),u=(v,b,N)=>f.example?s.interact(v,b,{handle:h,id:l,...N}):t(v,b,{handle:h,id:l,...N});function m(v){d.comments=v,A.querySelector(".replyList").innerHTML=dt(d),A.querySelector("[data-replies]").innerHTML=ht(d)}return{root:A,r:d,send:u,update:m}}return e.onsubmit=async n=>{let A=n.target;if(!A.matches(".addComment"))return;if(n.preventDefault(),n.stopPropagation(),!r)return o();let{send:h,update:l}=c(A),f=A.elements.comment,d=A.querySelector("button"),u=A.querySelector(".formMessage");if(!d.disabled){d.disabled=!0,u.textContent="";try{let m=f.value.trim();if(!m)throw Error("Escreva um coment\xE1rio.");l(await h("comment","POST",{text:m})),f.value="",i("Coment\xE1rio publicado.")}catch(m){u.textContent=m.message,m0(A)}finally{d.disabled=!1}}},async function(A){let h=A.dataset,{root:l,r:f,send:d,update:u}=c(A);if("replies"in h){let m=l.querySelector(".conversation");m.hidden=!m.hidden,A.setAttribute("aria-expanded",String(!m.hidden)),!m.hidden&&!f.comments?.length&&m.querySelector("textarea").focus();return}if(!r)return o();if("cancelDelete"in h){A.previousElementSibling.textContent="Excluir",delete A.previousElementSibling.dataset.confirmDelete,A.remove();return}if(h.deleteComment&&!h.confirmDelete){A.textContent="Confirmar exclus\xE3o",A.dataset.confirmDelete="1",A.insertAdjacentHTML("afterend","<button data-cancel-delete>Cancelar</button>");return}A.disabled=!0;try{if(h.deleteComment){u(await d("comment","DELETE",{key:h.deleteComment})),i("Coment\xE1rio exclu\xEDdo.");return}let m=h.heart||void 0,v=m?f.comments.find(b=>b.key===m):f;Object.assign(v,await d("reaction","PUT",{key:m,liked:!v.liked})),A.innerHTML=lt(v),A.setAttribute("aria-pressed",String(!!v.liked))}catch(m){i(m.message),m0(l)}finally{A.disabled=!1}}}var Co=(e,a)=>e.find(t=>t.media.id===a.id)?.rating;function pt(e,a,t){let o=Co(t,a);return'<span class="scorePair">'+(a.rating?"<span>@"+e.handle+" \u2605 "+a.rating/2+"</span>":"")+(o?"<span>Voc\xEA \u2605 "+o/2+"</span>":"")+"</span>"}var bo={people:"Perfis",lists:"Listas",reviews:"Resenhas"},gt={people:"Buscar por nome ou @usu\xE1rio",lists:"Buscar lista, obra ou pessoa",reviews:"Buscar obra, pessoa ou trecho"},we=(e,a)=>e+" "+a+(e===1?"":"s"),_e=e=>`<span class="portrait ${e.color||""} tint${e.handle.charCodeAt(e.handle.length-1)%4}">${e.avatar?`<img src="${g(e.avatar)}" alt="">`:g(e.name[0].toUpperCase())}</span><span class="who"><b>${S(e.name)}</b><small>@${g(e.handle)}</small></span>`,ea=e=>`<button class="by" data-person="${e.handle}">${_e(e)}</button>`;var $e=(e,a,t,o=!1)=>`<article class="critique">
 <button class="reviewPoster" data-public="${e.handle}" data-work="${g(a.media.id)}" aria-label="Ver ${g(a.media.title)}">${W(a.media)}</button>
 <div><button class="reviewTitle" data-public="${e.handle}" data-work="${g(a.media.id)}"><span class="reviewName">${S(a.media.title)}</span> <small>${g(a.media.year)}</small></button>
 <div class="reviewWho">${ea(e)}${pt(e,{...a.media,rating:a.rating},t)}</div>
 <p>${S(a.text)}</p>
 </div>${ut(e,a,o)}</article>`,mt=(e,a)=>`<article class="collection">
 <div class="listOwner">${ea(e)}<button class="link" data-owner="${e.handle}" data-collection="${g(a.title)}">Ver lista ${T("arrow",16)}</button></div>
 <button class="listHeading" data-owner="${e.handle}" data-collection="${g(a.title)}"><h3>${S(a.title)}</h3><small>${we(a.items.length,"obra")}</small></button>
 <p>${S(a.description)}</p><div class="publicStrip">${a.items.map(t=>`<button aria-label="Ver ${g(t.title)}" data-public="${e.handle}" data-work="${g(t.id)}">${W(t)}</button>`).join("")}</div></article>`,Io=(e,a)=>`<article class="personCard"><button class="profileLink" data-person="${e.handle}"><span class="by">${_e(e)}</span><p>${S(e.bio)}</p><small>${we(e.lists.length,"lista")} \xB7 ${we(e.reviews.length,"resenha")}</small><span class="link visitProfile">Ver perfil ${T("arrow",16)}</span></button>${oe(a,e)}</article>`,Se=e=>e?`<div class="socialGrid">${e}</div>`:'<p class="quiet">Nenhum resultado por enquanto.</p>';async function Tt(e,{api:a,user:t,detail:o,toast:r,login:i,entries:s,route:c}){e.innerHTML=X0("Carregando a comunidade\u2026",!0);let n;try{let[y,w]=await Promise.all([a("community"),t?a("friends"):[]]);n=y,t&&(t.friends=w)}catch{e.innerHTML='<p class="quiet">N\xE3o foi poss\xEDvel carregar a comunidade.</p><button class="secondary" data-page="community">Tentar novamente</button>';return}if(!e.isConnected)return;t?.profile&&!t.profile.visible&&(n=n.filter(y=>y.handle!==t.profile.handle));const A=false,h=null;let l="people",f="",d=null,u=null,m=!1,v=null,b=y=>n.find(w=>w.handle===y),N=(...y)=>q(y.join(" ")).includes(q(f)),k=(y,...w)=>N(y.name,y.handle,...w);function $(){let y=n.map(p=>l==="people"?k(p,p.bio)?Io(p,t):"":l==="lists"?p.lists.filter(I=>k(p,I.title,...I.items.map(_=>_.title))).map(I=>mt(p,I)).join(""):"").join(""),w=l==="reviews"?n.flatMap(p=>p.reviews.filter(I=>(!m||I.liked||I.comments?.some(_=>_.liked))&&k(p,I.media.title,I.text,...(I.comments||[]).map(_=>_.text))).map(I=>({p,r:I}))).sort((p,I)=>(I.r.changed||0)-(p.r.changed||0)).map(({p,r:I})=>$e(p,I,s,m&&I.comments?.some(_=>_.liked))).join(""):"";e.querySelector("#feed").innerHTML=Se(y+w)}function C(){let y=A&&(!d||d.example)?'<p class="demo">Os perfis com @demo_ s\xE3o exemplos. '+(j?"Outras contas deste navegador aparecem aqui quando ativam o perfil p\xFAblico.":"Ainda n\xE3o h\xE1 outros perfis dispon\xEDveis.")+"</p>":"",w=t?.friends?.filter(p=>p.state==="received")||[];if(v)e.innerHTML=`<button class="link" data-back>\u2190 Comunidade</button>${Se($e(d,v,s))}`;else if(u)e.innerHTML=y+`<button class="link" data-person="${d.handle}">\u2190 Ver perfil</button><div class="sectionhead listHead"><h2>${S(u.title)}</h2>${ea(d)}${d.example||j?"":r0(d,"lista",u.key)}</div>
     <p>${S(u.description)}</p><div class="grid">${u.items.map(p=>`<button class="tile" data-public="${d.handle}" data-work="${g(p.id)}">${W(p)}<b>${S(p.title)}</b><small>${n0[p.type]} \xB7 ${g(p.year)}</small>${pt(d,p,s)}<span class="caption">${S(p.caption)}</span></button>`).join("")}</div>`;else if(d){let p=d;e.innerHTML=y+`<button class="link" data-back>Voltar \xE0 comunidade</button><div class="publicBio"><div class="by">${_e(p)}</div><p>${S(p.bio)}</p><div class="buttons">${p.handle===t?.profile?.handle?'<button class="link" data-act="profile">Meu perfil</button>':oe(t,p)}${p.example||j?"":r0(p)}</div></div>${pyteHistoryCards(p,W,g,J,s)}${p.stats?C0(p.stats):""}
     ${p.history?.length?`<details class="sharedDiary"><summary>Hist\xF3rico de obras \xB7 ${p.history.length}</summary>${p.history.map(I=>`<button class="event" data-public="${p.handle}" data-work="${g(I.media.id)}">${W(I.media)}<div><small>${a0(I.date)} \xB7 ${n0[I.media.type]}</small><h3>${S(I.media.title)}</h3>${J[I.status]}</div></button>`).join("")}</details>`:""}
     ${p.lists.length?"<h2>Listas</h2>"+Se(p.lists.map(I=>mt(p,I)).join("")):""}
     ${p.reviews.length?"<h2>Resenhas</h2>"+Se(p.reviews.map(I=>$e(p,I,s)).join("")):""}
     ${!p.lists.length&&!p.reviews.length&&!p.stats&&!p.history?.length?'<p class="quiet">Este perfil ainda n\xE3o compartilhou atividades com voc\xEA.</p>':""}`,p.stats&&b0(e,p.stats)}else e.innerHTML=`<div class="socialTools"><div class="switcher">${Object.entries(bo).map(([p,I])=>`<button data-tab="${p}" aria-pressed="${p===l}">${X(I)}</button>`).join("")}</div>
     <label class="search">${T("search")}<input type="search" maxlength="120" aria-label="${gt[l]}" placeholder="${gt[l]}" value="${g(f)}"></label></div>
     ${l==="people"&&t?.profile?`<div class="friendHub"><details ${w.length?"open":""}><summary>${T("community",17)} Adicionar pessoas ${w.length?" \xB7 "+we(w.length,"convite"):""}</summary>
     <form id="invite"><input aria-label="Usu\xE1rio do amigo" name="handle" maxlength="25" required placeholder="@usu\xE1rio"><button class="primary">Convidar</button></form>
     ${w.map(p=>`<div class="friendRow"><b>@${p.handle}</b>${oe(t,p)}</div>`).join("")}</details></div>`:""}
     ${l==="reviews"&&t?`<button class="onlyLikes secondary" aria-pressed="${m}" data-liked>${T("heart",17)} Minhas curtidas</button>`:""}
     ${y}<div id="feed"></div>`,e.querySelector("input").oninput=p=>{f=p.target.value,$()},$()}let P=ft(e,{get:b,api:a,login:i,user:t,toast:r,demoStore:h});if(e.onclick=async y=>{let w=y.target.closest("button");if(!w)return;let p=w.dataset;if("liked"in p){m=!m,w.setAttribute("aria-pressed",String(m)),$();return}if("replies"in p||"heart"in p||"deleteComment"in p||"cancelDelete"in p){let I=w.closest(".discussion");await P(w),m&&I?.isConnected&&I.closest("#feed")&&!I.querySelector(".react[aria-pressed=true]")&&$();return}if(p.public){let I=b(p.public),_=[...I.lists.flatMap(T0=>T0.items),...I.reviews.map(T0=>T0.media),...(I.history||[]).map(T0=>T0.media)].find(T0=>T0.id===p.work);_&&o(_);return}if(!(!p.tab&&!p.person&&!p.owner&&!("back"in p))){if(v=null,p.tab)l=p.tab,f="";else if(p.person)d=b(p.person),u=null;else if(p.owner)d=b(p.owner),u=d.lists.find(I=>I.title===p.collection);else if("back"in p)d=null,u=null;else return;if(d){let I=[d.key||d.handle,...u?["lista",u.key]:[]];c.splice(0,c.length,...I);let _="#community/"+I.map(encodeURIComponent).join("/");location.hash!==_&&history.pushState(null,"",_)}else c.length&&(c.length=0,history.replaceState(null,"","#community"));C(),p.tab||window.scrollTo({top:0,left:0,behavior:"instant"})}},c.length){let[y,w,p]=c;if(d=n.find(I=>I.key===y||I.handle===y),w==="lista"&&(u=d?.lists.find(I=>I.key===p)),w==="resenha"&&(v=d?.reviews.find(I=>I.media.id===p)),!d||w==="lista"&&!u||w==="resenha"&&!v){e.innerHTML='<p class="quiet">Este conte\xFAdo est\xE1 privado ou indispon\xEDvel. Confira se voc\xEA est\xE1 na conta certa.</p><button class="secondary" data-page="community">Voltar \xE0 comunidade</button>';return}}C()}var aa={por:"Portugu\xEAs",eng:"Ingl\xEAs",spa:"Espanhol",fre:"Franc\xEAs",jpn:"Japon\xEAs",ita:"Italiano",ger:"Alem\xE3o",kor:"Coreano",chi:"Chin\xEAs"},ta={print:"Impresso",ebook:"E-book",audio:"Audiolivro"},vt={default:"Relev\xE2ncia",year:"Mais recentes",old:"Mais antigas",title:"T\xEDtulo (A\u2013Z)"},yo=["book","comic","manhwa","novel"],H0=()=>({language:"",format:"",year:"",sort:"default",covers:!1});function Be(e){return!!(e.language||e.format||e.year||e.sort!=="default"||e.covers)}function Ct(e,a){let t=a==="all"||yo.includes(a);return`<form id="filtersForm"><h2>Filtros do cat\xE1logo</h2>
 <label>Ordenar por<select name="sort">${G(vt,e.sort)}</select></label>
 <label>Ano de lan\xE7amento<input type="number" name="year" min="1" max="2999" value="${g(e.year)}" placeholder="Qualquer ano"></label>
 ${t?`<div class="pair"><label>Idioma<select name="language">${G({"":"Todos",...aa},e.language)}</select></label>
 <label>Formato<select name="format">${G({"":"Todos",...ta},e.format)}</select></label></div>
 <small>Idioma e formato filtram livros e quadrinhos pelas edi\xE7\xF5es informadas no cat\xE1logo.</small>`:""}
 <label class="check"><input type="checkbox" name="covers" ${e.covers?"checked":""}> Somente obras com capa</label>
 <div class="buttons"><button type="button" class="secondary" data-act="resetFilters">Limpar</button><button class="primary">Aplicar filtros</button></div></form>`}function bt(e){let a=[aa[e.language],ta[e.format],e.year,e.sort!=="default"&&vt[e.sort],e.covers&&"Com capa"].filter(Boolean);return a.length?`<div class="filterSummary">${a.map(t=>`<span>${g(t)}</span>`).join("")}<button class="link" data-act="resetFilters">Limpar filtros ${T("close",15)}</button></div>`:""}function It(e){let a=new Set;for(let t of e.formats||[]){let o=q(t);/audio|cassette/.test(o)?a.add("audio"):/electronic|e book|digital|ebook|kindle|epub|pdf/.test(o)?a.add("ebook"):/paper|hard|broch|impres|capa|bound|cloth|mass market|print/.test(o)&&a.add("print")}return[...a]}function yt(e,a){let t=e.filter(o=>(!a.covers||!!o.cover)&&(!a.year||o.year===a.year)&&(!a.language||o.languages?.includes(a.language))&&(!a.format||It(o).includes(a.format)));return a.sort==="title"&&t.sort((o,r)=>o.title.localeCompare(r.title,"pt-BR")),["year","old"].includes(a.sort)&&t.sort((o,r)=>o.year&&r.year?(o.year-r.year)*(a.sort==="year"?-1:1):+!!r.year-+!!o.year),t}function Pt(e){let a=e.total&&e.type!=="game"?e.total+" "+v0[e.type].toLowerCase():"";return`<span class="moreInfo">${g(e.creator)}<span class="badges">${[a,...It(e).slice(0,2).map(t=>ta[t]),...(e.languages||[]).map(t=>aa[t]).filter(Boolean).slice(0,2)].filter(Boolean).map(t=>`<small>${g(t)}</small>`).join("")}</span></span>`}function oa(e){return`<div class="view"><button aria-label="Capas" title="Capas" data-view="covers" aria-pressed="${!e}">${T("all",18)}</button><button data-view="rows" aria-label="Detalhes" title="Detalhes" aria-pressed="${e}">${T("rows",18)}</button></div>`}var Po=/^(?:[a-z0-9-]+\.)*(?:openlibrary\.org|tvmaze\.com|myanimelist\.net|anilist\.co|anili\.st|steamstatic\.com|steampowered\.com|wikimedia\.org|metahub\.space|mzstatic\.com|geekdo-images\.com|tmdb\.org|media-amazon\.com)$/i;function ra(e){let{id:a,title:t,type:o,year:r,creator:i,total:s,source:c,codes:n}=e,A="";try{let h=new URL(e.cover);h.protocol==="https:"&&Po.test(h.hostname)&&!h.username&&!h.password&&(A=h.href)}catch{}return{id:a,title:t,type:o,year:r,creator:i,total:s,source:c,codes:n,cover:A}}function St(e,a,t,o,r=!1,i=()=>({})){if(!e.visible&&!r)return null;let{name:s,bio:c,handle:n,color:A,key:h,allowFriends:l}=e,f=(C,P)=>new Set([...e.visible?e[C]:[],...r?e[P]||[]:[]]),d=f("lists","friendLists"),u=f("reviews","friendReviews"),m=[...d].map(C=>{let P=t.find(w=>w.name===C),y=a.filter(w=>w.lists.includes(C)).map(w=>({...ra(w.media),caption:P?.captions?.[w.media.id]||"",rating:e.ratings?w.rating:0}));return{title:C,key:P?.key||C,description:P?.description||"",items:y}}).filter(C=>C.items.length),v=a.filter(C=>C.review&&u.has(C.media.id)).map(C=>({...i(C.media.id),media:ra(C.media),text:C.review,rating:C.rating,changed:C.changed})),b=C=>e.visible&&C==="public"||r&&C==="friends",N=b(e.activity)?j0(o,a,e.shareGenres?"genres":"summary"):null,k=new Map(a.map(C=>[C.media.id,ra(C.media)])),$=b(e.history)?o.filter(C=>C.status!=="want"&&k.has(C.id)).map(C=>({media:k.get(C.id),date:C.date,status:C.status})).sort((C,P)=>P.date.localeCompare(C.date)):null;return{handle:n,name:s,bio:c,avatar:e.avatar,key:h||n,color:A,allowFriends:l,lists:m,reviews:v,stats:N,history:$}}var p0=[],x0=[],wt=new Map,Me=new Map;async function kt(e){let a=wt.get(e);if(a&&Date.now()-a.time<9e5)return a.info;if(Me.has(e))return Me.get(e);let t=Y("releases/"+e).then(o=>(wt.set(e,{time:Date.now(),info:o}),o)).finally(()=>Me.delete(e));return Me.set(e,t),t}const ha=(function pyteBatchRelease(){
 let active=null,update=0
 return async function(){
  const batch=O
  if(active===batch)return
  active=batch
  try{
   for(const item of batch){
    if(batch!==O||document.hidden)return
    const key=D0(item.media)
    if(!key)continue
    try{
     const data=await kt(key)
     if(batch!==O)return
     if(data.total!==item.total){
      qa(item,data)
      clearTimeout(update)
      update=setTimeout(()=>{if(batch===O&&!B.open&&['shelf','explore'].includes(E))R()},160)
     }
    }catch{}
   }
  }finally{if(active===batch)active=null}
 }
})();setInterval(()=>{document.hidden||ha()},9e5);document.addEventListener("visibilitychange",()=>{document.hidden||ha()});var z=e=>document.querySelector(e),o0=H0(),ke=!1,u0="",t0="",De=U().slice(0,7),Ae=new Map,A0=z("#main"),B=z("#modal");ba(A0);He(z("nav"));var So=Ia(z("#hamburger"),z("#shortcuts")),V=new Map(L.map(e=>[e.id,e])),E="explore",F="all",S0="",l0="",K="",sa,se=0,ze="recent",M=null,O=[],c0=[],Z,f0="",pyteIndex=new Map,w0=e=>pyteIndex.get(e),i0="title",wo={title:"Geral",author:"Autor",code:"C\xF3digo"},jt=e=>i0==="author"?"":G0(e,F,i0==="code"),Bt=(e,a)=>searchMatch(e,queryFor(a));
const index=new WeakMap()
let previousQuery
function queryFor(value){
 if(previousQuery?.value===value&&previousQuery.type===F&&previousQuery.mode===i0)return previousQuery
 return previousQuery={value,type:F,mode:i0,code:jt(value),key:q(value)}
}
function searchMatch(m,query){
 if(!query.value.trim())return true
 let fields=index.get(m)
 if(!fields){
  const author=q(m.creator||''),title=q(m.title||'')
  fields={author,title,full:title+' '+author+' '+q(m.alias||'')}
  index.set(m,fields)
 }
 if(query.code||query.mode==='code'){
   fields.codes??=E0(m).map(c=>G0(c)).filter(Boolean)
   return !!query.code&&fields.codes.includes(query.code)
 }
 const field=query.mode==='author'?fields.author:fields.full
 return !!query.key&&(field.includes(query.key)||query.key.split(' ').every(word=>field.split(' ').some(s=>s.startsWith(word))))
}
function searchResults(term){
 const query=queryFor(term),items=Array.from(V.values()).filter(m=>(!added.has(m.id)||w0(m.id))&&Mt(m)&&ia(m)&&searchMatch(m,query))
 if(!query.code&&query.mode!=='author'){
   const priority=m=>{const title=index.get(m).title;return title===query.key?0:title.startsWith(query.key+' ')?1:title.includes(query.key)?2:3}
   items.sort((a,b)=>priority(a)-priority(b))
 }
 return items
}
function ua(){return i0==="author"?innerWidth<641?"Autor ou est\xFAdio":"Autor, diretor, criador ou est\xFAdio":i0==="code"?innerWidth<641?"Digite o c\xF3digo":Ie[F]:innerWidth<641?"Buscar obra...":"Busque por t\xEDtulo, autor ou c\xF3digo"}var Mt=e=>!(["book","comic"].includes(e.type)&&e.source==="Open Library"&&!M0(e)),ia=e=>F==="all"||e.type===F,Ht=e=>[n0[e.type],e.year||e.codes?.find(k=>k.startsWith('TMDB:'))].filter(Boolean).map(g).join(" \xB7 "),fa=()=>[...new Set(O.flatMap(e=>e.lists))].sort();
function Ft(){return false}
function pa(){return null}
async function suggestions(entries){
 const groups=await Y('suggestions').catch(()=>[])
 return tt(entries,groups.map(ids=>ids.map(id=>L.find(m=>m.id===id)).filter(Boolean)))
}
async function Y(path,method='GET',data){
 if(path.startsWith('releases/'))return Qa(path.slice(9)).catch(async()=>{if(!Object.keys(Fa).length)Fa=await D('/episodes.json');const f=P0(L.find(m=>D0(m)===path.slice(9))||{id:'',type:''});if(f.rows.length)return {...f,stale:true};throw Error('Sem conexão.')})
 if(browserAPI)return browserAPI(path,method,data)
 const r=await fetch('/api/'+path,{method,credentials:'same-origin',headers:method==='GET'?{}:{'Content-Type':'application/json','X-Pyte':'1'},body:method==='GET'?undefined:JSON.stringify(data)})
 const value=await r.json();if(!r.ok)throw Error(value.error||'Falha na conexão.');return value
}
var d0=Ca(),la=()=>{try{return{theme:localStorage.getItem("pyte-theme")||"cream",layout:localStorage.getItem("pyte-layout")==="clean"?"clean":"dense"}}catch{return{theme:"cream",layout:"dense"}}},Ta=e=>window.dispatchEvent(new CustomEvent("pyte-set",{detail:e}));window.addEventListener("pyte-view",async({detail:e})=>{try{if(M){let a=M;await Y("appearance","PUT",e),a===M&&(M.appearance=e)}else localStorage.setItem("pyte-theme",e.theme),localStorage.setItem("pyte-layout",e.layout);E==="settings"&&p0[0]==="appearance"&&g0()}catch{d0("N\xE3o foi poss\xEDvel salvar a apar\xEAncia.")}});async function ce(){let e=await Y("me");M?.id!==e.user?.id&&(Ta(e.user?e.user.appearance||{theme:la().theme,layout:"dense"}:la()),V.clear(),L.forEach(a=>V.set(a.id,a)),Z&&V.set(Z.id,Z)),{user:M,entries:O,events:c0}=e,pyteIndex=new Map(O.map(a=>[a.media.id,a])),O.forEach(a=>V.set(a.media.id,a.media)),x0=M?await suggestions(O).catch(()=>[]):[];for(let a of x0)V.has(a.media.id)||V.set(a.media.id,a.media);ha()}function Lo(){So();let e=a=>Object.entries(Q0).map(([t,o])=>`<button class="${t===E?"on":""}" data-page="${t}" aria-label="${g(o)}" ${t===E?'aria-current="page"':""}>${T(t)}${a?X(o,!0):o}${a&&t===E?de:""}</button>`).join("");z("nav").innerHTML=e(!0),z("#account").innerHTML=M?`<button data-act="profile" title="Meu perfil" aria-label="Meu perfil" class="account">${re(M.profile||M)}<b>${S((M.profile?.name||M.name).split(" ")[0])}</b></button>`:'<button class="link" data-act="login">Entrar</button><button class="primary" data-act="signup">Criar conta</button>',z("#shortcuts").innerHTML=e(!1)+`<button data-act="mix">${T("mix")}Me surpreenda</button><hr>`+(M?`<button data-act="profile">${T("person")}Meu perfil</button>
   <button data-open-history>${T("history")}Hist\xF3rico</button>
   <button data-setting="profile">${T("gear")}Configura\xE7\xF5es</button>
   <button class="signOut" data-act="logout">${T("exit")}Sair da conta</button>`:`<button data-act="login">${T("person")}Entrar</button>
   <button data-act="signup">${T("plus")}Criar conta</button>`)}function x(e,a=[]){cancelLookup();!M&&["profile","settings"].includes(e)&&(e="login"),M&&["login","signup"].includes(e)&&(e="profile"),p0=a,i0="title",o0=H0(),u0="",t0="",De=U().slice(0,7),clearTimeout(sa),se++,E=e,F="all",S0="",l0="",K="",f0="",Z=null;let t="#"+[e,...a.map(encodeURIComponent)].join("/");location.hash!==t&&history.pushState(null,"",t),g0(),window.scrollTo({top:0,left:0,behavior:"instant"}),U0(A0)}var Dt=()=>document.documentElement.dataset.layout==="clean";function Et(){return`<div class="chips" aria-label="Filtrar por m\xEDdia">${Object.entries(e0).map(([e,a])=>`<button data-type="${e}" title="${a}" aria-label="${a}" aria-pressed="${e===F}">${T(e,20)}<span>${B0(a)}</span></button>`).join("")}</div>`}function Gt(){return`<div class="search catalogSearch">${T("search",22)}<input type="search" placeholder="${ua()}" aria-label="Buscar no cat\xE1logo" maxlength="100" value="${g(S0)}"><select aria-label="Pesquisar por" id="mode">${G(wo,i0)}</select></div>`}function Nt(e,a=!1){let t=w0(e.id);return`<article><button data-item="${e.id}" class="tile">${W(e)}<b>${S(e.title)}</b>${E==="shelf"?"":`<span class="meta">${Ht(e)}</span>`}${Pt(e)}${!a&&x0.some(o=>o.media.id===e.id)?`<small class="why">${g(x0.find(o=>o.media.id===e.id).reason)}</small>`:""}</button>
 <button class="quick ${t?"added":""}" aria-label="${t?"Editar":"Adicionar"} ${g(e.title)}" title="${t?"Editar registro":"Adicionar \xE0 estante"}" data-item="${e.id}">${T(t?"check":"plus",19)}<span>${t?"Editar":"Adicionar"}</span></button>
 ${a&&t?`<small>${J[t.status]} ${t.rating?" \xB7 \u2605 "+t.rating/2:""} ${t.favorite?" \u2665":""}</small>${t.status==="active"?`<progress value="${t.progress}" max="${t.total||Math.max(1,t.progress)}"></progress><small>${ge(e,t)}</small>`:""}`:""}</article>`}function O0(e,a,t){return a.length?(Ae.set(t,{title:e,items:a}),`<section class="shelf ${t}"><div class="sectionhead"><h2>${e}</h2><div class="buttons"><button class="link see" data-see="${t}" aria-label="Ver tudo em ${g(e)}">${q0("Ver tudo")}</button><div class="controls"><button data-slide="-1" data-track="${t}" aria-label="Anteriores">${T("prev",17)}</button><button data-slide="1" data-track="${t}" aria-label="Pr\xF3ximos">${T("next",17)}</button></div></div></div><div class="rail" id="${t}">${a.slice(0,standalone&&t.startsWith("browse-")?8:14).map(o=>Nt(o,t==="ongoing")).join("")}</div></section>`):""}var Yt=(e,a=!1)=>`<div class="grid ${ke?"detailed":""}">${e.map(t=>Nt(t,a)).join("")}</div>`,F0=(e,a,t="explore",o="Ver cat\xE1logo")=>`<div class="empty"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMjIiIGZpbGw9IiM0MjE0MmUiLz48ZyBmaWxsPSIjZWJkZmM3Ij48ZWxsaXBzZSBjeD0iMjIiIGN5PSIzMSIgcng9IjEwIiByeT0iMTYiLz48ZWxsaXBzZSBjeD0iNDMiIGN5PSIzMSIgcng9IjEwIiByeT0iMTYiLz48L2c+PGcgZmlsbD0iIzAwMDAwMCI+PGVsbGlwc2UgY3g9IjI1IiBjeT0iMzIiIHJ4PSI1IiByeT0iOSIvPjxlbGxpcHNlIGN4PSI0NiIgY3k9IjMyIiByeD0iNSIgcnk9IjkiLz48L2c+PC9zdmc+" width="62" alt=""><h2>${e}</h2><p>${a}</p><button class="primary" data-act="${t}">${o}</button></div>`,Wt=`<button class="secondary" data-act="manual">${T("plus",17)}Cadastro manual</button>`;function g0(){Lo(),document.title="Pyte \u2022 "+(Q0[E]||{signup:"Criar conta",login:"Entrar",settings:"Configura\xE7\xF5es"}[E]||"Meu perfil");let e=["signup","login"].includes(E);if(document.body.classList.toggle("accessPage",e),e){A0.innerHTML=nt(E==="signup",j&&!!pa());return}if(E==="filme"){
 const m=V.get(p0[0])
 if(!m&&standalone&&/^movie:tmdb\d+$/.test(p0[0]||'')){
   const id=p0[0]
   A0.innerHTML=X0('Abrindo filme…')
   recoverFilm(id).then(()=>{
     if(E!=='filme'||p0[0]!==id)return
     if(V.has(id))g0()
     else movieScreen({root:A0})
   })
   return
 }
 movieScreen({root:A0,m,waitMarkup,entry:w0(p0[0]),viewer:M,local:standalone,edit:(film,b)=>{if(!M){Z=film;da();return}b.dataset.filmEditor="1"; W0(film,b)},share:(film,rating,src)=>{const el=filmSocial.modal('Compartilhar','shareDialog');pyteShare(el.querySelector('.plusContent'),film,rating,M?.profile?.handle,src).catch(()=>d0('Falha ao compartilhar.',true))},tip:film=>filmSocial.send(film),api:Y,poster:W,esc:g,icon:T});return
}
if(E==="settings"){A0.innerHTML=st(M,O,p0[0]),At(A0);return}E==="explore"?A0.innerHTML=`${f0?`<div class="pickList">Escolha uma obra para \u201C${g(f0)}\u201D <button class="link" data-act="endList">Cancelar</button></div>`:""}<div class="discover">${Gt()}<button class="secondary filterBtn" aria-label="Filtros" data-act="filters">${T("filters",20)}<span>Filtros</span></button></div>${Et()}<div id="results"></div>`:E==="community"?A0.innerHTML=`<div class="sectionhead pagehead"><h1>Comunidade</h1><button class="primary" data-act="${M?"profile":"login"}">${M?"Meu perfil":"Participar"}</button></div><div id="results" class="social"></div>`:A0.innerHTML=`<div class="sectionhead pagehead"><h1>${Q0[E]||"Meu perfil"}</h1>${M&&E==="lists"?'<button class="primary" data-act="newlist">+ Criar lista</button>':""}</div>${M&&E==="shelf"?Gt()+Et():""}<div id="results"></div>`;let a=A0.querySelector(".chips");a&&(Sa(a),He(a),va()),R()}function zo(){t0&&!c0.some(t=>t.date===t0)&&(t0="");let e=c0.filter(t=>!t0||t.date===t0).sort((t,o)=>o.date.localeCompare(t.date)||o.changed-t.changed),a=e.map(t=>{let o=V.get(t.id);return`<div class="activityRow"><button class="event" data-item="${t.id}" data-history="yes">${W(o)}<div><small>${a0(t.date)} \xB7 ${Ht(o)}</small><h3>${S(o.title)}</h3><b>${J[t.status]}${t.rating?" \xB7 \u2605 "+t.rating/2:""}</b>${t.progress?` \xB7 ${ge(o,t,!1)}`:""}${fe(t)}${t.review?`<p>${S(t.review)}</p>`:""}</div></button>${he(t.eventKey,o.title)}</div>`}).join("");return c0.length?`<div class="journal"><div class="manageHistory"><b>${e.length} ${e.length===1?"registro":"registros"}</b><button class="eraseLink" data-erase="history">${T("trash",16)} Limpar hist\xF3rico</button></div>${za(c0,De,t0)}<section>${a}</section></div>`:F0("Seu hist\xF3rico est\xE1 vazio","Suas avalia\xE7\xF5es e mudan\xE7as de progresso aparecer\xE3o aqui.")}function va(){let e=z(".chips"),a=e?.querySelector("[aria-pressed=true]");if(!a)return;let t=a.getBoundingClientRect(),o=e.getBoundingClientRect();(t.left<o.left||t.right>o.right)&&(e.scrollLeft+=t.left-o.left-(o.width-t.width)/2)}
const added=new Map(),batches=new Map(),loadedKinds=new Set(),responses=new Map()
let lookupTimer,runningLookup
function cancelLookup(){
  clearTimeout(lookupTimer)
  runningLookup?.abort()
  runningLookup=null
}
function keep(item){
 if(!item||!/^(movie|series|game|board|book|comic|anime|novel|manhwa):[\w.:-]+$/.test(item.id))return null
 if(V.has(item.id))return V.get(item.id)
 added.set(item.id,item);V.set(item.id,item)
 return item
}
function loadShelf(type){
 if(!standalone||!itemsByType.has(type))return Promise.resolve()
 if(batches.has(type))return batches.get(type)
 const loading=fetch('/shelf-'+type+'.json').then(async r=>{
   if(!r.ok)throw Error('Estante indisponível.')
   const list=await r.json()
   for(const m of list){
    if(!Ye.has(m.id)){
      L.push(m);latest.push(m);Ye.set(m.id,m)
      if(!w0(m.id))V.set(m.id,m)
      added.delete(m.id)
    }
   }
   loadedKinds.add(type);itemsByType.set(type,list)
   Ae.set('browse-'+type,{title:e0[type],items:list})
 }).catch(error=>{batches.delete(type);throw error})
 batches.set(type,loading)
 return loading
}
async function requestCatalog(parameters,signal){
 const key=new URLSearchParams(parameters).toString()
 const prior=responses.get(key)
 if(prior)return prior
 const res=await fetch('/api/search?'+key,{credentials:'omit',referrerPolicy:'no-referrer',signal})
 if(!res.ok)throw Error('Fonte indisponível')
 const result=await res.json()
 if(!Array.isArray(result.items))throw Error('Dados incompletos')
 if(responses.size>=10)responses.delete(responses.keys().next().value)
 responses.set(key,result)
 return result
}
function widerSearch(term,localItems,code,version,immediate=false){
 cancelLookup()
 const type=F,mode=code?'code':i0
 const target=code||term
 const current=()=>E==='explore'&&se===version&&S0.trim()===term&&type===F
 const isbn=['all','book','comic'].includes(type)&&!!code&&/^(ISBN:|OL\d+W$)/.test(code)
 const book=!code&&['book','comic'].includes(type)
 const booksAvailable=isbn||(!code&&['book','comic','all'].includes(type))
 const enough=code||q(term).length>=3||immediate
 if(!enough){ne(localItems,'Digite 3 letras ou pressione Enter para buscar no catálogo completo.');return}
 const controller=runningLookup=new AbortController()
 const records=new Map(localItems.map(m=>[m.id,m]))
 const identity=new Set()
 const keys=m=>[m.id,...E0(m).map(c=>m.type+':'+c)]
 for(const m of localItems)for(const id of keys(m))identity.add(id)
 let page=0,libraryPage=0,more=false,moreBooks=booksAvailable,busy=false
 let status='Buscando no catálogo…'
 function show(){
   if(!current())return
   const all=Array.from(records.values())
   const termKey=q(term)
   const rank=m=>{const name=q(mode==='author'?m.creator||'':m.title);return name===termKey?0:name.startsWith(termKey+' ')?1:2}
   if(mode!=='code')all.sort((a,b)=>rank(a)-rank(b))
   ne(all,status,busy?'pending':false)
   const area=document.createElement('div')
   area.className='catalogExtras'
   const button=(label,fn)=>{
     const b=document.createElement('button')
     b.className='secondary';b.type='button';b.textContent=label;b.disabled=busy;b.onclick=fn
     area.append(b)
   }
   if(more)button('Mais resultados',()=>run('index'))
   if(moreBooks)button(libraryPage?'Mais da Open Library':'Buscar livros na Open Library',()=>run('library'))
   if(area.childElementCount)z('#results').append(area)
 }
 async function run(source){
   if(!current()||busy||controller.signal.aborted)return
   busy=true
   status=source==='library'?'Buscando na Open Library…':'Buscando no catálogo…'
   const library=source==='library'
   const section=z('#results')
   const info=section.querySelector('.note')
   if(info&&!info.querySelector('.pyteWait')){
     const target=section.querySelector('.catalogExtras')||info
     target.innerHTML='<span role="status">'+pyteWait(status)+'</span>'
   }
   section.querySelectorAll('.catalogExtras button').forEach(el=>el.disabled=true)
   const previous=section.querySelectorAll('.grid article').length
   try{
    const result=await requestCatalog({q:target,type,mode,page:library?libraryPage:page,source},controller.signal)
    if(!current())return
    if(library){libraryPage++;moreBooks=result.more&&libraryPage<100}
    else{page++;more=result.more&&page<100}
    let delta=0
    for(const item of result.items){
      if(item.source==='Open Library'&&!M0(item))continue
      const match=keys(item)
      if(match.some(k=>identity.has(k)))continue
      const m=keep(item)
      if(!m)continue
      for(const id of match)identity.add(id)
      records.set(m.id,m)
      delta++
    }
    status=!delta&&(page+libraryPage>1)?'Nenhum outro título nesta página.':''
    if(!library&&page===1&&booksAvailable&&(book||mode==='author'||!records.size)&&!libraryPage){
      status='Buscando na Open Library…'
      show()
      busy=false
      return await run('library')
    }
   }catch(e){
    if(controller.signal.aborted)return
    if(library)moreBooks=true
    else more=true
    status=library?'A Open Library não respondeu. Tente novamente.':'A busca ampliada não respondeu. Tente novamente.'
   }finally{
    if(!controller.signal.aborted&&current()){
      busy=false;show()
      if(previous>=48){
       const moreButton=z('#results .loadMore')
       for(let n=48;n<previous+24&&moreButton?.isConnected;n+=48)moreButton.click()
      }
    }
   }
 }
 busy=true;show();busy=false
 lookupTimer=setTimeout(()=>run(isbn&&!localItems.length?'library':'index'),immediate?0:350)
}
async function recoverFilm(id){
 if(!standalone||!/^movie:tmdb\d+$/.test(id||''))return
 try{
   const result=await requestCatalog({type:'movie',mode:'code',q:'TMDB:'+id.slice(10)},AbortSignal.timeout(9000))
   const m=result.items.find(x=>x.id===id)
   if(m&&E==='filme'&&p0[0]===id)keep(m)
 }catch{}
}


function browseCatalog(type,version){
 const source={movie:'TMDB',game:'Steam',book:'Projeto Gutenberg'}[type]
 if(!source||Be(o0))return
 const root=z('#results')
 const current=()=>se===version&&E==='explore'
 const button=(label,action,style='secondary')=>{
   const b=document.createElement('button')
   b.type='button';b.className=style;b.textContent=label;b.onclick=action
   return b
 }
 const first=button('Explorar '+e0[type].toLocaleLowerCase('pt-BR')+' · '+source+' →',()=>go(0),'link browseIndex')
 root.querySelector('.note')?.replaceChildren(first)
 async function go(page){
   if(!current())return
   cancelLookup()
   const controller=runningLookup=new AbortController()
   const buttons=root.querySelectorAll('.browseIndex,.catalogExtras button')
   buttons.forEach(b=>b.disabled=true)
   root.setAttribute('aria-busy','true')
   const slot=(page===0&&first.isConnected)?first.parentElement:root.querySelector('.catalogExtras')
   const loading=document.createElement('span')
   loading.setAttribute('role','status')
   loading.innerHTML=pyteWait('Carregando página…')
   slot?.append(loading)
   buttons.forEach(b=>{if(b.parentElement===slot)b.hidden=true})
   try{
     const result=await requestCatalog({type,mode:'browse',page},controller.signal)
     if(!current()||controller.signal.aborted)return
     if(!result.items.length)throw Error('Fonte indisponível')
     trimSearch()
     const items=result.items.map(keep).filter(Boolean)
     ne(items,'',false,e0[type])
     const header=root.querySelector('.note')
     header.replaceChildren(button('← Seleção do Pyte',()=>R(),'link browseIndex'),document.createTextNode(' · '+source+' · Página '+(page+1)))
     const area=document.createElement('div')
     area.className='catalogExtras'
     if(page>0)area.append(button('← Anterior',()=>go(page-1)))
     if(result.more)area.append(button('Próxima →',()=>go(page+1)))
     root.append(area)
     root.scrollIntoView({block:'start',behavior:'instant'})
   }catch{
     if(current()&&!controller.signal.aborted)d0('Não foi possível carregar a página. Tente de novo.',true)
   }finally{
     loading.remove()
     buttons.forEach(b=>{b.disabled=false;b.hidden=false})
     if(runningLookup===controller||!runningLookup)root.removeAttribute('aria-busy')
   }
 }
}
function trimSearch(){
 if(added.size<=80)return
 for(const id of added.keys()){
   if(added.size<=80)break
   if(id===Z?.id||w0(id)||Ye.has(id))continue
   added.delete(id);V.delete(id)
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.matches?.('.catalogSearch input')&&!e.isComposing){
   e.preventDefault()
   R(true)
 }
})
function newArrivals(){
 const groups=Object.keys(e0).filter(k=>k!=='all').map(k=>latest.filter(m=>m.type===k))
 return Array.from({length:Math.max(...groups.map(a=>a.length))},(_,i)=>groups.map(g=>g[i])).flat().filter(Boolean)
}
function R(immediate=false){cancelLookup();if(!z("#results"))return;clearTimeout(sa);let e=++se,a=z("#results");a.removeAttribute("aria-busy");if(E==="community"&&standalone){
 a.innerHTML='<div class="quiet"><h2>Comunidade</h2><p>Esta versão guarda a estante apenas neste navegador. Perfis de outras pessoas e indicações precisam do servidor da comunidade.</p><button class="primary" data-page="explore">Explorar catálogo</button></div>';return
}if(E==="community"){Tt(a,{api:Y,user:M,entries:O,route:p0,detail:W0,toast:d0,login:()=>da()});return}let t=z(".catalogSearch input");if(t&&(t.placeholder=ua(),z("#codeGuide")?.remove(),z(".filterSummary")?.remove(),E==="explore"&&(z(".chips").insertAdjacentHTML("afterend",bt(o0)),z(".filterBtn").setAttribute("aria-pressed",String(Be(o0)))),i0==="code"&&z(".chips").insertAdjacentHTML("afterend",`<div id="codeGuide"><span>Exemplos \xB7 ${B0(Ie[F])}</span><button class="link" data-act="guide">Ver c\xF3digos</button></div>`)),E==="explore"){if(S0.trim()){let o=S0.trim(),r=searchResults(o),i=jt(o),s=i?"code":i0;if(s==="code"&&!i){ne([],"Confira o c\xF3digo e a categoria. Para n\xFAmeros sem prefixo, selecione a m\xEDdia correspondente. O <abbr>ISBN</abbr> precisa ter 10 ou 13 caracteres v\xE1lidos.",!0);return}if(standalone){trimSearch();widerSearch(o,r,i,e,immediate===true)}else ne(r,"")}else if(F!=="all"||Be(o0)||u0){
 if(standalone){
   const category=u0.startsWith('browse-')?u0.slice(7):F
   const groups=category!=='all'?[category]:(u0==='newArrivals'||Be(o0))?[...itemsByType.keys()]:[]
   const pending=groups.filter(k=>itemsByType.has(k)&&!loadedKinds.has(k))
   if(pending.length){
     const indicator=document.createElement('div')
     indicator.role='status'
     indicator.className='shelfWait'
     indicator.innerHTML=pyteWait('Carregando categoria…')
     queueMicrotask(()=>{if(se===e&&a.isConnected)a.querySelector('.resultHead')?.after(indicator)})
     Promise.all(pending.map(loadShelf)).then(()=>{if(se===e)R()}).catch(()=>{
       if(se===e)d0("Não foi possível abrir toda a categoria.")
     }).finally(()=>indicator.remove())
   }
   if(u0==='newArrivals')Ae.set(u0,{title:'Chegaram ao catálogo',items:newArrivals()})
 }
 let o=Ae.get(u0),r=o?.items||[...V.values()].filter(i=>(!added.has(i.id)||w0(i.id))&&Mt(i)&&ia(i));ne(r,"",!1,o?.title||(F==="all"?"Cat\xE1logo":e0[F]));if(standalone)browseCatalog(u0.startsWith('browse-')?u0.slice(7):F,e)}else{Ae.clear();let o=O.filter(r=>r.status==="active").map(r=>r.media);a.innerHTML=O0("Continue de onde parou",o,"ongoing")+O0("Para voc\xEA",x0.map(r=>r.media),"foryou")+O0("Em destaque",["movie:dune2","anime:52991","book:9788535902778","game:1145360","movie:tmdb598","series:169",itemsByType.get("comic").find(m=>m.source==="Kitsu")?.id,"anime:1535","board:266192","game:620","book:midnight","movie:tmdb38","series:53647","manhwa:121496"].map(id=>V.get(id)).filter(Boolean),"featured")
 +O0("Chegaram ao catálogo",newArrivals(),"newArrivals")
 +Object.entries(e0).filter(([k])=>k!=="all").map(([k,label])=>O0(label,itemsByType.get(k)||[],"browse-"+k)).join("")+`<div class="sectionhead"><button class="secondary" data-act="mix">${T("mix")}Me surpreenda</button>${Wt}</div>`;for(let r of document.querySelectorAll(".rail"))r.onscroll=()=>ca(r),ca(r)}return}if(!M){a.innerHTML=F0("Seu espa\xE7o no Pyte","Entre ou crie uma conta para guardar suas obras e acompanhar seu progresso.","login","Entrar ou criar conta");return}if(E==="profile"){let o=j0(c0,O,"personal");a.innerHTML=it(M,O,o,p0[0]==="history"?zo():""),b0(a,o);return}if(E==="shelf"){let o=O.filter(r=>ia(r.media)&&Bt(r.media,S0)&&(!l0||(l0==="fav"?r.favorite:r.status===l0)));ze==="title"&&o.sort((r,i)=>r.media.title.localeCompare(i.media.title,"pt-BR")),ze==="rating"&&o.sort((r,i)=>i.rating-r.rating),a.innerHTML=`<div class="switcher progressTabs">${Object.entries({"":"Tudo",active:"Em andamento",done:"Conclu\xEDdos",fav:"Favoritos"}).map(([r,i])=>`<button data-status="${r}" aria-pressed="${l0===r}">${X(i)}</button>`).join("")}</div><div class="sectionhead toolbar"><b class="count">${o.length} ${o.length===1?"obra":"obras"}</b><select aria-label="Status" id="status">${G({"":"Todos os status",...J,fav:"Favoritos"},l0)}</select><select aria-label="Ordenar" id="order">${G({recent:"Mais recentes",title:"T\xEDtulo",rating:"Maior nota"},ze)}</select>${oa(ke)}</div>`+(o.length?Yt(o.map(r=>r.media),!0):F0("Nada por aqui ainda","Explore outras m\xEDdias ou altere os filtros."))}else if(E==="lists"){let o=fa();if(K&&!o.includes(K)&&(K=""),K)a.innerHTML=Ra(K,O,M);else{let r=Object.keys(e0).filter(i=>O.some(s=>s.media.type===i));a.innerHTML=(r.length?`<h3>Por m\xEDdia</h3><div class="auto">${r.map(i=>`<button class="secondary" data-shelf="${i}">${T(i)}${e0[i]} \xB7 ${O.filter(s=>s.media.type===i).length}</button>`).join("")}</div><div class="sectionhead"><h2>Listas pessoais</h2></div>`:"")+(o.length?`<div class="listgrid">${o.map(i=>{let s=O.filter(c=>c.lists.includes(i));return`<button data-list="${g(i)}"><div>${s.slice(0,3).map(c=>W(c.media)).join("")}</div><h3>${S(i)}</h3><span class="count">${s.length} ${s.length===1?"obra":"obras"}</span></button>`}).join("")}</div>`:F0("Junte suas favoritas","Crie uma lista com obras da sua estante ou comece pelo cat\xE1logo.","newlist","Criar lista"))}}}function ca(e){let a=e.previousElementSibling.querySelector(".controls");a.hidden=e.scrollWidth<=e.clientWidth+1,a.firstElementChild.disabled=e.scrollLeft<=1,a.lastElementChild.disabled=e.scrollLeft+e.clientWidth>=e.scrollWidth-1}window.onresize=()=>{va();let e=z(".catalogSearch input");e&&(e.placeholder=ua()),document.querySelectorAll(".rail").forEach(ca)};function ne(e,a,t=!1,o="Resultados"){let r=yt(e,o0),i=Be(o0)?F0("Nenhum resultado com esses filtros","Tente combinar menos filtros. Obras sem os dados solicitados ficam de fora.","resetFilters","Limpar filtros"):F0("Nenhuma obra encontrada","Tente outro título, confira o código ou adicione a obra manualmente.","manual","Cadastrar obra");z("#results").innerHTML=`${u0?'<button class="link back" data-act="return">\u2190 Voltar ao cat\xE1logo</button>':""}<div class="sectionhead resultHead"><h2>${o} <span class="count">${r.length?"("+r.length+")":""}</span></h2><div class="buttons">${oa(ke)}${Wt}</div></div>${t==="pending"&&!r.length?X0(a):`<p role="status" class="note">${t==="pending"?pyteWait(a):a}</p>`}`+(r.length?Yt(r.slice(0,48),u0==="ongoing"):t?"":i)
 if(r.length>48){
   const grid=z('#results .grid'),more=document.createElement('button')
   more.type='button';more.className='secondary loadMore'
   let offset=48
   const label=()=>{more.textContent='Mostrar mais · '+offset+' de '+r.length}
   label();grid.after(more)
   more.addEventListener('click',()=>{
    const next=r.slice(offset,offset+48)
    grid.insertAdjacentHTML('beforeend',next.map(m=>Nt(m,u0==='ongoing')).join(''))
    offset+=next.length
    if(offset===r.length)more.remove();else label()
   })
 }
}
function s0(e){B.innerHTML=`<button class="x" aria-label="Fechar" data-act="close">${T("close")}</button>${e}<p class="error" role="alert"></p>`,B.open||B.showModal(),B.scrollTop=0}function da(e="login"){Z||E==="community"||B.open?s0(Je(e==="signup",j&&!!pa())):x(e)}function W0(e,a){
 if(e?.type==="movie"&&!B.open&&!f0&&!a?.matches?.('.quick,[data-history],[data-film-editor]')&&a!==true){
   V.set(e.id,e)
   return x("filme",[e.id])
 }
e=w0(e.id)?.media||V.get(e.id)||e,!w0(e.id)&&e.id==="anime:52991"&&(e=L.find(i=>i.id===e.id)),Z=e;let t=Ja(e,w0(e.id),fa(),f0,M);if(M){let[i,s]=t.split('<form id="editor">');t=i+`<div class="switcher workTabs"><button data-panel="editor" aria-pressed="true">${X("Registro")}</button><button data-panel="timeline" aria-pressed="false">${T("history",16)}${X("Hist\xF3rico")}</button></div><form id="editor">${s}<section id="timeline" hidden>${Re(e,c0)}<button class="primary" data-panel="editor">+ Novo registro</button></section>`}let o=!B.open,r=a?.getBoundingClientRect?.();s0(t),o&&U0(B,r),Ka(e,kt),pyteLockStars(B.querySelector("#editor"))}function Do(e,a){if(!M||document.querySelector("#confirmRemoval"))return;let t=e==="event"?c0.find(s=>s.eventKey===a):null,o=w0(t?.id||a)?.media;if((e==="event"||e==="review")&&!o)return;let r=document.createElement("dialog");r.setAttribute("aria-labelledby","eraseTitle"),r.className="removal",r.innerHTML=ya(e,o,t,j);let i=r.querySelector("form");i.querySelector(".secondary").onclick=()=>r.close(),r.onclose=()=>r.remove(),r.oncancel=s=>{i.inert&&s.preventDefault()},i.onsubmit=async s=>{if(s.preventDefault(),s.stopPropagation(),!i.inert){i.inert=!0;try{if(await Y("activity","DELETE",{scope:e,ref:a,confirm:i.elements.confirm?.value}),e==="all"&&(V.clear(),Ae.clear(),L.forEach(c=>V.set(c.id,c))),e==="all")try{localStorage.removeItem("pyte-demo-talk:"+(M.profile?.key||M.id))}catch{}await ce(),r.close(),B.open&&e==="event"&&(z("#timeline").innerHTML=Re(o,c0)+'<button class="primary" data-panel="editor">+ Novo registro</button>',B.querySelectorAll("[name=moods]").forEach(c=>c.checked=!!w0(o.id)?.moods?.includes(c.value)),B.querySelector("[data-panel=timeline]").focus()),g0(),d0({event:"Registro apagado.",review:"Resenha apagada.",history:"Hist\xF3rico limpo.",all:"Atividades apagadas. Sua conta foi mantida."}[e])}catch(c){i.inert=!1,m0(i),i.querySelector(".formMessage").textContent=c.message}}},document.body.append(r),r.showModal()}function Eo(e){switch(e){case"filters":s0(Ct(o0,F));break;case"return":u0="",o0=H0(),R(),U0(z("#results"));break;case"resetFilters":o0=H0(),B.close(),R();break;case"close":B.close();break;case"explore":B.close(),x("explore");break;case"login":case"signup":da(e);break;case"profile":x("profile");break;case"addList":{let a=K;x("explore"),f0=a,g0();break}case"editList":s0(Oa(K,O,M.meta));break;case"deleteList":s0("<h2>Excluir \u201C"+g(K)+'\u201D?</h2><p>As obras e o hist\xF3rico continuam na estante. O link da lista deixar\xE1 de funcionar.</p><div class="buttons"><button class="secondary" data-act="close">Cancelar</button><button class="primary" data-act="removeList">Excluir lista</button></div>');break;case"removeList":return Y("list","PUT",{old:K,remove:!0}).then(()=>(K="",h0("Lista exclu\xEDda.")));case"endList":f0="",g0();break;case"publishing":x("settings",[M.profile?"privacy":"profile"]);break;case"guide":s0(`<h2>C\xF3digos do cat\xE1logo</h2><p>Escolha uma m\xEDdia ou digite o prefixo e o n\xFAmero. Para buscar um t\xEDtulo num\xE9rico, use Geral.</p>${Object.entries(n0).map(([a,t])=>`<div class="example"><b>${t}</b><small>${B0(Ie[a])}</small></div>`).join("")}<p>Os n\xFAmeros do MyAnimeList podem se repetir entre animes e publica\xE7\xF5es. Use o filtro de m\xEDdia para especificar.</p>`);break;case"logout":return Y("logout","POST",{}).then(()=>{Z=null,M=null,O=[],c0=[],x0=[],pyteIndex.clear(),added.clear(),responses.clear(),Ae.clear(),V.clear(),L.forEach(a=>V.set(a.id,a)),B.close(),B.replaceChildren(),Ta(la()),x("login"),d0("Voc\xEA saiu da conta.")});case"mix":W0(L[Math.floor(Math.random()*L.length)]);break;case"manual":if(!M){da();return}s0(`<form id="manual"><h2>Cadastro manual</h2><label>Tipo<select name="type">${G(n0,F)}</select></label><label>T\xEDtulo<input name="title" value="${g(S0)}" required maxlength="240"></label><label>Autoria ou est\xFAdio<input name="creator" maxlength="240"></label><label>Ano<input name="year" type="number" min="1" max="2999"></label><button class="primary">Continuar</button></form>`);break;case"delete":s0(`<h2>Remover da estante?</h2><p>Isso tamb\xE9m apaga todos os registros de \u201C${g(Z.title)}\u201D do seu hist\xF3rico.</p><div class="controls"><button data-act="cancel" class="secondary">Cancelar</button><button class="primary" data-act="remove">Remover</button></div>`);break;case"cancel":W0(Z);break;case"remove":return Y("entry","DELETE",{id:Z.id}).then(()=>h0("Obra removida."));case"newlist":s0(`<form id="newlist"><h2>Criar lista</h2><label>Nome da lista<input name="name" required maxlength="60" pattern=".*\\S.*"></label><label>Primeira obra<select name="media">${G({"":"Escolher no cat\xE1logo",...Object.fromEntries(O.map(a=>[a.media.id,a.media.title]))},"")}</select></label><button class="primary">Continuar</button></form>`);break;case"sources":s0(`<h2>Fontes do catálogo</h2><p>${standalone?"Pesquise por título ou código em filmes do TMDB, jogos da Steam e livros do Projeto Gutenberg. Experimente TMDB:872585, Steam:440 ou PG:1342. Para livros, a Open Library também recebe buscas por título, autoria e ISBN.":"A busca funciona com títulos, autores e códigos das obras cadastradas."}</p><p>Filmes do TMDB com dados adicionais via Meilisearch. Jogos via Austrum-lab. Séries de <a href="https://www.tvmaze.com/" target="_blank" rel="noreferrer">TVmaze</a> com seleção e adaptações sob <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Dados de Steam, BoardGameGeek, Skoob, Open Library, Kitsu, MangaDex e MyAnimeList.</p><p>Os títulos podem aparecer no idioma original. Capas, páginas e totais de episódios variam por edição. As imagens pertencem aos respectivos titulares.</p>`);break}}async function h0(e){await ce(),B.close(),f0="",Z=null,g0(),d0(e)}function Qt(e){B.open?(B.querySelector(".error").textContent=e.message,m0(B.querySelector("form")||B.querySelector(".error"))):d0(e.message,!0)}document.addEventListener("click",async e=>{let a=e.target.closest("button");if(!a)return;let t=a.dataset;try{if(t.erase){Do(t.erase,t.ref);return}if("openHistory"in t){x("profile",["history"]),z(".activityTabs").scrollIntoView({block:"start"});return}if(t.collectionFilter&&(x("shelf"),l0=t.collectionFilter,R()),t.setting&&x("settings",[t.setting]),"eye"in t){let o=a.previousElementSibling;o.type=o.type==="password"?"text":"password",a.setAttribute("aria-pressed",o.type==="text"),a.setAttribute("aria-label",o.type==="text"?"Ocultar senha":"Mostrar senha")}if(t.page&&x(t.page),t.activity&&(p0=t.activity==="history"?["history"]:[],history.replaceState(null,"",p0.length?"#profile/history":"#profile"),R(),z(".activityTabs [aria-pressed=true]").focus({preventScroll:!0}),innerWidth<791&&z(".activityTabs").scrollIntoView({block:"start"})),t.shelf&&(x("shelf"),F=t.shelf,g0()),"status"in t&&(l0=Dt()&&l0===t.status?"":t.status,R()),t.visit&&x("community",[t.visit]),t.friend){a.disabled=!0;try{await Y("friend","PUT",{handle:t.friend,action:t.operation})}finally{a.disabled=!1}await ce(),g0(),d0({invite:"Convite enviado.",accept:"Amizade confirmada.",remove:"Amizades atualizadas."}[t.operation])}if(t.share&&Go(t.share),t.panel)for(let o of["editor","timeline"])B.querySelector("#"+o).hidden=o!==t.panel,B.querySelector('.workTabs [data-panel="'+o+'"]').setAttribute("aria-pressed",t.panel===o);if(t.copy)try{await navigator.clipboard.writeText(t.copy),a.textContent="Copiado!",setTimeout(()=>a.textContent=t.copy,1400)}catch{let o=a.closest("dialog")?.querySelector("input[readonly]");if(o&&o.value===t.copy){o.select(),d0("Link selecionado. Copie para compartilhar.");return}let r=document.createRange();r.selectNodeContents(a),window.getSelection().removeAllRanges(),window.getSelection().addRange(r)}if(t.see&&(u0=t.see,R(),window.scrollTo({top:0,left:0,behavior:"instant"}),U0(z("#results"))),t.view&&(ke=t.view==="rows",R()),t.month){let[o,r]=De.split("-").map(Number),i=new Date(o,r-1+Number(t.month),1);De=i.getFullYear()+"-"+String(i.getMonth()+1).padStart(2,"0"),t0="",R()}if("date"in t&&(t0=t0===t.date?"":t.date,R()),t.type&&(F=Dt()&&F===t.type?"all":t.type,u0="",["all","book","comic","novel","manhwa"].includes(F)||(o0.language="",o0.format=""),document.querySelectorAll("[data-type]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.type===F)),va(),R()),t.item&&(W0(V.get(t.item),a),t.history&&B.querySelector("[data-panel=timeline]")?.click()),t.slide){let o=document.getElementById(t.track);o.scrollBy({left:t.slide*((o.children[1]?.offsetLeft||o.children[0].offsetWidth)-o.children[0].offsetLeft)*Math.max(1,Math.floor(o.clientWidth/o.children[0].offsetWidth)),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}t.list&&(K=t.list,R()),t.act&&await Eo(t.act)}catch(o){Qt(o)}});document.addEventListener("submit",async e=>{e.preventDefault();let a=e.target,t=Object.fromEntries(new FormData(a));e.submitter&&(e.submitter.disabled=!0,e.submitter.setAttribute("aria-busy","true"));try{let o=a.querySelector(".formMessage");if(o&&(o.textContent=""),a.id==="registerForm"&&t.password!==t.confirm)throw Error("As senhas n\xE3o coincidem.");if(a.id==="credentials"){if(t.newPassword!==t.confirm)throw Error("As novas senhas n\xE3o coincidem.");await Y("account","PUT",{email:t.email,newPassword:t.newPassword,currentPassword:t.currentPassword}),await h0("Dados da conta atualizados.");return}if(a.id==="lookForm"){await Y("appearance","PUT",t),Ta(t),await h0("Apar\xEAncia salva.");return}if(a.id==="invite"){await Y("friend","PUT",{...t,action:"invite"}),await h0("Convite enviado.");return}if(a.id==="editList"){let i=new FormData(a).getAll("ids");await Y("list","PUT",{old:t.old,name:t.name,description:t.description,ids:i,captions:Object.fromEntries(i.map(s=>[s,t["caption-"+s]]))}),K=t.name.trim(),await h0("Lista atualizada.");return}if(a.id==="filtersForm"){o0={...H0(),...t,covers:!!t.covers},B.close(),R();return}if(a.id==="manual"){W0({...t,title:t.title.trim(),id:t.type+":"+crypto.randomUUID(),source:"Cadastro manual",total:t.type==="game"?100:0});return}if(a.id==="newlist"){let i=t.name.trim();if(fa().includes(i))throw Error("Essa lista j\xE1 existe.");if(!t.media){B.close(),x("explore"),f0=i,d0("Abra e salve a primeira obra de \u201C"+i+"\u201D.");return}let s=w0(t.media);await Y("entry","PUT",{...s,lists:[...s.lists,i]}),await h0("Lista criada.");return}if(a.id==="editor"){let i=$a(Z,a);await Y("entry","PUT",i);let s=f0;await h0("Registro salvo na estante."),s&&i.lists.includes(s)&&(x("lists"),K=s,R());return}if(a.id==="profileEditor"){await Y("profile","PUT",rt(a)),await h0("Altera\xE7\xF5es salvas."),p0[0]!=="privacy"&&x("profile");return}delete t.confirm;let r=B.open;await Y(a.id==="registerForm"?"signup":"login","POST",t),await ce(),r?(g0(),Z?W0(Z):B.close()):x("profile")}catch(o){let r=a.querySelector(".formMessage");m0(a),r?(r.textContent=o.message,r.scrollIntoView({block:"nearest"})):Qt(o)}finally{e.submitter&&(e.submitter.disabled=!1,e.submitter.removeAttribute("aria-busy"))}});document.addEventListener("input",e=>{if(!e.target.matches(".catalogSearch input"))return;cancelLookup();se++;S0=e.target.value;u0="";clearTimeout(sa);sa=setTimeout(R,65)});document.addEventListener("change",e=>{e.target.id==="mode"&&(i0=e.target.value,R(),z(".catalogSearch input").focus()),e.target.id==="status"&&(l0=e.target.value,R()),e.target.id==="order"&&(ze=e.target.value,R())});document.addEventListener("keydown",e=>{e.key==="/"&&!document.querySelector("dialog[open]")&&!["signup","login","settings"].includes(E)&&!B.open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&(e.preventDefault(),E!=="explore"&&x("explore"),z(".search input").focus())});function imageFallback(img){
 const isbn=img.src.match(/\/images\/P\/([0-9X]{10})\./)?.[1]
 if(isbn&&!img.dataset.retry){
   img.dataset.retry='1'
   img.src='https://covers.openlibrary.org/b/isbn/'+isbn+'-M.jpg?default=false'
 }else img.remove()
}
document.addEventListener("load",e=>{if(e.target.matches?.(".poster img")){if(e.target.naturalWidth<=2)imageFallback(e.target);else e.target.classList.add("loaded")}},true)
document.addEventListener("error",e=>{if(e.target.matches?.(".poster img"))imageFallback(e.target)},true);
B.onclose=()=>{Z=null,B.innerHTML=""};B.onclick=e=>{if(e.target===B){let a=B.getBoundingClientRect();(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)&&B.close()}};window.addEventListener("pyte-layout",e=>{e.detail==="clean"&&t0&&(t0="",R())});function Go(e){let a=location.href.split("#")[0]+"#community/"+e,t=["localhost","127.0.0.1","[::1]"].includes(location.hostname),o=document.createElement("dialog");o.className="shareDialog",o.innerHTML=`<h2>Compartilhar</h2>${location.protocol==="file:"?"<p>Perfis p\xFAblicos locais s\xF3 aparecem neste navegador. Use o Pyte no servidor para compartilhar um link.</p>":`<p>O link respeita a privacidade do perfil. ${t?"Este servidor \xE9 local. Para abrir em outro dispositivo, use um endere\xE7o de servidor acess\xEDvel \xE0 outra pessoa.":""}</p><input readonly value="${g(a)}"><button class="primary" data-copy="${g(a)}">Copiar link</button>`}<button class="secondary">Fechar</button>`,document.body.append(o),o.querySelector(".secondary").onclick=()=>o.close(),o.onclose=()=>o.remove(),o.showModal(),o.querySelector("input")?.select()}function qt(){let[e,...a]=location.hash.slice(1).split("/");if(e==="diary")return history.replaceState(null,"","#profile/history"),x("profile",["history"]);let t="explore";try{x(Object.hasOwn(Q0,e)||["settings","signup","login","profile","filme"].includes(e)?e:t,["community","settings","profile","filme"].includes(e)?a.map(decodeURIComponent):[])}catch{x("explore")}}const filmSocial=pyteSocial({me:()=>M,entries:()=>O,active:()=>Z,detail:W0,api:Y,esc:g,poster:W,icon:T,toast:d0,local:standalone,defaults:[],circle:(op,d)=>Y('circle','POST',{op,d})});function pyteCanRate(status){return status==='done'||status==='dropped'}
function pyteLockStars(form){
 if(!form||form.dataset.ratingGuard)return
 form.dataset.ratingGuard='1'
 const {status,rating}=form.elements,stars=form.querySelector('.stars'),buttons=stars.querySelectorAll('.rate')
 const output=stars.querySelector('output'),share=form.querySelector('[data-save-post]')
 const note=document.createElement('small')
 note.id='whyRating';note.setAttribute('role','status')
 stars.setAttribute('aria-describedby',note.id);stars.after(note)
 let lastAllowed=pyteCanRate(status.value),draft=0
 const hadRating=Number(rating.value)>0
 function update(){
  const allowed=pyteCanRate(status.value)
  if(!allowed){
   if(lastAllowed)draft=Number(rating.value)
   rating.value='0'
  }else if(!lastAllowed){
   rating.value=String(draft)
  }
  lastAllowed=allowed
  const n=Number(rating.value)
  for(const button of buttons){
   button.disabled=!allowed
   button.classList.toggle('full',allowed&&n>=Number(button.dataset.score))
   button.classList.toggle('half',allowed&&n===Number(button.dataset.score)-1)
  }
  output.textContent=n?(n/2).toLocaleString('pt-BR')+'/5':''
  stars.setAttribute('aria-disabled',String(!allowed))
  if(share){share.hidden=!allowed||!n;share.disabled=!allowed||!n}
  note.hidden=allowed
  note.textContent=allowed?'':'Para avaliar, escolha “Concluído” ou “Abandonei”.'+(hadRating?' Ao salvar com este status, a nota atual será removida.':'')
 }
 form.addEventListener('click',ev=>{
  if(ev.target.closest('.rate')&&!pyteCanRate(status.value)){ev.preventDefault();ev.stopImmediatePropagation();update()}
 },true)
 form.addEventListener('click',ev=>{if(ev.target.closest('#increment'))update()})
 for(const type of ['input','change'])form.addEventListener(type,ev=>{if(['progress','total','status','unit'].includes(ev.target.name)||ev.target.id==='guide')update()})
 form.addEventListener('submit',update,true)
 form.addEventListener('formdata',ev=>{if(!pyteCanRate(status.value))ev.formData.set('rating','0')})
 const info=form.querySelector('#syncInfo')
 if(info)new MutationObserver(update).observe(info,{childList:true,characterData:true,subtree:true})
 update()
}
window.onpopstate=qt;try{await ce()}catch{d0("Servidor indispon\xEDvel. Inicie o Pyte pelo Node.js.")}qt();


function pyteRatings(p){
 const reviews=new Map()
 for(const {items} of p.lists||[])for(const m of items)if(m.rating)reviews.set(m.id,m.rating)
 for(const {media,rating} of p.reviews||[])if(rating)reviews.set(media.id,rating)
 const works=new Map()
 for(const e of p.history||[]){
  if(!e.media?.id||e.status==='want')continue
  const old=works.get(e.media.id)
  if(old&&old.date>=e.date)continue
  works.set(e.media.id,{...e,rating:e.rating??reviews.get(e.media.id)})
 }
 return [...works.values()].sort((a,b)=>b.date.localeCompare(a.date))
}
function pyteHistoryCards(p,poster,esc,status,entries=[],self=false){
 const works=pyteRatings(p),mine=new Map(entries.map(e=>[e.media.id,e.rating]))
 if(!works.length)return ''
 const score=r=>r?'★ '+(r/2).toLocaleString('pt-BR'):r===0?'Sem nota':'Não compartilhada'
 const handle=esc(p.handle),favorites=works.filter(e=>e.favorite)
 const compared=works.filter(e=>e.rating&&mine.get(e.media.id))
 const attrs=m=>self?`data-item="${esc(m.id)}"`:`data-public="${handle}" data-work="${esc(m.id)}"`
 const tile=e=>{
  const m=e.media,my=mine.get(m.id)
  return `<button type="button" class="tile" ${attrs(m)} aria-label="Abrir ${esc(m.title)}"><span class="coverWrap">${poster(m)}${e.favorite?'<i aria-label="Favorito">♥</i>':''}</span><b>${esc(m.title)}</b><small>${esc(status[e.status])}</small>
  ${self?(e.rating?`<strong>${score(e.rating)}</strong>`:''):`<span class="vs"><span><em>@${handle}</em> <strong>${score(e.rating)}</strong></span><span><em>Você</em> <strong>${score(my||0)}</strong></span></span>`}</button>`
 }
 const grid=rows=>`<div class="grid">${rows.slice(0,6).map(tile).join('')}</div>${rows.length>6?`<details class="otherCovers"><summary><span>Ver mais ${rows.length-6}</span><span>Mostrar menos</span></summary><div class="grid">${rows.slice(6).map(tile).join('')}</div></details>`:''}`
 const values=works.filter(e=>e.rating).map(e=>e.rating)
 const bins=Array.from({length:10},(_,i)=>values.filter(n=>n===i+1).length)
 const avg=values.length?(values.reduce((a,b)=>a+b,0)/values.length/2).toLocaleString('pt-BR',{maximumFractionDigits:2}):''
 return `<section class="pyteGallery" aria-label="${self?'Minha estante':'Estante de @'+handle}">
 ${favorites.length?`<div class="sectionhead"><h2>Favoritos</h2><span class="count">${favorites.length}</span></div><div class="publicStrip">${favorites.map(e=>`<button type="button" ${attrs(e.media)} title="${esc(e.media.title)}" aria-label="${esc(e.media.title)}">${poster(e.media)}</button>`).join('')}</div>`:''}
 <div class="sectionhead"><h2>Atividade recente</h2><span class="count">${works.length} ${works.length===1?'obra':'obras'}</span></div>
 ${!self&&compared.length?`<label class="mutual"><input type="checkbox"> Avaliadas por nós dois (${compared.length})</label>`:''}
 <div class="allCovers">${grid(works)}</div>${!self&&compared.length?`<div class="bothCovers">${grid(compared)}</div>`:''}
 ${values.length?`<div class="scoreChart"><div><b>Notas${self?'':' de @'+handle}</b><strong>★ ${avg}</strong><small>${values.length} ${values.length===1?'avaliação':'avaliações'}</small></div><div class="scoreBars">${bins.map((n,i)=>`<div title="${score(i+1)} · ${n}" aria-label="${n} com ${(i+1)/2} estrelas"><b>${n||''}</b><i style="height:${Math.max(2,n*65/Math.max(...bins))}px"></i><small>${i%2?(i+1)/2:'·'}</small></div>`).join('')}</div></div>`:''}</section>`
}
function pyteDraw(canvas,m,rating,handle,image,format,light,logo){
 const w=1080,h={story:1920,feed:1350,square:1080}[format]||1920
 canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d'),ink=light?'#42142e':'#f3e7ce',paper=light?'#ebdfc7':'#270d1d',accent=light?'#890e13':'#e7bc50'
 const pw=h===1920?568:h===1350?490:388,ph=pw*1.5,x=(w-pw)/2,y=h===1920?283:h===1350?92:69
 const frame=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)}
 const paint=(img,x,y,width,height)=>{
  const factor=Math.max(width/img.width,height/img.height)
  c.drawImage(img,x+(width-img.width*factor)/2,y+(height-img.height*factor)/2,img.width*factor,img.height*factor)
 }
 const text=(s,y,size,bold=700,col=ink,font='"DM Sans",sans-serif')=>{
  c.fillStyle=col;c.font=bold+' '+size+'px '+font;c.textAlign='center';c.fillText(s,540,y,950)
 }
 c.fillStyle=paper;c.fillRect(0,0,w,h)
 if(image){
  c.save();c.filter='blur(64px)';c.globalAlpha=.66;paint(image,-100,-100,w+200,h+200);c.restore()
 }
 const fade=c.createLinearGradient(0,0,0,h)
 fade.addColorStop(0,light?'#ebdfc72b':'#260c1c48');fade.addColorStop(.65,paper);fade.addColorStop(1,paper)
 c.fillStyle=fade;c.fillRect(0,0,w,h)
 c.save();c.shadowColor='#17061272';c.shadowBlur=54;c.shadowOffsetY=20;frame(x,y,pw,ph,26);c.fillStyle='#701122';c.fill();c.restore()
 c.save();frame(x,y,pw,ph,26);c.clip()
 if(image)paint(image,x,y,pw,ph)
 else{
  c.fillStyle='#42142e';c.fillRect(x,y,pw,ph)
  for(let i=0;i<14;i++){c.beginPath();c.arc(x+pw*.95,y+ph*.66,pw*(.16+i*.075),0,2*Math.PI);c.strokeStyle=i%3===0?'#d9cbb0':'#977d19';c.lineWidth=i%3===0?5:12;c.stroke()}
  c.fillStyle='#890e13';c.beginPath();c.arc(x+pw*.3,y+ph*.3,pw*.34,0,2*Math.PI);c.fill()
  if(logo)c.drawImage(logo,540-pw*.31,y+ph*.43,pw*.62,pw*.29)
 }
 c.restore()
 let top=y+ph+(h===1920?105:h===1350?72:59)
 const title=String(m.title),max=h===1920?76:h===1350?66:56
 let lines=[],size=max
 for(;size>=27;size-=2){
  c.font='700 '+size+'px Fraunces,Georgia,serif';lines=['']
  for(const word of title.split(/\s+/)){
   const l=lines.length-1,v=(lines[l]+' '+word).trim()
   if(lines[l]&&c.measureText(v).width>930)lines.push(word);else lines[l]=v
  }
  if(lines.length<=2)break
 }
 if(lines.length>2)lines=[lines[0],lines[1]+'…']
 lines.forEach((line,i)=>text(line,top+i*size*1.04,size,700,ink,'Fraunces,Georgia,serif'))
 top+=size*(lines.length-1)*1.04
 if(m.year){top+=h===1920?61:44;text(m.year,top,h===1920?37:31,500)}
 top+=h===1920?78:60
 for(let i=0;i<5;i++){
  const cx=540+(i-2)*89
  c.beginPath()
  for(let k=0;k<10;k++){
   const a=k*Math.PI/5-Math.PI/2,r=k%2?18:37
   c.lineTo(cx+Math.cos(a)*r,top+Math.sin(a)*r)
  }
  c.closePath();c.fillStyle=light?'#cbbda7':'#664856';c.fill()
  c.save();c.clip();c.fillStyle=accent;c.fillRect(cx-40,top-40,80*Math.min(1,Math.max(0,rating/2-i)),80);c.restore()
 }
 top+=h===1920?93:h===1350?74:62
 text([rating?(rating/2).toLocaleString('pt-BR')+' / 5':'Sem nota',handle?'@'+handle:''].filter(Boolean).join('  ·  '),top,h===1920?38:30)
 const ly=h===1920?1612:h===1350?1199:966
 if(logo)c.drawImage(logo,455,ly,170,79);else text("pyte",ly+58,58)
}
function pyteImage(src){
 return new Promise(resolve=>{
  if(!src)return resolve(null)
  const im=new Image()
  im.crossOrigin='anonymous';im.referrerPolicy='no-referrer'
  const timeout=setTimeout(()=>resolve(null),6000)
  im.onload=()=>{clearTimeout(timeout);resolve(im)}
  im.onerror=()=>{clearTimeout(timeout);resolve(null)}
  im.src=src
 })
}
async function pyteShare(root,media,score,handle,src){
 const q=s=>root.querySelector(s)
 root.innerHTML=`<div class="shareLayout"><canvas aria-label="Prévia do cartão"></canvas><div class="shareSetup"><h2>Compartilhar</h2>
 <label>Formato<select name="format"><option value="story">Stories · 9:16</option><option value="feed">Feed · 4:5</option><option value="square">Quadrado · 1:1</option></select></label>
 <label class="check"><input type="checkbox" name="cream"> Fundo creme</label>
 ${handle?'<label class="check"><input type="checkbox" name="user" checked> Mostrar meu @</label>':''}
 <details><summary>Escolher outra capa</summary><input type="file" accept="image/png,image/jpeg,image/webp"></details>
 <small class="accessArt"></small>
 <button type="button" class="primary" data-native disabled>Compartilhar imagem</button>
 <a class="secondary" download="Pyte.png" data-png hidden>Baixar PNG</a><button type="button" class="link" data-caption>Copiar legenda</button>
 <small role="status">Criando o cartão…</small></div></div>`
 const canvas=q('canvas'),download=q('[data-png]'),share=q('[data-native]'),msg=q('[role=status]'),file=q('input[type=file]')
 const brand=document.querySelector('.brand img')
 let [art,night,day]=await Promise.all([pyteImage(src),pyteImage(brand?.dataset.night),pyteImage(brand?.dataset.day)])
 if(!root.isConnected)return
 let version=0,link,output
 const note=()=>q('[name=user]')?.checked?handle:''
 const fallback="Salve a imagem e selecione-a nos Stories ou no feed do Instagram."
 function draw(){
  let id=++version
  const format=q('select').value,light=q('[name=cream]').checked
  share.disabled=true;download.hidden=true;msg.textContent='Criando o cartão…'
  q('.accessArt').textContent=art?'':'A capa não pôde ser exportada. Use a arte do Pyte ou escolha uma imagem.'
  pyteDraw(canvas,media,score,note(),art,format,light,light?day:night)
  canvas.toBlob(blob=>{
   if(id!==version||!root.isConnected)return
   if(!blob){msg.textContent='Não foi possível gerar o PNG.';return}
   if(link)URL.revokeObjectURL(link)
   link=URL.createObjectURL(blob);download.href=link;download.hidden=false
   output=new File([blob],'Pyte-'+format+'.png',{type:'image/png'})
   download.download=output.name
   let can=false
   try{can=!!navigator.share&&!!navigator.canShare?.({files:[output]})}catch{}
   share.hidden=!can;share.disabled=!can;msg.textContent=can?'Escolha o aplicativo na tela de compartilhamento.':fallback
  },'image/png')
 }
 root.closest('dialog').addEventListener('close',()=>{version++;if(link)URL.revokeObjectURL(link)},{once:true})
 root.onchange=async ev=>{
  if(ev.target===file){
   const f=file.files[0]
   if(!f)return
   if(f.size>12e6||!/^image\/(jpeg|png|webp)$/.test(f.type)){msg.textContent='Escolha uma imagem JPG, PNG ou WebP de até 12 MB.';return}
   const url=URL.createObjectURL(f),newImage=await pyteImage(url);URL.revokeObjectURL(url)
   if(!newImage){msg.textContent='Não consegui abrir essa capa.';return}
   art=newImage
  }
  draw()
 }
 share.onclick=async()=>{try{await navigator.share({files:[output]})}catch(err){if(err.name!=='AbortError')msg.textContent=fallback}}
 q('[data-caption]').onclick=async()=>{
  const caption=[media.title+(media.year?' ('+media.year+')':''),score?'★ '+(score/2).toLocaleString('pt-BR')+'/5':'',note()?'@'+note()+' no Pyte':'Pyte'].filter(Boolean).join(' · ')
  try{await navigator.clipboard.writeText(caption);msg.textContent='Legenda copiada.'}
  catch{const t=document.createElement('textarea');t.value=caption;t.readOnly=true;msg.replaceChildren(t);t.select()}
 }
 draw()
}
function pyteSocial({me,entries,active,detail,api,circle,toast,esc,poster,icon,local,defaults=[]}){
 const mark=new WeakSet()
 const modal=(title,css='')=>{
  const el=document.createElement('dialog')
  el.className='plusDialog '+css
  el.setAttribute('aria-label',title)
  el.innerHTML=`<button type="button" aria-label="Fechar" class="x">${icon('close',20)}</button><div class="plusContent"></div>`
  el.querySelector('button').onclick=()=>el.close()
  el.addEventListener('close',()=>el.remove(),{once:true})
  document.body.append(el);el.showModal();return el
 }
 const error=(root,e)=>{if(root.isConnected){root.textContent=e.message||'Não foi possível concluir. Tente de novo.';root.setAttribute('role','alert')}}
 async function preferences(form){
  const section=document.createElement('fieldset')
  section.className='circlePrefs'
  section.innerHTML='<legend>Amigos e avaliações</legend><small role="status">'+pyteWait('Carregando preferências…')+'</small>'
  form.before(section)
  try{
   const {prefs}=await circle('read')
   section.innerHTML=`<legend>Amigos e avaliações</legend>${[['receive','Receber indicações de amigos'],['scores','Mostrar minhas notas no histórico compartilhado'],['favorites','Mostrar favoritos do histórico no perfil']].map(([key,text])=>`<label class="check"><input type="checkbox" name="${key}" ${prefs[key]?'checked':''}>${text}</label>`).join('')}<small>As notas e os favoritos seguem o acesso ao histórico. Resenhas e listas mantêm suas próprias permissões.</small><small role="status">Estas três opções são salvas automaticamente.</small>`
   const msg=section.querySelector('[role=status]')
   section.onchange=async ev=>{
    section.disabled=true;msg.textContent='Salvando…'
    try{await circle('save',Object.fromEntries([...section.querySelectorAll('input')].map(n=>[n.name,n.checked])));msg.textContent='Preferências salvas.'}
    catch(e){ev.target.checked=!ev.target.checked;error(msg,e)}
    finally{section.disabled=false}
   }
  }catch(e){error(section,e)}
 }
 async function send(m,target=''){
  const el=modal('Indicar para um amigo'),root=el.querySelector('.plusContent')
  root.innerHTML=`<h2>Uma dica pra você</h2><div class="mailWork">${poster(m)}<b>${esc(m.title)}</b></div><div class="pickFriend" role="status">${pyteWait('Buscando amigos…')}</div>`
  const box=root.querySelector('.pickFriend')
  try{
   const {contacts}=await circle('read')
   if(!contacts.length){box.innerHTML='<p>Nenhum amigo disponível. Para receber dicas, a pessoa precisa aceitar a amizade e ativar “Receber indicações de amigos” em Configurações → Privacidade.</p>';return}
   box.innerHTML=`<label>Enviar para<select name="handle"><option value="">Escolha um amigo</option>${contacts.map(c=>`<option value="${esc(c.handle)}" ${target===c.handle?'selected':''}>@${esc(c.handle)}</option>`).join('')}</select></label>
   <label>Recado opcional<textarea rows="3" maxlength="280" placeholder="Por que essa obra lembrou você dessa pessoa?"></textarea></label>
   <small>${local?'Nesta prévia, a indicação e o recado ficam neste navegador. ':''}Só aparecem amigos que aceitam indicações.</small>
   <button type="button" class="primary" disabled>Enviar indicação</button><small role="status"></small>`
   const button=box.querySelector('button'),select=box.querySelector('select'),msg=box.querySelector('[role=status]')
   select.onchange=()=>{button.disabled=!select.value};select.onchange()
   button.onclick=async()=>{
    button.disabled=true
    const handle=select.value
    try{
     await circle('send',{handle,media:m,note:box.querySelector('textarea').value})
     el.close();toast('Indicação enviada para @'+handle+'.')
     const inbox=document.querySelector('.pyteMail');if(inbox)refresh(inbox,true)
    }catch(e){error(msg,e);button.disabled=false}
   }
  }catch(e){error(box,e)}
 }
 function picker(handle){
  const el=modal('Escolher obra'),root=el.querySelector('.plusContent')
  root.innerHTML=`<h2>Indicar a @${esc(handle)}</h2><label>Na minha estante<input type="search" placeholder="Buscar título"></label><div class="pickWorks"></div>`
  const draw=()=>{
   const box=root.querySelector('.pickWorks'),rows=entries().filter(e=>e.media.title.toLowerCase().includes(root.querySelector('input').value.toLowerCase()))
   box.innerHTML=rows.map(e=>`<button class="mailWork" type="button">${poster(e.media)}<b>${esc(e.media.title)}</b></button>`).join('')||'<p>Abra uma obra no catálogo e escolha “Indicar” para enviar algo fora da sua estante.</p>'
   box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{el.close();send(rows[i].media,handle)})
  }
  root.querySelector('input').oninput=draw;draw()
 }
 async function refresh(section,sent=false){
  const token=String(Math.random());section.dataset.run=token
  try{
   const {mail}=await circle('read')
   if(!section.isConnected||section.dataset.run!==token)return
   const filtered=mail.filter(m=>!!m.sent===sent)
   section.innerHTML=`<div class="mailHead"><h3>Indicações</h3><div class="switcher"><button type="button" aria-pressed="${!sent}">Recebidas (${mail.filter(m=>!m.sent).length})</button><button type="button" aria-pressed="${sent}">Enviadas</button></div></div>
   ${filtered.map(m=>`<article><button type="button" class="mailWork">${poster(m.media)}<span><small>${sent?'Para':'De'} @${esc(m.handle)} · ${new Date(m.created).toLocaleDateString('pt-BR')}</small><b>${esc(m.media.title)}</b>${m.note?`<p>${esc(m.note)}</p>`:''}</span></button><button class="link" type="button" data-dismiss>${sent?'Desfazer envio':'Dispensar'}</button></article>`).join('')||`<small>${sent?'Você ainda não enviou indicações.':'Ainda não há indicações para você.'}</small>`}
   <div class="mailFoot"><button class="link" data-setting="privacy">Privacidade</button><button class="link" type="button" data-reload>Atualizar</button></div>`
   section.querySelectorAll('.switcher button').forEach((b,i)=>b.onclick=()=>refresh(section,!!i))
   section.querySelector('[data-reload]').onclick=()=>refresh(section,sent)
   section.querySelectorAll('article').forEach((card,i)=>{
    const item=filtered[i]
    card.querySelector('.mailWork').onclick=ev=>detail(item.media,ev.currentTarget)
    card.querySelector('[data-dismiss]').onclick=async ev=>{
     const b=ev.currentTarget;b.disabled=true
     try{await circle('remove',{key:item.key});await refresh(section,sent)}
     catch(e){toast(e.message,true);b.disabled=false}
    }
   })
  }catch(e){error(section,e)}
 }
 async function profile(bio){
  if(!me())return
  const handle=bio.querySelector('.who small')?.textContent.trim().replace(/^@/,'')
  if(!handle||!me().friends?.some(f=>f.state==='friends'&&f.handle===handle))return
  try{
   const {contacts}=await circle('read')
   if(!bio.isConnected||!contacts.some(c=>c.handle===handle))return
   const b=document.createElement('button');b.type='button';b.className='primary';b.textContent='Indicar obra'
   b.onclick=()=>picker(handle);bio.querySelector('.buttons')?.prepend(b)
  }catch{}
 }
 function personal(member){
  if(local)return
  const root=document.createElement('section')
  root.className='pyteMail';member.after(root);refresh(root)
  const container=member.parentElement
  const fav=[...container.children].find(e=>e.matches('.publicStrip')&&e.previousElementSibling?.querySelector('h2')?.textContent==='Favoritos')
  if(fav)fav.previousElementSibling.remove(),fav.remove()
  const p={history:entries().filter(e=>e.status!=='want').map((e,i)=>({...e,date:e.date||String(e.changed||0).padStart(15,'0')}))}
  if(!container.querySelector('.activityTabs [data-activity=history][aria-pressed=true]')){
   root.insertAdjacentHTML('afterend',pyteHistoryCards(p,poster,esc,{done:'Concluído',paused:'Em pausa',active:'Em andamento',dropped:'Abandonei'},[],true))
  }
 }
 async function work(info){
  const m=active()
  if(!m?.id)return
  const img=info.querySelector('.poster img'),src=img?.getAttribute('src')||m.cover
  const dlg=info.closest('dialog')
  const hero=document.createElement('div');hero.className='movieHero'
  info.before(hero)
  if(img){const back=img.cloneNode(false);back.className='posterBlur';back.alt='';back.loading='eager';hero.append(back)}
  hero.append(info)
  const own=entries().find(e=>e.media.id===m.id)
  const tools=document.createElement('div');tools.className='socialActions'
  tools.innerHTML=`${me()&&!local?`<button type="button" class="secondary" data-indicate>${icon('person',17)} Indicar</button>`:''}<button type="button" class="secondary" data-story>${icon('share',17)} Compartilhar</button>`
  hero.after(tools)
  if(me()&&!local)tools.querySelector('[data-indicate]').onclick=()=>send(m)
  tools.querySelector('[data-story]').onclick=()=>{
   const editor=dlg.querySelector('#editor')
   const value=pyteCanRate(editor?.elements.status.value??own?.status)?(editor?.elements.rating.value??own?.rating??0):0
   const card=modal('Compartilhar nas redes','shareDialog')
   const root=card.querySelector('.plusContent')
   pyteShare(root,m,Number(value),me()?.profile?.handle,src).catch(e=>error(root,e))
  }
  const audience=document.createElement('section');audience.className='viewers'
  const tabs=dlg.querySelector('.workTabs')
  if(tabs)tabs.before(audience);else tools.after(audience)
  try{
   let users=await api('community')
   if(!info.isConnected)return
   const mine=me()?.profile?.handle
   users=users.filter(p=>p.handle!==mine)
   if(local&&users.length===0)users=defaults
   const rows=users.map(p=>{
    const seen=pyteRatings(p).find(e=>e.media.id===m.id),review=p.reviews?.find(r=>r.media.id===m.id)
    return {p,watched:!!seen||!!review?.rating,score:seen?.rating||review?.rating}
   }).filter(e=>e.watched)
   if(!rows.length)return
   const scores=rows.map(e=>e.score).filter(Boolean),fmt=n=>(n/2).toLocaleString('pt-BR',{maximumFractionDigits:2})
   audience.innerHTML=`<div class="viewHead"><b>${users[0]?.example?'Perfis de exemplo':'Quem já registrou'}</b>${scores.length?`<small>Média · ★ ${fmt(scores.reduce((a,b)=>a+b,0)/scores.length)}</small>`:''}</div><div class="viewerRow">${me()?`<span>Você <strong>${own?.rating?'★ '+fmt(own.rating):'Sem nota'}</strong></span>`:''}${rows.map(({p,score})=>`<button type="button" data-visit="${esc(p.handle)}"><i>${p.avatar?`<img alt="" src="${esc(p.avatar)}">`:esc(p.name?.[0]||'@')}</i><span>@${esc(p.handle)}<strong>${score?'★ '+fmt(score):'Nota indisponível'}</strong></span></button>`).join('')}</div>`
   for(const b of audience.querySelectorAll('[data-visit]'))b.onclick=()=>dlg.close()
  }catch{}
 }
 function scan(){
  for(const [selector,fn] of [['#modal .info',work],['.publicBio',profile],['.member',personal],['.prefPane:has(#profileEditor) #profileEditor',preferences]]){
   const el=document.querySelector(selector)
   if(!el||mark.has(el)||local&&fn===preferences)continue
   if(fn===preferences&&!document.querySelector('[data-setting="privacy"][aria-current="true"]'))continue
   mark.add(el);fn(el)
  }
 }
 const observer=new MutationObserver(records=>{if(records.some(r=>r.target.id==='main'||r.target.id==='modal'||r.target.id==='results'))scan()})
 for(const el of [document.querySelector('#main'),document.querySelector('#modal')])if(el)observer.observe(el,{childList:true,subtree:true})
 window.addEventListener('storage',ev=>{if(ev.key==='pyte-circle-v1'){const inbox=document.querySelector('.pyteMail');if(inbox)refresh(inbox)}})
 scan()
 return {send,modal}
}
