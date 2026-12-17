/* Tài khoản (Firebase Auth + Firestore) – các vai trò:
   • Khách (chưa đăng nhập): xem tài liệu, KHÔNG xem chi tiết (lời giải, đáp án, hướng dẫn chấm, tóm tắt lời giải), không làm trắc nghiệm/thi thử, không nhận xét.
   • Tài khoản thường: dùng đầy đủ, nhận xét, gửi yêu cầu thêm/sửa nội dung cho admin duyệt, tiến độ tự đồng bộ giữa các máy.
   • Admin chính: toàn quyền quản trị. Admin chỉ xem: đọc quản trị. Admin phân nhánh: quản trị nội dung và quyền học, không đổi vai trò quản trị hoặc bảo mật.
   Vai trò đọc từ users/{uid}.role ('user' | 'admin' | 'adminxem' | 'adminnhanh'); người dùng KHÔNG tự đổi được (firestore.rules). Admin đầu tiên đặt tay trong Firebase Console.
   Giới hạn khách chỉ ở giao diện: mã nguồn trang là công khai trên GitHub.
   Nếu không tải được Firebase (trang trong claude.ai, tệp offline, mất mạng) thì KHÔNG khóa gì – trang chạy như trước.
   SDK: www.gstatic.com/firebasejs/<sdk>/… (ES module, tải khi trang mở). Cấu hình: fb-config.js. */
