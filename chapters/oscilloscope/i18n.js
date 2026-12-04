/* Language switch: English text lives in the HTML; tr, fa, ar come from I18N[lang].s */
{
const orig={};
for(const el of document.querySelectorAll('[data-i18n]'))orig[el.dataset.i18n]=el.innerHTML;
const RTL={fa:1,ar:1};
const NU=/(^|[^\w>])([-−]?\d[\d.,]*\s?(?:[kMGmµnp]?(?:V|Hz|s|Ω|F|Sa\/s|dB)(?:\/div)?(?: rms| CAT II)?|°|%))/g;
window.bidi=t=>document.documentElement.dir==='rtl'?String(t).replace(NU,(m,a,b)=>a+'<bdi>'+b+'</bdi>'):t;
function setLang(l){
 if(!I18N[l]&&l!=='en')l='en';
 const h=document.documentElement;h.lang=l;h.dir=RTL[l]?'rtl':'ltr';
 const S=(I18N[l]&&I18N[l].s)||{};
 for(const el of document.querySelectorAll('[data-i18n]')){const k=el.dataset.i18n;const v=(l!=='en'&&(S[k]||S[k.replace(/(_btn|[a-z])[234]$/,(m,a)=>a)]))||orig[k];el.innerHTML=RTL[l]&&el.tagName!=='OPTION'&&!el.closest('.f')?bidi(v):v}
 for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',String(b.dataset.lang===l));
 try{localStorage.setItem('osc-lang',l)}catch(e){}
 document.dispatchEvent(new Event('langchange'))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b)setLang(b.dataset.lang)});
let saved='en';try{saved=localStorage.getItem('osc-lang')||'en'}catch(e){}
if(saved!=='en')setLang(saved);
window.setLang=setLang;
}
