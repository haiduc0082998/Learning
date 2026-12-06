/* Learning 2.0 – lớp dữ liệu (Dexie / IndexedDB), schema v1 theo TECHNICAL_ARCHITECTURE_SPEC mục 5.
   Chỉ định nghĩa kho; giao diện hiện tại vẫn đọc localStorage cho tới Phase 2. */
(function(g){'use strict';
const SCHEMA_VERSION=2,DB_NAME='learning2';
const STORES={
 documents:'id, status, updatedAt, *tags',
 documentVersions:'id, documentId, versionNumber, contentHash',
 attachments:'id, ownerType, ownerId, sha256, createdAt',
 attachmentBlobs:'attachmentId',
 notes:'id, documentId, updatedAt, status, kind',
 answers:'key, updatedAt',
 aiArtifacts:'id, artifactType, createdAt, status',
 exams:'id, updatedAt, status',
 questions:'id, examId, *tags',
 examAttempts:'id, examId, createdAt',
 flashcards:'id, *tags, nextReviewAt',
 appMeta:'key'};
// v2: kho công việc nhiều bước (OCR…) có trạng thái pending/processing/completed/failed (mục 5.1, 9)
const STORES_V2=Object.assign({},STORES,{jobs:'id, kind, status, attachmentId, updatedAt'});
function open(name=DB_NAME){const D=g.Dexie;if(!D)throw new Error('Thiếu thư viện Dexie');const db=new D(name);db.version(1).stores(STORES);db.version(2).stores(STORES_V2);return db}
function uuid(){if(g.crypto&&typeof g.crypto.randomUUID==='function')return g.crypto.randomUUID();const b=new Uint8Array(16);(g.crypto&&g.crypto.getRandomValues?g.crypto.getRandomValues(b):b.forEach((_,i)=>b[i]=Math.random()*256|0));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return`${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
const now=()=>new Date().toISOString();
// phân loại lỗi lưu trữ (mục 5.2)
function classify(err){const n=[err&&err.name,err&&err.inner&&err.inner.name,err&&err.cause&&err.cause.name].filter(Boolean).join(' ');const m=String(err&&err.message||'')+' '+String(err&&err.inner&&err.inner.message||'');
 if(/QuotaExceeded/i.test(n)||/quota/i.test(m))return'quota';if(/InvalidState|UnknownError|MissingAPI|DatabaseClosed|OpenFailed/i.test(n))return'unavailable';return'error'}
// chẩn đoán tham chiếu treo – chỉ báo cáo, không sửa (mục 6.4)
async function diagnose(db){const metas=await db.attachments.toArray(),blobs=await db.attachmentBlobs.toCollection().primaryKeys();const ms=new Set(metas.map(a=>a.id)),bs=new Set(blobs);
 const versions=await db.documentVersions.toArray(),docs=new Set(await db.documents.toCollection().primaryKeys());
 return{attachmentsWithoutBlob:metas.filter(a=>!bs.has(a.id)).map(a=>a.id),blobsWithoutAttachment:[...bs].filter(k=>!ms.has(k)),versionsWithoutDocument:versions.filter(v=>!docs.has(v.documentId)).map(v=>v.id)}}
g.L2DB={SCHEMA_VERSION,DB_NAME,STORES:STORES_V2,STORES_V1:STORES,open,uuid,now,classify,diagnose};
})(globalThis);
