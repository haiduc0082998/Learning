/* Chấm bài lập trình kiểu VNOI / TPBOJ (#oj).
   – Bài tập: oj-data.js (window.OJ_BAI, sinh bởi tools/oj_tao.py) + bài admin thêm trên Firestore (ojbai/{id}).
   – Mỗi bài một trang #oj-<id>: đề, dữ liệu vào/ra, ví dụ, gợi ý, ô viết code, Chạy ví dụ / Chạy với dữ liệu tự nhập / Nộp bài.
   – Máy chấm: chạy từng test, so khớp theo từ (bỏ qua khoảng trắng thừa) → AC / WA / TLE / RE / CE; điểm = % test đúng.
       C++17: gửi code tới máy chủ biên dịch công khai Compiler Explorer (godbolt.org); không tới được thì thử Wandbox (wandbox.org).
       Python 3: Pyodide (Python chạy ngay trong trình duyệt, tải từ cdn.jsdelivr.net lần đầu ~10 giây).
       JavaScript: chạy ngay trong trình duyệt (không cần mạng).
     Code chạy trong Web Worker (không đụng được trang); code của người khác chỉ hiển thị, không bao giờ chạy.
   – Giao bài (admin): đặt tên, chọn bài, hạn nộp → giaobai/{id}. Thành viên thấy “Được giao”, nộp bài tính vào bảng điểm (nộp sau hạn không tính).
     Bài nộp: nopbai/{id} {uid,name,bai,lang,diem,kq,giao,at}; code: nopcode/{id} (chỉ chủ bài và admin đọc).
   – GIỚI HẠN: chấm ở máy người nộp nên test và điểm có thể bị sửa bằng công cụ trình duyệt; admin xem code để đối chiếu khi cần.
   localStorage: tlht-oj-nop (lịch sử nộp), tlht-oj-code (bản nháp code), tlht-oj-lang. */
(function(){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CFG=Object.assign({godbolt:'https://godbolt.org',gbCompiler:'g132',wandbox:'https://wandbox.org',wbCompiler:'gcc-head',pyodide:'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/'},window.L2_OJ||{});
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const LANG={cpp:{ten:'C++17',k:1},py:{ten:'Python 3',k:3},js:{ten:'JavaScript',k:1}};
const MAU={cpp:'#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    \n    return 0;\n}\n',
 py:'import sys\ninput = sys.stdin.readline\n\n',
 js:'// Dữ liệu vào nằm trong biến input (chuỗi). In kết quả bằng print(...).\nconst t = input.trim().split(/\\s+/);\n'};
const VD={AC:['Đúng','ok'],WA:['Sai kết quả','bad'],TLE:['Quá thời gian','bad'],RE:['Lỗi khi chạy','bad'],CE:['Lỗi biên dịch','bad'],IE:['Lỗi máy chấm','warn']};
const KHO=['','Dễ','Trung bình','Khó'];
const BAI=[];const byId=id=>BAI.find(b=>b.id===id);
for(const b of (window.OJ_BAI||[]))if(b&&/^[a-z0-9-]{2,40}$/.test(b.id))BAI.push(Object.assign({html:true},b));
/* ---------- test lớn sinh trong trình duyệt + đáp án chuẩn ---------- */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const GEN={day:(n,s)=>{const r=rng(s),a=[];for(let i=0;i<n;i++)a.push(Math.floor(r()*2000000001)-1000000000);return n+'\n'+a.join(' ')+'\n'},
 xau:(n,s)=>{const r=rng(s),A='abcxyzABC0123456789';let x='';for(let i=0;i<n;i++)x+=A[Math.floor(r()*A.length)];return x+'\n'}};
const REF={'day-so':i=>{const a=i.trim().split(/\s+/).slice(1).map(Number);let s=0,mx=-Infinity,mn=Infinity;for(const x of a){s+=x;if(x>mx)mx=x;if(x<mn)mn=x}return`${s} ${mx} ${mn}\n`},
 'sap-xep':i=>i.trim().split(/\s+/).slice(1).map(Number).sort((a,b)=>a-b).join(' ')+'\n','dao-chuoi':i=>[...i.trim()].reverse().join('')+'\n'};
function tests(P){return P.test.map((t,j)=>{if(t.g){const i=(GEN[t.g]||(()=>''))(t.n,t.s);return{i,o:REF[P.id]?REF[P.id](i):'',m:0,lon:1,j}}return Object.assign({j},t)})}
const tok=s=>String(s||'').split(/\s+/).filter(Boolean);
const same=(a,b)=>{const x=tok(a),y=tok(b);return x.length===y.length&&x.every((v,i)=>v===y[i])};
/* ---------- máy chạy ---------- */
function workerFrom(src){return new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})))}
const JSW=`onmessage=e=>{const{code,inp}=e.data;const o=[];const print=(...a)=>o.push(a.map(String).join(' '));const con={log:print,error:()=>{},warn:()=>{}};const t0=performance.now();
try{(new Function('input','print','console',code))(inp,print,con);postMessage({out:o.join('\\n'),ms:performance.now()-t0})}catch(x){postMessage({err:String(x&&x.message||x),ce:x instanceof SyntaxError,out:o.join('\\n'),ms:performance.now()-t0})}}`;
function runWorker(w,msg,lim){return new Promise(res=>{let done=false;const tm=setTimeout(()=>{if(done)return;done=true;w.terminate();res({tle:true,ms:lim})},lim);
 w.onmessage=e=>{if(done)return;done=true;clearTimeout(tm);res(e.data)};w.onerror=e=>{if(done)return;done=true;clearTimeout(tm);res({err:e.message||'Lỗi'})};w.postMessage(msg)})}