(function(){'use strict';
const CFG=window.L2_FB||{},ON=!!(CFG.projectId&&CFG.apiKey);const V=CFG.sdk||'13.5.0',BASE=`https://www.gstatic.com/firebasejs/${V}/`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let F=null,app=null,auth=null,db=null,user=null,prof=null,ready=false,failed=false,err='',state='',syncing=false,lastSync=0;
let sessions=[],activeAppName='[DEFAULT]',pendingPreviousAppName='[DEFAULT]';
const SESSION_KEY='l2-auth-sessions-v1',ACTIVE_KEY='l2-active-auth-session',ACTIVE_PROGRESS_KEY='l2-active-progress-uid';
const readSessions=()=>{try{const x=JSON.parse(localStorage.getItem(SESSION_KEY)||'[]');return Array.isArray(x)?x:[]}catch(_){return[]}};
const saveSessions=()=>{try{localStorage.setItem(SESSION_KEY,JSON.stringify(sessions.filter(s=>s.user).map(s=>({appName:s.appName,uid:s.user.uid,email:s.user.email||'',name:s.user.displayName||''}))))}catch(_){}};
const accountConfig=()=>({apiKey:CFG.apiKey,authDomain:CFG.authDomain,projectId:CFG.projectId,storageBucket:CFG.storageBucket,messagingSenderId:CFG.messagingSenderId,appId:CFG.appId});
const progressKey=uid=>'l2-account-progress-v1:'+uid;
function stashProgress(uid){if(!uid||!window.L2Sync)return;try{localStorage.setItem(progressKey(uid),JSON.stringify({data:window.L2Sync.collect(),thiCur:localStorage.getItem('tlht-thi-cur')}));localStorage.setItem(ACTIVE_PROGRESS_KEY,uid)}catch(_){}}
function clearProgressCache(){if(!window.L2Sync)return;try{Object.keys(window.L2Sync.collect()||{}).forEach(k=>localStorage.removeItem(k));localStorage.removeItem('tlht-thi-cur');localStorage.removeItem(ACTIVE_PROGRESS_KEY)}catch(_){}}
function restoreProgress(uid,hadPrevious){if(!window.L2Sync)return;try{if(localStorage.getItem(ACTIVE_PROGRESS_KEY)===uid)return}catch(_){}let saved=null;try{saved=JSON.parse(localStorage.getItem(progressKey(uid))||'null')}catch(_){}const data=saved&&saved.data&&typeof saved.data==='object'?saved.data:saved;if(!data){if(hadPrevious)clearProgressCache();try{localStorage.setItem(ACTIVE_PROGRESS_KEY,uid)}catch(_){}return}clearProgressCache();try{const v=window.L2Sync.validate({app:'so-on-tap',v:1,data});window.L2Sync.merge(v.data,'mine',true);if(saved&&typeof saved.thiCur==='string')localStorage.setItem('tlht-thi-cur',saved.thiCur);localStorage.setItem(ACTIVE_PROGRESS_KEY,uid)}catch(_){}}
function makeSession(appName,appRef){const a=appRef||F.initializeApp(accountConfig(),appName),au=F.getAuth(a),d=F.getFirestore(a),s={appName,app:a,auth:au,db:d,user:null,wasSignedIn:false};sessions.push(s);F.onAuthStateChanged(au,u=>handleSessionState(s,u));return s;}
async function handleSessionState(s,u){const previous=s.user&&s.user.uid;s.user=u||null;if(u){s.wasSignedIn=true;saveSessions();if(s.appName===activeAppName)try{localStorage.setItem(ACTIVE_KEY,s.appName)}catch(_){}}else{if(s.appName!=='[DEFAULT]'&&s.appName!==activeAppName)sessions=sessions.filter(x=>x!==s);saveSessions();if(previous&&s.appName===activeAppName&&user&&user.uid===previous){stashProgress(previous);clearProgressCache();user=null;prof=null}}
 if(s.appName!==activeAppName)return;
 if(!u&&s.wasSignedIn){const other=sessions.find(x=>x!==s&&x.user);if(other){await switchSession(other);return}}
 app=s.app;auth=s.auth;db=s.db;user=u||null;prof=null;
 try{await loadProfile();await loadMine()}catch(e){err=viMsg(e)}
 ready=true;gate();updateAccountChip();draw();emit();
 if(user&&user.uid!==previous){
  let activeProgressUid=null,savedProgress=null;
  try{activeProgressUid=localStorage.getItem(ACTIVE_PROGRESS_KEY);savedProgress=localStorage.getItem(progressKey(user.uid))}catch(_){}
  if(activeProgressUid&&activeProgressUid!==user.uid&&!savedProgress){
   // Local cache belongs to another account; never attach it to this UID.
   clearProgressCache();
   try{localStorage.setItem(ACTIVE_PROGRESS_KEY,user.uid)}catch(_){}
  }else if(savedProgress)restoreProgress(user.uid,false);
  else stashProgress(user.uid); // migrate legacy progress only when no account owner was recorded
  sync(true)
 }
}
function updateAccountChip(){const chip=document.querySelector('.accchip');if(!chip)return;const r=role();if(user){chip.className='accchip'+(r==='admin'||r==='adminxem'||r==='adminnhanh'?' admin':'');chip.textContent=name().slice(0,1).toUpperCase();chip.title='Tài khoản: '+name()+(r==='admin'?' (admin chính)':r==='adminxem'?' (admin chỉ xem)':r==='adminnhanh'?' (admin phân nhánh)':'')}else{chip.className='accchip off';chip.textContent='👤';chip.title='Đăng nhập'}}
async function switchSession(target){if(syncing){if(window.L2Toast)window.L2Toast('Đợi đồng bộ hoàn tất rồi hãy chuyển tài khoản.','bad');return}if(!target||!target.user)return;const oldUid=user&&user.uid;if(oldUid){stashProgress(oldUid);clearProgressCache()}activeAppName=target.appName;try{localStorage.setItem(ACTIVE_KEY,activeAppName)}catch(_){}app=target.app;auth=target.auth;db=target.db;user=target.user;prof=null;ready=false;state='Đang chuyển tài khoản…';draw();restoreProgress(user.uid,!!oldUid);try{await loadProfile();await loadMine();err=''}catch(e){err=viMsg(e)}ready=true;gate();updateAccountChip();draw();emit();sync(true)}
function addAccountSession(){if(syncing){if(window.L2Toast)window.L2Toast('Đợi đồng bộ hoàn tất rồi hãy thêm tài khoản.','bad');return}pendingPreviousAppName=activeAppName;const oldUid=user&&user.uid;if(oldUid){stashProgress(oldUid);clearProgressCache()}const id='learning-account-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);const s=makeSession(id);activeAppName=id;app=s.app;auth=s.auth;db=s.db;user=null;prof=null;ready=true;err='';state='';const v=document.getElementById('tai-khoan');if(v){v.dataset.mode='in';v.dataset.adding='1'}draw();}
/* Vai trò: admin chính (toàn quyền), adminxem (chỉ xem), adminnhanh (quản trị gần đầy đủ, không đổi vai trò/bảo mật), user (thành viên). Firestore Rules là lớp kiểm soát quyền thực sự. */
const role=()=>!ready||failed?'local':user?(['admin','adminxem','adminnhanh'].includes(prof&&prof.role)?prof.role:'user'):'guest';
const staff=()=>['admin','adminxem','adminnhanh'].includes(role());
const branchAdmin=()=>role()==='adminnhanh';
const canManage=()=>role()==='admin'||branchAdmin();
const canModerateContent=canManage;
const member=()=>role()==='user';
const name=()=>user?(prof&&prof.name)||user.displayName||String(user.email||'').split('@')[0]:'';
const emit=()=>document.dispatchEvent(new CustomEvent('l2:account',{detail:{role:role()}}));
/* Gói miễn phí & quyền mở rộng (admin cấp qua yêu cầu “Xin quyền” hoặc trực tiếp trong Quản trị). Đổi giới hạn ở window.L2_GOI (fb-config.js). */
const GOI=Object.assign({deMienPhi:3,thiThuMoiNgay:1,khoaLoiGiai:true},window.L2_GOI||{});
const QUYEN={de:{ten:'Đề thi không giới hạn',mo:`Mở tất cả đề trong mọi bộ đề (miễn phí: ${GOI.deMienPhi} đề đầu mỗi bộ)`},
 thithu:{ten:'Thi thử không giới hạn',mo:`Thi thử bao nhiêu lần cũng được (miễn phí: ${GOI.thiThuMoiNgay} lần/ngày)`},
 sau:{ten:'Xem sâu',mo:'Lời giải tự luận đầy đủ, hướng dẫn chấm, dàn ý, cách trình bày (miễn phí: xem tóm tắt + đáp án trắc nghiệm)'},
 chuyensau:{ten:'Tài liệu chuyên sâu',mo:'Mở các tài liệu được đánh dấu Chuyên sâu; tài liệu thông thường luôn mở miễn phí'}};
const can=q=>{const r=role();if(staff()||r==='local')return true;if(r==='guest')return false;if(q==='sau'&&!GOI.khoaLoiGiai)return true;return Array.isArray(prof&&prof.quyen)&&prof.quyen.includes(q)};
window.L2Acc={role,name,user:()=>user,fb:()=>F&&db?{F,db,auth}:null,sync:()=>sync(true),isAdmin:()=>role()==='admin',isStaff:staff,isBranchAdmin:branchAdmin,canManage,canModerateContent,readOnly:()=>role()==='adminxem',canFull:()=>role()!=='guest',can,QUYEN,GOI,xin:q=>xinQuyen(q),refresh:()=>loadProfile().then(()=>{gate();draw()})};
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
  lastSync=Date.now();stashProgress(user.uid);err='';state=`Đã đồng bộ lúc ${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}`+(pulled?` · nhận ${pulled} mục từ máy khác`:'')+(skipped?` · ${skipped} mục quá lớn không đồng bộ`:'');
  if(pulled&&window.L2Toast)window.L2Toast(`☁️ Đã nhận tiến độ từ máy khác (${pulled} mục) – tải lại trang để thấy đủ`,'ok')}
 catch(e){err=viMsg(e);state=''}finally{syncing=false;draw()}}
let tmr=0;const soon=()=>{if(!user)return;clearTimeout(tmr);tmr=setTimeout(()=>{stashProgress(user.uid);sync(false)},5000)};
/* ---------- thông báo lỗi tiếng Việt ---------- */
function viMsg(e){const c=(e&&e.code)||'',m=(e&&e.message)||String(e||'');
 return/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)?'Sai email hoặc mật khẩu.':/email-already-in-use/.test(c)?'Email này đã có tài khoản – hãy đăng nhập.':/weak-password/.test(c)?'Mật khẩu cần ít nhất 6 kí tự.':/invalid-email/.test(c)?'Email không hợp lệ.':/too-many-requests/.test(c)?'Thử quá nhiều lần – đợi một lúc rồi thử lại.':/popup-closed|cancelled-popup/.test(c)?'Đã đóng cửa sổ đăng nhập Google.':/popup-blocked/.test(c)?'Trình duyệt chặn cửa sổ đăng nhập – cho phép cửa sổ bật lên rồi thử lại.':/unauthorized-domain/.test(c)?'Tên miền này chưa được cho phép trong Firebase (Authentication › Settings › Authorized domains).':/operation-not-allowed/.test(c)?'Cách đăng nhập này chưa được bật trong Firebase (Authentication › Sign-in method).':/permission-denied/.test(c)?'Không có quyền – kiểm tra Firestore Rules (dán nội dung firestore.rules).':/network|unavailable|Failed to fetch|import/i.test(c+m)?'Không kết nối được Firebase (mạng, hoặc trang đang mở trong claude.ai/tệp offline – hãy dùng trang GitHub).':m}
