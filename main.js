const root=document.documentElement,all=(s,e=document)=>[...e.querySelectorAll(s)];
// язык
function lang(l,save){root.lang=l;all('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));if(save)try{localStorage.lang=l}catch{}}
let saved;try{saved=localStorage.lang}catch{}
const q=new URLSearchParams(location.search).get('lang');
lang(['ru','en'].find(l=>l===q)||saved||(/^(ru|uk|be|kk)/.test(navigator.language)?'ru':'en'));
all('[data-l]').forEach(b=>b.onclick=()=>lang(b.dataset.l,true));
// экран приложения крупно
const zoom=document.getElementById('zoom');
all('[data-zoom]').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');zoom.querySelector('img').src=i.src;zoom.querySelector('img').alt=i.alt;zoom.showModal()});
zoom.onclick=()=>zoom.close();
// движение
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,bands=all('.band');
function phase(x,y,r,p){if(p>.998)return`M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}A${r} ${r} 0 0 1 ${x} ${y-r}Z`;const k=1-2*p;return`M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}A${Math.abs(k)*r} ${r} 0 0 ${k>0?0:1} ${x} ${y-r}Z`}
function rise(band){const lit=band.querySelector('.lit'),[x,y,r,to]=lit.dataset.m.split(',').map(Number),t0=performance.now()+150;
 (function step(t){const k=Math.min(1,Math.max(0,(t-t0)/1700)),e=1-(1-k)**4;band.style.setProperty('--rise',(1-e)*620);lit.setAttribute('d',phase(x,y,r,.02+(to-.02)*e));if(k<1)requestAnimationFrame(step)})(performance.now())}
if(!calm&&'IntersectionObserver'in window){root.classList.add('js');bands.forEach(b=>b.style.setProperty('--rise',620));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('on');rise(e.target)}}),{threshold:.18});bands.forEach(b=>io.observe(b));
 // силуэт и экран чуть смещаются при прокрутке; экран следит за мышью
 let busy=false;const move=()=>{busy=false;for(const b of bands){const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const k=(r.top+r.height/2-innerHeight/2)/innerHeight;b.querySelector('.scene').style.translate=`0 ${(k*46).toFixed(1)}px`}};
 addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(move)}},{passive:true});
 if(matchMedia('(hover:hover)').matches)all('.dev').forEach(d=>{const i=d;d.onpointermove=e=>{const r=d.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;i.style.animation='none';i.style.transform=`perspective(1100px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`};d.onpointerleave=()=>{i.style.animation='';i.style.transform=''}})}
