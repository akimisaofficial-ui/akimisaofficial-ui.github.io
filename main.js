const root=document.documentElement,all=s=>[...document.querySelectorAll(s)];
function lang(l,save){root.lang=l;all('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));if(save)try{localStorage.lang=l}catch{}}
let saved;try{saved=localStorage.lang}catch{}
const q=new URLSearchParams(location.search).get('lang');
lang(['ru','en'].find(l=>l===q)||saved||(/^(ru|uk|be|kk)/.test(navigator.language)?'ru':'en'));
all('[data-l]').forEach(b=>b.onclick=()=>lang(b.dataset.l,true));
all('[data-f]').forEach(b=>b.onclick=()=>{const f=b.dataset.f;all('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-s]').forEach(x=>x.hidden=!!f&&x.dataset.s!==f)});