/* ---------- KHÓA cho khách ---------- */
const LOCKRE=/(Lời giải|Đáp án|Hướng dẫn chấm|gợi ý|Giải thích|cách trình bày|Bài giải)/i,LOCK2=/(Lời giải|Hướng dẫn chấm|dàn ý|cách trình bày|Bài giải)/i;
function markLocks(root){const r=role();if(r!=='guest'&&can('sau'))return;const g=r==='guest';(root||document).querySelectorAll('details').forEach(d=>{const s=d.querySelector(':scope>summary');if(!s||d.closest('#tai-khoan,#aipanel'))return;
 if(g?LOCKRE.test(s.textContent):LOCK2.test(s.textContent)&&!/^\s*Đáp án và giải thích/.test(s.textContent)){d.classList.add(g?'l2lock':'l2lock2');d.open=false}})}
// bộ đề: miễn phí mở GOI.deMienPhi đề đầu mỗi bộ (theo thứ tự số đề)
const DESETS=[[/^ck1-(\d+)$/,'Đề ôn CK1 Toán'],[/^nv30-(\d+)$/,'30 đề Ngữ văn'],[/^nh-ck-(\d+)-[cb]\d+$/,'Câu hỏi 8 đề Toán'],[/^ielts-(\d+)$/,'IELTS']];
let deNums=null;function deRank(id){for(const [re,ten] of DESETS){const m=id.match(re);if(!m)continue;if(!deNums){deNums=DESETS.map(([r])=>[...new Set([...document.querySelectorAll('.view')].map(v=>(v.id.match(r)||[])[1]).filter(Boolean))].map(Number).sort((a,b)=>a-b))}
 const arr=deNums[DESETS.findIndex(x=>x[0]===re)];return{rank:arr.indexOf(+m[1]),ten}}return null}
