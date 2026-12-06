/* Learning 2.0 – Phase 2: giao diện Thư viện (tài liệu, phiên bản, tệp, OCR, thùng rác, mồ côi, sao lưu). */
(function(g){'use strict';
const V=document.getElementById('thu-vien');if(!V)return;
const $=(s,r=V)=>r.querySelector(s),$$=(s,r=V)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=s=>s?new Date(s).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}):'';
const kb=n=>n<1048576?(n/1024).toFixed(0)+' KB':(n/1048576).toFixed(1).replace('.',',')+' MB';
document.head.insertAdjacentHTML('beforeend',`<style>
#thu-vien .lbbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 14px}
#thu-vien .lbbar input[type=search]{flex:1 1 200px;min-width:0;font:inherit;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
#thu-vien .lbtabs{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 12px}
#thu-vien .lbgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
#thu-vien .lbcard{text-align:left;font:inherit;color:inherit;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--bg);cursor:pointer}
#thu-vien .lbcard:hover{border-color:var(--acc)}#thu-vien .lbcard b{display:block;font-size:16px}#thu-vien .lbcard small{color:var(--mut)}
#thu-vien .tag{display:inline-block;font-size:12px;padding:1px 8px;border-radius:99px;background:var(--tint);margin:4px 4px 0 0}
#thu-vien .lbform{display:grid;gap:8px;border:1px solid var(--line);border-radius:16px;padding:14px}
#thu-vien .lbform label{display:grid;gap:3px;font-size:14px;font-weight:600}
#thu-vien .lbform input,#thu-vien .lbform textarea,#thu-vien .lbform select{font:inherit;font-weight:400;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);min-width:0}
#thu-vien .lbform textarea{min-height:140px}
#thu-vien .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}@media(max-width:600px){#thu-vien .row2{grid-template-columns:1fr}}
#thu-vien .atts{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}
#thu-vien .att{border:1px solid var(--line);border-radius:12px;padding:8px;font-size:13.5px;display:grid;gap:6px}
#thu-vien .att img{width:100%;height:120px;object-fit:cover;border-radius:8px;background:var(--tint);cursor:zoom-in}
#thu-vien .att .fn{word-break:break-all}#thu-vien .att .act{display:flex;flex-wrap:wrap;gap:4px}
#thu-vien .att textarea{min-height:90px;font-size:13.5px}
#thu-vien .lbmsg{padding:10px 12px;border-radius:12px;margin:8px 0;font-size:14.5px;border:1px solid var(--line)}
#thu-vien .lbmsg.ok{background:#2c9c6a14;border-color:#2c9c6a66}#thu-vien .lbmsg.warn{background:#e8b7401a;border-color:#e8b74088}#thu-vien .lbmsg.bad{background:#c0392b12;border-color:#c0392b66}
#thu-vien .hist li{margin:4px 0;font-size:14px}#thu-vien table.pv{border-collapse:collapse;font-size:14px}#thu-vien table.pv td{border:1px solid var(--line);padding:4px 10px}
#thu-vien .pend{display:flex;flex-wrap:wrap;gap:6px}#thu-vien .pend span{font-size:13px;padding:3px 8px;border-radius:99px;background:var(--tint)}
</style>`);
V.innerHTML=`<div class="vh"><h1>Thư viện của bạn</h1><p>Lưu tài liệu, ảnh chụp bài, đề cương… ngay trên trình duyệt (IndexedDB). Mỗi lần sửa nội dung tạo một phiên bản mới; xóa thì vào Thùng rác trước. Nhớ thỉnh thoảng <b>xuất bản sao lưu</b>.</p></div>
<div id="lbwarn"></div>
<div class="lbbar"><button type="button" class="btn" data-lb="new">＋ Tài liệu mới</button><button type="button" class="btn ghost" data-lb="import">⬆ Nhập tệp</button><input type="file" id="lbfile" multiple accept="image/*,application/pdf,text/plain,.md" hidden><input type="search" id="lbq" placeholder="Tìm trong thư viện (không cần dấu)…" aria-label="Tìm trong thư viện"></div>
<div class="lbtabs" role="tablist"><button type="button" class="chip on" data-tab="docs">Tài liệu</button><button type="button" class="chip" data-tab="trash">Thùng rác</button><button type="button" class="chip" data-tab="orph">Ghi chú mồ côi</button><button type="button" class="chip" data-tab="backup">Sao lưu & bộ nhớ</button></div>
<div id="lbmain"><p class="note">Đang mở kho dữ liệu…</p></div>`;
let db=null,L=null,tab='docs',cur=null,pending=[],objUrls=[];
const main=()=>$('#lbmain');
const say=(h,c='ok',where)=>{const el=where||$('#lbmsg');if(el)el.innerHTML=h?`<div class="lbmsg ${c}">${h}</div>`:''};
const freeUrls=()=>{objUrls.forEach(u=>URL.revokeObjectURL(u));objUrls=[]};
const blobUrl=async id=>{const b=await L.getBlob(db,id);if(!b)return'';const u=URL.createObjectURL(b);objUrls.push(u);return u};
async function count(){const n=(await L.listDocuments(db)).length;const a=document.querySelector('#tabs a[data-v="thu-vien"]');if(a){let s=a.querySelector('small');if(!s){s=document.createElement('small');a.appendChild(s)}s.textContent=n||''}}
async function warnings(){const W=[];const st=await g.L2OCR.stale(db);if(st.length)W.push(`<div class="lbmsg warn">Có ${st.length} lần nhận dạng chữ (OCR) bị gián đoạn. ${st.map(j=>`<button class="btn sm" type="button" data-ocr-retry="${j.id}">Chạy lại</button> <button class="btn sm ghost" type="button" data-ocr-cancel="${j.id}">Hủy</button>`).join(' ')}</div>`);
 const o=(await L.orphans(db)).length;if(o)W.push(`<div class="lbmsg warn">${o} ghi chú có tài liệu nguồn đã bị xóa. <button class="btn sm ghost" type="button" data-tab="orph">Xem và xử lí</button></div>`);
 const diag=await g.L2DB.diagnose(db);const nd=diag.attachmentsWithoutBlob.length+diag.blobsWithoutAttachment.length+diag.versionsWithoutDocument.length;if(nd)W.push(`<div class="lbmsg bad">Kiểm tra dữ liệu phát hiện ${nd} tham chiếu hỏng (chưa sửa tự động). Hãy xuất bản sao lưu trước khi làm gì thêm.</div>`);
 $('#lbwarn').innerHTML=W.join('')}
