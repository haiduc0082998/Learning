/* Hỏi AI – trợ lý ôn tập KHÔNG cần API key. Chọn Claude / ChatGPT / Gemini / Botpress (lựa chọn lưu ở 'tlht-ai-bot'; mã nhúng Botpress ở 'tlht-ai-botpress' hoặc window.L2_AI_CONFIG).
   – Khi mở trang trong claude.ai (artifact “Sổ ôn tập”): dùng khả năng `sample` của artifact – hỏi Claude trực tiếp bằng tài khoản claude.ai của người dùng,
     không có key nào trong code. Lần hỏi đầu claude.ai sẽ hỏi bạn có cho phép không.
   – Khi mở ở nơi khác (GitHub Pages, tệp so-on-tap.html): nút “Chép & mở Claude” – chép câu hỏi kèm nội dung trang đang xem rồi mở claude.ai để dán.
   Ngữ cảnh gửi đi: chữ của trang đang mở (cắt ≤ 6000 kí tự) + câu hỏi. Lịch sử chat chỉ giữ trong bộ nhớ (tải lại trang là mất), không lưu, không gửi đi đâu khác.
   Câu trả lời luôn hiển thị bằng textContent (không chèn HTML). */
(function(){'use strict';
const MAXCTX=6000,NEWCHAT='https://claude.ai/new';
// Các AI khác: không gọi trực tiếp được nếu không có API key, nên chép câu hỏi rồi mở trang chat của họ (ChatGPT nhận câu hỏi điền sẵn qua ?q=, Gemini thì dán).
const BOTS={claude:{ten:'Claude',url:NEWCHAT,q:true},chatgpt:{ten:'ChatGPT',url:'https://chatgpt.com/',q:true},gemini:{ten:'Gemini',url:'https://gemini.google.com/app',q:false},botpress:{ten:'Botpress',bp:true}};
// Botpress: bot do bạn tạo trên botpress.com (Knowledge Base = tài liệu của Learning). Mã nhúng gồm 2 thẻ <script>: inject.js của Botpress + tệp cấu hình của bot.
// Chỉ nhận 2 địa chỉ đúng mẫu dưới đây (không chạy mã tùy ý). Mã nhúng là công khai theo thiết kế của Botpress, không phải khóa bí mật.
const BP_INJ=/^https:\/\/cdn\.botpress\.cloud\/webchat\/v[0-9.]+\/inject\.js$/,BP_CFG=/^https:\/\/(files\.bpcontent\.cloud|mediafiles\.botpress\.cloud)\/[A-Za-z0-9_\/.-]+\.(js|json)$/,BP_SHARE=/^https:\/\/cdn\.botpress\.cloud\/webchat\/v([0-9.]+)\/shareable\.html\?configUrl=(https:\/\/files\.bpcontent\.cloud\/[A-Za-z0-9_\/.-]+\.json)$/;
const bpOk=c=>c&&BP_INJ.test(c.inject)&&BP_CFG.test(c.config)&&(!c.share||BP_SHARE.test(c.share));
const bpGet=()=>{let c=null;try{c=JSON.parse(localStorage.getItem('tlht-ai-botpress')||'null')}catch(e){}if(!bpOk(c))c=null;c=c||(window.L2_AI_CONFIG&&window.L2_AI_CONFIG.botpress)||null;return bpOk(c)?c:null};
// nhận: link chia sẻ (shareable.html?configUrl=…json) hoặc mã nhúng 2 thẻ <script>
const bpParse=t=>{t=String(t||'').trim();const sm=t.match(/https:\/\/cdn\.botpress\.cloud\/webchat\/v[0-9.]+\/shareable\.html\?configUrl=https:\/\/files\.bpcontent\.cloud\/[A-Za-z0-9_\/.-]+\.json/);
  if(sm){const m=sm[0].match(BP_SHARE);return{inject:`https://cdn.botpress.cloud/webchat/v${m[1]}/inject.js`,config:m[2],share:sm[0]}}
  const u=[...t.matchAll(/https:\/\/[^\s"'<>]+\.js(on)?/g)].map(m=>m[0]);const inject=u.find(x=>BP_INJ.test(x)),config=u.find(x=>BP_CFG.test(x));return inject&&config?{inject,config}:null};
let bpState='';const bpLoad=c=>new Promise((ok,no)=>{if(window.botpress&&bpState==='ok')return ok(window.botpress);
 const add=(src,cb)=>{const e=document.createElement('script');e.src=src;e.async=false;e.onload=cb;e.onerror=()=>{bpState='err';no(new Error('blocked'))};document.head.appendChild(e)};
 const wait=cb=>{let n=0;const w=setInterval(()=>{if(window.botpress){clearInterval(w);cb(window.botpress)}else if(++n>50){clearInterval(w);no(new Error('timeout'))}},100)};
 add(c.inject,()=>{
  if(/\.json$/.test(c.config)){ // Webchat v3.7+: cấu hình là JSON {botId, clientId, configuration} → botpress.init()
   fetch(c.config,{credentials:'omit'}).then(r=>{if(!r.ok)throw new Error('config');return r.json()}).then(j=>{const id=/^[0-9a-f-]{20,40}$/i;
    if(!j||!id.test(j.botId||'')||!id.test(j.clientId||''))throw new Error('config');
    wait(bp=>{let done=false;const fin=()=>{if(done)return;done=true;bpState='ok';ok(bp)};try{bp.on&&bp.on('webchat:ready',fin)}catch(_){}
     try{bp.init({botId:j.botId,clientId:j.clientId,configuration:(j.configuration&&typeof j.configuration==='object')?j.configuration:{}})}catch(e){return no(e)}setTimeout(fin,4000)})}).catch(e=>{bpState='err';no(e)})
  }else add(c.config,()=>wait(bp=>{bpState='ok';ok(bp)}))})});
let bot=(()=>{try{return localStorage.getItem('tlht-ai-bot')||'claude'}catch(e){return'claude'}})();if(!BOTS[bot])bot='claude';
// “Dùng full Botpress”: Botpress là AI mặc định (chuyển một lần; người dùng vẫn đổi được trong “AI khác”)
try{if(!localStorage.getItem('tlht-ai-bpdef')&&window.L2_AI_CONFIG&&window.L2_AI_CONFIG.botpress){bot='botpress';localStorage.setItem('tlht-ai-bot',bot);localStorage.setItem('tlht-ai-bpdef','1')}}catch(e){}
const SYS='Bạn là trợ lý ôn tập cho một học sinh lớp 9 ở Việt Nam (chương trình Kết nối tri thức). Xưng "tôi", gọi người học là "bạn". Trả lời bằng tiếng Việt, ngắn gọn, rõ ràng, chia bước khi giải bài; với bài tập thì gợi ý cách làm trước, chỉ đưa lời giải đầy đủ khi được yêu cầu hoặc khi người học đã thử. Không bịa số liệu; nếu không chắc thì nói rõ. Viết công thức bằng kí hiệu thường (√, ², ≤, phân số a/b), không dùng LaTeX.';
const autoScr=()=>{try{return localStorage.getItem('tlht-ai-scr')!=='0'}catch(e){return true}};
let canImg=false,sample=null,dict=null,hist=[],busy=null,imgs=[];
const $=s=>document.querySelector(s);
document.addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend',`<style>
 #aimore{position:fixed;right:22px;bottom:64px;z-index:15;width:24px;height:24px;font-size:12px!important;opacity:.75;border-radius:50%;border:1px solid var(--line);background:var(--bg,#fff);color:var(--ink);box-shadow:0 2px 8px #0002;cursor:pointer;font-weight:700;line-height:1;padding:0}#aipanel.on~#aimore,body:has(#aipanel.on) #aimore{display:none}
 #aibtn{position:fixed;right:16px;bottom:16px;z-index:15;border:0;border-radius:50%;width:40px;height:40px;padding:0;display:grid;place-items:center;font-size:19px;line-height:1;background:var(--acc,#3b6fd8);color:#fff;box-shadow:0 3px 10px #0003;cursor:pointer}#aibtn[disabled]{opacity:.6}
 .bpFab,#bp-fab,[class*="bpFab"]{display:none!important}
 #aipanel{position:fixed;right:16px;bottom:70px;z-index:16;width:min(420px,calc(100vw - 24px));max-height:min(640px,calc(100vh - 100px));display:none;flex-direction:column;border-radius:16px;border:1px solid var(--line);background:var(--bg,#fff);color:var(--ink);box-shadow:0 10px 32px #0004;overflow:hidden}
 #aipanel.on{display:flex}#aipanel header{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line)}#aipanel header b{flex:1}
 #aipanel .aimsgs{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
 #aipanel .aim{white-space:pre-wrap;line-height:1.55;font-size:15px;padding:8px 11px;border-radius:12px;max-width:92%;overflow-wrap:anywhere}
 #aipanel .aim.u{align-self:flex-end;background:var(--tint,#e8eefc)}#aipanel .aim.a{align-self:flex-start;background:var(--soft,#f5f5f5)}#aipanel .aim.e{background:#d045451a}
 #aipanel .aiin{border-top:1px solid var(--line);padding:8px 10px;display:flex;flex-direction:column;gap:6px}
 #aipanel textarea{width:100%;min-height:58px;max-height:140px;resize:vertical;font:15px/1.45 inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
 #aipanel .airow{display:flex;gap:6px;align-items:center;flex-wrap:wrap}#aipanel .airow label{font-size:13px;display:flex;gap:4px;align-items:center}
 #aipanel .aisug{display:flex;gap:6px;flex-wrap:wrap}#aipanel .aisug button{font:13px inherit;padding:5px 9px;border-radius:999px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer}
 #aipanel [hidden]{display:none!important}#aipanel [data-bot][aria-pressed=true]{background:var(--tint,#e8eefc);border-color:var(--acc,#3b6fd8);font-weight:700}#aipanel .ainote{font-size:12.5px;opacity:.75}#aipanel .aiimgs{font-size:12.5px}
 @media print{#aibtn,#aimore,#aipanel{display:none!important}}
 </style>`);
 document.body.insertAdjacentHTML('beforeend',`<button type="button" id="aibtn" aria-expanded="false" aria-controls="aipanel" title="Trò chuyện" aria-label="Trò chuyện">💬</button><button type="button" id="aimore" title="Chọn AI khác (Claude, ChatGPT, Gemini)" aria-label="Chọn AI khác">⋯</button>
 <section id="aipanel" role="dialog" aria-label="Trò chuyện"><header><b>💬 Trò chuyện về bài đang xem</b><button type="button" class="btn sm ghost" data-ai="new" title="Cuộc trò chuyện mới">Mới</button><button type="button" class="btn sm ghost" data-ai="close" aria-label="Đóng">✕</button></header>
 <div class="aimsgs" aria-live="polite"><div class="aim a" id="aihello"></div></div>
 <div class="aiin"><div class="aisug"><button type="button" data-q="Tóm tắt ngắn gọn những ý chính cần nhớ của trang này.">Tóm tắt ý chính</button><button type="button" data-q="Gợi ý cho tôi cách làm câu/bài trên trang này, đừng cho đáp án ngay.">Gợi ý cách làm</button><button type="button" data-q="Ra cho tôi 3 câu hỏi tương tự để luyện thêm (có đáp án ở cuối).">3 câu tương tự</button></div>
 <textarea id="aiq" placeholder="Hỏi bất cứ điều gì về bài đang xem…"></textarea>
 <div class="airow aibots" role="group" aria-label="Chọn AI"><span class="ainote">Hỏi bằng:</span>${Object.entries(BOTS).map(([k,b])=>`<button type="button" class="btn sm ghost" data-bot="${k}" aria-pressed="false">${b.ten}</button>`).join('')}</div>
 <div class="airow"><label><input type="checkbox" id="aictx" checked><span id="aictxl"> Gửi kèm màn hình + nội dung trang</span></label><span style="flex:1"></span>
 <span id="aiimgwrap" hidden><label class="btn sm ghost" style="cursor:pointer">📷 Ảnh<input type="file" id="aiimg" accept="image/*" multiple hidden></label></span>
 <button type="button" class="btn sm ghost" id="aimic" hidden title="Nói câu hỏi">🎤</button>
 <button type="button" class="btn" id="aisend">Gửi</button></div><div id="aibp" hidden><textarea id="aibpcode" placeholder="Dán link chia sẻ Botpress hoặc mã nhúng (2 dòng &lt;script …&gt;)…" style="min-height:70px;font-size:12.5px"></textarea><div class="airow"><button type="button" class="btn sm" data-ai="bpsave">Lưu mã nhúng</button><button type="button" class="btn sm ghost" data-ai="bpclear">Xóa</button><a class="ainote" href="https://www.botpress.com/docs/webchat/get-started/quick-start" target="_blank" rel="noopener">Lấy mã ở đâu? ↗</a></div></div><div class="aiimgs" id="aiimgs"></div><div class="ainote" id="ainote"></div></div></section>`);
 const P=$('#aipanel'),B=$('#aibtn'),M=P.querySelector('.aimsgs'),Q=$('#aiq'),S=$('#aisend'),N=$('#ainote');
 const direct=()=>sample&&bot==='claude';
 const hello=()=>{const b=BOTS[bot];if(b.bp)return helloBp();$('#aibp').hidden=true;$('#aictx').closest('label').hidden=false;$('#aictxl').textContent=' Gửi kèm màn hình + nội dung trang';S.disabled=false;P.querySelectorAll('[data-bot]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.bot===bot));
  $('#aihello').textContent=direct()?'Chào bạn! Tôi đọc được trang bạn đang mở. Hỏi tôi về lí thuyết, cách giải một câu, hoặc nhờ ra thêm bài luyện. (Lần đầu claude.ai sẽ hỏi bạn có cho phép trang dùng Claude không – bấm Cho phép.)':`Nút Gửi sẽ chép câu hỏi kèm nội dung trang rồi mở ${b.ten}${b.q?' với câu hỏi điền sẵn (câu dài thì dán)':' – ở đó bạn dán vào ô chat (Ctrl+V hoặc giữ ngón tay → Dán) rồi gửi'}.${bot==='claude'?' Mở trang trong claude.ai thì hỏi được ngay tại đây.':''}`;
  S.textContent=direct()?'Gửi':'Chép & mở '+b.ten;N.textContent=direct()?'Hỏi bằng tài khoản claude.ai của bạn – không cần API key.':`Không cần API key: dùng tài khoản ${b.ten} của bạn (cần đăng nhập ${b.ten}).`;
  $('#aiimgwrap').hidden=!(direct()&&canImg);$('#aimic').hidden=!dict};
 function helloBp(){const c=bpGet();P.querySelectorAll('[data-bot]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.bot===bot));$('#aibp').hidden=!!c;$('#aictx').closest('label').hidden=false;$('#aictx').checked=autoScr();$('#aictxl').textContent=' Cho bot đọc màn hình đang xem (gửi kèm khi mở/hỏi)';$('#aiimgwrap').hidden=true;$('#aimic').hidden=true;
  $('#aihello').textContent=c?'Botpress: câu hỏi sẽ được gửi tới bot của bạn (bot trả lời theo tài liệu đã nạp vào Knowledge Base). Bấm Gửi để mở khung chat Botpress.':'Chưa có mã nhúng Botpress. Tạo bot trên botpress.com → Webchat → Deploy Settings → chép Embed code (2 dòng <script>) rồi dán vào ô bên dưới và bấm Lưu.';
  S.textContent=c?'Gửi tới Botpress':'Chép & mở Botpress';S.disabled=!c;N.textContent=c?'Không cần API key: Botpress dùng AI của chính họ (tính vào hạn mức gói Botpress của bạn).':'Mã nhúng là công khai, không phải khóa bí mật – lưu trên máy này.'}
 hello();
 const toggle=on=>{P.classList.toggle('on',on);B.setAttribute('aria-expanded',on);if(on)setTimeout(()=>Q.focus(),50)};
 // Ngữ cảnh cho Botpress: trang đang xem → user data (updateUser), cập nhật mỗi lần đổi trang. Phẳng, ngắn (≤ 1500 kí tự nội dung).
 // “Đọc màn hình”: chữ của những phần ĐANG HIỆN trong khung nhìn (theo thứ tự), kèm bài làm bạn đã gõ ở ô đang hiện.
 const screenText=(max=1400)=>{const v=document.querySelector('.view.on');if(!v)return'';const H=innerHeight,out=[];let n=0;const seen=new Set();
  for(const e of v.querySelectorAll('h1,h2,h3,h4,p,li,td,th,summary,pre,.ck1de,.nhopt,.olopt,.lbl2,blockquote,figcaption,textarea,dt,dd')){
   if(e.closest('#aipanel,details.l2sumpg:not([open]),script,style')||seen.has(e))continue;if(e.closest('details:not([open])')&&!e.closest('summary'))continue;
   const r=e.getBoundingClientRect();if(r.bottom<0||r.top>H||r.width===0||r.height===0)continue;
   let t;if(e.tagName==='TEXTAREA'){t=e.value.trim();if(!t)continue;t='[Bài làm của tôi] '+t}else{const opt=e.matches('.nhopt,.olopt');if(!opt&&e.closest('.nhopt,.olopt'))continue;if(!opt&&e.querySelector('p,li,td,pre,.nhopt,.olopt,textarea'))continue;t=(e.innerText||'').replace(/\s+/g,' ').trim();if(e.matches('.nhopt,.olopt')){const sib=[...e.parentElement.querySelectorAll(':scope>.nhopt,:scope>.olopt')];const L='ABCD'[sib.indexOf(e)]||'';t=L+'. '+t.replace(/^[A-D]\s+/,'');if(e.matches('.wrong'))t+=' ← tôi chọn (sai)';else if(e.matches('.sel,.chosen'))t+=' ← tôi chọn';if(e.matches('.right'))t+=' ✓ (đáp án đúng)'}}
   if(t.length<2)continue;e.querySelectorAll('*').forEach(x=>seen.add(x));out.push(t);n+=t.length+1;if(n>max)break}
  const s=out.join('\n');return s.length>max?s.slice(0,max)+' …':s};
 const ctxData=()=>{const v=document.querySelector('.view.on');const h=((v&&v.querySelector('h1,h2'))||{}).textContent||'';const t=(pageText()||'').split('\n').slice(1).join(' ').replace(/\s+/g,' ');
  return{trang:h.trim().slice(0,120),link:location.href.slice(0,300),muc:v?(v.dataset.cat||v.dataset.tab||v.id):'',manHinh:screenText(1400),noiDung:t.slice(0,1500)}};
 let bpLive=null,bpOpen=false,lastSent='';const bpCtx=()=>{if(!bpLive||typeof bpLive.updateUser!=='function')return;try{const p=bpLive.updateUser({data:ctxData()});p&&p.catch&&p.catch(()=>{})}catch(_){}};
 // Gửi nội dung màn hình vào cuộc trò chuyện để bot (kể cả chưa cấu hình gì trong Studio) đọc được. Chỉ gửi khi màn hình đã đổi so với lần trước.
 const bpSendScreen=async(force)=>{if(!bpLive||typeof bpLive.sendMessage!=='function')return false;const st=screenText(900);if(!st)return false;const key=location.hash+'|'+st.slice(0,200);if(!force&&key===lastSent)return false;
  const v=document.querySelector('.view.on');const h=((v&&v.querySelector('h1,h2'))||{}).textContent||'';
  const msg=`📄 Màn hình tôi đang xem – ${h.trim().slice(0,80)} (${location.hash||'#'}):\n${st}\n\n(Dựa vào nội dung trên để trả lời các câu hỏi tiếp theo của tôi.)`;
  // khung chat vừa mở có thể chưa sẵn sàng (chưa tạo cuộc trò chuyện) → thử lại vài lần
  for(let i=0;i<5;i++){try{await bpLive.sendMessage(msg);lastSent=key;return true}catch(_){await new Promise(r=>setTimeout(r,1200))}}return false};
 window.L2AI={screenText,sendScreen:bpSendScreen};
 let scrT=0;addEventListener('scroll',()=>{clearTimeout(scrT);scrT=setTimeout(bpCtx,600)},{passive:true});
 window.addEventListener('hashchange',()=>setTimeout(bpCtx,300));
 const bpDirect=async()=>{const c=bpGet();if(!c)return false;B.disabled=true;const t=B.textContent;B.textContent='⏳';
  try{const bp=await bpLoad(c);if(bpLive!==bp){try{bp.on&&bp.on('webchat:opened',()=>{bpOpen=true;setTimeout(()=>{bpCtx();if(autoScr())bpSendScreen(false)},900);bpCtx()});bp.on&&bp.on('webchat:closed',()=>{bpOpen=false})}catch(_){}}bpLive=bp;if(bpOpen&&bp.close){bp.close();bpOpen=false;B.disabled=false;B.textContent=t;return true}bpOpen=true;try{bp.open&&bp.open()}catch(_){}setTimeout(bpCtx,800)}
  catch(e){if(c.share)window.open(c.share,'_blank','noopener');else{B.disabled=false;B.textContent=t;return false}}
  B.disabled=false;B.textContent=t;return true};
 B.addEventListener('click',async()=>{if(P.classList.contains('on'))return toggle(false);if(bot==='botpress'&&await bpDirect())return;toggle(true)});
 $('#aimore').addEventListener('click',()=>toggle(true));
 // khả năng của artifact (chỉ có khi chạy trong claude.ai); không có thì giữ chế độ chép & mở
 if(window.claude&&typeof window.claude.use==='function'){
  window.claude.use('sample').then(async s=>{if(!s)return;sample=s;hello();try{const l=await s.limits();if(l&&l.images){canImg=true;hello()}}catch(e){}}).catch(()=>{});
  window.claude.use('dictation').then(d=>{if(d){dict=d;hello()}}).catch(()=>{});
 }
 const pageText=()=>{const v=document.querySelector('.view.on');if(!v)return'';const c=v.cloneNode(true);c.querySelectorAll('script,style,img,svg,button,select,textarea,input').forEach(x=>x.remove());
  const t=(c.innerText||c.textContent||'').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();const h=(v.querySelector('h1,h2,h3')||{}).textContent||v.id;
  return `Trang đang mở: ${h.trim()} (#${v.id})\n${t.length>MAXCTX?t.slice(0,MAXCTX)+'\n…(đã cắt bớt)':t}`};
 const add=(cls,t)=>{const d=document.createElement('div');d.className='aim '+cls;d.textContent=t;M.appendChild(d);M.scrollTop=M.scrollHeight;return d};
 const prompt=(q,ctx)=>`${SYS}\n\n${ctx?'--- NỘI DUNG TRANG ÔN TẬP ---\n'+ctx+'\n--- HẾT ---\n\n':''}Câu hỏi của tôi: ${q}`;
 async function send(q){q=(q||Q.value).trim();if(!q||busy)return;const ctx=$('#aictx').checked?((st=>st?'PHẦN ĐANG HIỆN TRÊN MÀN HÌNH CỦA TÔI:\n'+st+'\n\nTOÀN TRANG:\n':'')(screenText(1500))+pageText()):'';
  if(BOTS[bot].bp){const c=bpGet();if(!c)return;add('u',q);Q.value='';const m=add('a','Đang mở Botpress…');const h0=(document.querySelector('.view.on h1,.view.on h2')||{}).textContent||'';const msg0=h0?`[Đang xem: ${h0.trim().slice(0,80)} ${location.hash}] ${q}`:q;
   try{const bp=await bpLoad(c);bpLive=bp;toggle(false);try{bp.open&&bp.open()}catch(_){}bpCtx();if($('#aictx').checked)await bpSendScreen(false);
    const h=(document.querySelector('.view.on h1,.view.on h2')||{}).textContent||'';const msg=h?`[Đang xem: ${h.trim().slice(0,80)} ${location.hash}] ${q}`:q;
    let sent=false;try{if(typeof bp.sendMessage==='function'){await bp.sendMessage(msg);sent=true}}catch(_){}
    if(!sent){try{await navigator.clipboard.writeText(msg)}catch(_){}m.textContent='Đã mở khung chat Botpress và chép câu hỏi – dán vào khung chat rồi gửi.'}else m.textContent='Đã gửi câu hỏi tới Botpress – xem câu trả lời ở khung chat Botpress.'}
   catch(e){const share=c.share;if(share){let cp=false;try{await navigator.clipboard.writeText(msg0);cp=true}catch(_){}window.open(share,'_blank','noopener');m.textContent='Đã mở Botpress ở tab mới'+(cp?' và chép sẵn câu hỏi – dán vào khung chat rồi gửi.':'. Gõ lại câu hỏi ở đó nhé.')}
    else{m.className='aim a e';m.textContent='Không tải được Botpress ở đây'+(location.hostname.endsWith('claude.ai')||!/^https?:/.test(location.protocol)?' (trang trong claude.ai/tệp offline chặn mã bên ngoài) – hãy mở trang trên GitHub: https://haiduc0082998.github.io/Learning/':' – kiểm tra lại mã nhúng hoặc kết nối mạng.')}}
   return}
  if(!direct()){const b=BOTS[bot],text=prompt(q,ctx);let copied=false;try{await navigator.clipboard.writeText(text);copied=true}catch(e){}
   const pre=b.q&&text.length<1800;const url=pre?b.url+'?q='+encodeURIComponent(text):b.url;window.open(url,'_blank','noopener');
   add('u',q);add('a',copied?(pre?`Đã mở ${b.ten} với câu hỏi điền sẵn (và đã chép sẵn nếu cần dán lại).`:`Đã chép câu hỏi kèm nội dung trang. Ở tab ${b.ten} vừa mở, dán (Ctrl+V hoặc giữ ngón tay → Dán) rồi gửi.`):`Trình duyệt không cho chép tự động. Hãy chép đoạn dưới đây rồi dán vào ${b.ten}:\n\n`+text);Q.value='';return}
  add('u',q);Q.value='';const out=add('a','Đang nghĩ…');busy=new AbortController();S.disabled=true;
  const first=!hist.length;const user=first&&ctx?`${'--- NỘI DUNG TRANG ÔN TẬP ---\n'+ctx+'\n--- HẾT ---\n\n'}Câu hỏi: ${q}`:q;
  const msgs=[{role:'user',content:SYS+'\n\n(Đây là hướng dẫn cho bạn; hãy trả lời "Đã rõ".)'},{role:'assistant',content:'Đã rõ.'},...hist,{role:'user',content:(!first&&ctx?`(Trang đang mở hiện tại:\n${ctx.slice(0,2500)})\n\n`:'')+user}];
  const opts={signal:busy.signal,cache:false,onText:({text})=>{out.textContent=text;M.scrollTop=M.scrollHeight}};
  if(imgs.length)opts.images=imgs;
  try{const r=await sample(msgs,opts);out.textContent=r.text+(r.truncated?'\n…(câu trả lời bị cắt – hỏi “viết tiếp”)':'');hist.push({role:'user',content:user},{role:'assistant',content:r.text});if(hist.length>16)hist=hist.slice(-16)}
  catch(e){out.className='aim a e';const c=e&&e.code;out.textContent=c==='not_granted'?'Trang chưa được phép dùng Claude. Bấm Gửi lại và chọn Cho phép khi claude.ai hỏi.':c==='rate_limited'?'Bạn hỏi hơi nhanh – đợi một lúc rồi hỏi lại nhé.':(e&&e.text?e.text+'\n\n(Lỗi: kết nối bị gián đoạn)':'Không hỏi được lúc này'+(e&&e.message?': '+e.message:'')+'.')}
  finally{busy=null;S.disabled=false;imgs=[];$('#aiimgs').textContent='';const f=$('#aiimg');if(f)f.value=''}}
 S.addEventListener('click',()=>send());
 Q.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}});
 P.addEventListener('click',e=>{const t=e.target;const bb=t.closest('[data-bot]');if(bb){bot=bb.dataset.bot;try{localStorage.setItem('tlht-ai-bot',bot)}catch(_){}hello();return}const s=t.closest('[data-q]');if(s)return send(s.dataset.q);const a=t.closest('[data-ai]');if(!a)return;
  if(a.dataset.ai==='bpsave'){const c=bpParse($('#aibpcode').value);if(!c){N.textContent='Mã không đúng: dán link chia sẻ (cdn.botpress.cloud/…/shareable.html?configUrl=…) hoặc 2 dòng <script> của Botpress.';return}try{localStorage.setItem('tlht-ai-botpress',JSON.stringify(c))}catch(_){}hello();return}
  if(a.dataset.ai==='bpclear'){try{localStorage.removeItem('tlht-ai-botpress')}catch(_){}$('#aibpcode').value='';hello();return}
  if(a.dataset.ai==='close')toggle(false);else{if(busy)busy.abort();hist=[];M.innerHTML='<div class="aim a" id="aihello"></div>';hello()}});
 $('#aictx').addEventListener('change',e=>{if(BOTS[bot].bp){try{localStorage.setItem('tlht-ai-scr',e.target.checked?'1':'0')}catch(_){}}});
 const fi=$('#aiimg');if(fi)fi.addEventListener('change',()=>{imgs=[...fi.files].filter(f=>f.type.startsWith('image/')&&f.size<8e6).slice(0,3);$('#aiimgs').textContent=imgs.length?`Đính kèm ${imgs.length} ảnh (vd. ảnh chụp đề bài).`:''});
 let listening=false,base='';const mic=$('#aimic');
 const hook=()=>{if(hook.done||!dict)return;hook.done=1;dict.onPartial(({text})=>{Q.value=(base+' '+text).trim()});dict.onFinal(({text})=>{base=(base+' '+text).trim();Q.value=base});dict.onState(({state})=>{listening=state==='listening';mic.textContent=listening?'⏹':'🎤'})};
 mic.addEventListener('click',()=>{if(!dict)return;hook();if(listening){dict.stop().catch(()=>{});return}base=Q.value.trim();dict.start().catch(e=>{if(e&&e.code==='not_granted')mic.hidden=true;N.textContent='Không dùng được micro lúc này.'})});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&P.classList.contains('on'))toggle(false)});
});
})();
