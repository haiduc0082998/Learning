/* Trang “động”: bảng Hôm nay (lời chào theo giờ, chuỗi ngày học 🔥, mục tiêu hôm nay với vòng tiến độ, câu cần ôn, học tiếp chỗ dở, đếm ngược ngày thi),
   số liệu chạy dần, thẻ hiện dần khi cuộn tới, pháo giấy khi làm đúng / rung khi sai, thông báo nhỏ (toast).
   Dữ liệu: đọc 'tlht-hist' (ui/onluyen.js ghi), lưu 'tlht-last' (trang đang học dở), 'tlht-goal' (mục tiêu/ngày), 'tlht-thi-ngay' (ngày thi).
   Tôn trọng “giảm chuyển động” của hệ điều hành (prefers-reduced-motion). Mọi chữ từ dữ liệu đều được escape. */
(function(){'use strict';
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>dkey(Date.now());
/* ---------- thống kê từ lịch sử trả lời ---------- */
function stats(){const H=LS.get('tlht-hist',{}),days=new Map();for(const arr of Object.values(H))for(const [t,ok] of arr||[]){const k=dkey(t);const d=days.get(k)||{n:0,ok:0};d.n++;d.ok+=ok?1:0;days.set(k,d)}
 // chuỗi ngày liên tiếp có học (tính đến hôm nay; nếu hôm nay chưa học thì tính đến hôm qua)
 let streak=0,c=new Date();c.setHours(12,0,0,0);if(!days.has(dkey(c)))c.setDate(c.getDate()-1);while(days.has(dkey(c))){streak++;c.setDate(c.getDate()-1)}
 const t=days.get(today())||{n:0,ok:0};return{streak,today:t,days}}
/* ---------- toast ---------- */
let tbox=null;function toast(msg,kind){if(!tbox){tbox=document.createElement('div');tbox.id='l2toasts';tbox.setAttribute('aria-live','polite');document.body.appendChild(tbox)}
 const d=document.createElement('div');d.className='l2toast '+(kind||'');d.textContent=msg;tbox.appendChild(d);setTimeout(()=>d.classList.add('out'),2600);setTimeout(()=>d.remove(),3100)}
window.L2Toast=toast;
/* ---------- pháo giấy ---------- */
function confetti(x,y){if(RM())return;const cv=document.createElement('canvas');cv.className='l2conf';cv.width=innerWidth;cv.height=innerHeight;document.body.appendChild(cv);const g=cv.getContext('2d');
 const C=['#2c9c6a','#e9b949','#3b6fd8','#d04545','#9b59b6'];const P=Array.from({length:46},()=>({x,y,vx:(Math.random()-.5)*9,vy:-Math.random()*9-3,r:Math.random()*5+3,c:C[Math.random()*C.length|0],a:Math.random()*6,va:(Math.random()-.5)*.4}));
 let f=0;(function step(){g.clearRect(0,0,cv.width,cv.height);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.98;p.a+=p.va;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.globalAlpha=Math.max(0,1-f/70);g.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);g.restore()}
  if(++f<72)requestAnimationFrame(step);else cv.remove()})()}
/* ---------- số chạy dần ---------- */
function countUp(el){if(el.dataset.cu)return;el.dataset.cu=1;const m=el.textContent.match(/^(\d+)(.*)$/);if(!m||RM())return;const end=+m[1],rest=m[2];if(end<2)return;const t0=performance.now(),dur=Math.min(1200,400+end*2);
 (function f(t){const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(end*e)+rest;if(k<1)requestAnimationFrame(f)})(t0)}
