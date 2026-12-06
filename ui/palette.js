/* Learning 2.0 – bảng lệnh tìm kiếm (mục 8): “/” hoặc Ctrl/⌘+K để mở; ↑↓ chọn; Enter mở; Esc đóng; khung xem trước.
   “/” không bị bắt khi đang gõ trong ô nhập, ô văn bản, danh sách chọn hay vùng contenteditable. */
(function(g){'use strict';
const S=g.L2Search;if(!S)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hl=(t,R)=>{let o='',l=0;for(const [a,b] of R||[]){if(a<l)continue;o+=esc(t.slice(l,a))+'<mark>'+esc(t.slice(a,b))+'</mark>';l=b}return o+esc(t.slice(l))};
const PREF='tlht-recent-q';const recent=()=>{try{return JSON.parse(localStorage.getItem(PREF)||'[]')}catch(e){return[]}};
const remember=q=>{q=q.trim();if(!q)return;try{localStorage.setItem(PREF,JSON.stringify([q,...recent().filter(x=>x!==q)].slice(0,8)))}catch(e){}};
document.head.insertAdjacentHTML('beforeend',`<style>
#cmdk{position:fixed;inset:0;z-index:2000;background:#0008;display:none;align-items:flex-start;justify-content:center;padding:7vh 16px 16px}
#cmdk.on{display:flex}
#cmdk .box{width:min(980px,100%);max-height:84vh;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;background:var(--bg);color:var(--ink);border-radius:18px;box-shadow:0 20px 60px #0007;overflow:hidden;border:1px solid var(--line)}
#cmdk .in{display:flex;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line)}
#cmdk .in input{flex:1;min-width:0;font:inherit;font-size:18px;border:0;background:transparent;color:inherit;outline:none}
#cmdk .in kbd,#cmdk .ft kbd{font:12px system-ui;padding:1px 6px;border:1px solid var(--line);border-radius:6px;background:var(--soft)}
#cmdk .flt{display:flex;gap:6px;flex-wrap:wrap;padding:8px 14px;border-bottom:1px solid var(--line)}
#cmdk .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);min-height:0}
#cmdk ul{list-style:none;margin:0;padding:6px;overflow:auto;border-right:1px solid var(--line)}
#cmdk li{padding:8px 10px;border-radius:10px;cursor:pointer;display:grid;gap:2px}
#cmdk li[aria-selected=true]{background:var(--tint);outline:2px solid var(--acc)}
#cmdk li .c{font-size:12px;color:var(--mut)}#cmdk li .t{font-weight:600}#cmdk li .x{font-size:13px;color:var(--mut);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#cmdk li .k{font-size:11px;padding:0 6px;border-radius:99px;background:var(--soft);margin-left:6px;font-weight:500}
#cmdk mark{background:var(--mark);color:inherit;border-radius:3px}
#cmdk .pv{padding:14px 16px;overflow:auto}#cmdk .pv h3{margin:2px 0 8px}#cmdk .pv .c{font-size:13px;color:var(--mut)}#cmdk .pv p{white-space:pre-wrap}
#cmdk .ft{display:flex;gap:12px;flex-wrap:wrap;align-items:center;padding:8px 14px;border-top:1px solid var(--line);font-size:13px;color:var(--mut)}
#cmdk .empty{padding:18px;color:var(--mut)}
#cmdk .rec{display:flex;gap:6px;flex-wrap:wrap;padding:8px 6px}
@media(max-width:760px){#cmdk{padding:0}#cmdk .box{max-height:100vh;height:100vh;border-radius:0}#cmdk .body{grid-template-columns:1fr}#cmdk .pv{display:none}#cmdk ul{border-right:0}#cmdk .ft .hint{display:none}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="cmdk" role="dialog" aria-modal="true" aria-label="Tìm kiếm và lệnh"><div class="box">
<div class="in"><span aria-hidden="true">🔎</span><input id="cmdq" role="combobox" aria-expanded="true" aria-controls="cmdl" aria-autocomplete="list" autocomplete="off" placeholder="Tìm bài học, tài liệu, ghi chú, lệnh… (không cần dấu)"><kbd>Esc</kbd></div>
<div class="flt" role="group" aria-label="Lọc">${[['all','Tất cả'],['content','Nội dung học'],['lib','Thư viện & ghi chú'],['command','Lệnh']].map(([k,t],i)=>`<button type="button" class="chip${i?'':' on'}" data-f="${k}">${t}</button>`).join('')}</div>
<div class="body"><ul id="cmdl" role="listbox" aria-label="Kết quả"></ul><div class="pv" id="cmdp" aria-live="polite"></div></div>
<div class="ft"><span class="hint"><kbd>↑</kbd><kbd>↓</kbd> chọn · <kbd>Enter</kbd> mở · <kbd>Esc</kbd> đóng</span><span id="cmdn"></span><button type="button" class="btn sm ghost" id="cmdall" hidden>Xem tất cả kết quả</button></div></div></div>`);
const O=document.getElementById('cmdk'),Q=document.getElementById('cmdq'),UL=document.getElementById('cmdl'),PV=document.getElementById('cmdp');
const idx=S.createIndex();let built=false,res=[],sel=0,flt='all',back=null;
addEventListener('l2:content',()=>{built=false});
const viewName=v=>{const a=document.querySelector(`#tabs a[data-v="${v}"]`);return a?a.childNodes[0].textContent.trim():''};
const catOf=el=>{const v=el.closest('.view');return v?viewName(v.dataset.tab||v.id):''};
function buildStatic(){if(built)return;idx.replace('content',S.collectDom(document,catOf));built=true}
const go=h=>{if(location.hash===h){typeof route==='function'&&route()}else location.hash=h};
const libUI=async()=>{await(g.L2Ready||Promise.resolve());return g.L2LibraryUI};
function commands(){const C=[...document.querySelectorAll('#tabs a[data-v]')].map(a=>({id:'cmd:'+a.dataset.v,kind:'command',title:'Mở mục: '+viewName(a.dataset.v),text:'',tags:['đi tới','mở','tab'],cat:'Lệnh',boost:4,run:()=>go('#'+a.dataset.v)}));
 const act=(id,t,tags,fn)=>C.push({id:'cmd:'+id,kind:'command',title:t,text:'',tags,cat:'Lệnh',boost:6,run:fn});
 act('newdoc','Tạo tài liệu mới trong Thư viện',['thêm','tài liệu','thư viện'],async()=>{go('#thu-vien');const u=await libUI();setTimeout(()=>document.querySelector('#thu-vien [data-lb="new"]')?.click(),60)});
 act('backup','Xuất bản sao lưu dữ liệu',['sao lưu','backup','xuất'],()=>{go('#thu-vien');setTimeout(()=>document.querySelector('#thu-vien .lbtabs [data-tab="backup"]')?.click(),60)});
 act('restore','Nhập (khôi phục) bản sao lưu',['phục hồi','nhập','restore'],()=>{go('#thu-vien');setTimeout(()=>document.querySelector('#thu-vien .lbtabs [data-tab="backup"]')?.click(),60)});
 act('trash','Mở Thùng rác',['xóa','khôi phục'],()=>{go('#thu-vien');setTimeout(()=>document.querySelector('#thu-vien .lbtabs [data-tab="trash"]')?.click(),60)});
 if(document.getElementById('khtn-san'))act('san','Mở Sân thử nghiệm hóa học',['trò chơi','sandbox','đốt','ném'],()=>go('#khtn-san'));
 if(document.getElementById('kttx3-a'))act('kttx','Luyện đề KTTX 3 Ngữ văn',['đề','thi thật','ngữ văn'],()=>go('#nv-kttx3'));
 act('notes','Mở Ghi chú',['ghi âm','ghi chú'],()=>go('#ghi-chu'));return C}
async function buildDynamic(){const out=[];const n=document.getElementById('notes');if(n&&n.value.trim())out.push({id:'legacy:notes',kind:'note',title:'Ghi chú của bạn',text:n.value,cat:'Ghi chú',run:()=>{go('#ghi-chu');setTimeout(()=>n.focus(),80)}});
 const db=await(g.L2Ready||Promise.resolve(null));if(db&&g.L2Library){try{const docs=await g.L2Library.listDocuments(db);const vs=new Map((await db.documentVersions.bulkGet(docs.map(d=>d.currentVersionId))).filter(Boolean).map(v=>[v.id,v]));
  for(const d of docs){const v=vs.get(d.currentVersionId)||{};const atts=(await db.attachments.bulkGet(v.attachmentIds||[])).filter(a=>a&&a.ocr&&a.ocr.text);const ocr=atts.map(a=>a.ocr.text).join('\n');const base=[d.description,v.textContent].filter(Boolean).join('\n');
   out.push({id:'doc:'+d.id,kind:'document',title:d.title,text:base+(ocr?'\n'+ocr:''),ocrFrom:ocr?base.length+1:null,tags:[...(d.tags||[]),d.subject].filter(Boolean),cat:'Thư viện',version:v.versionNumber,updatedAt:d.updatedAt,run:async()=>{go('#thu-vien');const u=await libUI();setTimeout(()=>u&&u.showDoc(d.id),60)}})}
  const docs2=new Map(docs.map(d=>[d.id,d]));for(const nt of await db.notes.toArray()){if(nt.status==='deleted'||String(nt.id).startsWith('legacy:'))continue;const d=docs2.get(nt.documentId);
   out.push({id:'note:'+nt.id,kind:'note',title:nt.title||'Ghi chú',text:nt.text,cat:d?'Ghi chú · '+d.title:'Ghi chú riêng',run:async()=>{go('#thu-vien');const u=await libUI();setTimeout(()=>{if(d&&u)u.showDoc(d.id);else document.querySelector('#thu-vien .lbtabs [data-tab="orph"]')?.click()},60)}})}}catch(e){}}
 idx.replace('document',out.filter(x=>x.kind==='document'));idx.replace('note',out.filter(x=>x.kind==='note'));idx.replace('command',commands())}
const FILTER={all:null,content:e=>e.kind==='content',lib:e=>e.kind==='document'||e.kind==='note',command:e=>e.kind==='command'};
const KIND={document:'Tài liệu',note:'Ghi chú',command:'Lệnh'};
function render(){const q=Q.value;res=q.trim()?S.search(idx,q,{limit:60,filter:FILTER[flt]}):[];
 if(!q.trim()){const R=recent();const C=idx.entries.filter(e=>e.kind==='command'&&e.boost>=6);res=C.map(e=>({entry:e,snippet:{text:'',ranges:[]},titleRanges:[]}));
  UL.innerHTML=(R.length?`<li role="presentation" style="cursor:default"><span class="c">Tìm gần đây</span><div class="rec">${R.map(x=>`<button type="button" class="chip" data-rq="${esc(x)}">${esc(x)}</button>`).join('')}</div></li>`:'')+res.map((r,i)=>item(r,i)).join('');sel=0;mark();document.getElementById('cmdn').textContent='';document.getElementById('cmdall').hidden=true;return}
 UL.innerHTML=res.length?(res[0].corrected?`<li role="presentation" class="empty" style="cursor:default">Không thấy “${esc(q)}”. Kết quả cho <b>${esc(res[0].corrected)}</b>:</li>`:'')+res.map((r,i)=>item(r,i)).join(''):`<li role="presentation" class="empty">Không tìm thấy “${esc(q)}”. Thử từ khác hoặc bỏ bớt từ.</li>`;
 sel=0;mark();document.getElementById('cmdn').textContent=res.length?`${res.length}${res.length>=60?'+':''} kết quả`:'';document.getElementById('cmdall').hidden=!res.some(r=>r.entry.kind==='content')}
const item=(r,i)=>{const e=r.entry;return`<li role="option" id="cmdo-${i}" data-i="${i}" aria-selected="false"><span class="c">${esc(e.cat||'')}${KIND[e.kind]?`<span class="k">${KIND[e.kind]}</span>`:''}${r.fuzzy?'<span class="k">gần đúng</span>':''}</span><span class="t">${hl(e.title,r.titleRanges)}</span>${r.snippet&&r.snippet.text&&r.where!=='title'?`<span class="x">${hl(r.snippet.text,r.snippet.ranges)}</span>`:''}</li>`};
function mark(){UL.querySelectorAll('[role=option]').forEach(li=>li.setAttribute('aria-selected',String(+li.dataset.i===sel)));const li=document.getElementById('cmdo-'+sel);Q.setAttribute('aria-activedescendant',li?li.id:'');li&&li.scrollIntoView({block:'nearest'});preview()}
function preview(){const r=res[sel];if(!r){PV.innerHTML='';return}const e=r.entry;const sn=e.kind==='command'?{text:'',ranges:[]}:S.snippet(e,S.tokens(Q.value),520);
 const inOcr=e.ocrFrom!=null&&Q.value.trim()&&(()=>{const t=S.tokens(Q.value)[0];const i=e._x.indexOf(t);return i>=e.ocrFrom})();
 PV.innerHTML=`<div class="c">${esc(e.cat||'')}${e.version?` · phiên bản ${e.version}`:''}${e.updatedAt?` · ${new Date(e.updatedAt).toLocaleDateString('vi-VN')}`:''}</div><h3>${hl(e.title,r.titleRanges)}</h3>${inOcr?'<p class="c">Khớp trong chữ nhận dạng từ ảnh (máy đọc, có thể sai).</p>':''}${sn.text?`<p>${hl(sn.text,sn.ranges)}</p>`:e.kind==='command'?'<p class="c">Bấm Enter để thực hiện.</p>':''}<button type="button" class="btn sm" data-open>${e.kind==='command'?'Thực hiện':'Mở'} →</button>`}
function open(q=''){back=document.activeElement;buildStatic();idx.replace('command',commands());O.classList.add('on');document.body.style.overflow='hidden';Q.value=q;render();Q.focus();Q.select();buildDynamic().then(()=>{if(O.classList.contains('on'))render()})}
function close(){O.classList.remove('on');document.body.style.overflow='';if(back&&back!==document.getElementById('q')&&back.focus)try{back.focus()}catch(e){}}
function choose(i=sel){const r=res[i];if(!r)return;remember(Q.value);close();const e=r.entry;if(e.run)return e.run();go(e.link)}
function showAll(){const q=Q.value;remember(q);const R=S.search(idx,q,{limit:500,filter:FILTER.content});close();const res2=document.getElementById('res');if(!res2)return;
 res2.innerHTML=R.map(r=>`<a href="${esc(r.entry.link)}"><span class="cat">${esc(r.entry.cat)}</span><div><b>${hl(r.entry.title,r.titleRanges)}</b><span>${hl(r.snippet.text,r.snippet.ranges)}</span></div></a>`).join('')||'<div class="empty">Không tìm thấy.</div>';
 const rq=document.getElementById('rq');if(rq)rq.textContent=`${R.length} kết quả cho “${q}”`;typeof show==='function'&&show('tim-kiem');scrollTo(0,0)}
Q.addEventListener('input',()=>render());
Q.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();if(res.length){sel=(sel+1)%res.length;mark()}}else if(e.key==='ArrowUp'){e.preventDefault();if(res.length){sel=(sel-1+res.length)%res.length;mark()}}
 else if(e.key==='Enter'){e.preventDefault();choose()}else if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Home'&&e.ctrlKey){sel=0;mark()}});
O.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}if(e.key==='Tab'){const F=[...O.querySelectorAll('input,button:not([hidden])')];const i=F.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();F[F.length-1].focus()}else if(!e.shiftKey&&i===F.length-1){e.preventDefault();F[0].focus()}}});
O.addEventListener('click',e=>{if(e.target===O)return close();const f=e.target.closest('[data-f]');if(f){flt=f.dataset.f;O.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===f));render();Q.focus();return}
 const rq=e.target.closest('[data-rq]');if(rq){Q.value=rq.dataset.rq;render();Q.focus();return}if(e.target.closest('[data-open]'))return choose();if(e.target.closest('#cmdall'))return showAll();
 const li=e.target.closest('[role=option]');if(li){sel=+li.dataset.i;choose()}});
UL.addEventListener('mousemove',e=>{const li=e.target.closest('[role=option]');if(li&&+li.dataset.i!==sel){sel=+li.dataset.i;mark()}});
const editable=el=>!!el&&(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.isContentEditable||!!el.closest('[contenteditable=""],[contenteditable="true"]'));
document.addEventListener('keydown',e=>{if(O.classList.contains('on'))return;
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopImmediatePropagation();open(editable(document.activeElement)?'':'');return}
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.stopImmediatePropagation();if(editable(document.activeElement))return;e.preventDefault();open()}},true);
const hq=document.getElementById('q');if(hq){hq.setAttribute('readonly','');hq.addEventListener('pointerdown',e=>{e.preventDefault();open(hq.value)});hq.addEventListener('focus',()=>{hq.blur();open(hq.value)});hq.placeholder='Tìm mọi thứ… (phím / hoặc Ctrl+K)'}
g.L2Palette={open,close,index:idx};
})(globalThis);
