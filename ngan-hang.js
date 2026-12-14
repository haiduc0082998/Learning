/* Câu hỏi luyện tập + Ngân hàng bài tập.
   – Luyện tập: câu Toán hiện trong tab Bài tập (mục #bt-luyen-de), mỗi câu một trang luyện (#<id>).
   – Ngân hàng (#ngan-hang): kho lưu trữ để tra cứu – tìm kiếm (không dấu cũng được), lọc môn/dạng/đề, bấm câu xem ngay đáp án, lời giải.
   Dữ liệu: các file nh-*.js và toan-thucte.js đẩy vào window.NH_ITEMS trước khi file này chạy.
   Một câu: {id, mon, dang, nguon, so, kieu:'tn'|'tl', de, fig?, opts?:[A,B,C,D], ans?:0..3, sol}
   Kí hiệu [a|b] = phân số a/b. Trắc nghiệm: bấm chọn đáp án, lưu ở localStorage 'tlht-nh-tn'; tự luận: ô làm bài lưu ở 'tlht-nvans'. */
(function(){'use strict';
const IT=(window.NH_ITEMS||[]).filter(x=>x&&x.id);window.NH_N=IT.length;
document.addEventListener('DOMContentLoaded',()=>{
 const view=document.getElementById('ngan-hang'),main=document.querySelector('main');if(!view||!main)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=s=>{let t=esc(s);t=t.replace(/!\[([^\]]*)\]\((data:image\/(?:png|jpe?g|gif|webp);base64,[A-Za-z0-9+\/=]+|https:\/\/[^)\s"'<>]+)\)/g,'<img class="bnimg" style="max-width:100%;vertical-align:middle" loading="lazy" src="$2" alt="$1">');for(let k=0;k<3;k++)t=t.replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');return t};
 const lines=s=>String(s||'').split('\n').map(l=>`<p>${fr(l)}</p>`).join('');
 const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}};
 let A=load('tlht-nvans'),TN=load('tlht-nh-tn');
 const saveTN=()=>{try{localStorage.setItem('tlht-nh-tn',JSON.stringify(TN))}catch(e){}};
 const L='ABCD';
 const state=it=>it.kieu==='tn'?(TN[it.id]==null?'':TN[it.id]===it.ans?'ok':'sai'):(String(A[it.id]||'').trim()?'ok':'');
 const short=s=>{const t=String(s).replace(/!\[[^\]]*\]\([^)]*\)/g,'🖼').split('\n')[0];return t.length>150?t.slice(0,147)+'…':t};
 document.head.insertAdjacentHTML('beforeend',`<style>
 /*nhcss*/.nhwrap .nhcard[hidden]{display:none}.nhwrap .nhf[hidden]{display:none}.nhwrap .nhf{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px;align-items:center}.nhwrap .nhf b{font-size:13px;opacity:.75;margin-right:4px}
 .nhwrap .nhf button{font:inherit;font-size:14px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}.nhwrap .nhf button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#1b1b1b;font-weight:700}
 .nhwrap select{font:inherit;font-size:14px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);max-width:100%}
 .nhwrap .nhsum{font-size:14px;opacity:.8;margin:4px 0 12px}
 .nhwrap .nhgrp{margin:18px 0 6px;font-size:17px}
 .nhwrap .nhlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
 .nhwrap .nhcard{display:block;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--soft)}.nhwrap .nhcard:hover{border-color:var(--acc)}
 .nhwrap .nhcard .k{display:flex;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;margin-bottom:4px}.nhwrap .nhcard .k span{padding:2px 8px;border-radius:999px;background:var(--tint)}
 .nhok{background:#2c9c6a!important;color:#fff}.nhsai{background:#d04545!important;color:#fff}.nhwarn{background:#d0454522!important}
 .nhwrap .nhcard p{margin:4px 0 0;font-size:14.5px;line-height:1.5;opacity:.9}
 .nhtag{display:inline-block;padding:2px 10px;border-radius:999px;background:var(--tint);font-size:13px;font-weight:600;margin:0 6px 4px 0}
 .nhopts{display:grid;gap:8px;margin:12px 0}.nhopt{display:flex;gap:10px;align-items:flex-start;text-align:left;font:inherit;font-size:15.5px;line-height:1.5;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}
 .nhopt>b{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:var(--tint)}.nhopt p{margin:0}.nhopt img{max-height:90px;border-radius:8px}
 .nhopt.right{border-color:#2c9c6a;background:#2c9c6a1f}.nhopt.right>b{background:#2c9c6a;color:#fff}.nhopt.wrong{border-color:#d04545;background:#d045451a}.nhopt.wrong>b{background:#d04545;color:#fff}
 .nhres{font-weight:700;margin:6px 0}
 .nhimg{display:block;max-width:min(100%,420px);margin:10px 0;border-radius:10px;border:1px solid var(--line);background:#fff}
 </style>`);
 // nơi luyện tập của mỗi câu: Toán → tab Bài tập; môn khác (chưa có khóa riêng) → mục Ngân hàng
 const HOME=x=>x.mon==='KHTN'?'khtn-ck1':x.mon==='Ngữ văn'?'nv-ck1':x.mon==='Toán'?'bai-tap':x.mon==='Tin học'?'tin-bai-tap':x.mon==='HĐTN – Hướng nghiệp'?'hdtn-bai-tap':x.mon==='GDCD'?'gdcd-bai-tap':x.mon==='GDĐP'?'gddp-bai-tap':'ngan-hang';
 const TABOF={'nv-ck1':'ngu-van','khtn-ck1':'hoa-hoc'};
 const HOMEL={'nv-ck1':'← Ôn tập cuối kì I','khtn-ck1':'← KHTN · Ôn tập cuối kì I','bai-tap':'← Bài tập','tin-bai-tap':'← Tin học · Bài tập','hdtn-bai-tap':'← HĐTN · Bài tập','gdcd-bai-tap':'← GDCD · Bài tập','gddp-bai-tap':'← GDĐP · Bài tập','ngan-hang':'← Ngân hàng bài tập'};
 const BACK={'nv-ck1':'nv-ck1-ds','khtn-ck1':'khtn-ck1-ds','bai-tap':'bt-luyen-de','tin-bai-tap':'tin-bai-tap','hdtn-bai-tap':'hdtn-bai-tap','gdcd-bai-tap':'gdcd-bai-tap','gddp-bai-tap':'gddp-bai-tap','ngan-hang':'ngan-hang'};
 const strip=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
 const card=x=>{const st=state(x);return`<a class="nhcard" href="#${x.id}"><div class="k"><span>${esc(x.so)}</span><span>${esc(x.dang)}</span>${x.kieu==='tn'?'<span>Trắc nghiệm</span>':''}${st==='ok'?'<span class="nhok">✓</span>':st==='sai'?'<span class="nhsai">✗ làm lại</span>':''}${x.nghi?'<span class="nhwarn">số liệu cần hỏi lại</span>':''}</div><p>${fr(short(x.de))}</p></a>`};
 const chips=(arr,cur,key)=>arr.map(([v,t])=>`<button type="button" data-${key}="${esc(v)}" aria-pressed="${v===cur}">${esc(t)}</button>`).join('');
 /* ---------- 1) LUYỆN TẬP trong tab Bài tập (Toán) ---------- */
 const redraws=[];const drawBT=()=>redraws.forEach(f=>f());
 function practice(hostId,secId,items,head,intro,showSrcSel){
  items=items.filter(x=>!x.href);
  const host=document.getElementById(hostId);if(!host||!items.length)return;
  const sec=document.createElement('section');sec.className='nhwrap';sec.id=secId;
  sec.innerHTML=`${head}<p class="note">${intro} Muốn tra nhanh đáp án: vào <a href="#ngan-hang">Ngân hàng bài tập</a>.</p>
  <div class="nhf" data-g="d"></div><div class="nhf">${showSrcSel?'<b>Đề</b><select aria-label="Chọn đề"></select>':''}<button type="button" data-chua="1" aria-pressed="false">Chưa làm</button></div><div class="nhsum"></div><div class="nhbody"></div>`;
  host.appendChild(sec);
  let bD='',bN='',bChua=false;const gd=sec.querySelector('[data-g=d]'),sel=sec.querySelector('select'),sum=sec.querySelector('.nhsum'),body=sec.querySelector('.nhbody');
  const draw1=()=>{const dangs=[...new Set(items.map(x=>x.dang))];
   gd.innerHTML='<b>Dạng</b>'+chips([['','Tất cả'],...dangs.map(d=>[d,d+' ('+items.filter(x=>x.dang===d).length+')'])],bD,'bd');
   const srcs=[...new Set(items.map(x=>x.nguon))];
   if(sel)sel.innerHTML=`<option value="">Tất cả các đề (${srcs.length})</option>`+srcs.map(s=>`<option value="${esc(s)}"${s===bN?' selected':''}>${esc(s)}</option>`).join('');
   const L2=items.filter(x=>(!bD||x.dang===bD)&&(!bN||x.nguon===bN)&&(!bChua||!state(x)));
   sum.textContent=`${L2.length} câu · đã làm ${L2.filter(x=>state(x)).length}`;
   body.innerHTML=[...new Set(L2.map(x=>x.nguon))].map(g=>{const xs=L2.filter(x=>x.nguon===g);return`<h3 class="nhgrp">${esc(g)} <small>${xs.length} câu</small></h3><div class="nhlist">${xs.map(card).join('')}</div>`}).join('')||'<p class="note">Không có câu nào khớp bộ lọc.</p>'};
  draw1();redraws.push(draw1);
  sec.addEventListener('click',e=>{const d=e.target.closest('[data-bd]'),c=e.target.closest('[data-chua]');if(d)bD=d.dataset.bd;else if(c){bChua=!bChua;c.setAttribute('aria-pressed',bChua)}else return;draw1()});
  if(sel)sel.addEventListener('change',()=>{bN=sel.value;draw1()});
 }
 const BT=IT.filter(x=>HOME(x)==='bai-tap');
 practice('bai-tap','bt-luyen-de',BT,`<h2 style="margin:28px 0 4px">Luyện đề <small>${BT.length} câu</small></h2>`,'Câu hỏi từ các đề ôn cuối kì I và bài toán thực tế. Mỗi câu một trang: trắc nghiệm bấm chọn để biết đúng/sai, tự luận làm vào ô rồi mở lời giải.',true);
 /* Cấu trúc đề kiểm tra cuối kì I Toán 9 theo hướng dẫn của Sở (Phụ lục 5 kèm CV 13086/SGDĐT-GDPT ngày 03/12/2026) */
 (()=>{const lu=document.getElementById('bt-luyen-de');if(!lu)return;
  const R=[['1','Rút gọn biểu thức chứa căn bậc hai','Căn bậc hai của số thực không âm','Thông hiểu','1','Căn thức'],
   ['2a','Phương trình tích (ax + b)(cx + d) = 0','Phương trình quy về PT bậc nhất một ẩn','Nhận biết','1','Phương trình – hệ phương trình'],
   ['2b','Phương trình chứa ẩn ở mẫu','Phương trình quy về PT bậc nhất một ẩn','Thông hiểu','1','Phương trình – hệ phương trình'],
   ['2c','Bất phương trình bậc nhất một ẩn','Bất phương trình bậc nhất một ẩn','Thông hiểu','1','Bất phương trình'],
   ['3','Tỉ số lượng giác của góc nhọn – bài toán thực tiễn (tính độ dài)','Hệ thức lượng trong tam giác vuông','Thông hiểu','1','Tỉ số lượng giác'],
   ['4a','Viết biểu thức thu gọn diện tích, chu vi (hình chữ nhật/hình vuông và hình tròn/hình quạt)','Độ dài cung tròn, diện tích hình quạt, vành khuyên','Thông hiểu','1','Diện tích theo x'],
   ['4b','Tìm x thỏa điều kiện hoặc tính giá trị biểu thức khi cho x, y','Độ dài cung tròn, diện tích hình quạt, vành khuyên','Vận dụng cao','1','Cung, hình quạt, vành khuyên'],
   ['5','Giải bài toán bằng cách lập phương trình chứa ẩn ở mẫu hoặc hệ phương trình','Phương trình và hệ PT bậc nhất hai ẩn','Vận dụng','1','Giải bài toán bằng hệ PT'],
   ['6a','Hình học: chứng minh vuông góc (đường tròn, hai tiếp tuyến cắt nhau)','Đường tròn. Tiếp tuyến của đường tròn','Thông hiểu','1','Hình học: tiếp tuyến'],
   ['6b','Hình học: vận dụng tiếp tuyến – song song, bằng nhau, tính độ dài, chu vi, diện tích','Tiếp tuyến của đường tròn','Vận dụng','1','Hình học: tiếp tuyến']];
  const s=document.createElement('section');s.className='nhwrap s';s.id='bt-cau-truc';s.dataset.cat='Bài tập · Toán · Cấu trúc đề';
  s.innerHTML=`<style>#bt-cau-truc td,#bt-cau-truc th{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}</style><h2 style="margin:28px 0 4px">Cấu trúc đề kiểm tra cuối kì I của Sở <small>Toán 9 · 2026 – 2027</small></h2>
  <p class="note">Theo Phụ lục 5 kèm Công văn 13086/SGDĐT-GDPT ngày 03/12/2026. Đề <b>100% tự luận</b>, 6 câu (10 ý, mỗi ý khoảng 1 điểm). Mức độ: Nhận biết 10% · Thông hiểu 60% · Vận dụng 20% · Vận dụng cao 10%. Lưu ý: 8 đề ôn của lớp có thêm phần trắc nghiệm, nên Thi thử Toán đang theo dạng đề đó.</p>
  <div style="overflow-x:auto"><table class="oltbl" style="border-collapse:collapse;width:100%;font-size:14.5px"><tr><th>Câu</th><th>Nội dung</th><th>Mức độ</th><th>Điểm</th><th>Luyện</th></tr>
  ${R.map(r=>`<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}<br><small class="note">${esc(r[2])}</small></td><td>${r[3]}</td><td>${r[4]}</td><td><button type="button" class="btn sm ghost" data-ctd="${esc(r[5])}">${esc(r[5])} →</button></td></tr>`).join('')}</table></div>`;
  lu.parentNode.insertBefore(s,lu);
  s.addEventListener('click',e=>{const b=e.target.closest('[data-ctd]');if(!b)return;const c=lu.querySelector(`[data-bd="${CSS.escape(b.dataset.ctd)}"]`);if(c){c.click();lu.scrollIntoView({behavior:'smooth'})}});
 })();
 practice('khtn-ck1-ds','khtn-ck1-luyen',IT.filter(x=>x.mon==='KHTN'),'','Trắc nghiệm bấm chọn để biết đúng/sai ngay; tự luận làm vào ô rồi mở lời giải.',false);
 practice('nv-ck1-ds','nv-ck1-luyen',IT.filter(x=>x.mon==='Ngữ văn'),'','Trắc nghiệm bấm chọn để biết đúng/sai ngay; tự luận làm vào ô rồi mở đáp án gợi ý.',false);
 [['tin-bai-tap','Tin học','Tin học 9'],['hdtn-bai-tap','HĐTN – Hướng nghiệp','HĐTN – Hướng nghiệp 9'],['gdcd-bai-tap','GDCD','Giáo dục công dân 9'],['gddp-bai-tap','GDĐP','Giáo dục địa phương 9 (TPHCM)']].forEach(([v,mon,ten])=>{const xs=IT.filter(x=>x.mon===mon);
  practice(v,v+'-ds',xs,`<div class="vh"><h1>${esc(ten)} · Bài tập</h1></div>`,'Ôn tập cuối kì I. Trắc nghiệm bấm chọn để biết đúng/sai ngay; tự luận làm vào ô rồi mở gợi ý trả lời.',false)});
 /* ---------- 2) TRA CỨU trong mục Ngân hàng ---------- */
 const mons=[...new Set(IT.map(x=>x.mon))];
 let fM='',fD='',fN='',fQ='';
 view.classList.add('nhwrap');
 view.innerHTML=`<div class="vh"><h1>Ngân hàng bài tập</h1><p>Kho lưu trữ để tra cứu: tìm theo nội dung, lọc theo môn, dạng, đề; bấm vào câu để xem ngay đề, đáp án và lời giải. Muốn luyện tập thì bấm “Làm bài →”${BT.length?' (câu nằm trong tab Bài tập của từng khóa: <a href="#bai-tap">Toán</a>, <a href="#tin-bai-tap">Tin học</a>, <a href="#hdtn-bai-tap">HĐTN</a>)':''}.</p></div>
 <div class="nhf"><input type="search" class="nhq" placeholder="Tìm trong đề, đáp án, lời giải… (gõ không dấu cũng được)" aria-label="Tìm câu hỏi"></div>
 <div class="nhf" data-g="m"></div><div class="nhf" data-g="d"></div>
 <div class="nhf"><b>Đề / nguồn</b><select aria-label="Lọc theo đề" style="max-width:100%;min-width:0;text-overflow:ellipsis"></select></div>
 <div class="nhsum"></div><div class="nhbody"></div>`;
 const gm=view.querySelector('[data-g=m]'),gd=view.querySelector('[data-g=d]'),sel=view.querySelector('select'),sum=view.querySelector('.nhsum'),body=view.querySelector('.nhbody'),q=view.querySelector('.nhq');
 const cnt=f=>IT.filter(f).length;
 const KEY=new Map(IT.map(x=>[x,strip([x.so,x.de,(x.opts||[]).map(o=>typeof o==='string'?o:'').join(' '),x.sol,x.dang,x.nguon].join(' '))]));
 const ansHTML=x=>x.kieu==='tn'?`<div class="nhopts">${x.opts.map((o,i)=>`<div class="nhopt${i===x.ans?' right':''}"><b>${L[i]}</b><div>${typeof o==='object'?`<img src="${o.img}" alt="${esc(o.alt||'')}">`:lines(o)}</div></div>`).join('')}</div><p><b>Đáp án: ${L[x.ans]}</b></p>${lines(x.sol)}`:`${window.L2SUM?window.L2SUM.html(x.sol,esc):''}<p><b>Lời giải</b></p>${lines(x.sol)}`;
 const row=x=>`<details class="nhrow" data-id="${x.id}"><summary><span class="k">${esc(x.so)} · ${esc(x.dang)}${x.kieu==='tn'?' · TN':''}</span> ${fr(short(x.de))}</summary><div class="nhrb"></div></details>`;
 function draw(){
  gm.innerHTML='<b>Môn</b>'+chips([['','Tất cả ('+IT.length+')'],...mons.map(m=>[m,m+' ('+cnt(x=>x.mon===m)+')'])],fM,'nm');
  const inM=IT.filter(x=>!fM||x.mon===fM);
  const dangs=[...new Set(inM.map(x=>x.dang))];if(fD&&!dangs.includes(fD))fD='';
  gd.hidden=!fM;gd.innerHTML='<b>Dạng</b>'+chips([['','Tất cả'],...dangs.map(d=>[d,d+' ('+inM.filter(x=>x.dang===d).length+')'])],fD,'nd');
  const srcs=[...new Set(inM.map(x=>x.nguon))];if(fN&&!srcs.includes(fN))fN='';
  sel.innerHTML=`<option value="">Tất cả (${srcs.length} nguồn)</option>`+srcs.map(s=>`<option value="${esc(s)}"${s===fN?' selected':''}>${esc(s)}</option>`).join('');
  const words=strip(fQ).split(/\s+/).filter(Boolean);
  const L2=inM.filter(x=>(!fD||x.dang===fD)&&(!fN||x.nguon===fN)&&words.every(w=>KEY.get(x).includes(w)));
  sum.textContent=`${L2.length} câu`+(words.length?' khớp “'+fQ.trim()+'”':'');
  body.innerHTML=[...new Set(L2.map(x=>x.nguon))].map(g=>{const xs=L2.filter(x=>x.nguon===g);return`<h3 class="nhgrp">${esc(g)} <small>${xs.length} câu · ${esc(xs[0].mon)}</small></h3><div class="nhrows">${xs.map(row).join('')}</div>`}).join('')||'<p class="note">Không tìm thấy câu nào.</p>';
 }
 draw();
 view.addEventListener('click',e=>{const m=e.target.closest('[data-nm]'),d=e.target.closest('[data-nd]');if(m){fM=m.dataset.nm;fD='';fN=''}else if(d)fD=d.dataset.nd;else return;draw()});
 sel.addEventListener('change',()=>{fN=sel.value;draw()});
 let tq;q.addEventListener('input',()=>{clearTimeout(tq);tq=setTimeout(()=>{fQ=q.value;draw()},150)});
 view.addEventListener('toggle',e=>{const d=e.target;if(!d.classList||!d.classList.contains('nhrow')||!d.open)return;const b=d.querySelector('.nhrb');if(b.dataset.ok)return;const x=IT.find(y=>y.id===d.dataset.id);
  b.innerHTML=`<div class="ck1de">${lines(x.de)}</div>${x.fig||''}${ansHTML(x)}<p style="margin-top:10px"><a class="btn sm" href="${x.href||'#'+x.id}">Làm bài →</a> <small class="note">${esc(x.nguon)}</small></p>`;b.dataset.ok=1},true);
 document.head.insertAdjacentHTML('beforeend',`<style>.nhwrap .nhq{flex:1;min-width:0;font:inherit;font-size:15px;padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
 .nhrows{display:grid;gap:6px}.nhrow{border:1px solid var(--line);border-radius:12px;background:var(--soft)}.nhrow>summary{display:block!important;font-weight:400;position:relative;padding-right:30px!important;cursor:pointer;padding:10px 12px;font-size:14.5px;line-height:1.5;list-style:none}.nhrow>summary::-webkit-details-marker{display:none}
 .nhrow>summary .k{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--tint);margin-right:4px;white-space:nowrap}.nhrow[open]{border-color:var(--acc)}.nhrb{padding:0 14px 12px}.nhrb .nhopt{cursor:default}</style>`);
 const opt=(x,i)=>`<button type="button" class="nhopt" data-nhid="${x.id}" data-i="${i}"><b>${L[i]}</b><div>${typeof x.opts[i]==='object'?`<img src="${x.opts[i].img}" alt="${esc(x.opts[i].alt||'')}">`:lines(x.opts[i])}</div></button>`;
 function page(x){const same=IT.filter(y=>y.nguon===x.nguon&&!y.href),j=same.indexOf(x);
  return`<div class="view s detail" id="${x.id}" data-tab="${TABOF[HOME(x)]||HOME(x)}" data-cat="Bài tập · ${esc(x.mon)} · ${esc(x.dang)}"><a class="back" href="#${BACK[HOME(x)]}">${HOMEL[HOME(x)]}</a>
 <div class="dh"><div class="eyebrow">Bài tập · ${esc(x.mon)} · ${esc(x.nguon)}</div><h1>${esc(x.so)}</h1><div><span class="nhtag">${esc(x.dang)}</span>${x.kieu==='tn'?'<span class="nhtag">Trắc nghiệm</span>':''}</div></div>
 <section class="cau"><div class="ck1de">${lines(x.de)}</div>${x.fig||''}
 ${x.kieu==='tn'?`<div class="nhopts">${x.opts.map((_,i)=>opt(x,i)).join('')}</div><div class="nhres" aria-live="polite"></div><details class="qz"><summary>Đáp án và giải thích</summary><div class="dc ck1sol"><p><b>Đáp án: ${L[x.ans]}</b></p>${lines(x.sol)}</div></details>`
 :`<textarea class="nvta" data-k="${x.id}" placeholder="Bài làm của bạn…">${esc(A[x.id]||'')}</textarea>${window.L2SUM?window.L2SUM.html(x.sol,esc):''}<details class="qz"><summary>Lời giải</summary><div class="dc ck1sol">${lines(x.sol)}<p class="nhself">Tự chấm: <button type="button" class="btn sm" data-nhself="1" data-nhid="${x.id}">Làm đúng</button> <button type="button" class="btn sm ghost" data-nhself="0" data-nhid="${x.id}">Chưa đúng – cho vào Ôn câu sai</button> <span class="note"></span></p></div></details>`}</section>
 ${x.kieu==='tn'?'':`<div class="panel"><h2>Ảnh bài làm của bạn</h2><div class="mine0"><button class="btn" type="button" data-add="${x.id}">Thêm ảnh</button><div class="thumbs" data-th="${x.id}"></div></div></div>`}
 <div class="pn">${j>0?`<a href="#${same[j-1].id}">← ${esc(same[j-1].so)}</a>`:'<span></span>'}${same[j+1]?`<a href="#${same[j+1].id}">${esc(same[j+1].so)} →</a>`:''}</div></div>`}
 main.insertAdjacentHTML('beforeend',IT.filter(x=>!x.href).map(page).join(''));
 const mark=x=>{const v=document.getElementById(x.id);if(!v||x.kieu!=='tn')return;const c=TN[x.id];
  v.querySelectorAll('.nhopt').forEach(b=>{const i=+b.dataset.i;b.classList.toggle('right',c!=null&&i===x.ans);b.classList.toggle('wrong',c!=null&&i===c&&c!==x.ans)});
  v.querySelector('.nhres').textContent=c==null?'':c===x.ans?'Đúng rồi!':'Chưa đúng – đáp án đúng là '+L[x.ans]+'.';
  if(c!=null)v.querySelector('details').open=true};
 IT.forEach(mark);
 main.addEventListener('click',e=>{const s=e.target.closest('[data-nhself]');if(s){if(window.L2P)window.L2P.record(s.dataset.nhid,s.dataset.nhself==='1','tu-cham');const m=s.parentElement.querySelector('.note');if(m)m.textContent=s.dataset.nhself==='1'?'Đã ghi: làm đúng ✓':'Đã ghi – câu sẽ có trong Ôn câu sai.';return}
 const b=e.target.closest('.nhopt');if(!b)return;const x=IT.find(y=>y.id===b.dataset.nhid);if(!x)return;const first=TN[x.id]==null;TN[x.id]=+b.dataset.i;saveTN();mark(x);if(window.L2P)window.L2P.record(x.id,TN[x.id]===x.ans,first?'bt':'bt-lai')});
 IT.forEach(x=>!x.href&&x.kieu!=='tn'&&window.L2Photos&&window.L2Photos.draw&&window.L2Photos.draw(x.id));
 window.addEventListener('hashchange',()=>{if(['#bai-tap','#bt-luyen-de','#tin-bai-tap','#hdtn-bai-tap','#nv-ck1','#nv-ck1-ds','#khtn-ck1','#khtn-ck1-ds'].includes(location.hash)){A=load('tlht-nvans');drawBT()}});
 const old={'#tt-hki':'#bt-luyen-de','#tt-list':'#bt-luyen-de','#toan-thuc-te':'#bt-luyen-de','#tt-hki-b17':'#tt-hki-b5'};
 const redir=()=>{if(old[location.hash])location.replace(old[location.hash])};redir();window.addEventListener('hashchange',redir);
 const h=location.hash.slice(1);if(h&&(h==='ngan-hang'||h==='bt-luyen-de'||IT.some(x=>x.id===h))&&typeof window.route==='function')window.route();
});
})();
