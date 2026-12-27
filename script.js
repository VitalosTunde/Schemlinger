const menu=document.querySelector('nav'), toggle=document.querySelector('header button')
function openMenu(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
toggle.onclick=()=>openMenu(!menu.classList.contains('open'))
menu.onclick=()=>openMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)})
const modal=document.querySelector('dialog')
if(modal){
 function show(title,selector){
  modal.querySelector('h2').textContent=title
  modal.querySelector('.content').replaceChildren(document.querySelector(selector).cloneNode(true))
  modal.showModal()
 }
 document.querySelector('#shows').onclick=()=>show('Fellépések','.events')
 document.querySelector('#gallery').onclick=()=>show('Galéria','.hero img')
 modal.onclick=e=>{if(e.target===modal)modal.close()}
}