function deCheck(){const v=document.querySelector('.view.on');document.querySelectorAll('.view.l2delock').forEach(x=>{if(x!==v||can('de')){x.classList.remove('l2delock');const p=x.querySelector(':scope>.l2depanel');if(p)p.remove()}});
 if(!v||can('de')||role()==='local')return;const d=deRank(v.id);if(!d||d.rank<GOI.deMienPhi)return;if(v.classList.contains('l2delock'))return;
 v.classList.add('l2delock');const p=document.createElement('div');p.className='l2depanel';const g=role()==='guest';
 p.innerHTML=`<div class="l2lockbox"><div style="font-size:34px">🔒</div><h2>Đề này thuộc gói mở rộng</h2><p>${esc(d.ten)}: tài khoản miễn phí mở <b>${GOI.deMienPhi} đề đầu</b>. ${g?'Đăng nhập (miễn phí) rồi gửi yêu cầu – admin duyệt là mở được tất cả đề.':'Gửi yêu cầu quyền <b>Đề thi không giới hạn</b> – admin duyệt là mở được tất cả đề.'}</p>
 <p>${g?'<a class="btn" href="#tai-khoan">Đăng nhập / tạo tài khoản</a>':'<button type="button" class="btn" data-xin="de">Xin quyền Đề thi không giới hạn</button>'} <a class="btn ghost" href="javascript:history.back()">← Quay lại</a></p></div>`;v.insertBefore(p,v.firstChild)}
function advancedCheck(){const v=document.querySelector('.view.on');
 document.querySelectorAll('.view.l2advlock').forEach(x=>{if(x!==v||can('chuyensau')){x.classList.remove('l2advlock');const p=x.querySelector(':scope>.l2advpanel');if(p)p.remove()}});
 if(!v||role()==='local'||v.dataset.accessLevel!=='advanced'||can('chuyensau'))return;
 if(v.classList.contains('l2advlock'))return;
 v.classList.add('l2advlock');const p=document.createElement('div');p.className='l2advpanel';const g=role()==='guest';
 p.innerHTML=`<div class="l2lockbox"><div style="font-size:34px">🔐</div><h2>Tài liệu chuyên sâu</h2><p>Tài liệu này cần quyền truy cập riêng. Các tài liệu thông thường vẫn mở miễn phí.</p><p>${g?'<a class="btn" href="#tai-khoan">Đăng nhập / tạo tài khoản</a>':'<button type="button" class="btn" data-xin="chuyensau">Yêu cầu quyền xem tài liệu chuyên sâu</button>'} <a class="btn ghost" href="javascript:history.back()">← Quay lại</a></p></div>`;
 v.insertBefore(p,v.firstChild);
}
let mo=null,mt=0;function gate(){const r=role(),g=r==='guest',free=member()&&!can('sau');document.body.classList.toggle('l2guest',g);document.body.classList.toggle('l2free',free);
 if(g||free){markLocks();if(!mo){mo=new MutationObserver(()=>{clearTimeout(mt);mt=setTimeout(()=>markLocks(document.querySelector('.view.on')),150)});mo.observe(document.body,{childList:true,subtree:true})}}
 else{if(mo){mo.disconnect();mo=null}document.querySelectorAll('details.l2lock,details.l2lock2').forEach(d=>d.classList.remove('l2lock','l2lock2'))}
 if(!g)document.querySelectorAll('details.l2lock').forEach(d=>d.classList.remove('l2lock'));if(!free)document.querySelectorAll('details.l2lock2').forEach(d=>d.classList.remove('l2lock2'));deCheck();advancedCheck()}
