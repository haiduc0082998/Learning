/* Tóm tắt – rút gọn lời giải tự luận và trang bài học thành vài ý chính để học nhanh.
   Chỉ RÚT TRÍCH từ chính nội dung có sẵn (không viết thêm ý mới): nhãn mục + kết luận sau “→”/“⇒”, câu “Vậy …”, câu đầu mỗi ý.
   – window.L2SUM.lines(text) → mảng ý chính (chuỗi thô); window.L2SUM.html(text, esc) → khối HTML “📌 Tóm tắt” (đã escape) hoặc '' nếu lời giải đã ngắn.
   – Trang bài học: mỗi .view có từ 3 mục (h2/h3) trở lên được thêm khung “📌 Tóm tắt trang” (gập sẵn) ở đầu trang, dựng lúc mở trang. */
(function(){'use strict';
const SHORT=350,MAXI=14,WORDS=24,H='\u0001';
const clip=(s,n=WORDS)=>{s=s.replace(/\s+/g,' ').trim();const w=s.split(' ');return w.length>n?w.slice(0,n).join(' ').replace(/[,;:–-]+$/,'')+' …':s};
const firstSent=s=>{const m=s.match(/^(.+?[.!?])(\s|$)/);return m&&m[1].length>25?m[1]:s};
const strip=l=>{for(let i=0;i<3;i++)l=l.replace(/^\s*(?:[-–•*+]|\d+[.)]|[a-zđ][.)])\s+/i,'');return l.trim()};
const isHead=l=>/^\s*(?:\*\s|[a-zđ][.)]\s|\d+[.)]\s|(?:Mở bài|Thân bài|Kết bài|Điểm tương đồng|Điểm khác biệt|Cách \d|Bước \d)\b)/i.test(l);
const lvl=l=>/^\s*\*/.test(l)?0:/^\s*[a-zđ][.)]\s/i.test(l)||/^\s*\d+[.)]\s/.test(l)?0:/^\s*[-–]/.test(l)?1:/^\s*[+•]/.test(l)?2:3;
function point(raw){let l=strip(raw);if(!l)return'';
 l=l.replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g,'$1/$2').replace(/^Xác định đúng vấn đề nghị luận:\s*/i,'Vấn đề: ');
 const lab=l.match(/^([^:]{2,70}):\s*(.*)$/);let head=lab&&lab[1].split(' ').length<=10?lab[1].trim():'',body=lab&&head?lab[2]:l;
 if(head&&!body.trim())return H+head;
 const arr=body.split(/\s(?:→|⇒)\s/);let concl=arr.length>1?arr[arr.length-1]:'';
 if(concl&&concl.length<8)concl='';
 if(concl&&!head)return clip(arr[0],10)+' → '+clip(concl,18);
 const txt=concl?clip(concl):clip(firstSent(body),head?16:WORDS);
 return head?head+': '+txt:txt}
function lines(text){const T=String(text||'').replace(/^Gợi ý trả lời[^\n]*\n/i,'').replace(/^Lời giải[^\n]*\n/i,'');
 if(T.length<SHORT)return[];const L=T.split('\n').map(x=>x.trimEnd()).filter(x=>x.trim());const out=[];
 // Toán: mỗi ý a), b)… lấy dòng kết luận cuối cùng của ý (thường là “Vậy …” hoặc kết quả)
 const math=/[√²Δ∽⇔]|\bx\s*=/.test(T)&&/(^|\n)\s*[a-d]\)/.test(T);
 if(math){const F=s=>s.replace(/\[([^\[\]|]+)\|([^\[\]]+)\]/g,'($1)/($2)').replace(/\(([^()\s]+)\)/g,'$1');let cur=null;const parts=[];for(const l of L){const m=l.match(/^\s*([a-d])\)\s*(.*)$/);if(m){cur={k:m[1],ls:[m[2]]};parts.push(cur)}else if(cur)cur.ls.push(l)}
  for(const p of parts){const ls=p.ls.filter(Boolean);const ok=ls.filter(x=>!/^\s*\(/.test(x));const v=ok.slice().reverse().find(x=>/^\s*(Vậy|Kết luận|Đáp số|⇒)/.test(x))||ok[ok.length-1]||'';out.push(p.k+') '+clip(F(v).replace(/^\s*⇒\s*/,''),30))}
  return out.slice(0,MAXI)}
 const vay=L.filter(l=>/^\s*Vậy\b/.test(l));
 // văn bản có cấu trúc: ưu tiên dòng tiêu đề mục và ý cấp 1–2
 const cand=L.filter(l=>lvl(l)<=2||isHead(l));
 const src=cand.length>=2?cand:L;
 const ket=src.find(l=>/^\s*\*?\s*Kết bài/i.test(l));
 for(const l of src){if(/^\s*(?:a|b)\.\s*(Đảm bảo|Đảm bảo bố cục)/i.test(l))continue;if(/^\s*c\.\s*Triển khai/i.test(l))continue;if(/^\s*(?:d|đ|e)\.\s*(Chính tả|Sáng tạo)/i.test(l))continue;
  const p=point(l);if(p&&p.length>3&&!out.includes(p))out.push(p);if(out.length>=MAXI)break}
 if(out.filter(x=>x[0]!==H).length<2){out.length=0;for(const c of T.replace(/\n/g,' ').split(/(?<=[.;!?])\s+|\s[–-]\s(?=[\p{Lu}“])/u)){const p=clip(c,20);if(p.length>12)out.push(p);if(out.length>=4)break}return out}
 if(ket){const p=point(ket);if(p&&!out.includes(p))out.push(p)}
 for(const v of vay){const p=clip(v,30);if(!out.includes(p)&&out.length<MAXI+2)out.push(p)}
 return out}
