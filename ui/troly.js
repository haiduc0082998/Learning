/* Trợ lý học tập “Sổ” – nhân vật kiểu shimeji + trợ lý chạy hoàn toàn bằng code trên máy (không cần mạng, không cần API).
   Nhân vật: cuốn sổ nhỏ tự đi dọc mép dưới màn hình, leo tường, rơi, ngồi, ngủ khi bạn để yên lâu; kéo thả được; bấm vào để mở trợ lý.
   Trợ lý:
     – Hôm nay: kế hoạch học tự lập từ dữ liệu của bạn (câu sai đến hạn, môn yếu nhất, trang đang học dở, bài học mới chưa mở,
       đếm ngược ngày thi). Tick xong từng việc; mở đúng trang thì tự tick.
     – Nhắc nhở: đặt bằng lời (“nhắc tôi học hóa lúc 20h”, “nhắc uống nước sau 30 phút”, “nhắc ôn từ vựng 7h mỗi ngày”) hoặc bằng form.
     – Lịch tuần: các buổi tự học cố định (thứ, giờ, môn) → tự thành nhắc nhở lặp.
     – Hẹn giờ Pomodoro 25/5 (đổi được số phút).
     – Trò chuyện: hiểu các câu lệnh thường dùng; câu khó thì chuyển sang AI (Botpress / Claude / ChatGPT / Gemini) kèm nội dung màn hình.
   Giới hạn: nhắc nhở chỉ kêu khi trang đang mở (có thể ở tab nền – sẽ hiện thông báo hệ thống nếu bạn cho phép).
   Nhắc lỡ trong lúc tắt trang sẽ được báo khi mở lại.
   localStorage: tlht-tl-plan, tlht-tl-nhac, tlht-tl-lich, tlht-tl-cfg, tlht-tl-seen, tlht-tl-pomo (đồng bộ cùng tài khoản như các mục tlht- khác). */