/* ---------- danh sách ---------- */
async function showDocs(){freeUrls();cur=null;const q=$('#lbq').value;const D=await L.listDocuments(db,{q});const vs=new Map((await db.documentVersions.toArray()).map(v=>[v.id,v]));
 main().innerHTML=`<div id="lbmsg"></div>${D.length?`<div class="lbgrid">${D.map(d=>{const v=vs.get(d.currentVersionId)||{};return`<button type="button" class="lbcard" data-open="${d.id}"><b>${esc(d.title)}</b><small>${esc(d.subject||'Chưa phân môn')} · phiên bản ${v.versionNumber||1} · ${(v.attachmentIds||[]).length} tệp · ${dt(d.updatedAt)}</small><div>${(d.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></button>`}).join('')}</div>`:`<p class="note">${q?'Không có tài liệu khớp.':'Chưa có tài liệu nào. Bấm “＋ Tài liệu mới”, “Nhập tệp”, hoặc dán ảnh (Ctrl+V) vào trang này.'}</p>`}`}
/* ---------- tạo mới ---------- */
function showNew(files=[]){freeUrls();cur=null;pending=files;const t=files[0]?files[0].name.replace(/\.[^.]+$/,''):'';
 main().innerHTML=`<div class="lbform"><h2 style="margin:0">Tài liệu mới</h2><label>Tiêu đề *<input id="f-title" value="${esc(t)}" maxlength="200" required></label>
 <div class="row2"><label>Môn<select id="f-sub"><option value="">—</option>${['Toán','Ngữ văn','KHTN','Lịch sử và Địa lí','Tiếng Anh','Khác'].map(x=>`<option>${x}</option>`).join('')}</select></label><label>Thẻ (cách nhau bởi dấu phẩy)<input id="f-tags" placeholder="ôn thi, cuối kì"></label></div>
 <label>Mô tả<input id="f-desc" maxlength="300"></label><label>Nội dung<textarea id="f-text" placeholder="Gõ hoặc dán nội dung; có thể để trống nếu chỉ lưu ảnh/tệp."></textarea></label>
 <div><button type="button" class="btn sm ghost" data-lb="pick">📎 Đính kèm tệp</button> <span class="note">hoặc dán ảnh (Ctrl+V)</span><div class="pend" id="pend"></div></div>
 <div id="lbmsg"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-lb="create">Lưu tài liệu</button><button type="button" class="btn ghost" data-tab="docs">Hủy</button></div></div>`;drawPending()}
