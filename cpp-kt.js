/* C++ – Kỹ thuật cơ bản lập trình (10 chương) theo lộ trình của trang https://kythuat-coban-laptrinh-c.netlify.app/ (Team TPB & DWUY).
   Trang gốc không ghi giấy phép nên ở đây KHÔNG chép nội dung: ghi nhớ, bài toán, câu hỏi, code do Claude tự soạn; mọi code đã biên dịch và chạy thử (tools/kt/build_kt.py).
   Mỗi chương một trang #kt-01 … #kt-10: Ghi nhớ · Bài toán thường gặp · Trắc nghiệm · Đoán kết quả · Tìm và sửa lỗi · Ghi chú.
   Điểm: 1 điểm cho mỗi câu làm đúng ngay lần đầu, lưu ở localStorage 'tlht-kt'. */
(function(){
'use strict';
const D=window.KT_DATA||[],BUG=window.KT_BUG||[],view=document.getElementById('cpp');if(!view||!D.length)return;
const SRC='https://kythuat-coban-laptrinh-c.netlify.app/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hl=(window.CPP&&window.CPP.hl)||esc;
const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}};
let P=load('tlht-kt');const save=()=>{try{localStorage.setItem('tlht-kt',JSON.stringify(P))}catch(e){}};
let A=load('tlht-nvans');
const id=n=>'kt-'+String(n).padStart(2,'0');
const code=(s,cid)=>`<div class="cppbox"><button type="button" class="btn sm ghost cppcopy" data-copy="${cid}">Chép code</button><pre class="cppcode" id="${cid}"><code>${hl(s)}</code></pre></div>`;
const L='ABCD';
const total=c=>c.tn.length+c.doan.length+c.sua.length;
const got=c=>Object.keys(P).filter(k=>k.startsWith(id(c.n)+'-')&&!k.endsWith('#')&&P[k]===1).length;
const S='.cppv';
document.head.insertAdjacentHTML('beforeend',`<style>
${S} .ktgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
${S} .ktcard{display:block;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--soft)}${S} .ktcard:hover{border-color:var(--acc)}
${S} .ktcard b{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:9px;background:var(--tint);margin-right:8px;font-size:14px}${S} .ktcard small{display:block;opacity:.7;margin-top:4px}
${S} .ktbar{height:8px;border-radius:5px;background:var(--line);overflow:hidden;margin-top:6px}${S} .ktbar i{display:block;height:100%;background:#2c9c6a}
${S} .ktq{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0}
${S} .ktopts{display:grid;gap:6px;margin:8px 0}${S} .ktopt{text-align:left;font:inherit;font-size:15px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}
${S} .ktopt.right{border-color:#2c9c6a;background:#2c9c6a1f}${S} .ktopt.wrong{border-color:#d04545;background:#d045451a}
${S} .ktres{font-weight:700;margin:6px 0}${S} .ktres.ok{color:#2c9c6a}${S} .ktres.no{color:#d04545}
${S} .ktout{width:100%;min-height:60px;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
${S} .ktio{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}${S} .ktio pre{background:#141a22;color:#e6edf3;border-radius:10px;padding:8px 12px;margin:4px 0;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap}
${S} .ktsrc{font-size:14px;opacity:.85}
</style>`);
const sec=document.createElement('section');sec.className='cppsec';sec.id='ktcb';
function drawToc(){const T=D.reduce((s,c)=>s+total(c),0),G=D.reduce((s,c)=>s+got(c),0);
 sec.innerHTML=`<h2>Kỹ thuật cơ bản <small>${D.length} chương</small></h2>
<p class="note">Theo lộ trình 10 chủ đề của trang <a href="${SRC}" target="_blank" rel="noopener">Kỹ thuật lập trình C++ (Team TPB &amp; DWUY) ↗</a>. Mỗi chương: ghi nhớ, bài toán thường gặp (code đã chạy thử), trắc nghiệm, đoán kết quả, tìm và sửa lỗi. Nội dung do Claude tự soạn. Luyện thêm trên <a href="https://tpboj.io.vn/" target="_blank" rel="noopener">tpboj.io.vn ↗</a>.</p>
<p><b>Điểm: ${G}/${T}</b> <small class="note">(1 điểm cho mỗi câu đúng ngay lần đầu)</small></p>
<div class="ktgrid">${D.map(c=>{const g=got(c),t=total(c);return`<a class="ktcard s" href="#${id(c.n)}" data-cat="C++ · Kỹ thuật cơ bản"><b>${c.n}</b>${esc(c.t)}<small>${c.bai.length} bài toán · ${t} câu luyện · ${g}/${t} điểm</small><div class="ktbar"><i style="width:${t?g/t*100:0}%"></i></div></a>`}).join('')}</div>`}
drawToc();
const before=document.getElementById('cph')||view.querySelector('.mineslot');before?view.insertBefore(sec,before):view.appendChild(sec);
function page(c,i){const pid=id(c.n);
 return`<div class="view s detail cppv" id="${pid}" data-tab="cpp" data-cat="C++ · Kỹ thuật cơ bản"><a class="back" href="#ktcb">← Kỹ thuật cơ bản</a>
<div class="dh"><div class="eyebrow">C++ · Kỹ thuật cơ bản · Chương ${c.n}</div><h1>${esc(c.t)}</h1><p><b>Mục tiêu:</b> ${esc(c.mt)}</p><p class="ktsrc"><b class="ktsc" data-ktsc="${c.n}"></b> · Bài giảng gốc: <a href="${SRC}kt_${String(c.n).padStart(2,'0')}_${c.slug}" target="_blank" rel="noopener">chương ${c.n} trên trang Team TPB &amp; DWUY ↗</a></p></div>
<nav class="nvnav"><a href="#${pid}-y"><b>1</b>Ghi nhớ</a><a href="#${pid}-bai"><b>2</b>Bài toán thường gặp</a><a href="#${pid}-tn"><b>3</b>Trắc nghiệm</a><a href="#${pid}-doan"><b>4</b>Đoán kết quả</a><a href="#${pid}-sua"><b>5</b>Tìm và sửa lỗi</a><a href="#${pid}-ghi"><b>6</b>Chạy thử · ghi chú</a></nav>
<section class="cppsec s" id="${pid}-y" data-cat="Kỹ thuật cơ bản · ${esc(c.t)}"><h2>Ghi nhớ</h2><ul class="cphy">${c.y.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Khung code</h3>${code(c.mau,pid+'-mau')}</section>
<section class="cppsec" id="${pid}-bai"><h2>Bài toán thường gặp <small>${c.bai.length}</small></h2>${c.bai.map((b,j)=>`<div class="ktq s" id="${pid}-b${j+1}" data-cat="Kỹ thuật cơ bản · ${esc(c.t)}"><h3>${j+1}. ${esc(b.t)}</h3><p>${esc(b.de)}</p><div class="ktio"><div><b>Input mẫu</b><pre>${esc(b.in)}</pre></div><div><b>Output mẫu</b><pre>${esc(b.out)}</pre></div></div><details class="qz"><summary>Code lời giải (đã chạy đúng ví dụ)</summary><div class="dc">${code(b.code,pid+'-b'+(j+1)+'-code')}</div></details></div>`).join('')}</section>
<section class="cppsec" id="${pid}-tn"><h2>Trắc nghiệm <small>${c.tn.length}</small></h2>${c.tn.map((q,j)=>{const k=`${pid}-tn${j+1}`;return`<div class="ktq" data-ktk="${k}" data-ans="${q.a}"><p><b>Câu ${j+1}.</b> ${esc(q.q)}</p><div class="ktopts">${q.o.map((o,t)=>`<button type="button" class="ktopt" data-i="${t}"><b>${L[t]}.</b> ${esc(o)}</button>`).join('')}</div><div class="ktres" aria-live="polite"></div><details class="qz"><summary>Giải thích</summary><div class="dc"><p><b>Đáp án ${L[q.a]}.</b> ${esc(q.g)}</p></div></details></div>`}).join('')}</section>
<section class="cppsec" id="${pid}-doan"><h2>Đoán kết quả <small>${c.doan.length}</small></h2><p class="note">Gõ đúng output của chương trình (mỗi dòng một kết quả) rồi bấm Kiểm tra.</p>${c.doan.map((q,j)=>{const k=`${pid}-do${j+1}`;return`<div class="ktq" data-ktk="${k}"><p><b>Câu ${j+1}.</b> Chương trình sau in ra gì?</p>${code(q.code,k+'-code')}<textarea class="ktout" aria-label="Output bạn đoán" placeholder="Output…"></textarea><p><button type="button" class="btn sm" data-ktdoan="${k}">Kiểm tra</button></p><div class="ktres" aria-live="polite"></div><details class="qz"><summary>Đáp án</summary><div class="dc"><div class="ktio"><pre>${esc(q.out)}</pre></div><p>${esc(q.g)}</p></div></details></div>`}).join('')}</section>
<section class="cppsec" id="${pid}-sua"><h2>Tìm và sửa lỗi <small>${c.sua.length}</small></h2><p class="note">Mỗi chương trình có đúng một lỗi. Chọn loại lỗi, thử sửa trong ô bên dưới, rồi mở code đã sửa để so.</p>${c.sua.map((q,j)=>{const k=`${pid}-su${j+1}`;return`<div class="ktq" data-ktk="${k}" data-ans="${q.k}"><p><b>Câu ${j+1}.</b> ${esc(q.de)}</p>${code(q.bug,k+'-bug')}<div class="ktio"><div><b>Input thử</b><pre>${esc(q.in)}</pre></div><div><b>Output đúng</b><pre>${esc(q.out)}</pre></div></div><p><b>Lỗi thuộc loại nào?</b></p><div class="ktopts">${BUG.map((o,t)=>`<button type="button" class="ktopt" data-i="${t}"><b>${L[t]}.</b> ${esc(o)}</button>`).join('')}</div><div class="ktres" aria-live="polite"></div><textarea class="ktout nvta" data-k="${k}-edit" spellcheck="false" aria-label="Sửa code">${esc(A[k+'-edit']||q.bug)}</textarea><details class="qz"><summary>Code đã sửa và giải thích</summary><div class="dc"><p>${esc(q.g)}</p>${code(q.fix,k+'-fix')}</div></details></div>`}).join('')}</section>
<section class="cppsec" id="${pid}-ghi"><h2>Chạy thử · ghi chú</h2><p class="note">Trang này không chạy được C++. Bấm “Chép code” rồi chạy trên Code::Blocks / Dev-C++ / VS Code, hoặc nộp bài trên <a href="https://tpboj.io.vn/" target="_blank" rel="noopener">tpboj.io.vn ↗</a>.</p><textarea class="nvta" data-k="${pid}-note" style="font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="Ghi chú, code bạn tự viết cho chương này…">${esc(A[pid+'-note']||'')}</textarea></section>
<div class="pn">${i?`<a href="#${id(D[i-1].n)}">← Chương ${D[i-1].n}</a>`:'<span></span>'}${D[i+1]?`<a href="#${id(D[i+1].n)}">Chương ${D[i+1].n} →</a>`:''}</div>
<p class="note ktsrc">Nguồn chủ đề: trang Kỹ thuật lập trình C++ của Team TPB &amp; DWUY. Nội dung trên trang này do Claude tự soạn, code đã biên dịch và chạy thử.</p></div>`}
(document.querySelector('main')||view.parentElement).insertAdjacentHTML('beforeend',D.map(page).join(''));
const score=()=>{document.querySelectorAll('[data-ktsc]').forEach(b=>{const c=D.find(x=>x.n===+b.dataset.ktsc);b.textContent=`Điểm chương: ${got(c)}/${total(c)}`});drawToc()};
const restore=()=>document.querySelectorAll('.ktq[data-ktk]').forEach(q=>{const k=q.dataset.ktk,v=P[k+'#'];if(v==null)return;
 if(q.dataset.ans!=null){const a=+q.dataset.ans;q.querySelectorAll('.ktopt').forEach(b=>{const i=+b.dataset.i;b.classList.toggle('right',i===a);b.classList.toggle('wrong',i===v&&v!==a)});const r=q.querySelector('.ktres');r.textContent=v===a?'Đúng!':'Chưa đúng – đáp án đúng là '+L[a]+'.';r.className='ktres '+(v===a?'ok':'no')}
 else{const t=q.querySelector('textarea.ktout');if(t&&!t.value)t.value=v}});
