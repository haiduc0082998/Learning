/* Cộng đồng – nhận xét theo từng trang, yêu cầu thêm/sửa nội dung gửi admin duyệt, bảng quản trị.
   Firestore (xem firestore.rules):
   • comments/{id}  {page, text, uid, name, at}          – thành viên đọc/viết; xóa: chủ nhận xét hoặc admin.
   • requests/{id}  {page, pageTitle, kind, title, body, link, uid, name, at, status:'cho'|'duyet'|'tu-choi', note, by, decidedAt}
       – thành viên tạo (status 'cho'), đọc yêu cầu của mình và mọi yêu cầu đã duyệt; admin chính và admin phân nhánh đọc/duyệt/từ chối (phân nhánh chỉ yêu cầu chờ của người khác).
       – Yêu cầu ĐÃ DUYỆT hiện ở cuối trang tương ứng (“📎 Đóng góp đã duyệt”).
   • users/{uid}    {name, email, role}                  – admin xem danh sách và đổi vai trò.
   Khách không thấy khu vực này (chỉ thấy lời mời đăng nhập). Mọi chữ do người dùng nhập đều hiển thị bằng escape; link chỉ nhận https://. */
(function(){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/i.test(String(u||'').trim())?String(u).trim():'';
const when=t=>{const d=t&&t.toDate?t.toDate():t?new Date(t):null;if(!d)return'vừa xong';const s=(Date.now()-d)/1000;return s<60?'vừa xong':s<3600?Math.floor(s/60)+' phút trước':s<86400?Math.floor(s/3600)+' giờ trước':d.toLocaleDateString('vi-VN')};
const KIND={them:'Thêm bài / tài liệu',de:'Xin thêm đề / bộ đề',sua:'Báo lỗi / sửa nội dung',khac:'Góp ý khác'};
const ST={cho:'⏳ Chờ duyệt',duyet:'✅ Đã duyệt','tu-choi':'❌ Từ chối'};
const SKIP=/^(tong-quan|thi-thu|on-sai|thong-ke|dong-bo|tai-khoan|thu-vien|ghi-chu|tro-choi)$/;
const A=()=>window.L2Acc,FB=()=>A()&&A().fb();
const isBranch=()=>!!(A()&&A().isBranchAdmin&&A().isBranchAdmin());
const canReview=()=>!!(A()&&(A().canModerateContent?A().canModerateContent():A().isAdmin()));
const ROLE_LABEL={user:'Thành viên',admin:'Admin chính',adminxem:'Admin (chỉ xem)',adminnhanh:'Admin phân nhánh'};
let unsub=null,curPage='';
function pageInfo(){const v=document.querySelector('.view.on');if(!v||SKIP.test(v.id))return null;const h=((v.querySelector('h1,h2'))||{}).textContent||v.id;return{v,id:v.id,title:h.trim().replace(/\s+/g,' ').slice(0,100)}}
function mount(){if(unsub){unsub();unsub=null}document.querySelectorAll('.l2cd').forEach(x=>{if(!x.closest('.view.on'))x.remove()});
 const P=pageInfo();if(!P)return;const r=A()?A().role():'local';if(r==='local')return;
 let box=P.v.querySelector(':scope>.l2cd');if(!box){box=document.createElement('section');box.className='l2cd';P.v.appendChild(box)}
 curPage=P.id;
 if(r==='guest'){box.innerHTML=`<h2>💬 Nhận xét</h2><p class="note">🔒 <a href="#tai-khoan">Đăng nhập</a> để xem lời giải, đọc và viết nhận xét, gửi yêu cầu thêm nội dung.</p>`;return}
 box.innerHTML=`<h2>💬 Nhận xét <small class="note" id="cdn"></small></h2>
  <form class="cdform"><textarea class="accin cdta" maxlength="2000" rows="2" placeholder="Viết nhận xét, câu hỏi hoặc mẹo cho trang này…" required></textarea><div class="cdrow"><button class="btn sm" type="submit">Gửi nhận xét</button><button type="button" class="btn sm ghost" data-cd="req">📝 Gửi yêu cầu thêm / sửa nội dung</button></div></form>
  <div class="cdreq" hidden></div><div class="cdlist" aria-live="polite"><p class="note">Đang tải…</p></div><div class="cdok"></div>`;
 const fb=FB();if(!fb)return;const {F,db}=fb;
 unsub=F.onSnapshot(F.query(F.collection(db,'comments'),F.where('page','==',P.id),F.limit(200)),s=>{const L=[];s.forEach(d=>L.push(Object.assign({id:d.id},d.data())));L.sort((a,b)=>(b.at&&b.at.toMillis?b.at.toMillis():Date.now())-(a.at&&a.at.toMillis?a.at.toMillis():Date.now()));
  const me=A().user(),adm=A().isAdmin();const n=box.querySelector('#cdn');if(n)n.textContent=L.length?`(${L.length})`:'';
  box.querySelector('.cdlist').innerHTML=L.length?L.map(c=>`<div class="cdc"><div class="cdh"><b>${esc(c.name||'Thành viên')}</b><small>${esc(when(c.at))}</small>${me&&(c.uid===me.uid||adm)?`<button type="button" class="cdx" data-cd="del" data-id="${esc(c.id)}" title="Xóa nhận xét" aria-label="Xóa nhận xét">✕</button>`:''}</div><div class="cdt">${esc(c.text)}</div></div>`).join(''):'<p class="note">Chưa có nhận xét nào – hãy là người đầu tiên.</p>'},
  e=>{box.querySelector('.cdlist').innerHTML=`<div class="olmsg bad">Không tải được nhận xét: ${esc(e.code==='permission-denied'?'chưa có quyền (kiểm tra Firestore Rules).':e.message)}</div>`});
 // đóng góp đã duyệt cho trang này
 F.getDocs(F.query(F.collection(db,'requests'),F.where('page','==',P.id),F.where('status','==','duyet'),F.limit(50))).then(s=>{const L=[];s.forEach(d=>L.push(d.data()));const ok=box.querySelector('.cdok');if(!ok||!L.length)return;
  ok.innerHTML=`<h3>📎 Đóng góp đã duyệt</h3>${L.map(x=>{const u=safeUrl(x.link);return`<div class="cdc ok"><div class="cdh"><b>${esc(x.title)}</b><small>${esc(KIND[x.kind]||'')} · ${esc(x.name||'')}</small></div><div class="cdt">${esc(x.body)}</div>${u?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">Mở liên kết ↗</a>`:''}${x.note?`<div class="note">Admin: ${esc(x.note)}</div>`:''}</div>`}).join('')}`}).catch(()=>{})}
async function act(e){const b=e.target.closest('[data-cd]');if(!b)return;const fb=FB();if(!fb)return;const {F,db}=fb;const a=b.dataset.cd;const box=b.closest('.l2cd,#acc-admin,#acc-req');
 try{if(a==='del'){if(!confirm('Xóa nhận xét này?'))return;await F.deleteDoc(F.doc(db,'comments',b.dataset.id));return}
  if(a==='req'){const q=box.querySelector('.cdreq');q.hidden=!q.hidden;if(!q.hidden)q.innerHTML=`<form class="cdrf"><label>Loại<select class="accin" name="kind">${Object.entries(KIND).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
   <label>Tiêu đề<input class="accin" name="title" maxlength="120" required placeholder="VD: Thêm đề Toán CK1 năm 2025"></label><label>Nội dung<textarea class="accin" name="body" maxlength="4000" rows="4" required placeholder="Mô tả cần thêm / sửa gì, hoặc dán nội dung…"></textarea></label>
   <label>Liên kết (không bắt buộc, https://…)<input class="accin" name="link" type="url" maxlength="500" placeholder="https://"></label><button class="btn sm" type="submit">Gửi cho admin duyệt</button></form>`;return}
  const id=b.dataset.id;
  if(a!=='more'&&A().readOnly&&A().readOnly()){window.L2Toast&&window.L2Toast('Admin chỉ xem không thay đổi được','bad');return}
  if(['role','q-on','q-off','q-duyet','q-tu-choi'].includes(a)&&!A().isAdmin()){window.L2Toast&&window.L2Toast('Chỉ admin chính được quản lý quyền tài khoản','bad');return}
  if(['duyet','tu-choi'].includes(a)&&!canReview()){window.L2Toast&&window.L2Toast('Không có quyền duyệt nội dung','bad');return}
  if(a==='duyet'||a==='tu-choi'){const note=(box.querySelector(`[data-note="${CSS.escape(id)}"]`)||{}).value||'';const ref=F.doc(db,'requests',id),uid=A().user().uid;
   if(isBranch()){const snap=await F.getDoc(ref),row=snap.exists()?snap.data():null;if(!isBranch()||!A().user()||A().user().uid!==uid||!row||row.uid===uid||row.status!=='cho'){window.L2Toast&&window.L2Toast('Chỉ duyệt yêu cầu đang chờ của người khác','bad');drawAdmin();return}}
   await F.updateDoc(ref,{status:a,note:note.slice(0,500),by:uid,decidedAt:F.serverTimestamp()});window.L2Toast&&window.L2Toast(a==='duyet'?'Đã duyệt ✓':'Đã từ chối','ok');drawAdmin();return}
  if(a==='q-duyet'||a==='q-tu-choi'){const id2=b.dataset.id,uid=b.dataset.uid,q=b.dataset.q;const note=(box.querySelector(`[data-note="${CSS.escape(id2)}"]`)||{}).value||'';const bt=F.writeBatch(db);
   bt.update(F.doc(db,'xinquyen',id2),{status:a==='q-duyet'?'duyet':'tu-choi',note:note.slice(0,500),by:A().user().uid,decidedAt:F.serverTimestamp()});if(a==='q-duyet')bt.update(F.doc(db,'users',uid),{quyen:F.arrayUnion(q)});await bt.commit();
   window.L2Toast&&window.L2Toast(a==='q-duyet'?'Đã cấp quyền ✓':'Đã từ chối','ok');drawAdmin();return}
  if(a==='q-on'||a==='q-off'){await F.updateDoc(F.doc(db,'users',id),{quyen:a==='q-on'?F.arrayUnion(b.dataset.q):F.arrayRemove(b.dataset.q)});drawAdmin();return}
  if(a==='role'){const r=b.dataset.r;if(!Object.prototype.hasOwnProperty.call(ROLE_LABEL,r)||id===A().user().uid)return;if(!confirm(`Đổi vai trò thành “${ROLE_LABEL[r]}”?`))return;await F.updateDoc(F.doc(db,'users',id),{role:r});drawAdmin();return}
  if(a==='more')return drawAdmin(true);if(a==='pending')return drawAdmin(false)}
 catch(x){window.L2Toast&&window.L2Toast('Lỗi: '+(x.code==='permission-denied'?'không có quyền':x.message),'bad')}}
async function submit(e){const f=e.target;if(!f.matches('.cdform,.cdrf'))return;e.preventDefault();const fb=FB();if(!fb||!A().user())return;const {F,db}=fb;const me=A().user();const btn=f.querySelector('[type=submit]');btn.disabled=true;
 try{if(f.matches('.cdform')){const t=f.querySelector('textarea').value.trim().slice(0,2000);if(!t)return;await F.addDoc(F.collection(db,'comments'),{page:curPage,text:t,uid:me.uid,name:A().name().slice(0,40),at:F.serverTimestamp()});f.reset();window.L2Toast&&window.L2Toast('Đã gửi nhận xét ✓','ok')}
  else{const P=pageInfo();const link=f.link.value.trim();if(link&&!safeUrl(link)){window.L2Toast&&window.L2Toast('Liên kết phải bắt đầu bằng https://','bad');return}
   await F.addDoc(F.collection(db,'requests'),{page:P?P.id:'',pageTitle:P?P.title:'',kind:f.kind.value,title:f.title.value.trim().slice(0,120),body:f.body.value.trim().slice(0,4000),link:link.slice(0,500),uid:me.uid,name:A().name().slice(0,40),at:F.serverTimestamp(),status:'cho'});
   f.closest('.cdreq').innerHTML='<div class="olmsg ok">Đã gửi yêu cầu – admin sẽ xem và duyệt. Theo dõi trạng thái ở trang Tài khoản.</div>'}}
 catch(x){window.L2Toast&&window.L2Toast('Không gửi được: '+(x.code==='permission-denied'?'không có quyền':x.message),'bad')}finally{btn.disabled=false}}
/* ---------- trang Tài khoản: yêu cầu của tôi + quản trị ---------- */
async function drawMine(){const el=document.getElementById('acc-req');const fb=FB();if(!el||!fb||!A().user())return;const {F,db}=fb;
 try{const s=await F.getDocs(F.query(F.collection(db,'requests'),F.where('uid','==',A().user().uid),F.limit(50)));const L=[];s.forEach(d=>L.push(Object.assign({id:d.id},d.data())));L.sort((a,b)=>((b.at&&b.at.toMillis&&b.at.toMillis())||0)-((a.at&&a.at.toMillis&&a.at.toMillis())||0));
  el.innerHTML=`<h2>Yêu cầu của tôi</h2>${L.length?L.map(x=>`<div class="cdc"><div class="cdh"><b>${esc(x.title)}</b><small>${ST[x.status]||esc(x.status)} · ${esc(when(x.at))}</small></div><div class="note">${esc(KIND[x.kind]||'')}${x.page?` · <a href="#${esc(x.page)}">${esc(x.pageTitle||x.page)}</a>`:''}</div>${x.note?`<div class="note">Admin: ${esc(x.note)}</div>`:''}</div>`).join(''):'<p class="note">Chưa gửi yêu cầu nào. Ở cuối mỗi trang có nút “📝 Gửi yêu cầu thêm / sửa nội dung”.</p>'}`}catch(x){el.innerHTML=`<div class="olmsg bad">${esc(x.message)}</div>`}}
// Admin phân nhánh có bảng kiểm duyệt riêng: không truy vấn users, xinquyen hoặc dữ liệu riêng của tài khoản khác.
async function drawBranch(all){
 const el=document.getElementById('acc-admin'),fb=FB(),me=A()&&A().user();
 if(!el||!fb||!me||!isBranch())return;
 const {F,db}=fb,uid=me.uid;
 try{
  const q=all?F.query(F.collection(db,'requests'),F.limit(200)):F.query(F.collection(db,'requests'),F.where('status','==','cho'),F.limit(100));
  const s=await F.getDocs(q),L=[];s.forEach(d=>L.push(Object.assign({id:d.id},d.data())));
  if(!el.isConnected||!isBranch()||!A().user()||A().user().uid!==uid)return;
  L.sort((a,b)=>((b.at&&b.at.toMillis&&b.at.toMillis())||0)-((a.at&&a.at.toMillis&&a.at.toMillis())||0));
  el.innerHTML=`<h2>Kiểm duyệt nội dung <span class="accrole admin">Admin phân nhánh</span></h2>
  <p class="note">Duyệt hoặc từ chối yêu cầu thêm/sửa nội dung trên toàn web. Không cấp quyền, đổi vai trò, xóa nội dung hoặc tự duyệt yêu cầu của mình.</p>
  <h3>${all?'Tất cả yêu cầu':'Yêu cầu chờ duyệt'} (${L.length})</h3>
  ${L.length?L.map(x=>{const u=safeUrl(x.link);return`<div class="cdc"><div class="cdh"><b>${esc(x.title)}</b><small>${ST[x.status]||''} · ${esc(x.name||'')} · ${esc(when(x.at))}</small></div><div class="note">${esc(KIND[x.kind]||'')}${x.page?` · <a href="#${esc(x.page)}">${esc(x.pageTitle||x.page)}</a>`:''}</div><div class="cdt">${esc(x.body)}</div>${u?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(u.slice(0,80))} ↗</a>`:''}
   ${x.status==='cho'&&x.uid!==uid?`<div class="cdrow"><input class="accin" data-note="${esc(x.id)}" maxlength="500" placeholder="Ghi chú cho người gửi (không bắt buộc)"><button type="button" class="btn sm" data-cd="duyet" data-id="${esc(x.id)}">Duyệt</button><button type="button" class="btn sm ghost" data-cd="tu-choi" data-id="${esc(x.id)}">Từ chối</button></div>`:x.status==='cho'&&x.uid===uid?'<p class="note">Yêu cầu của bạn – cần admin khác duyệt.</p>':x.note?`<div class="note">Ghi chú: ${esc(x.note)}</div>`:''}</div>`}).join(''):'<p class="note">Không có yêu cầu nào đang chờ.</p>'}
  <p><button type="button" class="btn sm ghost" data-cd="${all?'pending':'more'}">${all?'Chỉ xem yêu cầu đang chờ':'Xem tất cả yêu cầu'}</button></p>`;
 }catch(x){if(el.isConnected&&isBranch()&&A().user()&&A().user().uid===uid)el.innerHTML=`<div class="olmsg bad">Không tải được dữ liệu kiểm duyệt: ${esc(x.code==='permission-denied'?'chưa có quyền (admin chính cần Publish Firestore Rules mới).':x.message)}</div>`}
}
async function drawAdmin(all){if(isBranch())return drawBranch(all);const el=document.getElementById('acc-admin');const fb=FB();if(!el||!fb||!(A().isStaff?A().isStaff():A().isAdmin()))return;const {F,db}=fb;const RO=!A().isAdmin();
 try{const q=all?F.query(F.collection(db,'requests'),F.limit(200)):F.query(F.collection(db,'requests'),F.where('status','==','cho'),F.limit(100));const s=await F.getDocs(q);const L=[];s.forEach(d=>L.push(Object.assign({id:d.id},d.data())));L.sort((a,b)=>((b.at&&b.at.toMillis&&b.at.toMillis())||0)-((a.at&&a.at.toMillis&&a.at.toMillis())||0));
  const xq=await F.getDocs(F.query(F.collection(db,'xinquyen'),F.where('status','==','cho'),F.limit(100)));const XQ=[];xq.forEach(d=>XQ.push(Object.assign({id:d.id},d.data())));const QY=(A().QUYEN||{});
  const us=await F.getDocs(F.query(F.collection(db,'users'),F.limit(300)));const U=[];us.forEach(d=>U.push(Object.assign({id:d.id},d.data())));
  el.innerHTML=`<h2>🛠 Quản trị <span class="accrole admin">${RO?ROLE_LABEL.adminxem:ROLE_LABEL.admin}</span></h2>${RO?'<p class="note">👁 Bạn là <b>Admin chỉ xem</b>: thấy mọi thứ như admin nhưng không duyệt, cấp quyền hay đổi vai trò được.</p>':''}
  <h3>Xin quyền chờ duyệt (${XQ.length})</h3>${XQ.length?XQ.map(x=>`<div class="cdc"><div class="cdh"><b>${esc(x.name||'')}</b><small>${esc(x.email||'')} · ${esc(when(x.at))}</small></div><div>Xin: <b>${esc((QY[x.quyen]||{}).ten||x.quyen)}</b></div>${x.lydo?`<div class="cdt note">Lí do: ${esc(x.lydo)}</div>`:''}
   ${RO?'':`<div class="cdrow"><input class="accin" data-note="${esc(x.id)}" maxlength="500" placeholder="Ghi chú (không bắt buộc)"><button type="button" class="btn sm" data-cd="q-duyet" data-id="${esc(x.id)}" data-uid="${esc(x.uid)}" data-q="${esc(x.quyen)}">Cấp quyền</button><button type="button" class="btn sm ghost" data-cd="q-tu-choi" data-id="${esc(x.id)}" data-uid="${esc(x.uid)}" data-q="${esc(x.quyen)}">Từ chối</button></div>`}</div>`).join(''):'<p class="note">Không có yêu cầu xin quyền nào đang chờ.</p>'}
  <h3>${all?'Tất cả yêu cầu':'Yêu cầu chờ duyệt'} (${L.length})</h3>
  ${L.length?L.map(x=>{const u=safeUrl(x.link);return`<div class="cdc"><div class="cdh"><b>${esc(x.title)}</b><small>${ST[x.status]||''} · ${esc(x.name||'')} · ${esc(when(x.at))}</small></div><div class="note">${esc(KIND[x.kind]||'')}${x.page?` · <a href="#${esc(x.page)}">${esc(x.pageTitle||x.page)}</a>`:''}</div><div class="cdt">${esc(x.body)}</div>${u?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(u.slice(0,80))} ↗</a>`:''}
   ${x.status==='cho'&&!RO?`<div class="cdrow"><input class="accin" data-note="${esc(x.id)}" maxlength="500" placeholder="Ghi chú cho người gửi (không bắt buộc)"><button type="button" class="btn sm" data-cd="duyet" data-id="${esc(x.id)}">Duyệt</button><button type="button" class="btn sm ghost" data-cd="tu-choi" data-id="${esc(x.id)}">Từ chối</button></div>`:x.note?`<div class="note">Ghi chú: ${esc(x.note)}</div>`:''}</div>`}).join(''):'<p class="note">Không có yêu cầu nào đang chờ.</p>'}
  ${all?'':'<p><button type="button" class="btn sm ghost" data-cd="more">Xem tất cả yêu cầu</button></p>'}
  <h3>Thành viên (${U.length})</h3><div class="cdusers">${U.map(u=>`<div class="cdu"><span><b>${esc(u.name||'')}</b> <small>${esc(u.email||'')}</small></span><span class="accrole ${['admin','adminxem','adminnhanh'].includes(u.role)?'admin':''}">${esc(ROLE_LABEL[u.role]||ROLE_LABEL.user)}</span>${u.role==='admin'||u.role==='adminxem'?'':`<span class="cdq">${Object.entries(QY).map(([q,x])=>{const on=(u.quyen||[]).includes(q);return`<button type="button" class="chip${on?' on':''}"${RO?' disabled':''} aria-pressed="${on}" title="${on?'Bỏ':'Cấp'} quyền ${esc(x.ten)}" data-cd="${on?'q-off':'q-on'}" data-id="${esc(u.id)}" data-q="${q}">${on?'✓ ':''}${esc(x.ten)}</button>`}).join('')}</span>`}${u.id!==A().user().uid&&!RO?`<label class="cdrole">Vai trò <select class="accin" data-cdrole="${esc(u.id)}">${[['user',ROLE_LABEL.user],['adminxem',ROLE_LABEL.adminxem],['adminnhanh',ROLE_LABEL.adminnhanh],['admin',ROLE_LABEL.admin]].map(([v,t])=>`<option value="${v}"${(u.role||'user')===v?' selected':''}>${t}</option>`).join('')}</select></label>`:''}</div>`).join('')}</div>`}
 catch(x){el.innerHTML=`<div class="olmsg bad">Không tải được dữ liệu quản trị: ${esc(x.code==='permission-denied'?'không có quyền (kiểm tra Firestore Rules).':x.message)}</div>`}}
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style>
 .l2cd{margin:28px 0 8px;padding-top:14px;border-top:1px dashed var(--line)}.l2cd h2{font-size:19px;margin:0 0 8px}.l2cd h3{font-size:16px;margin:14px 0 6px}
 .cdform,.cdrf{display:grid;gap:8px;margin-bottom:10px}.cdrf label{display:grid;gap:4px;font-size:14px}.cdta{min-height:58px}.cdrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.cdrow .accin{flex:1;min-width:160px;font-size:14px}
 .cdc{border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin:8px 0;background:var(--soft)}.cdc.ok{border-left:4px solid #2c9c6a}.cdh{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}.cdh small{opacity:.7}
 .cdt{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;margin-top:3px}.cdx{margin-left:auto;border:0;background:none;color:inherit;opacity:.55;cursor:pointer;font-size:14px}.cdx:hover{opacity:1}
 .cdusers{display:grid;gap:6px}.cdq{display:flex;gap:4px;flex-wrap:wrap;width:100%}.cdq .chip{font-size:12.5px;padding:3px 9px}.cdq .chip.on{background:#2c9c6a22;border-color:#2c9c6a}.cdu{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border-bottom:1px solid var(--line);padding:6px 0}.cdu span:first-child{flex:1;min-width:180px}
 @media print{.l2cd{display:none}}</style>`);
 document.addEventListener('click',act);
 document.addEventListener('change',e=>{const s=e.target.closest('[data-cdrole]');if(!s)return;const b=document.createElement('button');b.dataset.cd='role';b.dataset.id=s.dataset.cdrole;b.dataset.r=s.value;s.closest('.cdu').appendChild(b);act({target:b}).finally(()=>{b.remove();drawAdmin()})});document.addEventListener('submit',submit);
 document.addEventListener('l2:account',()=>setTimeout(mount,50));
 addEventListener('hashchange',()=>setTimeout(mount,250));
 addEventListener('hashchange',()=>{if(location.hash==='#tai-khoan')setTimeout(()=>{drawMine();drawAdmin()},100)});
 document.addEventListener('l2:acc-drawn',()=>{drawMine();drawAdmin()});
});
})();