function drawPending(){const p=$('#pend');if(p)p.innerHTML=pending.map((f,i)=>`<span>${esc(f.name)} · ${kb(f.size)} <button type="button" class="btn sm ghost" data-unpend="${i}" aria-label="Bỏ tệp">✕</button></span>`).join('')}
const asFile=f=>({name:f.name||'anh-dan.png',type:f.type,blob:f});
async function create(allowDuplicate=false){const title=$('#f-title').value;try{const r=await L.createDocument(db,{title,subject:$('#f-sub').value,tags:$('#f-tags').value,description:$('#f-desc').value,text:$('#f-text').value,files:pending.map(asFile),allowDuplicate});pending=[];await count();showDoc(r.doc.id,`Đã lưu “${esc(r.doc.title)}”.`)}
 catch(e){if(e.code==='duplicate')return dupBox(e,'create');say(esc(e.code?e.message:(g.L2DB.classify(e)==='quota'?'Bộ nhớ trình duyệt đã đầy. Hãy xuất sao lưu rồi xóa bớt tài liệu cũ.':'Không lưu được: '+e.message)),'bad')}}
async function dupBox(e,ctx){const owners=await Promise.all(e.dups.map(async a=>{const d=a.ownerType==='document'?await db.documents.get(a.ownerId):null;return d?`tài liệu <b>${esc(d.title)}</b>`:a.ownerKind==='lesson-photo'?`ảnh của bài ${esc(a.ownerId)}`:esc(a.fileName)}));
 const docOwner=e.dups.find(a=>a.ownerType==='document');
 say(`Tệp <b>${esc(e.file)}</b> giống hệt (cùng SHA-256) với tệp đã có trong ${owners.join(', ')}. Bạn muốn:<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn sm" data-dup="skip" data-f="${esc(e.file)}">Bỏ qua tệp này</button><button type="button" class="btn sm ghost" data-dup="copy" data-ctx="${ctx}">Vẫn thêm (bản sao có chủ ý)</button>${docOwner&&ctx==='create'?`<button type="button" class="btn sm ghost" data-dup="version" data-doc="${docOwner.ownerId}">Lưu nội dung này thành phiên bản mới của tài liệu cũ</button>`:''}${docOwner?`<button type="button" class="btn sm ghost" data-open="${docOwner.ownerId}">Mở tài liệu đã có</button>`:''}</div>`,'warn')}
/* ---------- chi tiết ---------- */
async function showDoc(id,note=''){freeUrls();const r=await L.getDocument(db,id);if(!r)return showDocs();cur=id;pending=[];const {doc,version}=r;
 const atts=(await db.attachments.bulkGet(version.attachmentIds)).filter(Boolean);const H=await L.history(db,id);const notes=(await db.notes.where('documentId').equals(id).toArray()).filter(n=>n.status!=='deleted');
 const jobs=await db.jobs.toArray();
 const attHTML=await Promise.all(atts.map(async a=>{const img=/^image\//.test(a.mimeType);const u=await blobUrl(a.id);const j=jobs.filter(x=>x.attachmentId===a.id).sort((x,y)=>y.updatedAt.localeCompare(x.updatedAt))[0];
  return`<div class="att" data-att="${a.id}">${img?`<img src="${esc(u)}" alt="${esc(a.fileName)}" data-zoom>`:`<a href="${esc(u)}" target="_blank" rel="noopener" download="${esc(a.fileName)}">📄 Mở tệp</a>`}<span class="fn">${esc(a.fileName)} · ${kb(a.sizeBytes)}</span>
  <div class="act">${img?`<button type="button" class="btn sm ghost" data-ocr="${a.id}">🔤 Nhận dạng chữ</button>`:''}<button type="button" class="btn sm ghost" data-unatt="${a.id}">Gỡ khỏi tài liệu</button></div>
  ${j&&j.status!=='completed'?`<span class="note">OCR: ${{pending:'đang chờ',processing:'đang chạy…',failed:'lỗi – '+esc(j.error||'')}[j.status]||j.status}</span>`:''}
  ${a.ocr?`<label style="font-size:13px">Chữ nhận dạng (${esc(a.ocr.engine)}${a.ocr.confidence!=null?', độ tin '+Math.round(a.ocr.confidence)+' %':''}${a.ocr.edited?', đã sửa tay':''}) – <i>dữ liệu máy đọc, có thể sai</i><textarea data-ocrtext="${a.id}">${esc(a.ocr.text)}</textarea></label><div class="act"><button type="button" class="btn sm ghost" data-ocrsave="${a.id}">Lưu sửa</button><button type="button" class="btn sm ghost" data-ocrins="${a.id}">Chèn vào nội dung</button></div>`:''}</div>`}));
 main().innerHTML=`<p><button type="button" class="btn sm ghost" data-tab="docs">← Tất cả tài liệu</button></p><div id="lbmsg">${note?`<div class="lbmsg ok">${note}</div>`:''}</div>
 <div class="lbform"><label>Tiêu đề *<input id="f-title" value="${esc(doc.title)}" maxlength="200"></label>
 <div class="row2"><label>Môn<input id="f-sub" value="${esc(doc.subject)}"></label><label>Thẻ<input id="f-tags" value="${esc((doc.tags||[]).join(', '))}"></label></div>
 <label>Mô tả<input id="f-desc" value="${esc(doc.description)}"></label><label>Nội dung (phiên bản ${version.versionNumber})<textarea id="f-text">${esc(version.textContent)}</textarea></label>
 <label>Ghi chú thay đổi (tùy chọn)<input id="f-change" placeholder="vd: bổ sung câu 5"></label>
 <div><b style="font-size:14px">Tệp đính kèm</b> <button type="button" class="btn sm ghost" data-lb="pick">📎 Thêm tệp</button> <span class="note">hoặc dán ảnh</span><div class="pend" id="pend"></div><div class="atts" style="margin-top:8px">${attHTML.join('')||'<p class="note">Chưa có tệp.</p>'}</div></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-lb="save">Lưu</button><button type="button" class="btn ghost" data-lb="del">🗑 Chuyển vào Thùng rác</button></div></div>
 <h3>Lịch sử phiên bản</h3><ol class="hist">${H.map(v=>`<li><b>Phiên bản ${v.versionNumber}</b> · ${dt(v.createdAt)} · ${v.attachmentIds.length} tệp${v.changeNote?' · '+esc(v.changeNote):''}${v.id===version.id?' <span class="tag">hiện tại</span>':` <button type="button" class="btn sm ghost" data-view="${v.id}">Xem</button> <button type="button" class="btn sm ghost" data-restore="${v.id}">Khôi phục</button>`}<div class="vprev" id="vp-${v.id}"></div></li>`).join('')}</ol>
 <h3>Ghi chú của tài liệu</h3><div id="dnotes">${notes.map(n=>`<div class="lbform" style="margin:6px 0" data-note="${n.id}"><textarea data-notetext="${n.id}" style="min-height:70px">${esc(n.text)}</textarea><div style="display:flex;gap:6px"><button type="button" class="btn sm ghost" data-notesave="${n.id}">Lưu</button><button type="button" class="btn sm ghost" data-notedel="${n.id}">Xóa</button><span class="note">${dt(n.updatedAt)}</span></div></div>`).join('')}</div>
 <div class="lbform"><textarea id="newnote" placeholder="Viết ghi chú cho tài liệu này…" style="min-height:70px"></textarea><div><button type="button" class="btn sm" data-lb="addnote">Thêm ghi chú</button></div></div>`}
