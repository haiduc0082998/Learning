/* ILOW tách nhỏ vào Sổ ôn tập: mỗi phần ILOW là một trang riêng của Learning (data-ilow="<mục>"), xếp vào đúng môn
   (Tiếng Anh, Toán, KHTN, Ngữ văn, Nhật, Hàn, Trung, Soroban, Piano). Mã ILOW chỉ tải 1 lần khi mở trang ILOW đầu tiên;
   khung #ilow-root được chuyển vào trang đang mở và chỉ hiện đúng phần đó. CSS khoanh vùng: ilow/ilow-embed.css
   (tools/ilow_embed.py). Địa chỉ cũ #ilow, #ilow/<mục> tự chuyển sang trang mới. */
(function(){
'use strict';
const BASE='ilow/';let state=0;const waits=[];let root=null;
const APP=()=>{try{return window.app||(0,eval)('typeof app!=="undefined"?app:null')}catch(e){return null}};
const cur=()=>document.querySelector('.view.on[data-ilow]');
const viewFor=t=>{const v=document.getElementById('il-'+t);return v&&v.dataset.ilow?v:null};
function note(host,t,link){host.innerHTML='';const p=document.createElement('p');p.className='note';p.style.padding='18px 4px';p.textContent=t;host.append(p);if(link){const a=document.createElement('a');a.href='https://haiduc0082998.github.io/Learning/'+location.hash;a.target='_blank';a.rel='noopener';a.className='btn sm';a.textContent='Mở trên trang chính ↗';host.append(a)}}
function addCss(href){if(document.querySelector('link[data-ilow="'+href+'"]'))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.ilow=href;document.head.append(l)}
function loadScript(src){return new Promise((ok,bad)=>{const s=document.createElement('script');s.src=src;s.async=false;s.onload=ok;s.onerror=()=>bad(new Error('Không tải được '+src));document.body.append(s)})}
function fix(el){for(const n of el.querySelectorAll('[src],[href]'))for(const a of ['src','href']){const v=n.getAttribute(a);if(v&&!/^(https?:|data:|#|mailto:|javascript:|\/)/i.test(v))n.setAttribute(a,BASE+v)}}
function place(v){const host=v.querySelector('.il-host');if(host&&root&&root.parentNode!==host){host.innerHTML='';host.append(root)}return host}
function wrap(){const A=APP();if(!A||A.__l2)return;A.__l2=1;
 const show=A.show.bind(A),openSub=A.openSubjectCourse&&A.openSubjectCourse.bind(A);A.__show=show;A.__openSub=openSub;
 /* nút / thẻ bên trong ILOW dẫn tới phần khác → chuyển sang đúng trang Learning của phần đó */
 A.show=function(s){if(s==='portal'){const v=cur();const m=v&&/^sub-([a-z]+)$/.exec(v.dataset.ilow);if(m&&openSub)return openSub(m[1]);location.hash='#tong-quan';return}
  const v=viewFor(s),c=cur();if(v&&c&&v!==c){location.hash='#'+v.id;return}return show(s)};
 if(openSub)A.openSubjectCourse=function(id,g){const v=viewFor('sub-'+id),c=cur();if(v&&c&&v!==c){location.hash='#'+v.id;return}return openSub(id,g)}}
function go(t){const A=APP();if(!A)return;wrap();if(t==='phrasal'&&A.openPhrasal)return A.openPhrasal();const m=/^sub-([a-z]+)$/.exec(t);
 if(m&&A.__openSub){if(A.__last!==t||!A.subj||A.subj.id!==m[1])A.__openSub(m[1]);A.__last=t;return}
 if(A.__last!==t)A.__show(t||'home');A.__last=t}
async function boot(host){if(state===2)return;if(state===1)return new Promise(r=>waits.push(r));state=1;note(host,'Đang tải…');
 try{
  addCss('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Baloo+2:wght@500;600;700;800&family=Noto+Sans:wght@400;600&display=swap');
  addCss(BASE+'ilow-embed.css?v='+(window.ILOW_EMBED_V||"3"));
  const html=await (await fetch(BASE+'index.html',{cache:'no-cache'})).text();
  const doc=new DOMParser().parseFromString(html,'text/html');
  const srcs=[...doc.querySelectorAll('script[src]')].map(s=>s.getAttribute('src')).filter(s=>!/^https?:/i.test(s));
  doc.querySelectorAll('script').forEach(s=>s.remove());fix(doc.body);
  root=document.createElement('div');root.id='ilow-root';root.className='il-split';root.append(...[...doc.body.childNodes].map(n=>document.importNode(n,true)));
  host.innerHTML='';host.append(root);
  for(const s of srcs)await loadScript(BASE+s);
  state=2;
 }catch(e){state=0;if(root&&root.parentNode)root.remove();root=null;note(host,'Không tải được ('+(e&&e.message||e)+'). Kiểm tra mạng rồi mở lại trang này.',true)}
 waits.splice(0).forEach(r=>r())}
async function check(){const v=cur();if(!v)return;const host=v.querySelector('.il-host');if(!host)return;
 if(state!==2){await boot(host);if(state!==2)return}
 if(cur()!==v)return;place(v);go(v.dataset.ilow)}
/* địa chỉ cũ #ilow, #ilow/<mục> → trang mới */
function legacy(){const h=(location.hash||'').slice(1);const m=/^ilow(?:\/(.*))?$/.exec(h);if(!m)return false;const t=(m[1]||'home').split('/')[0];const v=viewFor(t)||viewFor('home');if(v){history.replaceState(null,'','#'+v.id);dispatchEvent(new HashChangeEvent('hashchange'))}return true}
addEventListener('hashchange',()=>{if(legacy())return;setTimeout(check,0)});
document.addEventListener('DOMContentLoaded',()=>{legacy();setTimeout(check,0)});
if(document.readyState!=='loading'){legacy();setTimeout(check,0)}
window.L2ILOW={check,state:()=>state};
})();
