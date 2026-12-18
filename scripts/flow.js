// No real account is created. The test runs on an isolated loopback origin.
const report=body=>fetch('/result',{method:'POST',body})
const find=s=>document.querySelector(s)
const wait=async (s,condition=el=>el)=>{
 for(let n=0;n<65;n++){
   const el=find(s)
   if(condition(el))return el
   await new Promise(r=>setTimeout(r,70))
 }
 throw Error('Não alcançou '+s+' '+(find('.catalogSearch input')?.value||'')+' '+(find('.note')?.textContent||'')+' '+(find('.formMessage')?.textContent||find('.error')?.textContent||''))
}
const press=async s=>(await wait(s)).click()
const password=crypto.randomUUID(),email='local@example.test'
try{
 const search=async (value,mode,id)=>{
   const input=await wait('.catalogSearch input')
   input.value=value
   const filter=await wait('#mode')
   filter.value=mode
   filter.dispatchEvent(new Event('change',{bubbles:true}))
   input.dispatchEvent(new Event('input',{bubbles:true}))
   await wait('.grid .tile[data-item="'+id+'"]')
 }
 const testWait=async(value,partial)=>{
   const input=await wait('.catalogSearch input')
   input.value=value
   input.dispatchEvent(new Event('input',{bubbles:true}))
   const eyes=await wait('#results '+(partial?'.note':'.loadPanel')+' .pyteWait')
   if(eyes.textContent!=='Dando uma olhada…'||eyes.querySelectorAll('ellipse').length!==4||!eyes.closest('[role="status"]'))throw Error('Estado de espera incompleto')
   const pupils=eyes.querySelector('.pupils')
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   if(getComputedStyle(pupils).animationName!==(reduced?'none':'pyteGlance'))throw Error('Animação de busca')
 }
 await testWait('Dom Casmurro',true)
 await testWait('Oppenheimer',false)
 await wait('.tile[data-item="movie:tmdb872585"]')
 await wait('#results .pyteWait',el=>!el)
 await search('Clarice Lispector','author','book:9786555320350')
 await search('978-85-359-0277-8','code','book:9788535902778')
 await search('Steam:620','code','game:620')
 await search('MAL:1535','code','anime:1535')
 await search('BGG:266192','code','board:266192')
 await search('Cidade de Deus','title','movie:tmdb598')
 await press('.grid .tile[data-item="movie:tmdb598"]')
 await wait('.filmSummary p',p=>p?.textContent.includes('Buscapé'))
 await press('header [data-page="explore"]')
 await press('.chips [data-type="book"]')
 await wait('.grid',el=>el?.children.length===48)
 await press('button.loadMore')
 await wait('.grid',el=>el?.children.length===96)
 await press('.browseIndex')
 await wait('.grid',el=>el?.children.length===24)
 await press('.catalogExtras button:last-child')
 await wait('.note',el=>el?.textContent.includes('Página 2'))
 await press('.browseIndex')
 await wait('.grid',el=>el?.children.length===48)
 await press('.chips [data-type="all"]')
 await press('.tile[data-item="movie:dune2"]')
 await wait('.filmSummary p',p=>p?.textContent.length>10)
 await press('header [data-act="signup"]')
 const form=await wait('#registerForm')
 for(const [name,value] of Object.entries({name:'Teste',handle:'teste',email,password,confirm:password}))form.elements[name].value=value
 form.requestSubmit()
 await wait('.member')
 await press('header [data-page="explore"]')
 await search('Oppenheimer','title','movie:tmdb872585')
 await search('Steam:440','code','game:440')
 await search('PG:1342','code','book:pg1342')
 await search('TMDB:872585','code','movie:tmdb872585')
 await press('.quick[data-item="movie:tmdb872585"]')
 const editor=await wait('#editor')
 editor.elements.status.value='done'
 editor.elements.status.dispatchEvent(new Event('change',{bubbles:true}))
 editor.elements.review.value='Registro de teste'
 editor.requestSubmit()
 await wait('dialog[open]',el=>!el)
 await press('header [data-act="logout"]')
 await press('header [data-act="login"]')
 const login=await wait('#loginForm')
 login.elements.email.value=email;login.elements.password.value=password
 login.requestSubmit()
 await wait('.member')
 await press('header [data-page="shelf"]')
 await wait('.tile[data-item="movie:tmdb872585"]')
 await report('ok')
}catch(err){await report(err.message)}
