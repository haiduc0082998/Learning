/* Ngữ văn 9 – Bộ 30 đề kiểm tra cuối HKI (theo cấu trúc đề chung của Sở GD&ĐT Quảng Ninh), dữ liệu: nv30-data.js.
   Đề 1 – 20: đọc hiểu văn bản nghị luận văn học + viết bài phân tích truyện; đề 21 – 30: đọc hiểu bi kịch + viết nghị luận xã hội.
   Văn bản đọc hiểu và truyện còn bản quyền nên KHÔNG chép: mỗi đề có ô “Dán văn bản” (chỉ lưu trên máy). Câu trả lời tự lưu (localStorage 'tlht-nvans').
   Các câu cũng được đưa vào Ngân hàng bài tập (window.NH_ITEMS, có href trỏ về trang đề) để tra cứu. Trang: #nv30, #nv30-01 … #nv30-30. */
(function(){'use strict';
const D=window.NV30||[];if(!D.length)return;
const pad=n=>String(n).padStart(2,'0');
const NG=n=>'Bộ 30 đề CK I Quảng Ninh – Đề '+pad(n);
const items=[];
D.forEach(d=>{const bk=d.kind==='Bi kịch';
 d.qs.forEach(q=>items.push({id:`nh-nv30-${pad(d.n)}-c${q.n}`,href:`#nv30-${pad(d.n)}-c${q.n}`,mon:'Ngữ văn',dang:bk?'Đọc hiểu bi kịch':'Đọc hiểu văn bản nghị luận văn học',nguon:NG(d.n),so:'Câu '+q.n,kieu:'tl',de:q.q,sol:q.a}));
 items.push({id:`nh-nv30-${pad(d.n)}-v`,href:`#nv30-${pad(d.n)}-v`,mon:'Ngữ văn',dang:bk?'Viết nghị luận xã hội':'Viết bài phân tích truyện',nguon:NG(d.n),so:'Phần Viết',kieu:'tl',de:d.vp,sol:d.viet});
});
(window.NH_ITEMS=window.NH_ITEMS||[]).push(...items);
window.NV30_N=D.length;
document.addEventListener('DOMContentLoaded',()=>{
 const host=document.getElementById('ngu-van'),main=document.querySelector('main');if(!host||!main)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const lines=s=>String(s||'').split('\n').map(l=>`<p>${esc(l)}</p>`).join('');
 let A={};try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){}
 const done=d=>d.qs.filter(q=>String(A[`nv30-${pad(d.n)}-c${q.n}`]||'').trim()).length+(String(A[`nv30-${pad(d.n)}-v`]||'').trim()?1:0);
 const call=`<a class="kttxcall" href="#nv30"><b>30 đề</b><span>Bộ 30 đề kiểm tra cuối HKI (cấu trúc Quảng Ninh) · đáp án + dàn ý theo hướng dẫn chấm</span></a>`;
 const k=host.querySelector('a[href="#nv-ck1"]');k?k.insertAdjacentHTML('afterend',call):host.insertAdjacentHTML('afterbegin',call);
 const okUrl=u=>/^https?:\/\/[^\s]+$/i.test(String(u||'').trim());
 const linkBox=(key,q)=>{const v=A[key]||'';return`<div class="nv30lk"><label>Link văn bản <input type="url" inputmode="url" class="nvta nv30link" data-k="${key}" value="${esc(v)}" placeholder="Dán đường dẫn tới bài đọc (https://…)"></label><a class="btn sm" data-open="${key}" target="_blank" rel="noopener noreferrer"${okUrl(v)?` href="${esc(v.trim())}"`:' hidden'}>Mở văn bản ↗</a><a class="btn sm ghost" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q=${encodeURIComponent(q)}">Tìm văn bản ↗</a><small class="note" data-bad="${key}"${v&&!okUrl(v)?'':' hidden'}>Link phải bắt đầu bằng http:// hoặc https://</small></div>`};
 const ta=(key,ph,rows,mono)=>`<textarea class="nvta" data-k="${key}" rows="${rows}" placeholder="${esc(ph)}"${mono?' style="font-size:14px"':''}>${esc(A[key]||'')}</textarea>`;
 const card=d=>{const dn=done(d);return`<a class="nhcard" href="#nv30-${pad(d.n)}" data-kind="${esc(d.kind)}"><div class="k"><span>Đề ${pad(d.n)}</span><span>${esc(d.kind)}</span>${dn?`<span class="nhok">${dn}/7 đã làm</span>`:''}</div><p><b>Đọc hiểu:</b> ${esc(d.rt||d.rs.replace(/^\(|\)$/g,''))}</p><p><b>Viết:</b> ${esc(d.vt?('phân tích truyện “'+d.vt.charAt(0)+d.vt.slice(1).toLowerCase()+'”'):d.vp.slice(0,110)+'…')}</p></a>`};
 main.insertAdjacentHTML('beforeend',`<style>.nv30lk{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.nv30lk label{flex:1 1 260px;display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600}.nv30lk input{min-height:0!important;height:auto!important;resize:none;font:inherit;font-size:15px;font-weight:400;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);min-width:0}.nv30lk [hidden]{display:none}</style><div class="view s detail nhwrap" id="nv30" data-tab="ngu-van" data-cat="Ngữ văn · Bộ 30 đề cuối HKI"><a class="back" href="#ngu-van">← Ngữ văn</a>
 <div class="dh"><div class="eyebrow">Ngữ văn 9 · Kiểm tra cuối học kì I · 2026 – 2027</div><h1>Bộ 30 đề kiểm tra cuối HKI</h1>
 <p class="note">Theo cấu trúc đề kiểm tra chung của Sở GD&amp;ĐT Quảng Ninh: Đọc hiểu 4 điểm (6 câu) + Viết 6 điểm. Đề 01 – 20: đọc hiểu văn bản nghị luận văn học, viết bài phân tích truyện. Đề 21 – 30: đọc hiểu đoạn trích bi kịch, viết bài nghị luận xã hội.</p>
 <p class="note"><b>Lưu ý bản quyền:</b> văn bản đọc hiểu và truyện trong đề là tác phẩm còn bản quyền nên không chép lên trang. Mở file đề của bạn, chép văn bản và dán vào ô “Văn bản” của từng đề, hoặc dán <b>link</b> tới bài đọc (nút “Tìm văn bản” giúp tìm nhanh theo tên và tác giả) – nội dung chỉ lưu trên máy bạn.</p></div>
 <div class="nhf"><b>Dạng đề</b><button type="button" data-k30="" aria-pressed="true">Tất cả (30)</button><button type="button" data-k30="Nghị luận văn học" aria-pressed="false">Nghị luận văn học (20)</button><button type="button" data-k30="Bi kịch" aria-pressed="false">Bi kịch + NLXH (10)</button></div>
 <div class="nhlist">${D.map(card).join('')}</div></div>`+D.map((d,i)=>{const id='nv30-'+pad(d.n);return`<div class="view s detail" id="${id}" data-tab="ngu-van" data-cat="Ngữ văn · Bộ 30 đề · ${esc(d.kind)}"><a class="back" href="#nv30">← Bộ 30 đề</a>
 <div class="dh"><div class="eyebrow">Ngữ văn 9 · Bộ 30 đề cuối HKI · ${esc(d.kind)}</div><h1>Đề số ${pad(d.n)}</h1><p class="note">Thời gian làm bài 90 phút. Làm vào các ô bên dưới (tự lưu), rồi mở đáp án để tự chấm.</p></div>
 <nav class="nvnav"><a href="#${id}-vb"><b>I</b>Đọc hiểu (4,0 điểm)</a><a href="#${id}-v"><b>II</b>Viết (6,0 điểm)</a></nav>
 <section class="cppsec" id="${id}-vb"><h2>Phần I. Đọc hiểu (4,0 điểm)</h2>
 <p><b>Văn bản:</b> ${esc(d.rt||'')} <span class="note">${esc(d.rs)}</span></p>
 ${linkBox(id+'-vb-link',[(d.rt||''),d.rs.replace(/^\(|\)$/g,'')].join(' ').trim())}
 <details class="qz"${String(A[id+'-vb']||'').trim()?' open':''}><summary>Văn bản (dán từ file đề của bạn)</summary><div class="dc">${ta(id+'-vb','Dán văn bản đọc hiểu vào đây…',8)}</div></details>
 ${d.qs.map(q=>`<div class="cau" id="${id}-c${q.n}"><div class="lbl2">Câu ${q.n} (${esc(q.d)})</div><div class="ck1de">${lines(q.q)}</div>${ta(`${id}-c${q.n}`,'Câu trả lời của bạn…',3)}${window.L2SUM?window.L2SUM.html(q.a,esc):''}<details class="qz"><summary>Đáp án / gợi ý</summary><div class="dc ck1sol">${lines(q.a)}</div></details></div>`).join('')}</section>
 <section class="cppsec" id="${id}-v"><h2>Phần II. Viết (6,0 điểm)</h2><div class="ck1de">${lines(d.vp)}</div>
 ${d.vt?`<p><b>Truyện:</b> ${esc(d.vt)} <span class="note">${esc(d.vs)}</span></p>${linkBox(id+'-vt-link',d.vt+' '+d.vs.replace(/^\(|\)$/g,''))}<details class="qz"${String(A[id+'-vt']||'').trim()?' open':''}><summary>Văn bản truyện (dán từ file đề của bạn)</summary><div class="dc">${ta(id+'-vt','Dán truyện vào đây…',8)}</div></details>`:''}
 ${ta(id+'-v','Bài viết của bạn (khoảng 500 chữ)…',12)}<p class="note nv30wc" data-wc="${id}-v"></p>
 ${window.L2SUM?window.L2SUM.html(d.viet,esc):''}<details class="qz"><summary>Hướng dẫn chấm – dàn ý gợi ý</summary><div class="dc ck1sol">${lines(d.viet)}</div></details></section>
 <div class="pn">${i?`<a href="#nv30-${pad(D[i-1].n)}">← Đề ${pad(D[i-1].n)}</a>`:'<span></span>'}${D[i+1]?`<a href="#nv30-${pad(D[i+1].n)}">Đề ${pad(D[i+1].n)} →</a>`:''}</div></div>`}).join(''));
 const v=document.getElementById('nv30');
 v.addEventListener('click',e=>{const b=e.target.closest('[data-k30]');if(!b)return;v.querySelectorAll('[data-k30]').forEach(x=>x.setAttribute('aria-pressed',x===b));v.querySelectorAll('.nhcard').forEach(c=>c.hidden=!!b.dataset.k30&&c.dataset.kind!==b.dataset.k30)});
 const wc=()=>document.querySelectorAll('.nv30wc').forEach(p=>{const t=document.querySelector(`textarea[data-k="${p.dataset.wc}"]`);const n=(t&&t.value.trim())?t.value.trim().split(/\s+/).length:0;p.textContent=n?`${n} chữ`:''});
 document.addEventListener('input',e=>{const t=e.target;if(!t.matches||!t.matches('.nv30link'))return;const k=t.dataset.k,v=t.value.trim(),a=document.querySelector(`[data-open="${k}"]`),bad=document.querySelector(`[data-bad="${k}"]`);if(okUrl(v)){a.href=v;a.hidden=false}else{a.removeAttribute('href');a.hidden=true}bad.hidden=!v||okUrl(v)});
 wc();document.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('textarea[data-k^="nv30-"]'))wc()});
 window.addEventListener('hashchange',()=>{if(location.hash==='#nv30'){try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){}v.querySelectorAll('.nhcard').forEach((c,i)=>{const n=done(D[i]);const k=c.querySelector('.k');let s=k.querySelector('.nhok');if(n){if(!s){s=document.createElement('span');s.className='nhok';k.appendChild(s)}s.textContent=n+'/7 đã làm'}else if(s)s.remove()})}});
 const h=location.hash.slice(1);if(h.startsWith('nv30')&&typeof window.route==='function')window.route();
});
})();
