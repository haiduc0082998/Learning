/* Learning 2.0 – quy trình OCR (mục 9): pending → processing → completed / failed, lưu trong kho jobs.
   Tesseract.js chỉ được tải khi người dùng bấm OCR (cần mạng; trình xem Claude chặn nên không chạy ở đó).
   Kết quả OCR là dữ liệu suy ra: lưu riêng, ghi rõ công cụ/phiên bản/thời điểm, cho phép sửa tay, giữ bản gốc. */
(function(g){'use strict';
const {uuid,now}=g.L2DB;
const TESS='https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js';
const STALE_MS=10*60*1000;
let loadP=null;
function loadTesseract(){if(g.Tesseract)return Promise.resolve(g.Tesseract);return loadP||(loadP=new Promise((ok,no)=>{const s=document.createElement('script');s.src=TESS;s.onload=()=>g.Tesseract?ok(g.Tesseract):no(new Error('Không nạp được Tesseract'));s.onerror=()=>{loadP=null;no(new Error('Không tải được công cụ OCR (cần mạng; trong trình xem Claude bị chặn).'))};document.head.appendChild(s)}))}
async function enqueue(db,attachmentId){const a=await db.attachments.get(attachmentId);if(!a)throw new Error('Không có tệp này.');if(!/^image\//.test(a.mimeType))throw new Error('OCR chỉ áp dụng cho ảnh.');
 const open=(await db.jobs.where('attachmentId').equals(attachmentId).toArray()).find(j=>j.kind==='ocr'&&(j.status==='pending'||j.status==='processing'));if(open)return open;
 const j={id:uuid(),kind:'ocr',attachmentId,status:'pending',createdAt:now(),updatedAt:now(),attempts:0};await db.jobs.add(j);return j}
async function run(db,jobId,{engine,onProgress,lang='vie'}={}){const j=await db.jobs.get(jobId);if(!j)throw new Error('Không có công việc OCR.');
 await db.jobs.update(jobId,{status:'processing',updatedAt:now(),attempts:(j.attempts||0)+1,error:null});
 try{const blob=(await db.attachmentBlobs.get(j.attachmentId)||{}).blob;if(!blob)throw new Error('Thiếu dữ liệu ảnh gốc.');
  let text,conf,ver;if(engine){const r=await engine(blob);text=r.text;conf=r.confidence;ver=r.version||'test'}
  else{const T=await loadTesseract();const w=await T.createWorker(lang,1,{logger:m=>onProgress&&m.status==='recognizing text'&&onProgress(m.progress)});try{const r=await w.recognize(blob);text=r.data.text;conf=r.data.confidence}finally{await w.terminate()}ver='tesseract.js 7.0.0'}
  const result={text:String(text||'').trim(),confidence:conf??null,engine:ver,lang,at:now()};
  await db.transaction('rw',db.jobs,db.attachments,async()=>{await db.jobs.update(jobId,{status:'completed',updatedAt:now(),result});const a=await db.attachments.get(j.attachmentId);if(a)await db.attachments.update(a.id,{ocr:{jobId,text:result.text,originalText:result.text,engine:ver,lang,confidence:result.confidence,at:result.at,edited:false}})});
  return result}
 catch(e){await db.jobs.update(jobId,{status:'failed',updatedAt:now(),error:String(e&&e.message||e).slice(0,300)});throw e}}
async function stale(db,nowMs=Date.now()){return(await db.jobs.toArray()).filter(j=>j.status==='processing'&&nowMs-Date.parse(j.updatedAt)>STALE_MS||j.status==='pending'&&nowMs-Date.parse(j.updatedAt)>STALE_MS)}
async function cancel(db,jobId){await db.jobs.update(jobId,{status:'failed',error:'Đã hủy',updatedAt:now()})}
async function saveCorrection(db,attachmentId,text){const a=await db.attachments.get(attachmentId);if(!a||!a.ocr)throw new Error('Ảnh chưa có kết quả OCR.');await db.attachments.update(attachmentId,{ocr:Object.assign({},a.ocr,{text,edited:true,editedAt:now()})})}
g.L2OCR={enqueue,run,stale,cancel,saveCorrection,loadTesseract,STALE_MS};
})(globalThis);
