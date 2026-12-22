/* Nhật kí đăng nhập & hoạt động – chỉ Tài khoản cấp 1 (role 'admin') xem được.
   Ghi: mỗi lần đăng nhập (1 lần / phiên trình duyệt / tài khoản), trang đã mở, số câu đã làm, kết quả kiểm tra, sự kiện 'l2:log'.
   Gộp theo đợt (tối đa 1 bản ghi / 30 giây, và khi rời trang) vào Firestore `nhatky` → rules: ai cũng chỉ tạo bản ghi của chính mình, chỉ admin đọc/xóa. */
(function(){
'use strict';
const A=()=>window.L2Acc;const FB=()=>A()&&A().fb&&A().fb();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let buf=[],last=0,timer=null,lastPage='',uidNow=null;const cnt={};
function title(){const h=(location.hash||'#tong-quan').slice(1).split('?')[0];const v=document.getElementById(h);const t=v&&v.querySelector('h1,h2');return (t?t.textContent.trim().slice(0,60)+' ':'')+'#'+h}
function push(k,d){const u=A()&&A().user&&A().user();if(!u)return;buf.push({t:Date.now(),k:String(k).slice(0,20),d:String(d||'').slice(0,160)});if(buf.length>40)buf=buf.slice(-40);schedule()}
function schedule(){if(timer)return;const wait=Math.max(1500,30000-(Date.now()-last));timer=setTimeout(()=>{timer=null;flush()},wait)}
async function flush(beacon){const fb=FB();const u=A()&&A().user&&A().user();
 const sums=Object.entries(cnt).filter(([,v])=>v.n);if(sums.length){buf.push({t:Date.now(),k:'lam',d:sums.map(([s,v])=>s+': '+v.n+' câu ('+v.ok+' đúng)').join(' · ').slice(0,160)});for(const k in cnt)delete cnt[k]}
 if(!fb||!u||!buf.length)return;const ev=buf.splice(0,40);last=Date.now();const {F,db}=fb;
 try{await F.addDoc(F.collection(db,'nhatky'),{uid:u.uid,email:u.email||'',name:(A().name&&A().name())||u.displayName||'',ua:navigator.userAgent.slice(0,120),ev,at:F.serverTimestamp()})}catch(e){if(!beacon)console.warn('nhatky',e&&e.code||e)}}
function onAccount(){const u=A()&&A().user&&A().user();const id=u?u.uid:null;if(id===uidNow)return;if(uidNow&&!id){push('dangxuat','Đăng xuất');}uidNow=id;if(!id)return;
 const k='tlht-nk-login-'+id;let seen=false;try{seen=sessionStorage.getItem(k)==='1';sessionStorage.setItem(k,'1')}catch(e){}
 if(!seen)push('dangnhap','Đăng nhập · '+(window.innerWidth<700?'điện thoại':'máy tính'));lastPage='';page()}
function page(){const p=title();if(p===lastPage)return;lastPage=p;push('xem',p)}
function wrapP(){const P=window.L2P;if(!P||P.__nk||typeof P.record!=='function')return;const r=P.record;P.record=function(id,ok,src){try{const s=String(src||(location.hash||'#').slice(1)||'khác').slice(0,24);(cnt[s]=cnt[s]||{n:0,ok:0}).n++;if(ok)cnt[s].ok++;if(uidNow)schedule()}catch(e){}return r.apply(this,arguments)};P.__nk=1}
addEventListener('hashchange',()=>setTimeout(page,400));
document.addEventListener('l2:account',onAccount);
document.addEventListener('l2:log',e=>{const d=e.detail||{};push(d.k||'khac',d.d||'')});
addEventListener('pagehide',()=>flush(true));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush(true)});
setInterval(wrapP,2000);wrapP();

