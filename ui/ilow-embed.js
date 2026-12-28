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
async function check(){const v=cur();if(!v)return;const host=v.querySelector('.il-host');if(!host)return;await loadHash();if(!hashLoaded&&(check.tries=(check.tries||0)+1)<6)setTimeout(check,1200);if(cur()!==v)return;if(!unlocked()){if(root&&root.parentNode===host)root.remove();if(!host.querySelector('.il-lock'))lockView(host);decorate();return}if(host.querySelector('.il-lock'))host.innerHTML='';
 if(state!==2){await boot(host);if(state!==2)return}if(!unlocked()){if(root&&root.parentNode)root.remove();if(cur()===v&&!host.querySelector('.il-lock'))lockView(host);return}
 if(cur()!==v)return;place(v);go(v.dataset.ilow)}
/* địa chỉ cũ #ilow, #ilow/<mục> → trang mới */
function legacy(){const h=(location.hash||'').slice(1);const m=/^ilow(?:\/(.*))?$/.exec(h);if(!m)return false;const t=(m[1]||'home').split('/')[0];const v=viewFor(t)||viewFor('home');if(v){history.replaceState(null,'','#'+v.id);dispatchEvent(new HashChangeEvent('hashchange'))}return true}
addEventListener('hashchange',()=>{if(legacy())return;setTimeout(check,0)});
document.addEventListener('DOMContentLoaded',()=>{legacy();setTimeout(check,0)});
if(document.readyState!=='loading'){legacy();setTimeout(check,0)}

/* ---------- Mã mở khóa ILOW ----------
   Mã do Tài khoản cấp 1 đặt (Firestore cauhinh/ilow: {hash}); chưa đặt thì dùng mã mặc định.
   Trình duyệt chỉ lưu mã băm SHA-256, không lưu mã gốc. Tài khoản cấp 1 dùng không cần mã.
   Đây là khóa phía trình duyệt (trang tĩnh), đủ để chặn người dùng bình thường, không phải bảo mật tuyệt đối. */
const DEF_HASH='fc42129d5d00707d7042bfb61e7283427af4736cd7b8ae098ff112406a86d012';
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};const LSset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let curHash=LS('tlht-ilow-h')||DEF_HASH,hashLoaded=false;
const norm=c=>String(c||'').trim().toUpperCase().replace(/\s+/g,'');
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const isAdmin=()=>{try{return !!(window.L2Acc&&L2Acc.isAdmin&&L2Acc.isAdmin())}catch(e){return false}};
async function loadHash(){if(hashLoaded)return curHash;const fb=window.L2Acc&&L2Acc.fb&&L2Acc.fb();if(!fb)return curHash;try{const d=await fb.F.getDoc(fb.F.doc(fb.db,'cauhinh','ilow'));const h=d.exists()&&d.data().hash;curHash=(typeof h==='string'&&/^[0-9a-f]{64}$/.test(h))?h:DEF_HASH;LSset('tlht-ilow-h',curHash);hashLoaded=true}catch(e){}return curHash}
const unlocked=()=>isAdmin()||LS('tlht-ilow-ok')===curHash;
function lockView(host){host.innerHTML='';const box=document.createElement('div');box.className='il-lock';
 box.innerHTML='<div class="il-lock-ic">🔒</div><h2>Phần này cần mã mở khóa</h2><p>Các trang học thêm (phát âm IPA, ngữ pháp A1–C2, luyện thi Cambridge, Nhật, Hàn, Trung, Soroban, Piano…) chỉ mở khi có mã. Xin mã từ quản trị viên (Tài khoản cấp 1).</p><form class="il-lock-f"><input class="accin" name="code" autocomplete="off" placeholder="Nhập mã mở khóa" aria-label="Mã mở khóa" maxlength="64"><button class="btn" type="submit">Mở khóa</button></form><p class="il-lock-msg" aria-live="polite"></p>';
 host.append(box);const f=box.querySelector('form'),m=box.querySelector('.il-lock-msg');
 f.addEventListener('submit',async e=>{e.preventDefault();const c=norm(f.code.value);if(!c){m.textContent='Nhập mã trước đã.';return}m.textContent='Đang kiểm tra…';await loadHash();let h='';try{h=await sha(c)}catch(err){m.textContent='Trình duyệt này không kiểm tra được mã (cần mở trang qua https).';return}
  if(h===curHash){LSset('tlht-ilow-ok',h);m.textContent='✅ Đã mở khóa!';try{document.dispatchEvent(new CustomEvent('l2:log',{detail:{k:'khac',d:'Mở khóa tính năng ILOW'}}))}catch(err){}decorate();check()}else{m.textContent='❌ Mã chưa đúng, thử lại.';f.code.select()}})}
