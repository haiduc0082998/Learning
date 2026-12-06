/* Learning 2.0 – sao lưu / phục hồi .l2backup (mục 7). Cần JSZip (vendor/jszip.min.js).
   Xuất: không Base64, kiểm tra lại hash từng tệp. Nhập: coi là dữ liệu không tin cậy, kiểm tra TOÀN BỘ trong bộ nhớ
   (vùng tạm) trước khi đụng vào DB; ghi bằng một giao dịch duy nhất nên lỗi giữa chừng không làm hỏng dữ liệu đang có. */
(function(g){'use strict';
const {sha256Hex}=g.L2Hash,B=g.L2Backup;
const MAX_TOTAL=300*1024*1024;
const keyOf=db=>Object.fromEntries(db.tables.map(t=>[t.name,t.schema.primKey.keyPath]));
async function exportBackup(db,{appVersion='2.0.0',onProgress}={}){const JSZip=g.JSZip;if(!JSZip)throw new Error('Thiếu thư viện JSZip');
 const zip=new JSZip(),records={},counts={};
 for(const t of db.tables){if(t.name==='attachmentBlobs')continue;records[t.name]=await t.toArray();counts[t.name]=records[t.name].length}
 const atts=records.attachments||[];let i=0;
 for(const a of atts){const r=await db.attachmentBlobs.get(a.id);if(!r||!r.blob)throw new Error(`Thiếu dữ liệu tệp ${a.fileName||a.id} – dừng xuất để tránh bản sao lưu thiếu`);
  const bytes=new Uint8Array(await r.blob.arrayBuffer());if(bytes.length!==a.sizeBytes||await sha256Hex(bytes)!==a.sha256)throw new Error(`Tệp ${a.fileName||a.id} không khớp hash – dừng xuất`);
  zip.file('assets/'+a.id,bytes,{binary:true});onProgress&&onProgress(++i,atts.length)}
 const recBytes=new TextEncoder().encode(JSON.stringify({dbSchemaVersion:db.verno,records}));
 const manifest=B.buildManifest({recordCounts:counts,attachments:atts,dataFiles:{[B.RECORDS_PATH]:await sha256Hex(recBytes)},appVersion});manifest.dbSchemaVersion=db.verno;
 const v=B.validateManifest(manifest);if(!v.ok)throw new Error('Manifest tự tạo không hợp lệ: '+v.errors.join('; '));
 zip.file(B.RECORDS_PATH,recBytes);zip.file('manifest.json',JSON.stringify(manifest,null,1));
 const out=await zip.generateAsync({type:'uint8array',compression:'DEFLATE',compressionOptions:{level:6}});return{bytes:out,manifest}}
/* đọc + kiểm tra; trả về bản “dàn dựng” (staged) – chưa ghi gì vào DB */
async function readBackup(input,db){const JSZip=g.JSZip;const E=[];const fail=m=>({ok:false,errors:[...E,m].filter(Boolean)});
 let zip;try{zip=await JSZip.loadAsync(input)}catch(e){return fail('Không phải tệp ZIP hợp lệ.')}
 const names=Object.values(zip.files).filter(f=>!f.dir).map(f=>f.name);
 if(!zip.file('manifest.json'))return fail('Thiếu manifest.json – không phải bản sao lưu của Sổ ôn tập.');
 let m;try{m=JSON.parse(await zip.file('manifest.json').async('string'))}catch(e){return fail('manifest.json không đọc được.')}
 const vm=B.validateManifest(m);if(!vm.ok)return fail(vm.errors.join('; '));
 const ve=B.validateEntries(names,m);if(!ve.ok)return fail(ve.errors.join('; '));
 if((m.attachments||[]).reduce((s,a)=>s+a.sizeBytes,0)>MAX_TOTAL)return fail('Bản sao lưu quá lớn (> 300 MB).');
 if(Number.isInteger(m.dbSchemaVersion)&&db&&m.dbSchemaVersion>db.verno)return fail(`Bản sao lưu từ phiên bản dữ liệu ${m.dbSchemaVersion}, mới hơn ứng dụng (${db.verno}).`);
 const recBytes=await zip.file(B.RECORDS_PATH).async('uint8array');if(await sha256Hex(recBytes)!==m.checksums[B.RECORDS_PATH])return fail('records.json không khớp checksum – tệp có thể bị hỏng hoặc bị sửa.');
 let data;try{data=JSON.parse(new TextDecoder().decode(recBytes))}catch(e){return fail('records.json không phải JSON hợp lệ.')}
 const records=data&&data.records;if(!records||typeof records!=='object'||Array.isArray(records))return fail('records.json thiếu phần “records”.');
 const keys=db?keyOf(db):null;
 for(const [st,rows] of Object.entries(records)){if(keys&&!(st in keys)||st==='attachmentBlobs'){E.push(`Kho lạ “${st}” – bỏ qua`);delete records[st];continue}
  if(!Array.isArray(rows))return fail(`Kho ${st} không phải danh sách.`);if((m.recordCounts[st]??-1)!==rows.length)return fail(`Số bản ghi kho ${st} không khớp manifest.`);
  const k=keys&&keys[st];if(k&&rows.some(r=>!r||typeof r!=='object'||r[k]==null))return fail(`Kho ${st} có bản ghi thiếu khóa “${k}”.`)}
 const metaIds=new Set((records.attachments||[]).map(a=>a.id)),manIds=new Set(m.attachments.map(a=>a.id));
 if(metaIds.size!==manIds.size||[...metaIds].some(i=>!manIds.has(i)))return fail('Danh sách tệp đính kèm trong records.json và manifest không khớp.');
 const assets=new Map();for(const a of m.attachments){const b=await zip.file(a.path).async('uint8array');if(b.length!==a.sizeBytes)return fail(`Tệp ${a.id} sai kích thước.`);if(await sha256Hex(b)!==a.sha256)return fail(`Tệp ${a.id} sai SHA-256.`);assets.set(a.id,{bytes:b,mimeType:a.mimeType})}
 return{ok:true,errors:[],warnings:E,manifest:m,records,assets,summary:Object.fromEntries(Object.entries(records).map(([k,v])=>[k,v.length]))}}
/* ghi vào DB: mode 'merge' = chỉ thêm bản ghi chưa có (giữ bản hiện tại khi trùng khóa); 'replace' = xóa sạch rồi ghi (cần confirm) */
async function applyBackup(db,staged,{mode='merge',confirmReplace=false}={}){if(!staged||!staged.ok)throw new Error('Bản sao lưu chưa được kiểm tra hợp lệ.');if(mode==='replace'&&confirmReplace!==true)throw new Error('Thay thế toàn bộ dữ liệu cần xác nhận rõ ràng.');
 const keys=keyOf(db),res={added:{},skipped:{}};const blobsOf=id=>{const a=staged.assets.get(id);return{attachmentId:id,blob:new Blob([a.bytes],{type:a.mimeType})}};
 await db.transaction('rw',db.tables,async()=>{
  if(mode==='replace')for(const t of db.tables)await t.clear();
  for(const [st,rows] of Object.entries(staged.records)){const t=db.table(st),k=keys[st];let add=rows;
   if(mode==='merge'){const ex=new Set((await t.bulkGet(rows.map(r=>r[k]))).map((x,i)=>x?rows[i][k]:null).filter(x=>x!=null));add=rows.filter(r=>!ex.has(r[k]));res.skipped[st]=rows.length-add.length}
   if(add.length)await t.bulkAdd(add);res.added[st]=add.length;
   if(st==='attachments'&&add.length)await db.attachmentBlobs.bulkPut(add.map(a=>blobsOf(a.id)))}});
 return res}
g.L2BackupIO={exportBackup,readBackup,applyBackup,MAX_TOTAL};
})(globalThis);