(function(){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fold=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const pad=n=>String(n).padStart(2,'0');
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
const THU=['CN','T2','T3','T4','T5','T6','T7'];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const MOB=matchMedia('(max-width:720px)');
const cfg=()=>LS.get('tlht-tl-cfg',{});const setCfg=o=>LS.set('tlht-tl-cfg',Object.assign(cfg(),o));
const toast=(m,k)=>window.L2Toast?window.L2Toast(m,k):null;
/* cấu hình nâng cao (admin) – lưu Firestore cauhinh/troly, mọi người cùng thấy; bản sao cục bộ tlht-tl-glob */
const GDEF={skin:'so',size:64,speed:1,leo:true,keo:true,dau:true,nhay:true,yen:true,nguSau:90,khen:25,chao:''};
const PERSONAL_KEYS=['skin','size','speed','leo','keo','dau','nhay','yen'];
const CATALOG=[['so','Sổ (mặc định)'],['bee','Tactical Bee'],['ham','Bee Hamster'],['so67','67 Mascot'],['tac','Tactical Girl'],['elf','Elf Girl'],['beem14','Tactical Bee M14'],['girlm14','Tactical Girl M14'],['meo','Mèo mướp'],['pilot','Phi công thám hiểm'],['opnu','Nữ đặc nhiệm'],['femme','Femme Soule'],['gojo','Gojo'],['sukuna','Sukuna'],['awm','AWM'],['ump45','UMP45']];
let GShared=Object.assign({},GDEF,LS.get('tlht-tl-glob',{})),G={...GShared};
const personalKey=()=> 'learning-shimeji-v1:'+((window.L2Acc&&window.L2Acc.user&&window.L2Acc.user()||{}).uid||'guest');
function personal(){const p=LS.get(personalKey(),{});return Object.fromEntries(PERSONAL_KEYS.filter(k=>Object.prototype.hasOwnProperty.call(p,k)).map(k=>[k,p[k]]))}
function effective(){return {...GShared,...personal()}}
function savePersonal(o){LS.set(personalKey(),Object.fromEntries(PERSONAL_KEYS.filter(k=>Object.prototype.hasOwnProperty.call(o,k)).map(k=>[k,o[k]])));apG(effective())}
const isAdmin=()=>!!(window.L2Acc&&(window.L2Acc.canManage?window.L2Acc.canManage():window.L2Acc.isAdmin&&window.L2Acc.isAdmin()));
const isStaff=()=>!!(window.L2Acc&&(window.L2Acc.isStaff?window.L2Acc.isStaff():isAdmin()));
function apG(o){const old=G,oldSize=pet?size():0;G=Object.assign({},GDEF,o||{});if(!CATALOG.some(([k])=>k===G.skin))G.skin='so';G.size=Math.max(40,Math.min(120,+G.size||64));G.speed=Math.max(.3,Math.min(3,+G.speed||1));G.nguSau=Math.max(20,Math.min(900,+G.nguSau||90));G.khen=Math.max(0,Math.min(100,+G.khen||0));
 if(pet){pet.style.setProperty('--tls',size()+'px');S.y=Math.min(S.y+oldSize-size(),ground());if(old.dau!==G.dau){tlSupport=null;tlPlatformAt=-Infinity}if(old.skin!==G.skin){frameK=0;frameT=performance.now();renderSkin()}else renderSkin();announceAvatar()}}
async function taiG(){try{const a=window.L2Acc;const f=a&&a.fb&&a.fb();if(!f){apG(effective());return}const d=await f.F.getDoc(f.F.doc(f.db,'cauhinh','troly'));if(d.exists()){const v=d.data();delete v.at;delete v.by;GShared={...GDEF,...v};LS.set('tlht-tl-glob',GShared)}if(tab!=='nc'||!panel||panel.hidden)apG(effective());else apG(GShared)}catch(e){}}
async function luuG(o){const a=window.L2Acc;const f=a&&a.fb&&a.fb();if(!f||!isAdmin()){toast('Chỉ admin mới lưu được cấu hình chung','bad');return false}
 try{await f.F.setDoc(f.F.doc(f.db,'cauhinh','troly'),Object.assign({},o,{by:a.user().uid,at:f.F.serverTimestamp()}));GShared={...GDEF,...o};LS.set('tlht-tl-glob',GShared);apG(GShared);toast('✅ Đã áp dụng mặc định chung','ok');return true}catch(e){toast('Không lưu được: '+(e.code||e.message)+' – kiểm tra firestore.rules (mục cauhinh)','bad');return false}}
/* khung hình theo trạng thái (bộ hình ảnh) */
const FR={idle:['binh'],walk:['di1','di2','di3'],sit:['ngoi'],sleep:['ngu'],drag:['boiroi'],fall:['nhay'],jump:['nhay'],climb:['leo'],happy:['vui','cuoi'],alert:['ngac'],love:['thich'],tired:['met'],sad:['khoc'],click:['nhap'],slide:['truot'],peek:['ngora'],carry:['mang'],lie:['nam'],hide:['nup']};
let frameK=0,frameT=0;

/* ---------------- dữ liệu học tập ---------------- */
function stats(){const H=LS.get('tlht-hist',{}),days=new Map();
 for(const arr of Object.values(H))for(const [t,ok] of arr||[]){const k=dkey(t);const d=days.get(k)||{n:0,ok:0};d.n++;d.ok+=ok?1:0;days.set(k,d)}
 let streak=0;const c=new Date();if(!days.get(dkey(c)))c.setDate(c.getDate()-1);while(days.get(dkey(c))){streak++;c.setDate(c.getDate()-1)}
 return{today:days.get(dkey(Date.now()))||{n:0,ok:0},streak,days}}
function monYeu(){const H=LS.get('tlht-hist',{}),BY=new Map((window.NH_ITEMS||[]).map(x=>[x.id,x])),M={};
 for(const [id,arr] of Object.entries(H)){const it=BY.get(id);if(!it||!it.mon||!arr||!arr.length)continue;const m=M[it.mon]=M[it.mon]||{n:0,sai:0};const last=arr[arr.length-1];m.n++;if(!last[1])m.sai++}
 const all=[...new Set((window.NH_ITEMS||[]).map(x=>x.mon).filter(Boolean))];
 let best=null,sc=-1;for(const mon of all){const m=M[mon]||{n:0,sai:0};const s=m.n<3?0.5+(3-m.n)*0.1:m.sai/m.n;if(s>sc){sc=s;best={mon,n:m.n,sai:m.sai}}}
 return best}
function ngayThi(){const v=LS.get('tlht-thi-ngay','');if(!v)return null;const d=new Date(v+'T07:00:00');if(isNaN(d))return null;return Math.ceil((d-new Date(dkey(Date.now())+'T07:00:00'))/864e5)}
const due=()=>window.L2P&&window.L2P.due?window.L2P.due().length:0;
const bnList=()=>(window.L2_BAINHAP||[]).map(b=>({id:b.id,t:b.t,mon:b.mon}));

/* ---------------- kế hoạch hôm nay ---------------- */
function lapKeHoach(force){const today=dkey(Date.now());let P=LS.get('tlht-tl-plan',null);
 if(P&&P.d===today&&!force)return P;
 const items=[],seen=LS.get('tlht-tl-seen',{}),last=LS.get('tlht-last',null),goal=Math.max(5,+LS.get('tlht-goal',20)||20);
 const n=due();if(n)items.push({k:'sai',t:`Ôn ${n} câu sai đến hạn`,h:'#on-sai',m:Math.min(25,5+n)});
 const y=monYeu();if(y)items.push({k:'yeu',t:y.n>=3?`Luyện thêm ${y.mon} (sai ${y.sai}/${y.n} câu gần nhất)`:`Làm vài câu ${y.mon} – môn bạn ít luyện`,h:'#ngan-hang',m:15});
 if(last&&last.id&&Date.now()-(last.at||0)<7*864e5)items.push({k:'do',t:`Học tiếp: ${last.t||last.id}`,h:'#'+last.id,m:20});
 const B=bnList().filter(b=>!seen[b.id]);const kt=ngayThi();
 if(B.length){const pick=(y&&B.find(b=>b.mon===y.mon))||B[0];items.push({k:'bn',t:`Đọc bài mới: ${pick.t}`,h:'#'+pick.id,m:20})}
 if(kt!=null&&kt>=0&&kt<=21)items.push({k:'thi',t:`Làm 1 đề Thi thử (còn ${kt} ngày đến kì thi)`,h:'#thi-thu',m:45});
 items.push({k:'muc',t:`Đạt mục tiêu ${goal} câu hôm nay`,h:'#thong-ke',m:0,auto:1});
 const prev=P&&P.d===today?P.items:[];for(const it of items){const o=prev.find(x=>x.k===it.k&&x.t===it.t);if(o)it.ok=o.ok}
 P={d:today,items};LS.set('tlht-tl-plan',P);return P}
function tickAuto(){const P=lapKeHoach();let ch=false;const h=location.hash;
 for(const it of P.items){if(it.ok)continue;
  if(it.k==='muc'&&stats().today.n>=Math.max(5,+LS.get('tlht-goal',20)||20)){it.ok=1;ch=true}
  else if(it.k==='sai'&&due()===0&&stats().today.n>0){it.ok=1;ch=true}
  else if((it.k==='bn'||it.k==='do')&&h===it.h){it.ok=1;ch=true}}
 if(ch){LS.set('tlht-tl-plan',P);if(P.items.every(x=>x.ok)){say('Xong hết kế hoạch hôm nay rồi! Giỏi quá 🎉','happy',6000);window.L2Confetti&&window.L2Confetti()}draw()}}

/* ---------------- nhắc nhở ---------------- */
const nhac=()=>LS.get('tlht-tl-nhac',[]);const setNhac=a=>{LS.set('tlht-tl-nhac',a.slice(0,80));draw()};
const lich=()=>LS.get('tlht-tl-lich',[]);
function parseNhac(raw){const f=fold(raw),now=new Date();let at=null,lap=null,days=null;
 let m=f.match(/sau\s*(\d+)\s*(phut|p\b|gio|tieng|h\b)/);if(m)at=Date.now()+(+m[1])*(/^(gio|tieng|h)$/.test(m[2])?36e5:6e4);
 if(!at){m=f.match(/(?:luc\s*)?(\d{1,2})\s*(?:h|gio|:)\s*(\d{1,2})?\s*(?:phut)?\s*(sang|trua|chieu|toi|dem)?/);
  if(m){let H=+m[1],Mi=+(m[2]||0);const buoi=m[3]||(f.match(/\b(sang|trua|chieu|toi|dem)\b/)||[])[1];if(buoi&&/chieu|toi/.test(buoi)&&H<12)H+=12;if(buoi==='trua'&&H<11)H+=12;
   if(H>23||Mi>59)return null;const d=new Date(now);d.setHours(H,Mi,0,0);
   if(/moi ngay|hang ngay|hom nao cung|ngay nao cung/.test(f)){lap=pad(H)+':'+pad(Mi);days=[0,1,2,3,4,5,6]}
   else{if(/ngay mai|\bmai\b/.test(f))d.setDate(d.getDate()+1);else if(d<=now)d.setDate(d.getDate()+1);at=d.getTime()}}}
 if(!at&&!lap)return null;
 let text=raw.replace(/^\s*(hãy\s*)?nhắc\s*(nhở\s*)?(tôi|mình|em|tớ|con)?\s*/i,'').replace(/\s*(vào\s*)?(lúc\s*)?\d{1,2}\s*(h|giờ|:)\s*(\d{1,2})?\s*(phút)?\s*(sáng|trưa|chiều|tối|đêm)?/i,'').replace(/\s*sau\s*\d+\s*(phút|p|giờ|tiếng|h)\b/i,'').replace(/\s*(ngày mai|mai|mỗi ngày|hằng ngày|hàng ngày)\s*/ig,' ').replace(/\s+/g,' ').trim();
 if(!text)text='Đến giờ học rồi!';text=text[0].toUpperCase()+text.slice(1);
 return lap?{id:'n'+Date.now(),text,hm:lap,days}:{id:'n'+Date.now(),text,at}}
function moTa(r){if(r.at)return`${dkey(r.at)===dkey(Date.now())?'Hôm nay':new Date(r.at).toLocaleDateString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit'})} ${hm(r.at)}`;
 return`${r.days.length===7?'Mỗi ngày':r.days.map(d=>THU[d]).join(', ')} ${r.hm}`}
function xinThongBao(){try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(()=>{})}catch(e){}}
function bao(title,body){say(`⏰ ${body}`,'alert',15000);toast(`⏰ ${body}`);
 try{if('Notification' in window&&Notification.permission==='granted'&&document.hidden)new Notification(title,{body,tag:'tl-'+Date.now()})}catch(e){}
 try{const A=window.AudioContext||window.webkitAudioContext;if(A&&cfg().amthanh!==false){const a=new A(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.6);o.start();o.stop(a.currentTime+.6)}}catch(e){}}
let loTrongLucTat=[];
function kiemTraNhac(lanDau){const now=Date.now(),today=dkey(now),dow=new Date().getDay();let A=nhac(),ch=false;
 for(const r of A){
  if(r.at&&!r.xong&&now>=r.at){r.xong=1;ch=true;if(now-r.at>30*6e4){if(lanDau)loTrongLucTat.push(r)}else bao('Nhắc nhở học tập',r.text)}
  if(r.hm&&r.days&&r.days.includes(dow)&&r.lan!==today){const [H,M]=r.hm.split(':').map(Number);const t=new Date();t.setHours(H,M,0,0);if(now>=t.getTime()){r.lan=today;ch=true;if(now-t.getTime()<=30*6e4)bao('Nhắc nhở học tập',r.text)}}}
 for(const s of lich()){if(!s.days.includes(dow)||s.lan===today)continue;const [H,M]=s.hm.split(':').map(Number);const t=new Date();t.setHours(H,M,0,0);
  if(now>=t.getTime()){const L=lich();const x=L.find(y=>y.id===s.id);if(x){x.lan=today;LS.set('tlht-tl-lich',L)}if(now-t.getTime()<=30*6e4)bao('Đến giờ tự học',`Buổi học ${s.mon} (${s.phut} phút) – bắt đầu thôi!`)}}
 if(ch)setNhac(A.filter(r=>!(r.at&&r.xong&&now-r.at>7*864e5)));
 if(lanDau&&loTrongLucTat.length){setTimeout(()=>say(`Bạn có ${loTrongLucTat.length} nhắc nhở bị lỡ lúc tắt trang: ${loTrongLucTat.slice(0,2).map(r=>'“'+r.text+'”').join(', ')}`,'alert',12000),2500)}}

/* ---------------- pomodoro ---------------- */
const pomo=()=>LS.get('tlht-tl-pomo',null);
function batPomo(phut,nghi,im){const p={end:Date.now()+phut*6e4,mode:nghi?'nghi':'hoc',len:phut,hoc:cfg().pomo||25};LS.set('tlht-tl-pomo',p);if(!im)say(nghi?`Nghỉ ${phut} phút nhé ☕`:`Bắt đầu tập trung ${phut} phút. Mình canh giờ cho! 🍅`,'happy',5000);draw()}
function dungPomo(){LS.set('tlht-tl-pomo',null);draw()}
function kiemTraPomo(){const p=pomo();if(!p)return;const con=p.end-Date.now();
 if(con<=0){LS.set('tlht-tl-pomo',null);if(p.mode==='hoc'){bao('Pomodoro','Hết giờ tập trung! Nghỉ 5 phút nhé ☕');batPomo(5,true,true)}else bao('Pomodoro','Hết giờ nghỉ – quay lại học thôi!');draw()}
 const b=document.getElementById('tlpomo');if(b){const p2=pomo();b.hidden=!p2;if(p2){const s=Math.max(0,Math.round((p2.end-Date.now())/1000));b.textContent=(p2.mode==='hoc'?'🍅 ':'☕ ')+pad(Math.floor(s/60))+':'+pad(s%60)}}
 const pt=document.getElementById('tl-pomo-t');if(pt){const p2=pomo();pt.textContent=p2?pad(Math.floor(Math.max(0,p2.end-Date.now())/6e4))+':'+pad(Math.floor(Math.max(0,p2.end-Date.now())/1000)%60):'--:--'}}

/* ---------------- trò chuyện bằng luật ---------------- */
function tra(raw){const f=fold(raw).trim();const s=stats();
 if(!f)return'';
 if(/^(chao|hello|hi|xin chao|alo|hey)\b/.test(f))return`Chào bạn! Hôm nay bạn đã làm ${s.today.n} câu${s.streak?`, chuỗi ${s.streak} ngày liên tiếp 🔥`:''}. Gõ “kế hoạch” để xem việc cần làm nhé.`;
 if(/cam on|thank/.test(f))return'Không có gì! Cố lên nha 💪';
 if(/nhac/.test(f)&&!/xoa|huy/.test(f)){const r=parseNhac(raw);if(!r)return'Mình chưa hiểu giờ nhắc. Thử: “nhắc tôi học toán lúc 20h”, “nhắc uống nước sau 30 phút”, “nhắc ôn từ vựng 7h sáng mỗi ngày”.';
  setNhac([...nhac(),r]);xinThongBao();return`Đã đặt nhắc “${r.text}” – ${moTa(r)}. ✅`}
 if(/(xoa|huy).*(nhac)/.test(f)){setNhac([]);return'Đã xóa hết nhắc nhở.'}
 if(/\b(ke hoach|hoc gi|lam gi|lich hoc|viec can lam)\b/.test(f)){const P=lapKeHoach();const con=P.items.filter(x=>!x.ok);return con.length?`Hôm nay còn ${con.length} việc: ${con.map(x=>'• '+x.t).join(' ')}`:'Bạn xong hết kế hoạch hôm nay rồi 🎉'}
 if(/(dung|tat|huy) (hen gio|pomodoro|bam gio)/.test(f)){dungPomo();return'Đã dừng hẹn giờ.'}
 let m=f.match(/(pomodoro|tap trung|hen gio|bam gio)\s*(\d+)?/);if(m){const p=Math.min(120,Math.max(1,+(m[2]||cfg().pomo||25)));batPomo(p);return`Đã bật hẹn giờ ${p} phút.`}
 m=f.match(/ngay thi (la )?(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?/);if(m){const y=m[4]?(m[4].length===2?'20'+m[4]:m[4]):new Date().getFullYear();const v=`${y}-${pad(m[3])}-${pad(m[2])}`;LS.set('tlht-thi-ngay',v);lapKeHoach(true);draw();return`Đã lưu ngày thi ${m[2]}/${m[3]}/${y}. Còn ${ngayThi()} ngày.`}
 if(/\b(thi|kiem tra)\b/.test(f)&&/\b(con|bao lau|bao nhieu ngay|khi nao)\b/.test(f)){const k=ngayThi();return k==null?'Bạn chưa đặt ngày thi. Gõ ví dụ: “ngày thi là 25/12”.':k<0?'Kì thi đã qua rồi.':`Còn ${k} ngày đến kì thi. ${k<=7?'Tuần cuối: mỗi ngày 1 đề Thi thử + ôn câu sai nhé!':'Mỗi ngày đều đặn một ít là đủ.'}`}
 m=f.match(/muc tieu\s*(\d+)/);if(m){LS.set('tlht-goal',Math.max(5,+m[1]));lapKeHoach(true);draw();return`Mục tiêu mới: ${Math.max(5,+m[1])} câu mỗi ngày.`}
 if(/\b(thong ke|tien do|ket qua|chuoi)\b/.test(f)){const t=s.today;return`Hôm nay: ${t.n} câu, đúng ${t.ok}${t.n?` (${Math.round(100*t.ok/t.n)}%)`:''}. Chuỗi ${s.streak} ngày. Câu sai đến hạn ôn: ${due()}. ${monYeu()?'Nên luyện thêm: '+monYeu().mon+'.':''}`}
 if(/on (cau )?sai|cau sai/.test(f)){location.hash='#on-sai';return`Mở “Ôn câu sai” – có ${due()} câu đến hạn.`}
 if(/thi thu/.test(f)){location.hash='#thi-thu';return'Mở Thi thử. Chúc bạn làm tốt!'}
 if(/cham bai|lap trinh|code/.test(f)&&document.getElementById('oj')){location.hash='#oj';return'Mở Chấm bài lập trình.'}
 m=raw.match(/^\s*(tìm|tra|tim|search)\s+(.+)/i);if(m){const q=document.getElementById('q');if(q){q.value=m[2];q.dispatchEvent(new Event('input',{bubbles:true}));q.focus();return`Đang tìm “${m[2]}” trên trang…`}}
 if(/tom tat/.test(f)){const v=document.querySelector('.view.on');if(v&&window.L2SUM&&window.L2SUM.lines){try{const L=window.L2SUM.lines(v);if(L&&L.length)return'Tóm tắt trang này: '+L.slice(0,6).map(x=>'• '+(x.t||x)).join(' ')}catch(e){}}return'Trang này chưa có tóm tắt tự động. Thử nút “📌 Tóm tắt trang” ở đầu trang nhé.'}
 if(/(an|tat|giau) (nhan vat|so|minh|ban)|di ngu di/.test(f)){setTimeout(()=>anPet(true),600);return'Mình đi ngủ đây. Bấm nút 📓 ở góc để gọi mình dậy nhé!'}
 if(/\b(met|chan|buon ngu|nan|stress|cang thang|ap luc)\b/.test(f))return'Nghỉ 5 phút đi bạn: đứng dậy vươn vai, uống nước. Sau đó thử 1 vòng Pomodoro 25 phút thôi – gõ “pomodoro 25”. Mình tin bạn làm được! 💙';
 if(/ban la ai|ten gi|lam duoc gi|giup gi|huong dan|help/.test(f))return'Mình là Sổ – trợ lý học tập chạy ngay trên máy bạn. Mình biết: lập kế hoạch hôm nay, nhắc nhở (“nhắc tôi … lúc 20h”), lịch tự học trong tuần, hẹn giờ Pomodoro, đếm ngược ngày thi, xem tiến độ, mở Ôn câu sai / Thi thử, tìm bài. Câu hỏi kiến thức khó thì mình chuyển cho AI.';
 return null}

/* ---------------- giao diện ---------------- */
const CSS=`<style id="tlcss">
#tlpet{position:fixed;left:0;top:0;width:var(--tls,64px);height:var(--tls,64px);z-index:16;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;will-change:transform;filter:drop-shadow(0 3px 4px #0003)}
#tlpet svg{width:100%;height:100%;overflow:visible;transform-origin:50% 100%}
#tlpet.trai svg{transform:scaleX(-1)}
#tlpet .ch1,#tlpet .ch2{transform-box:fill-box;transform-origin:50% 0}
#tlpet.walk .ch1{animation:tlleg .45s infinite alternate ease-in-out}#tlpet.walk .ch2{animation:tlleg .45s infinite alternate-reverse ease-in-out}
#tlpet.walk .than,#tlpet.climb .than{animation:tlbob .45s infinite alternate ease-in-out}
#tlpet.sit .ch1,#tlpet.sit .ch2,#tlpet.sleep .ch1,#tlpet.sleep .ch2{transform:rotate(-80deg) translateY(-3px)}
#tlpet.sleep .mat,#tlpet .matnham{display:none}#tlpet.sleep .matnham{display:inline}
#tlpet.sleep .than{animation:tlbreath 2.4s infinite ease-in-out}
#tlpet .zz{display:none}#tlpet.sleep .zz{display:inline;animation:tlzz 2.4s infinite}
#tlpet.drag svg{animation:tlwig .3s infinite alternate}#tlpet.drag .tay{transform:rotate(-120deg)}
#tlpet.fall .tay,#tlpet.jump .tay{transform:rotate(-150deg)}
#tlpet.jump{filter:drop-shadow(0 8px 5px #0002)}
#tlpet.parked{filter:drop-shadow(0 2px 4px #0003)}
.l2-game-avatar{display:inline-grid!important;place-items:center;box-sizing:border-box;width:var(--game-avatar-size,42px);height:var(--game-avatar-size,42px);min-width:var(--game-avatar-size,42px);flex:0 0 auto;padding:3px!important;margin:0;border:1px solid var(--line,#d6dce0)!important;border-radius:12px!important;background:var(--game-avatar-bg,#dce9ec)!important;overflow:hidden;vertical-align:middle;line-height:1!important}
.l2-game-avatar img,.l2-game-avatar svg{display:block!important;width:100%!important;height:100%!important;object-fit:contain;max-width:100%;max-height:100%;pointer-events:none}
.l2-game-avatar[data-avatar-loaded="0"]{opacity:.7}
.l2-game-avatar[data-avatar-pose="happy"] img,.l2-game-avatar[data-avatar-pose="happy"] svg{animation:gaPetHappy .38s ease-in-out 2}
.l2-game-avatar[data-avatar-pose="sad"] img,.l2-game-avatar[data-avatar-pose="sad"] svg{animation:gaPetSad .5s ease-in-out}
.l2-game-avatar[data-avatar-pose="walk"] img,.l2-game-avatar[data-avatar-pose="walk"] svg{animation:gaPetWalk .25s alternate infinite ease-in-out}
@keyframes gaPetHappy{50%{transform:translateY(-5px) scale(1.05)}}@keyframes gaPetSad{25%,75%{transform:translateX(-3px)}50%{transform:translateX(3px)}}@keyframes gaPetWalk{to{transform:translateY(-3px)}}
@media(prefers-reduced-motion:reduce){.l2-game-avatar img,.l2-game-avatar svg{animation:none!important}}

@media(prefers-reduced-motion:reduce){#tlpet,#tlpet *{animation:none!important;transition:none!important}}
#tlpet .tay{transform-box:fill-box;transform-origin:50% 10%;transition:transform .2s}
#tlpet.happy svg{animation:tlhop .35s 3 ease-out}
#tlpet.climb svg{transform:rotate(-90deg)}#tlpet.climb.trai svg{transform:scaleX(-1) rotate(-90deg)}
#tlpet img.tlimg{position:absolute;left:50%;bottom:0;height:100%;width:auto;max-width:none;transform:translateX(-50%);transform-origin:50% 100%;pointer-events:none;image-rendering:auto}
#tlpet.skin.trai img.tlimg{transform:translateX(-50%) scaleX(-1)}
#tlpet.skin.walk img.tlimg,#tlpet.skin.carry img.tlimg{animation:tlbobi .3s infinite alternate ease-in-out}
#tlpet.skin.trai.walk img.tlimg,#tlpet.skin.trai.carry img.tlimg{animation-name:tlbobit}
@keyframes tlbobi{from{transform:translateX(-50%) translateY(0)}to{transform:translateX(-50%) translateY(-3px)}}@keyframes tlbobit{from{transform:translateX(-50%) scaleX(-1) translateY(0)}to{transform:translateX(-50%) scaleX(-1) translateY(-3px)}}
#tlpet.skin.happy img.tlimg,#tlpet.skin.love img.tlimg{animation:tlhopi .35s 3 ease-out}#tlpet.skin.trai.happy img.tlimg,#tlpet.skin.trai.love img.tlimg{animation-name:tlhopit}@keyframes tlhopit{0%,100%{transform:translateX(-50%) scaleX(-1)}50%{transform:translateX(-50%) scaleX(-1) translateY(-14px)}}@keyframes tlhopi{0%,100%{transform:translateX(-50%)}50%{transform:translateX(-50%) translateY(-14px)}}
#tlpet.skin svg{display:none}#tlpet.skin.drag{animation:none}
#tlpet.skin.climb img.tlimg{height:118%}
#tlpet .mieng2{display:none}#tlpet.happy .mieng,#tlpet.alert .mieng{display:none}#tlpet.happy .mieng2,#tlpet.alert .mieng2{display:inline}
@keyframes tlleg{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
@keyframes tlbob{from{transform:translateY(0)}to{transform:translateY(-2px)}}
@keyframes tlbreath{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.95)}}
@keyframes tlzz{0%{opacity:0;transform:translate(0,4px)}40%{opacity:1}100%{opacity:0;transform:translate(6px,-10px)}}
@keyframes tlwig{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
@keyframes tlhop{0%{transform:translateY(0)}50%{transform:translateY(-14px)}100%{transform:translateY(0)}}
#tlpet.trai.drag svg,#tlpet.trai.happy svg{transform:scaleX(-1)}
#tlbub{position:fixed;z-index:17;max-width:min(260px,80vw);background:var(--bg,#fff);color:var(--ink,#222);border:1px solid var(--line,#ddd);border-radius:14px;padding:8px 11px;font-size:14.5px;line-height:1.4;box-shadow:0 6px 18px #0002;cursor:pointer}
#tlbub::after{content:"";position:absolute;bottom:-7px;left:var(--tlbx,30px);width:12px;height:12px;background:inherit;border-right:1px solid var(--line,#ddd);border-bottom:1px solid var(--line,#ddd);transform:rotate(45deg)}
#tlbub[hidden],#tlpet[hidden]{display:none}
#tlpomo{position:fixed;z-index:17;font:600 12px/1 ui-monospace,Menlo,monospace;background:var(--acc,#3b6fd8);color:#fff;border-radius:999px;padding:3px 7px;pointer-events:none}
#tlgoi{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:16;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--bg,#fff);font-size:22px;box-shadow:0 3px 10px #0003;cursor:pointer}
#tlpanel{position:fixed;right:16px;bottom:16px;z-index:30;width:min(400px,calc(100vw - 32px));max-height:min(640px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--bg,#fff);color:var(--ink,#222);border:1px solid var(--line,#ddd);border-radius:18px;box-shadow:0 18px 50px #0004;overflow:hidden}
#tlpanel[hidden]{display:none}
#tlpanel .tlh{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line,#ddd)}
#tlpanel .tlh b{font-size:16px;flex:1}#tlpanel .tlh small{display:block;font-weight:400;opacity:.7;font-size:12.5px}
#tlpanel .tlx{border:0;background:none;font-size:22px;cursor:pointer;color:inherit;width:36px;height:36px}
#tlpanel .tltabs{display:flex;gap:4px;padding:8px 10px 0;overflow-x:auto;scrollbar-width:none}
#tlpanel .tltabs button{flex:none;font:inherit;font-size:13.5px;padding:6px 11px;border-radius:999px;border:1px solid var(--line,#ddd);background:var(--soft,#f6f6f6);color:inherit;cursor:pointer}
#tlpanel .tltabs button.on{background:var(--ink,#222);color:var(--bg,#fff)}
#tlpanel .tlb{padding:10px 12px;overflow:auto;flex:1;font-size:15px}
#tlpanel .tlrow{display:flex;gap:9px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--line,#eee)}
#tlpanel .tlrow input[type=checkbox]{width:20px;height:20px;margin-top:1px;flex:none}
#tlpanel .tlrow.ok .tlt{text-decoration:line-through;opacity:.6}
#tlpanel .tlrow a{color:inherit}#tlpanel .tlm{font-size:12.5px;opacity:.65;white-space:nowrap}
#tlpanel .tlnote{font-size:13px;opacity:.75;margin:6px 0}
#tlpanel .tlbtn{font:inherit;font-size:14px;padding:7px 12px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--soft,#f6f6f6);color:inherit;cursor:pointer;min-height:36px}
#tlpanel .tlbtn.pri{background:var(--acc,#3b6fd8);border-color:transparent;color:#fff}
#tlpanel .tl-skin-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}
#tlpanel .tl-skin-card{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:84px;padding:6px 3px;border:2px solid var(--line,#ddd);border-radius:10px;text-align:center;font-size:12px;cursor:pointer;overflow:hidden}
#tlpanel .tl-skin-card:has(input:checked){border-color:var(--acc,#3b6fd8);background:var(--soft,#f6f6f6)}
#tlpanel .tl-skin-card:has(input:focus-visible){outline:2px solid var(--acc,#3b6fd8);outline-offset:2px}
#tlpanel .tl-skin-card:has(input:disabled){opacity:.55;cursor:wait}
#tlpanel .tl-skin-card input{position:absolute;opacity:0;inset:0;height:100%;width:100%;margin:0;cursor:inherit}
#tlpanel .tl-skin-pic{display:grid;place-items:center;width:100%;height:50px}
#tlpanel .tl-skin-pic img,#tlpanel .tl-skin-pic svg{width:100%;height:50px;object-fit:contain}
#tlpanel .tlbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0}
#tlpanel input:not([type=checkbox]),#tlpanel select{font:inherit;font-size:15px;padding:7px 9px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--soft,#f6f6f6);color:inherit;min-width:0}
#tlpanel .tlmsgs{display:flex;flex-direction:column;gap:6px}
#tlpanel .tlmsg{max-width:88%;padding:7px 10px;border-radius:12px;background:var(--soft,#f3f3f3);white-space:pre-wrap;overflow-wrap:anywhere}
#tlpanel .tlmsg.toi{align-self:flex-end;background:var(--acc,#3b6fd8);color:#fff}
#tlpanel .tlchips{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}
#tlpanel .tlchips button{font:inherit;font-size:13px;padding:5px 9px;border-radius:999px;border:1px solid var(--line,#ddd);background:none;color:inherit;cursor:pointer}
#tlpanel .tlin{display:flex;gap:6px;padding:8px 10px;border-top:1px solid var(--line,#ddd)}#tlpanel .tlin[hidden]{display:none}#tlpanel .tlin input{flex:1}
#tlpanel .tlbig{font:700 42px/1 ui-monospace,Menlo,monospace;text-align:center;margin:12px 0}
#tlpanel .tldays label{display:inline-flex;gap:3px;align-items:center;margin-right:6px;font-size:14px}
@media(min-width:900px){#tlpanel{right:24px;bottom:24px;width:min(760px,calc(100vw - 48px));height:min(760px,calc(100dvh - 48px));max-height:calc(100dvh - 48px)}#tlpanel .tlh{padding:14px 18px}#tlpanel .tltabs{gap:7px;padding:12px 16px 0}#tlpanel .tlb{padding:16px 20px;font-size:15.5px}#tlpanel .tlin{padding:12px 16px}}\n@media(max-width:720px){#tlpanel{left:0;right:0;bottom:0;width:auto;max-height:82dvh;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom)}
 body.l2hd #tlpet,body.l2hd #tlbub,body.l2hd #tlpomo{opacity:0;pointer-events:none;transition:opacity .2s}}
@media print{#tlpet,#tlbub,#tlpanel,#tlgoi,#tlpomo{display:none!important}}
body.tlon #aibtn,body.tlon #aimore{display:none!important}
</style>`;
/* nhân vật gốc: cuốn sổ nhỏ màu xanh có bút chì cài bên hông */
const SVG=`<svg viewBox="0 0 64 64" aria-hidden="true">
<g class="ch2"><rect x="35" y="50" width="5" height="11" rx="2.5" fill="#2b3a55"/><ellipse cx="38.5" cy="61" rx="5" ry="2.4" fill="#2b3a55"/></g>
<g class="than">
 <rect x="13" y="12" width="38" height="41" rx="7" fill="#3b6fd8"/>
 <rect x="47" y="15" width="5" height="35" rx="2" fill="#f4f1e8"/><path d="M48 18h3M48 23h3M48 28h3M48 33h3M48 38h3M48 43h3" stroke="#d8d2c0" stroke-width="1"/>
 <rect x="13" y="12" width="7" height="41" rx="3" fill="#2f5bb5"/>
 <circle cx="16.5" cy="20" r="1.6" fill="#f4f1e8"/><circle cx="16.5" cy="30" r="1.6" fill="#f4f1e8"/><circle cx="16.5" cy="40" r="1.6" fill="#f4f1e8"/>
 <rect x="25" y="17" width="19" height="7" rx="2" fill="#f4f1e8"/><path d="M27.5 20.5h14" stroke="#9fb3d9" stroke-width="1.4" stroke-linecap="round"/>
 <g class="mat"><ellipse cx="29" cy="33" rx="3.2" ry="3.8" fill="#fff"/><ellipse cx="39" cy="33" rx="3.2" ry="3.8" fill="#fff"/><circle cx="29.8" cy="33.6" r="1.8" fill="#1d2433"/><circle cx="39.8" cy="33.6" r="1.8" fill="#1d2433"/><circle cx="30.4" cy="32.8" r=".6" fill="#fff"/><circle cx="40.4" cy="32.8" r=".6" fill="#fff"/></g>
 <g class="matnham"><path d="M26 34q3 2.2 6 0M36 34q3 2.2 6 0" stroke="#1d2433" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
 <ellipse cx="25.5" cy="39" rx="2.3" ry="1.3" fill="#ff9aa8" opacity=".7"/><ellipse cx="42.5" cy="39" rx="2.3" ry="1.3" fill="#ff9aa8" opacity=".7"/>
 <path class="mieng" d="M31.5 40q2.5 2 5 0" stroke="#1d2433" stroke-width="1.5" fill="none" stroke-linecap="round"/>
 <path class="mieng2" d="M31 39.5q3 4.5 6 0z" fill="#1d2433"/>
 <g class="tay"><rect x="7" y="31" width="7" height="4" rx="2" fill="#2f5bb5"/></g>
 <g transform="rotate(-12 55 30)"><rect x="52.5" y="14" width="4" height="26" rx="1" fill="#ffc83d"/><path d="M52.5 40l2 5 2-5z" fill="#f2d6a2"/><path d="M54 43.6l.5 1.4.5-1.4z" fill="#333"/><rect x="52.5" y="12" width="4" height="3" rx="1" fill="#ff7b8a"/></g>
 <text class="zz" x="46" y="9" font-size="9" font-weight="700" fill="#3b6fd8">z</text>
</g>
<g class="ch1"><rect x="24" y="50" width="5" height="11" rx="2.5" fill="#2b3a55"/><ellipse cx="27.5" cy="61" rx="5" ry="2.4" fill="#2b3a55"/></g>
</svg>`;
let pet,bub,pomoTag,panel,tab='hom';
const S={x:0,y:0,vx:0,vy:0,st:'fall',dir:1,until:0,drag:null,idleAt:Date.now(),climbTo:0,lastT:0,hidden:false,park:false,jumpCD:0,quiet:false};
const size=()=>MOB.matches?Math.round(Math.min(64,G.size*.82)):G.size;
const ground=()=>Math.max(0,innerHeight-size()-(MOB.matches?8:6));
const skin=()=>G.skin!=='so'&&window.TL_SKINS&&window.TL_SKINS[G.skin]?window.TL_SKINS[G.skin]:null;
function resolveFrame(k,name){if(!k||!k.f)return null;const seen=new Set();let f=k.f[name];while(typeof f==='string'&&!seen.has(f)){seen.add(f);f=k.f[f]}return Array.isArray(f)&&typeof f[0]==='string'&&f[0].startsWith('data:image/')&&f[1]>0&&f[2]>0?f:null}
let skinP=null,skinFailed=false;
function loadSkins(retry=false){
 if(window.TL_SKINS&&window.TL_SKINS_EXTRA_READY)return Promise.resolve(true);
 if(skinP)return skinP;if(skinFailed&&!retry)return Promise.resolve(false);skinFailed=false;
 const script=src=>new Promise(resolve=>{const e=document.createElement('script');let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(!ok)e.remove();resolve(ok)};const timer=setTimeout(()=>finish(false),20000);e.src=src;e.onload=()=>finish(true);e.onerror=()=>finish(false);document.head.appendChild(e)});
 skinP=(async()=>{if(!window.TL_SKINS&&!(await script('ui/troly-skins.js?v=20261216f'))){skinFailed=true;return false}renderSkin(false);refreshCatalog();renderGameAvatars();
 if(!window.TL_SKINS_EXTRA_READY&&!(await script('ui/troly-skins-extra.js?v=20261217a'))){skinFailed=true;return false}return true})().finally(()=>{skinP=null;renderSkin(false);refreshCatalog();renderGameAvatars()});return skinP;
}
// Game portraits use the saved personal choice, not a temporary admin preview.
const validAvatar=id=>CATALOG.some(([k])=>k===id)?id:'so';
const avatarSkin=()=>validAvatar(effective().skin);
let announcedAvatar=null;
function renderGameAvatars(root=document){
 if(!root||!root.querySelectorAll)return;
 const own=avatarSkin();let needsAssets=false;
 const getId=el=>validAvatar(el==='self'?own:el);
 const name=id=>(window.TL_SKINS&&window.TL_SKINS[id]?.ten)||CATALOG.find(([k])=>k===id)?.[1]||'Sổ';
 const elements=root.matches?.('[data-l2-avatar]')?[root]:root.querySelectorAll('[data-l2-avatar]');
 for(const el of elements){
  const id=getId(el.dataset.l2Avatar),pose=['idle','walk','happy','sad','sit','tired'].includes(el.dataset.avatarPose)?el.dataset.avatarPose:'idle',k=window.TL_SKINS?.[id];
  const f=id==='so'?null:(resolveFrame(k,FR[pose][0])||resolveFrame(k,'binh'));
  if(id!=='so'&&!window.TL_SKINS_EXTRA_READY)needsAssets=true;
  el.dataset.avatarSkin=id;el.dataset.avatarLoaded=id==='so'||f?'1':'0';
  el.setAttribute('aria-label','Shimeji: '+name(id));
  if(f){let img=el.querySelector('img');if(!img){el.textContent='';img=document.createElement('img');img.alt='';img.draggable=false;el.appendChild(img)}if(img.getAttribute('src')!==f[0])img.src=f[0]}
  else if(!el.querySelector('svg'))el.innerHTML=SVG;
 }
 for(const el of root.querySelectorAll('[data-l2-avatar-name]'))el.textContent=name(getId(el.dataset.l2AvatarName));
 if(needsAssets&&!skinFailed&&!skinP)loadSkins()
}
function setAvatarPose(el,pose='idle'){if(!el)return;el.dataset.avatarPose=['idle','walk','happy','sad','sit','tired'].includes(pose)?pose:'idle';renderGameAvatars(el)}
function announceAvatar(force=false){const id=avatarSkin();renderGameAvatars();if(force||id!==announcedAvatar){announcedAvatar=id;document.dispatchEvent(new CustomEvent('l2:shimeji-avatar',{detail:{id}}))}}
function renderSkin(request=true){if(!pet)return;if(request&&G.skin!=='so'&&!window.TL_SKINS_EXTRA_READY&&!skinFailed)loadSkins();const k=skin(),f=resolveFrame(k,'binh');pet.classList.toggle('skin',!!f);
 if(f){if(!pet.querySelector('img.tlimg'))pet.innerHTML='<img class="tlimg" alt="" draggable="false">';showFrame(true)}else if(!pet.querySelector('svg'))pet.innerHTML=SVG;
 const hp=panel&&panel.querySelector('.tlava');if(hp)hp.innerHTML=f?`<img src="${f[0]}" alt="" style="width:100%;height:100%;object-fit:contain">`:SVG}
function showFrame(force){const k=skin();if(!k)return;let an=k.anim&&k.anim[S.st];if(!an&&S.st==='carry'&&typeof k.f.mang==='string')an=k.anim&&k.anim.walk;let list=an&&Array.isArray(an.f)&&an.f.length?an.f:(FR[S.st]||FR.idle);if(!an&&S.st==='carry'&&typeof k.f.mang==='string')list=FR.walk;
 const cyc=an||S.st==='walk'||S.st==='carry';const name=list[cyc?frameK%list.length:(S.st==='happy'?S.happyF||0:0)%list.length];const f=resolveFrame(k,name)||resolveFrame(k,'binh');const img=pet.querySelector('img.tlimg');if(f&&img&&(force||img.dataset.k!==name||img.dataset.skin!==G.skin)){img.src=f[0];img.dataset.k=name;img.dataset.skin=G.skin;img.style.height=k.H?(f[2]/k.H*100).toFixed(1)+'%':''}}
function setSt(st,ms){if(S.st!==st){frameK=0;frameT=performance.now()}S.st=st;S.until=performance.now()+(ms||0);if(st==='happy')S.happyF=Math.random()<.5?0:1;if(['fall','jump','climb','drag'].includes(st))tlSupport=null;pet.className=st+(S.dir<0?' trai':'')+(skin()?' skin':'')+(S.park?' parked':'');showFrame()}
function pickNext(){const r=Math.random();if(RM.matches){setSt('sit',1e9);return}
 if(r<.24&&G.nhay&&G.dau&&performance.now()>S.jumpCD&&jumpToSurface(false))return;
 const W=innerWidth-size();if(skin()&&(S.x<=2||S.x>=W-2)&&r<.15){setSt('peek',2500);return}
 if(r<.42){S.dir=Math.random()<.5?-1:1;setSt(skin()&&Math.random()<.15?'carry':'walk',3000+Math.random()*5000)}else if(r<.7)setSt('idle',1500+Math.random()*2500);else if(r<.92)setSt(skin()&&Math.random()<.3?'lie':'sit',4000+Math.random()*6000);else setSt(skin()&&Math.random()<.4?'love':'happy',1100)}
/* DOM platforms: real text lines and visible element edges, kept current on scroll and layout changes. */
let tlPlatforms=[],tlPlatformAt=-Infinity,tlSupport=null;
const platformSelector='h1,h2,h3,h4,h5,h6,p,li,blockquote,button,time,svg,canvas,figure,img,math,pre,summary,.katex,.math,.fr,.l2sum,.card,.box,.timer,[class*="timer"],[class*="clock"],[class*="geometry"],[id*="timer"],[id*="clock"],[data-shimeji-platform],#tl-pomo-t';
const textPlatform='h1,h2,h3,h4,h5,h6,p,li,blockquote';
function tlRects(el){
 if(!el.isConnected||el.closest('#tlpet,#tlbub,#tlgoi,#tlpomo,[hidden],[aria-hidden="true"],[data-shimeji-ignore],.view:not(.on)')||el.closest('#tlpanel')&&!el.matches('#tl-pomo-t')||!el.getClientRects().length)return [];
 const cs=getComputedStyle(el);if(cs.visibility!=='visible'||cs.display==='none'||cs.opacity==='0')return [];
 if(!el.matches(textPlatform))return [el.getBoundingClientRect()];
 const range=document.createRange(),walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),rects=[];let node;
 while((node=walker.nextNode())&&rects.length<80){if(!node.textContent.trim()||node.parentElement.closest('script,style,[hidden],[aria-hidden="true"]'))continue;range.selectNodeContents(node);for(const r of range.getClientRects()){if(r.width<2||r.height<4)continue;const same=rects.find(x=>Math.abs(x.top-r.top)<3&&Math.abs(x.bottom-r.bottom)<5&&r.left<=x.right+8&&r.right>=x.left-8);if(same){same.left=Math.min(same.left,r.left);same.right=Math.max(same.right,r.right);same.width=same.right-same.left}else rects.push({left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height})}}
 return rects.length?rects:[el.getBoundingClientRect()];
}
function tlEdges(el){const rects=tlRects(el);if(!rects.length)return [];
 let left=0,right=innerWidth,top=0,bot=innerHeight;
 for(let p=el.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){const cs=getComputedStyle(p);if(!/(auto|scroll|hidden|clip)/.test(cs.overflowX+' '+cs.overflowY))continue;const r=p.getBoundingClientRect();if(/(auto|scroll|hidden|clip)/.test(cs.overflowX)){left=Math.max(left,r.left+p.clientLeft);right=Math.min(right,r.left+p.clientLeft+p.clientWidth)}if(/(auto|scroll|hidden|clip)/.test(cs.overflowY)){top=Math.max(top,r.top+p.clientTop);bot=Math.min(bot,r.top+p.clientTop+p.clientHeight)}}
 return rects.map((r,i)=>({el,i,x:Math.max(left,r.left),right:Math.min(right,r.right),y:r.top,bottom:r.bottom})).filter(p=>p.right-p.x>=16&&p.y>=Math.max(size(),top)&&p.y<=Math.min(ground()+size(),bot)&&p.bottom>top);}