/* ---------- xin quyền: xinquyen/{id} {uid,name,email,quyen,lydo,at,status} ---------- */
let mine=null;async function loadMine(){if(!user||!db)return mine=[];try{const s=await F.getDocs(F.query(F.collection(db,'xinquyen'),F.where('uid','==',user.uid),F.limit(50)));const L=[];s.forEach(d=>L.push(Object.assign({id:d.id},d.data())));mine=L}catch(e){mine=[]}return mine}
async function xinQuyen(q,lydo){if(role()==='guest'){needLogin('🔒 Đăng nhập (miễn phí) để gửi yêu cầu');location.hash='#tai-khoan';return}if(!user||!QUYEN[q])return;
 if(can(q)){window.L2Toast&&window.L2Toast('Bạn đã có quyền này ✓','ok');return}await loadMine();if(mine.some(x=>x.quyen===q&&x.status==='cho')){window.L2Toast&&window.L2Toast('Yêu cầu này đang chờ admin duyệt ⏳');return}
 if(lydo==null){lydo=prompt(`Xin quyền “${QUYEN[q].ten}”.\nLí do / bạn cần dùng để làm gì? (không bắt buộc)`,'');if(lydo===null)return}
 try{await F.addDoc(F.collection(db,'xinquyen'),{uid:user.uid,name:name().slice(0,40),email:String(user.email||'').slice(0,120),quyen:q,lydo:String(lydo||'').trim().slice(0,500),at:F.serverTimestamp(),status:'cho'});await loadMine();draw();window.L2Toast&&window.L2Toast('Đã gửi yêu cầu – admin sẽ duyệt ⏳','ok')}
 catch(e){window.L2Toast&&window.L2Toast('Không gửi được: '+viMsg(e),'bad')}}
function quyenHTML(){const r=role();if(r==='admin')return`<h2>Quyền của tôi</h2><p class="note">Admin có mọi quyền.</p>`;if(r==='adminnhanh')return`<h2>Quyền của tôi</h2><p class="note">Admin phân nhánh: mở toàn bộ quyền lợi học tập, quản trị nội dung, quyền học thành viên, giao bài và cấu hình trợ lý. Chỉ admin chính được đổi vai trò tài khoản hoặc cấu hình bảo mật.</p>`;if(r==='adminxem')return`<h2>Quyền của tôi</h2><p class="note">Admin (chỉ xem): có mọi quyền lợi của admin – mở toàn bộ nội dung, xem bảng quản trị, bài nộp và cấu hình – nhưng không thay đổi, thêm hoặc xóa được gì.</p>`;const st=q=>can(q)?'<span class="qok">✓ Đã có</span>':mine&&mine.some(x=>x.quyen===q&&x.status==='cho')?'<span class="qwait">⏳ Chờ duyệt</span>':`<button type="button" class="btn sm" data-xin="${q}">Xin quyền</button>`;
 const last=(mine||[]).filter(x=>x.status==='tu-choi').slice(-3);
 return`<h2>Quyền của tôi <small class="note">gói miễn phí</small></h2><div class="qlist">${Object.entries(QUYEN).map(([q,x])=>`<div class="qrow"><div><b>${esc(x.ten)}</b><br><small>${esc(x.mo)}</small></div>${st(q)}</div>`).join('')}</div>${last.map(x=>`<p class="note">❌ Yêu cầu “${esc((QUYEN[x.quyen]||{}).ten||x.quyen)}” bị từ chối${x.note?': '+esc(x.note):''}.</p>`).join('')}`}