const RUN={
 js:{async run(code,inp,lim){const w=workerFrom(JSW);const r=await runWorker(w,{code,inp},lim+500);w.terminate();if(!r.tle&&r.ms>lim)r.tle=true;return r}},
 py:{w:null,ok:null,
  pyw(){const U=CFG.pyodide;return`let py,ready;try{importScripts(${JSON.stringify(U+'pyodide.js')});ready=loadPyodide({indexURL:${JSON.stringify(U)}}).then(p=>{py=p})}catch(x){ready=Promise.reject('không tải được pyodide.js (cần mạng tới cdn.jsdelivr.net)');ready.catch(()=>{})}
onmessage=async e=>{try{await ready}catch(x){postMessage({ie:'Không tải được Python (Pyodide): '+x});return}if(e.data.ping){postMessage({ready:1});return}
const{code,inp}=e.data;py.globals.set('__src',code);py.globals.set('__inp',inp);const t0=performance.now();
try{const r=py.runPython("import sys,io,traceback\\n_o=io.StringIO()\\nsys.stdin=io.StringIO(__inp)\\nsys.stdout=_o\\n_e=''\\n_ce=False\\ntry:\\n    _c=compile(__src,'bai.py','exec')\\nexcept SyntaxError:\\n    _e=traceback.format_exc(limit=0);_ce=True\\nelse:\\n    try:\\n        exec(_c,{'__name__':'__main__'})\\n    except SystemExit:\\n        pass\\n    except BaseException:\\n        _e=traceback.format_exc(limit=2)\\nsys.stdout=sys.__stdout__\\n[_o.getvalue(),_e,_ce]");
const[o,er,ce]=r.toJs();r.destroy();postMessage({out:o,err:er||undefined,ce:!!ce,ms:performance.now()-t0})}catch(x){postMessage({err:String(x),ms:performance.now()-t0})}}`},
  async prep(say){if(this.w&&this.ok)return;say('Đang tải Python trong trình duyệt (lần đầu khoảng 10 giây)…');this.w=workerFrom(this.pyw());
   const r=await runWorker(this.w,{ping:1},90000);if(!r.ready){this.w=null;throw new Error(r.ie||(r.tle?'Tải Python quá lâu – kiểm tra mạng.':'Không tải được Python.'))}this.ok=true},
  async run(code,inp,lim,say){await this.prep(say);const r=await runWorker(this.w,{code,inp},lim+1500);if(r.tle){this.w=null;this.ok=null}else if(r.ms>lim)r.tle=true;return r}},
 cpp:{via:'',
  async gb(code,inp){const c=CFG.gbCompiler;const res=await fetch(`${CFG.godbolt}/api/compiler/${c}/compile`,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify({source:code,compiler:c,lang:'c++',allowStoreCodeDebug:false,options:{userArguments:'-O2 -std=c++17',executeParameters:{args:[],stdin:inp},compilerOptions:{executorRequest:true},filters:{execute:true},tools:[],libraries:[]}})});
   if(!res.ok)throw new Error('godbolt '+res.status);const j=await res.json();const T=a=>(a||[]).map(x=>x.text).join('\n');const b=j.buildResult||{};
   if(b.code&&b.code!==0||j.didExecute===false&&T(b.stderr))return{ce:true,err:T(b.stderr)||T(j.stderr)||'Lỗi biên dịch'};
   return{out:T(j.stdout),err:j.code?T(j.stderr)||('Mã thoát '+j.code):undefined,tle:!!j.timedOut,ms:parseFloat(j.execTime)||0}},
  async wb(code,inp){const res=await fetch(`${CFG.wandbox}/api/compile.json`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({compiler:CFG.wbCompiler,code,stdin:inp,'compiler-option-raw':'-O2\n-std=c++17'})});
   if(!res.ok)throw new Error('wandbox '+res.status);const j=await res.json();
   if(j.program_output==null&&j.program_error==null&&/error/i.test(j.compiler_error||j.compiler_message||''))return{ce:true,err:j.compiler_error||j.compiler_message};
   const sig=String(j.signal||'');return{out:j.program_output||'',err:String(j.status)!=='0'?(j.program_error||sig||'Mã thoát '+j.status):undefined,tle:/kill|cpu|time/i.test(sig),ms:0}},
  async run(code,inp,lim){const order=this.via==='wb'?['wb','gb']:['gb','wb'];let last;
   for(const k of order){try{const t0=performance.now();const r=await this[k](code,inp);this.via=k;if(!r.ms&&!r.ce)r.ms=0;if(r.ms>lim)r.tle=true;r.net=performance.now()-t0;return r}catch(e){last=e}}
   return{ie:'Không kết nối được máy biên dịch C++ (godbolt.org, wandbox.org). Kiểm tra mạng, hoặc chọn Python/JavaScript. ('+(last&&last.message||last)+')'}}}};
/* ---------- chấm ---------- */
async function judge(P,lang,code,list,onStep){const res=[];const lim=(P.tl||1000)*LANG[lang].k;
 for(let n=0;n<list.length;n++){const t=list[n];onStep(`Đang chấm test ${n+1}/${list.length}…`);let r;
  try{r=await RUN[lang].run(code,t.i,lim,onStep)}catch(e){r={ie:e.message}}
  let v=r.ie?'IE':r.ce?'CE':r.tle?'TLE':r.err?'RE':same(r.out,t.o)?'AC':'WA';
  res.push({t,v,ms:Math.round(r.ms||0),out:r.out||'',err:r.ie||r.err||''});
  if(v==='CE'||v==='IE'){for(let m=n+1;m<list.length;m++)res.push({t:list[m],v,ms:0,out:'',err:''});break}}
 return res}
