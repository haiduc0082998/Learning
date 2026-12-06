/* Learning 2.0 – DocumentService (mục 4, 6): tài liệu, phiên bản, tệp đính kèm, trùng lặp, xóa mềm, mồ côi.
   Mọi hàm nhận db (Dexie) làm tham số đầu để kiểm thử được bằng fake-indexeddb. */
(function(g){'use strict';
const {uuid,now}=g.L2DB,{sha256Hex,toBytes}=g.L2Hash,{normalize}=g.L2Text;
const MAX_BYTES=25*1024*1024;
const ALLOWED=/^(image\/(png|jpe?g|webp|gif|bmp)|application\/pdf|text\/plain|text\/markdown)$/;
class L2Error extends Error{constructor(code,msg){super(msg);this.code=code}}
const tagsOf=t=>[...new Set((Array.isArray(t)?t:String(t||'').split(',')).map(x=>String(x).trim()).filter(Boolean))].slice(0,20);
async function bytesOf(f){if(f.bytes)return toBytes(f.bytes);if(f.blob)return new Uint8Array(await f.blob.arrayBuffer());throw new L2Error('bad_file','Tệp không đọc được')}
async function contentHash(text,shas){return sha256Hex(normalize(text||'')+'\n'+[...shas].sort().join(','))}
function validateFile(f,bytes){if(!f.name||String(f.name).length>200)throw new L2Error('bad_name','Tên tệp không hợp lệ');if(!ALLOWED.test(f.type||''))throw new L2Error('bad_type',`Chưa hỗ trợ loại tệp “${f.type||'không rõ'}”. Dùng ảnh, PDF hoặc văn bản.`);if(bytes.length>MAX_BYTES)throw new L2Error('too_big','Tệp lớn hơn 25 MB.');if(!bytes.length)throw new L2Error('empty','Tệp rỗng.')}
/* kiểm tra trước khi nhập: hash + danh sách bản trùng (mục 6.2) */
async function inspectFile(db,f){const bytes=await bytesOf(f);validateFile(f,bytes);const sha=await sha256Hex(bytes);
 const dups=(await db.attachments.where('sha256').equals(sha).toArray()).filter(a=>a.status!=='deleted');return{bytes,sha,dups}}
async function putAttachment(db,{ownerType,ownerId,ownerKind,file,bytes,sha,origin}){const id=uuid(),blob=new Blob([bytes],{type:file.type});
 const meta={id,ownerType,ownerId,ownerKind:ownerKind||null,fileName:String(file.name).slice(0,200),mimeType:file.type,sizeBytes:bytes.length,sha256:sha,createdAt:now(),storageKey:id,status:'active',origin:origin||'upload'};
 await db.transaction('rw',db.attachments,db.attachmentBlobs,async()=>{await db.attachments.add(meta);await db.attachmentBlobs.add({attachmentId:id,blob})});return meta}
async function getBlob(db,id){const r=await db.attachmentBlobs.get(id);return r?r.blob:null}
/* ---------- tài liệu ---------- */
async function createDocument(db,{title,description,subject,tags,text,files,changeNote,allowDuplicate}={}){
 if(!String(title||'').trim())throw new L2Error('no_title','Tài liệu cần có tiêu đề.');
 const prepared=[];for(const f of files||[]){const x=await inspectFile(db,f);if(x.dups.length&&!allowDuplicate)throw Object.assign(new L2Error('duplicate','Tệp đã có trong thư viện.'),{file:f.name,dups:x.dups,sha:x.sha});prepared.push([f,x])}
 const t=now(),docId=uuid(),verId=uuid();const attIds=[];const ch=await contentHash(text,prepared.map(([,x])=>x.sha));// tính trước: không chờ crypto bên trong giao dịch IndexedDB
 await db.transaction('rw',[db.documents,db.documentVersions,db.attachments,db.attachmentBlobs],async()=>{
  for(const [f,x] of prepared){const m=await putAttachment(db,{ownerType:'document',ownerId:docId,file:f,bytes:x.bytes,sha:x.sha});attIds.push(m.id)}
  await db.documents.add({id:docId,title:String(title).trim().slice(0,200),description:description||'',subject:subject||'',tags:tagsOf(tags),currentVersionId:verId,status:'active',createdAt:t,updatedAt:t});
  await db.documentVersions.add({id:verId,documentId:docId,versionNumber:1,contentHash:ch,textContent:text||'',attachmentIds:attIds,createdAt:t,changeNote:changeNote||'Tạo tài liệu'})});
 return{doc:await db.documents.get(docId),version:await db.documentVersions.get(verId)}}
async function getDocument(db,id){const doc=await db.documents.get(id);if(!doc)return null;const version=await db.documentVersions.get(doc.currentVersionId);return{doc,version}}
async function listDocuments(db,{status='active',q=''}={}){let L=(await db.documents.toArray()).filter(d=>d.status===status);
 if(q){const n=normalize(q);const vs=new Map((await db.documentVersions.toArray()).map(v=>[v.id,v]));L=L.filter(d=>normalize([d.title,d.description,d.subject,(d.tags||[]).join(' '),(vs.get(d.currentVersionId)||{}).textContent].join(' ')).includes(n))}
 return L.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))}