function html(text,esc){const ls=lines(text);if(ls.filter(x=>x[0]!==H).length<2)return'';esc=esc||(s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
 return `<div class="l2sum"><b>📌 Tóm tắt</b><ul>${ls.map(x=>x[0]===H?`<li class="h"><b>${esc(x.slice(1))}</b></li>`:`<li>${esc(x)}</li>`).join('')}</ul><small>Rút gọn từ lời giải bên dưới – học ý chính trước, đọc đủ khi cần.</small></div>`}
window.L2SUM={lines,html,point};
/* ---------- tóm tắt trang bài học ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style>.l2sum{border:1px solid var(--line);border-left:4px solid var(--acc,#3b6fd8);border-radius:12px;background:var(--soft);padding:9px 12px;margin:10px 0}.l2sum ul{margin:6px 0 4px;padding-left:20px}.l2sum li{margin:3px 0;line-height:1.5}.l2sum li.h{list-style:none;margin-left:-18px;margin-top:6px}.l2sum small{opacity:.7;font-size:12.5px}
 details.l2sumpg{border:1px solid var(--line);border-left:4px solid var(--acc,#3b6fd8);border-radius:12px;background:var(--soft);padding:8px 12px;margin:8px 0 14px}details.l2sumpg>summary{cursor:pointer;font-weight:700}details.l2sumpg ol{margin:8px 0 4px;padding-left:22px}details.l2sumpg li{margin:5px 0;line-height:1.5}details.l2sumpg li a{font-weight:600}
 @media print{details.l2sumpg{display:none}}</style>`);
 const SKIP=new Set(['tai-khoan','thi-thu','on-sai','thong-ke','dong-bo','ngan-hang','thu-vien','tong-quan','tro-choi']);
 const done=new WeakSet();
 function pageSum(v){if(!v||done.has(v)||SKIP.has(v.id)||/^oj(-|$)/.test(v.id))return;const hs=[...v.querySelectorAll('h2,h3')].filter(h=>!h.closest('details.l2sumpg,.l2sum,nav,header,.nhcard,.olw')&&h.textContent.trim().length>2);
  if(hs.length<3)return;done.add(v);const items=[];
  const pick=root=>{for(const e of root.querySelectorAll('p,li,td,dd,.an,div.dc>div')){if(e.closest('summary,button,.nhopts,.nhopt,th,thead,textarea,.btn,details.l2sumpg,.l2sum'))continue;if(e.querySelector('p,li,td'))continue;const c=(e.innerText||e.textContent||'').trim();if(c.length>20&&!/^(Hiện|Ẩn|Bấm|Mở|Xem)\b/.test(c))return c.split('\n').find(x=>x.trim().length>20)||c}return''};
  for(const h of hs.slice(0,30)){let t='';const sm=h.closest('summary');
   if(sm){const det=sm.parentElement;const box=document.createElement('div');[...det.children].filter(c=>c!==sm).forEach(c=>box.appendChild(c.cloneNode(true)));t=pick(box)}
   else{let n=h.nextElementSibling,k=0;while(n&&k<8&&!/^H[1-3]$/.test(n.tagName)){if(/^(P|LI)$/.test(n.tagName)){const c=(n.innerText||'').trim();if(c.length>20){t=c;break}}else if(!/^(SCRIPT|STYLE|BUTTON|TEXTAREA|INPUT|SELECT|FIGURE|IMG|SVG)$/.test(n.tagName)){t=pick(n);if(t)break}n=n.nextElementSibling;k++}}
   if(!h.id){h.id=(v.id+'-m'+items.length).replace(/[^\w-]/g,'')}
   items.push({h:clip(h.textContent.trim(),22),t:t?clip(firstSent(t.trim()),22):'',id:h.id})}
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const d=document.createElement('details');d.className='l2sumpg';
  d.innerHTML=`<summary>📌 Tóm tắt trang (${items.length} mục)</summary><ol>${items.map(x=>`<li><a href="#${esc(v.id)}" data-l2go="${esc(x.id)}">${esc(x.h)}</a>${x.t?` – <span>${esc(x.t)}</span>`:''}</li>`).join('')}</ol><small style="opacity:.7;font-size:12.5px">Rút từ đầu mỗi mục của trang. Bấm tên mục để tới phần đó.</small>`;
  const h1=v.querySelector('h1');const anchor=h1&&h1.closest('.vh')||h1;if(anchor&&anchor.parentNode===v||anchor&&v.contains(anchor))anchor.insertAdjacentElement('afterend',d);else v.insertBefore(d,v.firstChild)}
 document.addEventListener('click',e=>{const a=e.target.closest('[data-l2go]');if(!a)return;e.preventDefault();const t=document.getElementById(a.dataset.l2go);if(t){const det=t.closest('details');if(det)det.open=true;t.scrollIntoView({behavior:'smooth',block:'start'})}});
 const run=()=>setTimeout(()=>pageSum(document.querySelector('.view.on')),250);
 window.addEventListener('hashchange',run);run();window.L2SUM.page=pageSum;
});
})();