const pct=R=>R.length?Math.round(100*R.filter(r=>r.v==='AC').length/R.length):0;
const tong=R=>{const o=R.find(r=>r.v!=='AC');return o?o.v:'AC'};
/* ---------- tài khoản / Firestore ---------- */
const ACC=()=>window.L2Acc;const role=()=>ACC()?ACC().role():'local';const FB=()=>ACC()&&ACC().fb();
const canManage=()=>['admin','adminnhanh'].includes(role());
const canViewCode=()=>['admin','adminxem','adminnhanh'].includes(role());
const msOf=x=>x&&x.toMillis?x.toMillis():typeof x==='number'?x:x&&x.seconds?x.seconds*1000:0;
let GIAO=[];
async function loadCloud(){const f=FB();if(!f||!ACC().user())return;
 try{const s=await f.F.getDocs(f.F.collection(f.db,'ojbai'));let add=0;s.forEach(d=>{const x=d.data();if(!/^[a-z0-9-]{2,40}$/.test(d.id)||!Array.isArray(x.test))return;
   const P={id:d.id,ten:String(x.ten||d.id).slice(0,120),kho:+x.kho||1,the:(x.the||[]).map(String).slice(0,6),de:String(x.de||''),vao:String(x.vao||''),ra:String(x.ra||''),tl:Math.min(10000,Math.max(200,+x.tl||1000)),goiy:String(x.goiy||''),
    test:x.test.slice(0,60).map(t=>({i:String(t.i||''),o:String(t.o||''),m:t.m?1:0})),html:false,cloud:true};
   const old=BAI.findIndex(b=>b.id===P.id);if(old>=0){if(BAI[old].cloud)BAI[old]=P;else return}else BAI.push(P);add++;page(P,true)});if(add)drawList()}catch(e){}
 try{const s=await f.F.getDocs(f.F.collection(f.db,'giaobai'));GIAO=[];s.forEach(d=>GIAO.push(Object.assign({id:d.id},d.data())));GIAO.sort((a,b)=>(+b.han||0)-(+a.han||0))}catch(e){GIAO=[]}
 drawGiao();document.querySelectorAll('.view[id^="oj-"]').forEach(v=>{const P=byId(v.id.slice(3));if(P)drawFor(v,P)});
 {const v=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(/^#oj-/.test(location.hash)&&v&&!v.classList.contains('on'))dispatchEvent(new HashChangeEvent('hashchange'))}}
async function saveCloud(S){const f=FB();if(!f||!ACC().user())return'';const u=ACC().user();
 try{const r=await f.F.addDoc(f.F.collection(f.db,'nopbai'),{uid:u.uid,name:ACC().name().slice(0,40),bai:S.bai,lang:S.lang,diem:S.diem,kq:S.kq,giao:S.giao||'',at:f.F.serverTimestamp()});
  await f.F.setDoc(f.F.doc(f.db,'nopcode',r.id),{uid:u.uid,bai:S.bai,lang:S.lang,code:S.code.slice(0,65000),at:f.F.serverTimestamp()});return r.id}catch(e){toast('☁️ Chưa lưu được bài nộp lên máy chủ: '+(e.code||e.message),'bad');return''}}
const toast=(m,k)=>window.L2Toast?window.L2Toast(m,k):null;
const activeGiao=P=>GIAO.filter(g=>Array.isArray(g.bai)&&g.bai.includes(P.id)&&(+g.han||0)>Date.now());
/* ---------- giao diện ---------- */
const CSS=`<style>
.ojsub{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 14px}.ojsub button{font:inherit;font-size:14.5px;padding:7px 13px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}.ojsub button.on{background:var(--ink);color:var(--bg,#fff)}
.ojt{width:100%;border-collapse:collapse;font-size:15px}.ojt th,.ojt td{border-bottom:1px solid var(--line);padding:7px 6px;text-align:left;vertical-align:top}.ojt th{font-size:13px;opacity:.7;font-weight:600}.ojwrap{overflow-x:auto}
.ojtag{display:inline-block;font-size:12px;padding:1px 7px;border-radius:6px;background:var(--tint);margin:1px 3px 1px 0}.ojv{font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13.5px;padding:1px 7px;border-radius:6px}
.ojv.ok{background:#2c9c6a22;color:#1f7a52}.ojv.bad{background:#d0454522;color:#b23a3a}.ojv.warn{background:#d0a14522;color:#8a6414}
.ojio{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.ojio pre,.ojpre{margin:0;padding:9px 11px;border-radius:10px;background:var(--soft);border:1px solid var(--line);font-size:14px;overflow:auto;max-height:260px;white-space:pre}
.ojio b{font-size:13px;opacity:.75;display:flex;justify-content:space-between;align-items:center}.ojcp{font:inherit;font-size:12px;border:1px solid var(--line);background:none;color:inherit;border-radius:6px;padding:0 6px;cursor:pointer}
.ojed{width:100%;min-height:300px;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);tab-size:4;box-sizing:border-box;resize:vertical}
.ojbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}.ojbar select,.ojin{font:inherit;font-size:15px;padding:7px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
.ojsum{font-size:17px;margin:10px 0 6px}.ojbig{font-size:26px;font-weight:800}.ojnote{font-size:13.5px;opacity:.75}.ojcard{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0}
.ojform label{display:block;font-size:14px;margin:8px 0 3px;font-weight:600}.ojform input,.ojform textarea,.ojform select{width:100%;box-sizing:border-box}.ojpick{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:2px 10px;font-size:14.5px}
@media(max-width:560px){.ojio{grid-template-columns:1fr}.ojhide{display:none}}</style>`;
function stats(){const H=LS.get('tlht-oj-nop',[]);const best={};for(const s of H)best[s.bai]=Math.max(best[s.bai]??-1,s.diem);return{H,best}}
const vtag=v=>`<span class="ojv ${VD[v]?VD[v][1]:''}" title="${esc(VD[v]?VD[v][0]:v)}">${esc(v)}</span>`;
let home,pane,cur='bai';
function drawList(){if(!home||cur!=='bai')return;const{best}=stats();const tags=[...new Set(BAI.flatMap(b=>b.the||[]))];
 pane.innerHTML=`<div class="ojbar"><input class="ojin" id="ojq" type="search" placeholder="Tìm bài…" aria-label="Tìm bài"><select id="ojtag" aria-label="Lọc theo chủ đề"><option value="">Mọi chủ đề</option>${tags.map(t=>`<option>${esc(t)}</option>`).join('')}</select>
 <span class="ojnote">${BAI.length} bài · đã AC ${BAI.filter(b=>best[b.id]===100).length}</span></div>
 <div class="ojwrap"><table class="ojt"><thead><tr><th>#</th><th>Bài</th><th class="ojhide">Chủ đề</th><th>Độ khó</th><th>Điểm</th></tr></thead><tbody>
 ${BAI.map((b,i)=>`<tr data-t="${esc((b.ten+' '+b.id).toLowerCase())}" data-g="${esc((b.the||[]).join('|'))}"><td>${i+1}</td><td><a href="#oj-${b.id}"><b>${esc(b.ten)}</b></a><div class="ojnote">${esc(b.id)}${b.cloud?' · bài của lớp':''}</div></td><td class="ojhide">${(b.the||[]).map(t=>`<span class="ojtag">${esc(t)}</span>`).join('')}</td><td>${'★'.repeat(b.kho||1)}<span class="ojnote"> ${KHO[b.kho||1]||''}</span></td><td>${best[b.id]==null?'<span class="ojnote">–</span>':best[b.id]===100?vtag('AC'):`<b>${best[b.id]}</b>`}</td></tr>`).join('')}</tbody></table></div>`;
 const q=pane.querySelector('#ojq'),g=pane.querySelector('#ojtag');const f=()=>{const s=q.value.trim().toLowerCase(),t=g.value;pane.querySelectorAll('tbody tr').forEach(r=>r.hidden=(s&&!r.dataset.t.includes(s))||(t&&!r.dataset.g.split('|').includes(t)))};q.oninput=f;g.onchange=f}
function drawNop(){const{H}=stats();pane.innerHTML=H.length?`<p class="ojnote">${H.length} lần nộp gần nhất (lưu trên máy này${['user','admin','adminxem','adminnhanh'].includes(role())?' và trên tài khoản':''}).</p><div class="ojwrap"><table class="ojt"><thead><tr><th>Lúc</th><th>Bài</th><th>Ngôn ngữ</th><th>Kết quả</th><th>Điểm</th></tr></thead><tbody>
 ${H.slice().reverse().map((s,i)=>`<tr><td>${esc(new Date(s.at).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}))}</td><td><a href="#oj-${esc(s.bai)}">${esc((byId(s.bai)||{}).ten||s.bai)}</a></td><td>${esc((LANG[s.lang]||{}).ten||s.lang)}</td><td>${vtag(s.kq)}</td><td><b>${s.diem}</b>
 ${s.code?`<details><summary class="ojnote">Code</summary><pre class="ojpre">${esc(s.code)}</pre></details>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="ojnote">Chưa nộp bài nào. Chọn một bài ở mục Bài tập để bắt đầu.</p>'}
function drawGiao(){if(!home||cur!=='giao')return;const r=role();
 if(r==='local'){pane.innerHTML='<p class="ojnote">Giao bài cần tài khoản: mở trang trên GitHub Pages và <a href="#tai-khoan">đăng nhập</a>.</p>';return}
 if(r==='guest'){pane.innerHTML='<p class="ojnote">🔒 <a href="#tai-khoan">Đăng nhập</a> để xem bài được giao và bảng điểm.</p>';return}
 const{best}=stats();
 pane.innerHTML=(GIAO.length?GIAO.map(g=>{const han=+g.han||0,con=han-Date.now();const bs=(g.bai||[]).map(byId).filter(Boolean);
  return`<div class="ojcard" data-g="${esc(g.id)}"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b style="font-size:17px">${esc(g.ten)}</b><span class="ojnote">${con>0?`⏳ còn ${con>86400000?Math.floor(con/86400000)+' ngày ':''}${Math.floor(con%86400000/3600000)} giờ`:'⛔ đã hết hạn'} · hạn ${esc(new Date(han).toLocaleString('vi-VN'))}</span></div>
  ${g.ghichu?`<p class="ojnote">${esc(g.ghichu)}</p>`:''}<table class="ojt"><tbody>${bs.map(b=>`<tr><td><a href="#oj-${b.id}">${esc(b.ten)}</a></td><td>${best[b.id]==null?'<span class="ojnote">chưa nộp</span>':best[b.id]===100?vtag('AC'):'<b>'+best[b.id]+'</b>'}</td></tr>`).join('')}</tbody></table>
  <div class="ojbar"><button class="btn sm" type="button" data-bxh="${esc(g.id)}">🏆 Bảng điểm</button>${canManage()?`<button class="btn sm" type="button" data-xoa="${esc(g.id)}">Xóa</button>`:''}</div><div class="ojbxh"></div></div>`}).join(''):'<p class="ojnote">Chưa có bài nào được giao.</p>')
  +(canManage()?adminHTML():'');
 pane.querySelectorAll('[data-bxh]').forEach(b=>b.onclick=()=>bxh(GIAO.find(g=>g.id===b.dataset.bxh),b.closest('.ojcard').querySelector('.ojbxh')));
 pane.querySelectorAll('[data-xoa]').forEach(b=>b.onclick=async()=>{if(!confirm('Xóa đợt giao bài này? (bài nộp vẫn giữ)'))return;const f=FB();try{await f.F.deleteDoc(f.F.doc(f.db,'giaobai',b.dataset.xoa));GIAO=GIAO.filter(g=>g.id!==b.dataset.xoa);drawGiao()}catch(e){toast('Không xóa được: '+(e.code||e.message),'bad')}});
 if(canManage())adminWire()}
async function bxh(g,box){const f=FB();if(!f||!g)return;box.innerHTML='<p class="ojnote">Đang tải…</p>';
 try{const s=await f.F.getDocs(f.F.query(f.F.collection(f.db,'nopbai'),f.F.where('giao','==',g.id)));const U={};const han=+g.han||0;
  s.forEach(d=>{const x=d.data();const t=msOf(x.at);const u=U[x.uid]=U[x.uid]||{name:x.name,b:{},n:0,late:0,last:0,subs:[]};u.subs.push(Object.assign({id:d.id,t},x));
   if(han&&t>han){u.late++;return}u.n++;const old=u.b[x.bai]??-1;if(x.diem>old){u.b[x.bai]=x.diem;u.last=Math.max(u.last,t)}});
  const R=Object.entries(U).map(([uid,u])=>Object.assign({uid,tong:Object.values(u.b).reduce((a,b)=>a+b,0)},u)).sort((a,b)=>b.tong-a.tong||a.last-b.last);
  const adm=canViewCode(); // admin chỉ xem cũng xem được bài nộp và code
  box.innerHTML=R.length?`<div class="ojwrap"><table class="ojt"><thead><tr><th>#</th><th>Tên</th>${g.bai.map((id,i)=>`<th title="${esc((byId(id)||{}).ten||id)}">${String.fromCharCode(65+i)}</th>`).join('')}<th>Tổng</th><th class="ojhide">Lần nộp</th></tr></thead><tbody>
  ${R.map((u,i)=>`<tr><td>${i+1}</td><td>${esc(u.name)}${adm?` <button class="ojcp" type="button" data-u="${esc(u.uid)}">bài nộp</button>`:''}</td>${g.bai.map(id=>`<td>${u.b[id]==null?'<span class="ojnote">·</span>':u.b[id]===100?'<b style="color:#1f7a52">100</b>':u.b[id]}</td>`).join('')}<td><b>${u.tong}</b></td><td class="ojhide">${u.n}${u.late?` <span class="ojnote">(+${u.late} muộn)</span>`:''}</td></tr>
  ${adm?`<tr hidden data-subs="${esc(u.uid)}"><td></td><td colspan="${g.bai.length+3}">${u.subs.sort((a,b)=>b.t-a.t).map(x=>`<div>${vtag(x.kq)} <b>${x.diem}</b> · ${esc((byId(x.bai)||{}).ten||x.bai)} · ${esc(LANG[x.lang]?LANG[x.lang].ten:x.lang)} · ${esc(new Date(x.t).toLocaleString('vi-VN'))}${han&&x.t>han?' · muộn':''} <button class="ojcp" type="button" data-code="${esc(x.id)}">xem code</button><pre class="ojpre" hidden></pre></div>`).join('')}</td></tr>`:''}`).join('')}</tbody></table></div>
  <p class="ojnote">${g.bai.map((id,i)=>`${String.fromCharCode(65+i)} = ${esc((byId(id)||{}).ten||id)}`).join(' · ')}. Điểm mỗi bài = lần nộp cao nhất trước hạn.</p>`:'<p class="ojnote">Chưa có ai nộp.</p>';
  box.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const tr=box.querySelector(`tr[data-subs="${CSS_ESC(b.dataset.u)}"]`);if(tr)tr.hidden=!tr.hidden});
  box.querySelectorAll('[data-code]').forEach(b=>b.onclick=async()=>{const pre=b.nextElementSibling;if(!pre.hidden){pre.hidden=true;return}try{const d=await f.F.getDoc(f.F.doc(f.db,'nopcode',b.dataset.code));pre.textContent=d.exists()?d.data().code:'(không có code)'}catch(e){pre.textContent='Không đọc được: '+(e.code||e.message)}pre.hidden=false})}
 catch(e){box.innerHTML=`<p class="ojnote">Không tải được bảng điểm: ${esc(e.code||e.message)}</p>`}}
const CSS_ESC=s=>window.CSS&&CSS.escape?CSS.escape(s):String(s).replace(/["\\]/g,'\\$&');
function adminHTML(){const d=new Date(Date.now()+7*86400000);d.setHours(21,0,0,0);const loc=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
 return`<h2>🛠️ Giao bài mới</h2><form class="ojcard ojform" id="ojgiao"><label>Tên đợt</label><input class="ojin" name="ten" maxlength="100" required placeholder="VD: Tuần 15 – Số học">
 <label>Chọn bài</label><div class="ojpick">${BAI.map(b=>`<label style="font-weight:400;margin:2px 0"><input type="checkbox" name="bai" value="${esc(b.id)}" style="width:auto"> ${esc(b.ten)}</label>`).join('')}</div>
 <label>Hạn nộp</label><input class="ojin" type="datetime-local" name="han" value="${loc}" required><label>Ghi chú (tùy chọn)</label><input class="ojin" name="ghichu" maxlength="300">
 <div class="ojbar"><button class="btn" type="submit">Giao bài</button></div></form>
 <h2>➕ Thêm bài tập cho lớp</h2><form class="ojcard ojform" id="ojthem"><label>Mã bài (chữ thường, số, gạch nối)</label><input class="ojin" name="id" pattern="[a-z0-9-]{2,40}" required placeholder="vd: tong-chan">
 <label>Tên bài</label><input class="ojin" name="ten" maxlength="120" required><label>Đề bài</label><textarea class="ojin" name="de" rows="4" maxlength="5000" required></textarea>
 <label>Dữ liệu vào</label><input class="ojin" name="vao" maxlength="500"><label>Kết quả</label><input class="ojin" name="ra" maxlength="500">
 <label>Độ khó</label><select class="ojin" name="kho"><option value="1">Dễ</option><option value="2">Trung bình</option><option value="3">Khó</option></select><label>Giới hạn thời gian (ms)</label><input class="ojin" type="number" name="tl" value="1000" min="200" max="10000">
 <label>Test</label><textarea class="ojin ojed" name="test" rows="8" style="min-height:160px" required placeholder="mau&#10;3 5&#10;---&#10;8&#10;===&#10;10 20&#10;---&#10;30"></textarea>
 <p class="ojnote">Mỗi test: dữ liệu vào, dòng <code>---</code>, kết quả. Các test cách nhau bằng dòng <code>===</code>. Test bắt đầu bằng dòng <code>mau</code> là ví dụ (hiện trong đề). Tối đa 60 test.</p>
 <div class="ojbar"><button class="btn" type="submit">Lưu bài</button></div></form>`}
function parseTests(s){return String(s).replace(/\r/g,'').split(/^===\s*$/m).map(b=>{let m=0;b=b.replace(/^\n+/,'');if(/^mau\s*\n/.test(b)){m=1;b=b.replace(/^mau\s*\n/,'')}const p=b.split(/^---\s*$/m);if(p.length!==2)return null;return{i:p[0].replace(/^\n/,''),o:p[1].replace(/^\n/,''),m}}).filter(Boolean).slice(0,60)}
function adminWire(){const f=FB();const G=pane.querySelector('#ojgiao'),T=pane.querySelector('#ojthem');
 G.onsubmit=async e=>{e.preventDefault();const bai=[...G.querySelectorAll('[name=bai]:checked')].map(x=>x.value);if(!bai.length){toast('Chọn ít nhất một bài','bad');return}
  const d={ten:G.ten.value.trim().slice(0,100),bai:bai.slice(0,30),han:new Date(G.han.value).getTime(),ghichu:G.ghichu.value.trim().slice(0,300),by:ACC().user().uid,at:f.F.serverTimestamp()};
  try{const r=await f.F.addDoc(f.F.collection(f.db,'giaobai'),d);GIAO.unshift(Object.assign({id:r.id},d));toast('✅ Đã giao bài','ok');drawGiao()}catch(x){toast('Không giao được: '+(x.code||x.message),'bad')}};
 T.onsubmit=async e=>{e.preventDefault();const id=T.id.value.trim();const test=parseTests(T.test.value);if(!test.length){toast('Chưa đọc được test nào – xem hướng dẫn dưới ô Test','bad');return}
  if(BAI.some(b=>b.id===id&&!b.cloud)){toast('Mã bài trùng với bài có sẵn','bad');return}
  const d={ten:T.ten.value.trim(),de:T.de.value,vao:T.vao.value,ra:T.ra.value,kho:+T.kho.value,tl:+T.tl.value||1000,the:['bài của lớp'],goiy:'',test,by:ACC().user().uid,at:f.F.serverTimestamp()};
  try{await f.F.setDoc(f.F.doc(f.db,'ojbai',id),d);toast(`✅ Đã lưu bài (${test.length} test)`,'ok');await loadCloud();cur='giao';drawGiao()}catch(x){toast('Không lưu được: '+(x.code||x.message),'bad')}}}
/* ---------- trang bài ---------- */
const txt=s=>esc(s).replace(/\n/g,'<br>');
function page(P,late){let v=document.getElementById('oj-'+P.id);if(!v){v=document.createElement('div');v.className='view s detail';v.id='oj-'+P.id;v.dataset.tab='oj';v.dataset.cat='Chấm bài';home.parentNode.appendChild(v)}
 const H=P.html?(s=>s):txt;const T=tests(P).filter(t=>t.m);const lang=LS.get('tlht-oj-lang','cpp');
 v.innerHTML=`<a class="back" href="#oj">← Chấm bài</a><div class="vh"><div class="eyebrow">${(P.the||[]).map(esc).join(' · ')||'Bài tập'} · ${'★'.repeat(P.kho||1)}</div><h1>${esc(P.ten)}</h1>
 <p class="ojnote">Mã bài: <code>${esc(P.id)}</code> · Thời gian: ${(P.tl||1000)/1000} giây (Python ×3) · ${P.test.length} test · So khớp theo từ</p></div>
 <h2>Đề bài</h2><p>${H(P.de)}</p>${P.vao?`<h3>Dữ liệu vào</h3><p>${H(P.vao)}</p>`:''}${P.ra?`<h3>Kết quả</h3><p>${H(P.ra)}</p>`:''}
 ${T.map((t,i)=>`<h3>Ví dụ ${i+1}</h3><div class="ojio"><div><b>Input <button class="ojcp" type="button" data-cp="${i}">Chép</button></b><pre>${esc(t.i)}</pre></div><div><b>Output</b><pre>${esc(t.o)}</pre></div></div>`).join('')}
 ${P.goiy?`<details class="qz"><summary>💡 Gợi ý</summary><div class="dc"><p>${H(P.goiy)}</p></div></details>`:''}
 <h2>Bài làm</h2><div class="ojgiaobox"></div>
 <div class="ojbar"><select class="ojlang" aria-label="Ngôn ngữ">${Object.entries(LANG).map(([k,l])=>`<option value="${k}"${k===lang?' selected':''}>${l.ten}</option>`).join('')}</select><button class="ojcp ojreset" type="button">Mẫu code</button></div>
 <textarea class="ojed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code"></textarea>
 <div class="ojbar"><button class="btn sm ojmau" type="button">▶ Chạy ví dụ</button><button class="btn ojnop" type="button">📤 Nộp bài</button><span class="ojst ojnote" aria-live="polite"></span></div>
 <details class="ojtu"><summary>Chạy với dữ liệu tự nhập</summary><textarea class="ojin ojcin" rows="4" style="width:100%;box-sizing:border-box;font-family:ui-monospace,monospace" placeholder="Nhập dữ liệu vào…"></textarea><div class="ojbar"><button class="btn sm ojtuchay" type="button">Chạy</button></div><pre class="ojpre ojtuout" hidden></pre></details>
 <div class="ojres"></div>`;
 const ed=v.querySelector('.ojed'),sel=v.querySelector('.ojlang'),st=v.querySelector('.ojst');const key=()=>P.id+'|'+sel.value;
 const load=()=>{const D=LS.get('tlht-oj-code',{});ed.value=D[key()]??MAU[sel.value]};load();
 let tmr;ed.addEventListener('input',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{const D=LS.get('tlht-oj-code',{});D[key()]=ed.value;LS.set('tlht-oj-code',D)},400)});
 ed.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();const s=ed.selectionStart;ed.setRangeText('    ',s,ed.selectionEnd,'end');ed.dispatchEvent(new Event('input'))}});
 sel.onchange=()=>{LS.set('tlht-oj-lang',sel.value);load()};v.querySelector('.ojreset').onclick=()=>{if(ed.value!==MAU[sel.value]&&!confirm('Thay code đang viết bằng mẫu?'))return;ed.value=MAU[sel.value];ed.dispatchEvent(new Event('input'))};
 v.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{const t=T[+b.dataset.cp];try{navigator.clipboard.writeText(t.i);b.textContent='Đã chép'}catch(e){}const c=v.querySelector('.ojcin');c.value=t.i;});
 let busy=false;const btns=()=>v.querySelectorAll('.ojmau,.ojnop,.ojtuchay');
 const go=async(mode)=>{if(busy)return;if(role()==='guest'){toast('🔒 Đăng nhập để chạy và nộp bài','bad');location.hash='#tai-khoan';return}
  const code=ed.value;if(!code.trim()){toast('Chưa có code','bad');return}busy=true;btns().forEach(b=>b.disabled=true);const say=m=>st.textContent=m;
  try{if(mode==='tu'){const out=v.querySelector('.ojtuout');const R=await judge(P,sel.value,code,[{i:v.querySelector('.ojcin').value,o:'',j:0}],say);const r=R[0];out.hidden=false;
     out.textContent=r.v==='CE'||r.v==='IE'||r.v==='RE'||r.v==='TLE'?`[${r.v} – ${VD[r.v][0]}]\n${r.err}${r.out?'\n--- output ---\n'+r.out:''}`:(r.out||'(không in gì)')+(r.ms?`\n\n(${r.ms} ms)`:'');say('');return}
   const list=mode==='mau'?tests(P).filter(t=>t.m):tests(P);const R=await judge(P,sel.value,code,list,say);say('');show(v,P,R,mode);
   if(mode==='nop'){const diem=pct(R),kq=tong(R);const gsel=v.querySelector('.ojgiaosel');const S={bai:P.id,lang:sel.value,diem,kq,at:Date.now(),code:code.slice(0,20000),giao:gsel?gsel.value:''};
    if(kq!=='IE'){const H=LS.get('tlht-oj-nop',[]);H.push(S);LS.set('tlht-oj-nop',H.slice(-200));if(window.L2Toast)toast(kq==='AC'?'🎉 Accepted – 100 điểm!':`Nộp xong: ${diem} điểm (${VD[kq][0]})`,kq==='AC'?'ok':'');
     if(kq==='AC'&&window.L2Confetti)window.L2Confetti();await saveCloud(S);drawList()}}}
  finally{busy=false;btns().forEach(b=>b.disabled=false)}};
 v.querySelector('.ojmau').onclick=()=>go('mau');v.querySelector('.ojnop').onclick=()=>go('nop');v.querySelector('.ojtuchay').onclick=()=>go('tu');
 drawFor(v,P)}
function drawFor(v,P){const box=v.querySelector('.ojgiaobox');if(!box)return;const A=activeGiao(P);
 box.innerHTML=A.length?`<p class="ojnote">📌 Bài này đang được giao. Nộp cho: <select class="ojin ojgiaosel">${A.map(g=>`<option value="${esc(g.id)}">${esc(g.ten)} (hạn ${esc(new Date(+g.han).toLocaleString('vi-VN'))})</option>`).join('')}<option value="">Không tính vào đợt nào</option></select></p>`:''}
function show(v,P,R,mode){const box=v.querySelector('.ojres');const kq=tong(R),d=pct(R);const ce=R.find(r=>r.v==='CE'||r.v==='IE');
 box.innerHTML=`<div class="ojcard"><div class="ojsum">${mode==='mau'?'Chạy ví dụ: ':''}${vtag(kq)} <b>${VD[kq][0]}</b>${mode==='nop'?` · <span class="ojbig">${d}</span> điểm`:''} <span class="ojnote">(${R.filter(r=>r.v==='AC').length}/${R.length} test đúng)</span></div>
 ${ce?`<pre class="ojpre">${esc(ce.err).slice(0,4000)}</pre>`:''}
 <div class="ojwrap"><table class="ojt"><thead><tr><th>Test</th><th>Kết quả</th><th>Thời gian</th><th></th></tr></thead><tbody>
 ${R.map((r,i)=>`<tr><td>${i+1}${r.t.m?' <span class="ojnote">(ví dụ)</span>':r.t.lon?' <span class="ojnote">(lớn)</span>':''}</td><td>${vtag(r.v)}</td><td>${r.v==='CE'||r.v==='IE'?'–':r.ms+' ms'}</td><td>${r.t.m&&r.v!=='AC'&&r.v!=='CE'&&r.v!=='IE'?`<details><summary class="ojnote">so sánh</summary><div class="ojio"><div><b>Mong đợi</b><pre>${esc(r.t.o)}</pre></div><div><b>Bạn in ra</b><pre>${esc(r.out.slice(0,3000))||'(trống)'}</pre></div></div>${r.err?`<pre class="ojpre">${esc(r.err.slice(0,2000))}</pre>`:''}</details>`:r.v==='RE'&&r.err?`<details><summary class="ojnote">lỗi</summary><pre class="ojpre">${esc(r.err.slice(0,2000))}</pre></details>`:''}</td></tr>`).join('')}</tbody></table></div>
 ${mode==='nop'&&RUN.cpp.via&&LANG[v.querySelector('.ojlang').value]===LANG.cpp?`<p class="ojnote">Biên dịch bởi ${RUN.cpp.via==='gb'?'Compiler Explorer (godbolt.org)':'Wandbox (wandbox.org)'}${RUN.cpp.via==='wb'?' – thời gian chạy không đo được chính xác':''}.</p>`:''}</div>`;
 box.scrollIntoView({block:'nearest',behavior:'smooth'})}
document.addEventListener('DOMContentLoaded',()=>{home=document.getElementById('oj');if(!home)return;document.head.insertAdjacentHTML('beforeend',CSS);
 home.innerHTML=`<div class="vh"><h1>Chấm bài lập trình</h1><p>Giống VNOI / TPBOJ: đọc đề, viết code <b>C++</b>, <b>Python</b> hoặc JavaScript, bấm Nộp – máy chấm chạy mọi test và trả kết quả AC / WA / TLE / RE / CE kèm điểm. Thầy cô (admin) giao bài theo đợt có hạn nộp và xem bảng điểm.</p></div>
 <div class="ojsub" role="tablist"><button type="button" data-p="bai" class="on">Bài tập</button><button type="button" data-p="giao">Được giao</button><button type="button" data-p="nop">Bài nộp của tôi</button></div><div class="ojpane"></div>
 <details class="qz"><summary>Cách nộp bài cho đúng</summary><div class="dc"><ul><li>Đọc dữ liệu từ bàn phím (cin / input()), in kết quả ra màn hình (cout / print). Không in thêm chữ như “Nhap n:”.</li><li>Kết quả được so theo từ: thừa dấu cách hay xuống dòng cuối không sao, nhưng sai một số là WA.</li><li>C++ được gửi tới máy biên dịch công khai godbolt.org (dự phòng wandbox.org) – cần mạng. Python chạy ngay trong trình duyệt.</li><li>Mỗi test đúng được chia đều điểm; đúng hết = 100 (AC).</li></ul></div></details>`;
 pane=home.querySelector('.ojpane');home.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{cur=b.dataset.p;home.querySelectorAll('[data-p]').forEach(x=>x.classList.toggle('on',x===b));cur==='bai'?drawList():cur==='nop'?drawNop():drawGiao()});
 drawList();for(const P of BAI)page(P);
 const fix=()=>{const v=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(/^#oj-/.test(location.hash)&&v&&!v.classList.contains('on'))dispatchEvent(new HashChangeEvent('hashchange'))};setTimeout(fix,0);
 document.addEventListener('l2:account',()=>{loadCloud();if(cur==='giao')drawGiao()});setTimeout(loadCloud,1500)});
window.L2OJ={BAI,judge,tests,same,parseTests,CFG};
})();
