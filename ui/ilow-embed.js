/* ILOW gộp vào Sổ ôn tập: khi mở #ilow (hoặc #ilow/<mục>) lần đầu, tải giao diện + mã ILOW từ thư mục ilow/
   vào <div id="ilow-root"> ngay trong trang (không iframe). CSS dùng bản đã khoanh vùng ilow/ilow-embed.css
   (tạo bằng tools/ilow_embed.py), nên không ảnh hưởng phần còn lại của trang. */
(function(){
'use strict';
const BASE='ilow/';let state=0;const waits=[];
const onIlow=()=>/^#ilow(\/|$)/.test(location.hash||'');
function msg(root,t){root.innerHTML='';const p=document.createElement('p');p.className='note';p.style.padding='24px';p.textContent=t;root.append(p)}
function addCss(href){if(document.querySelector('link[data-ilow="'+href+'"]'))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.ilow=href;document.head.append(l)}
function loadScript(src){return new Promise((ok,bad)=>{const s=document.createElement('script');s.src=src;s.async=false;s.onload=ok;s.onerror=()=>bad(new Error('Không tải được '+src));document.body.append(s)})}
function fix(el){for(const n of el.querySelectorAll('[src],[href]'))for(const a of ['src','href']){const v=n.getAttribute(a);if(v&&!/^(https?:|data:|#|mailto:|javascript:|\/)/i.test(v))n.setAttribute(a,BASE+v)}}
async function boot(){if(state)return new Promise(r=>waits.push(r));state=1;const root=document.getElementById('ilow-root');if(!root){state=0;return}
 msg(root,'Đang tải ILOW…');
 try{
  addCss('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Baloo+2:wght@500;600;700;800&family=Noto+Sans:wght@400;600&display=swap');
  addCss(BASE+'ilow-embed.css?v='+(window.ILOW_EMBED_V||'1'));
  const html=await (await fetch(BASE+'index.html',{cache:'no-cache'})).text();
  const doc=new DOMParser().parseFromString(html,'text/html');
  const srcs=[...doc.querySelectorAll('script[src]')].map(s=>s.getAttribute('src')).filter(s=>!/^https?:/i.test(s));
  doc.querySelectorAll('script').forEach(s=>s.remove());fix(doc.body);
  root.innerHTML='';root.append(...[...doc.body.childNodes].map(n=>document.importNode(n,true)));
  if(!/^#ilow\//.test(location.hash))history.replaceState(null,'','#ilow');
  for(const s of srcs)await loadScript(BASE+s);
  state=2;
 }catch(e){state=0;msg(root,'Không tải được ILOW ('+(e&&e.message||e)+'). Kiểm tra mạng rồi mở lại mục này.');const a=document.createElement('a');a.href='https://haiduc0082998.github.io/Learning/#ilow';a.target='_blank';a.rel='noopener';a.className='btn sm';a.textContent='Mở ILOW trên trang chính ↗';root.append(a)}
 waits.splice(0).forEach(r=>r())}
function check(){if(!onIlow())return;if(!state)boot();else if(state===2&&window.app&&typeof window.app.route==='function'){}}
addEventListener('hashchange',check);document.addEventListener('DOMContentLoaded',check);check();
window.L2ILOW={boot,state:()=>state};
})();