const needLogin=msg=>{if(window.L2Toast)window.L2Toast(msg||'🔒 Đăng nhập để xem chi tiết','bad');const v=document.getElementById('tai-khoan');if(v)v.dataset.hint='1'};
/* ---------- giao diện trang Tài khoản ---------- */
const VV=()=>document.getElementById('tai-khoan');
function paintState(){const st=document.getElementById('acst');if(st)st.textContent=state}
function draw(){const v=VV();if(!v)return;
 if(!ON||failed){v.innerHTML=`<div class="vh"><h1>Tài khoản</h1><p>${failed?'Không tải được hệ thống tài khoản ở đây (trang trong claude.ai, tệp offline hoặc mất mạng). Mở trang trên GitHub để đăng nhập: <a href="https://haiduc0082998.github.io/Learning/#tai-khoan" target="_blank" rel="noopener">haiduc0082998.github.io/Learning</a>.':'Tính năng tài khoản đang tắt.'} Trong lúc đó bạn vẫn học đầy đủ và chuyển tiến độ bằng <a href="#dong-bo">Đồng bộ</a>.</p></div>`;return}
 if(!ready){v.innerHTML='<div class="vh"><h1>Tài khoản</h1><p>Đang tải…</p></div>';return}
 if(user){const r=role();const signed=sessions.filter(s=>s.user);const switcher=signed.length>1?`<section class="accswitch"><h2>Tài khoản trên thiết bị này</h2><div class="accswitch-list">${signed.map(s=>`<button type="button" class="accswitch-item" data-acc="switch" data-session="${esc(s.appName)}" ${s.appName===activeAppName?'aria-current="true"':''}><span class="accswitch-avatar">${esc((s.user.displayName||s.user.email||'?').slice(0,1).toUpperCase())}</span><span><b>${esc(s.user.displayName||String(s.user.email||'').split('@')[0])}</b><small>${esc(s.user.email||'')}</small></span>${s.appName===activeAppName?'<em>Đang dùng</em>':''}</button>`).join('')}</div></section>`:'';v.innerHTML=`<div class="vh"><h1>Tài khoản</h1><p>Tiến độ (bài làm, đáp án, lịch sử, câu cần ôn, thi thử…) tự đồng bộ giữa mọi máy bạn đăng nhập.</p></div>
  <div class="accbox"><div class="accav" aria-hidden="true">${esc(name().slice(0,1).toUpperCase())}</div><div><b>${esc(name())}</b> <span class="accrole ${['admin','adminxem','adminnhanh'].includes(r)?'admin':r}">${r==='admin'?'Admin chính':r==='adminxem'?'Admin (chỉ xem)':r==='adminnhanh'?'Admin phân nhánh':(prof&&prof.quyen&&prof.quyen.length?'Thành viên · mở rộng':'Thành viên miễn phí')}</span><br><small>${esc(user.email||'')}</small></div></div>
  ${switcher}<p><button type="button" class="btn ghost" data-acc="add">＋ Thêm tài khoản</button></p>
  <p id="acst" class="note" aria-live="polite">${esc(state)}</p>${err?`<div class="olmsg bad">${esc(err)}</div>`:''}
  <p><button type="button" class="btn" data-acc="sync"${syncing?' disabled':''}>☁️ Đồng bộ ngay</button> <button type="button" class="btn ghost" data-acc="out">Đăng xuất tài khoản này</button></p>
  <details class="qz"><summary>Đổi tên hiển thị</summary><div class="dc"><input class="accin" id="acname" maxlength="40" value="${esc(name())}"> <button type="button" class="btn sm" data-acc="rename">Lưu</button></div></details>
  <section id="acc-quyen">${quyenHTML()}</section><section id="acc-req"></section>${staff()||branchAdmin()?'<section id="acc-admin"></section>':''}
  <p class="note">Đăng xuất không xóa dữ liệu trên máy này. Tài liệu trong Thư viện (ảnh, PDF) không đồng bộ qua tài khoản – dùng Thư viện › Sao lưu.</p>`;
  document.dispatchEvent(new CustomEvent('l2:acc-drawn'));return}
 const mode=v.dataset.mode||'in';
 v.innerHTML=`<div class="vh"><h1>${v.dataset.adding?'Thêm tài khoản':'Tài khoản'}</h1><p>${v.dataset.adding?'Đăng nhập tài khoản thứ hai. Tài khoản hiện tại vẫn được giữ phiên riêng trên thiết bị này.':'Khách xem được tài liệu; <b>đăng nhập</b> để xem lời giải – đáp án, làm bài, thi thử, nhận xét, gửi yêu cầu thêm nội dung và đồng bộ tiến độ giữa các máy.'}</p></div>
 <form class="accform" id="accform" autocomplete="on"><div class="seg"><button type="button" data-mode="in" aria-pressed="${mode==='in'}">Đăng nhập</button><button type="button" data-mode="up" aria-pressed="${mode==='up'}">Tạo tài khoản</button></div>
  <button type="button" class="btn ghost" data-acc="google">Đăng nhập bằng Google</button><div class="accor">hoặc dùng email</div>
  ${mode==='up'?'<label>Tên hiển thị<input class="accin" name="ten" maxlength="40" autocomplete="nickname" placeholder="VD: Đức"></label>':''}
  <label>Email<input class="accin" name="email" type="email" required autocomplete="email" inputmode="email"></label>
  <label>Mật khẩu<input class="accin" name="pw" type="password" required minlength="6" autocomplete="${mode==='up'?'new-password':'current-password'}" placeholder="ít nhất 6 kí tự"></label>
  <button class="btn" type="submit">${mode==='up'?'Tạo tài khoản':'Đăng nhập'}</button> ${mode==='in'?'<button type="button" class="btn ghost sm" data-acc="forgot">Quên mật khẩu?</button>':''}
  <div id="accmsg" aria-live="polite">${err?`<div class="olmsg bad">${esc(err)}</div>`:''}</div></form>${v.dataset.adding?'<p><button type="button" class="btn ghost" data-acc="cancel-add">← Quay lại tài khoản trước</button></p>':''}`}