async function save(allowDuplicate=false){try{const r=await L.updateDocument(db,cur,{title:$('#f-title').value,subject:$('#f-sub').value,tags:$('#f-tags').value,description:$('#f-desc').value,text:$('#f-text').value,addFiles:pending.map(asFile),changeNote:$('#f-change').value,allowDuplicate});
  showDoc(cur,r.created?`Đã lưu phiên bản ${r.version.versionNumber}.`:'Đã lưu thông tin (nội dung không đổi nên không tạo phiên bản mới).');count()}
 catch(e){if(e.code==='duplicate')return dupBox(e,'save');say(esc(e.code?e.message:(g.L2DB.classify(e)==='quota'?'Bộ nhớ trình duyệt đã đầy – chưa lưu.':'Không lưu được: '+e.message)),'bad')}}
/* ---------- thùng rác ---------- */
async function showTrash(){freeUrls();cur=null;const D=await L.listDocuments(db,{status:'deleted'});const P=(await db.attachments.toArray()).filter(a=>a.status==='deleted');
 main().innerHTML=`<div id="lbmsg"></div><h3>Tài liệu đã xóa (${D.length})</h3>${D.length?D.map(d=>`<div class="lbmsg" data-trash="${d.id}"><b>${esc(d.title)}</b> · xóa lúc ${dt(d.deletedAt)} <span style="display:inline-flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" data-undel="${d.id}">Khôi phục</button><button type="button" class="btn sm ghost" data-hard="${d.id}">Xóa vĩnh viễn…</button></span><div class="hardq"></div></div>`).join(''):'<p class="note">Trống.</p>'}
 <h3>Ảnh theo bài đã xóa (${P.length})</h3>${P.length?`<div class="atts">${(await Promise.all(P.map(async a=>`<div class="att"><img src="${esc(await blobUrl(a.id))}" alt="" data-zoom><span class="fn">Bài ${esc(a.ownerId)}</span><div class="act"><button type="button" class="btn sm" data-unphoto="${a.id}">Khôi phục</button></div></div>`))).join('')}</div>`:'<p class="note">Trống.</p>'}`}
