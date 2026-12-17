(()=>{
  const root=document.documentElement
  function set(mode){
    const dark=mode==='dark'
    root.dataset.theme=dark?'dark':'cream'
    document.querySelector('[name="theme-color"]').content=dark?'#442037':'#deceb1'
    const logo=document.querySelector('.brand img')
    if(logo)logo.src=dark?logo.dataset.night:logo.dataset.day
    const button=document.querySelector('#theme')
    if(button){
      button.title=dark?'Ativar modo creme':'Ativar modo escuro'
      button.setAttribute('aria-label',button.title)
    }
  }
  function setLayout(value,notify=true){
    root.dataset.layout=value==='clean'?'clean':'dense'
    const b=document.querySelector('#layout')
    if(!b)return
    const names={clean:'Só o suco',dense:'Sebo cheio'}
    b.title='Visualização · '+names[root.dataset.layout]
    b.setAttribute('aria-label',b.title)
    document.querySelectorAll('[data-look]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.look===root.dataset.layout))
    window.dispatchEvent(new Event('resize'))
    if(notify)window.dispatchEvent(new CustomEvent('pyte-layout',{detail:root.dataset.layout}))
  }
  let layout='dense'
  try{layout=localStorage.getItem('pyte-layout')||layout}catch{}
  setLayout(layout)
  let mode='cream'
  try{mode=localStorage.getItem('pyte-theme')||mode}catch{}
  set(mode)
  window.addEventListener('pyte-set',e=>{
    mode=e.detail.theme
    layout=e.detail.layout
    set(mode);setLayout(layout,false)
  })
  function saveView(){
    const detail={theme:root.dataset.theme,layout:root.dataset.layout}
    window.dispatchEvent(new CustomEvent('pyte-view',{detail}))
  }
  document.addEventListener('DOMContentLoaded',()=>{
    set(mode)
    setLayout(layout,false)
    const button=document.querySelector('#layout'),menu=document.querySelector('#modes')
    let closing
    button.setAttribute('aria-controls','modes')
    button.setAttribute('aria-expanded','false')
    function show(v){
      if(v===(button.getAttribute('aria-expanded')==='true'))return
      clearTimeout(closing)
      button.setAttribute('aria-expanded',v)
      menu.inert=!v
      menu.classList.toggle('folding',!v)
      if(v){
        menu.hidden=false
        menu.style.setProperty('--origin',(button.offsetLeft+button.offsetWidth/2-menu.offsetLeft)+'px')
      }
      else if(matchMedia('(prefers-reduced-motion: reduce)').matches)menu.hidden=true
      else closing=setTimeout(()=>{menu.hidden=true},185)
    }
    button.onclick=()=>show(button.getAttribute('aria-expanded')!=='true')
    menu.onclick=e=>{
      const b=e.target.closest('[data-look]')
      if(!b)return
      setLayout(b.dataset.look)
      saveView()
      show(false);button.focus()
    }
    document.addEventListener('click',e=>{if(!button.contains(e.target)&&!menu.contains(e.target))show(false)})
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){show(false);button.focus()}})
    document.querySelector('#theme').onclick=()=>{
      mode=root.dataset.theme==='cream'?'dark':'cream'
      set(mode)
      saveView()
    }
  })

})()