/* Tài khoản cấp 1: đổi mã ở trang Tài khoản */
function adminBox(){const host=document.getElementById('tai-khoan');if(!host)return;let box=document.getElementById('acc-ilowkey');if(!isAdmin()){if(box)box.remove();return}
 if(!box){box=document.createElement('section');box.id='acc-ilowkey';box.className='l2cd';const after=document.getElementById('acc-nhatky')||document.getElementById('acc-admin');(after&&after.parentNode?after.parentNode:host).insertBefore(box,after?after.nextSibling:null)}
 box.innerHTML='<h2>🔐 Mã mở khóa tính năng ILOW <span class="accrole admin">chỉ Tài khoản cấp 1</span></h2><p class="note">Người dùng phải nhập mã này để mở các trang học thêm (IPA, ngữ pháp, Cambridge, Nhật, Hàn, Trung, Soroban, Piano…). Đổi mã thì ai đã mở bằng mã cũ phải nhập mã mới. Chỉ lưu mã băm, không lưu mã gốc.</p><form class="cdrow" data-ilk><input class="accin" name="code" autocomplete="off" placeholder="Mã mới (ít nhất 4 ký tự)" maxlength="64" aria-label="Mã mới"><button class="btn sm" type="submit">Lưu mã mới</button></form><p class="note" data-ilk-msg></p>';
 const f=box.querySelector('form'),m=box.querySelector('[data-ilk-msg]');
 f.addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const c=norm(f.code.value);if(c.length<4){m.textContent='Mã cần ít nhất 4 ký tự.';return}const fb=L2Acc.fb();if(!fb){m.textContent='Chưa kết nối được máy chủ.';return}try{const h=await sha(c);await fb.F.setDoc(fb.F.doc(fb.db,'cauhinh','ilow'),{hash:h,by:(L2Acc.user()||{}).uid||'',at:fb.F.serverTimestamp()});curHash=h;hashLoaded=true;LSset('tlht-ilow-h',h);LSset('tlht-ilow-ok',h);f.reset();m.textContent='✅ Đã lưu mã mới. Hãy gửi mã cho người được phép dùng.'}catch(err){m.textContent='Không lưu được: '+(err&&err.code||err&&err.message||err)}})}
const accShow=()=>{if((location.hash||'').slice(1)==='tai-khoan')setTimeout(adminBox,700)};
addEventListener('hashchange',accShow);document.addEventListener('l2:account',()=>{hashLoaded=false;accShow();decorate();setTimeout(check,0)});document.addEventListener('DOMContentLoaded',accShow);

/* ---------- Tiếng Anh: 1 mục, các phần con hiện thành hàng chip ---------- */
const EN=['tieng-anh','il-home','il-roadmap','il-placement','il-phonics','il-ipa','il-chart','il-stress','il-fast','il-listen','il-vocab','il-dict','il-grammar','il-exam','il-social','il-dialog','il-practice','il-progress','il-kids','lv-language'];
function label(id){if(id==='tieng-anh')return 'Tiếng Anh 9';const v=document.getElementById(id);const h=v&&v.querySelector('.vh h1');return (h?h.textContent:id).replace(/^[^\p{L}\p{N}]+/u,'').replace(/ tiếng Anh$/i,'')}
function decorate(){const v=document.querySelector('.view.on');if(!v||!EN.includes(v.id))return;let nav=v.querySelector(':scope > nav.ensub');const ok=unlocked();
 if(!nav){nav=document.createElement('nav');nav.className='ensub';nav.setAttribute('aria-label','Các phần của Tiếng Anh');v.prepend(nav)}
 const key=v.id+'|'+ok;if(nav.dataset.k===key)return;nav.dataset.k=key;
 nav.innerHTML=EN.map(id=>`<a href="#${id}"${id===v.id?' aria-current="page"':''}>${id!=='tieng-anh'&&!id.startsWith('lv-')&&!ok?'🔒 ':''}${label(id).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</a>`).join('');
 const cur=nav.querySelector('[aria-current]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'center'})}
const deco=()=>{decorate();setTimeout(decorate,60);setTimeout(decorate,500)};
addEventListener('hashchange',deco);document.addEventListener('DOMContentLoaded',deco);if(document.readyState!=='loading')deco();
document.addEventListener('DOMContentLoaded',()=>{document.head.insertAdjacentHTML('beforeend','<style>.ensub{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 10px;margin:0 0 14px;scrollbar-width:thin;border-bottom:1px solid var(--line)}.ensub a{flex:none;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);text-decoration:none;font-size:14px;font-weight:600;white-space:nowrap}.ensub a:hover{border-color:var(--acc)}.ensub a[aria-current=page]{background:var(--board);color:var(--chalk);border-color:var(--board)}.il-lock{max-width:560px;margin:10px auto 30px;text-align:center;padding:28px 22px;border:1px solid var(--line);border-radius:20px;background:var(--soft)}.il-lock-ic{font-size:46px;line-height:1}.il-lock h2{margin:10px 0 6px}.il-lock p{opacity:.85;line-height:1.6}.il-lock-f{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}.il-lock-f .accin{min-width:220px;text-align:center;letter-spacing:.08em;text-transform:uppercase}.il-lock-msg{font-weight:700;min-height:1.4em}</style>')});
window.L2ILOW={check,state:()=>state,unlocked};
})();
