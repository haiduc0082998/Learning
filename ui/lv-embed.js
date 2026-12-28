/* LearnVerse (ELW) tách nhỏ vào Sổ ôn tập: mỗi phần LearnVerse là một trang riêng của Learning (#lv-<phần>),
   xếp vào đúng môn (Toán, KHTN, Sử – Địa, Ngữ văn, Tiếng Anh, Tin học, Ôn luyện). Bỏ phần cho trẻ em (Starters · Movers · Flyers).
   Mã LearnVerse chỉ tải 1 lần khi mở trang LearnVerse đầu tiên; khung #lv-root được chuyển vào trang đang mở.
   CSS khoanh vùng: lv/lv-embed.css (tools/lv_embed.py). Tiến độ LearnVerse lưu trên máy (localStorage, theo tài khoản). */
(function(){
'use strict';
const BASE='lv/';let state=0;const waits=[];let root=null;
const cur=()=>document.querySelector('.view.on[data-lv]');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* phần LearnVerse → trang Learning (trang đầu tiên khớp) */
function viewFor(mod){return document.querySelector('.view[data-lv="'+mod+'"]:not([data-lvf])')||document.querySelector('.view[data-lv="'+mod+'"]')}
/* nút bên trong LearnVerse dẫn tới phần khác (vd. “Hỏi trợ lý AI”) → mở đúng trang Learning của phần đó */
window.LV_NAV=function(mod){const c=cur();if(!c||c.dataset.lv===mod)return false;const v=viewFor(mod);if(!v)return false;location.hash='#'+v.id;return true};
function note(host,t,link){host.innerHTML='';const p=document.createElement('p');p.className='note';p.style.padding='18px 4px';p.textContent=t;host.append(p);if(link){const a=document.createElement('a');a.href='https://haiduc0082998.github.io/Learning/'+location.hash;a.target='_blank';a.rel='noopener';a.className='btn';a.textContent='Mở trên trang web Sổ ôn tập ↗';host.append(a)}}
function addCss(href){if(document.querySelector('link[data-lv="'+href+'"]'))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.lv=href;document.head.append(l)}
function runScript(src,text){return new Promise((ok,bad)=>{const s=document.createElement('script');if(src){s.src=src;s.async=false;s.onload=ok;s.onerror=()=>bad(new Error('Không tải được '+src))}else{s.textContent=text}document.body.append(s);if(!src)ok()})}
function place(v){const host=v.querySelector('.lv-host');if(host&&root&&root.parentNode!==host){host.innerHTML='';host.append(root)}return host}
async function boot(host){if(state===2)return;if(state===1)return new Promise(r=>waits.push(r));state=1;note(host,'Đang tải…');
 try{
  addCss('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
  addCss(BASE+'lv-embed.css?v='+(window.LV_EMBED_V||'1'));
  const html=await (await fetch(BASE+'HTML/main.html',{cache:'no-cache'})).text();
  const doc=new DOMParser().parseFromString(html,'text/html');
  /* thứ tự script giữ nguyên như trang gốc (kể cả script viết thẳng trong trang) */
  const list=[...doc.body.querySelectorAll('script')].map(s=>s.getAttribute('src')?{src:BASE+'HTML/'+s.getAttribute('src')}:{text:s.textContent});
  doc.querySelectorAll('script').forEach(s=>s.remove());
  root=document.createElement('div');root.id='lv-root';
  let th='light';try{th=localStorage.getItem('lv_theme')||(document.documentElement.dataset.theme==='dark'?'dark':'light')}catch(e){}
  root.setAttribute('data-theme',th);
  root.append(...[...doc.body.childNodes].map(n=>document.importNode(n,true)));
  host.innerHTML='';host.append(root);
  for(const s of list)await runScript(s.src,s.text);
  /* các phần cần sự kiện DOMContentLoaded của trang gốc */
  try{document.dispatchEvent(new CustomEvent('lvtheme'))}catch(e){}
  state=2;
 }catch(e){state=0;if(root&&root.parentNode)root.remove();root=null;note(host,'Không tải được LearnVerse ('+(e&&e.message||e)+'). Kiểm tra mạng rồi mở lại trang này.',true)}
 waits.splice(0).forEach(r=>r())}
function go(v){const L=window.LV;if(!L)return;const mod=v.dataset.lv,f=v.dataset.lvf;
 if(mod==='courses'&&window.LVCourses){if(L.__last!==v.id){window.LVCourses.home(f||'all')}L.__last=v.id;return}
 if(L.__last!==v.id)L.rawShow(mod,{force:true});L.__last=v.id;
 setTimeout(()=>document.dispatchEvent(new CustomEvent('lvresize',{detail:mod})),60)}
async function check(){const v=cur();if(!v)return;const host=v.querySelector('.lv-host');if(!host)return;
 if(state!==2){await boot(host);if(state!==2)return}
 if(cur()!==v)return;place(v);go(v)}
addEventListener('hashchange',()=>setTimeout(check,0));
document.addEventListener('DOMContentLoaded',()=>setTimeout(check,0));
if(document.readyState!=='loading')setTimeout(check,0);

/* hàng chip: các trang LearnVerse cùng môn (data-lvg) */
function decorate(){const v=document.querySelector('.view.on[data-lvg]');if(!v)return;const g=v.dataset.lvg;let nav=v.querySelector(':scope > nav.ensub');
 if(!nav){nav=document.createElement('nav');nav.className='ensub';nav.setAttribute('aria-label','Các phần LearnVerse');v.prepend(nav)}
 if(nav.dataset.k===v.id)return;nav.dataset.k=v.id;
 const items=[...document.querySelectorAll('.view[data-lvg="'+g+'"]')];
 nav.innerHTML=items.map(x=>{const h=x.querySelector('.vh h1');return `<a href="#${x.id}"${x===v?' aria-current="page"':''}>${esc(h?h.textContent:x.id)}</a>`}).join('');
 const c=nav.querySelector('[aria-current]');if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest',inline:'center'})}
addEventListener('hashchange',()=>setTimeout(decorate,0));document.addEventListener('DOMContentLoaded',()=>setTimeout(decorate,0));if(document.readyState!=='loading')setTimeout(decorate,0);
window.L2LV={check,state:()=>state};
})();
