/* C++ – Sổ tay Lập trình thi đấu theo lộ trình 30 chương của Competitive Programmer's Handbook (Antti Laaksonen).
   Đọc kèm bản dịch tiếng Việt: https://cph-laptrinhthidau-tpb.netlify.app/ (CC BY-NC-SA 4.0).
   Trang này KHÔNG chép bản dịch: ý chính và code mẫu do Claude tự viết; bài luyện là bài CSES, lời giải do Claude viết và đã chạy thử.
   Dữ liệu: cpp-cph-data.js (sinh từ tools/cph). Mục lục gắn vào tab C++ (#cpp), mỗi chương một trang #cph-01 … #cph-30. */
(function(){
'use strict';
const D=window.CPH_DATA||[],view=document.getElementById('cpp');if(!view||!D.length)return;
const SRC='https://cph-laptrinhthidau-tpb.netlify.app/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hl=(window.CPP&&window.CPP.hl)||esc;
const KEY='tlht-cph-done';
let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...done]))}catch(e){}};
let A={};try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){}
const id=n=>'cph-'+String(n).padStart(2,'0');
const code=(s,cid)=>`<div class="cppbox"><button type="button" class="btn sm ghost cppcopy" data-copy="${cid}">Chép code</button><pre class="cppcode" id="${cid}"><code>${hl(s)}</code></pre></div>`;
const S='.cppv';
document.head.insertAdjacentHTML('beforeend',`<style>
${S} .cphbar{height:10px;border-radius:6px;background:var(--line);overflow:hidden;margin:8px 0 4px;max-width:420px}${S} .cphbar i{display:block;height:100%;background:#2c9c6a;transition:width .3s}
${S} .cphpart{margin:14px 0 4px;font-size:15px;color:var(--acc);text-transform:uppercase;letter-spacing:.05em}
${S} .cphgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
${S} .cphcard{display:flex;gap:10px;align-items:center;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--soft)}${S} .cphcard:hover{border-color:var(--acc)}
${S} .cphcard b{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--tint);font-size:14px}${S} .cphcard.ok b{background:#2c9c6a;color:#fff}
${S} .cphcard small{display:block;opacity:.7}
${S} .cphy li{margin:5px 0;line-height:1.6}
${S} .cphbai{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0}${S} .cphbai h3{margin:0 0 4px;font-size:17px}${S} .cphbai h3 a{font-size:14px;font-weight:600;margin-left:6px}
${S} .cphdone{display:inline-flex;align-items:center;gap:8px;font-weight:600;cursor:pointer;padding:8px 14px;border-radius:12px;border:1px solid var(--line);background:var(--soft)}${S} .cphdone input{width:18px;height:18px}
${S} .cphsrc{font-size:14px;opacity:.85}
</style>`);
const parts=[...new Set(D.map(c=>c.p))];
function cards(){return parts.map(p=>`<div class="cphpart">${esc(p)}</div><div class="cphgrid">${D.filter(c=>c.p===p).map(c=>{const adv=c.p.includes('Chủ đề nâng cao');return`<a class="cphcard s${done.has(c.n)?' ok':''}" href="#${id(c.n)}" data-cat="C++ · Sổ tay LTTĐ"><b>${done.has(c.n)?'✓':c.n}</b><span>${esc(c.t)}<small>${c.bai.length} bài luyện${adv?' · 🔒 Chuyên sâu':''}</small></span></a>`}).join('')}</div>`).join('')}
const sec=document.createElement('section');sec.className='cppsec';sec.id='cph';
function drawToc(){const k=D.filter(c=>done.has(c.n)).length;
 sec.innerHTML=`<h2>Sổ tay Lập trình thi đấu <small>${D.length} chương</small></h2>
<p class="note">Theo lộ trình 30 chương của <i>Competitive Programmer's Handbook</i> (Antti Laaksonen). Mỗi chương: mục tiêu, ý chính, code mẫu, bài luyện CSES có gợi ý và lời giải đã chạy thử. Đọc bài giảng đầy đủ trong <a href="${SRC}" target="_blank" rel="noopener">bản dịch tiếng Việt ↗</a>.</p>
<div class="cphbar" role="progressbar" aria-valuemin="0" aria-valuemax="${D.length}" aria-valuenow="${k}"><i style="width:${k/D.length*100}%"></i></div><small>Đã học xong ${k}/${D.length} chương</small>${cards()}`}
drawToc();
const slot=view.querySelector('.mineslot');slot?view.insertBefore(sec,slot):view.appendChild(sec);
function page(c,i){const pid=id(c.n);
 const adv=c.p.includes('Chủ đề nâng cao');
 return`<div class="view s detail cppv" id="${pid}" data-tab="cpp" data-cat="C++ · Sổ tay LTTĐ"${adv?' data-access-level="advanced"':''}><a class="back" href="#cph">← Sổ tay LTTĐ</a>
<div class="dh"><div class="eyebrow">C++ · Sổ tay LTTĐ · ${esc(c.p)}</div><h1>Chương ${c.n}. ${esc(c.t)}</h1><p><b>Mục tiêu:</b> ${esc(c.mt)}</p>
<p class="cphsrc">Đọc bài giảng đầy đủ: <a href="${SRC}" target="_blank" rel="noopener">bản dịch tiếng Việt ↗</a>, chương ${c.n}.</p></div>
<nav class="nvnav"><a href="#${pid}-y"><b>1</b>Ý chính</a><a href="#${pid}-mau"><b>2</b>Code mẫu</a><a href="#${pid}-bai"><b>3</b>Bài luyện</a><a href="#${pid}-ghi"><b>4</b>Ghi chú</a></nav>
<section class="cppsec s" id="${pid}-y" data-cat="Sổ tay LTTĐ · ${esc(c.t)}"><h2>Ý chính</h2><ul class="cphy">${c.y.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
<section class="cppsec" id="${pid}-mau"><h2>Code mẫu</h2>${code(c.mau,pid+'-code-mau')}</section>
<section class="cppsec" id="${pid}-bai"><h2>Bài luyện <small>${c.bai.length}</small></h2>${c.them?'<p class="note">Bản dịch chưa có danh sách bài cho chương này; đây là các bài CSES cùng chủ đề do Claude chọn.</p>':''}
${c.bai.map((b,j)=>`<div class="cphbai s" id="${pid}-b${j+1}" data-cat="CSES · ${esc(c.t)}"><h3>${j+1}. ${esc(b.ten)}<a href="https://cses.fi/problemset/task/${b.task}" target="_blank" rel="noopener">CSES ${b.task} ↗</a></h3><p><b>Gợi ý:</b> ${esc(b.goi)}</p>
<details class="qz"><summary>Lời giải C++</summary><div class="dc">${code(b.code,pid+'-sol-'+(j+1))}</div></details></div>`).join('')}</section>
<section class="cppsec" id="${pid}-ghi"><h2>Ghi chú</h2><textarea class="nvta" data-k="${pid}-note" style="font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="Ghi chú, code bạn tự viết cho chương này…">${esc(A[pid+'-note']||'')}</textarea>
<p style="margin-top:12px"><label class="cphdone"><input type="checkbox" data-cphdone="${c.n}"${done.has(c.n)?' checked':''}> Đã học xong chương này</label></p></section>
<div class="pn">${i?`<a href="#${id(D[i-1].n)}">← Chương ${D[i-1].n}</a>`:'<span></span>'}${D[i+1]?`<a href="#${id(D[i+1].n)}">Chương ${D[i+1].n} →</a>`:''}</div>
<p class="note cphsrc">Nguồn: lộ trình theo <i>Competitive Programmer's Handbook</i> của Antti Laaksonen; bản dịch tiếng Việt tại trang liên kết ở trên (giấy phép CC BY-NC-SA 4.0). Ý chính và code ở đây do Claude tự viết; bài luyện lấy từ CSES Problem Set.</p></div>`}
(document.querySelector('main')||view.parentElement).insertAdjacentHTML('beforeend',D.map(page).join(''));
document.addEventListener('change',e=>{const t=e.target.closest('[data-cphdone]');if(!t)return;const n=+t.dataset.cphdone;t.checked?done.add(n):done.delete(n);save();drawToc()});
window.CPH_N=D.length;
const h=location.hash.slice(1);if((h==='cph'||h.startsWith('cph-'))&&typeof window.route==='function')window.route();
})();
