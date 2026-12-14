/* Ôn luyện – Thi thử có bấm giờ · Ôn câu sai (lặp lại ngắt quãng) · Thống kê · Đồng bộ điện thoại ↔ máy tính.
   Dữ liệu câu hỏi: window.NH_ITEMS (ngân hàng). Mọi thứ lưu trong localStorage (khóa 'tlht-…'), không gửi lên mạng.
   – window.L2P.record(id, ok, src): ghi một lần trả lời (lịch sử 'tlht-hist', hộp ôn 'tlht-srs'). ngan-hang.js gọi khi chọn đáp án / tự chấm.
   – Thi thử: 'tlht-thi-cur' (bài đang làm, giữ khi tải lại), 'tlht-thi-hist' (lịch sử).
   – Đồng bộ: xuất/nhập mọi khóa 'tlht-*' (trừ ảnh Base64 cũ) dưới dạng mã chữ (nén) hoặc tệp; nhập = gộp, không ghi đè im lặng, có hoàn tác. */
(function(){'use strict';
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const DAY=864e5,BOX=[0,1,3,7,14,30];
const P={
 hist(){return LS.get('tlht-hist',{})},srs(){return LS.get('tlht-srs',{})},
 record(id,ok,src){if(!id)return;const H=P.hist(),S=P.srs(),now=Date.now();(H[id]=H[id]||[]).push([now,ok?1:0,src||'']);if(H[id].length>20)H[id]=H[id].slice(-20);LS.set('tlht-hist',H);
  const s=S[id];if(!ok)S[id]={box:1,due:now};else if(s){const b=s.box+1;if(b>5)delete S[id];else S[id]={box:b,due:now+BOX[b]*DAY}}LS.set('tlht-srs',S);document.dispatchEvent(new CustomEvent('l2:progress',{detail:{id,ok,src}}))},
 due(){const S=P.srs(),now=Date.now();return Object.entries(S).filter(([,s])=>s.due<=now).map(([id])=>id)}
};
window.L2P=P;
document.addEventListener('DOMContentLoaded',()=>{
 const IT=(window.NH_ITEMS||[]).filter(x=>x&&x.id),BY=new Map(IT.map(x=>[x.id,x]));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=s=>{let t=esc(s);t=t.replace(/!\[([^\]]*)\]\((data:image\/(?:png|jpe?g|gif|webp);base64,[A-Za-z0-9+\/=]+|https:\/\/[^)\s"'<>]+)\)/g,'<img class="bnimg" style="max-width:100%;vertical-align:middle" loading="lazy" src="$2" alt="$1">');for(let k=0;k<3;k++)t=t.replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');return t};
 const lines=s=>String(s||'').split('\n').map(l=>`<p>${fr(l)}</p>`).join('');
 const L='ABCD',n2=x=>(Math.round(x*100)/100).toLocaleString('vi-VN');
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const pick=(arr,k)=>shuffle(arr).slice(0,k);
 const href=x=>x.href||'#'+x.id;
 document.head.insertAdjacentHTML('beforeend',`<style>
 .olw .olcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin:10px 0}
 .olw .olcard{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--soft)}.olw .olcard h3{margin:0 0 4px}
 .olw .olbar{position:sticky;top:0;z-index:5;display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 12px;margin:0 -4px 10px;border-radius:12px;background:var(--bg,#fff);border:1px solid var(--line);box-shadow:0 2px 8px #0001}
 .olw .oltime{font:700 22px/1 ui-monospace,Menlo,Consolas,monospace}.olw .oltime.low{color:#d04545}
 .olw .olq{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0}.olw .olq .k{font-size:13px;font-weight:700;opacity:.75}
 .olw .olopt{display:flex;gap:10px;width:100%;text-align:left;font:inherit;font-size:15.5px;line-height:1.5;padding:9px 12px;margin:6px 0;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}
 .olw .olopt>b{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:var(--tint)}.olw .olopt p{margin:0}.olw .olopt img{max-height:80px}
 .olw .olopt.sel{border-color:var(--acc);background:var(--tint)}.olw .olopt.right{border-color:#2c9c6a;background:#2c9c6a1f}.olw .olopt.wrong{border-color:#d04545;background:#d045451a}
 .olw .olscore{font-size:28px;font-weight:800}.olw .olgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
 .olw .olbarh{height:10px;border-radius:6px;background:var(--line);overflow:hidden}.olw .olbarh i{display:block;height:100%;background:#2c9c6a}.olw .olbarh i.mid{background:#d9a43b}.olw .olbarh i.low{background:#d04545}
 .olw table.oltbl{border-collapse:collapse;width:100%;font-size:14.5px}.olw .oltbl td,.olw .oltbl th{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left}
 .olw textarea.olta{width:100%;min-height:90px;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
 .olw .olmsg{padding:8px 12px;border-radius:10px;margin:8px 0}.olw .olmsg.ok{background:#2c9c6a1f}.olw .olmsg.bad{background:#d045451a}.olw .olmsg.warn{background:#d9a43b22}
 .olw input.olself{width:70px;font:inherit;padding:4px 6px;border-radius:8px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
 </style>`);
 /* ================= 1) THI THỬ ================= */
 const pts=s=>{const m=String(s||'').match(/(\d+(?:[,.]\d+)?)/);return m?parseFloat(m[1].replace(',','.')):1};
 const CF={
  'Toán':{t:'Toán 9 – cấu trúc đề cuối kì I',min:90,desc:'Theo cấu trúc 8 đề ôn của lớp: 8 câu trắc nghiệm (2 điểm) + 5 bài tự luận (8 điểm). Lưu ý: hướng dẫn của Sở (CV 13086) cho đề chính thức 100% tự luận – xem Toán › Bài tập › Cấu trúc đề của Sở.',build(){const P=[];
    for(let k=1;k<=8;k++){const c=IT.filter(x=>new RegExp(`^nh-ck-\\d+-c${k}$`).test(x.id));if(c.length)P.push({id:pick(c,1)[0].id,p:.25})}
    [1.5,1.5,1.5,1,2.5].forEach((p,i)=>{const c=IT.filter(x=>new RegExp(`^nh-ck-\\d+-b${i+1}$`).test(x.id));if(c.length)P.push({id:pick(c,1)[0].id,p})});return P}},
  'KHTN':{t:'KHTN 9 – ôn tập cuối kì I',min:60,desc:'16 câu trắc nghiệm (4 điểm) + 3 bài tự luận (6 điểm).',build(){return [...pick(IT.filter(x=>/^nh-kh-\d+$/.test(x.id)),16).map(x=>({id:x.id,p:.25})),...pick(IT.filter(x=>/^nh-kh-tl\d+$/.test(x.id)),3).map(x=>({id:x.id,p:2}))]}},
  'Ngữ văn':{t:'Ngữ văn 9 – một đề trong bộ 30 đề',min:90,desc:'Đọc hiểu 6 câu (4 điểm) + Viết (6 điểm). Cần văn bản: mở đề gốc hoặc dán văn bản ở trang đề.',build(){const D=window.NV30||[];if(!D.length)return[];const d=pick(D,1)[0],p2=n=>String(n).padStart(2,'0');
    return [...d.qs.map(q=>({id:`nh-nv30-${p2(d.n)}-c${q.n}`,p:pts(q.d)})),{id:`nh-nv30-${p2(d.n)}-v`,p:6}]}},
  'Tin học':{t:'Tin học 9 – ôn tập cuối kì I',min:30,desc:'15 câu trắc nghiệm ngẫu nhiên, thang 10.',build(){return pick(IT.filter(x=>x.mon==='Tin học'),15).map(x=>({id:x.id,p:10/15}))}},
  'GDCD':{t:'GDCD 9 – ôn tập cuối kì I',min:45,desc:'12 câu trắc nghiệm (3 điểm) + 8 ý đúng/sai (2 điểm) + 2 câu tự luận (5 điểm).',build(){return [...pick(IT.filter(x=>/^nh-cd-\d+$/.test(x.id)),12).map(x=>({id:x.id,p:.25})),...pick(IT.filter(x=>/^nh-cd-ds/.test(x.id)),8).map(x=>({id:x.id,p:.25})),...pick(IT.filter(x=>/^nh-cd-tl/.test(x.id)),2).map(x=>({id:x.id,p:2.5}))]}},
  'GDĐP':{t:'Giáo dục địa phương 9 (TPHCM)',min:45,desc:'12 câu trắc nghiệm (6 điểm) + 2 câu tự luận (4 điểm).',build(){return [...pick(IT.filter(x=>/^nh-dp-\d+$/.test(x.id)),12).map(x=>({id:x.id,p:.5})),...pick(IT.filter(x=>/^nh-dp-tl/.test(x.id)),2).map(x=>({id:x.id,p:2}))]}},
  'HĐTN – Hướng nghiệp':{t:'HĐTN – Hướng nghiệp 9',min:45,desc:'16 câu trắc nghiệm (8 điểm) + 1 câu tự luận (2 điểm).',build(){return [...pick(IT.filter(x=>x.mon==='HĐTN – Hướng nghiệp'&&x.kieu==='tn'),16).map(x=>({id:x.id,p:.5})),...pick(IT.filter(x=>x.mon==='HĐTN – Hướng nghiệp'&&x.kieu==='tl'),1).map(x=>({id:x.id,p:2}))]}}
 };
 const TV=document.getElementById('thi-thu');let timer=null;
 const cur=()=>LS.get('tlht-thi-cur',null),setCur=v=>v?LS.set('tlht-thi-cur',v):localStorage.removeItem('tlht-thi-cur');
 const left=c=>Math.max(0,c.start+c.min*60e3-Date.now());
 const mmss=ms=>{const s=Math.ceil(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
 function tnScore(c){let s=0,m=0;for(const q of c.qs){const x=BY.get(q.id);if(!x||x.kieu!=='tn')continue;m+=q.p;if(c.ans[q.id]===x.ans)s+=q.p}return[s,m]}
 function tlMax(c){return c.qs.filter(q=>(BY.get(q.id)||{}).kieu==='tl').reduce((s,q)=>s+q.p,0)}
 function tlScore(c){return c.qs.filter(q=>(BY.get(q.id)||{}).kieu==='tl').reduce((s,q)=>s+Math.min(q.p,Math.max(0,+(c.self[q.id]||0))),0)}
 function drawThi(){if(!TV)return;clearInterval(timer);const c=cur();
  if(!c){const H=LS.get('tlht-thi-hist',[]);
   TV.innerHTML=`<div class="olw"><div class="vh"><h1>Thi thử</h1><p>Đề được trộn ngẫu nhiên từ ngân hàng theo cấu trúc đề cuối kì I. Đồng hồ đếm ngược vẫn chạy khi bạn tải lại trang; hết giờ tự nộp. Trắc nghiệm chấm ngay; tự luận bạn tự chấm theo lời giải.</p></div>
   <div class="olcards">${Object.entries(CF).map(([m,f])=>{const n=IT.filter(x=>x.mon===m).length;return`<div class="olcard"><h3>${esc(m)}</h3><p class="note">${esc(f.desc)}</p><p><b>${f.min} phút</b> · kho ${n} câu</p><button type="button" class="btn" data-thi="${esc(m)}"${n?'':' disabled'}>Bắt đầu</button></div>`}).join('')}</div>
   <h2>Lịch sử thi thử</h2>${H.length?`<table class="oltbl"><tr><th>Ngày</th><th>Môn</th><th>Trắc nghiệm</th><th>Tự luận</th><th>Tổng</th></tr>${H.slice().reverse().slice(0,20).map(h=>`<tr><td>${new Date(h.at).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'})}</td><td>${esc(h.mon)}</td><td>${n2(h.tn)}/${n2(h.tnMax)}</td><td>${h.tlMax?n2(h.tl)+'/'+n2(h.tlMax):'—'}</td><td><b>${n2(h.total)}</b>/10</td></tr>`).join('')}</table>`:'<p class="note">Chưa có lần thi nào.</p>'}</div>`;return}
  const done=!!c.submitted;const tn=tnScore(c),tlM=tlMax(c),tl=tlScore(c);
  TV.innerHTML=`<div class="olw"><div class="olbar">${done?`<span class="olscore">${n2(tn[0]+tl)}<small>/${n2(tn[1]+tlM)}</small></span><span>Trắc nghiệm ${n2(tn[0])}/${n2(tn[1])}${tlM?` · Tự luận (tự chấm) ${n2(tl)}/${n2(tlM)}`:''}</span><button type="button" class="btn" data-thisave>${c.saved?'Đã lưu ✓':'Lưu kết quả'}</button><button type="button" class="btn ghost" data-thinew>Thi đề khác</button>`
   :`<span class="oltime" id="oltime">${mmss(left(c))}</span><span>${esc(c.mon)} · ${c.qs.length} câu</span><button type="button" class="btn" data-thisubmit>Nộp bài</button><button type="button" class="btn ghost" data-thiquit>Bỏ bài</button>`}</div>
  <h1 style="margin-top:0">${esc(CF[c.mon]?CF[c.mon].t:c.mon)}</h1>${c.mon==='Ngữ văn'&&c.qs[0]?`<p class="note">Văn bản đọc hiểu: <a href="${esc(href(BY.get(c.qs[0].id)||{}).split('-c')[0])}" target="_blank" rel="noopener">mở trang đề gốc (để đọc/dán văn bản) ↗</a></p>`:''}
  ${c.qs.map((q,i)=>{const x=BY.get(q.id);if(!x)return'';const a=c.ans[q.id];
   return`<div class="olq" data-q="${esc(q.id)}"><div class="k">Câu ${i+1} · ${n2(q.p)} điểm · ${esc(x.dang)} · ${esc(x.nguon)}</div><div class="ck1de">${lines(x.de)}</div>${x.fig||''}
   ${x.kieu==='tn'?x.opts.map((o,t)=>`<button type="button" class="olopt${a===t?' sel':''}${done&&t===x.ans?' right':''}${done&&a===t&&t!==x.ans?' wrong':''}" data-o="${t}"${done?' disabled':''}><b>${L[t]}</b><div>${typeof o==='object'?`<img src="${o.img}" alt="${esc(o.alt||'')}">`:lines(o)}</div></button>`).join('')+(done?`<details class="qz"><summary>${a===x.ans?'✓ Đúng':a==null?'Bỏ trống':'✗ Sai'} – xem giải thích</summary><div class="dc ck1sol"><p><b>Đáp án ${L[x.ans]}</b></p>${lines(x.sol)}</div></details>`:'')
   :`<textarea class="olta" data-tl="${esc(q.id)}"${done?' readonly':''} placeholder="Bài làm…">${esc(a||'')}</textarea>${done?`${window.L2SUM?window.L2SUM.html(x.sol,esc):''}<details class="qz" open><summary>Lời giải / hướng dẫn chấm</summary><div class="dc ck1sol">${lines(x.sol)}</div></details><p>Tự chấm: <input class="olself" type="number" min="0" max="${q.p}" step="0.25" data-self="${esc(q.id)}" value="${c.self[q.id]??''}"> / ${n2(q.p)} điểm</p>`:''}`}</div>`}).join('')}
  ${done?'':'<p><button type="button" class="btn" data-thisubmit>Nộp bài</button></p>'}</div>`;
  if(!done){timer=setInterval(()=>{const c2=cur();if(!c2||c2.submitted){clearInterval(timer);return}const ms=left(c2),el=document.getElementById('oltime');if(el){el.textContent=mmss(ms);el.classList.toggle('low',ms<5*60e3)}if(ms<=0){clearInterval(timer);submit(true)}},1000)}}
 function submit(auto){const c=cur();if(!c||c.submitted)return;c.submitted=Date.now();c.auto=!!auto;setCur(c);
  for(const q of c.qs){const x=BY.get(q.id);if(x&&x.kieu==='tn'&&c.ans[q.id]!=null)P.record(x.id,c.ans[q.id]===x.ans,'thi')}
  drawThi();if(auto)TV.querySelector('.olbar').insertAdjacentHTML('afterend','<div class="olmsg warn">Hết giờ – bài đã được tự nộp.</div>');window.scrollTo(0,0)}
 if(TV){drawThi();
  TV.addEventListener('click',e=>{const t=e.target;let b;
   if((b=t.closest('[data-thi]'))){const m=b.dataset.thi,qs=CF[m].build();if(!qs.length)return;setCur({mon:m,qs,start:Date.now(),min:CF[m].min,ans:{},self:{}});drawThi();window.scrollTo(0,0);return}
   if((b=t.closest('.olopt'))&&!b.disabled){const c=cur();if(!c||c.submitted)return;const id=b.closest('[data-q]').dataset.q;c.ans[id]=+b.dataset.o;setCur(c);b.parentElement.querySelectorAll('.olopt').forEach(o=>o.classList.toggle('sel',o===b));return}
   if(t.closest('[data-thisubmit]')){const c=cur();const blank=c.qs.filter(q=>c.ans[q.id]==null||c.ans[q.id]==='').length;if(confirm(blank?`Còn ${blank} câu chưa làm. Nộp bài?`:'Nộp bài?'))submit(false);return}
   if(t.closest('[data-thiquit]')){if(confirm('Bỏ bài đang làm? Bài làm sẽ không được lưu.')){setCur(null);drawThi()}return}
   if(t.closest('[data-thinew]')){const c=cur();if(c&&!c.saved&&!confirm('Kết quả chưa lưu. Vẫn thi đề khác?'))return;setCur(null);drawThi();return}
   if(t.closest('[data-thisave]')){const c=cur();if(!c||c.saved)return;const tn=tnScore(c),tlM=tlMax(c),tl=tlScore(c),mx=tn[1]+tlM;const H=LS.get('tlht-thi-hist',[]);H.push({mon:c.mon,at:c.submitted,tn:tn[0],tnMax:tn[1],tl,tlMax:tlM,total:mx?(tn[0]+tl)/mx*10:0});LS.set('tlht-thi-hist',H.slice(-100));c.saved=true;setCur(c);drawThi();document.dispatchEvent(new CustomEvent('l2:progress'))}});
  TV.addEventListener('input',e=>{const t=e.target,c=cur();if(!c)return;
   if(t.dataset.tl&&!c.submitted){c.ans[t.dataset.tl]=t.value;setCur(c)}
   if(t.dataset.self){c.self[t.dataset.self]=t.value;setCur(c);const tn=tnScore(c),tl=tlScore(c),tlM=tlMax(c);const s=TV.querySelector('.olscore');if(s)s.innerHTML=`${n2(tn[0]+tl)}<small>/${n2(tn[1]+tlM)}</small>`;const sp=s&&s.nextElementSibling;if(sp)sp.textContent=`Trắc nghiệm ${n2(tn[0])}/${n2(tn[1])}${tlM?` · Tự luận (tự chấm) ${n2(tl)}/${n2(tlM)}`:''}`}})}
 /* ================= 2) ÔN CÂU SAI ================= */
 const OV=document.getElementById('on-sai');let ovq=null;
 function drawOn(){if(!OV)return;const S=P.srs(),due=P.due().filter(id=>BY.has(id)),all=Object.keys(S).filter(id=>BY.has(id));
  const next=Object.values(S).filter(s=>s.due>Date.now()).map(s=>s.due).sort((a,b)=>a-b)[0];
  OV.innerHTML=`<div class="olw"><div class="vh"><h1>Ôn câu sai</h1><p>Câu trắc nghiệm làm sai (ở Bài tập, Ngân hàng hay Thi thử) và câu tự luận bạn tự chấm “chưa đúng” sẽ vào đây. Làm đúng thì câu lùi lịch ôn (1 → 3 → 7 → 14 → 30 ngày); đúng đủ 5 lần thì coi như đã thuộc. Làm sai thì ôn lại từ đầu.</p></div>
  <div class="olgrid"><div class="olcard"><div class="olscore">${due.length}</div>cần ôn hôm nay</div><div class="olcard"><div class="olscore">${all.length}</div>câu đang trong danh sách ôn</div><div class="olcard"><div class="olscore">${next&&!due.length?new Date(next).toLocaleDateString('vi-VN'):'—'}</div>lượt ôn kế tiếp</div></div>
  <div id="olrun">${due.length?`<p><button type="button" class="btn" data-onstart>Bắt đầu ôn (${due.length} câu)</button></p>`:all.length?'<div class="olmsg ok">Hôm nay đã ôn xong. Quay lại vào ngày ôn kế tiếp nhé.</div>':'<div class="olmsg ok">Chưa có câu sai nào. Làm bài ở Bài tập hoặc Thi thử – câu sai sẽ tự vào đây.</div>'}</div>
  ${all.length?`<h2>Danh sách ôn</h2><table class="oltbl"><tr><th>Câu</th><th>Môn · dạng</th><th>Hộp</th><th>Ôn lúc</th></tr>${all.sort((a,b)=>S[a].due-S[b].due).map(id=>{const x=BY.get(id);return`<tr><td><a href="${esc(href(x))}">${esc(x.so)}</a><br><small class="note">${esc(x.nguon)}</small></td><td>${esc(x.mon)} · ${esc(x.dang)}</td><td>${S[id].box}/5</td><td>${S[id].due<=Date.now()?'<b>hôm nay</b>':new Date(S[id].due).toLocaleDateString('vi-VN')}</td></tr>`}).join('')}</table>`:''}</div>`}
 function runOn(){const due=shuffle(P.due().filter(id=>BY.has(id)));ovq={list:due,i:0,ok:0};stepOn()}
 function stepOn(){const box=document.getElementById('olrun');if(!box||!ovq)return;if(ovq.i>=ovq.list.length){box.innerHTML=`<div class="olmsg ok">Xong lượt ôn: đúng ${ovq.ok}/${ovq.list.length} câu.</div><p><button type="button" class="btn" data-onback>Về danh sách</button></p>`;ovq=null;return}
  const x=BY.get(ovq.list[ovq.i]);box.innerHTML=`<div class="olq" data-onq="${esc(x.id)}"><div class="k">Câu ${ovq.i+1}/${ovq.list.length} · ${esc(x.mon)} · ${esc(x.dang)} · ${esc(x.nguon)}</div><div class="ck1de">${lines(x.de)}</div>${x.fig||''}
  ${x.kieu==='tn'?x.opts.map((o,t)=>`<button type="button" class="olopt" data-ono="${t}"><b>${L[t]}</b><div>${typeof o==='object'?`<img src="${o.img}" alt="${esc(o.alt||'')}">`:lines(o)}</div></button>`).join(''):`<textarea class="olta" placeholder="Làm lại vào đây…"></textarea><p><button type="button" class="btn sm" data-onshow>Xem lời giải và tự chấm</button></p>`}<div class="olres"></div></div>`}
 if(OV){drawOn();OV.addEventListener('click',e=>{const t=e.target;let b;
  if(t.closest('[data-onstart]'))return runOn();if(t.closest('[data-onback]'))return drawOn();
  if((b=t.closest('[data-ono]'))&&ovq){const q=b.closest('[data-onq]'),x=BY.get(q.dataset.onq);if(q.dataset.done)return;q.dataset.done=1;const i=+b.dataset.ono,ok=i===x.ans;P.record(x.id,ok,'on');if(ok)ovq.ok++;
   q.querySelectorAll('.olopt').forEach(o=>{const k=+o.dataset.ono;o.classList.toggle('right',k===x.ans);o.classList.toggle('wrong',k===i&&!ok);o.disabled=true});
   q.querySelector('.olres').innerHTML=`<div class="olmsg ${ok?'ok':'bad'}">${ok?'Đúng – câu được lùi lịch ôn.':'Chưa đúng – đáp án '+L[x.ans]+'. Câu sẽ ôn lại.'}</div><details class="qz"><summary>Giải thích</summary><div class="dc ck1sol">${lines(x.sol)}</div></details><p><button type="button" class="btn" data-onnext>Câu tiếp →</button></p>`;return}
  if((b=t.closest('[data-onshow]'))){const q=b.closest('[data-onq]'),x=BY.get(q.dataset.onq);b.remove();q.querySelector('.olres').innerHTML=`${window.L2SUM?window.L2SUM.html(x.sol,esc):''}<details class="qz" open><summary>Lời giải</summary><div class="dc ck1sol">${lines(x.sol)}</div></details><p>Tự chấm: <button type="button" class="btn sm" data-onself="1">Làm đúng</button> <button type="button" class="btn sm ghost" data-onself="0">Chưa đúng</button></p>`;return}
  if((b=t.closest('[data-onself]'))&&ovq){const q=b.closest('[data-onq]');const ok=b.dataset.onself==='1';P.record(q.dataset.onq,ok,'on');if(ok)ovq.ok++;ovq.i++;return stepOn()}
  if(t.closest('[data-onnext]')&&ovq){ovq.i++;stepOn()}})}
 /* ================= 3) THỐNG KÊ ================= */
 const SV=document.getElementById('thong-ke');
 function drawStat(){if(!SV)return;const H=P.hist(),TN=LS.get('tlht-nh-tn',{}),A=LS.get('tlht-nvans',{});
  // gộp: lần trả lời gần nhất theo lịch sử; câu TN đã chọn trước khi có lịch sử vẫn tính theo lựa chọn đã lưu
  const last=id=>{const h=H[id];if(h&&h.length)return h[h.length-1][1];const x=BY.get(id);if(x&&x.kieu==='tn'&&TN[id]!=null)return TN[id]===x.ans?1:0;return null};
  const first=id=>{const h=H[id];if(h&&h.length)return h[0][1];return last(id)};
  const done=x=>last(x.id)!=null||(x.kieu==='tl'&&String(A[x.id]||'').trim());
  const mons=[...new Set(IT.map(x=>x.mon))];
  const row=(xs)=>{const d=xs.filter(done).length,g=xs.filter(x=>last(x.id)!=null),ok=g.filter(x=>last(x.id)===1).length,f=g.filter(x=>first(x.id)===1).length;return{n:xs.length,d,g:g.length,ok,f,acc:g.length?ok/g.length:null}};
  const bar=a=>a==null?'<span class="note">—</span>':`<div class="olbarh" title="${Math.round(a*100)}%"><i class="${a>=.8?'':a>=.6?'mid':'low'}" style="width:${Math.round(a*100)}%"></i></div><small>${Math.round(a*100)}%</small>`;
  const weak=[];for(const m of mons)for(const dg of new Set(IT.filter(x=>x.mon===m).map(x=>x.dang))){const r=row(IT.filter(x=>x.mon===m&&x.dang===dg));if(r.g>=2&&r.acc<.6)weak.push([m,dg,r])}
  weak.sort((a,b)=>a[2].acc-b[2].acc);
  const TH=LS.get('tlht-thi-hist',[]);const totG=IT.filter(x=>last(x.id)!=null).length,totOk=IT.filter(x=>last(x.id)===1).length;
  SV.innerHTML=`<div class="olw"><div class="vh"><h1>Thống kê</h1><p>Tính từ các câu bạn đã làm ở Bài tập, Ngân hàng, Thi thử và Ôn câu sai (trên máy này – dùng mục Đồng bộ để gộp tiến độ từ máy khác).</p></div>
  <div class="olgrid"><div class="olcard"><div class="olscore">${IT.filter(done).length}</div>/ ${IT.length} câu đã làm</div><div class="olcard"><div class="olscore">${totG?Math.round(totOk/totG*100)+'%':'—'}</div>tỉ lệ đúng (lần gần nhất, ${totG} câu đã chấm)</div><div class="olcard"><div class="olscore">${P.due().length}</div><a href="#on-sai">câu cần ôn hôm nay →</a></div><div class="olcard"><div class="olscore">${TH.length}</div><a href="#thi-thu">lần thi thử →</a></div></div>
  <h2>Dạng còn yếu</h2>${weak.length?`<table class="oltbl"><tr><th>Môn · dạng</th><th>Đúng</th><th></th></tr>${weak.slice(0,10).map(([m,dg,r])=>`<tr><td>${esc(m)} · ${esc(dg)}</td><td>${r.ok}/${r.g}</td><td style="width:40%">${bar(r.acc)}</td></tr>`).join('')}</table><p class="note">Dạng có ít nhất 2 câu đã chấm và tỉ lệ đúng dưới 60%. Vào Bài tập lọc đúng dạng này để luyện thêm.</p>`:'<p class="note">Chưa phát hiện dạng yếu (cần ít nhất 2 câu đã chấm trong một dạng).</p>'}
  <h2>Theo môn và dạng</h2>${mons.map(m=>{const xs=IT.filter(x=>x.mon===m),r=row(xs);return`<details class="qz"><summary><b>${esc(m)}</b> – đã làm ${r.d}/${r.n} · đúng ${r.g?Math.round(r.acc*100)+'%':'—'}</summary><div class="dc"><table class="oltbl"><tr><th>Dạng</th><th>Đã làm</th><th>Đúng lần đầu</th><th>Đúng (gần nhất)</th></tr>${[...new Set(xs.map(x=>x.dang))].map(dg=>{const q=row(xs.filter(x=>x.dang===dg));return`<tr><td>${esc(dg)}</td><td>${q.d}/${q.n}</td><td>${q.g?q.f+'/'+q.g:'—'}</td><td style="width:30%">${bar(q.acc)}</td></tr>`}).join('')}</table></div></details>`}).join('')}
  <h2>Điểm thi thử</h2>${TH.length?`<div style="display:flex;align-items:flex-end;gap:6px;height:140px;padding:8px;border:1px solid var(--line);border-radius:12px;overflow-x:auto">${TH.slice(-20).map(h=>`<div title="${esc(h.mon)} – ${n2(h.total)} điểm" style="flex:0 0 28px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%"><small>${n2(h.total)}</small><div style="width:22px;height:${Math.max(4,h.total*10)}%;border-radius:6px 6px 0 0;background:${h.total>=8?'#2c9c6a':h.total>=5?'#d9a43b':'#d04545'}"></div><small style="font-size:10px">${esc(h.mon.slice(0,4))}</small></div>`).join('')}</div>`:'<p class="note">Chưa có lần thi thử nào.</p>'}</div>`}
 if(SV)drawStat();
 /* ================= 4) ĐỒNG BỘ ================= */
 const DV=document.getElementById('dong-bo');
 const SKIP=new Set(['tlht-pics','tlht-sync-undo','tlht-thi-cur']);
 const collect=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('tlht-')&&!SKIP.has(k))d[k]=localStorage.getItem(k)}return d};
 const b64u=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 const unb64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
 const pipe=async(u8,T)=>new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(T)).arrayBuffer());
 async function encode(obj){const u=new TextEncoder().encode(JSON.stringify(obj));if(typeof CompressionStream==='function'){try{return 'SOT1Z.'+b64u(await pipe(u,new CompressionStream('deflate-raw')))}catch(e){}}return 'SOT1J.'+b64u(u)}
 async function decode(code){code=String(code||'').replace(/\s+/g,'');const m=code.match(/^SOT1([ZJ])\.([A-Za-z0-9_-]+)$/);if(!m)throw new Error('Mã không đúng định dạng (phải bắt đầu bằng SOT1).');let u=unb64u(m[2]);if(m[1]==='Z'){if(typeof DecompressionStream!=='function')throw new Error('Trình duyệt này không giải nén được mã – hãy dùng tệp.');u=await pipe(u,new DecompressionStream('deflate-raw'))}return JSON.parse(new TextDecoder().decode(u))}
 const pack=()=>({app:'so-on-tap',v:1,at:new Date().toISOString(),device:(navigator.userAgent.match(/iPhone|iPad|Android|Windows|Mac/)||['máy'])[0],data:collect()});
 function validate(o){if(!o||o.app!=='so-on-tap'||o.v!==1||typeof o.data!=='object')throw new Error('Không phải dữ liệu tiến độ của Sổ ôn tập.');const d={};let size=0;
  for(const [k,v] of Object.entries(o.data)){if(!/^tlht-[a-z0-9-]+$/i.test(k)||SKIP.has(k)||typeof v!=='string')continue;size+=v.length;d[k]=v}if(size>4.5e6)throw new Error('Dữ liệu quá lớn.');return{...o,data:d}}
 const parse=s=>{try{return JSON.parse(s)}catch(e){return undefined}};
 const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 // so sánh từng khóa: thêm mới / trùng khác nhau / giống nhau
 function diff(inc){const R={add:0,same:0,conf:0,keys:{}};for(const [k,v] of Object.entries(inc)){const cur=localStorage.getItem(k);const r={add:0,same:0,conf:0};
  if(cur==null){r.add=1}else{const a=parse(cur),b=parse(v);if(isObj(a)&&isObj(b)){for(const [kk,vv] of Object.entries(b)){if(!(kk in a))r.add++;else if(JSON.stringify(a[kk])===JSON.stringify(vv))r.same++;else r.conf++}}
   else if(Array.isArray(a)&&Array.isArray(b)){const S=new Set(a.map(x=>JSON.stringify(x)));for(const x of b)S.has(JSON.stringify(x))?r.same++:r.add++}else cur===v?r.same++:r.conf++}
  R.keys[k]=r;R.add+=r.add;R.same+=r.same;R.conf+=r.conf}return R}
 function merge(inc,prefer,auto){const undo={at:new Date().toISOString(),data:{}};let changed=0;const before={};for(const k of Object.keys(inc))before[k]=localStorage.getItem(k);
  for(const [k,v] of Object.entries(inc)){const cur=localStorage.getItem(k);undo.data[k]=cur;if(cur==null){localStorage.setItem(k,v);continue}
   const a=parse(cur),b=parse(v);let out;
   if(isObj(a)&&isObj(b)){out={...a};for(const [kk,vv] of Object.entries(b)){if(!(kk in a))out[kk]=vv;else if(prefer==='theirs')out[kk]=vv;else if(k==='tlht-hist'&&Array.isArray(a[kk])&&Array.isArray(vv)){const S=new Map([...a[kk],...vv].map(x=>[JSON.stringify(x),x]));out[kk]=[...S.values()].sort((p,q)=>p[0]-q[0]).slice(-20)}}
    if(k==='tlht-hist'&&prefer!=='theirs')for(const [kk,vv] of Object.entries(b))if(Array.isArray(a[kk])&&Array.isArray(vv)){const S=new Map([...a[kk],...vv].map(x=>[JSON.stringify(x),x]));out[kk]=[...S.values()].sort((p,q)=>p[0]-q[0]).slice(-20)}
    localStorage.setItem(k,JSON.stringify(out))}
   else if(Array.isArray(a)&&Array.isArray(b)){const S=new Map([...a,...b].map(x=>[JSON.stringify(x),x]));localStorage.setItem(k,JSON.stringify([...S.values()]))}
   else if(prefer==='theirs')localStorage.setItem(k,v)}
  for(const k of Object.keys(inc))if(localStorage.getItem(k)!==before[k])changed++;
  if(!auto)try{localStorage.setItem('tlht-sync-undo',JSON.stringify(undo))}catch(e){}return changed}
 window.L2Sync={collect,validate,merge,pack,SKIP};
 let pending=null;
 function drawSync(msg){if(!DV)return;const d=collect(),n=Object.keys(d).length,sz=Object.values(d).reduce((s,v)=>s+v.length,0),U=LS.get('tlht-sync-undo',null);
  DV.innerHTML=`<div class="olw"><div class="vh"><h1>Đồng bộ điện thoại ↔ máy tính</h1><p>Chuyển tiến độ (bài làm, đáp án đã chọn, văn bản đã dán, link, điểm, lịch sử thi thử, câu cần ôn…) sang máy khác. Không cần tài khoản, không gửi lên máy chủ: bạn tự chuyển mã hoặc tệp (Zalo, Messenger, email…).</p></div>${msg||''}
  <div class="olcard"><h3>1. Trên máy có tiến độ: xuất</h3><p class="note">${n} mục dữ liệu, khoảng ${Math.max(1,Math.round(sz/1024))} KB trước khi nén.</p>
  <p><button type="button" class="btn" data-sy="code">Tạo mã đồng bộ</button> <button type="button" class="btn ghost" data-sy="file">Tải tệp tiến độ</button>${navigator.share?' <button type="button" class="btn ghost" data-sy="share">Chia sẻ tệp…</button>':''}</p><div id="sycode"></div></div>
  <div class="olcard" style="margin-top:10px"><h3>2. Trên máy kia: nhập</h3><p class="note">Dán mã (bắt đầu bằng SOT1) hoặc chọn tệp .json vừa nhận.</p><textarea class="olta" id="syin" placeholder="Dán mã đồng bộ vào đây…"></textarea><p><button type="button" class="btn" data-sy="check">Kiểm tra mã</button> hoặc <input type="file" id="syfile" accept=".json,application/json"></p><div id="syprev"></div></div>
  ${U?`<div class="olcard" style="margin-top:10px"><h3>Hoàn tác</h3><p class="note">Lần nhập gần nhất: ${new Date(U.at).toLocaleString('vi-VN')}.</p><button type="button" class="btn ghost" data-sy="undo">Hoàn tác lần nhập đó</button></div>`:''}
  <p class="note" style="margin-top:12px">Tài liệu và ảnh trong <a href="#thu-vien">Thư viện</a> lưu riêng (IndexedDB) – chuyển bằng “Xuất sao lưu” trong Thư viện → tab Sao lưu.</p></div>`}
 if(DV){drawSync();
  DV.addEventListener('click',async e=>{const b=e.target.closest('[data-sy]');if(!b)return;const a=b.dataset.sy,out=document.getElementById('sycode');
   if(a==='code'){const c=await encode(pack());out.innerHTML=`<textarea class="olta" id="syout" readonly>${esc(c)}</textarea><p><button type="button" class="btn sm" data-sy="copy">Chép mã</button> <small class="note">${c.length.toLocaleString('vi-VN')} kí tự – gửi sang máy kia rồi dán vào ô “nhập”.</small></p>`;return}
   if(a==='copy'){const t=document.getElementById('syout');t.select();try{await navigator.clipboard.writeText(t.value);b.textContent='Đã chép ✓'}catch(_){document.execCommand('copy');b.textContent='Đã chép ✓'}return}
   if(a==='file'||a==='share'){const blob=new Blob([JSON.stringify(pack())],{type:'application/json'}),name=`so-on-tap-tien-do-${new Date().toISOString().slice(0,10)}.json`;
    if(a==='share'){try{await navigator.share({files:[new File([blob],name,{type:'application/json'})],title:'Tiến độ Sổ ôn tập'});return}catch(_){}}
    const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(u);l.remove()},1500);return}
   if(a==='check'){try{preview(validate(await decode(document.getElementById('syin').value)))}catch(err){document.getElementById('syprev').innerHTML=`<div class="olmsg bad">${esc(err.message)}</div>`}return}
   if(a==='apply'&&pending){const prefer=(DV.querySelector('input[name=sypref]:checked')||{}).value||'mine';merge(pending.data,prefer);pending=null;drawSync('<div class="olmsg ok">Đã gộp tiến độ. Đang tải lại trang để cập nhật…</div>');setTimeout(()=>location.reload(),900);return}
   if(a==='undo'){const U=LS.get('tlht-sync-undo',null);if(!U||!confirm('Khôi phục dữ liệu như trước lần nhập gần nhất?'))return;for(const [k,v] of Object.entries(U.data)){if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}localStorage.removeItem('tlht-sync-undo');drawSync('<div class="olmsg ok">Đã hoàn tác. Đang tải lại…</div>');setTimeout(()=>location.reload(),900)}});
  DV.addEventListener('change',async e=>{if(e.target.id!=='syfile')return;const f=e.target.files[0];if(!f)return;try{if(f.size>6e6)throw new Error('Tệp quá lớn.');preview(validate(JSON.parse(await f.text())))}catch(err){document.getElementById('syprev').innerHTML=`<div class="olmsg bad">${esc(err.message||'Tệp không đọc được.')}</div>`}})}
 function preview(o){pending=o;const R=diff(o.data);const NAME={'tlht-nvans':'Bài làm, văn bản dán, link','tlht-nh-tn':'Đáp án trắc nghiệm đã chọn','tlht-hist':'Lịch sử trả lời','tlht-srs':'Câu cần ôn','tlht-thi-hist':'Lịch sử thi thử','tlht-kt':'Điểm Kỹ thuật cơ bản (C++)','tlht-cph-done':'Chương Sổ tay LTTĐ đã học','tlht-mine':'Bài tự thêm','tlht-notes':'Ghi chú'};
  document.getElementById('syprev').innerHTML=`<div class="olmsg ok">Mã hợp lệ – tạo lúc ${new Date(o.at).toLocaleString('vi-VN')} trên ${esc(o.device||'máy khác')}.</div>
  <table class="oltbl"><tr><th>Dữ liệu</th><th>Thêm mới</th><th>Giống</th><th>Khác nhau</th></tr>${Object.entries(R.keys).map(([k,r])=>`<tr><td>${esc(NAME[k]||k)}</td><td>${r.add}</td><td>${r.same}</td><td>${r.conf?'<b>'+r.conf+'</b>':0}</td></tr>`).join('')}</table>
  ${R.conf?`<fieldset style="border:1px solid var(--line);border-radius:10px;margin-top:8px"><legend>${R.conf} mục khác nhau giữa hai máy</legend><label><input type="radio" name="sypref" value="mine" checked> Giữ bản trên máy này (chỉ thêm phần còn thiếu)</label><br><label><input type="radio" name="sypref" value="theirs"> Lấy bản từ máy kia cho các mục khác nhau</label></fieldset>`:''}
  <p><button type="button" class="btn" data-sy="apply">Gộp vào máy này</button> <small class="note">Có thể hoàn tác.</small></p>`}
 /* cập nhật khi có tiến độ mới / mở lại mục */
 document.addEventListener('l2:progress',()=>{drawStat();if(!ovq)drawOn()});
 window.addEventListener('hashchange',()=>{const h=location.hash;if(h==='#thong-ke')drawStat();if(h==='#on-sai'&&!ovq)drawOn();if(h==='#thi-thu'&&!(cur()&&!cur().submitted))drawThi()});
});
})();
