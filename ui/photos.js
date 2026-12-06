/* Learning 2.0 – Phase 2: “Ảnh của bạn” theo bài đọc/ghi IndexedDB (Blob gốc, không Base64, không nén mất ảnh gốc).
   Nếu IndexedDB không dùng được, giao diện cũ (localStorage) vẫn chạy như trước. */
(function(g){'use strict';
const $=(s,r=document)=>r.querySelector(s);
let owner=null,db=null;const urls=new Map();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function list(id){return(await db.attachments.where('ownerId').equals(id).toArray()).filter(a=>a.ownerKind==='lesson-photo'&&a.status!=='deleted').sort((a,b)=>a.createdAt.localeCompare(b.createdAt))}
async function url(a){if(urls.has(a.id))return urls.get(a.id);const b=await g.L2Library.getBlob(db,a.id);const u=b?URL.createObjectURL(b):'';urls.set(a.id,u);return u}
async function draw(id){const box=document.querySelector(`[data-th="${CSS.escape(id)}"]`);if(!box)return;const L=await list(id);
 const parts=await Promise.all(L.map(async(a,i)=>`<figure><img src="${esc(await url(a))}" alt="Ảnh ${i+1}"><button type="button" data-rm2="${esc(a.id)}" aria-label="Xoá ảnh">Xoá</button></figure>`));
 box.innerHTML=parts.join('');box.dataset.idb='1'}
function msg(id,t){const box=document.querySelector(`[data-th="${CSS.escape(id)}"]`);if(!box)return;let p=box.nextElementSibling;if(!p||!p.classList.contains('l2pmsg')){p=document.createElement('p');p.className='note l2pmsg';box.after(p)}p.textContent=t}
g.L2Ready&&g.L2Ready.then(async d=>{if(!d||!g.L2Library)return;db=d;
 for(const box of document.querySelectorAll('[data-th]'))await draw(box.dataset.th);
 // bắt sự kiện trước mã cũ (pha capture ở document)
 document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a&&document.querySelector(`[data-th="${CSS.escape(a.dataset.add)}"]`))owner=a.dataset.add},true);
 document.addEventListener('change',async e=>{if(e.target.id!=='pin'||!owner)return;e.stopImmediatePropagation();const id=owner,files=[...e.target.files];e.target.value='';let ok=0,dup=0,bad=[];
  for(const f of files){try{const x=await g.L2Library.inspectFile(db,{name:f.name,type:f.type,blob:f});if(x.dups.some(a=>a.ownerId===id)){dup++;continue}
    await g.L2Library.putAttachment(db,{ownerType:'other',ownerId:id,ownerKind:'lesson-photo',file:{name:f.name,type:f.type},bytes:x.bytes,sha:x.sha});ok++}
   catch(err){bad.push(`${f.name}: ${g.L2DB.classify(err)==='quota'?'bộ nhớ trình duyệt đã đầy':err.message}`)}}
  await draw(id);msg(id,[ok?`Đã lưu ${ok} ảnh (bản gốc).`:'',dup?`${dup} ảnh đã có, bỏ qua.`:'',bad.length?'Không lưu được: '+bad.join('; '):''].filter(Boolean).join(' '))},true);
 document.addEventListener('click',async e=>{const r=e.target.closest('[data-rm2]');if(!r)return;const box=r.closest('[data-th]');const id=r.dataset.rm2;
  await db.attachments.update(id,{status:'deleted',deletedAt:new Date().toISOString()});
  // gỡ luôn bản cũ trong localStorage (nếu có) để giao diện cũ không hiện lại ảnh đã xóa
  try{const a=await db.attachments.get(id);const pics=JSON.parse(localStorage.getItem('tlht-pics')||'{}');const L=pics[a.ownerId]||[];const keep=[];for(const u of L){const p=g.L2Hash.parseDataURL(u);if(p&&await g.L2Hash.sha256Hex(p.bytes)===a.sha256)continue;keep.push(u)}if(keep.length!==L.length){pics[a.ownerId]=keep;localStorage.setItem('tlht-pics',JSON.stringify(pics))}}catch(_){}
  await draw(box.dataset.th);msg(box.dataset.th,'Đã chuyển ảnh vào Thùng rác (khôi phục được trong Thư viện).')});
 g.L2Photos={draw};
});
})(globalThis);
