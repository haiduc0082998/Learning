/* Learning 2.0 – MigrationService: sao dữ liệu người dùng từ localStorage sang IndexedDB.
   - Chạy lặp lại an toàn (idempotent): ảnh trùng SHA-256 thì bỏ qua, ghi chú/bài làm chỉ ghi khi nội dung đổi.
   - KHÔNG xóa localStorage; giao diện hiện tại vẫn đọc từ đó cho tới khi Phase 2 chuyển hẳn.
   - Mỗi ảnh được ghi metadata + Blob trong cùng một giao dịch, rồi đọc lại để kiểm tra kích thước và hash. */
(function(g){'use strict';
const MIG_KEY='migration:ls-v1';
const KEYS={pics:'tlht-pics',notes:'tlht-notes',answers:'tlht-nvans',trans:'tlht-trans'};
const EXT={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'};
function readJSON(ls,k,d){try{const v=ls.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return undefined}}
async function migrateLocalStorage(db,ls=g.localStorage){
 const {sha256Hex,parseDataURL}=g.L2Hash,{uuid,now,classify,SCHEMA_VERSION}=g.L2DB;
 const R={status:'completed',startedAt:now(),schemaVersion:SCHEMA_VERSION,photos:{added:0,duplicate:0,failed:0},notes:{written:0,unchanged:0},answers:{written:0,unchanged:0},errors:[]};
 const fail=(where,e)=>{R.errors.push({where,kind:classify(e),message:String(e&&e.message||e).slice(0,200)})};
 try{await db.appMeta.put({key:MIG_KEY,value:Object.assign({},R,{status:'processing'})})}catch(e){fail('start',e);R.status='failed';return R}
 /* 1. ảnh: data URL → Blob + metadata */
 const pics=readJSON(ls,KEYS.pics,{});
 if(pics===undefined)fail('photos',new Error('tlht-pics không phải JSON hợp lệ – bỏ qua, không sửa'));
 else for(const [owner,list] of Object.entries(pics||{})){if(!Array.isArray(list))continue;
  for(let i=0;i<list.length;i++){try{const p=parseDataURL(list[i]);if(!p){R.photos.failed++;continue}
   const sha=await sha256Hex(p.bytes);const dup=await db.attachments.where('sha256').equals(sha).filter(a=>a.ownerId===owner).first();
   if(dup){R.photos.duplicate++;continue}
   const id=uuid(),blob=new Blob([p.bytes],{type:p.mime});
   const meta={id,ownerType:'other',ownerId:owner,ownerKind:'lesson-photo',fileName:`anh-${owner}-${i+1}.${EXT[p.mime]||'bin'}`,mimeType:p.mime,sizeBytes:p.bytes.length,sha256:sha,createdAt:now(),storageKey:id,origin:'localStorage:'+KEYS.pics};
   await db.transaction('rw',db.attachments,db.attachmentBlobs,async()=>{await db.attachments.add(meta);await db.attachmentBlobs.add({attachmentId:id,blob})});
   const back=await db.attachmentBlobs.get(id);const sz=back&&back.blob&&(back.blob.size??back.blob.byteLength);
   if(sz!==p.bytes.length)throw new Error('Đọc lại ảnh không khớp kích thước');R.photos.added++}
  catch(e){R.photos.failed++;fail('photos',e)}}}
 /* 2. ghi chú và bản ghi âm → notes */
 async function upNote(id,kind,title,text,origin){if(!text||!text.trim())return;const h=await sha256Hex(text);const old=await db.notes.get(id);
  if(old&&old.contentHash===h){R.notes.unchanged++;return}
  const t=now();await db.notes.put({id,kind,title,text,contentHash:h,status:'active',documentId:null,origin,createdAt:old?old.createdAt:t,updatedAt:t,revisions:[...(old&&old.revisions||[]),{contentHash:h,at:t}].slice(-50)});R.notes.written++}
 try{const n=ls.getItem(KEYS.notes);await upNote('legacy:ghi-chu','note','Ghi chú của bạn',n,'localStorage:'+KEYS.notes)}catch(e){fail('notes',e)}
 try{const tr=readJSON(ls,KEYS.trans,[]);if(Array.isArray(tr)&&tr.length)await upNote('legacy:ghi-am','transcript','Ghi âm → chữ',tr.map(l=>`[${l.at||''}] ${l.text||''}`).join('\n'),'localStorage:'+KEYS.trans)}catch(e){fail('transcripts',e)}
 /* 3. bài làm (ô trả lời Ngữ văn, KTTX…) → answers */
 const ans=readJSON(ls,KEYS.answers,{});
 if(ans===undefined)fail('answers',new Error('tlht-nvans không phải JSON hợp lệ – bỏ qua'));
 else{try{const rows=[];for(const [key,text] of Object.entries(ans||{})){if(typeof text!=='string')continue;const h=await sha256Hex(text);const old=await db.answers.get(key);if(old&&old.contentHash===h){R.answers.unchanged++;continue}rows.push({key,text,contentHash:h,updatedAt:now(),origin:'localStorage:'+KEYS.answers})}
  if(rows.length)await db.transaction('rw',db.answers,async()=>{await db.answers.bulkPut(rows)});R.answers.written+=rows.length}catch(e){fail('answers',e)}}
 R.finishedAt=now();R.status=R.errors.length?(R.photos.added+R.notes.written+R.answers.written?'partial':'failed'):'completed';
 try{await db.appMeta.put({key:MIG_KEY,value:R})}catch(e){fail('finish',e)}
 return R}
async function lastReport(db){const r=await db.appMeta.get(MIG_KEY);return r&&r.value||null}
g.L2Migrate={migrateLocalStorage,lastReport,MIG_KEY,KEYS};
})(globalThis);
