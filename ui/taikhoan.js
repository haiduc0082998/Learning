/* Tài khoản (Firebase Auth + Firestore) – 3 vai trò:
   • Khách (chưa đăng nhập): xem tài liệu, KHÔNG xem chi tiết (lời giải, đáp án, hướng dẫn chấm, tóm tắt lời giải), không làm trắc nghiệm/thi thử, không nhận xét.
   • Tài khoản thường: dùng đầy đủ, nhận xét, gửi yêu cầu thêm/sửa nội dung cho admin duyệt, tiến độ tự đồng bộ giữa các máy.
   • Admin: mọi thứ + duyệt/từ chối yêu cầu, xóa nhận xét, đổi vai trò người dùng.
   Vai trò đọc từ users/{uid}.role ('user' | 'admin'); người dùng KHÔNG tự đổi được (firestore.rules). Admin đầu tiên đặt tay trong Firebase Console.
   Giới hạn khách chỉ ở giao diện: mã nguồn trang là công khai trên GitHub.
   Nếu không tải được Firebase (trang trong claude.ai, tệp offline, mất mạng) thì KHÔNG khóa gì – trang chạy như trước.
   SDK: www.gstatic.com/firebasejs/<sdk>/… (ES module, tải khi trang mở). Cấu hình: fb-config.js. */
(function(){'use strict';
const CFG=window.L2_FB||{},ON=!!(CFG.projectId&&CFG.apiKey);const V=CFG.sdk||'13.5.0',BASE=`https://www.gstatic.com/firebasejs/${V}/`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let F=null,app=null,auth=null,db=null,user=null,prof=null,ready=false,failed=false,err='',state='',syncing=false,lastSync=0;
const role=()=>!ready||failed?'local':user?(prof&&prof.role==='admin'?'admin':'user'):'guest';
const name=()=>user?(prof&&prof.name)||user.displayName||String(user.email||'').split('@')[0]:'';
const emit=()=>document.dispatchEvent(new CustomEvent('l2:account',{detail:{role:role()}}));
window.L2Acc={role,name,user:()=>user,fb:()=>F&&db?{F,db,auth}:null,sync:()=>sync(true),isAdmin:()=>role()==='admin',canFull:()=>role()!=='guest'};
async function load(){if(F)return F;const [a,b,c]=await Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]);F=Object.assign({},a,b,c);return F}
/* ---------- hồ sơ & vai trò ---------- */
async function loadProfile(){if(!user){prof=null;return}const r=F.doc(db,'users',user.uid);let s=await F.getDoc(r);
 if(!s.exists()){const d={name:(user.displayName||String(user.email||'').split('@')[0]).slice(0,40),email:user.email||'',role:'user',createdAt:F.serverTimestamp()};await F.setDoc(r,d);s=await F.getDoc(r)}
 prof=s.data()||{role:'user'}}
/* ---------- đồng bộ tiến độ: progress/{uid}/k/{khóa} = {v: chuỗi JSON, at} ---------- */
const MAXV=900000;
async function sync(force){if(!user||syncing||!window.L2Sync)return;if(!force&&Date.now()-lastSync<4000)return;syncing=true;state='Đang đồng bộ…';paintState();
 try{const col=F.collection(db,'progress',user.uid,'k');const snap=await F.getDocs(col);const remote={};snap.forEach(d=>{const x=d.data();if(typeof x.v==='string')remote[d.id]=x.v});
  let pulled=0;if(Object.keys(remote).length){const ok=window.L2Sync.validate({app:'so-on-tap',v:1,data:remote});pulled=window.L2Sync.merge(ok.data,'mine',true)}
  const mine=window.L2Sync.collect();let b=F.writeBatch(db),n=0,skipped=0;const flush=async()=>{if(n){await b.commit();b=F.writeBatch(db);n=0}};
  for(const [k,v] of Object.entries(mine)){if(remote[k]===v)continue;if(v.length>MAXV){skipped++;continue}b.set(F.doc(db,'progress',user.uid,'k',k),{v,at:F.serverTimestamp()});if(++n>=400)await flush()}await flush();
  lastSync=Date.now();err='';state=`Đã đồng bộ lúc ${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}`+(pulled?` · nhận ${pulled} mục từ máy khác`:'')+(skipped?` · ${skipped} mục quá lớn không đồng bộ`:'');
  if(pulled&&window.L2Toast)window.L2Toast(`☁️ Đã nhận tiến độ từ máy khác (${pulled} mục) – tải lại trang để thấy đủ`,'ok')}
 catch(e){err=viMsg(e);state=''}finally{syncing=false;draw()}}