function tlScanPlatforms(t,force=false){
 if(!G.dau){tlPlatforms=[];tlSupport=null;return}if(!force&&t-tlPlatformAt<200)return;tlPlatformAt=t;
 const found=[];let n=0;for(const el of document.querySelectorAll(platformSelector)){
  if(el.closest('.view:not(.on)')||!el.getClientRects().length)continue;
  const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;
  if(++n>750)break;found.push(...tlEdges(el));
 }tlPlatforms=found;
}
const tlOver=(p,cx)=>cx>=p.x+Math.min(5,(p.right-p.x)/4)&&cx<=p.right-Math.min(5,(p.right-p.x)/4);
function tlFindLanding(oldFeet,newFeet,cx){let best=null;for(const p of tlPlatforms){if(p.y<oldFeet-2||p.y>newFeet+3||!tlOver(p,cx))continue;if(!best||p.y<best.y)best=p}return best}
function tlFindNear(feet,cx,tol=7){let best=null;for(const p of tlPlatforms){if(!tlOver(p,cx)||Math.abs(p.y-feet)>tol)continue;if(!best||Math.abs(p.y-feet)<Math.abs(best.y-feet))best=p}return best}
function tlLand(p,ms=1200){S.y=p.y-size();S.vx=S.vy=0;tlSupport=p;setSt('idle',ms);S.jumpCD=Math.max(S.jumpCD,performance.now()+1500)}
function tlFollow(){if(!tlSupport)return false;const old=tlSupport;const p=tlEdges(old.el).find(x=>x.i===old.i);if(!p){tlSupport=null;return false}const cx=S.x+size()/2+(p.x-old.x);if(!tlOver(p,cx)||cx<size()/2||cx>innerWidth-size()/2){tlSupport=null;return false}S.x=cx-size()/2;S.y=p.y-size();tlSupport=p;return true}
function tlInvalidate(){tlPlatformAt=-Infinity}
const TL_GRAVITY=1600;
function jumpToSurface(manual=false){
 if(!pet||S.hidden||S.park||['drag','jump','fall','climb'].includes(S.st)||S.quiet&&!manual)return false;
 const t=performance.now(),cx=S.x+size()/2,feet=S.y+size();
 if(G.dau)tlScanPlatforms(t,true);
 const maxRise=MOB.matches?110:160,maxDx=MOB.matches?175:265;
 let goal=null,best=Infinity;
 if(G.dau)for(const p of tlPlatforms){const rise=feet-p.y;if(rise<16||rise>maxRise||p.y<size()+14)continue;
  const x=Math.min(innerWidth-size()/2,Math.max(size()/2,Math.max(p.x+8,Math.min(p.right-8,cx+S.dir*65))));
  if(!tlOver(p,x)||Math.abs(x-cx)>maxDx)continue;
  const v=-Math.sqrt(2*TL_GRAVITY*(rise+Math.max(23,size()*.38))),time=(-v+Math.sqrt(v*v-2*TL_GRAVITY*rise))/TL_GRAVITY;
  const vx=(x-cx)/time;if(Math.abs(vx)>460)continue;
  const score=rise*.78+Math.abs(x-cx)*.72+(Math.sign(x-cx)===S.dir?0:28);
  if(score<best){best=score;goal={vx,vy:v}}}
 if(!goal&&!manual)return false;
 if(!goal)goal={vx:S.dir*65,vy:-Math.sqrt(2*TL_GRAVITY*Math.min(56,Math.max(18,S.y)))};
 S.vx=goal.vx;S.vy=goal.vy;if(Math.abs(S.vx)>10)S.dir=Math.sign(S.vx);S.jumpCD=t+4000;setSt('jump');return true;
}
function parkPet(on){S.park=!!on;cancelDemo();if(S.park&&!['fall','jump','drag','climb'].includes(S.st)){S.vx=S.vy=0;setSt('sit',700)}else if(!S.park&&S.st==='sit')setSt('idle',700);pet.classList.toggle('parked',S.park)}
function recallPet(){cancelDemo();S.park=false;S.x=Math.max(0,innerWidth-size()-24);S.y=ground();S.vx=S.vy=0;tlSupport=null;S.jumpCD=performance.now()+3500;setSt('sit',5000);pet.style.transform='translate('+S.x+'px,'+S.y+'px)';place()}
let raf=0,pomoAt=-Infinity,pomoFocus=false;
function step(t){raf=requestAnimationFrame(step);if(document.hidden||S.hidden){S.lastT=t;return}const dt=Math.max(0,Math.min(.05,(t-(S.lastT||t))/1000));S.lastT=t;const W=Math.max(0,innerWidth-size()),GR=ground();
 if(G.dau&&(['fall','jump','drag'].includes(S.st)||S.y<GR-1&&!tlSupport))tlScanPlatforms(t);
 if(t-pomoAt>=250){pomoAt=t;pomoFocus=pomo()?.mode==='hoc'}
 const quiet=!!(!demoT&&(S.park||panel&&!panel.hidden||(G.yen&&pomoFocus)));if(S.quiet&&!quiet&&S.st==='sit')S.until=t+700;S.quiet=quiet;
 if(S.quiet&&['walk','carry','slide','climb'].includes(S.st)){S.vx=S.vy=0;setSt(S.st==='climb'?'fall':'sit',700)}
 const k=skin();if(k){const an=k.anim&&(k.anim[S.st]||(S.st==='carry'&&k.anim.walk));if(t-frameT>(an&&an.ms||(S.st==='carry'?260:180))){frameT=t;frameK++;showFrame()}}
 if(S.st==='drag'){}
 else if(S.st==='fall'||S.st==='jump'){const oldFeet=S.y+size(),jumping=S.st==='jump';S.y+=S.vy*dt+TL_GRAVITY*dt*dt/2;S.vy+=TL_GRAVITY*dt;S.x+=S.vx*dt;if(!jumping)S.vx*=Math.pow(.99,dt*60);S.x=Math.max(0,Math.min(W,S.x));if(S.y<0&&S.vy<0){S.y=0;S.vy=0}const landing=S.vy>=0?tlFindLanding(oldFeet,S.y+size(),S.x+size()/2):null;
  if(landing&&G.dau)tlLand(landing,1500);else if(S.y>=GR&&S.vy>=0){S.y=GR;if(!RM.matches&&!S.quiet&&S.vy>700){S.vy=-S.vy*.25}else{const fast=Math.abs(S.vx)>250;S.vy=0;if(fast&&skin()&&!RM.matches&&!S.quiet)setSt('slide',500);else{S.vx=0;setSt(S.quiet?'sit':'idle',700)}}}}
 else if(S.st==='slide'){S.x+=S.vx*dt;S.vx*=.9;if(t>S.until||Math.abs(S.vx)<20){S.vx=0;setSt('idle',600)}}
 else if(S.st==='climb'){S.y-=34*G.speed*dt;if(S.y<=S.climbTo){S.y=S.climbTo;if(t>S.until){S.vx=-S.dir*60;S.vy=-80;setSt('fall')}}}
 else{
  const supported=G.dau&&tlFollow();
  if(!supported&&S.y<GR-1){if(G.dau)tlScanPlatforms(t,true);const near=G.dau&&tlFindNear(S.y+size(),S.x+size()/2);if(near)tlLand(near);else{S.vy=0;setSt('fall')}}
  else if(!supported)S.y=GR;
  if(S.st==='walk'||S.st==='carry'){S.x+=S.dir*(MOB.matches?28:38)*G.speed*(S.st==='carry'?.6:1)*dt;
   if(tlSupport&&!tlOver(tlSupport,S.x+size()/2)){S.vy=0;setSt('fall')}
   else if(S.x<=0||S.x>=W){S.x=Math.max(0,Math.min(W,S.x));if(!tlSupport&&G.leo&&S.st==='walk'&&Math.random()<.4&&!MOB.matches&&!RM.matches){S.climbTo=Math.max(0,GR-(120+Math.random()*innerHeight*.45));setSt('climb',2500)}else{S.dir=-S.dir;pet.classList.toggle('trai',S.dir<0)}}}
  if(!['fall','jump','climb','drag'].includes(S.st)){if(!demoT&&Date.now()-S.idleAt>G.nguSau*1000&&S.st!=='sleep'&&S.st!=='alert')setSt('sleep',1e9);else if(!demoT&&!S.quiet&&t>S.until&&S.st!=='sleep')pickNext();else if(!demoT&&S.quiet&&t>S.until&&S.st!=='sleep'&&S.st!=='sit')setSt('sit',700)}
 }
 S.x=Math.max(0,Math.min(W,S.x));S.y=Math.min(GR,S.y);pet.style.transform=`translate(${S.x}px,${S.y}px)`;place()
}
function place(){if(!bub.hidden){const bw=bub.offsetWidth||200,bh=bub.offsetHeight||40;let bx=Math.max(8,Math.min(innerWidth-bw-8,S.x+size()/2-bw/2));bub.style.left=bx+'px';bub.style.top=Math.max(8,S.y-bh-12)+'px';bub.style.setProperty('--tlbx',Math.max(10,Math.min(bw-22,S.x+size()/2-bx-6))+'px')}
 if(!pomoTag.hidden){pomoTag.style.left=(S.x+size()/2-24)+'px';pomoTag.style.top=(S.y-14)+'px'}}
