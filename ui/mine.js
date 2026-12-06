/* “Bài của bạn”: người học tự thêm bài học, bài tập, đề, ghi chú vào bất kì khóa học nào (nút +).
   Lưu cục bộ: localStorage “tlht-mine” (đọc nhanh) và bản sao trong IndexedDB (kho notes, kind “course-item”) để
   sao lưu/khôi phục ở Thư viện mang theo. Không ghi đè im lặng: sửa giữ bản cũ trong lịch sử; xoá là xoá mềm, khôi phục được. */
(function(g){'use strict';
const KEY='tlht-mine';
const COURSES=[['cpp','C++','cpp'],['toan','Toán','bai-tap'],['ngu-van','Ngữ văn','ngu-van'],['khtn','KHTN','hoa-hoc'],['su-dia','Sử – Địa','lich-su-dia-li'],['anh','Tiếng Anh','tieng-anh']];
const KINDS=[['bai-tap','Bài tập'],['bai-hoc','Bài học'],['de','Đề'],['ghi-chu','Ghi chú']];
const CN=Object.fromEntries(COURSES.map(c=>[c[0],c])),KN=Object.fromEntries(KINDS);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
const uid=()=>(g.L2DB&&g.L2DB.uuid?g.L2DB.uuid():'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)).replace(/[^a-z0-9-]/gi,'');
let L=[];try{L=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(L))L=[]}catch(e){L=[]}
let db=null;
function save(){let ok=true;try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){ok=false}
 if(db)db.notes.bulkPut(L.map(x=>({id:'mine:'+x.id,documentId:null,kind:'course-item',status:x.deleted?'deleted':'active',updatedAt:x.updated,data:x}))).catch(()=>{});
 try{g.dispatchEvent(new Event('l2:content'))}catch(_){}return ok}
const live=c=>L.filter(x=>!x.deleted&&(!c||x.course===c));
const FIELDS=[['de','Đề bài / nội dung','textarea',8],['input','Input','textarea',3,'cpp'],['output','Output','textarea',2,'cpp'],['sin','Sample input','code',4,'cpp'],['sout','Sample output','code',2,'cpp'],['code','Code (lời giải)','code',12],['dapan','Đáp án / lời giải / ý chính','textarea',5],['note','Ghi chú','textarea',3]];
const fieldsFor=c=>FIELDS.filter(f=>!f[4]||f[4]===c);

/* ---------- hiển thị ---------- */
const css=`<style>
.mineadd{display:inline-flex;align-items:center;gap:6px}.mineadd b{font-size:20px;line-height:1}
.minesec{margin:28px 0 10px}.minesec .mh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.minesec .mh h2{margin:0;font-size:21px}
.minelist{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-top:10px}
.minecard{display:block;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--soft)}.minecard:hover{border-color:var(--acc)}
.minecard .k{font-size:12px;font-weight:700;color:var(--acc);text-transform:uppercase;letter-spacing:.05em}.minecard h3{margin:4px 0 2px;font-size:16.5px}.minecard small{color:var(--mut)}
.minepre{background:#141a22;color:#e6edf3;border-radius:12px;padding:12px 14px;overflow:auto;font:14px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre;margin:6px 0}
.minetext{white-space:pre-wrap;line-height:1.7}
.mineact{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
dialog.minedlg{border:0;border-radius:18px;padding:0;width:min(720px,96vw);max-height:92vh;background:var(--paper,#fff);color:var(--ink);box-shadow:0 24px 60px #0007}
dialog.minedlg::backdrop{background:#0009}
.minedlg form{display:flex;flex-direction:column;max-height:92vh}.minedlg .mdh{padding:16px 20px 6px}.minedlg .mdh h2{margin:0}
.minedlg .mbd{padding:6px 20px 10px;overflow:auto}.minedlg .mft{padding:12px 20px;border-top:1px solid var(--line);display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
.minedlg label{display:block;font-size:13.5px;font-weight:600;margin:10px 0 4px}
.minedlg input,.minedlg select,.minedlg textarea{width:100%;box-sizing:border-box;font:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
.minedlg textarea.mono{font:14px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:4}
.minedlg .mrow{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:560px){.minedlg .mrow{grid-template-columns:1fr}}
.minetoast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:80;background:#183126;color:#fff;padding:10px 16px;border-radius:12px;box-shadow:0 10px 30px #0006;display:flex;gap:12px;align-items:center}
.minetoast button{background:none;border:0;color:var(--acc);font:inherit;font-weight:700;cursor:pointer}
</style>`;
function card(x){return`<a class="minecard" href="#m-${x.id}"><div class="k">${esc(KN[x.kind]||x.kind)} · của bạn</div><h3>${esc(x.title)}</h3><small>${x.tags?esc(x.tags)+' · ':''}sửa ${new Date(x.updated).toLocaleDateString('vi')}</small></a>`}
function section(c){const items=live(c),del=L.filter(x=>x.deleted&&x.course===c);
 return`<div class="mh"><h2>Bài của bạn${items.length?` <small>${items.length}</small>`:''}</h2><button type="button" class="btn sm mineadd" data-mine-add="${c}"><b>+</b> Thêm bài</button></div>
 ${items.length?KINDS.map(([k,t])=>{const I=items.filter(x=>x.kind===k);return I.length?`<h3>${t}</h3><div class="minelist">${I.map(card).join('')}</div>`:''}).join(''):`<p class="note">Chưa có bài nào. Bấm <b>+ Thêm bài</b> để thêm bài học, bài tập, đề hay ghi chú của bạn.</p>`}
 ${del.length?`<details class="qz"><summary>Đã xoá (${del.length})</summary><div class="dc">${del.map(x=>`<p>${esc(x.title)} <button type="button" class="btn sm ghost" data-mine-restore="${x.id}">Khôi phục</button></p>`).join('')}</div></details>`:''}`}
function hosts(){for(const [c,,h] of COURSES){const host=document.getElementById(h);if(!host)continue;let s=host.querySelector(`:scope .minesec[data-course="${c}"]`);
  if(!s){s=document.createElement('section');s.className='minesec';s.dataset.course=c;const slot=host.querySelector('.mineslot');slot?slot.appendChild(s):host.appendChild(s)}s.innerHTML=section(c)}}
function hl(src){return g.CPP&&g.CPP.hl?g.CPP.hl(src):esc(src)}
function itemView(x){const c=CN[x.course]||COURSES[0];let A={};try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(_){}
 const f=x.f||{},blk=(k,t,code)=>f[k]?`<h3>${t}</h3>${code?`<pre class="minepre"><code>${k==='code'&&x.course==='cpp'?hl(f[k]):esc(f[k])}</code></pre>`:`<div class="minetext">${esc(f[k])}</div>`}`:'';
 return`<a class="back" href="#${c[2]}">← ${esc(c[1])}</a>
 <div class="dh"><div class="eyebrow">${esc(c[1])} · ${esc(KN[x.kind]||'')} · bài của bạn</div><h1>${esc(x.title)}</h1>${x.tags?`<div class="tags">${esc(x.tags)}</div>`:''}</div>
 <div class="mineact"><button type="button" class="btn sm" data-mine-edit="${x.id}">Sửa</button><button type="button" class="btn sm ghost" data-mine-del="${x.id}">Xoá</button>${(x.hist||[]).length?`<details class="qz" style="flex:1 1 100%"><summary>Lịch sử sửa (${x.hist.length})</summary><div class="dc">${x.hist.slice().reverse().map((h,i)=>`<p>${new Date(h.updated).toLocaleString('vi')} – “${esc(h.title)}” <button type="button" class="btn sm ghost" data-mine-rev="${x.id}|${x.hist.length-1-i}">Dùng lại bản này</button></p>`).join('')}</div></details>`:''}</div>
 ${blk('de','Đề bài / nội dung')}${blk('input','Input')}${blk('output','Output')}${f.sin||f.sout?`<div class="minerow" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">${f.sin?`<div><h3>Sample input</h3><pre class="minepre">${esc(f.sin)}</pre></div>`:''}${f.sout?`<div><h3>Sample output</h3><pre class="minepre">${esc(f.sout)}</pre></div>`:''}</div>`:''}
 ${f.dapan?`<details class="qz"><summary>Đáp án / lời giải</summary><div class="dc minetext">${esc(f.dapan)}</div></details>`:''}${blk('code','Code',true)}${blk('note','Ghi chú')}
 <label class="lbl2" style="display:block;margin-top:14px">Bài làm của bạn</label><textarea class="nvta" data-k="m-${x.id}-bailam"${x.course==='cpp'?' style="font-family:ui-monospace,Menlo,Consolas,monospace"':''} placeholder="Làm bài ở đây – tự lưu.">${esc(A['m-'+x.id+'-bailam']||'')}</textarea>
 <div class="panel"><h2>Ảnh bài của bạn</h2><div class="mine0"><button class="btn" type="button" data-add="m-${x.id}">Thêm ảnh</button><div class="thumbs" data-th="m-${x.id}"></div></div></div>`}
function views(){const main=$('main');for(const x of L){const id='m-'+x.id;let v=document.getElementById(id);
  if(x.deleted){if(v){if(v.classList.contains('on'))location.hash='#'+(CN[x.course]||COURSES[0])[2];v.remove()}continue}
  if(!v){v=document.createElement('div');v.id=id;main.appendChild(v)}v.className='view s detail'+(v.classList.contains('on')?' on':'');v.dataset.tab=(CN[x.course]||COURSES[0])[2];v.dataset.cat=(CN[x.course]||COURSES[0])[1]+' · Bài của bạn';v.innerHTML=itemView(x);
  g.L2Photos&&g.L2Photos.draw(id)}}
function render(){hosts();views()}

/* ---------- thêm / sửa ---------- */
let dlg;
function dialog(){if(dlg)return dlg;document.body.insertAdjacentHTML('beforeend',`<dialog class="minedlg" id="minedlg"><form method="dialog" novalidate><div class="mdh"><h2 id="minet">Thêm bài</h2></div><div class="mbd">
 <div class="mrow"><div><label for="minec">Khóa học</label><select id="minec">${COURSES.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</select></div><div><label for="minek">Loại</label><select id="minek">${KINDS.map(k=>`<option value="${k[0]}">${k[1]}</option>`).join('')}</select></div></div>
 <label for="minett">Tên bài <span style="color:#d04545">*</span></label><input id="minett" maxlength="160" placeholder="Ví dụ: Cắt dây điện" required>
 <label for="minetag">Nhãn (tuỳ chọn)</label><input id="minetag" maxlength="120" placeholder="Ví dụ: chặt nhị phân, buổi 06/12">
 <div id="minef"></div><p class="note" id="minemsg"></p></div>
 <div class="mft"><button type="button" class="btn sm ghost" id="minecancel">Huỷ</button><button type="submit" class="btn sm" id="minesave">Lưu bài</button></div></form></dialog>`);
 dlg=$('#minedlg');const fill=()=>{const c=$('#minec').value,old={};dlg.querySelectorAll('[data-f]').forEach(t=>old[t.dataset.f]=t.value);
  $('#minef').innerHTML=fieldsFor(c).map(([k,t,ty,r])=>`<label for="minef-${k}">${t}</label><textarea id="minef-${k}" data-f="${k}" rows="${r}"${ty==='code'?' class="mono" spellcheck="false"':''}>${esc(old[k]||'')}</textarea>`).join('')};
 dlg._fill=fill;$('#minec').addEventListener('change',fill);
 $('#minecancel').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Tab'&&t.classList&&t.classList.contains('mono')&&!e.shiftKey){e.preventDefault();const s=t.selectionStart;t.setRangeText('    ',s,t.selectionEnd,'end')}});
 dlg.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const title=$('#minett').value.trim();if(!title){$('#minemsg').textContent='Cần đặt tên bài.';$('#minett').focus();return}
  const f={};dlg.querySelectorAll('[data-f]').forEach(t=>{if(t.value.trim())f[t.dataset.f]=t.value.replace(/\s+$/,'')});const now=new Date().toISOString();let x;
  if(dlg._id){x=L.find(y=>y.id===dlg._id);x.hist=(x.hist||[]).concat([{title:x.title,kind:x.kind,course:x.course,tags:x.tags,f:x.f,updated:x.updated}]).slice(-20);Object.assign(x,{title,kind:$('#minek').value,course:$('#minec').value,tags:$('#minetag').value.trim(),f,updated:now})}
  else{x={id:uid(),title,kind:$('#minek').value,course:$('#minec').value,tags:$('#minetag').value.trim(),f,created:now,updated:now};L.push(x)}
  if(!save()){$('#minemsg').textContent='Bộ nhớ trình duyệt đã đầy – chưa lưu được. Hãy xoá bớt ảnh hoặc sao lưu rồi dọn dẹp ở Thư viện.';return}
  dlg.close();render();location.hash='#m-'+x.id});
 return dlg}
function openEditor(course,id){const d=dialog();const x=id&&L.find(y=>y.id===id);d._id=x?x.id:null;$('#minet').textContent=x?'Sửa bài':'Thêm bài';$('#minesave').textContent=x?'Lưu thay đổi':'Lưu bài';$('#minemsg').textContent='';
 if(!CN[course]){const v=document.querySelector('main .view.on');const t=v&&(v.dataset.tab||v.id);const m=COURSES.find(c=>c[2]===t);course=m?m[0]:'cpp'}
 $('#minec').value=x?x.course:course;$('#minek').value=x?x.kind:'bai-tap';$('#minett').value=x?x.title:'';$('#minetag').value=x?x.tags||'':'';
 $('#minef').innerHTML='';d._fill();if(x)d.querySelectorAll('[data-f]').forEach(t=>t.value=(x.f||{})[t.dataset.f]||'');
 d.showModal?d.showModal():d.setAttribute('open','');setTimeout(()=>$('#minett').focus(),30)}
function toast(t,undo){document.querySelectorAll('.minetoast').forEach(x=>x.remove());const el=document.createElement('div');el.className='minetoast';el.setAttribute('role','status');el.innerHTML=`<span>${esc(t)}</span>${undo?'<button type="button">Hoàn tác</button>':''}`;document.body.appendChild(el);
 if(undo)el.querySelector('button').addEventListener('click',()=>{undo();el.remove()});setTimeout(()=>el.remove(),6000)}

document.addEventListener('click',e=>{const a=e.target.closest('[data-mine-add],[data-mine-edit],[data-mine-del],[data-mine-restore],[data-mine-rev]');if(!a)return;e.preventDefault();
 if(a.dataset.mineAdd!==undefined)return openEditor(a.dataset.mineAdd);
 if(a.dataset.mineEdit)return openEditor(null,a.dataset.mineEdit);
 const id=a.dataset.mineDel||a.dataset.mineRestore||a.dataset.mineRev.split('|')[0];const x=L.find(y=>y.id===id);if(!x)return;
 if(a.dataset.mineDel){x.deleted=new Date().toISOString();save();render();toast(`Đã xoá “${x.title}”.`,()=>{delete x.deleted;save();render();location.hash='#m-'+x.id})}
 else if(a.dataset.mineRestore){delete x.deleted;save();render();location.hash='#m-'+x.id}
 else{const h=x.hist[+a.dataset.mineRev.split('|')[1]];const cur={title:x.title,kind:x.kind,course:x.course,tags:x.tags,f:x.f,updated:x.updated};x.hist.push(cur);Object.assign(x,{title:h.title,kind:h.kind,course:h.course,tags:h.tags,f:h.f,updated:new Date().toISOString()});save();render();toast('Đã dùng lại bản cũ (bản vừa rồi vẫn nằm trong lịch sử).')}});

g.MINE={COURSES,KINDS,open:openEditor,list:()=>L.slice(),render};
document.addEventListener('DOMContentLoaded',()=>{document.head.insertAdjacentHTML('beforeend',css);render();
 const h=location.hash.slice(1);if(h.startsWith('m-')&&document.getElementById(h)&&typeof g.route==='function')g.route();
 g.L2Ready&&g.L2Ready.then(async d=>{if(!d)return;db=d;try{
   // sau khi khôi phục bản sao lưu: lấy bài từ IndexedDB nếu localStorage chưa có
   const R=await d.notes.where('kind').equals('course-item').toArray();let add=0;for(const r of R){if(r.data&&!L.some(x=>x.id===r.data.id)){L.push(r.data);add++}}
   if(add){try{localStorage.setItem(KEY,JSON.stringify(L))}catch(_){}render()}else if(L.length)save()}catch(_){}})});
})(globalThis);