let tmr=0;const soon=()=>{if(!user)return;clearTimeout(tmr);tmr=setTimeout(()=>sync(false),5000)};
/* ---------- thông báo lỗi tiếng Việt ---------- */
function viMsg(e){const c=(e&&e.code)||'',m=(e&&e.message)||String(e||'');
 return/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)?'Sai email hoặc mật khẩu.':/email-already-in-use/.test(c)?'Email này đã có tài khoản – hãy đăng nhập.':/weak-password/.test(c)?'Mật khẩu cần ít nhất 6 kí tự.':/invalid-email/.test(c)?'Email không hợp lệ.':/too-many-requests/.test(c)?'Thử quá nhiều lần – đợi một lúc rồi thử lại.':/popup-closed|cancelled-popup/.test(c)?'Đã đóng cửa sổ đăng nhập Google.':/popup-blocked/.test(c)?'Trình duyệt chặn cửa sổ đăng nhập – cho phép cửa sổ bật lên rồi thử lại.':/unauthorized-domain/.test(c)?'Tên miền này chưa được cho phép trong Firebase (Authentication › Settings › Authorized domains).':/operation-not-allowed/.test(c)?'Cách đăng nhập này chưa được bật trong Firebase (Authentication › Sign-in method).':/permission-denied/.test(c)?'Không có quyền – kiểm tra Firestore Rules (dán nội dung firestore.rules).':/network|unavailable|Failed to fetch|import/i.test(c+m)?'Không kết nối được Firebase (mạng, hoặc trang đang mở trong claude.ai/tệp offline – hãy dùng trang GitHub).':m}
/* ---------- KHÓA cho khách ---------- */
const LOCKRE=/(Lời giải|Đáp án|Hướng dẫn chấm|gợi ý|Giải thích|cách trình bày|Bài giải)/i;
function markLocks(root){if(role()!=='guest')return;(root||document).querySelectorAll('details').forEach(d=>{const s=d.querySelector(':scope>summary');if(s&&LOCKRE.test(s.textContent)&&!d.closest('#tai-khoan,#aipanel')){d.classList.add('l2lock');d.open=false}})}
let mo=null,mt=0;function gate(){const g=role()==='guest';document.body.classList.toggle('l2guest',g);
 if(g){markLocks();if(!mo){mo=new MutationObserver(()=>{clearTimeout(mt);mt=setTimeout(()=>markLocks(document.querySelector('.view.on')),150)});mo.observe(document.body,{childList:true,subtree:true})}}
 else{if(mo){mo.disconnect();mo=null}document.querySelectorAll('details.l2lock').forEach(d=>d.classList.remove('l2lock'))}}