let bubT=0;
function say(text,mood,ms,animate=true){if(!bub)return;bub.textContent=text;bub.hidden=S.hidden;clearTimeout(bubT);bubT=setTimeout(()=>{bub.hidden=true},ms||5000);
 if(animate&&(S.st==='sleep'||S.st==='sit'||S.st==='idle'||S.st==='walk')){S.idleAt=Date.now();setSt(mood==='alert'?'alert':'happy',mood==='alert'?3000:1100)}
 place();if(panel&&!panel.hidden&&tab==='hoi')addMsg(text,'bot')}
function anPet(an){cancelDemo();S.hidden=an;setCfg({an,hideV2:true});pet.hidden=an;bub.hidden=true;document.getElementById('tlgoi').hidden=!an;pomoTag.hidden=an||!pomo()}
function thuc(){S.idleAt=Date.now();if(S.st==='sleep'){setSt('happy',1000)}}

/* panel */
function openPanel(t){if(t)tab=t;if(tab==='nc'&&isStaff())apG(GShared);panel.hidden=false;draw();setTimeout(()=>{const i=panel.querySelector('#tlq');if(i&&tab==='hoi'&&!MOB.matches)i.focus()},50)}
function closePanel(keepPreview=false){panel.hidden=true;if(tab==='nc'&&!keepPreview)apG(effective());pet.focus&&pet.focus()}
const msgs=[];
function addMsg(t,who){msgs.push({t,who});if(msgs.length>60)msgs.shift();const box=panel&&panel.querySelector('.tlmsgs');if(box){box.insertAdjacentHTML('beforeend',`<div class="tlmsg ${who==='toi'?'toi':''}">${esc(t)}</div>`);box.parentElement.scrollTop=1e9}}
function hoi(raw){if(!raw.trim())return;addMsg(raw,'toi');const r=tra(raw);
 if(r!=null){setTimeout(()=>{addMsg(r,'bot');if(panel.hidden)say(r,'happy',7000)},180);return}
 addMsg('Câu này cần AI hiểu sâu hơn. Mình chuyển sang AI kèm nội dung màn hình nhé – bấm “Hỏi AI” bên dưới.','bot');
 const b=panel.querySelector('.tlhoiai');if(b){b.dataset.q=raw;b.classList.add('pri')}}