async function history(db,id){return(await db.documentVersions.where('documentId').equals(id).toArray()).sort((a,b)=>b.versionNumber-a.versionNumber)}
/* sửa: đổi nội dung (chữ/tệp) → phiên bản mới; chỉ đổi tiêu đề/thẻ → không tạo phiên bản (mục 4.2, 6.3) */
async function updateDocument(db,id,{title,description,subject,tags,text,addFiles,removeAttachmentIds,changeNote,allowDuplicate}={}){
 const cur=await getDocument(db,id);if(!cur||cur.doc.status!=='active')throw new L2Error('not_found','Không tìm thấy tài liệu đang dùng.');
 const prepared=[];for(const f of addFiles||[]){const x=await inspectFile(db,f);const same=x.dups.filter(a=>a.ownerId===id);if((same.length||x.dups.length)&&!allowDuplicate)throw Object.assign(new L2Error('duplicate','Tệp đã có trong thư viện.'),{file:f.name,dups:x.dups,sha:x.sha});prepared.push([f,x])}
 const rm=new Set(removeAttachmentIds||[]);const keep=cur.version.attachmentIds.filter(a=>!rm.has(a));
 const keepMetas=await db.attachments.bulkGet(keep);const newText=text===undefined?cur.version.textContent:text;
 const shas=[...keepMetas.filter(Boolean).map(a=>a.sha256),...prepared.map(([,x])=>x.sha)];const h=await contentHash(newText,shas);
 const t=now();let version=cur.version,created=false;
 await db.transaction('rw',[db.documents,db.documentVersions,db.attachments,db.attachmentBlobs,db.aiArtifacts],async()=>{
  const patch={updatedAt:t};if(title!==undefined){if(!String(title).trim())throw new L2Error('no_title','Tài liệu cần có tiêu đề.');patch.title=String(title).trim().slice(0,200)}
  if(description!==undefined)patch.description=description;if(subject!==undefined)patch.subject=subject;if(tags!==undefined)patch.tags=tagsOf(tags);
  if(h!==cur.version.contentHash){const ids=[...keep];for(const [f,x] of prepared){const m=await putAttachment(db,{ownerType:'document',ownerId:id,file:f,bytes:x.bytes,sha:x.sha});ids.push(m.id)}
   version={id:uuid(),documentId:id,versionNumber:cur.version.versionNumber+1,contentHash:h,textContent:newText||'',attachmentIds:ids,createdAt:t,changeNote:changeNote||''};
   await db.documentVersions.add(version);patch.currentVersionId=version.id;created=true;await markOutdated(db,id,version.id)}
  await db.documents.update(id,patch)});
 return{doc:await db.documents.get(id),version,created}}
async function restoreVersion(db,id,versionId){const v=await db.documentVersions.get(versionId);if(!v||v.documentId!==id)throw new L2Error('not_found','Không có phiên bản này.');
 const cur=await getDocument(db,id);if(cur.version.contentHash===v.contentHash)return{doc:cur.doc,version:cur.version,created:false};
 const t=now(),nv={id:uuid(),documentId:id,versionNumber:cur.version.versionNumber+1,contentHash:v.contentHash,textContent:v.textContent,attachmentIds:[...v.attachmentIds],createdAt:t,changeNote:`Khôi phục từ phiên bản ${v.versionNumber}`};
 await db.transaction('rw',[db.documents,db.documentVersions,db.aiArtifacts],async()=>{await db.documentVersions.add(nv);await db.documents.update(id,{currentVersionId:nv.id,updatedAt:t});await markOutdated(db,id,nv.id)});
 return{doc:await db.documents.get(id),version:nv,created:true}}
/* tạo phẩm AI dựa trên phiên bản cũ → source_outdated (không tự tạo lại) */
async function markOutdated(db,docId,currentVersionId){const arts=await db.aiArtifacts.toArray();for(const a of arts){const refs=(a.sourceReferences||[]).filter(r=>r.documentId===docId);if(refs.length&&a.status==='current'&&refs.some(r=>r.documentVersionId!==currentVersionId))await db.aiArtifacts.update(a.id,{status:'source_outdated'})}}
async function markMissing(db,docId){for(const a of await db.aiArtifacts.toArray())if((a.sourceReferences||[]).some(r=>r.documentId===docId)&&a.status!=='source_missing')await db.aiArtifacts.update(a.id,{status:'source_missing',statusBefore:a.status})}
/* ---------- xóa mềm, khôi phục, xóa hẳn (mục 6.1) ---------- */
async function softDelete(db,id){const d=await db.documents.get(id);if(!d)throw new L2Error('not_found','Không tìm thấy tài liệu.');const t=now();
 await db.transaction('rw',[db.documents,db.notes,db.aiArtifacts],async()=>{await db.documents.update(id,{status:'deleted',deletedAt:t,updatedAt:t});
  for(const n of await db.notes.where('documentId').equals(id).toArray())await db.notes.update(n.id,{sourceStatus:'source_missing'});await markMissing(db,id)})}
