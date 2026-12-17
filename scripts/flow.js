// No real account is created. The test runs on an isolated loopback origin.
const report=body=>fetch('/result',{method:'POST',body})
const find=s=>document.querySelector(s)
const wait=async (s,condition=el=>el)=>{
 for(let n=0;n<65;n++){
   const el=find(s)
   if(condition(el))return el
   await new Promise(r=>setTimeout(r,70))
 }
 throw Error('Não alcançou '+s+' '+(find('.formMessage')?.textContent||find('.error')?.textContent||''))
}
const press=async s=>(await wait(s)).click()
const password=crypto.randomUUID(),email='local@example.test'
try{
 await press('.tile[data-item="movie:dune2"]')
 await wait('.filmSummary p',p=>p?.textContent.length>10)
 await press('header [data-act="signup"]')
 const form=await wait('#registerForm')
 for(const [name,value] of Object.entries({name:'Teste',handle:'teste',email,password,confirm:password}))form.elements[name].value=value
 form.requestSubmit()
 await wait('.member')
 await press('header [data-page="explore"]')
 await press('.quick[data-item="movie:dune2"]')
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
 await wait('.tile[data-item="movie:dune2"]')
 await report('ok')
}catch(err){await report(err.message)}