/* ---------- bảng Hôm nay ---------- */
const greet=()=>{const h=new Date().getHours();return h<5?'Khuya rồi, nghỉ sớm nhé':h<11?'Chào buổi sáng':h<13?'Chào buổi trưa':h<18?'Chào buổi chiều':'Chào buổi tối'};
function ring(p){const R=34,C=2*Math.PI*R,o=C*(1-Math.min(1,p));return`<svg class="l2ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${R}" class="bg"/><circle cx="42" cy="42" r="${R}" class="fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${o.toFixed(1)}"/></svg>`}
function drawToday(){const v=document.getElementById('tong-quan');if(!v)return;let box=document.getElementById('l2today');if(!box){box=document.createElement('section');box.id='l2today';box.className='l2today';v.insertBefore(box,v.firstChild)}
 const s=stats(),goal=Math.max(5,+LS.get('tlht-goal',20)||20),n=s.today.n,pct=n/goal,last=LS.get('tlht-last',null),due=(window.L2P&&window.L2P.due?window.L2P.due().length:0);
 const exam=LS.get('tlht-thi-ngay','');let left='';if(exam){const d=Math.ceil((new Date(exam+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);left=d>0?`Còn <b>${d}</b> ngày tới kì thi`:d===0?'<b>Hôm nay thi</b> – bình tĩnh, tự tin!':''}
 const name=(window.L2Acc&&window.L2Acc.name&&window.L2Acc.name())||'';
 // 7 ngày gần nhất
 const wk=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=dkey(d),x=s.days.get(k);wk.push({k,n:x?x.n:0,l:['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]})}const mx=Math.max(1,...wk.map(x=>x.n));
 box.innerHTML=`<div class="l2t-main"><div class="l2t-hi"><span class="l2t-clock" id="l2clock"></span><h2>${esc(greet())}${name?', '+esc(name):''}! 👋</h2>
  <p>${s.streak?`<span class="l2fire">🔥 ${s.streak} ngày liên tiếp</span>`:'Làm 1 câu hôm nay để bắt đầu chuỗi ngày học 🔥'}${left?` · <span class="l2exam">${left}</span>`:''}</p></div>
  <div class="l2t-goal">${ring(pct)}<div class="l2t-num"><b class="cu">${n}</b><small>/${goal} câu</small></div></div></div>
  <div class="l2t-row">
   ${last&&last.id?`<a class="l2t-card go" href="#${esc(last.id)}"><small>Học tiếp</small><b>${esc(last.t||last.id)}</b></a>`:''}
   <a class="l2t-card" href="#on-sai"><small>Cần ôn hôm nay</small><b><span class="cu">${due}</span> câu</b></a>
   <a class="l2t-card" href="#thi-thu"><small>Thi thử</small><b>Bấm giờ như thi thật</b></a>
   <div class="l2t-card week" title="Số câu đã làm 7 ngày qua">${wk.map(x=>`<i style="--h:${Math.round(x.n/mx*100)}%" class="${x.k===today()?'on':''}" title="${x.k}: ${x.n} câu"><em>${x.l}</em></i>`).join('')}</div>
  </div>
  <details class="l2t-set"><summary>Đặt mục tiêu & ngày thi</summary><label>Mục tiêu mỗi ngày <input type="number" min="5" max="200" step="5" id="l2goal" value="${goal}"> câu</label> <label>Ngày thi <input type="date" id="l2exam" value="${esc(exam)}"></label></details>`;
 box.querySelectorAll('.cu').forEach(countUp);
 requestAnimationFrame(()=>requestAnimationFrame(()=>box.querySelectorAll('.l2ring .fg').forEach(c=>c.style.strokeDashoffset=c.dataset.off)));
 tick()}
function tick(){const c=document.getElementById('l2clock');if(c)c.textContent=new Date().toLocaleString('vi-VN',{weekday:'long',day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}
/* ---------- khởi động ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style>
 .l2today{border:1px solid var(--line);border-radius:18px;padding:16px 18px;margin:4px 0 18px;background:linear-gradient(135deg,var(--tint,#eef3ff),var(--soft,#f6f6f6));position:relative;overflow:hidden}
 .l2today::after{content:"";position:absolute;inset:-40% -20% auto auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(closest-side,#e9b94933,transparent);animation:l2float 9s ease-in-out infinite;pointer-events:none}
 .l2t-main{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}.l2t-hi h2{margin:2px 0 4px;font-size:clamp(20px,4.5vw,27px)}.l2t-hi p{margin:0}.l2t-clock{font-size:13px;opacity:.7;text-transform:capitalize}
 .l2fire{display:inline-block;font-weight:700;animation:l2pulse 2.4s ease-in-out infinite}.l2exam b{color:var(--acc,#3b6fd8)}
 .l2t-goal{position:relative;width:84px;height:84px;flex:none}.l2ring{width:84px;height:84px;transform:rotate(-90deg)}.l2ring circle{fill:none;stroke-width:9}.l2ring .bg{stroke:var(--line,#ddd)}.l2ring .fg{stroke:#2c9c6a;stroke-linecap:round;transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)}
 .l2t-num{position:absolute;inset:0;display:grid;place-content:center;text-align:center;line-height:1.1}.l2t-num b{font-size:22px}.l2t-num small{font-size:11.5px;opacity:.75}
 .l2t-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px}
 .l2t-card{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:14px;background:var(--bg,#fff);border:1px solid var(--line);color:inherit;text-decoration:none;transition:transform .18s,box-shadow .18s}
 .l2t-card small{opacity:.7;font-size:12.5px}.l2t-card b{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}a.l2t-card:hover{transform:translateY(-3px);box-shadow:0 8px 18px #0002}.l2t-card.go{border-color:var(--acc,#3b6fd8)}
 .l2t-card.week{flex-direction:row;align-items:flex-end;gap:5px;min-height:62px}.l2t-card.week i{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-style:normal;position:relative}
 .l2t-card.week i::before{content:"";width:100%;max-width:16px;height:max(3px,calc(var(--h)*.55));border-radius:5px 5px 2px 2px;background:var(--line);transition:height .8s}.l2t-card.week i.on::before{background:#2c9c6a}.l2t-card.week em{font-size:10px;font-style:normal;opacity:.7;margin-top:2px}
 .l2t-set{margin-top:10px;font-size:14px}.l2t-set summary{cursor:pointer;opacity:.8}.l2t-set label{display:inline-flex;gap:6px;align-items:center;margin:6px 12px 0 0}.l2t-set input{font:inherit;padding:3px 6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}.l2t-set input[type=number]{width:70px}
 #l2toasts{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:3000;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none}
 .l2toast{padding:9px 16px;border-radius:999px;background:#222d;color:#fff;font-size:14.5px;box-shadow:0 6px 18px #0003;animation:l2up .3s ease-out}.l2toast.ok{background:#2c9c6aee}.l2toast.bad{background:#d04545ee}.l2toast.out{opacity:0;transform:translateY(8px);transition:.4s}
 .l2conf{position:fixed;inset:0;pointer-events:none;z-index:2999}
 .l2shake{animation:l2shake .4s}
 @media(prefers-reduced-motion:no-preference){
  .rv{opacity:0;transform:translateY(14px)}.rv.rv-in{opacity:1;transform:none;transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1);transition-delay:var(--d,0s)}
  .panel,.nhcard,.olcard,.kpi,.tpi,a.li{transition:transform .18s,box-shadow .18s}.nhcard:hover,.olcard:hover,.kpi:hover,.tpi:hover,a.li:hover{transform:translateY(-2px);box-shadow:0 8px 20px #0001}
  .btn:active,.chip:active,.nhopt:active,.olopt:active{transform:scale(.97)}
 }
 @media(prefers-reduced-motion:reduce){.l2today::after,.l2fire{animation:none}}
 @keyframes l2float{50%{transform:translate(-30px,25px) scale(1.1)}}@keyframes l2pulse{50%{transform:scale(1.06)}}@keyframes l2up{from{opacity:0;transform:translateY(10px)}}
 @keyframes l2shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
 </style>`);
 drawToday();setInterval(tick,30000);
 document.querySelectorAll('#tong-quan .kpi b').forEach(countUp);
 document.getElementById('l2today').addEventListener('change',e=>{if(e.target.id==='l2goal'){LS.set('tlht-goal',Math.max(5,Math.min(200,+e.target.value||20)));drawToday()}if(e.target.id==='l2exam'){LS.set('tlht-thi-ngay',e.target.value||'');drawToday()}});
 // nhớ trang đang học dở (trừ các trang tổng hợp/công cụ)
 const SKIP=/^(tong-quan|thi-thu|on-sai|thong-ke|dong-bo|ngan-hang|thu-vien|ghi-chu|ghi-nho|tro-choi|tai-khoan)$/;
 const remember=()=>{const v=document.querySelector('.view.on');if(!v||SKIP.test(v.id))return;const h=((v.querySelector('h1,h2,h3'))||{}).textContent||v.id;LS.set('tlht-last',{id:v.id,t:h.trim().replace(/\s+/g,' ').slice(0,70),at:Date.now()})};
 addEventListener('hashchange',()=>{setTimeout(()=>{remember();if(location.hash===''||location.hash==='#tong-quan')drawToday();reveal()},200)});
 // thẻ hiện dần khi cuộn tới
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('rv-in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'}):null;
 function reveal(){if(!io||RM())return;const v=document.querySelector('.view.on');if(!v)return;let i=0;for(const el of v.querySelectorAll('.panel,.nhcard,.olcard,.kpi,.tp,.tpi,.cau,.l2t-card,.l2sum')){if(el.classList.contains('rv'))continue;const r=el.getBoundingClientRect();if(r.top<innerHeight*.9)continue;el.classList.add('rv');el.style.setProperty('--d',(i++%6)*.05+'s');io.observe(el)}}
 setTimeout(reveal,400);
 // vui khi làm đúng, rung khi sai
 let lx=innerWidth/2,ly=innerHeight/2,lastEl=null;addEventListener('pointerdown',e=>{lx=e.clientX;ly=e.clientY;lastEl=e.target.closest('.nhopt,.olopt,button')},{passive:true,capture:true});
 let lastStreak=stats().streak;
 document.addEventListener('l2:progress',e=>{const d=e.detail;if(!d||d.ok==null||d.src==='thi')return;
  if(d.ok){confetti(lx,ly);const s=stats(),goal=+LS.get('tlht-goal',20)||20;if(s.streak>lastStreak){toast(`🔥 Chuỗi ${s.streak} ngày học liên tiếp!`,'ok');lastStreak=s.streak}else if(s.today.n===goal)toast(`🎯 Đạt mục tiêu hôm nay: ${goal} câu!`,'ok');else toast(['Chính xác! 🎉','Tuyệt vời! ✨','Đúng rồi! 💪','Giỏi lắm! 🌟'][Math.random()*4|0],'ok')}
  else{if(lastEl&&!RM()){lastEl.classList.remove('l2shake');void lastEl.offsetWidth;lastEl.classList.add('l2shake')}toast('Chưa đúng – xem giải thích rồi thử lại nhé','bad')}
  if(document.querySelector('#tong-quan.on'))drawToday()});
 // ảnh gốc chưa có trên trang (bộ Ôn tập lớp 9 chỉ chép một phần ảnh): ẩn ô ảnh hỏng, ghi chú khi cả bộ ảnh thiếu
 document.addEventListener('error',e=>{const i=e.target;if(!i||i.tagName!=='IMG'||!i.closest('.ot-gal'))return;const a=i.closest('a')||i;a.hidden=true;const g=i.closest('.ot-gal');
  if(g&&![...g.querySelectorAll('img')].some(x=>!(x.closest('a')||x).hidden)){const w=g.closest('.ot-imgs');if(w&&!w.querySelector('.ot-miss')){w.insertAdjacentHTML('beforeend','<p class="note ot-miss">Ảnh gốc của tài liệu này chưa có trên bản web – phần chữ ở trên đã chép đầy đủ.</p>')}}},true);
 // báo đã lưu bài làm (ô làm bài tự lưu)
 let sv=0;document.addEventListener('input',e=>{if(!e.target.closest('.nvta,.olta'))return;clearTimeout(sv);sv=setTimeout(()=>toast('Đã lưu bài làm ✓'),1400)});
});
})();
