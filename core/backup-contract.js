/* Learning 2.0 – hợp đồng sao lưu .l2backup (mục 7). Chưa có giao diện: chỉ dựng và kiểm tra manifest.
   Mọi tệp sao lưu nhập vào đều là dữ liệu không tin cậy. */
(function(g){'use strict';
const FORMAT='learning2-backup',BACKUP_SCHEMA=1,SUPPORTED=[1],RECORDS_PATH='database/records.json';
const HEX64=/^[0-9a-f]{64}$/;
function safePath(p){if(typeof p!=='string'||!p||p.length>200)return false;if(/\\|^\/|^[a-zA-Z]:|\0/.test(p))return false;const seg=p.split('/');if(seg.some(s=>s===''||s==='.'||s==='..'))return false;
 return p===RECORDS_PATH||p==='manifest.json'||/^assets\/[A-Za-z0-9._-]{1,80}$/.test(p)}
function buildManifest({recordCounts,attachments,dataFiles,appVersion,createdAt}){
 return{format:FORMAT,schemaVersion:BACKUP_SCHEMA,appVersion:appVersion||'0.0.0',createdAt:createdAt||new Date().toISOString(),recordCounts:recordCounts||{},
  attachments:(attachments||[]).map(a=>({id:a.id,path:'assets/'+a.id,mimeType:a.mimeType,sizeBytes:a.sizeBytes,sha256:a.sha256})),
  checksums:Object.assign({},dataFiles||{})}}
function validateManifest(m){const E=[];const isInt=x=>Number.isInteger(x)&&x>=0;
 if(!m||typeof m!=='object'||Array.isArray(m))return{ok:false,errors:['manifest không phải đối tượng JSON']};
 if(m.format!==FORMAT)E.push('format không đúng');
 if(!Number.isInteger(m.schemaVersion))E.push('thiếu schemaVersion');else if(m.schemaVersion>BACKUP_SCHEMA)E.push(`schemaVersion ${m.schemaVersion} mới hơn ứng dụng – từ chối để an toàn`);else if(!SUPPORTED.includes(m.schemaVersion))E.push(`schemaVersion ${m.schemaVersion} không được hỗ trợ`);
 if(typeof m.createdAt!=='string'||isNaN(Date.parse(m.createdAt)))E.push('createdAt không hợp lệ');
 if(!m.recordCounts||typeof m.recordCounts!=='object')E.push('thiếu recordCounts');else for(const [k,v] of Object.entries(m.recordCounts))if(!isInt(v))E.push(`recordCounts.${k} không hợp lệ`);
 if(!Array.isArray(m.attachments))E.push('thiếu danh sách attachments');else{const ids=new Set(),paths=new Set();
  m.attachments.forEach((a,i)=>{const w=`attachments[${i}]`;if(!a||typeof a!=='object'){E.push(w+' không hợp lệ');return}
   if(typeof a.id!=='string'||!a.id)E.push(w+'.id thiếu');else if(ids.has(a.id))E.push(w+'.id trùng');else ids.add(a.id);
   if(!safePath(a.path)||!String(a.path).startsWith('assets/'))E.push(w+'.path không an toàn');else if(paths.has(a.path))E.push(w+'.path trùng');else paths.add(a.path);
   if(typeof a.mimeType!=='string'||!/^[\w.+-]+\/[\w.+-]+$/.test(a.mimeType))E.push(w+'.mimeType không hợp lệ');
   if(!isInt(a.sizeBytes))E.push(w+'.sizeBytes không hợp lệ');if(!HEX64.test(a.sha256||''))E.push(w+'.sha256 không hợp lệ')})}
 if(!m.checksums||typeof m.checksums!=='object')E.push('thiếu checksums');else for(const [p,h] of Object.entries(m.checksums)){if(!safePath(p))E.push(`checksums: đường dẫn không an toàn “${p}”`);if(!HEX64.test(h))E.push(`checksums: hash không hợp lệ cho ${p}`)}
 if(m.checksums&&!m.checksums[RECORDS_PATH])E.push('thiếu checksum của '+RECORDS_PATH);
 return{ok:!E.length,errors:E}}
// so danh sách tệp trong ZIP với manifest: từ chối tệp lạ, trùng, thiếu, đường dẫn nguy hiểm
function validateEntries(names,m){const E=[],seen=new Set();for(const n of names){if(seen.has(n))E.push('tệp trùng: '+n);seen.add(n);if(!safePath(n))E.push('đường dẫn không an toàn: '+n)}
 const want=new Set(['manifest.json',RECORDS_PATH,...((m&&m.attachments)||[]).map(a=>a.path)]);for(const n of seen)if(safePath(n)&&!want.has(n))E.push('tệp không có trong manifest: '+n);for(const w of want)if(!seen.has(w))E.push('thiếu tệp: '+w);
 return{ok:!E.length,errors:E}}
g.L2Backup={FORMAT,BACKUP_SCHEMA,SUPPORTED,RECORDS_PATH,safePath,buildManifest,validateManifest,validateEntries};
})(globalThis);