function hoiAI(q){closePanel();const aq=document.getElementById('aiq');const more=document.getElementById('aimore');
 if(more){more.click();setTimeout(()=>{const a=document.getElementById('aiq');if(a&&q){a.value=q;a.dispatchEvent(new Event('input',{bubbles:true}))}},120)}else toast('Chưa có mô-đun AI trên trang này.')}
function moBotpress(){closePanel();const b=document.getElementById('aibtn');if(b)b.click()}
function refreshCatalog(){if(!panel||panel.hidden||!['skin','nc'].includes(tab))return;const status=panel.querySelector('#tl-skin-status');if(!status)return;let count=1;
 for(const [id,name] of CATALOG){if(id==='so')continue;const el=panel.querySelector('[data-skin-card="'+id+'"]');if(!el)continue;const k=(window.TL_SKINS||{})[id],f=resolveFrame(k,'binh');if(f){count++;el.querySelector('input').disabled=false;const pic=el.querySelector('.tl-skin-pic');if(!pic.querySelector('img'))pic.innerHTML='<img alt="" loading="lazy" draggable="false">';if(pic.firstChild.getAttribute('src')!==f[0])pic.firstChild.src=f[0];el.querySelector('.tl-skin-name').textContent=k.ten||name}else el.querySelector('input').disabled=true}
 status.textContent=count+' / '+CATALOG.length+' nhân vật sẵn sàng'+(skinFailed?' · tải ảnh chưa hoàn tất':count<CATALOG.length?' · đang tải…':'');
 const retry=panel.querySelector('[data-a="skinretry"]');if(retry)retry.hidden=!skinFailed;
}
function catalogMarkup(){return `<div class="tlbar"><span class="tlnote" id="tl-skin-status" role="status">Đang tải nhân vật…</span><button class="tlbtn" type="button" data-a="skinretry" hidden>↻ Tải lại hình</button></div><div class="tl-skin-grid" role="radiogroup" aria-label="Nhân vật">${CATALOG.map(([k,t])=>`<label data-skin-card="${k}" class="tl-skin-card"><input type="radio" name="tl-skin" value="${k}" ${G.skin===k?'checked':''} ${k==='so'?'':'disabled'}><span class="tl-skin-pic">${k==='so'?SVG:'<span aria-hidden="true">…</span>'}</span><span class="tl-skin-name">${esc(t)}</span></label>`).join('')}</div>`}
function draw(){if(!panel||panel.hidden)return;const s=stats(),k=ngayThi();
 panel.querySelector('.tlsub').textContent=`Hôm nay ${s.today.n} câu · chuỗi ${s.streak} ngày${k!=null&&k>=0?` · còn ${k} ngày thi`:''}`;
 const nc=panel.querySelector('.tltabs [data-t="nc"]');if(nc)nc.hidden=!isStaff();if(tab==='nc'&&!isStaff())tab='hom';
 panel.querySelectorAll('.tltabs button').forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);b.setAttribute('aria-selected',b.dataset.t===tab)});
 const B=panel.querySelector('.tlb');
 if(tab==='hom'){const P=lapKeHoach();const tong=P.items.reduce((a,x)=>a+(x.ok?0:x.m||0),0);
  B.innerHTML=`<p class="tlnote">Kế hoạch tự lập từ kết quả học của bạn. Mở đúng trang là tự tick.${tong?` Ước tính còn ~${tong} phút.`:''}</p>
  ${P.items.map((x,i)=>`<div class="tlrow ${x.ok?'ok':''}"><input type="checkbox" data-i="${i}" ${x.ok?'checked':''} aria-label="Đã xong: ${esc(x.t)}"><div style="flex:1"><a class="tlt" href="${esc(x.h)}">${esc(x.t)}</a></div>${x.m?`<span class="tlm">~${x.m}′</span>`:''}</div>`).join('')}
  <div class="tlbar"><button class="tlbtn" type="button" data-a="lai">↻ Lập lại</button><button class="tlbtn" type="button" data-a="pomo">🍅 Bắt đầu ${cfg().pomo||25} phút</button></div>
  <div class="tlbar"><label class="tlnote" style="margin:0">Ngày thi <input type="date" id="tl-thi" value="${esc(LS.get('tlht-thi-ngay',''))}"></label><label class="tlnote" style="margin:0">Mục tiêu <input type="number" id="tl-goal" min="5" max="300" style="width:72px" value="${Math.max(5,+LS.get('tlht-goal',20)||20)}"> câu</label></div>`}
 else if(tab==='nhac'){const A=nhac().filter(r=>!r.xong).sort((a,b)=>(a.at||0)-(b.at||0));
  B.innerHTML=`<p class="tlnote">Gõ như nói chuyện: “nhắc tôi học hóa lúc 20h”, “nhắc uống nước sau 30 phút”, “nhắc ôn từ vựng 6h30 sáng mỗi ngày”.</p>
  <form class="tlbar" id="tl-fnhac"><input id="tl-nhac" placeholder="nhắc tôi … lúc …" style="flex:1" aria-label="Nội dung nhắc"><button class="tlbtn pri">Đặt</button></form>
  ${A.length?A.map(r=>`<div class="tlrow"><div style="flex:1"><div>${esc(r.text)}</div><div class="tlm">${esc(moTa(r))}</div></div><button class="tlbtn" type="button" data-xoa="${esc(r.id)}" aria-label="Xóa nhắc ${esc(r.text)}">✕</button></div>`).join(''):'<p class="tlnote">Chưa có nhắc nhở nào.</p>'}
  <p class="tlnote">Nhắc chỉ kêu khi trang đang mở (kể cả ở tab nền). ${'Notification' in window?(Notification.permission==='granted'?'Đã bật thông báo hệ thống ✓':'<button class="tlbtn" type="button" data-a="tb">Bật thông báo hệ thống</button>'):''}</p>
  <label class="tlnote"><input type="checkbox" id="tl-am" ${cfg().amthanh!==false?'checked':''}> Có tiếng “bíp” khi nhắc</label>`}
 else if(tab==='lich'){const L=lich();
  B.innerHTML=`<p class="tlnote">Các buổi tự học cố định trong tuần – đến giờ mình sẽ gọi bạn.</p>
  ${L.length?L.map(s=>`<div class="tlrow"><div style="flex:1"><b>${esc(s.mon)}</b> · ${s.phut} phút<div class="tlm">${s.days.length===7?'Mỗi ngày':s.days.map(d=>THU[d]).join(', ')} lúc ${esc(s.hm)}</div></div><button class="tlbtn" type="button" data-xl="${esc(s.id)}" aria-label="Xóa buổi ${esc(s.mon)}">✕</button></div>`).join(''):'<p class="tlnote">Chưa có buổi nào.</p>'}
  <form id="tl-flich"><div class="tldays tlbar">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" value="${d}" ${d>=1&&d<=5?'checked':''}>${THU[d]}</label>`).join('')}</div>
  <div class="tlbar"><input type="time" id="tl-gio" value="19:30" aria-label="Giờ"><input id="tl-mon" placeholder="Môn / việc" style="flex:1" list="tl-mons" aria-label="Môn"><input type="number" id="tl-phut" value="45" min="10" max="240" style="width:70px" aria-label="Số phút"></div>
  <datalist id="tl-mons">${[...new Set((window.NH_ITEMS||[]).map(x=>x.mon).filter(Boolean))].map(m=>`<option value="${esc(m)}">`).join('')}</datalist>
  <div class="tlbar"><button class="tlbtn pri">Thêm buổi học</button><button class="tlbtn" type="button" data-a="goiy">✨ Gợi ý lịch theo môn yếu</button></div></form>`}
 else if(tab==='gio'){const p=pomo();
  B.innerHTML=`<div class="tlbig" id="tl-pomo-t">--:--</div><p class="tlnote" style="text-align:center">${p?(p.mode==='hoc'?'Đang tập trung 🍅':'Đang nghỉ ☕'):'Pomodoro: học tập trung rồi nghỉ ngắn 5 phút.'}</p>
  <div class="tlbar" style="justify-content:center">${p?'<button class="tlbtn" type="button" data-a="dung">Dừng</button>':`<button class="tlbtn pri" type="button" data-a="pomo">Bắt đầu</button>`}<label class="tlnote" style="margin:0">Số phút <input type="number" id="tl-pl" min="5" max="120" value="${cfg().pomo||25}" style="width:70px"></label></div>`;kiemTraPomo()}
 else if(tab==='nc'||tab==='skin'){
  const global=tab==='nc';
  B.innerHTML=`<p class="tlnote">${global?'Mặc định chung cho tất cả thành viên. Admin có thể lưu lên Firestore; lựa chọn riêng của từng người vẫn được giữ.':'Chọn Shimeji và cách nhân vật di chuyển. Lựa chọn được lưu riêng trên thiết bị này.'}</p>
  ${catalogMarkup()}
  <label class="tlnote">Kích thước: <b id="tl-v-size">${G.size}</b> px<br><input type="range" id="tl-size" min="40" max="120" step="2" value="${G.size}" style="width:100%"></label>
  <label class="tlnote">Tốc độ đi: <b id="tl-v-speed">${G.speed}</b>×<br><input type="range" id="tl-speed" min="0.3" max="3" step="0.1" value="${G.speed}" style="width:100%"></label>
  ${global?`<label class="tlnote">Ngủ sau (giây không thao tác): <input type="number" id="tl-ngu" min="20" max="900" value="${G.nguSau}" style="width:80px"></label>
  <label class="tlnote">Tần suất khen khi làm bài: <input type="number" id="tl-khen" min="0" max="100" value="${G.khen}" style="width:70px"> %</label>`:''}
  <div class="tlbar"><label class="tlnote" style="margin:0"><input type="checkbox" id="tl-leo" ${G.leo?'checked':''}> Leo tường</label><label class="tlnote" style="margin:0"><input type="checkbox" id="tl-keo" ${G.keo?'checked':''}> Cho kéo thả</label><label class="tlnote" style="margin:0"><input type="checkbox" id="tl-dau" ${G.dau?'checked':''}> Đậu lên chữ, đồng hồ, hình học</label></div>
  ${!global?`<div class="tlbar"><label class="tlnote" style="margin:0"><input type="checkbox" id="tl-nhay" ${G.nhay?'checked':''}> Tự nhảy lên bề mặt</label><label class="tlnote" style="margin:0"><input type="checkbox" id="tl-yen" ${G.yen?'checked':''}> Đứng yên khi tập trung</label></div><div class="tlbar"><button class="tlbtn" type="button" data-a="petjump">↗ Nhảy lên</button><button class="tlbtn" type="button" data-a="petpark" aria-pressed="${S.park}">${S.park?'▶ Cho di chuyển':'📍 Ghim vị trí'}</button><button class="tlbtn" type="button" data-a="petrecall">⌂ Về góc màn hình</button></div><p class="tlnote">Ghim giữ nhân vật tại chỗ; vẫn bám theo bề mặt khi cuộn. Kéo nhẹ để đặt, kéo nhanh để ném.</p>`:''}
  ${global?`<label class="tlnote">Lời chào riêng đầu ngày (để trống = tự động):<input id="tl-chao" maxlength="160" value="${esc(G.chao)}" style="width:100%"></label>
  <div class="tlbar"><button class="tlbtn" type="button" data-a="ncthu">👀 Xem thử</button>${isAdmin()?'<button class="tlbtn pri" type="button" data-a="ncluu">✅ Áp dụng cho cả trang</button>':'<span class="tlnote">👁 Chỉ được xem và thử; không được lưu mặc định chung.</span>'}<button class="tlbtn" type="button" data-a="ncgoc">↺ Mặc định</button></div>`:`<div class="tlbar"><button class="tlbtn pri" type="button" data-a="personsave">Lưu riêng</button><button class="tlbtn" type="button" data-a="personreset">Dùng mặc định chung</button></div>`}
  <div class="tlbar"><button class="tlbtn" type="button" data-a="ncdemo">🎬 Diễn thử các động tác</button><button class="tlbtn" type="button" data-a="pethide">Ẩn Shimeji</button></div>`;refreshCatalog();loadSkins();
 }
 else{B.innerHTML=`<div class="tlmsgs">${msgs.map(m=>`<div class="tlmsg ${m.who==='toi'?'toi':''}">${esc(m.t)}</div>`).join('')||'<div class="tlmsg">Chào bạn! Mình là Sổ 📓 Hỏi mình: “hôm nay học gì”, “nhắc tôi học toán lúc 20h”, “pomodoro 25”, “còn bao nhiêu ngày thi”, “tiến độ”, “tìm phương trình bậc hai”…</div>'}</div>
  <div class="tlchips">${['Hôm nay học gì?','Tiến độ','Pomodoro 25','Còn bao nhiêu ngày thi?','Ôn câu sai','Tóm tắt trang này'].map(c=>`<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="tlbar"><button class="tlbtn tlhoiai" type="button">🤖 Hỏi AI (Claude/ChatGPT/Gemini)</button><button class="tlbtn" type="button" data-a="bp">💬 Botpress</button></div>`;B.scrollTop=1e9}
 panel.querySelector('.tlin').hidden=tab!=='hoi'}