/* ---------- khởi động ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style>
 #tai-khoan .accform{display:grid;gap:10px;max-width:380px}#tai-khoan .accform label{display:grid;gap:4px;font-size:14px}.accor{text-align:center;font-size:13px;opacity:.65}
 .accin{font:inherit;font-size:16px;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);max-width:100%}
 #tai-khoan .accbox{display:flex;gap:12px;align-items:center;margin:6px 0}#tai-khoan .accav{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font:700 21px/1 inherit;background:var(--acc,#3b6fd8);color:#fff}
 .accrole{font-size:12px;padding:2px 8px;border-radius:999px;background:var(--tint);margin-left:4px}.accrole.admin{background:#e9b949;color:#222}
 .accswitch{max-width:520px;margin:18px 0;padding:14px;border:1px solid var(--line);border-radius:14px}.accswitch h2{font-size:16px;margin:0 0 10px}.accswitch-list{display:grid;gap:7px}.accswitch-item{display:flex;align-items:center;gap:10px;width:100%;padding:9px 11px;border:1px solid var(--line);border-radius:11px;background:var(--soft);color:var(--ink);font:inherit;text-align:left;cursor:pointer}.accswitch-item[aria-current=true]{border-color:var(--acc);background:var(--tint)}.accswitch-item>span:nth-child(2){display:grid;flex:1}.accswitch-item small{font-size:12px;opacity:.7}.accswitch-item em{font-size:11px;font-style:normal;color:var(--accInk);white-space:nowrap}.accswitch-avatar{width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:var(--board);color:var(--chalk);font-weight:700}
 #tai-khoan .olmsg,.l2cd .olmsg{padding:8px 12px;border-radius:10px;margin:6px 0}.olmsg.bad{background:#d045451a}.olmsg.ok{background:#2c9c6a1f}
 .accchip{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--acc,#3b6fd8);color:#fff;font-weight:700;font-size:14px;text-decoration:none;margin-left:8px;flex:none}.accchip.off{background:transparent;border:1.5px solid currentColor;color:inherit;opacity:.85;font-size:15px}.accchip.admin{box-shadow:0 0 0 2px #e9b949}.l2r1{position:relative}@media(max-width:760px){.l2r1 .accchip{position:absolute;right:0;top:0;margin:0}.l2r1 .brand{padding-right:40px;max-width:100%;overflow:hidden;text-overflow:ellipsis}}
 body.l2guest details.l2lock>:not(summary){display:none!important}body.l2guest details.l2lock>summary::after{content:"  🔒 Đăng nhập để xem";font-weight:600;color:var(--acc,#3b6fd8)}
 body.l2guest .l2sum{display:none!important}
 body.l2free details.l2lock2>:not(summary){display:none!important}body.l2free details.l2lock2>summary::after{content:"  🔒 Cần quyền Xem sâu";font-weight:600;color:var(--acc,#3b6fd8)}
 .view.l2delock>:not(.l2depanel):not(.back):not(.vh):not(.l2cd){display:none!important}.view.l2advlock>:not(.l2advpanel):not(.back):not(.vh):not(.l2cd){display:none!important}.l2lockbox{border:1px solid var(--line);border-radius:16px;padding:20px;text-align:center;background:var(--soft);margin:14px 0}.l2lockbox p{max-width:520px;margin:8px auto}
 .qlist{display:grid;gap:8px}.qrow{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:12px;padding:9px 12px}.qrow small{opacity:.75}.qok{color:#2c9c6a;font-weight:700;white-space:nowrap}.qwait{white-space:nowrap}
 </style>`);
 const brand=document.querySelector('.brand');const chip=document.createElement('a');chip.className='accchip off';chip.href='#tai-khoan';chip.title='Đăng nhập';chip.setAttribute('aria-label','Tài khoản');chip.textContent='👤';
 const r1=brand&&brand.parentNode;if(r1){r1.appendChild(chip);r1.classList.add('l2r1')}
 const upChip=()=>{const r=role();if(user){chip.className='accchip'+(r==='admin'||r==='adminxem'||r==='adminnhanh'?' admin':'');chip.textContent=name().slice(0,1).toUpperCase();chip.title='Tài khoản: '+name()+(r==='admin'?' (admin chính)':r==='adminxem'?' (admin chỉ xem)':r==='adminnhanh'?' (admin phân nhánh)':'')}else{chip.className='accchip off';chip.textContent='👤';chip.title='Đăng nhập'}};updateAccountChip();
 draw();
 // khách: chặn mở lời giải / làm trắc nghiệm / thi thử / ôn câu sai
 document.addEventListener('click',e=>{const xb=e.target.closest('[data-xin]');if(xb){e.preventDefault();xinQuyen(xb.dataset.xin);return}
  if(member()){const t=e.target;const sm2=t.closest('details.l2lock2>summary');if(sm2){e.preventDefault();if(window.L2Toast)window.L2Toast('🔒 Lời giải đầy đủ cần quyền “Xem sâu”','bad');if(confirm('Lời giải đầy đủ thuộc quyền “Xem sâu”. Gửi yêu cầu cho admin duyệt?'))xinQuyen('sau');return}
   const th=t.closest('[data-thi]');if(th&&!can('thithu')){const d=new Date().toISOString().slice(0,10);let c={};try{c=JSON.parse(localStorage.getItem('tlht-thi-dem')||'{}')}catch(_){}const n=c.d===d?c.n:0;
    if(n>=GOI.thiThuMoiNgay){e.preventDefault();e.stopPropagation();if(window.L2Toast)window.L2Toast(`Gói miễn phí: ${GOI.thiThuMoiNgay} lần thi thử/ngày`,'bad');if(confirm('Bạn đã dùng hết lượt thi thử hôm nay. Xin quyền “Thi thử không giới hạn”?'))xinQuyen('thithu');return}
    try{localStorage.setItem('tlht-thi-dem',JSON.stringify({d,n:n+1}))}catch(_){}}
   return}
  if(role()!=='guest')return;const t=e.target;
  const sm=t.closest('details.l2lock>summary');if(sm){e.preventDefault();needLogin();return}
  if(t.closest('.nhopt,.olopt,.bnopt,[data-thi],[data-onstart],[data-nhself]')){e.preventDefault();e.stopPropagation();needLogin('🔒 Đăng nhập để làm bài và xem đáp án');return}},true);
 if(!ON){ready=true;failed=true;draw();return}
 load().then(F=>{const defaultApp=F.initializeApp(accountConfig());const def=makeSession('[DEFAULT]',defaultApp);const metas=readSessions();for(const m of metas){if(!m||!m.appName||m.appName==='[DEFAULT]')continue;try{makeSession(m.appName,F.initializeApp(accountConfig(),m.appName))}catch(_){}}let wanted='[DEFAULT]';try{wanted=localStorage.getItem(ACTIVE_KEY)||'[DEFAULT]'}catch(_){}const active=sessions.find(s=>s.appName===wanted)||def;activeAppName=active.appName;app=active.app;auth=active.auth;db=active.db})
 .catch(e=>{failed=true;ready=true;err=viMsg(e);gate();draw();emit()});
 addEventListener('hashchange',()=>{setTimeout(()=>{deCheck();if(role()==='guest'||(member()&&!can('sau')))markLocks(document.querySelector('.view.on'));advancedCheck()},200)});
 const v=VV();
 v.addEventListener('click',async e=>{const m=e.target.closest('button[data-mode]');if(m){v.dataset.mode=m.dataset.mode;err='';draw();return}
  const b=e.target.closest('[data-acc]');if(!b||!F||!auth)return;const a=b.dataset.acc;
  try{if(a==='sync')return sync(true);
   if(a==='add'){addAccountSession();return}
   if(a==='cancel-add'){const target=sessions.find(s=>s.appName===pendingPreviousAppName&&s.user);if(target)await switchSession(target);return}
   if(a==='switch'){const target=sessions.find(s=>s.appName===b.dataset.session&&s.user);if(target)await switchSession(target);return}
   if(a==='google'){await F.signInWithPopup(auth,new F.GoogleAuthProvider());return}
   if(a==='out'){if(syncing){if(window.L2Toast)window.L2Toast('Đợi đồng bộ hoàn tất rồi hãy đăng xuất.','bad');return}await F.signOut(auth);state='';if(window.L2Toast)window.L2Toast('Đã đăng xuất tài khoản này; các tài khoản khác vẫn được giữ.');return}
   if(a==='rename'){const t=document.getElementById('acname').value.trim().slice(0,40);if(!t)return;await F.updateDoc(F.doc(db,'users',user.uid),{name:t});prof=Object.assign({},prof,{name:t});draw();upChip();return}
   if(a==='forgot'){const em=v.querySelector('[name=email]').value.trim();if(!em){err='Nhập email trước rồi bấm “Quên mật khẩu?”.';return draw()}await F.sendPasswordResetEmail(auth,em);document.getElementById('accmsg').innerHTML='<div class="olmsg ok">Đã gửi email đặt lại mật khẩu – kiểm tra hộp thư (cả mục Spam).</div>'}}
  catch(x){err=viMsg(x);draw()}});
 v.addEventListener('submit',async e=>{e.preventDefault();if(!F||!auth)return;const f=e.target;const em=f.email.value.trim(),pw=f.pw.value,mode=v.dataset.mode||'in';const btn=f.querySelector('[type=submit]');btn.disabled=true;
  try{if(mode==='up'){const c=await F.createUserWithEmailAndPassword(auth,em,pw);const t=(f.ten&&f.ten.value.trim().slice(0,40))||'';if(t){await F.updateProfile(c.user,{displayName:t});try{await F.updateDoc(F.doc(db,'users',c.user.uid),{name:t})}catch(_){};if(prof)prof.name=t;draw();upChip()}}
   else await F.signInWithEmailAndPassword(auth,em,pw);
   err='';delete v.dataset.hint;delete v.dataset.adding;v.dataset.mode='in';if(window.L2Toast)window.L2Toast('Chào '+(name()||'bạn')+'! Đang đồng bộ tiến độ…','ok')}
  catch(x){err=viMsg(x);draw()}});
 document.addEventListener('l2:progress',soon);document.addEventListener('input',e=>{if(e.target.closest('.nvta,.olta,.nv30link'))soon()});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&user&&Date.now()-lastSync>60000)sync(false)});
});
})();