/* ---------- mồ côi ---------- */
async function showOrph(){freeUrls();cur=null;const O=await L.orphans(db);const D=await L.listDocuments(db);
 main().innerHTML=`<div id="lbmsg"></div><p class="note">Ghi chú có tài liệu nguồn đã bị xóa. Trang không tự xóa chúng – bạn chọn cách xử lí.</p>${O.length?O.map(n=>`<div class="lbform" style="margin:8px 0"><div><b>${esc(n.title||'Ghi chú')}</b> <span class="note">nguồn cũ: ${esc(n.orphanTitle||'(tài liệu đã xóa)')}</span></div><div style="white-space:pre-wrap;font-size:14px">${esc(n.text).slice(0,400)}</div>
 <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><button type="button" class="btn sm ghost" data-keep="${n.id}">Giữ thành ghi chú riêng</button><select data-relsel="${n.id}"><option value="">Gắn vào tài liệu…</option>${D.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join('')}</select><button type="button" class="btn sm ghost" data-relink="${n.id}">Gắn lại</button><button type="button" class="btn sm ghost" data-notedel="${n.id}">Xóa ghi chú</button></div></div>`).join(''):'<p class="note">Không có ghi chú mồ côi.</p>'}`}
/* ---------- sao lưu & bộ nhớ ---------- */
let staged=null;
async function showBackup(){freeUrls();cur=null;staged=null;let est='',pers='';try{const e=await navigator.storage.estimate();est=`Trang đang dùng khoảng <b>${kb(e.usage||0)}</b> trên hạn mức ~${kb(e.quota||0)} của trình duyệt.`}catch(_){}
 try{pers=navigator.storage&&navigator.storage.persisted?((await navigator.storage.persisted())?'Trình duyệt đã đồng ý giữ dữ liệu lâu dài.':'Trình duyệt có thể tự xóa dữ liệu khi thiếu bộ nhớ.'):''}catch(_){}
 const legacy=localStorage.getItem('tlht-pics')||'';
 main().innerHTML=`<div id="lbmsg"></div><div class="lbform"><h3 style="margin:0">Xuất bản sao lưu</h3><p class="note" style="margin:0">Tạo tệp <code>.l2backup</code> (ZIP) gồm tài liệu, phiên bản, ghi chú, bài làm và tệp gốc. Mỗi tệp được kiểm tra SHA-256 trước khi đóng gói.</p><div><button type="button" class="btn" data-lb="export">⬇ Xuất sao lưu</button> <span class="note" id="expst"></span></div></div>
 <div class="lbform" style="margin-top:12px"><h3 style="margin:0">Nhập bản sao lưu</h3><p class="note" style="margin:0">Tệp được kiểm tra toàn bộ (đường dẫn, kích thước, SHA-256, phiên bản dữ liệu) trước khi ghi. Nếu có lỗi, dữ liệu hiện tại giữ nguyên.</p><div><input type="file" id="bkfile" accept=".l2backup,.zip"></div><div id="bkprev"></div></div>
 <div class="lbform" style="margin-top:12px"><h3 style="margin:0">Bộ nhớ</h3><p style="margin:0">${est} ${pers}</p>${navigator.storage&&navigator.storage.persist?'<div><button type="button" class="btn sm ghost" data-lb="persist">Xin trình duyệt giữ dữ liệu lâu dài</button></div>':''}
 ${legacy.length>2?`<p style="margin:6px 0 0">Ảnh cũ dạng Base64 vẫn còn trong localStorage (${kb(legacy.length)}). <button type="button" class="btn sm ghost" data-lb="cleanlegacy">Kiểm tra và dọn bản cũ…</button></p><div id="cleanq"></div>`:''}</div>`}