function docNc(){const q=x=>panel.querySelector(x);const sk=panel.querySelector('[name="tl-skin"]:checked');return{skin:sk?sk.value:G.skin,size:+(q('#tl-size')||{}).value||G.size,speed:+(q('#tl-speed')||{}).value||G.speed,nguSau:+(q('#tl-ngu')||{}).value||G.nguSau,khen:+((q('#tl-khen')||{}).value??G.khen),leo:!!(q('#tl-leo')||{}).checked,keo:!!(q('#tl-keo')||{}).checked,dau:!!(q('#tl-dau')||{}).checked,...(tab==='skin'?{nhay:!!q('#tl-nhay')?.checked,yen:!!q('#tl-yen')?.checked}:{}),chao:((q('#tl-chao')||{}).value??G.chao??'').slice(0,160)}}
function wire(){panel.addEventListener('click',e=>{const t=e.target.closest('button,a,input');if(!t)return;
  if(t.dataset.t){const old=tab;tab=t.dataset.t;if(tab==='nc'&&isStaff())apG(GShared);else if(old==='nc')apG(effective());draw();return}
  if(t.matches('.tlx')){closePanel();return}
  if(t.dataset.c){hoi(t.dataset.c);return}
  if(t.matches('.tlhoiai')){hoiAI(t.dataset.q||'');return}
  if(t.tagName==='A'&&t.classList.contains('tlt')){if(MOB.matches)closePanel();return}
  const a=t.dataset.a;
  if(a==='lai'){lapKeHoach(true);draw()}else if(a==='pomo'){const v=+(panel.querySelector('#tl-pl')||{}).value||cfg().pomo||25;setCfg({pomo:v});batPomo(v)}
  else if(a==='dung'){dungPomo()}else if(a==='tb'){xinThongBao();setTimeout(draw,800)}else if(a==='bp'){moBotpress()}
  else if(a==='goiy'){const y=monYeu();const L=lich();L.push({id:'l'+Date.now(),mon:y?y.mon:'Ôn tổng hợp',hm:'19:30',phut:45,days:[1,3,5]});LS.set('tlht-tl-lich',L);draw();say(`Đã thêm buổi ${y?y.mon:'ôn tập'} 19:30 thứ 2-4-6.`,'happy')}
  if(a==='ncthu'||a==='ncluu'){if(tab!=='nc'||!isStaff())return;const o=docNc();apG(o);if(a==='ncluu')luuG(o).then(()=>draw());else{say('Trông mình thế nào? 😎','happy',3000);draw()}}
  if(a==='ncgoc'&&tab==='nc'&&isStaff()){apG(GDEF);draw()}
  if(a==='personsave'&&tab==='skin'){savePersonal(docNc());toast('Đã lưu Shimeji của bạn','ok');draw()}
  if(a==='personreset'&&tab==='skin'){LS.set(personalKey(),{});apG(effective());draw()}
  if(a==='skinretry'){loadSkins(true);refreshCatalog()}
  if(a==='petjump'&&tab==='skin'){parkPet(false);closePanel();if(!jumpToSurface(true))toast('Đợi Shimeji chạm bề mặt rồi nhảy nhé.')}
  if(a==='petpark'&&tab==='skin'){parkPet(!S.park);closePanel();say(S.park?'Mình ở đây nhé.':'Đi dạo tiếp thôi!','',1700,false)}
  if(a==='petrecall'&&tab==='skin'){closePanel();recallPet();say('Mình về góc rồi!','',1700,false)}
  if(a==='pethide'){closePanel();anPet(true)}
  if(a==='ncdemo'){if(tab==='skin')savePersonal(docNc());else if(tab==='nc')apG(docNc());closePanel(true);runDemo()}
  if(t.name==='tl-skin'&&!t.disabled){const o=docNc();if(tab==='skin')savePersonal(o);else apG(o);refreshCatalog()}
  if(t.dataset.xoa){setNhac(nhac().filter(r=>r.id!==t.dataset.xoa))}
  if(t.dataset.xl){LS.set('tlht-tl-lich',lich().filter(s=>s.id!==t.dataset.xl));draw()}
  if(t.type==='checkbox'&&t.dataset.i!=null){const P=lapKeHoach();P.items[+t.dataset.i].ok=t.checked?1:0;LS.set('tlht-tl-plan',P);if(t.checked)say('Tốt lắm! ✔','happy',2500);tickAuto();draw()}
  if(t.id==='tl-am'){setCfg({amthanh:t.checked})}});
 panel.addEventListener('input',e=>{const t=e.target;if(t.id==='tl-size'){panel.querySelector('#tl-v-size').textContent=t.value;apG(Object.assign({},G,{size:+t.value}))}if(t.id==='tl-speed'){panel.querySelector('#tl-v-speed').textContent=t.value;apG(Object.assign({},G,{speed:+t.value}))}});
 panel.addEventListener('change',e=>{const t=e.target;if(tab==='skin'&&['tl-size','tl-speed','tl-leo','tl-keo','tl-dau','tl-nhay','tl-yen'].includes(t.id))savePersonal(docNc());if(t.id==='tl-thi'){LS.set('tlht-thi-ngay',t.value);lapKeHoach(true);draw()}if(t.id==='tl-goal'){LS.set('tlht-goal',Math.max(5,+t.value||20));lapKeHoach(true);draw()}});
 panel.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.id==='tl-fnhac'){const v=f.querySelector('#tl-nhac').value;const r=parseNhac(/nhắc|nhac/i.test(v)?v:'nhắc '+v);if(!r){toast('Chưa hiểu giờ nhắc – thử “… lúc 20h” hoặc “… sau 30 phút”','bad');return}setNhac([...nhac(),r]);xinThongBao();say(`Đã đặt: ${r.text} – ${moTa(r)}`,'happy')}
  if(f.id==='tl-flich'){const days=[...f.querySelectorAll('.tldays input:checked')].map(x=>+x.value);const mon=f.querySelector('#tl-mon').value.trim()||'Tự học';const hm2=f.querySelector('#tl-gio').value||'19:30';const phut=Math.max(10,+f.querySelector('#tl-phut').value||45);
   if(!days.length){toast('Chọn ít nhất một ngày','bad');return}const L=lich();L.push({id:'l'+Date.now(),mon:mon.slice(0,60),hm:hm2,phut,days});LS.set('tlht-tl-lich',L);draw();xinThongBao()}});
 panel.querySelector('.tlin').addEventListener('submit',e=>{e.preventDefault();const i=panel.querySelector('#tlq');const v=i.value;i.value='';hoi(v)});
 panel.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel()})}

