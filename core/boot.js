/* Learning 2.0 – khởi động lớp dữ liệu: mở IndexedDB, chạy MigrationService (không chặn giao diện),
   hiện trạng thái nhỏ ở mục Ghi chú. Lỗi ở đây không được làm hỏng các tính năng hiện có. */
(function(g){'use strict';
let resolveReady;g.L2Ready=new Promise(r=>resolveReady=r);// giao diện chờ DB (hoặc null nếu không dùng được)
function status(html){const host=document.getElementById('ghi-chu');if(!host)return;let p=document.getElementById('l2stat');if(!p){p=document.createElement('p');p.id='l2stat';p.className='note';p.style.marginTop='14px';host.appendChild(p)}p.innerHTML=html}
async function boot(){if(!g.Dexie||!g.L2DB||!g.indexedDB){status('Lưu trữ IndexedDB không khả dụng – dữ liệu vẫn lưu theo cách cũ.');resolveReady(null);return}
 let db;try{db=g.L2DB.open();await db.open()}catch(e){status('Không mở được IndexedDB ('+g.L2DB.classify(e)+') – dữ liệu vẫn lưu theo cách cũ.');resolveReady(null);return}
 g.L2=Object.assign(g.L2||{},{db});
 let firstRun=null;
 const run=async()=>{try{const r=await g.L2Migrate.migrateLocalStorage(db);g.L2.lastMigration=r;let est='';try{if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();est=` · trình duyệt đang dùng ${(e.usage/1048576).toFixed(1).replace('.',',')} MB`}}catch(_){}
   const n=await db.attachments.count();status(r.status==='completed'?`Bản sao an toàn trong IndexedDB: ${n} ảnh, ghi chú và bài làm đã đồng bộ${est}.`:`Sao dữ liệu sang IndexedDB chưa trọn vẹn (${r.errors.length} lỗi${r.errors.some(x=>x.kind==='quota')?', bộ nhớ đầy':''}). Dữ liệu cũ vẫn còn nguyên.${est}`)}
  catch(e){status('Chưa sao được dữ liệu sang IndexedDB – dữ liệu cũ vẫn còn nguyên.')}};
 // lần đầu chạy ngay để giao diện mới có dữ liệu cũ trước khi hiển thị
 firstRun=run();firstRun.finally(()=>resolveReady(db));
 // đồng bộ lại khi người dùng sửa (ghi chú, bài làm, ảnh) – gom lại 4 giây một lần
 let t=0;const again=()=>{clearTimeout(t);t=setTimeout(run,4000)};document.addEventListener('input',again);document.addEventListener('change',again)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})(globalThis);
