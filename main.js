const root=document.documentElement,btns=[...document.querySelectorAll('[data-l]')];
function lang(l,save){root.lang=l;btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));if(save)try{localStorage.lang=l}catch{}}
let saved;try{saved=localStorage.lang}catch{}
const q=new URLSearchParams(location.search).get('lang');
lang(['ru','en'].find(l=>l===q)||saved||(/^(ru|uk|be|kk)/.test(navigator.language)?'ru':'en'));
btns.forEach(b=>b.onclick=()=>lang(b.dataset.l,true));
