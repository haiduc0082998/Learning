/* Ngân hàng bài tập – mục riêng (#ngan-hang). Gom câu hỏi của mọi môn, mỗi câu một trang.
   Dữ liệu: các file nh-*.js và toan-thucte.js đẩy vào window.NH_ITEMS trước khi file này chạy.
   Một câu: {id, mon, dang, nguon, so, kieu:'tn'|'tl', de, fig?, opts?:[A,B,C,D], ans?:0..3, sol}
   Kí hiệu [a|b] = phân số a/b. Trắc nghiệm: bấm chọn đáp án, lưu ở localStorage 'tlht-nh-tn'; tự luận: ô làm bài lưu ở 'tlht-nvans'. */
(function(){'use strict';
const IT=(window.NH_ITEMS||[]).filter(x=>x&&x.id);window.NH_N=IT.length;
document.addEventListener('DOMContentLoaded',()=>{
 const view=document.getElementById('ngan-hang'),main=document.querySelector('main');if(!view||!main)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=s=>{let t=esc(s);for(let k=0;k<3;k++)t=t.replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');return t};
 const lines=s=>String(s||'').split('\n').map(l=>`<p>${fr(l)}</p>`).join('');
 const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}};
 let A=load('tlht-nvans'),TN=load('tlht-nh-tn');
 const saveTN=()=>{try{localStorage.setItem('tlht-nh-tn',JSON.stringify(TN))}catch(e){}};
 const L='ABCD';
 const state=it=>it.kieu==='tn'?(TN[it.id]==null?'':TN[it.id]===it.ans?'ok':'sai'):(String(A[it.id]||'').trim()?'ok':'');
 const short=s=>{const t=String(s).split('\n')[0];return t.length>150?t.slice(0,147)+'…':t};
 document.head.insertAdjacentHTML('beforeend',`<style>
 #ngan-hang .nhf[hidden]{display:none}#ngan-hang .nhf{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px;align-items:center}#ngan-hang .nhf b{font-size:13px;opacity:.75;margin-right:4px}
 #ngan-hang .nhf button{font:inherit;font-size:14px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}#ngan-hang .nhf button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#1b1b1b;font-weight:700}
 #ngan-hang select{font:inherit;font-size:14px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);max-width:100%}
 #ngan-hang .nhsum{font-size:14px;opacity:.8;margin:4px 0 12px}
 #ngan-hang .nhgrp{margin:18px 0 6px;font-size:17px}
 #ngan-hang .nhlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
 #ngan-hang .nhcard{display:block;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--soft)}#ngan-hang .nhcard:hover{border-color:var(--acc)}
 #ngan-hang .nhcard .k{display:flex;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;margin-bottom:4px}#ngan-hang .nhcard .k span{padding:2px 8px;border-radius:999px;background:var(--tint)}
 .nhok{background:#2c9c6a!important;color:#fff}.nhsai{background:#d04545!important;color:#fff}.nhwarn{background:#d0454522!important}
 #ngan-hang .nhcard p{margin:4px 0 0;font-size:14.5px;line-height:1.5;opacity:.9}
 .nhtag{display:inline-block;padding:2px 10px;border-radius:999px;background:var(--tint);font-size:13px;font-weight:600;margin:0 6px 4px 0}
 .nhopts{display:grid;gap:8px;margin:12px 0}.nhopt{display:flex;gap:10px;align-items:flex-start;text-align:left;font:inherit;font-size:15.5px;line-height:1.5;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}
 .nhopt>b{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:var(--tint)}.nhopt p{margin:0}.nhopt img{max-height:90px;border-radius:8px}
 .nhopt.right{border-color:#2c9c6a;background:#2c9c6a1f}.nhopt.right>b{background:#2c9c6a;color:#fff}.nhopt.wrong{border-color:#d04545;background:#d045451a}.nhopt.wrong>b{background:#d04545;color:#fff}
 .nhres{font-weight:700;margin:6px 0}
 .nhimg{display:block;max-width:min(100%,420px);margin:10px 0;border-radius:10px;border:1px solid var(--line);background:#fff}
 </style>`);
 const mons=[...new Set(IT.map(x=>x.mon))];
 let fM='',fD='',fN='';
 view.innerHTML=`<div class="vh"><h1>Ngân hàng bài tập</h1><p>Mỗi câu một trang. Trắc nghiệm: bấm chọn đáp án để biết đúng/sai. Tự luận: làm vào ô (tự lưu) rồi mở lời giải. Lọc theo môn, dạng và đề. Lời giải do Claude soạn – đối chiếu với thầy cô.</p></div>
 <div class="nhf" data-g="m"></div><div class="nhf" data-g="d"></div>
 <div class="nhf"><b>Đề / nguồn</b><select aria-label="Lọc theo đề"></select></div>
 <div class="nhsum"></div><div class="nhbody"></div>`;
 const gm=view.querySelector('[data-g=m]'),gd=view.querySelector('[data-g=d]'),sel=view.querySelector('select'),sum=view.querySelector('.nhsum'),body=view.querySelector('.nhbody');
 const chips=(arr,cur,key)=>arr.map(([v,t])=>`<button type="button" data-${key}="${esc(v)}" aria-pressed="${v===cur}">${esc(t)}</button>`).join('');
 const cnt=f=>IT.filter(f).length;
 function draw(){
  gm.innerHTML='<b>Môn</b>'+chips([['','Tất cả ('+IT.length+')'],...mons.map(m=>[m,m+' ('+cnt(x=>x.mon===m)+')'])],fM,'nm');
  const inM=IT.filter(x=>!fM||x.mon===fM);
  const dangs=[...new Set(inM.map(x=>x.dang))];
  if(fD&&!dangs.includes(fD))fD='';
  gd.hidden=!fM;gd.innerHTML='<b>Dạng</b>'+chips([['','Tất cả'],...dangs.map(d=>[d,d+' ('+inM.filter(x=>x.dang===d).length+')'])],fD,'nd');
  const srcs=[...new Set(inM.map(x=>x.nguon))];if(fN&&!srcs.includes(fN))fN='';
  sel.innerHTML=`<option value="">Tất cả (${srcs.length} nguồn)</option>`+srcs.map(s=>`<option value="${esc(s)}"${s===fN?' selected':''}>${esc(s)}</option>`).join('');
  const L2=inM.filter(x=>(!fD||x.dang===fD)&&(!fN||x.nguon===fN));
  const dn=L2.filter(x=>state(x)).length;
  sum.textContent=`${L2.length} câu · đã làm ${dn}`;
  const groups=[...new Set(L2.map(x=>x.nguon))];
  body.innerHTML=groups.map(g=>{const xs=L2.filter(x=>x.nguon===g);return`<h3 class="nhgrp">${esc(g)} <small>${xs.length} câu</small></h3><div class="nhlist">${xs.map(card).join('')}</div>`}).join('')||'<p class="note">Không có câu nào.</p>';
 }
 function card(x){const st=state(x);return`<a class="nhcard" href="#${x.id}"><div class="k"><span>${esc(x.so)}</span><span>${esc(x.mon)}</span><span>${esc(x.dang)}</span>${x.kieu==='tn'?'<span>Trắc nghiệm</span>':''}${st==='ok'?'<span class="nhok">✓</span>':st==='sai'?'<span class="nhsai">✗ làm lại</span>':''}${x.nghi?'<span class="nhwarn">số liệu cần hỏi lại</span>':''}</div><p>${fr(short(x.de))}</p></a>`}
 draw();
 view.addEventListener('click',e=>{const m=e.target.closest('[data-nm]'),d=e.target.closest('[data-nd]');if(m){fM=m.dataset.nm;fD='';fN=''}else if(d)fD=d.dataset.nd;else return;draw()});
 sel.addEventListener('change',()=>{fN=sel.value;draw()});
 const opt=(x,i)=>`<button type="button" class="nhopt" data-nhid="${x.id}" data-i="${i}"><b>${L[i]}</b><div>${typeof x.opts[i]==='object'?`<img src="${x.opts[i].img}" alt="${esc(x.opts[i].alt||'')}">`:lines(x.opts[i])}</div></button>`;
 function page(x){const same=IT.filter(y=>y.nguon===x.nguon),j=same.indexOf(x);
  return`<div class="view s detail" id="${x.id}" data-tab="ngan-hang" data-cat="Ngân hàng · ${esc(x.mon)} · ${esc(x.dang)}"><a class="back" href="#ngan-hang">← Ngân hàng bài tập</a>
 <div class="dh"><div class="eyebrow">Ngân hàng bài tập · ${esc(x.mon)} · ${esc(x.nguon)}</div><h1>${esc(x.so)}</h1><div><span class="nhtag">${esc(x.dang)}</span>${x.kieu==='tn'?'<span class="nhtag">Trắc nghiệm</span>':''}</div></div>
 <section class="cau"><div class="ck1de">${lines(x.de)}</div>${x.fig||''}
 ${x.kieu==='tn'?`<div class="nhopts">${x.opts.map((_,i)=>opt(x,i)).join('')}</div><div class="nhres" aria-live="polite"></div><details class="qz"><summary>Đáp án và giải thích</summary><div class="dc ck1sol"><p><b>Đáp án: ${L[x.ans]}</b></p>${lines(x.sol)}</div></details>`
 :`<textarea class="nvta" data-k="${x.id}" placeholder="Bài làm của bạn…">${esc(A[x.id]||'')}</textarea><details class="qz"><summary>Lời giải</summary><div class="dc ck1sol">${lines(x.sol)}</div></details>`}</section>
 ${x.kieu==='tn'?'':`<div class="panel"><h2>Ảnh bài làm của bạn</h2><div class="mine0"><button class="btn" type="button" data-add="${x.id}">Thêm ảnh</button><div class="thumbs" data-th="${x.id}"></div></div></div>`}
 <div class="pn">${j>0?`<a href="#${same[j-1].id}">← ${esc(same[j-1].so)}</a>`:'<span></span>'}${same[j+1]?`<a href="#${same[j+1].id}">${esc(same[j+1].so)} →</a>`:''}</div></div>`}
 main.insertAdjacentHTML('beforeend',IT.map(page).join(''));
 const mark=x=>{const v=document.getElementById(x.id);if(!v||x.kieu!=='tn')return;const c=TN[x.id];
  v.querySelectorAll('.nhopt').forEach(b=>{const i=+b.dataset.i;b.classList.toggle('right',c!=null&&i===x.ans);b.classList.toggle('wrong',c!=null&&i===c&&c!==x.ans)});
  v.querySelector('.nhres').textContent=c==null?'':c===x.ans?'Đúng rồi!':'Chưa đúng – đáp án đúng là '+L[x.ans]+'.';
  if(c!=null)v.querySelector('details').open=true};
 IT.forEach(mark);
 main.addEventListener('click',e=>{const b=e.target.closest('.nhopt');if(!b)return;const x=IT.find(y=>y.id===b.dataset.nhid);if(!x)return;TN[x.id]=+b.dataset.i;saveTN();mark(x)});
 IT.forEach(x=>x.kieu!=='tn'&&window.L2Photos&&window.L2Photos.draw&&window.L2Photos.draw(x.id));
 window.addEventListener('hashchange',()=>{if(location.hash==='#ngan-hang'){A=load('tlht-nvans');draw()}});
 const old={'#tt-hki':'#ngan-hang','#tt-list':'#ngan-hang','#toan-thuc-te':'#ngan-hang','#tt-hki-b17':'#tt-hki-b5'};
 const redir=()=>{if(old[location.hash])location.replace(old[location.hash])};redir();window.addEventListener('hashchange',redir);
 const h=location.hash.slice(1);if(h&&(h==='ngan-hang'||IT.some(x=>x.id===h))&&typeof window.route==='function')window.route();
});
})();