async function doExport(){const st=$('#expst');st.textContent='Đang đóng gói…';try{const {bytes,manifest}=await g.L2BackupIO.exportBackup(db,{onProgress:(i,n)=>st.textContent=`Đang đóng gói tệp ${i}/${n}…`});
 const blob=new Blob([bytes],{type:'application/zip'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`so-on-tap-${new Date().toISOString().slice(0,10)}.l2backup`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
 await db.appMeta.put({key:'backup:last',value:{at:new Date().toISOString(),bytes:bytes.length}});st.textContent=`Xong: ${kb(bytes.length)}, ${Object.values(manifest.recordCounts).reduce((x,y)=>x+y,0)} bản ghi, ${manifest.attachments.length} tệp.`}catch(e){st.textContent='';say('Không xuất được: '+esc(e.message),'bad')}}
async function preview(file){const P=$('#bkprev');P.innerHTML='<p class="note">Đang kiểm tra…</p>';staged=null;const r=await g.L2BackupIO.readBackup(new Uint8Array(await file.arrayBuffer()),db);
 if(!r.ok){P.innerHTML=`<div class="lbmsg bad"><b>Không nhập được – dữ liệu hiện tại không bị thay đổi.</b><ul>${r.errors.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div>`;return}staged=r;
 P.innerHTML=`<div class="lbmsg ok">Bản sao lưu hợp lệ, tạo lúc ${dt(r.manifest.createdAt)}.</div><table class="pv">${Object.entries(r.summary).filter(([,n])=>n).map(([k,n])=>`<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('')}</table>${r.warnings.length?`<p class="note">${r.warnings.map(esc).join('; ')}</p>`:''}
 <fieldset style="border:1px solid var(--line);border-radius:10px;margin-top:8px"><legend>Cách nhập</legend><label><input type="radio" name="bkm" value="merge" checked> Gộp: chỉ thêm những gì chưa có, giữ nguyên dữ liệu hiện tại</label><br><label><input type="radio" name="bkm" value="replace"> Thay thế: xóa toàn bộ dữ liệu trong IndexedDB rồi khôi phục từ tệp</label><br><label id="bkcf" hidden><input type="checkbox" id="bkok"> Tôi hiểu dữ liệu hiện tại sẽ bị thay bằng bản sao lưu</label></fieldset>
 <div style="margin-top:8px"><button type="button" class="btn" data-lb="apply">Áp dụng</button></div>`}
async function apply(){if(!staged)return;const mode=(V.querySelector('[name=bkm]:checked')||{}).value||'merge';if(mode==='replace'&&!$('#bkok').checked)return say('Hãy tick xác nhận trước khi thay thế toàn bộ dữ liệu.','warn');
 try{const r=await g.L2BackupIO.applyBackup(db,staged,{mode,confirmReplace:mode==='replace'});
  // đưa ghi chú + bài làm về giao diện cũ (vẫn đọc localStorage)
  const n=await db.notes.get('legacy:ghi-chu');if(n&&(mode==='replace'||!localStorage.getItem('tlht-notes'))){localStorage.setItem('tlht-notes',n.text);const t=document.getElementById('notes');if(t)t.value=n.text}
  const A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}');for(const a of await db.answers.toArray())if(mode==='replace'||!(a.key in A))A[a.key]=a.text;localStorage.setItem('tlht-nvans',JSON.stringify(A));
  say(`Đã nhập: ${Object.entries(r.added).filter(([,n])=>n).map(([k,n])=>`${n} ${esc(k)}`).join(', ')||'không có gì mới'}${Object.values(r.skipped).some(Boolean)?` · bỏ qua ${Object.values(r.skipped).reduce((x,y)=>x+y,0)} bản ghi đã có`:''}. Tải lại trang để mọi mục cập nhật.`,'ok');staged=null;$('#bkprev').innerHTML='';count();g.L2Photos&&document.querySelectorAll('[data-th]').forEach(b=>g.L2Photos.draw(b.dataset.th))}
 catch(e){say('Nhập thất bại, dữ liệu hiện tại giữ nguyên: '+esc(g.L2DB.classify(e)==='quota'?'bộ nhớ đầy':e.message),'bad')}}
async function checkLegacy(){const q=$('#cleanq');let pics;try{pics=JSON.parse(localStorage.getItem('tlht-pics')||'{}')}catch(e){return q.innerHTML='<div class="lbmsg bad">Dữ liệu cũ không đọc được – không dọn.</div>'}
 let tot=0,ok=0;for(const [o,L2] of Object.entries(pics))for(const u of L2||[]){tot++;const p=g.L2Hash.parseDataURL(u);if(!p)continue;const h=await g.L2Hash.sha256Hex(p.bytes);const a=await db.attachments.where('sha256').equals(h).filter(x=>x.ownerId===o).first();if(a&&(await L.getBlob(db,a.id)))ok++}
 q.innerHTML=ok===tot?`<div class="lbmsg ok">Cả ${tot} ảnh cũ đều đã có bản sao kiểm chứng (cùng SHA-256) trong IndexedDB. <button type="button" class="btn sm" data-lb="cleanyes">Xóa bản cũ trong localStorage</button></div>`:`<div class="lbmsg warn">Mới có ${ok}/${tot} ảnh cũ được sao. Chưa dọn để tránh mất ảnh.</div>`}
/* ---------- sự kiện ---------- */
V.addEventListener('click',async e=>{const t=e.target;const B=s=>t.closest(s);let b;
 if((b=B('[data-tab]'))){tab=b.dataset.tab;$$('.lbtabs .chip').forEach(x=>x.classList.toggle('on',x.dataset.tab===tab));return({docs:showDocs,trash:showTrash,orph:showOrph,backup:showBackup}[tab]||showDocs)()}
 if((b=B('[data-open]')))return showDoc(b.dataset.open);
 if((b=B('[data-lb]'))){const a=b.dataset.lb;
  if(a==='new')return showNew();if(a==='import')return $('#lbfile').click();if(a==='pick'){$('#lbfile').dataset.into='1';return $('#lbfile').click()}
  if(a==='create')return create();if(a==='save')return save();if(a==='del'){await L.softDelete(db,cur);await count();await warnings();tab='docs';$$('.lbtabs .chip').forEach(x=>x.classList.toggle('on',x.dataset.tab==='docs'));await showDocs();return say('Đã chuyển vào Thùng rác (khôi phục được). Ghi chú gắn kèm được giữ lại.','ok')}
  if(a==='addnote'){const v=$('#newnote').value.trim();if(!v)return;await L.addNote(db,{documentId:cur,text:v,title:'Ghi chú'});return showDoc(cur,'Đã thêm ghi chú.')}
  if(a==='export')return doExport();if(a==='apply')return apply();
  if(a==='persist'){const ok=await navigator.storage.persist();return say(ok?'Trình duyệt đã đồng ý giữ dữ liệu lâu dài (vẫn nên sao lưu định kì).':'Trình duyệt chưa đồng ý – hãy xuất sao lưu thường xuyên.',ok?'ok':'warn')}
  if(a==='cleanlegacy')return checkLegacy();if(a==='cleanyes'){localStorage.removeItem('tlht-pics');return showBackup().then(()=>say('Đã dọn ảnh Base64 cũ trong localStorage. Ảnh vẫn còn trong IndexedDB.','ok'))}}
 if((b=B('[data-unpend]'))){pending.splice(+b.dataset.unpend,1);return drawPending()}
 if((b=B('[data-dup]'))){const k=b.dataset.dup;if(k==='skip'){pending=pending.filter(f=>f.name!==b.dataset.f);drawPending();say('');return cur?save():create()}
  if(k==='copy')return b.dataset.ctx==='save'?save(true):create(true);
  if(k==='version'){const id=b.dataset.doc;const tx=$('#f-text').value;const r=await L.updateDocument(db,id,{text:tx||undefined,changeNote:'Nhập lại từ tệp trùng'}).catch(x=>({err:x}));if(r.err)return say(esc(r.err.message),'bad');pending=[];return showDoc(id,r.created?`Đã lưu thành phiên bản ${r.version.versionNumber} của tài liệu cũ.`:'Nội dung giống phiên bản hiện tại – không tạo phiên bản mới.')}}
 if((b=B('[data-view]'))){const v=await db.documentVersions.get(b.dataset.view);const el=$('#vp-'+v.id);el.innerHTML=el.innerHTML?'':`<pre style="white-space:pre-wrap;background:var(--tint);padding:8px;border-radius:8px;font:inherit;font-size:14px">${esc(v.textContent||'(không có chữ)')}</pre>`;return}
 if((b=B('[data-restore]'))){const r=await L.restoreVersion(db,cur,b.dataset.restore);return showDoc(cur,r.created?`Đã khôi phục thành phiên bản ${r.version.versionNumber} (bản cũ vẫn giữ trong lịch sử).`:'Phiên bản này giống bản hiện tại.')}
 if((b=B('[data-unatt]'))){const r=await L.updateDocument(db,cur,{removeAttachmentIds:[b.dataset.unatt],changeNote:'Gỡ tệp'});return showDoc(cur,`Đã gỡ tệp – phiên bản ${r.version.versionNumber}. Tệp vẫn còn trong phiên bản cũ.`)}
 if((b=B('[data-ocr]'))||(b=B('[data-ocr-retry]'))){const retry=b.dataset.ocrRetry;const box=b.closest('.att');try{const j=retry?{id:retry}:await g.L2OCR.enqueue(db,b.dataset.ocr);if(box)box.querySelector('.act').insertAdjacentHTML('afterend','<span class="note ocrp">Đang tải công cụ OCR và nhận dạng… (lần đầu cần tải vài MB)</span>');
   await g.L2OCR.run(db,j.id,{onProgress:p=>{const s=box&&box.querySelector('.ocrp');if(s)s.textContent=`Đang nhận dạng… ${Math.round(p*100)} %`}});}catch(err){say('Nhận dạng chữ thất bại: '+esc(err.message)+' Bạn có thể bấm lại sau.','bad')}warnings();return cur?showDoc(cur):null}
 if((b=B('[data-ocr-cancel]'))){await g.L2OCR.cancel(db,b.dataset.ocrCancel);return warnings()}
 if((b=B('[data-ocrsave]'))){await g.L2OCR.saveCorrection(db,b.dataset.ocrsave,$(`[data-ocrtext="${b.dataset.ocrsave}"]`).value);return say('Đã lưu bản sửa (giữ cả bản máy đọc gốc).','ok')}
 if((b=B('[data-ocrins]'))){const tx=$(`[data-ocrtext="${b.dataset.ocrins}"]`).value;const f=$('#f-text');f.value=(f.value?f.value+'\n\n':'')+'[Chữ nhận dạng từ ảnh – có thể sai]\n'+tx;f.focus();return say('Đã chèn vào ô nội dung. Bấm “Lưu” để tạo phiên bản mới.','ok')}
 if((b=B('[data-notesave]'))){await L.updateNote(db,b.dataset.notesave,{text:$(`[data-notetext="${b.dataset.notesave}"]`).value});return say('Đã lưu ghi chú.','ok')}
 if((b=B('[data-notedel]'))){await L.deleteNote(db,b.dataset.notedel);await warnings();return cur?showDoc(cur,'Đã xóa ghi chú.'):showOrph()}
 if((b=B('[data-keep]'))){await L.keepIndependent(db,b.dataset.keep);await warnings();return showOrph()}
 if((b=B('[data-relink]'))){const v=$(`[data-relsel="${b.dataset.relink}"]`).value;if(!v)return say('Chọn tài liệu để gắn.','warn');await L.relinkNote(db,b.dataset.relink,v);await warnings();return showOrph()}
 if((b=B('[data-undel]'))){await L.restoreDocument(db,b.dataset.undel);await count();await warnings();return showTrash()}
 if((b=B('[data-unphoto]'))){await db.attachments.update(b.dataset.unphoto,{status:'active',deletedAt:null});const a=await db.attachments.get(b.dataset.unphoto);g.L2Photos&&g.L2Photos.draw(a.ownerId);return showTrash()}
 if((b=B('[data-hard]'))){const id=b.dataset.hard;const nv=(await L.history(db,id)).length,na=(await db.attachments.where('ownerId').equals(id).toArray()).length,nn=(await db.notes.where('documentId').equals(id).toArray()).length;
  b.closest('[data-trash]').querySelector('.hardq').innerHTML=`<div class="lbmsg bad">Xóa vĩnh viễn ${nv} phiên bản và ${na} tệp; không hoàn tác được.${nn?` ${nn} ghi chú gắn kèm sẽ được giữ lại thành ghi chú mồ côi.`:''} <button type="button" class="btn sm" data-hardyes="${id}">Xóa vĩnh viễn</button></div>`;return}
 if((b=B('[data-hardyes]'))){await L.hardDelete(db,b.dataset.hardyes,{confirm:true});await warnings();return showTrash()}
 if((b=B('[data-zoom]'))){const z=document.getElementById('zimg'),zz=document.getElementById('zoom');if(z&&zz){z.src=b.src;zz.classList.add('on')}}
});
V.addEventListener('change',e=>{if(e.target.name==='bkm'){$('#bkcf').hidden=e.target.value!=='replace';return}if(e.target.id==='bkfile'&&e.target.files[0])return preview(e.target.files[0]);
 if(e.target.id==='lbfile'){const fs=[...e.target.files];const into=e.target.dataset.into;e.target.value='';delete e.target.dataset.into;if(!fs.length)return;if(into&&$('#pend')){pending.push(...fs);drawPending()}else showNew(fs)}});
let tq=0;V.addEventListener('input',e=>{if(e.target.id==='lbq'){clearTimeout(tq);tq=setTimeout(()=>{tab='docs';$$('.lbtabs .chip').forEach(x=>x.classList.toggle('on',x.dataset.tab==='docs'));showDocs()},200)}});
document.addEventListener('paste',e=>{if(!V.classList.contains('on'))return;const fs=[...(e.clipboardData&&e.clipboardData.files||[])].filter(f=>/^image\//.test(f.type));if(!fs.length)return;e.preventDefault();
 const named=fs.map((f,i)=>new File([f],`anh-dan-${new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')}-${i+1}.${(f.type.split('/')[1]||'png').replace('jpeg','jpg')}`,{type:f.type}));
 if($('#pend')){pending.push(...named);drawPending()}else showNew(named)});
(g.L2Ready||Promise.resolve(null)).then(async d=>{if(!d||!g.L2Library){main().innerHTML='<div class="lbmsg warn">Trình duyệt này không cho dùng IndexedDB (ví dụ chế độ ẩn danh nghiêm ngặt), nên chưa dùng được Thư viện. Các phần khác của trang vẫn chạy bình thường.</div>';return}
 db=d;L=g.L2Library;await count();await warnings();showDocs()});
g.L2LibraryUI={showDoc,showDocs};
})(globalThis);