/* Animation preview uses one cancelable timer; speech must never replace the preview pose. */
let demoT=0;
function cancelDemo(){if(demoT){clearTimeout(demoT);demoT=0;if(pet&&!['drag','fall','jump','climb'].includes(S.st))setSt('idle',700)}}
function runDemo(){cancelDemo();const seq=['walk','happy','alert','love','sit','lie','peek','carry','sleep','tired','sad','click','idle'];let i=0;const labels=['Đi dạo~','Vui quá!','Ơ!','Thích lắm ❤','Ngồi nghỉ','Nằm một chút','Ú òa','Khuân đồ nè','Zzz…','Mệt ghê','Huhu','Bấm mình nè','Xong!'];const next=()=>{if(i>=seq.length){demoT=0;if(tab==='nc')apG(effective());setSt('idle',700);return}setSt(seq[i],1e9);say(labels[i++],'',1300,false);demoT=setTimeout(next,1500)};next()}
/* kéo thả */
function dragWire(){let down=null,lpT=0;
 pet.addEventListener('dragstart',e=>e.preventDefault());
 pet.addEventListener('contextmenu',e=>{e.preventDefault();cancelDemo();clearTimeout(lpT);down=null;bub.hidden=true;openPanel('hoi');S.idleAt=Date.now();if(S.st==='sleep')setSt('happy',900)});
 pet.addEventListener('pointerdown',e=>{if(e.button>0||down)return;cancelDemo();if(e.pointerType==='mouse')e.preventDefault();clearTimeout(lpT);down={id:e.pointerId,x:e.clientX,y:e.clientY,ox:e.clientX-S.x,oy:e.clientY-S.y,moved:false,px:e.clientX,py:e.clientY,pt:performance.now()};if(e.pointerType!=='mouse')lpT=setTimeout(()=>{if(down&&!down.moved){down.lp=true;bub.hidden=true;openPanel('hoi')}},550);try{pet.setPointerCapture(e.pointerId)}catch(_){}thuc()});
 pet.addEventListener('pointermove',e=>{if(!down||down.id!==e.pointerId||down.lp)return;if(!down.moved&&G.keo&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){clearTimeout(lpT);down.moved=true;S.vx=S.vy=0;setSt('drag',1e9);pet.style.cursor='grabbing'}
  if(down.moved){const now=performance.now();const span=Math.max(.016,(now-down.pt)/1000);S.vx=.3*S.vx+.7*(e.clientX-down.px)/span;S.vy=.3*S.vy+.7*(e.clientY-down.py)/span;down.px=e.clientX;down.py=e.clientY;down.pt=now;S.x=Math.max(0,Math.min(innerWidth-size(),e.clientX-down.ox));S.y=Math.max(0,Math.min(ground(),e.clientY-down.oy));pet.style.transform=`translate(${S.x}px,${S.y}px)`;place()}});
 const up=(e,cancel=false)=>{if(!down||down.id!==e.pointerId)return;clearTimeout(lpT);const d=down;down=null;pet.style.cursor='';if(d.lp)return;if(d.moved){const stop=cancel||S.park||RM.matches||performance.now()-d.pt>110;S.jumpCD=performance.now()+3500;S.vx=stop?0:Math.max(-600,Math.min(600,S.vx));S.vy=stop?0:Math.max(-550,Math.min(450,S.vy));tlSupport=null;tlScanPlatforms(performance.now(),true);
  const ledge=G.dau&&!cancel&&tlFindNear(S.y+size(),S.x+size()/2,24);if(ledge){tlLand(ledge,2600);say('Đứng được rồi!', '',1200,false)}else{setSt(S.vy<0?'jump':'fall');if(!cancel)say('Wiii~','',1200,false)}}else if(!cancel){bub.hidden=true;if(skin())setSt('click',700);panel.hidden?openPanel():closePanel()}};
 pet.addEventListener('pointerup',e=>up(e));pet.addEventListener('pointercancel',e=>up(e,true));pet.addEventListener('lostpointercapture',e=>up(e,true));
 pet.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cancelDemo();panel.hidden?openPanel():closePanel()}})}
