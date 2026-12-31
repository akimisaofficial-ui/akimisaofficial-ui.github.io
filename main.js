const root=document.documentElement,all=(s,e=document)=>[...e.querySelectorAll(s)];
// язык
function lang(l,save){root.lang=l;all('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));if(save)try{localStorage.lang=l}catch{}}
let saved;try{saved=localStorage.lang}catch{}
const q=new URLSearchParams(location.search).get('lang');
lang(['ru','en'].find(l=>l===q)||saved||(/^(ru|uk|be|kk)/.test(navigator.language)?'ru':'en'));
all('[data-l]').forEach(b=>b.onclick=()=>lang(b.dataset.l,true));
// шапка: луна в логотипе растёт, пока листаете страницу
const logo=document.getElementById('logo');let was=-1;function bar(){const k=Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)),p=Math.round((.3+k*.7)*50)/50;root.classList.toggle('moved',scrollY>30);if(p!==was){was=p;logo.setAttribute('d',phase(16,16,13,p))}}
addEventListener('scroll',bar,{passive:true});addEventListener('load',bar);bar();
// экран приложения крупно
const zoom=document.getElementById('zoom');
all('[data-zoom]').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');zoom.querySelector('img').src=i.src;zoom.querySelector('img').alt=i.alt;zoom.showModal()});
zoom.onclick=()=>zoom.close();
// движение
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,bands=all('.band');
function phase(x,y,r,p){if(p>.998)return`M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}A${r} ${r} 0 0 1 ${x} ${y-r}Z`;const k=1-2*p;return`M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}A${Math.abs(k)*r} ${r} 0 0 ${k>0?0:1} ${x} ${y-r}Z`}
function rise(band){const lit=band.querySelector('.lit'),[x,y,r,to]=lit.dataset.m.split(',').map(Number);if(to>.99)return;const t0=performance.now()+300;
 (function step(t){const k=Math.min(1,Math.max(0,(t-t0)/1500)),e=1-(1-k)**3;lit.setAttribute('d',phase(x,y,r,.02+(to-.02)*e));if(k<1)requestAnimationFrame(step)})(performance.now())}
if(calm||!('IntersectionObserver'in window)){document.querySelector('.stack').classList.add('see','on');bands.forEach(b=>{b.classList.add('see');all('svg',b).forEach(v=>v.pauseAnimations())})}else{root.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('on');rise(e.target)}}),{threshold:.18});bands.forEach(b=>io.observe(b));
 // рисуем только то, что на экране, а во время прокрутки сцены замирают
 const tails=(b,on)=>{const v=b.querySelector('.front');if(v)on?v.unpauseAnimations():v.pauseAnimations()},seen=new Set;
 const vis=new IntersectionObserver(es=>es.forEach(e=>{const b=e.target,on=e.isIntersecting;b.classList.toggle('see',on);on?seen.add(b):seen.delete(b);tails(b,on)}));bands.forEach(b=>vis.observe(b));
 // звёзды стека зажигаются по очереди
 const st=document.querySelector('.stack');all('.map',st).forEach(m=>all('.pop',m).forEach((p,i)=>p.style.transitionDelay=i*35+'ms'));vis.observe(st);
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();st.classList.add('on');setTimeout(()=>all('.pop',st).forEach(p=>p.style.transitionDelay=''),1900)}}),{threshold:.12}).observe(st);
 const town=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const h=e.target;town.unobserve(h);h.classList.add('lit');setTimeout(()=>h.classList.add('done'),1700)}}),{threshold:.2});all('.house').forEach(h=>town.observe(h));
 let stop;addEventListener('scroll',()=>{if(!stop){root.classList.add('moving');seen.forEach(b=>tails(b,false))}clearTimeout(stop);stop=setTimeout(()=>{stop=0;root.classList.remove('moving');seen.forEach(b=>tails(b,true))},140)},{passive:true});
 if(matchMedia('(hover:hover)').matches)all('.dev').forEach(d=>{const i=d;d.onpointermove=e=>{const r=d.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;i.style.animation='none';i.style.transform=`perspective(1100px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`};d.onpointerleave=()=>{i.style.animation='';i.style.transform=''}})}