const needLogin=msg=>{if(window.L2Toast)window.L2Toast(msg||'🔒 Đăng nhập để xem chi tiết','bad');const v=document.getElementById('tai-khoan');if(v)v.dataset.hint='1'};
/* ---------- giao diện trang Tài khoản ---------- */
const VV=()=>document.getElementById('tai-khoan');
function paintState(){const st=document.getElementById('acst');if(st)st.textContent=state}
function draw(){const v=VV();if(!v)return;
 if(!ON||failed){v.innerHTML=`<div class="vh"><h1>Tài khoản</h1><p>${failed?'Không tải được hệ thống tài khoản ở đây (trang trong claude.ai, tệp offline hoặc mất mạng). Mở trang trên GitHub để đăng nhập: <a href="https://haiduc0082998.github.io/Learning/#tai-khoan" target="_blank" rel="noopener">haiduc0082998.github.io/Learning</a>.':'Tính năng tài khoản đang tắt.'} Trong lúc đó bạn vẫn học đầy đủ và chuyển tiến độ bằng <a href="#dong-bo">Đồng bộ</a>.</p></div>`;return}
 if(!ready){v.innerHTML='<div class="vh"><h1>Tài khoản</h1><p>Đang tải…</p></div>';return}
 if(user){const r=role();v.innerHTML=`<div class="vh"><h1>Tài khoản</h1><p>Tiến độ (bài làm, đáp án, lịch sử, câu cần ôn, thi thử…) tự đồng bộ giữa mọi máy bạn đăng nhập.</p></div>
  <div class="accbox"><div class="accav" aria-hidden="true">${esc(name().slice(0,1).toUpperCase())}</div><div><b>${esc(name())}</b> <span class="accrole ${r}">${r==='admin'?'Admin':'Thành viên'}</span><br><small>${esc(user.email||'')}</small></div></div>
  <p id="acst" class="note" aria-live="polite">${esc(state)}</p>${err?`<div class="olmsg bad">${esc(err)}</div>`:''}
  <p><button type="button" class="btn" data-acc="sync"${syncing?' disabled':''}>☁️ Đồng bộ ngay</button> <button type="button" class="btn ghost" data-acc="out">Đăng xuất</button></p>
  <details class="qz"><summary>Đổi tên hiển thị</summary><div class="dc"><input class="accin" id="acname" maxlength="40" value="${esc(name())}"> <button type="button" class="btn sm" data-acc="rename">Lưu</button></div></details>
  <section id="acc-req"></section>${r==='admin'?'<section id="acc-admin"></section>':''}
  <p class="note">Đăng xuất không xóa dữ liệu trên máy này. Tài liệu trong Thư viện (ảnh, PDF) không đồng bộ qua tài khoản – dùng Thư viện › Sao lưu.</p>`;
  document.dispatchEvent(new CustomEvent('l2:acc-drawn'));return}
 const mode=v.dataset.mode||'in';
 v.innerHTML=`<div class="vh"><h1>Tài khoản</h1><p>${v.dataset.hint?'<b>🔒 Phần bạn vừa mở cần đăng nhập.</b> ':''}Khách xem được tài liệu; <b>đăng nhập</b> để xem lời giải – đáp án, làm bài, thi thử, nhận xét, gửi yêu cầu thêm nội dung và đồng bộ tiến độ giữa các máy.</p></div>
 <form class="accform" id="accform" autocomplete="on"><div class="seg"><button type="button" data-mode="in" aria-pressed="${mode==='in'}">Đăng nhập</button><button type="button" data-mode="up" aria-pressed="${mode==='up'}">Tạo tài khoản</button></div>
  <button type="button" class="btn ghost" data-acc="google">Đăng nhập bằng Google</button><div class="accor">hoặc dùng email</div>
  ${mode==='up'?'<label>Tên hiển thị<input class="accin" name="ten" maxlength="40" autocomplete="nickname" placeholder="VD: Đức"></label>':''}
  <label>Email<input class="accin" name="email" type="email" required autocomplete="email" inputmode="email"></label>
  <label>Mật khẩu<input class="accin" name="pw" type="password" required minlength="6" autocomplete="${mode==='up'?'new-password':'current-password'}" placeholder="ít nhất 6 kí tự"></label>
  <button class="btn" type="submit">${mode==='up'?'Tạo tài khoản':'Đăng nhập'}</button> ${mode==='in'?'<button type="button" class="btn ghost sm" data-acc="forgot">Quên mật khẩu?</button>':''}
  <div id="accmsg" aria-live="polite">${err?`<div class="olmsg bad">${esc(err)}</div>`:''}</div></form>`}
