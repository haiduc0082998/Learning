/* Bài học nhập từ JSON (tools/nhap_bai.py → bai-nhap-data.js → window.L2_BAINHAP).
   – Trang “Bài học mới” (#bai-nhap): danh sách bài theo môn, có ô lọc.
   – Mỗi bài một trang #bn-…: tóm tắt, nội dung (Markdown an toàn: tiêu đề, danh sách, **đậm**, *nghiêng*, `mã`, bảng |…|, ảnh https/data:, liên kết https),
     các mục, câu hỏi tương tác (trắc nghiệm chấm ngay + ghi tiến độ/Ôn câu sai; tự luận có ô làm bài tự lưu + lời giải + tóm tắt).
   – Câu hỏi được thêm vào ngân hàng (NH_ITEMS, có href về trang bài) để tìm kiếm/tra cứu.
   Mọi chữ từ JSON đều được escape; không chạy HTML/JS trong dữ liệu. */
(function(){'use strict';
const D=(window.L2_BAINHAP||[]).filter(L=>L&&/^bn-[a-z0-9-]+$/.test(L.id));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl=u=>/^https:\/\/[^\s"'<>()]+$/i.test(u)||/^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(u);
const fr=s=>s.replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
function inline(s){let t=esc(s);
 t=t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(m,a,u)=>{u=u.replace(/&amp;/g,'&');return okUrl(u)?`<img class="bnimg" loading="lazy" src="${esc(u)}" alt="${a}">`:m});
 t=t.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,(m,a,u)=>{u=u.replace(/&amp;/g,'&');return okUrl(u)?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${a}</a>`:m});
 t=t.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>');
 return fr(t)}
function md(src){const L=String(src||'').split('\n');let h='',list=null,tbl=null;const end=()=>{if(list){h+=`</${list}>`;list=null}if(tbl){h+='</table></div>';tbl=null}};
 for(let i=0;i<L.length;i++){const l=L[i];let m;
  if(/^\s*\|.*\|\s*$/.test(l)){if(/^\s*\|[\s:|-]+\|\s*$/.test(l))continue;const cells=l.trim().slice(1,-1).split('|').map(c=>inline(c.trim()));if(!tbl){end();h+='<div class="bntbl"><table>';tbl=1;h+='<tr>'+cells.map(c=>`<th>${c}</th>`).join('')+'</tr>';continue}h+='<tr>'+cells.map(c=>`<td>${c}</td>`).join('')+'</tr>';continue}
  if(tbl){h+='</table></div>';tbl=null}
  if((m=l.match(/^(#{1,4})\s+(.*)$/))){end();const n=Math.min(4,m[1].length+2);h+=`<h${n}>${inline(m[2])}</h${n}>`;continue}
  if((m=l.match(/^\s*[-*•+]\s+(.*)$/))){if(list!=='ul'){end();h+='<ul>';list='ul'}h+=`<li>${inline(m[1])}</li>`;continue}
  if((m=l.match(/^\s*\d+[.)]\s+(.*)$/))){if(list!=='ol'){end();h+='<ol>';list='ol'}h+=`<li>${inline(m[1])}</li>`;continue}
  if((m=l.match(/^\s*>\s?(.*)$/))){end();h+=`<blockquote>${inline(m[1])}</blockquote>`;continue}
  end();if(l.trim())h+=`<p>${inline(l)}</p>`}
 end();return h}
const MONORD=['Toán','Ngữ văn','KHTN','Lịch sử – Địa lí','Tiếng Anh','Tin học','C++','GDCD','GDĐP','HĐTN – Hướng nghiệp'];
const L='ABCDEFGH';
// đưa câu hỏi vào ngân hàng để tra cứu/tìm kiếm (href về trang bài – không nhân đôi ở tab Bài tập)
(window.NH_ITEMS=window.NH_ITEMS||[]);
for(const B of D)B.q.forEach((q,j)=>{if(window.NH_ITEMS.some(x=>x.id===q.id))return;window.NH_ITEMS.push(Object.assign({id:q.id,mon:B.mon,dang:q.dang||'Bài học mới',nguon:B.t,so:q.so||'Câu '+(j+1),href:'#'+B.id+'-c'+(j+1)},q.kieu==='tn'?{kieu:'tn',de:q.de,opts:q.opts,ans:q.ans,sol:q.sol||''}:{kieu:'tl',de:q.de,sol:q.sol||''}))});
document.addEventListener('DOMContentLoaded',()=>{
 const main=document.querySelector('main')||document.body;const home=document.getElementById('bai-nhap');if(!home)return;
 document.head.insertAdjacentHTML('beforeend',`<style>
 .bnlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin:8px 0 18px}.bnc{display:block;border:1px solid var(--line);border-radius:14px;padding:11px 14px;background:var(--soft);color:inherit;text-decoration:none}
 .bnc b{display:block;line-height:1.35}.bnc small{opacity:.7}.bnbody p,.bnbody li{line-height:1.65}.bnbody .bntbl{overflow-x:auto}.bnbody table{border-collapse:collapse;margin:8px 0}.bnbody td,.bnbody th{border:1px solid var(--line);padding:5px 9px;text-align:left}
 .bnimg{max-width:100%;border-radius:10px;margin:6px 0}.bnbody blockquote{border-left:4px solid var(--line);margin:8px 0;padding:2px 12px;opacity:.9}
 .bnq{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:12px 0}.bnq .k{font-size:13px;font-weight:700;opacity:.75}
 .bnopt{display:flex;gap:10px;width:100%;text-align:left;font:inherit;font-size:15.5px;line-height:1.5;padding:9px 12px;margin:6px 0;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}
 .bnopt>b{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:var(--tint)}.bnopt.right{border-color:#2c9c6a;background:#2c9c6a1f}.bnopt.wrong{border-color:#d04545;background:#d045451a}
 .bnfil{width:100%;max-width:420px;font:inherit;font-size:16px;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}</style>`);
 const by={};for(const B of D)(by[B.mon]=by[B.mon]||[]).push(B);
 const mons=Object.keys(by).sort((a,b)=>((MONORD.indexOf(a)+1)||99)-((MONORD.indexOf(b)+1)||99));
 home.innerHTML=`<div class="vh"><h1>Bài học mới</h1><p>${D.length?`${D.length} bài, ${D.reduce((s,B)=>s+B.q.length,0)} câu hỏi được nhập từ tệp JSON.`:'Chưa có bài nào. Nhập bằng lệnh: <code>python3 tools/nhap_bai.py bai.json</code>'}</p></div>
  ${D.length>6?'<input class="bnfil s" id="bnfil" type="search" placeholder="Lọc theo tên bài…" aria-label="Lọc bài">':''}
  ${mons.map(m=>`<section class="bnmon" data-mon="${esc(m)}"><h2>${esc(m)} <small class="note">${by[m].length} bài</small></h2><div class="bnlist">${by[m].map(B=>`<a class="bnc s" href="#${B.id}" data-t="${esc(B.t.toLowerCase())}"><b>${esc(B.t)}</b><small>${B.lop?'Lớp '+esc(B.lop)+' · ':''}${B.q.length?B.q.length+' câu hỏi':'Lý thuyết'}${B.nguon?' · '+esc(B.nguon):''}</small></a>`).join('')}</div></section>`).join('')}`;
 const fil=document.getElementById('bnfil');if(fil)fil.addEventListener('input',()=>{const q=fil.value.trim().toLowerCase();home.querySelectorAll('.bnc').forEach(a=>a.hidden=!!q&&!a.dataset.t.includes(q));home.querySelectorAll('.bnmon').forEach(s=>s.hidden=![...s.querySelectorAll('.bnc')].some(a=>!a.hidden))});
 const A=(()=>{try{return JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){return{}}})();
 const TN=(()=>{try{return JSON.parse(localStorage.getItem('tlht-nh-tn')||'{}')}catch(e){return{}}})();
 const S=t=>window.L2SUM?window.L2SUM.html(t,esc):'';
 for(const B of D){const v=document.createElement('div');v.className='view s detail';v.id=B.id;v.dataset.tab='bai-nhap';v.dataset.cat='Bài học mới · '+B.mon;
  v.innerHTML=`<a class="back" href="#bai-nhap">← Bài học mới</a><div class="vh"><div class="eyebrow">${esc(B.mon)}${B.lop?' · Lớp '+esc(B.lop):''}</div><h1>${esc(B.t)}</h1>${B.nguon?`<p class="note">Nguồn: ${esc(B.nguon)}</p>`:''}</div>
  ${B.tom?`<div class="l2sum"><b>📌 Tóm tắt</b><div class="bnbody">${md(B.tom)}</div></div>`:''}
  <div class="bnbody">${md(B.c)}${B.sec.map((s,i)=>`${s.h?`<h2 id="${B.id}-m${i+1}">${inline(s.h)}</h2>`:''}${md(s.c)}`).join('')}</div>
  ${B.q.length?`<h2>Luyện tập (${B.q.length} câu)</h2>${B.q.map((q,j)=>{const id=B.id+'-c'+(j+1);const pick=TN[q.id];
   return`<section class="bnq" id="${id}" data-q="${esc(q.id)}"><div class="k">${esc(q.so||"Câu "+(j+1))}${q.diem?' · '+q.diem+' điểm':''}${q.dang?' · '+esc(q.dang):''}</div><div class="bnbody">${md(q.de)}</div>
   ${q.kieu==='tn'?q.opts.map((o,t)=>`<button type="button" class="bnopt${pick!=null&&t===q.ans?' right':''}${pick===t&&t!==q.ans?' wrong':''}" data-i="${t}"><b>${L[t]}</b><div>${inline(o)}</div></button>`).join('')+`<details class="qz"${pick!=null?' open':''}><summary>Đáp án và giải thích</summary><div class="dc"><p><b>Đáp án ${L[q.ans]}</b></p><div class="bnbody">${md(q.sol)}</div></div></details>`
   :`<textarea class="nvta" data-k="${esc(q.id)}" placeholder="Làm bài vào đây – tự lưu…">${esc(A[q.id]||'')}</textarea>${S(q.sol)}<details class="qz"><summary>Lời giải</summary><div class="dc bnbody">${md(q.sol)||'<p class="note">Chưa có lời giải.</p>'}<p>Tự chấm: <button type="button" class="btn sm" data-nhself="1" data-nhid="${esc(q.id)}">Làm đúng</button> <button type="button" class="btn sm ghost" data-nhself="0" data-nhid="${esc(q.id)}">Chưa đúng</button></p></div></details>`}</section>`}).join('')}`:''}`;
  home.parentNode.appendChild(v)}
 // chấm trắc nghiệm + tự chấm tự luận
 document.addEventListener('click',e=>{const b=e.target.closest('.bnopt');if(b){const sec=b.closest('.bnq');const id=sec.dataset.q;const q=D.flatMap(B=>B.q).find(x=>x.id===id);if(!q)return;const i=+b.dataset.i;
   const first=TN[id]==null;TN[id]=i;try{localStorage.setItem('tlht-nh-tn',JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('tlht-nh-tn')||'{}'),{[id]:i})))}catch(_){}
   sec.querySelectorAll('.bnopt').forEach(o=>{const k=+o.dataset.i;o.classList.toggle('right',k===q.ans);o.classList.toggle('wrong',k===i&&i!==q.ans)});const d=sec.querySelector('details');if(d)d.open=true;
   if(window.L2P)window.L2P.record(id,i===q.ans,first?'bt':'bt-lai');return}
  const s=e.target.closest('.bnq [data-nhself]');if(s&&window.L2P){window.L2P.record(s.dataset.nhid,s.dataset.nhself==='1','tu-cham');window.L2Toast&&window.L2Toast(s.dataset.nhself==='1'?'Đã ghi: làm đúng ✓':'Đã ghi – câu sẽ có trong Ôn câu sai')}});
 if(location.hash&&/^#bn-/.test(location.hash)&&typeof route==='function')setTimeout(route,0);
});
})();
