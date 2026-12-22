const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>{
  const expanded=menu.getAttribute('aria-expanded')==='true';
  menu.setAttribute('aria-expanded',String(!expanded));
  nav.classList.toggle('open',!expanded);
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menu.setAttribute('aria-expanded','false'); nav.classList.remove('open');
}));
const filters=[...document.querySelectorAll('[data-filter]')];
const appointments=[...document.querySelectorAll('[data-state]')];
filters.forEach(button=>button.addEventListener('click',()=>{
  const value=button.dataset.filter;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  let count=0;
  appointments.forEach(item=>{
    item.hidden=value!=='all'&&item.dataset.state!==value;
    if(!item.hidden) count++;
  });
  document.getElementById('results').textContent=
    count+(count===1?' cita visible.':' citas visibles.')+
    ' Esta interfaz es una recreación del flujo, no una conexión al sistema original.';
}));

const themeButton=document.getElementById('theme');
function updateTheme(){
  const dark=document.documentElement.dataset.theme==='dark';
  themeButton.setAttribute('aria-label',dark?'Cambiar a tema claro':'Cambiar a tema oscuro');
  document.getElementById('theme-label').textContent=dark?'Claro':'Oscuro';
}
themeButton.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('em-theme',next)}catch(e){}
  updateTheme();
});
updateTheme();
document.getElementById('reset-demo').addEventListener('click',()=>filters[0].click());
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){
    menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.focus();
  }
});
const copy=document.getElementById('copy-email');
copy.addEventListener('click',async()=>{
  const status=document.getElementById('copy-status');
  try{
    await navigator.clipboard.writeText('supremix300@gmail.com');
    status.textContent='Correo copiado.';
  }catch(e){status.textContent='supremix300@gmail.com';}
});
if('IntersectionObserver' in window){
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) links.forEach(link=>{
        const selected=link.hash==='#'+entry.target.id;
        link.classList.toggle('active',selected);
        if(selected)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
      });
    });
  },{rootMargin:'-15% 0px -55% 0px'});
  document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
}