/* ---------- khởi động ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style>
 #tai-khoan .accform{display:grid;gap:10px;max-width:380px}#tai-khoan .accform label{display:grid;gap:4px;font-size:14px}.accor{text-align:center;font-size:13px;opacity:.65}
 .accin{font:inherit;font-size:16px;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);max-width:100%}
 #tai-khoan .accbox{display:flex;gap:12px;align-items:center;margin:6px 0}#tai-khoan .accav{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font:700 21px/1 inherit;background:var(--acc,#3b6fd8);color:#fff}
 .accrole{font-size:12px;padding:2px 8px;border-radius:999px;background:var(--tint);margin-left:4px}.accrole.admin{background:#e9b949;color:#222}
 #tai-khoan .olmsg,.l2cd .olmsg{padding:8px 12px;border-radius:10px;margin:6px 0}.olmsg.bad{background:#d045451a}.olmsg.ok{background:#2c9c6a1f}
 .accchip{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--acc,#3b6fd8);color:#fff;font-weight:700;font-size:14px;text-decoration:none;margin-left:8px;flex:none}.accchip.off{background:transparent;border:1.5px solid currentColor;color:inherit;opacity:.85;font-size:15px}.accchip.admin{box-shadow:0 0 0 2px #e9b949}.l2r1{position:relative}@media(max-width:760px){.l2r1 .accchip{position:absolute;right:0;top:0;margin:0}.l2r1 .brand{padding-right:40px;max-width:100%;overflow:hidden;text-overflow:ellipsis}}
 body.l2guest details.l2lock>:not(summary){display:none!important}body.l2guest details.l2lock>summary::after{content:"  🔒 Đăng nhập để xem";font-weight:600;color:var(--acc,#3b6fd8)}
 body.l2guest .l2sum{display:none!important}
 </style>`);
 const brand=document.querySelector('.brand');const chip=document.createElement('a');chip.className='accchip off';chip.href='#tai-khoan';chip.title='Đăng nhập';chip.setAttribute('aria-label','Tài khoản');chip.textContent='👤';
 const r1=brand&&brand.parentNode;if(r1){r1.appendChild(chip);r1.classList.add('l2r1')}
 const upChip=()=>{const r=role();if(user){chip.className='accchip'+(r==='admin'?' admin':'');chip.textContent=name().slice(0,1).toUpperCase();chip.title='Tài khoản: '+name()+(r==='admin'?' (admin)':'')}else{chip.className='accchip off';chip.textContent='👤';chip.title='Đăng nhập'}};
 draw();
 // khách: chặn mở lời giải / làm trắc nghiệm / thi thử / ôn câu sai
 document.addEventListener('click',e=>{if(role()!=='guest')return;const t=e.target;
  const sm=t.closest('details.l2lock>summary');if(sm){e.preventDefault();needLogin();return}
  if(t.closest('.nhopt,.olopt,.bnopt,[data-thi],[data-onstart],[data-nhself]')){e.preventDefault();e.stopPropagation();needLogin('🔒 Đăng nhập để làm bài và xem đáp án');return}},true);
 if(!ON){ready=true;failed=true;draw();return}
 load().then(F=>{app=F.initializeApp({apiKey:CFG.apiKey,authDomain:CFG.authDomain,projectId:CFG.projectId,storageBucket:CFG.storageBucket,messagingSenderId:CFG.messagingSenderId,appId:CFG.appId});
  auth=F.getAuth(app);db=F.getFirestore(app);
  F.onAuthStateChanged(auth,async u=>{const was=user&&user.uid;user=u||null;try{await loadProfile()}catch(e){err=viMsg(e)}ready=true;gate();upChip();draw();emit();if(user&&user.uid!==was)sync(true)})})
 .catch(e=>{failed=true;ready=true;err=viMsg(e);gate();draw();emit()});
 addEventListener('hashchange',()=>{if(role()==='guest')setTimeout(()=>markLocks(document.querySelector('.view.on')),200)});
 const v=VV();
 v.addEventListener('click',async e=>{const m=e.target.closest('button[data-mode]');if(m){v.dataset.mode=m.dataset.mode;err='';draw();return}
  const b=e.target.closest('[data-acc]');if(!b||!F||!auth)return;const a=b.dataset.acc;
  try{if(a==='sync')return sync(true);
   if(a==='google'){await F.signInWithPopup(auth,new F.GoogleAuthProvider());return}
   if(a==='out'){await F.signOut(auth);state='';if(window.L2Toast)window.L2Toast('Đã đăng xuất – dữ liệu vẫn còn trên máy này');return}
   if(a==='rename'){const t=document.getElementById('acname').value.trim().slice(0,40);if(!t)return;await F.updateDoc(F.doc(db,'users',user.uid),{name:t});prof=Object.assign({},prof,{name:t});draw();upChip();return}
   if(a==='forgot'){const em=v.querySelector('[name=email]').value.trim();if(!em){err='Nhập email trước rồi bấm “Quên mật khẩu?”.';return draw()}await F.sendPasswordResetEmail(auth,em);document.getElementById('accmsg').innerHTML='<div class="olmsg ok">Đã gửi email đặt lại mật khẩu – kiểm tra hộp thư (cả mục Spam).</div>'}}
  catch(x){err=viMsg(x);draw()}});
 v.addEventListener('submit',async e=>{e.preventDefault();if(!F||!auth)return;const f=e.target;const em=f.email.value.trim(),pw=f.pw.value,mode=v.dataset.mode||'in';const btn=f.querySelector('[type=submit]');btn.disabled=true;
  try{if(mode==='up'){const c=await F.createUserWithEmailAndPassword(auth,em,pw);const t=(f.ten&&f.ten.value.trim().slice(0,40))||'';if(t){await F.updateProfile(c.user,{displayName:t});try{await F.updateDoc(F.doc(db,'users',c.user.uid),{name:t})}catch(_){};if(prof)prof.name=t;draw();upChip()}}
   else await F.signInWithEmailAndPassword(auth,em,pw);
   err='';delete v.dataset.hint;v.dataset.mode='in';if(window.L2Toast)window.L2Toast('Chào '+(name()||'bạn')+'! Đang đồng bộ tiến độ…','ok')}
  catch(x){err=viMsg(x);draw()}});
 document.addEventListener('l2:progress',soon);document.addEventListener('input',e=>{if(e.target.closest('.nvta,.olta,.nv30link'))soon()});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&user&&Date.now()-lastSync>60000)sync(false)});
});
})();
