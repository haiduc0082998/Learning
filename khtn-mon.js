/* KHTN chia 3 mục Vật lí · Hóa học · Sinh học (lớp 6 – 9, SGK Kết nối tri thức với cuộc sống).
   Dữ liệu bài: KHTN_LT (khtn-6..9.js – ý chính, công thức, PhET) + KHTN_X (khtn-x-*.js – lý thuyết đầy đủ, ví dụ, ghi nhớ, câu hỏi).
   Mỗi bài một trang #kb-<lớp>-<bài>; mỗi môn một trang #khtn-ly / #khtn-hoa / #khtn-sinh. */
(function(){'use strict';
const LT=(window.KHTN_LT||[]).slice().sort((a,b)=>a.lop-b.lop);
/* môn của từng chương, theo thứ tự chương trong mỗi lớp: c = chung (Mở đầu) */
const MAP={6:'c h h h s s s l l l',7:'c h h l l l l s s s s',8:'c h h l l l l s s',9:'c l l l l l h h h h h s s s s'};
const MON=[['l','khtn-ly','Vật lí','⚡','Lực, năng lượng, âm thanh, ánh sáng, điện, từ, nhiệt, Trái Đất và bầu trời'],['h','khtn-hoa','Hóa học','⚗️','Chất, nguyên tử, phân tử, phản ứng hóa học, acid – base – muối, kim loại, chất hữu cơ'],['s','khtn-sinh','Sinh học','🌱','Tế bào, đa dạng sinh vật, trao đổi chất, cơ thể người, sinh thái, di truyền, tiến hóa']];
const ALL=[];
LT.forEach(g=>{const m=(MAP[g.lop]||'').split(' ');g.ch.forEach((c,ci)=>{const mon=m[ci]||'c';c.b.forEach(b=>ALL.push({lop:g.lop,ci,ch:c.t,mon,b,id:`kb-${g.lop}-${b.n}`}))})});
const N={};MON.forEach(([k])=>N[k]=ALL.filter(x=>x.mon===k).length);
window.KHTN_MON={ALL,MON,N};window.KHTN_MON_N=N;

document.addEventListener('DOMContentLoaded',()=>{
const $=(s,r=document)=>r.querySelector(s);const hub=$('#hoa-hoc'),main=$('main');if(!hub||!main)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eqh=s=>esc(s).replace(/→\(([^)]*)\)/g,'<span class="arr">→<sup>$1</sup></span>');
const X=window.KHTN_X||{},PH=window.PHET||{};const EMB=!/claude/i.test(location.hostname);
const phUrl=id=>`https://phet.colorado.edu/sims/html/${id}/latest/${id}_all.html?locale=vi`;
const phBox=id=>PH[id]?`<div class="phet"><span class="phk">Mô phỏng PhET</span><b>${esc(PH[id])}</b><span class="phb">${EMB?`<button type="button" class="btn sm" data-phet="${id}">Mở tại đây</button>`:''}<a class="btn sm ghost" href="${phUrl(id)}" target="_blank" rel="noopener">Mở trong tab mới ↗</a></span></div>`:'';
let A={};try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){}
const full=x=>!!X[`${x.lop}-${x.b.n}`];
document.head.insertAdjacentHTML('beforeend',`<style>
.kmon{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:16px 0 26px}
.kmon a{display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:16px;text-decoration:none;color:#fff;min-height:118px}
.kmon a.l{background:linear-gradient(135deg,#1f4f8a,#183a66)}.kmon a.h{background:linear-gradient(135deg,#7a3b8c,#4e2560)}.kmon a.s{background:linear-gradient(135deg,#2f7a43,#1d5530)}
.kmon b{font-size:22px}.kmon span{font-size:13.5px;opacity:.88}.kmon em{font-style:normal;font-weight:700;margin-top:auto;color:#ffe08a}
.klop{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.klop a{padding:6px 14px;border-radius:99px;border:1px solid var(--line);text-decoration:none;color:inherit;font-weight:600}.klop a:hover{border-color:var(--acc)}
.kch{margin:18px 0 6px;font-size:17px}.kls{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}
.kls a{display:flex;gap:10px;align-items:baseline;padding:10px 12px;border:1px solid var(--line);border-radius:12px;text-decoration:none;color:inherit;background:var(--soft)}.kls a:hover{border-color:var(--acc)}
.kls a i{font-style:normal;font-weight:700;color:var(--acc);min-width:52px}.kls a small{margin-left:auto;color:var(--mut);white-space:nowrap}
.kb .klt h3{margin:18px 0 6px}.kb .kgn{border-left:4px solid var(--acc);background:var(--tint);padding:10px 14px;border-radius:0 12px 12px 0}
.kb .kvd{border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:8px 0}.kb .kvd p{margin:4px 0}
.kb .kpn{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:22px}.kb .kpn a{max-width:48%}
.kopen{display:inline-block;margin-top:6px;font-weight:600}
</style>`);
/* --- hub KHTN: 3 mục --- */
const vh=$('#hoa-hoc .vh');const cards=`<div class="kmon" id="khtn-mon">${MON.map(([k,id,t,ic,d])=>`<a class="${k}" href="#${id}"><b>${ic} ${t}</b><span>${d}</span><span>${N[k]} bài · lớp 6 – 9</span><em>Vào học →</em></a>`).join('')}</div>`;
vh?vh.insertAdjacentHTML('afterend',cards):hub.insertAdjacentHTML('afterbegin',cards);
/* --- trang môn --- */
const chung=ALL.filter(x=>x.mon==='c');
const item=x=>`<a href="#${x.id}"><i>Bài ${x.b.n}</i><span>${esc(x.b.t)}</span>${full(x)?'<small>đầy đủ</small>':''}</a>`;
const monView=([k,id,t,ic])=>{const L=ALL.filter(x=>x.mon===k),lops=[...new Set(L.map(x=>x.lop))];
 return`<div class="view s detail" id="${id}" data-tab="${id}" data-cat="KHTN · ${t}"><a class="back" href="#hoa-hoc">← KHTN</a>
 <div class="dh"><div class="eyebrow">Khoa học tự nhiên · Kết nối tri thức với cuộc sống</div><h1>${ic} ${t} lớp 6 – 9</h1><p class="note">${L.length} bài, mỗi bài một trang: lý thuyết đầy đủ, công thức, ví dụ, ghi nhớ, câu tự kiểm tra. Nội dung do Claude soạn theo SGK – đối chiếu với sách và thầy cô.</p></div>
 <nav class="klop">${lops.map(l=>`<a href="#${id}-l${l}">Lớp ${l}</a>`).join('')}<a href="#${id}-mo-dau">Mở đầu (chung)</a></nav>
 ${lops.map(l=>{const chs=[...new Set(L.filter(x=>x.lop===l).map(x=>x.ch))];return`<section class="nvsec" id="${id}-l${l}"><h2>Lớp ${l}</h2>${chs.map(c=>`<h3 class="kch">${esc(c)}</h3><div class="kls">${L.filter(x=>x.lop===l&&x.ch===c).map(item).join('')}</div>`).join('')}</section>`}).join('')}
 <section class="nvsec" id="${id}-mo-dau"><h2>Mở đầu (chung cho cả ba phân môn)</h2><div class="kls">${chung.map(x=>`<a href="#${x.id}"><i>${x.lop}·${x.b.n}</i><span>${esc(x.b.t)}</span>${full(x)?'<small>đầy đủ</small>':''}</a>`).join('')}</div></section></div>`};
/* --- trang bài --- */
const monOf=k=>MON.find(m=>m[0]===k);
const bai=(x,i,arr)=>{const b=x.b,d=X[`${x.lop}-${b.n}`]||{},m=x.mon==='c'?null:monOf(x.mon),home=m?m[1]:'hoa-hoc',tab=m?m[1]:'hoa-hoc';
 const prev=arr[i-1],next=arr[i+1];
 return`<div class="view s detail kb" id="${x.id}" data-tab="${tab}" data-cat="KHTN ${x.lop} · ${m?m[2]:'Mở đầu'}"><a class="back" href="#${home}">← ${m?m[2]:'KHTN'}</a>
 <div class="dh"><div class="eyebrow">KHTN ${x.lop} · ${m?m[2]+' · ':''}${esc(x.ch)}</div><h1>Bài ${b.n}. ${esc(b.t)}</h1></div>
 <section class="nvsec"><h2>Ý chính</h2><ul class="kt">${b.p.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${b.c?`<div class="eqs">${b.c.map(e=>`<div class="eq">${eqh(e)}</div>`).join('')}</div><p class="note"><a href="#khtn-cong-thuc">Tính nhanh công thức →</a></p>`:''}</section>
 ${d.lt?`<section class="nvsec klt"><h2>Lý thuyết</h2>${d.lt.map(([h,L])=>`<h3>${esc(h)}</h3><ul class="kt">${L.map(p=>`<li>${eqh(p)}</li>`).join('')}</ul>`).join('')}</section>`:`<p class="note">Phần lý thuyết chi tiết của bài này đang được bổ sung.</p>`}
 ${d.vd&&d.vd.length?`<section class="nvsec"><h2>Ví dụ</h2>${d.vd.map(([q,a],j)=>`<div class="kvd"><p><b>Ví dụ ${j+1}.</b> ${eqh(q)}</p><details class="qz"><summary>Lời giải</summary><div class="dc">${a.split('\n').map(l=>`<p>${eqh(l)}</p>`).join('')}</div></details></div>`).join('')}</section>`:''}
 ${d.gn&&d.gn.length?`<section class="nvsec"><h2>Ghi nhớ</h2><div class="kgn"><ul class="kt">${d.gn.map(p=>`<li>${eqh(p)}</li>`).join('')}</ul></div></section>`:''}
 ${b.s?`<section class="nvsec">${phBox(b.s)}</section>`:''}
 ${d.q&&d.q.length?`<section class="nvsec"><h2>Tự kiểm tra</h2>${d.q.map(([q,a],j)=>`<section class="cau"><div class="lbl2">Câu ${j+1}</div><p><b>${eqh(q)}</b></p><textarea class="nvta" data-k="${x.id}-${j+1}" placeholder="Trả lời của bạn…">${esc(A[x.id+'-'+(j+1)]||'')}</textarea><details class="qz"><summary>Đáp án</summary><div class="dc">${a.split('\n').map(l=>`<p>${eqh(l)}</p>`).join('')}</div></details></section>`).join('')}</section>`:''}
 <label class="lbl2" style="display:block;margin-top:14px">Ghi chú của bạn</label><textarea class="nvta" data-k="${x.id}-note" placeholder="Ghi chú trên lớp, chỗ chưa hiểu…">${esc(A[x.id+'-note']||'')}</textarea>
 <div class="panel"><h2>Ảnh bài của bạn</h2><div class="mine0"><button class="btn" type="button" data-add="${x.id}">Thêm ảnh</button><div class="thumbs" data-th="${x.id}"></div></div></div>
 <nav class="kpn">${prev?`<a href="#${prev.id}">← Bài ${prev.b.n}${prev.lop!==x.lop?' (lớp '+prev.lop+')':''}. ${esc(prev.b.t)}</a>`:'<span></span>'}${next?`<a href="#${next.id}">Bài ${next.b.n}${next.lop!==x.lop?' (lớp '+next.lop+')':''}. ${esc(next.b.t)} →</a>`:''}</nav>
 <p class="note">Nội dung do Claude soạn theo SGK KHTN ${x.lop} (Kết nối tri thức) – đối chiếu với sách và thầy cô. <a href="#khtn-l${x.lop}-b${b.n}">Xem trong danh sách lớp ${x.lop}</a></p></div>`};
let html=MON.map(monView).join('');
for(const k of ['l','h','s','c']){const arr=ALL.filter(x=>x.mon===k);html+=arr.map((x,i)=>bai(x,i,arr)).join('')}
main.insertAdjacentHTML('beforeend',html);
/* thẻ bài trong danh sách theo lớp → mở trang bài */
ALL.forEach(x=>{const c=document.getElementById(`khtn-l${x.lop}-b${x.b.n}`);if(c&&!c.querySelector('.kopen'))c.insertAdjacentHTML('beforeend',`<a class="kopen" href="#${x.id}">Mở bài đầy đủ →</a>`)});
ALL.forEach(x=>window.L2Photos&&window.L2Photos.draw&&window.L2Photos.draw(x.id));
/* trang đã định tuyến trước khi các view được chèn */
const h=location.hash.slice(1),el=h&&document.getElementById(h);if(el&&el.closest('.kb,#khtn-ly,#khtn-hoa,#khtn-sinh')&&typeof window.route==='function')window.route();
});
})();
