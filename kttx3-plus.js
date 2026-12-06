/* =====================================================================
   KTTX 3 – nâng cấp luyện đề (module riêng, chạy sau khi trang dựng xong)
   1. Kiểm tra nhanh câu 1, 2, 3 · bộ đếm câu cho câu 4 · tự chấm theo thang điểm
   2. Chế độ thi thật (đếm ngược, khóa đáp án, nộp bài → lưu vào Ghi chú)
      · tô màu luận điểm / lí lẽ / bằng chứng trên ngữ liệu · dấu ✓ tiến độ
   3. Ngân hàng từ khóa ăn điểm · thẻ lật thuật ngữ của từng đề
   ===================================================================== */
(function(){
'use strict';
const K=window.NV_KTTX3;if(!K)return;
const PH=()=>window.NV_PHIEU||[];
const ABCD='ABCD';
/* ---------- thẻ lật thuật ngữ cho từng đề (lấy từ chú thích của phiếu + khái niệm chính) ---------- */
const EXTRA={
 'kttx3-a':[['Luận điểm của văn bản (Đề A)','Bảo Ninh viết về chiến tranh từ chấn thương đời tư; nỗi đau riêng làm hiện hình nỗi đau chung, khiến tác phẩm thành hiện tượng xã hội.'],['Cách ghi nguồn khi dẫn trực tiếp','Ghi tên tác phẩm và số trang trong ngoặc đơn, ví dụ: (Thân phận của tình yêu, tr.282).']],
 'kttx3-b':[['Thân phận luân lí gồm mấy loại?','Hai loại: thân phận bẩm sinh (gắn với quan hệ huyết thống) và thân phận hình thành trong quá trình tồn tại của mỗi người.'],['Luận điểm đoạn (1) – Đề B','Nguyễn Trí Huân có cái nhìn nhân đạo đối với người phụ nữ trong chiến tranh.']],
 'kttx3-c':[['Chuyển “hôm nay” khi dẫn gián tiếp','Đổi thành “hôm đó” (bây giờ → lúc ấy; đây → đó).'],['Luận điểm – Đề C','Tiểu thuyết “Trước bình minh” tái hiện sự tàn bạo của chiến tranh và những đau thương nó gây ra.']],
 'kttx3-d':[['Tâm lí chinh phục (ông Diểu)','Muốn chiếm đoạt, hạ gục tự nhiên để thỏa mãn bản thân – cách nhìn bị phê phán trong “Muối của rừng”.'],['Luận điểm đoạn (2) – Đề D','Ông Diểu nhìn thiên nhiên bằng tâm lí chinh phục và cái nhìn áp đặt của con người.']]};
const nhomOf=i=>`KTTX 3 · Đề ${ABCD[i]} – thuật ngữ`;
const GN=window.GHI_NHO=window.GHI_NHO||[];
K.de.forEach((d,i)=>{const p=PH().find(x=>x.id===d.phieu);const the=[];
 (p&&p.notes||[]).forEach(n=>{const m=n.match(/^([^:]{2,60}):\s*(.+)$/);if(m)the.push([m[1].trim(),m[2].trim()])});
 (EXTRA[d.id]||[]).forEach(x=>the.push(x));if(the.length)GN.push({mon:'Ngữ văn',nhom:nhomOf(i),the})});

document.addEventListener('DOMContentLoaded',init);
function init(){
const V=document.getElementById('nv-kttx3');if(!V)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const norm=s=>fold(s).replace(/[^a-z0-9]+/g,' ').trim();
const ST={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ans=()=>ST.get('tlht-nvans',{});
const num=s=>parseFloat(String(s).replace(',','.'));const vn=n=>String(Math.round(n*100)/100).replace('.',',');

document.head.insertAdjacentHTML('beforeend',`<style>
.kxbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 14px}
.kxbar select{font:inherit;font-size:14px;padding:5px 8px;border-radius:8px;border:1px solid var(--line);background:var(--soft);color:inherit}
.kxscore{font-weight:700;padding:4px 12px;border-radius:99px;background:var(--tint)}
.kxchk{margin:6px 0 10px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);font-size:14.5px}
.kxchk li{margin:3px 0;list-style:none}.kxchk ul{margin:0;padding:0}
.kxok{color:light-dark(#1d7a50,#6fd3a2)}.kxwarn{color:light-dark(#8a6100,#f0c860)}.kxbad{color:light-dark(#b0392b,#ff9d90)}
.kxcount{font-size:14px;font-weight:600;padding:3px 10px;border-radius:99px;display:inline-block;margin:-4px 0 8px}
.kxcount.ok{background:#2c9c6a22;color:light-dark(#1d7a50,#6fd3a2)}.kxcount.warn{background:#e8b74033;color:light-dark(#8a6100,#f0c860)}
.kxrub{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:var(--tint)}
.kxrub label{display:flex;gap:8px;align-items:flex-start;margin:4px 0;cursor:pointer;font-size:14.5px}.kxrub label b{margin-left:auto;white-space:nowrap}
.kxrub .sum{font-weight:700;margin-top:6px;text-align:right}
.kxhl{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0;font-size:13.5px}
.kxhl button{font:inherit;font-size:13.5px;padding:4px 10px;border-radius:99px;border:1px solid var(--line);cursor:pointer;color:#111}
mark.hl-ld{background:#ffe066;color:#111}mark.hl-ll{background:#a9e5a0;color:#111}mark.hl-bc{background:#ffb3d1;color:#111}
.nvnav a .kxd{margin-left:6px;font-size:12px;font-weight:700;padding:0 6px;border-radius:99px;background:var(--tint)}.nvnav a .kxd.done{background:#2c9c6a;color:#fff}
.kxbank{margin-top:16px}.kxbank h3{margin:0 0 6px}.kxbank .grp{margin:8px 0}.kxbank .grp b{display:block;font-size:14px;margin-bottom:4px}
.kxbank button{font:inherit;font-size:13.5px;padding:4px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:inherit;cursor:pointer;margin:0 4px 6px 0;text-align:left}
.kxbank button:hover{border-color:var(--acc)}
.kxtimer{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:900;display:flex;gap:10px;align-items:center;padding:8px 10px 8px 16px;border-radius:99px;background:var(--board,#1c3528);color:#fff;box-shadow:0 6px 20px #0005;font-weight:700}
.kxtimer .t{font-variant-numeric:tabular-nums;font-size:18px}.kxtimer.low{background:#b0392b}
#nv-kttx3.exam #kttx3-gn,#nv-kttx3.exam .kxquick,#nv-kttx3.exam .kxflash,#nv-kttx3.exam .kxchk{display:none!important}
#nv-kttx3.exam section.exam-on details.qz{opacity:.55}
#nv-kttx3.exam section.exam-on details.qz>summary{cursor:not-allowed}
#nv-kttx3.exam section.nvsec[id^="kttx3-"]:not(.exam-on):not(#kttx3-ct){display:none}
.gnflt{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:8px 12px;border-radius:12px;background:#e8b74026;margin:8px 0}
</style>`);

const sec=id=>document.getElementById(id);
const P=id=>PH().find(x=>x.id===K.de.find(d=>d.id===id).phieu);

/* ===== 1. kiểm tra nhanh ===== */
const quotesIn=t=>{const out=[];const re=/[“"«]([^”"»]{3,})[”"»]/g;let m;while((m=re.exec(t)))out.push(m[1]);return out};
const stripQ=t=>t.replace(/[“"«][^”"»]*[”"»]/g,' ');
const syl=t=>norm(t).split(' ').filter(w=>w.length>1);
const STOP=new Set(['va','la','cua','nhung','cac','mot','thi','ma','co','duoc','trong','cho','voi','nay','do','de','khi','tu','o','ve','den','nhu','ay','theo']);
const overlap=(key,txt)=>{const k=[...new Set(syl(key).filter(w=>!STOP.has(w)))];if(!k.length)return{r:0,miss:[]};const s=new Set(syl(txt));const miss=k.filter(w=>!s.has(w));return{r:(k.length-miss.length)/k.length,miss}};
const li=(c,t)=>`<li class="kx${c}">${c==='ok'?'✓':c==='warn'?'⚠':'✗'} ${t}</li>`;
function checkQ1(id,u){const p=P(id);const passage=norm((p?p.text.join(' '):'')).replace(/\s+/g,' ');const out=[];
 const qs=quotesIn(u);let good=null;
 for(const q of qs){const nq=norm(q.replace(/\.\.\.|…/g,' '));if(nq.split(' ').length>=3){const parts=nq.split(/\s{2,}/);if(passage.includes(nq)||parts.every(x=>passage.includes(x.trim()))){good=q;break}}}
 if(!qs.length)out.push(li('bad','Chưa thấy lời dẫn trực tiếp: hãy chép nguyên văn và đặt trong dấu ngoặc kép “…”.'));
 else if(!good)out.push(li('bad','Câu trong ngoặc kép chưa khớp nguyên văn với văn bản – kiểm tra lại từng chữ (được lược bớt bằng “…”).'));
 else out.push(li('ok','Đã chép đúng một lời dẫn trực tiếp trong văn bản.'));
 const R=stripQ(u);const sents=R.split(/(?<=[.!?…])\s+|\n+/).filter(s=>syl(s).length>=4);const key=good||qs[0]||'';
 let best=null,br=0;for(const s of sents){const o=overlap(key,s).r;if(o>br){br=o;best=s}}
 if(!key)return out.join('');
 if(!best||br<0.45){out.push(li('bad','Chưa thấy câu chuyển sang lời dẫn gián tiếp: viết lại ý của lời dẫn, KHÔNG đặt trong ngoặc kép.'));return out.join('')}
 out.push(li('ok','Có câu gián tiếp giữ được ý của lời dẫn, không dùng ngoặc kép.'));
 const fb=fold(best);
 out.push(/(cho rang|noi rang|nghi rang|khang dinh|nhan dinh|cho biet|ghi lai|thua nhan|bay to|thay rang|rang|\bla\b|thầm rủa|tham rua)/.test(fb)?li('ok','Có từ dẫn (“cho rằng / rằng / là…”).'):li('warn','Nên thêm “rằng”, “là” hoặc “cho rằng, khẳng định rằng…” trước phần được dẫn.'));
 if(/[!]/.test(best)&&/!/.test(key))out.push(li('warn','Lời gián tiếp nên bỏ dấu chấm than, chuyển thành câu kể.'));
 const fk=fold(key);if(/\b(toi|chung toi|chung ta|ta)\b/.test(fk)&&/\b(toi|chung toi)\b/.test(fb))out.push(li('warn','Đổi đại từ ngôi thứ nhất (“tôi, chúng tôi”) thành ngôi thứ ba (ông ấy, bà ấy, họ…).'));
 if(/\b(hom nay|bay gio|o day)\b/.test(fk)&&/\b(hom nay|bay gio|o day)\b/.test(fb))out.push(li('warn','Đổi từ chỉ thời gian, nơi chốn: “hôm nay” → “hôm đó”, “bây giờ” → “lúc ấy”, “đây” → “đó”.'));
 else if(/\b(hom nay|bay gio)\b/.test(fk))out.push(li('ok','Đã đổi từ chỉ thời gian.'));
 return out.join('')}
function checkQ2(id,u){const a=K.de.find(d=>d.id===id).q[1][3];const qs=quotesIn(a);const key=qs.length?qs.join(' '):a;const {r,miss}=overlap(key,u);
 if(!u.trim())return li('bad','Chưa có câu trả lời.');
 if(r>=.7)return li('ok',`Đúng ý và đủ chi tiết (khớp khoảng ${Math.round(r*100)} % từ khóa của đáp án).`);
 if(r>=.4)return li('warn',`Đúng một phần (${Math.round(r*100)} %). Còn thiếu các ý có chữ: ${miss.slice(0,8).map(esc).join(', ')}…`)+li('warn','Câu 2 cần chép chính xác chi tiết trong văn bản.');
 return li('bad',`Chưa đúng trọng tâm (${Math.round(r*100)} %). Đọc lại câu hỏi: “theo văn bản / theo người viết” → tìm đúng câu trong ngữ liệu và chép lại.`)}
function checkQ3(u){const f=fold(u);const parts=[['luan diem','Luận điểm'],['li le','Lí lẽ'],['bang chung','Bằng chứng'],['nhan xet|ket hop|thuyet phuc|chat che','Nhận xét sự kết hợp']];
 return parts.map(([re,t])=>new RegExp(re).test(f)?li('ok',`Có phần “${t}”.`):li('bad',`Thiếu phần “${t}”.`)).join('')+li('warn','Bấm “Đáp án và hướng dẫn chấm” để so nội dung từng phần.')}
const sentCount=t=>t.split(/(?<=[.!?…])\s+|\n+/).map(s=>s.trim()).filter(s=>syl(s).length>=3).length;
function count4(ta){const el=ta.parentElement.querySelector('.kxcount');const t=ta.value;const n=sentCount(t),w=(t.trim().match(/\S+/g)||[]).length;
 if(!t.trim()){el.className='kxcount warn';el.textContent='Đoạn văn 4 – 6 câu: chưa viết';return}
 const ok=n>=4&&n<=6;const st=/(khong dong tinh|dong tinh|tan thanh|dong y|khong dong y|phan doi)/.test(fold(t));
 el.className='kxcount '+(ok&&st?'ok':'warn');el.textContent=`Hiện tại: ${n}/6 câu · ${w} chữ${n<4?' – còn thiếu câu':n>6?' – quá 6 câu, dễ bị trừ điểm hình thức':''}${st?' · đã nêu quan điểm':' · chưa nêu rõ đồng tình/không đồng tình'}`}

/* ===== tự chấm theo thang điểm ===== */
let CH=ST.get('tlht-kttx-cham',{});
function rubric(d,q){const [n,dm,,a]=q;if(n==='4')return K.thangdiem4.map(r=>[r[0],num(r[1])]);
 const L=a.split('\n').map(l=>{const m=l.match(/\((\d+,\d+)\)\s*\.?$/)||l.match(/–\s*(\d+,\d+)\s*đ/);return m?[l.split(':')[0].replace(/\s+–.*$/,'').trim().slice(0,60),num(m[1])]:null}).filter(Boolean);
 return L.length?L:[['Trả lời đúng, chép chính xác chi tiết trong văn bản',num(dm)]]}
function total(id){const d=K.de.find(x=>x.id===id);let s=0;d.q.forEach(q=>{const R=rubric(d,q),c=(CH[id]||{})[q[0]]||[];c.forEach(i=>{if(R[i])s+=R[i][1]})});return s}
function drawScore(id){const el=$(`#${id} .kxscore`);if(el)el.textContent=`Tự chấm: ${vn(total(id))}/10`}

/* ===== tô màu ngữ liệu ===== */
let HL=ST.get('tlht-kttx-hl',{});
const HLT={ld:'Luận điểm',ll:'Lí lẽ',bc:'Bằng chứng'};
function paras(id){return $$(`#${id} .nvtext > p:not(.nvsrc)`)}
function renderHL(id){paras(id).forEach((p,pi)=>{const txt=p.dataset.orig;const arr=new Array(txt.length).fill(null);(HL[id]||[]).filter(o=>o.p===pi).forEach(o=>{for(let i=o.s;i<o.e&&i<arr.length;i++)arr[i]=o.t==='x'?null:o.t});
 let h='',cur=null,buf='';const flush=()=>{if(!buf)return;h+=cur?`<mark class="hl-${cur}" title="${HLT[cur]}">${esc(buf)}</mark>`:esc(buf);buf=''};for(let i=0;i<txt.length;i++){if(arr[i]!==cur){flush();cur=arr[i]}buf+=txt[i]}flush();p.innerHTML=h})}
function offsetIn(p,node,off){const r=document.createRange();r.selectNodeContents(p);try{r.setEnd(node,off)}catch(e){return 0}return r.toString().length}
function applyHL(id,t){const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return false;const rg=sel.getRangeAt(0);let did=false;
 paras(id).forEach((p,pi)=>{if(!rg.intersectsNode(p))return;const s=p.contains(rg.startContainer)?offsetIn(p,rg.startContainer,rg.startOffset):0;const e=p.contains(rg.endContainer)?offsetIn(p,rg.endContainer,rg.endOffset):p.dataset.orig.length;if(e>s){(HL[id]=HL[id]||[]).push({p:pi,s,e,t});did=true}});
 if(did){ST.set('tlht-kttx-hl',HL);sel.removeAllRanges();renderHL(id)}return did}

/* ===== tiến độ ===== */
const isDone=id=>{const A=ans();return K.de.find(d=>d.id===id).q.every(q=>(A[id+'-'+q[0]]||'').trim().length>3)};
function drawNav(){K.de.forEach(d=>{const a=$(`#nv-kttx3 .nvnav a[href="#${d.id}"]`);if(!a)return;const A=ans();const n=d.q.filter(q=>(A[d.id+'-'+q[0]]||'').trim().length>3).length;let b=a.querySelector('.kxd');if(!b){b=document.createElement('span');b.className='kxd';a.appendChild(b)}
 b.textContent=n===4?'✓':n?`${n}/4`:'';b.classList.toggle('done',n===4);b.hidden=!n})}

/* ===== dựng giao diện cho từng đề ===== */
K.de.forEach((d,i)=>{const S=sec(d.id);if(!S)return;
 S.querySelector('h2').insertAdjacentHTML('afterend',`<div class="kxbar"><button type="button" class="btn sm" data-kx-exam="${d.id}">⏱ Làm bài thi thật</button><select data-kx-min="${d.id}" aria-label="Thời gian làm bài"><option value="15">15 phút</option><option value="20" selected>20 phút</option><option value="45">45 phút</option></select><span class="kxscore"></span><a class="btn sm ghost kxflash" href="#ghi-nho" data-kx-the="${esc(nhomOf(i))}">🃏 Ôn thẻ lật của đề này</a></div>`);
 const tx=S.querySelector('.nvtext');if(tx){paras(d.id).forEach(p=>p.dataset.orig=p.textContent);
  tx.insertAdjacentHTML('afterbegin',`<div class="kxhl" aria-label="Tô màu ngữ liệu"><span class="note">Bôi đen câu rồi bấm để tô:</span><button type="button" data-kx-hl="ld" style="background:#ffe066">Luận điểm</button><button type="button" data-kx-hl="ll" style="background:#a9e5a0">Lí lẽ</button><button type="button" data-kx-hl="bc" style="background:#ffb3d1">Bằng chứng</button><button type="button" data-kx-hl="x" style="background:#eee">Bỏ tô</button><button type="button" data-kx-hl="clr" style="background:#eee">Xóa hết</button></div>`);renderHL(d.id)}
 $$('section.cau',S).forEach((c,qi)=>{const q=d.q[qi];if(!q)return;const n=q[0];const ta=c.querySelector('textarea');
  if(n==='4'){const wc=c.querySelector('.wc');if(wc)wc.remove();ta.insertAdjacentHTML('afterend','<span class="kxcount warn"></span>');count4(ta)}
  else ta.insertAdjacentHTML('afterend',`<div class="kxquick"><button type="button" class="btn sm ghost" data-kx-q="${n}">✔ Kiểm tra nhanh</button></div><div class="kxchk" hidden></div>`);
  const R=rubric(d,q);const sel=(CH[d.id]||{})[n]||[];
  c.querySelector('details.qz .dc').insertAdjacentHTML('beforeend',`<div class="kxrub" data-n="${n}"><div class="lbl2">Tự chấm bài của em</div>${R.map((r,ri)=>`<label><input type="checkbox" data-ri="${ri}" ${sel.includes(ri)?'checked':''}><span>${esc(r[0])}</span><b>${vn(r[1])} đ</b></label>`).join('')}<div class="sum"></div></div>`);
  sumQ(d.id,c.querySelector('.kxrub'))});
 drawScore(d.id)});
function sumQ(id,box){const n=box.dataset.n;const d=K.de.find(x=>x.id===id);const R=rubric(d,d.q.find(q=>q[0]===n));const c=(CH[id]||{})[n]||[];box.querySelector('.sum').textContent=`Câu ${n}: ${vn(c.reduce((s,i)=>s+(R[i]?R[i][1]:0),0))}/${vn(R.reduce((s,r)=>s+r[1],0))} đ`}

/* ===== ngân hàng từ khóa ăn điểm ===== */
const BANK=[['Câu 1 – chuyển sang lời dẫn gián tiếp',['… cho rằng …','… khẳng định rằng …','… từng nghĩ rằng …','… nhận định rằng …','Theo …, …','tôi → ông ấy / bà ấy / họ','hôm nay → hôm đó','bây giờ → lúc ấy','đây → đó']],
 ['Câu 2 – trả lời “theo văn bản”',['Theo văn bản, …','Người viết cho rằng “…”','(chép đúng nguyên văn chi tiết, đặt trong ngoặc kép)']],
 ['Câu 3 – luận điểm, lí lẽ, bằng chứng',['Luận điểm của đoạn văn là: …','Để làm sáng tỏ luận điểm, người viết đưa ra lí lẽ: …','Lí lẽ được chứng minh bằng bằng chứng: …','Bằng chứng được dẫn nguyên văn, có ghi nguồn nên khách quan, đáng tin cậy.','Lí lẽ khái quát ý nghĩa, bằng chứng cụ thể hóa lí lẽ; cả hai cùng hướng về luận điểm.','Nhờ sự kết hợp chặt chẽ ấy, lập luận trở nên thuyết phục.']],
 ['Câu 4 – đoạn văn đồng tình / không đồng tình',['Em hoàn toàn đồng tình với nhận định “…”.','Em không đồng tình với ý kiến “…”, bởi vì …','Trước hết, …','Bên cạnh đó, …','Thật vậy, …','Chẳng hạn, …','Tuy nhiên, …','Vì vậy, mỗi chúng ta cần …','Tóm lại, …']]];
const gn=$('#kttx3-gn');if(gn)gn.insertAdjacentHTML('beforeend',`<div class="kxbank"><h3>Từ khóa và mẫu câu ăn điểm</h3><p class="note">Bấm vào ô trả lời của một đề trước, rồi bấm mẫu câu để chèn vào chỗ con trỏ.</p>${BANK.map(([t,L])=>`<div class="grp"><b>${t}</b>${L.map(x=>`<button type="button" data-kx-ins="${esc(x)}">${esc(x)}</button>`).join('')}</div>`).join('')}</div>`);
let lastTA=null;V.addEventListener('focusin',e=>{if(e.target.matches('textarea.nvta'))lastTA=e.target});
function insert(txt){const t=lastTA;if(!t){alertBox('Hãy bấm vào một ô trả lời trước.');return}const s=t.selectionStart??t.value.length,e=t.selectionEnd??s;const add=txt.replace(/^…\s*|\s*…$/g,'');t.value=t.value.slice(0,s)+add+t.value.slice(e);t.focus();t.selectionStart=t.selectionEnd=s+add.length;t.dispatchEvent(new Event('input',{bubbles:true}));t.scrollIntoView({block:'center',behavior:'smooth'})}
function alertBox(m){const b=$('#kttx3-gn .kxbank .note');if(b){b.textContent=m;b.classList.add('kxwarn')}}

/* ===== chế độ thi thật ===== */
let EX=ST.get('tlht-kttx-exam',null),tick=0;
function startExam(id,min){EX={id,end:Date.now()+min*60000,min};ST.set('tlht-kttx-exam',EX);enterExam()}
function enterExam(){if(!EX)return;const S=sec(EX.id);if(!S){EX=null;ST.set('tlht-kttx-exam',null);return}
 V.classList.add('exam');$$('section.exam-on',V).forEach(x=>x.classList.remove('exam-on'));S.classList.add('exam-on');$$('details.qz',S).forEach(x=>x.open=false);
 $$('[data-kx-exam]').forEach(b=>b.disabled=true);
 let T=$('.kxtimer');if(!T){document.body.insertAdjacentHTML('beforeend',`<div class="kxtimer" role="timer"><span>⏱ Đề ${ABCD[K.de.findIndex(d=>d.id===EX.id)]}</span><span class="t"></span><button type="button" class="btn sm" data-kx-submit style="background:#fff;color:#1c3528">Nộp bài</button></div>`);T=$('.kxtimer')}
 const up=()=>{const left=Math.max(0,EX.end-Date.now());const m=Math.floor(left/60000),s=Math.floor(left%60000/1000);T.querySelector('.t').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;T.classList.toggle('low',left<120000);if(!left)submit(true)};
 clearInterval(tick);tick=setInterval(up,1000);up()}
function submit(auto){if(!EX)return;const id=EX.id,d=K.de.find(x=>x.id===id),A=ans(),used=Math.round((Date.now()-(EX.end-EX.min*60000))/60000);clearInterval(tick);
 const when=new Date().toLocaleString('vi-VN');const txt=`\n\n===== KTTX 3 – ${d.t} =====\nNộp lúc ${when}${auto?' (hết giờ)':''} · làm ${Math.min(used,EX.min)}/${EX.min} phút\n`+d.q.map(q=>`Câu ${q[0]} (${q[1]} đ): ${(A[id+'-'+q[0]]||'(bỏ trống)').trim()}`).join('\n');
 const nt=document.getElementById('notes');if(nt){nt.value=(nt.value||'')+txt;nt.dispatchEvent(new Event('input',{bubbles:true}))}
 EX=null;ST.set('tlht-kttx-exam',null);V.classList.remove('exam');$('.kxtimer')?.remove();$$('[data-kx-exam]').forEach(b=>b.disabled=false);
 const S=sec(id);S.classList.remove('exam-on');$$('details.qz',S).forEach(x=>x.open=true);
 S.querySelector('.kxbar').insertAdjacentHTML('afterend',`<div class="kxchk kxok" style="display:block">${auto?'⏰ Hết giờ! ':''}Đã nộp bài và lưu vào <a href="#ghi-chu">Ghi chú</a>. Đáp án đã mở – hãy tick vào ô “Tự chấm” dưới mỗi câu.</div>`);S.scrollIntoView({block:'start'})}
V.addEventListener('click',e=>{const s=e.target.closest('details.qz>summary');if(s&&EX&&s.closest('section.exam-on')){e.preventDefault();return}});

/* ===== sự kiện ===== */
document.addEventListener('click',e=>{
 const ex=e.target.closest('[data-kx-exam]');if(ex){const id=ex.dataset.kxExam;const m=+$(`[data-kx-min="${id}"]`).value||20;startExam(id,m);sec(id).scrollIntoView({block:'start'});return}
 if(e.target.closest('[data-kx-submit]')){submit(false);return}
 const q=e.target.closest('[data-kx-q]');if(q){const c=q.closest('section.cau'),S=q.closest('section.nvsec'),id=S.id,u=c.querySelector('textarea').value,n=q.dataset.kxQ;const box=c.querySelector('.kxchk');box.hidden=false;
  box.innerHTML=`<ul>${n==='1'?checkQ1(id,u):n==='2'?checkQ2(id,u):checkQ3(u)}</ul><p class="note" style="margin:6px 0 0">Kiểm tra tự động chỉ dựa trên từ khóa – kết quả để tham khảo.</p>`;return}
 const h=e.target.closest('[data-kx-hl]');if(h){const id=h.closest('section.nvsec').id;const t=h.dataset.kxHl;if(t==='clr'){HL[id]=[];ST.set('tlht-kttx-hl',HL);renderHL(id);return}if(!applyHL(id,t)){const n=h.parentElement.querySelector('.note');n.textContent='Hãy bôi đen một đoạn trong văn bản trước, rồi bấm màu:'}return}
 const ins=e.target.closest('[data-kx-ins]');if(ins){insert(ins.dataset.kxIns);return}
 const th=e.target.closest('[data-kx-the]');if(th){setTimeout(()=>filterCards(th.dataset.kxThe),60)}
});
document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-kx-hl]'))e.preventDefault()});
V.addEventListener('change',e=>{const cb=e.target.closest('.kxrub input');if(!cb)return;const box=cb.closest('.kxrub'),id=cb.closest('section.nvsec').id,n=box.dataset.n;
 const L=$$('input',box).map((x,i)=>x.checked?i:-1).filter(i=>i>=0);(CH[id]=CH[id]||{})[n]=L;ST.set('tlht-kttx-cham',CH);sumQ(id,box);drawScore(id)});
V.addEventListener('input',e=>{const t=e.target.closest('textarea.nvta');if(!t)return;const c=t.closest('section.cau');if(c&&c.querySelector('.kxcount'))count4(t);drawNav();const b=c&&c.querySelector('.kxchk');if(b)b.hidden=true});

/* ===== lọc thẻ lật theo đề ===== */
function filterCards(nhom){const g=document.getElementById('gngrid');if(!g)return;let n=0;$$('.flip',g).forEach(c=>{const em=c.querySelector('.ff em');const ok=em&&em.textContent===nhom;c.hidden=!ok;n+=ok});
 $('.gnflt')?.remove();g.insertAdjacentHTML('beforebegin',`<div class="gnflt"><b>Đang xem ${n} thẻ: ${esc(nhom)}</b><button type="button" class="btn sm ghost" data-gnall>Xem tất cả thẻ</button><a class="btn sm ghost" href="#nv-kttx3">← Quay lại đề</a></div>`);
 document.getElementById('gn-the')?.scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{if(e.target.closest('[data-gnall]')||e.target.closest('#gnchips .chip')){$('.gnflt')?.remove();if(e.target.closest('[data-gnall]'))document.querySelector('#gnchips .chip')?.click()}});

drawNav();if(EX)enterExam();
window.KTTXP={checkQ1,checkQ2,sentCount,rubric,total};
}
})();