/* khởi động */
function init(){if(document.getElementById('tlpet'))return;document.head.insertAdjacentHTML('beforeend',CSS);
 document.body.insertAdjacentHTML('beforeend',`<div id="tlpet" role="button" tabindex="0" aria-label="Trợ lý học tập Sổ – bấm để mở" title="Bấm: mở trợ lý · Chuột phải (giữ lâu trên điện thoại): hỏi nhanh · Kéo thả được" style="--tls:${size()}px">${SVG}</div><div id="tlbub" hidden role="status" aria-live="polite"></div><div id="tlpomo" hidden></div>
 <button type="button" id="tlgoi" hidden aria-label="Gọi trợ lý Sổ" title="Gọi trợ lý Sổ">📓</button>
 <div id="tlpanel" hidden role="dialog" aria-label="Trợ lý học tập"><div class="tlh"><span class="tlava" style="width:38px;height:38px;flex:none">${SVG}</span><b>Sổ – trợ lý học tập<small class="tlsub"></small></b><button type="button" class="tlx" aria-label="Đóng">×</button></div>
 <div class="tltabs" role="tablist">${[['hom','📋 Hôm nay'],['nhac','⏰ Nhắc nhở'],['lich','🗓️ Lịch tuần'],['gio','🍅 Hẹn giờ'],['hoi','💬 Hỏi'],['skin','🐾 Shimeji'],['nc','⚙️ Nâng cao']].map(([k,v])=>`<button type="button" role="tab" data-t="${k}"${k==='nc'?' hidden':''}>${v}</button>`).join('')}</div>
 <div class="tlb"></div><form class="tlin"><input id="tlq" placeholder="Nhắn cho Sổ… (vd: nhắc tôi học toán lúc 20h)" autocomplete="off" aria-label="Nhắn cho trợ lý"><button class="tlbtn pri">Gửi</button></form></div>`);
 pet=document.getElementById('tlpet');bub=document.getElementById('tlbub');pomoTag=document.getElementById('tlpomo');panel=document.getElementById('tlpanel');
 if(!cfg().nutcu)document.body.classList.add('tlon');
 bub.addEventListener('click',()=>{bub.hidden=true;openPanel()});
 document.getElementById('tlgoi').addEventListener('click',()=>{anPet(false);say('Mình đây! 👋','happy',2500)});
 wire();dragWire();apG(effective());renderSkin();taiG();document.addEventListener('l2:account',()=>{apG(effective());taiG();draw()});
 S.x=innerWidth-size()-24;S.y=-size();S.vy=0;setSt('fall');
 // Respect consciously hidden characters after reload.
 if(cfg().an&&cfg().hideV2)anPet(true);else if(cfg().an)setCfg({an:false});
 ['pointerdown','keydown','scroll','touchstart'].forEach(ev=>addEventListener(ev,()=>{S.idleAt=Date.now();if(S.st==='sleep'&&ev!=='scroll')setSt('happy',900)},{passive:true}));
 addEventListener('resize',()=>{pet.style.setProperty('--tls',size()+'px');S.y=Math.min(S.y,ground());tlInvalidate()});addEventListener('scroll',tlInvalidate,{capture:true,passive:true});addEventListener('hashchange',tlInvalidate);
 raf=requestAnimationFrame(step);
 document.addEventListener('l2:progress',e=>{const d=e.detail||{};tickAuto();if(!d.ok&&skin()&&!['fall','jump','climb','drag'].includes(S.st)&&Math.random()<G.khen/100)setSt('sad',1500);if(Math.random()<G.khen/100)say(d.ok?['Chuẩn luôn! ✨','Đúng rồi 👍','Giỏi quá!'][Math.floor(Math.random()*3)]:['Không sao, ghi nhớ lại nhé 💪','Sai thì ôn lại – mình đã cho vào “Ôn câu sai”.'][Math.floor(Math.random()*2)],d.ok?'happy':'idle',2500)});
 addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(/^bn-/.test(h)){const s=LS.get('tlht-tl-seen',{});s[h]=Date.now();LS.set('tlht-tl-seen',s)}setTimeout(tickAuto,300)});
 kiemTraNhac(true);setInterval(()=>{kiemTraNhac(false);kiemTraPomo()},1000*(window.__TL_TICK||15));setInterval(kiemTraPomo,1000);
 // chào đầu ngày
 const today=dkey(Date.now());if(cfg().chao!==today){setCfg({chao:today});setTimeout(()=>{const P=lapKeHoach();const con=P.items.filter(x=>!x.ok).length;const k=ngayThi();const h=new Date().getHours();
  say(G.chao?G.chao:`${h<11?'Chào buổi sáng':h<18?'Chào bạn':'Chào buổi tối'}! Hôm nay có ${con} việc trong kế hoạch${k!=null&&k>=0&&k<=30?`, còn ${k} ngày thi`:''}. Bấm vào mình để xem nhé 📋`,'happy',9000)},2500)}
 // nhắc học buổi tối nếu chưa học
 setInterval(()=>{const h=new Date().getHours();const c=cfg();if(h>=19&&h<22&&stats().today.n===0&&c.toi!==today){setCfg({toi:today});say('Tối rồi mà hôm nay chưa làm câu nào. Làm 10 câu giữ chuỗi nhé? 🔥','alert',10000);if(skin())setTimeout(()=>setSt('tired',3000),3200)}},60000);
 window.L2TL={loadSkins,apG,G:()=>G,setSt,say,hoi,tra,parseNhac,lapKeHoach,nhac,openPanel,closePanel,anPet,S,kiemTraNhac,batPomo,jumpToSurface,parkPet,recallPet,avatarSkin,renderAvatars:renderGameAvatars,setAvatarPose};announceAvatar(true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,50));else setTimeout(init,50);
})();