/* ---------- xem nhật kí (chỉ admin) ---------- */
const K={dangnhap:'🔑 Đăng nhập',dangxuat:'🚪 Đăng xuất',xem:'👀 Mở trang',lam:'✏️ Làm bài',kiemtra:'⏱ Kiểm tra',on5p:'⚡ Ôn nhanh',khac:'•'};
const when=t=>{try{const d=new Date(t);return d.toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})}catch(e){return ''}};
let rows=[],lim=150;
async function load(){const fb=FB();if(!fb)return null;const {F,db}=fb;const s=await F.getDocs(F.query(F.collection(db,'nhatky'),F.orderBy('at','desc'),F.limit(lim)));const L=[];s.forEach(d=>L.push(Object.assign({id:d.id},d.data())));return L}
function render(box){const sel=box.querySelector('[data-nk-user]');const kind=box.querySelector('[data-nk-kind]');const fu=sel?sel.value:'',fk=kind?kind.value:'';const list=box.querySelector('.nk-list');
 const ev=[];for(const r of rows)for(const e of (r.ev||[]))ev.push({t:e.t,k:e.k,d:e.d,uid:r.uid,name:r.name,email:r.email,ua:r.ua});ev.sort((a,b)=>b.t-a.t);
 const users=new Map();for(const e of ev)if(!users.has(e.uid))users.set(e.uid,(e.name||e.email||e.uid));
 if(sel&&sel.options.length!==users.size+1){const v=sel.value;sel.innerHTML='<option value="">Tất cả tài khoản ('+users.size+')</option>'+[...users].map(([u,n])=>`<option value="${esc(u)}">${esc(n)}</option>`).join('');sel.value=v}
 const F2=ev.filter(e=>(!fu||e.uid===fu)&&(!fk||e.k===fk));const logins=ev.filter(e=>e.k==='dangnhap');
 box.querySelector('.nk-sum').innerHTML=`<span class="chip">${users.size} tài khoản</span><span class="chip">${logins.length} lần đăng nhập</span><span class="chip">${ev.length} hoạt động</span>`;
 let day='';list.innerHTML=F2.length?F2.slice(0,600).map(e=>{const d=new Date(e.t).toLocaleDateString('vi-VN');const h=d!==day?`<div class="nk-day">${esc(d)}</div>`:'';day=d;return h+`<div class="nk-row nk-${esc(e.k)}"><time>${esc(new Date(e.t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}))}</time><b>${esc(e.name||e.email)}</b><span class="nk-k">${esc(K[e.k]||e.k)}</span><span class="nk-d">${esc(e.d)}</span></div>`}).join(''):'<p class="note">Chưa có hoạt động nào.</p>'}
async function draw(){const host=document.getElementById('tai-khoan');if(!host)return;let box=document.getElementById('acc-nhatky');
 const ok=A()&&A().isAdmin&&A().isAdmin();if(!ok){if(box)box.remove();return}
 if(!box){box=document.createElement('section');box.id='acc-nhatky';box.className='l2cd';const after=document.getElementById('acc-admin');(after&&after.parentNode?after.parentNode:host).insertBefore(box,after?after.nextSibling:null)}
 box.innerHTML=`<h2>🕘 Nhật kí đăng nhập & hoạt động <span class="accrole admin">chỉ Tài khoản cấp 1</span></h2><p class="note">Ghi lại đăng nhập, trang đã mở, số câu đã làm và kết quả kiểm tra của từng tài khoản (từ khi bật tính năng này).</p><div class="nk-sum"></div><div class="cdrow"><select class="accin" data-nk-user aria-label="Lọc theo tài khoản"><option value="">Tất cả tài khoản</option></select><select class="accin" data-nk-kind aria-label="Lọc theo loại"><option value="">Mọi hoạt động</option>${Object.entries(K).filter(([k])=>k!=='khac').map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select><button type="button" class="btn sm" data-nk="reload">Tải lại</button><button type="button" class="btn sm ghost" data-nk="more">Xem thêm</button></div><div class="nk-list"><p class="note">Đang tải…</p></div>`;
 try{const L=await load();if(!box.isConnected)return;rows=L||[];render(box)}catch(e){box.querySelector('.nk-list').innerHTML=`<div class="olmsg bad">Không tải được nhật kí: ${esc(e&&e.code==='permission-denied'?'chưa cập nhật Firestore Rules (thêm mục nhatky).':(e&&e.message)||e)}</div>`}}
document.addEventListener('change',e=>{if(e.target.closest('[data-nk-user],[data-nk-kind]')){const b=document.getElementById('acc-nhatky');if(b)render(b)}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-nk]');if(!b)return;if(b.dataset.nk==='more')lim=Math.min(lim+150,1000);flush().finally(draw)});
document.addEventListener('DOMContentLoaded',()=>{document.head.insertAdjacentHTML('beforeend','<style>.nk-sum{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.nk-list{max-height:520px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:4px 10px;margin-top:8px}.nk-day{position:sticky;top:0;background:var(--bg);font-weight:700;padding:6px 0;border-bottom:1px solid var(--line)}.nk-row{display:grid;grid-template-columns:52px minmax(90px,180px) 120px 1fr;gap:8px;padding:5px 0;border-bottom:1px dashed var(--line);font-size:14px;align-items:baseline}.nk-row time{opacity:.7;font-variant-numeric:tabular-nums}.nk-d{overflow-wrap:anywhere;opacity:.85}.nk-dangnhap .nk-k{color:#2c9c6a;font-weight:700}.nk-kiemtra .nk-k{color:#b8860b;font-weight:700}@media(max-width:640px){.nk-row{grid-template-columns:46px 1fr}.nk-k,.nk-d{grid-column:2}}</style>')});
const show=()=>{if((location.hash||'').slice(1)==='tai-khoan')setTimeout(draw,600)};
addEventListener('hashchange',show);document.addEventListener('l2:account',show);document.addEventListener('DOMContentLoaded',show);
window.L2NK={push,flush,draw};
})();
