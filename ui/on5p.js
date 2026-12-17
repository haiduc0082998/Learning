/* ⚡ Ôn nhanh 5 phút – trò chơi tốc độ cho mọi người (cả khách), trang #on-5p.
   Câu hỏi: trắc nghiệm ngắn trong ngân hàng (window.NH_ITEMS, bỏ câu cần hình/đoạn văn) + từ vựng tiếng Anh (window.ENG).
   Điểm: đúng +10 × hệ số chuỗi (x1→x5, tăng sau mỗi 3 câu đúng liên tiếp); sai/bỏ qua về x1.
   Câu ngân hàng được ghi vào L2P.record(id, ok, '5p') → tính vào “Hôm nay”, Thống kê và Ôn câu sai.
   Kỉ lục lưu ở tlht-5p-best {chế độ: {d: điểm, at}} (đồng bộ theo tài khoản như các khóa tlht-*). */
(function(){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DUR=300,VOCAB='__vocab__';
const fmt=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\[([^|\]]+)\|([^\]]+)\]/g,'<sup>$1</sup>⁄<sub>$2</sub>').replace(/\n/g,'<br>');
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const BAD=/!\[|\[hình\]|hình (bên|dưới|vẽ|sau|\d)|Hình \d|đoạn văn|chỗ \(\d|chỗ trống \(\d|bảng (bên|dưới|sau)|sơ đồ (ở )?hình/i;
function poolNH(){return (window.NH_ITEMS||[]).filter(x=>x.kieu==='tn'&&Array.isArray(x.opts)&&x.opts.length>=2&&x.opts.length<=4&&x.ans!=null&&x.de&&x.de.length<=450&&!BAD.test(x.de)&&!x.opts.some(o=>/!\[/.test(o)))}
function poolVocab(){const V=[];(window.ENG||[]).forEach(l=>(l.v||[]).forEach(s=>{const[w,p,ipa,vi]=s.split('|');if(w&&vi)V.push({w,p,ipa,vi,band:!!l.band})}));return V}
function modes(){const N=poolNH(),c={};N.forEach(x=>{c[x.mon]=(c[x.mon]||0)+1});const V=poolVocab();
 return [['all','🎲 Trộn tất cả',N.length+V.length]].concat(Object.entries(c).filter(([,n])=>n>=10).sort((a,b)=>b[1]-a[1]).map(([m,n])=>[m,m,n]),[[VOCAB,'🇬🇧 Từ vựng tiếng Anh',V.length]])}
function vocabQ(V,a){const o=new Set([a.vi]);let g=0;while(o.size<4&&g++<60)o.add(V[Math.floor(Math.random()*V.length)].vi);const opts=shuffle([...o]);
 return{id:null,kind:'v',de:`<span class="o5w">${esc(a.w)}</span> <span class="note">(${esc(a.p)}) ${esc(a.ipa||'')}</span><div class="note">nghĩa là gì?</div>`,opts:opts.map(esc),ans:opts.indexOf(a.vi),sol:'',say:a.w}}
function nhQ(x){const idx=shuffle(x.opts.map((_,i)=>i));return{id:x.id,kind:'n',de:fmt(x.de),opts:idx.map(i=>fmt(x.opts[i])),ans:idx.indexOf(x.ans),sol:String(x.sol||'').replace(/!\[[^\]]*\]\([^)]*\)/g,'').slice(0,240),href:x.id,mon:x.mon}}
function deck(mode){const N=poolNH(),V=poolVocab();let L=[];
 if(mode===VOCAB)L=shuffle(V.slice()).slice(0,200).map(a=>vocabQ(V,a));
 else if(mode==='all'){L=shuffle(N.slice()).slice(0,140).map(nhQ).concat(shuffle(V.slice()).slice(0,60).map(a=>vocabQ(V,a)));shuffle(L)}
 else L=shuffle(N.filter(x=>x.mon===mode)).slice(0,200).map(nhQ);
 return L}
let G=null,tick=0,box=null;
const avatar=(cls='')=>'<span class="l2-game-avatar '+cls+'" data-l2-avatar="self" data-shimeji-ignore role="img" aria-label="Shimeji">📓</span>';
const renderAvatar=()=>window.L2TL?.renderAvatars?.(box);
function view(){let v=document.getElementById('on-5p');if(v)return v;
 document.querySelector('main').insertAdjacentHTML('beforeend',`<div class="view s detail" id="on-5p" data-tab="tro-choi" data-cat="Trò chơi · Ôn nhanh 5 phút"><a class="back" href="#tong-quan">← Tổng quan</a><div id="o5"></div></div>`);return document.getElementById('on-5p')}
function best(){return LS.get('tlht-5p-best',{})}
function setup(){if(!box)return;clearInterval(tick);G=null;const B=best(),M=modes();
 box.innerHTML=`<div class="vh"><h1>⚡ Ôn nhanh 5 phút</h1><p>Trả lời càng nhiều câu đúng càng tốt trong 5 phút. Đúng liên tiếp để nhân điểm (tối đa ×5). Ai cũng chơi được – không cần đăng nhập.</p></div>
 <div class="o5profile">${avatar()}<div><b data-l2-avatar-name="self">Sổ</b><small>Nhân vật của bạn</small></div></div><div class="o5modes">${M.map(([k,t,n])=>`<button type="button" class="o5mode" data-m="${esc(k)}"><b>${esc(t)}</b><small>${n} câu · kỉ lục ${B[k]?B[k].d:0}</small></button>`).join('')}</div>
 <p class="note">Mẹo: bấm phím 1–4 để chọn nhanh, phím S để bỏ qua. Câu sai được đưa vào mục <a href="#on-sai">Ôn câu sai</a>.</p>`;renderAvatar()}
function start(mode){const L=deck(mode);if(L.length<4){window.L2Toast&&window.L2Toast('Chưa đủ câu cho chế độ này','bad');return}
 G={mode,L,i:0,score:0,ok:0,n:0,streak:0,maxStreak:0,wrong:[],end:Date.now()+DUR*1000,lock:false};
 const title=(modes().find(x=>x[0]===mode)||[,'' ])[1];
 box.innerHTML=`<div class="o5top">${avatar("o5-avatar-small")}<span class="o5time" aria-live="off">5:00</span><span class="o5score">0 điểm</span><span class="o5combo">×1</span><button type="button" class="btn sm ghost" data-o5="quit">Dừng</button></div>
 <div class="o5bar"><i></i></div><div class="note o5mode-t">${esc(title)}</div><div class="o5card" aria-live="polite"></div>`;
 renderAvatar();clearInterval(tick);tick=setInterval(timer,250);timer();ask()}
function mult(){return Math.min(5,1+Math.floor(G.streak/3))}
function timer(){if(!G)return;const left=Math.max(0,G.end-Date.now()),s=Math.ceil(left/1000);const t=box.querySelector('.o5time');if(t){t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;t.classList.toggle('warn',s<=30)}
 const b=box.querySelector('.o5bar i');if(b)b.style.width=(left/DUR/10)+'%';if(left<=0)finish()}
function ask(){if(!G)return;window.L2TL?.setAvatarPose?.(box.querySelector('.o5top [data-l2-avatar]'),'idle');if(G.i>=G.L.length){G.L=G.L.concat(deck(G.mode))}const q=G.L[G.i];G.lock=false;
 box.querySelector('.o5card').innerHTML=`<div class="o5q">${q.de}</div>${q.say?`<button type="button" class="btn sm ghost" data-say="${esc(q.say)}">🔊 Nghe</button>`:''}
 <div class="o5opts">${q.opts.map((o,i)=>`<button type="button" class="o5opt" data-i="${i}"><kbd>${i+1}</kbd>${o}</button>`).join('')}</div>
 <div class="o5fb"></div><div class="o5act"><button type="button" class="btn sm ghost" data-o5="skip">Bỏ qua (S)</button></div>`;
 hud()}
function hud(){box.querySelector('.o5score').textContent=G.score+' điểm';const c=box.querySelector('.o5combo');c.textContent='×'+mult();c.classList.toggle('hot',mult()>1)}
function answer(i){if(!G||G.lock)return;const q=G.L[G.i];G.lock=true;G.n++;const ok=i===q.ans;window.L2TL?.setAvatarPose?.(box.querySelector('.o5top [data-l2-avatar]'),ok?'happy':'sad');
 const opts=box.querySelectorAll('.o5opt');opts.forEach((b,k)=>{b.disabled=true;if(k===q.ans)b.classList.add('right');if(k===i&&!ok)b.classList.add('wrong')});
 if(ok){G.ok++;const add=10*mult();G.streak++;G.maxStreak=Math.max(G.maxStreak,G.streak);G.score+=add;box.querySelector('.o5fb').innerHTML=`<span class="o5good">+${add}</span>`}
 else{G.streak=0;G.wrong.push(q);box.querySelector('.o5fb').innerHTML=`<div class="o5bad">Đáp án: <b>${q.opts[q.ans]}</b>${q.sol?`<div class="note">${esc(q.sol)}</div>`:''}</div>`}
 if(q.id&&window.L2P&&window.L2P.record)window.L2P.record(q.id,ok,'5p');
 hud();const wait=ok?650:1900;const go=()=>{if(!G||G.L[G.i]!==q)return;G.i++;ask()};
 if(!ok)box.querySelector('.o5act').innerHTML=`<button type="button" class="btn sm" data-o5="next">Tiếp →</button>`;setTimeout(go,wait)}
function skip(){if(!G||G.lock)return;G.streak=0;G.i++;ask()}
function finish(){if(!G)return;clearInterval(tick);const g=G;G=null;const B=best(),old=B[g.mode]?B[g.mode].d:0,rec=g.score>old;if(rec){B[g.mode]={d:g.score,at:Date.now()};LS.set('tlht-5p-best',B)}
 const H=LS.get('tlht-5p-hist',[]);H.push({m:g.mode,d:g.score,ok:g.ok,n:g.n,at:Date.now()});LS.set('tlht-5p-hist',H.slice(-50));
 const acc=g.n?Math.round(g.ok/g.n*100):0;
 box.innerHTML=`<div class="o5end">${avatar("o5-avatar-result")}<div class="o5big">${g.score}</div><div>điểm${rec?' · <b>🏆 Kỉ lục mới!</b>':` · kỉ lục ${old}`}</div>
 <div class="o5stat"><span>✅ ${g.ok}/${g.n} câu đúng</span><span>🎯 ${acc}%</span><span>🔥 chuỗi dài nhất ${g.maxStreak}</span></div>
 <div class="o5act"><button type="button" class="btn" data-m="${esc(g.mode)}">Chơi lại</button><button type="button" class="btn ghost" data-o5="menu">Đổi chế độ</button></div>
 ${g.wrong.length?`<h3>Câu làm sai (${g.wrong.length})</h3><ol class="o5wrong">${g.wrong.slice(0,30).map(q=>`<li><div>${q.de}</div><div class="note">Đáp án: <b>${q.opts[q.ans]}</b>${q.href?` · <a href="#${esc(q.href)}">xem lời giải</a>`:''}</div></li>`).join('')}</ol>`:'<p>Không sai câu nào – xuất sắc! 🎉</p>'}</div>`;
 renderAvatar();window.L2TL?.setAvatarPose?.(box.querySelector('.o5-avatar-result'),rec||g.ok>0?'happy':'sit');if(rec&&window.L2Toast)window.L2Toast('🏆 Kỉ lục mới: '+g.score+' điểm','ok');
 if(window.L2TL&&window.L2TL.say)window.L2TL.say(rec?`Kỉ lục mới ${g.score} điểm! Giỏi quá 🎉`:`Được ${g.score} điểm, đúng ${g.ok}/${g.n} câu. Chơi thêm ván nữa không?`,rec?'happy':'',6000)}
function speak(w){try{const u=new SpeechSynthesisUtterance(w);u.lang='en-GB';speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function promo(){const html=`<a class="o5promo" href="#on-5p"><span>⚡</span><div><b>Ôn nhanh 5 phút</b><small>Trả lời thật nhanh, nhân điểm theo chuỗi – ai cũng chơi được</small></div><span aria-hidden="true">→</span></a>`;
 ['tong-quan','tro-choi'].forEach(id=>{const v=document.getElementById(id);if(v&&!v.querySelector('.o5promo')){const t=document.getElementById('l2today');if(id==='tong-quan'&&t&&t.parentNode===v)t.insertAdjacentHTML('afterend',html);else v.insertAdjacentHTML('afterbegin',html)}})}
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style id="o5css">
 .o5promo{display:flex;gap:12px;align-items:center;padding:12px 16px;margin:0 0 16px;border-radius:16px;border:1px solid var(--line);background:linear-gradient(135deg,#ffcf4a33,#ff7a5922);color:inherit;text-decoration:none}.o5promo>span:first-child{font-size:28px}.o5promo div{flex:1;display:grid}.o5promo small{opacity:.75}
 .o5modes{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin:14px 0}.o5mode{display:grid;gap:3px;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--soft);color:inherit;font:inherit;cursor:pointer}.o5mode:hover{border-color:var(--acc,#3b6fd8)}.o5mode small{opacity:.7}
 .o5profile{display:flex;align-items:center;gap:9px;margin:6px 0}.o5profile>div{display:grid;gap:2px}.o5profile small{opacity:.7}.o5-avatar-small{--game-avatar-size:34px}.o5-avatar-result{--game-avatar-size:72px}.o5top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-weight:700}.o5time{font:700 28px/1 ui-monospace,Menlo,monospace}.o5time.warn{color:#d23b3b}.o5score{flex:1}.o5combo{padding:2px 10px;border-radius:999px;background:var(--soft)}.o5combo.hot{background:#ff7a59;color:#fff}
 .o5bar{height:6px;border-radius:9px;background:var(--soft);margin:10px 0 4px;overflow:hidden}.o5bar i{display:block;height:100%;background:linear-gradient(90deg,#2c9c6a,#e9b949);transition:width .25s linear}
 .o5card{border:1px solid var(--line);border-radius:18px;padding:16px;margin-top:8px;background:var(--card,var(--bg))}.o5q{font-size:18px;line-height:1.5;margin-bottom:12px;overflow-wrap:anywhere}.o5w{font-size:26px;font-weight:800}
 .o5opts{display:grid;gap:8px}.o5opt{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:inherit;font:inherit;cursor:pointer;min-height:44px}.o5opt kbd{font:600 12px ui-monospace,monospace;opacity:.6;padding-top:3px}
 .o5opt.right{border-color:#2c9c6a;background:#2c9c6a22}.o5opt.wrong{border-color:#d23b3b;background:#d23b3b1f}.o5fb{min-height:24px;margin-top:10px}.o5good{color:#1f7a52;font-weight:800;font-size:18px}.o5bad{line-height:1.5}
 .o5act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.o5end{text-align:center}.o5big{font:800 64px/1 system-ui;margin-top:8px}.o5stat{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:12px 0}.o5end .o5act{justify-content:center}.o5wrong{text-align:left;line-height:1.5}.o5wrong li{margin:8px 0}
 </style>`);
 view();box=document.getElementById('o5');setup();promo();
 document.addEventListener('l2:progress',()=>setTimeout(promo,0));
 addEventListener('hashchange',()=>{setTimeout(promo,350);if(location.hash==='#on-5p'&&!G)setup();if(location.hash!=='#on-5p'&&G){clearInterval(tick);G=null}});
 box.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(m){start(m.dataset.m);return}const o=e.target.closest('.o5opt');if(o){answer(+o.dataset.i);return}
  const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say);return}const a=e.target.closest('[data-o5]');if(!a)return;const k=a.dataset.o5;
  if(k==='skip')skip();else if(k==='next'&&G){G.i++;ask()}else if(k==='quit'){if(G&&confirm('Dừng ván này và xem kết quả?'))finish()}else if(k==='menu')setup()});
 document.addEventListener('keydown',e=>{if(!G||location.hash!=='#on-5p'||e.target.closest('input,textarea,select'))return;if(/^[1-4]$/.test(e.key)){const b=box.querySelectorAll('.o5opt')[+e.key-1];if(b&&!b.disabled)answer(+e.key-1)}else if(e.key==='s'||e.key==='S')skip()});
 setTimeout(promo,1500);
});
window.L2O5={start:m=>{location.hash='#on-5p';setTimeout(()=>start(m),50)},finish:()=>finish(),state:()=>G};
})();