async function restoreDocument(db,id){const d=await db.documents.get(id);if(!d||d.status!=='deleted')throw new L2Error('not_found','Tài liệu không nằm trong thùng rác.');
 await db.transaction('rw',[db.documents,db.notes,db.aiArtifacts],async()=>{await db.documents.update(id,{status:'active',deletedAt:null,updatedAt:now()});
  for(const n of await db.notes.where('documentId').equals(id).toArray())await db.notes.update(n.id,{sourceStatus:'ok'});
  for(const a of await db.aiArtifacts.toArray())if(a.status==='source_missing'&&(a.sourceReferences||[]).some(r=>r.documentId===id))await db.aiArtifacts.update(a.id,{status:a.statusBefore||'current'})})}
async function hardDelete(db,id,{confirm}={}){if(confirm!==true)throw new L2Error('need_confirm','Xóa vĩnh viễn cần xác nhận rõ ràng.');const d=await db.documents.get(id);if(!d)throw new L2Error('not_found','Không tìm thấy tài liệu.');if(d.status!=='deleted')throw new L2Error('not_in_trash','Chỉ xóa vĩnh viễn tài liệu đã ở thùng rác.');
 const vers=await db.documentVersions.where('documentId').equals(id).toArray();const atts=(await db.attachments.where('ownerId').equals(id).toArray()).filter(a=>a.ownerType==='document');
 await db.transaction('rw',[db.documents,db.documentVersions,db.attachments,db.attachmentBlobs,db.notes,db.aiArtifacts,db.jobs],async()=>{
  for(const n of await db.notes.where('documentId').equals(id).toArray())await db.notes.update(n.id,{documentId:null,orphanOf:id,orphanTitle:d.title,sourceStatus:'source_missing'});
  await markMissing(db,id);await db.attachmentBlobs.bulkDelete(atts.map(a=>a.id));await db.attachments.bulkDelete(atts.map(a=>a.id));
  for(const j of await db.jobs.toArray())if(atts.some(a=>a.id===j.attachmentId))await db.jobs.delete(j.id);
  await db.documentVersions.bulkDelete(vers.map(v=>v.id));await db.documents.delete(id)});
 return{versions:vers.length,attachments:atts.length}}
/* ---------- ghi chú gắn tài liệu, mồ côi (mục 6.1, 6.4) ---------- */
async function addNote(db,{documentId,title,text}){if(documentId){const d=await db.documents.get(documentId);if(!d||d.status!=='active')throw new L2Error('bad_ref','Tài liệu được gắn không tồn tại hoặc đã bị xóa.')}
 const t=now(),n={id:uuid(),kind:'note',title:String(title||'Ghi chú').slice(0,200),text:text||'',contentHash:await sha256Hex(text||''),status:'active',documentId:documentId||null,sourceStatus:documentId?'ok':'independent',createdAt:t,updatedAt:t};await db.notes.add(n);return n}
async function updateNote(db,id,{title,text}){const n=await db.notes.get(id);if(!n)throw new L2Error('not_found','Không có ghi chú.');const p={updatedAt:now()};if(title!==undefined)p.title=title;if(text!==undefined){p.text=text;p.contentHash=await sha256Hex(text)}await db.notes.update(id,p);return db.notes.get(id)}
async function deleteNote(db,id){await db.notes.update(id,{status:'deleted',deletedAt:now()})}
async function orphans(db){const docs=new Map((await db.documents.toArray()).map(d=>[d.id,d]));
 return(await db.notes.toArray()).filter(n=>n.status!=='deleted'&&(n.sourceStatus==='source_missing'||(n.documentId&&(!docs.has(n.documentId)||docs.get(n.documentId).status!=='active'))))}
async function keepIndependent(db,noteId){await db.notes.update(noteId,{documentId:null,sourceStatus:'independent',updatedAt:now()})}
async function relinkNote(db,noteId,docId){const d=await db.documents.get(docId);if(!d||d.status!=='active')throw new L2Error('bad_ref','Chỉ gắn được vào tài liệu đang dùng.');await db.notes.update(noteId,{documentId:docId,sourceStatus:'ok',orphanOf:null,updatedAt:now()})}
g.L2Library={L2Error,MAX_BYTES,inspectFile,putAttachment,getBlob,createDocument,getDocument,listDocuments,history,updateDocument,restoreVersion,softDelete,restoreDocument,hardDelete,addNote,updateNote,deleteNote,orphans,keepIndependent,relinkNote,markOutdated,contentHash};
})(globalThis);