restore();score();
document.addEventListener('click',e=>{
 const b=e.target.closest('.ktq[data-ans] .ktopt');
 if(b){const q=b.closest('.ktq'),k=q.dataset.ktk,a=+q.dataset.ans,i=+b.dataset.i;if(P[k]==null)P[k]=i===a?1:0;P[k+'#']=i;save();restore();score();return}
 const d=e.target.closest('[data-ktdoan]');
 if(d){const q=d.closest('.ktq'),k=q.dataset.ktk,c=D.find(x=>id(x.n)===k.split('-').slice(0,2).join('-')),j=+k.split('-do')[1]-1,want=c.doan[j].out;
  const norm=s=>s.replace(/\r/g,'').split('\n').map(l=>l.trim().replace(/\s+/g,' ')).join('\n').trim();
  const t=q.querySelector('textarea.ktout').value,ok=norm(t)===norm(want);if(P[k]==null)P[k]=ok?1:0;P[k+'#']=t;save();
  const r=q.querySelector('.ktres');r.textContent=ok?'Đúng!':'Chưa đúng – thử lại hoặc mở đáp án.';r.className='ktres '+(ok?'ok':'no');score()}
});
window.KT_N=D.length;
const h=location.hash.slice(1);if((h==='ktcb'||h.startsWith('kt-'))&&typeof window.route==='function')window.route();
})();
