/* ================= STORAGE ================= */
const STORAGE_KEY = "ilow_english_progress_v2";
function loadProgress(){ try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch(e) { return {}; } }
function saveProgress(p){ try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch(e) {} }

/* ================= HELPERS ================= */
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const shuffle = a => { a = [...a]; for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random()*a.length)];
const words = s => s.toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).filter(Boolean);
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),2600); }
const ALL_WORDS = IPA.flatMap(s => s.words);

/* ================= CAPABILITIES ================= */
const caps = { dict:null, sample:null, tts:null };
function setDot(id, on){ const d=document.getElementById(id); if (d) d.classList.toggle("on", !!on); }
if (window.claude && claude.use) {
  claude.use("dictation").then(d => { caps.dict = d; setDot("dot-mic", d); if (d) wireDictation(d); app.refreshLesson(); }).catch(()=>{});
  if (window.ILOW_AI_ENABLED !== false) claude.use("sample").then(s => { caps.sample = s; setDot("dot-ai", s); app.refreshLesson(); app.renderChat(); }).catch(()=>{});
  claude.use("tts").then(t => { caps.tts = t; setDot("dot-tts", t || window.speechSynthesis); }).catch(()=>{});
}
setDot("dot-tts", !!window.speechSynthesis);
// On your own website (outside Claude) the browser's own speech recognition is used instead.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const BROWSER_SR = CAN_EMBED && !!SR;  // có thể vẫn lỗi trên Cốc Cốc/Brave/Opera – xử lý khi gặp lỗi "network"
setDot("dot-mic", BROWSER_SR);
const micOK = () => !!(caps.dict || BROWSER_SR);
let RATE = 0.85;
try { RATE = parseFloat(localStorage.getItem("ilow_rate")) || 0.85; } catch(e) {}

/* ---- Listening ---- */
function speak(text, rate, quiet){
  const r = rate || RATE;
  if (caps.tts) {
    caps.tts.speak(text, { language:"en", rate: Math.max(0.7, r) }).catch(() => browserSpeak(text, r, quiet));
  } else browserSpeak(text, r, quiet);
}
function toggleRate(){
  RATE = RATE > 0.7 ? 0.6 : 0.85;
  try { localStorage.setItem("ilow_rate", RATE); } catch(e) {}
  const b = document.getElementById("rate-btn"); if (b) b.textContent = RATE > 0.7 ? "🔊 Bình thường" : "🐢 Chậm";
  ILOW_ROOT().setAttribute("data-rate", RATE > 0.7 ? "normal" : "slow");
  toast(RATE > 0.7 ? "Giọng đọc: tốc độ thường" : "Giọng đọc: chậm");
}
// ---- Giọng đọc của trình duyệt (chạy được cả khi không ở trong Claude) ----
let VOICES = [];
function loadVoices(){ try { VOICES = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch(e) { VOICES = []; } return VOICES; }
if (window.speechSynthesis) { loadVoices(); try { speechSynthesis.addEventListener("voiceschanged", loadVoices); } catch(e) { speechSynthesis.onvoiceschanged = loadVoices; } }
function enVoice(){
  const v = VOICES.length ? VOICES : loadVoices();
  return v.find(x => /en[-_]GB/i.test(x.lang) && /Google|Natural|Online/i.test(x.name)) || v.find(x => /en[-_]GB/i.test(x.lang))
      || v.find(x => /^en/i.test(x.lang) && /Google|Natural|Online/i.test(x.name)) || v.find(x => /^en/i.test(x.lang)) || null;
}
function browserSpeak(text, rate, quiet){
  const ss = window.speechSynthesis;
  if (!ss || typeof SpeechSynthesisUtterance === "undefined") { if (!quiet) app.explainVoice("none"); return; }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; u.rate = rate || RATE;
    const v = enVoice(); if (v) u.voice = v;
    let started = false;
    u.onstart = () => { started = true; };
    u.onerror = e => { if (!quiet && e.error !== "interrupted" && e.error !== "canceled") app.explainVoice(e.error); };
    const go = () => { try { ss.resume(); } catch(e) {} ss.speak(u); };
    // Chrome bỏ qua câu nếu gọi speak() ngay sau cancel(): chờ một chút
    if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(go, 120); } else go();
    setTimeout(() => { if (!quiet && !started && !ss.speaking) { if (!enVoice()) app.explainVoice("novoice"); } }, 2500);
  } catch(e) { if (!quiet) app.explainVoice("error"); }
}

/* ---- Nhận diện trình duyệt ---- */
const UA = navigator.userAgent || "";
const ENV = {
  inApp: /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Zalo|ZaloTheme|Line\/|MicroMessenger|TikTok|musical_ly|Messenger|Twitter/i.test(UA),
  ios: /iPad|iPhone|iPod/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
  coccoc: /coc_coc_browser/i.test(UA),
  firefox: /Firefox\//i.test(UA),
  edge: /Edg\//.test(UA),
  chromeIOS: /CriOS/i.test(UA),
  samsung: /SamsungBrowser/i.test(UA),
  opera: /OPR\/|Opera/i.test(UA),
  brave: !!(navigator.brave),
};
ENV.name = ENV.inApp ? "trình duyệt trong ứng dụng (Zalo/Facebook/Messenger…)" : ENV.coccoc ? "Cốc Cốc" : ENV.firefox ? "Firefox" : ENV.edge ? "Edge"
  : ENV.chromeIOS ? "Chrome trên iPhone/iPad" : ENV.samsung ? "Samsung Internet" : ENV.opera ? "Opera" : ENV.brave ? "Brave"
  : ENV.ios ? "Safari (iPhone/iPad)" : /Chrome\//.test(UA) ? "Chrome" : /Safari\//.test(UA) ? "Safari" : "trình duyệt này";
// Chromium không phải của Google thường có API nhưng không có dịch vụ nhận dạng giọng nói
ENV.srLikelyBroken = ENV.coccoc || ENV.brave || ENV.opera || ENV.inApp;
ENV.advice = ENV.ios ? "Trên iPhone/iPad, hãy mở link bằng <b>Safari</b> và bật <b>Siri & Đọc chính tả</b> trong Cài đặt."
  : "Hãy mở link bằng <b>Google Chrome</b> hoặc <b>Microsoft Edge</b> (máy tính hoặc Android).";

/* ---- Speaking + AI ---- */
const rec = { active:false, target:null, text:"", alts:[], partialEl:null, sr:null };
function wireDictation(d){
  d.onPartial(({text}) => { if (rec.active && rec.partialEl) rec.partialEl.textContent = "Đang nghe: " + text; });
  d.onFinal(({text}) => { if (rec.active) { rec.text += " " + text; if (rec.partialEl) rec.partialEl.textContent = "Đang nghe: " + rec.text.trim(); } });
  d.onState(({state, reason}) => {
    if (state === "idle" && rec.active) finishRecording();
  });
}
function startRecording(target){
  // target: {id, word, ipa, contrast, sym}
  const d = caps.dict;
  if (!d && BROWSER_SR) { startBrowserSR(target); return; }
  if (!d) { app.explainMic(); return; }
  if (rec.active) { d.stop().catch(()=>{}); return; }
  rec.active = true; rec.target = target; rec.text = ""; rec.alts = [];
  const p = d.start(); // call immediately from the click
  const btn = document.getElementById("mic-" + target.id);
  const res = document.getElementById("res-" + target.id);
  rec.partialEl = document.getElementById("live-" + target.id);
  if (btn) { btn.classList.add("rec"); btn.innerHTML = "⏹ Dừng"; }
  if (res) { res.className = "result"; }
  if (rec.partialEl) rec.partialEl.textContent = "🎙 Hãy đọc: " + target.word;
  // auto-stop after 4 seconds
  rec.timer = setTimeout(() => { if (rec.active) d.stop().catch(()=>{}); }, target.ms || 4000);
  p.catch(err => {
    rec.active = false; resetMic(target.id);
    const code = err && err.code;
    if (code === "not_granted") toast("Bạn chưa cho phép micro. Có thể bật lại trong cài đặt của trang.");
    else toast("Không bật được micro, hãy thử lại.");
  });
}
function startBrowserSR(target){
  if (rec.active) { try { rec.sr && rec.sr.stop(); } catch(e) {} return; }
  let r;
  try { r = new SR(); } catch(e) { toast("Trình duyệt này không hỗ trợ nhận dạng giọng nói. Hãy dùng Chrome hoặc Edge."); return; }
  r.lang = "en-GB"; r.maxAlternatives = 5; r.interimResults = true; r.continuous = !!target.sentence;
  rec.active = true; rec.target = target; rec.text = ""; rec.alts = []; rec.sr = r;
  rec.partialEl = document.getElementById("live-" + target.id);
  const btn = document.getElementById("mic-" + target.id), res = document.getElementById("res-" + target.id);
  if (btn) { btn.classList.add("rec"); btn.innerHTML = "⏹ Dừng"; }
  if (res) res.className = "result";
  if (rec.partialEl) rec.partialEl.textContent = "🎙 Hãy đọc: " + target.word;
  r.onresult = e => {
    const last = e.results[e.results.length - 1];
    if (rec.partialEl) rec.partialEl.textContent = "Đang nghe: " + last[0].transcript;
    if (last.isFinal) {
      if (target.sentence) { rec.text = Array.from(e.results).filter(x => x.isFinal).map(x => x[0].transcript).join(" "); rec.alts = [{ t: rec.text, c: last[0].confidence }]; }
      else { rec.text = last[0].transcript; rec.alts = Array.from(last).map(a => ({ t: a.transcript, c: a.confidence })); }
      if (target.sentence && rec.partialEl) rec.partialEl.textContent = "Đang nghe: " + rec.text;
    }
  };
  r.onerror = e => {
    rec.lastError = e.error;
    if (e.error === "not-allowed" || e.error === "service-not-allowed") app.explainMic("denied");
    else if (e.error === "network") app.explainMic("network");
    else if (e.error === "audio-capture") app.explainMic("nomic");
    else if (e.error === "no-speech") toast("Không nghe thấy tiếng, hãy đọc to hơn.");
  };
  r.onend = () => { if (rec.active) finishRecording(); };
  rec.timer = setTimeout(() => { try { r.stop(); } catch(e) {} }, target.ms || 5000);
  try { r.start(); } catch(e) { rec.active = false; resetMic(target.id); toast("Không bật được micro."); }
}
function resetMic(id){
  const btn = document.getElementById("mic-" + id);
  if (btn) { btn.classList.remove("rec"); btn.innerHTML = "🎙 Đọc"; }
}
function finishRecording(){
  clearTimeout(rec.timer);
  const t = rec.target, heard = rec.text.trim();
  rec.active = false; resetMic(t.id);
  if (rec.partialEl) rec.partialEl.textContent = heard ? `Máy nghe được: “${heard}”` : "";
  if (t.kind === "chat") { rec.lastError = null; if (heard) app.chatSend(heard); return; }
  if (t.kind === "fillText") { rec.lastError = null; const el = document.getElementById(t.target); if (el && heard) el.value = (el.value ? el.value.trim() + " " : "") + heard.charAt(0).toUpperCase() + heard.slice(1) + "."; return; }
  if (!heard) { if (!rec.lastError || rec.lastError === "no-speech") showResult(t.id, "bad", "Không nghe thấy gì. Bấm 🎙 rồi đọc to, rõ " + (t.sentence ? "cả câu" : "từ <b>" + esc(t.word) + "</b>") + "."); rec.lastError = null; return; }
  rec.lastError = null;
  if (t.sentence) evaluateSentence(t, heard); else evaluate(t, heard);
}
function localCheck(t, heard){
  const hw = words(heard), target = t.word.toLowerCase();
  if (hw.includes(target)) return "ok";
  if (t.contrast && hw.includes(t.contrast.toLowerCase())) return "contrast";
  return "other";
}
// ---- Câu: so khớp từng từ (LCS) ----
function alignWords(target, heard){
  const a = target, b = heard, n = a.length, m = b.length;
  const dp = Array.from({length:n+1}, () => new Array(m+1).fill(0));
  for (let i=n-1;i>=0;i--) for (let j=m-1;j>=0;j--) dp[i][j] = a[i] === b[j] ? dp[i+1][j+1] + 1 : Math.max(dp[i+1][j], dp[i][j+1]);
  const hit = new Array(n).fill(false); let i=0, j=0;
  while (i<n && j<m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (dp[i+1][j] >= dp[i][j+1]) i++; else j++; }
  return hit;
}
// bỏ dấu nháy để "what's" = "whats"; gom vài cách viết hay gặp của máy nhận dạng
const WALIAS = { ok:"okay", allright:"alright", mom:"mum" };
const wnorm = w => { const x = w.toLowerCase().replace(/[^a-z']/g, "").replace(/'/g, ""); return WALIAS[x] || x; };
function sentenceReport(t, heard){
  // Nói nhanh: chấm theo cả câu đầy đủ lẫn dạng nói nhanh, lấy kết quả tốt hơn
  if (t.expand && t.fast && !t._alt) {
    const a = sentenceReport(Object.assign({}, t, { _alt:true }), heard);
    const b = sentenceReport(Object.assign({}, t, { _alt:true, word:t.fast }), heard);
    return b.score > a.score ? b : a;
  }
  return sentenceReport1(t, heard);
}
function sentenceReport1(t, heard){
  let tw = (t.expand ? expandSpeech(t.word) : t.word).split(/\s+/).filter(Boolean);
  if (t.expand) tw = tw.map((w, i) => w === "i" ? "I" : i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w);
  const tn = tw.map(wnorm), hn = words(t.expand ? expandSpeech(heard) : heard).map(wnorm);
  const hit = alignWords(tn, hn);
  const keyIdx = tn.map((w,i) => t.keys.includes(w) ? i : -1).filter(i => i >= 0);
  const keyHit = keyIdx.filter(i => hit[i]).length;
  const all = Math.round(hit.filter(Boolean).length / tn.length * 100);
  const key = keyIdx.length ? Math.round(keyHit / keyIdx.length * 100) : all;
  const score = Math.round(all * 0.4 + key * 0.6);
  const html = tw.map((w,i) => `<span class="sw ${hit[i] ? "hit" : "miss"} ${keyIdx.includes(i) ? "key" : ""}">${esc(w)}</span>`).join(" ");
  const missed = keyIdx.filter(i => !hit[i]).map(i => tw[i].replace(/[^A-Za-z']/g, ""));
  return { score, all, key, html, missed };
}
async function evaluateSentence(t, heard){
  const r = sentenceReport(t, heard);
  const base = `<div class="sent-check">${r.html}</div><span class="score">${r.score}/100</span> · Đúng ${r.all}% số từ` + (t.sym ? `, ${r.key}% từ có âm /${esc(t.sym)}/` : "") +
    (r.missed.length ? `<br>Chưa nghe rõ: <b>${r.missed.map(esc).join(", ")}</b>` : "");
  const cls = r.score >= 70 ? "ok" : "bad";
  if (!caps.sample) { showResult(t.id, cls, base + `<br><small>Xanh = máy nghe đúng, đỏ = chưa nghe ra.${t.sym ? ` Từ gạch chân chứa âm /${esc(t.sym)}/.` : ""}</small>`); recordScore(t, r.score); return; }
  showResult(t.id, "wait", base + "<br>🤖 AI đang nhận xét…");
  const prompt = !t.sym ? `Bạn là giáo viên tiếng Anh giao tiếp (giọng Anh, BBC) cho người Việt.
${t.fast ? `Học viên đang luyện NÓI NHANH tự nhiên câu "${t.word}", người bản xứ nói là "${t.fast}" ${t.ipa || ""}.` : t.vocabWord ? `Học viên đang luyện đọc từ vựng "${t.word}" ${t.ipa || ""}. Nếu sai, chỉ ra âm nào và trọng âm đặt ở đâu.` : t.kind === "dialog" ? `Học viên đang đóng vai trong hội thoại, nói câu: "${t.word}".` : `Học viên đang luyện câu xã giao: "${t.word}" ${t.ipa || ""}.`}
Máy nhận dạng giọng nói nghe học viên đọc thành: "${heard}". Máy so khớp đúng ${r.all}% số từ.
Bạn chỉ có văn bản nhận dạng, không có âm thanh. Nhận xét ngắn về độ rõ, và gợi ý cách nói tự nhiên (nối âm, âm yếu, ngữ điệu lên/xuống) cho câu này.
Chỉ trả về JSON: {"feedback_vi": "1-2 câu nhận xét tiếng Việt, thân thiện", "tip_vi": "1 câu mẹo nói tự nhiên hơn"}`
  : `Bạn là giáo viên phát âm tiếng Anh (giọng Anh chuẩn, BBC) cho người Việt.
Học viên đang luyện âm IPA /${t.sym}/ qua câu: "${t.word}".
Các từ chứa âm /${t.sym}/: ${t.keys.join(", ")}.
Máy nhận dạng giọng nói nghe học viên đọc thành: "${heard}".
Máy so khớp: đúng ${r.all}% số từ, ${r.key}% từ chứa âm /${t.sym}/. Từ chứa âm /${t.sym}/ chưa nghe ra: ${r.missed.join(", ") || "không có"}.
Bạn chỉ có văn bản nhận dạng, không có âm thanh. Với mỗi từ bị nghe sai, đoán học viên đã phát âm sai thế nào dựa trên từ máy nghe được.
Chỉ trả về JSON: {"feedback_vi": "1-2 câu nhận xét tiếng Việt, thân thiện", "tip_vi": "1 câu mẹo cụ thể (đặt miệng/lưỡi, nối âm, trọng âm câu)"}`;
  try {
    let a;
    if (caps.sample.json) a = await caps.sample.json(prompt, { modelTier:"quick", cache:false });
    else { const out = await caps.sample(prompt, { modelTier:"quick", cache:false }); a = JSON.parse(out.text.replace(/^[^{]*/, "").replace(/[^}]*$/, "")); }
    showResult(t.id, cls, base + `<br>${esc(a.feedback_vi || "")}${a.tip_vi ? `<br>💡 ${esc(a.tip_vi)}` : ""}`);
  } catch(e) {
    if (e && e.code === "not_granted") { caps.sample = null; setDot("dot-ai", false); }
    showResult(t.id, cls, base);
  }
  recordScore(t, r.score);
}

// ---- So sánh đáp án ngữ pháp (bỏ hoa/thường, dấu câu, gộp dạng viết tắt) ----
const CONTR = [[/\bwon't\b/g,"will not"],[/\bcan't\b/g,"cannot"],[/\bcan not\b/g,"cannot"],[/n't\b/g," not"],[/'m\b/g," am"],[/'re\b/g," are"],[/'ll\b/g," will"],[/'ve\b/g," have"],[/'d\b/g," would"],[/\b(it|he|she|that|there|what|where|who)'s\b/g,"$1 is"]];
function gNorm(s){ s = String(s).toLowerCase().replace(/[’‘`]/g, "'"); CONTR.forEach(([r, v]) => s = s.replace(r, v)); return s.replace(/[.?!,;:"“”]/g, " ").replace(/\s+/g, " ").trim(); }
function gEq(a, b){ return gNorm(a) === gNorm(b); }

// Score without AI: uses recognizer confidence and alternative guesses when available.
function localScore(t, heard){
  const target = t.word.toLowerCase(), contrast = (t.contrast || "").toLowerCase();
  const alts = rec.alts && rec.alts.length ? rec.alts : [{ t: heard, c: null }];
  const top = words(alts[0].t);
  if (top.includes(target)) { const c = alts[0].c; return (c && c > 0) ? Math.round(70 + 30 * Math.min(1, c)) : 90; }
  if (alts.slice(1).some(a => words(a.t).includes(target))) return 55;
  if (contrast && top.includes(contrast)) return 15;
  return 0;
}
async function evaluate(t, heard){
  const lc = localCheck(t, heard);
  const quick = lc === "ok" ? `✅ Máy nghe đúng từ <b>${esc(t.word)}</b>.`
    : lc === "contrast" ? `❌ Máy nghe thành <b>${esc(t.contrast)}</b> (từ dễ nhầm), chưa phải <b>${esc(t.word)}</b>.`
    : `❌ Máy nghe thành “${esc(heard)}”, chưa phải <b>${esc(t.word)}</b>.`;
  if (!caps.sample) {
    const sc = localScore(t, heard), s = IPA.find(x => x.key === t.course);
    const near = sc > 0 && lc !== "ok";
    const msg = near ? `🟡 Gần đúng: máy nghe ra “${esc(rec.alts[0] ? rec.alts[0].t : heard)}”, nhưng có nhận ra cả <b>${esc(t.word)}</b> trong các khả năng khác.` : quick;
    showResult(t.id, sc >= 70 ? "ok" : "bad", `${msg} <span class="score">${sc}/100</span>` +
      (sc < 70 && s ? `<br>💡 ${esc(s.how)}` : "") + "<br><small>Chấm theo nhận dạng giọng nói.</small>");
    recordScore(t, sc); return;
  }
  showResult(t.id, "wait", quick + "<br>🤖 AI đang nhận xét…");
  const prompt = `Bạn là giáo viên phát âm tiếng Anh (giọng Anh chuẩn, BBC) cho người Việt.
Học viên đang luyện âm IPA /${t.sym}/.
Từ cần đọc: "${t.word}" ${t.ipa}.
${t.contrast ? `Từ dễ nhầm với nó: "${t.contrast}".` : ""}
Hệ thống nhận dạng giọng nói (speech-to-text) đã nghe học viên đọc thành: "${heard}".
Bạn chỉ có văn bản nhận dạng, không có âm thanh. Hãy suy luận: nếu máy nghe ra đúng từ cần đọc thì phát âm nhiều khả năng đúng; nếu ra từ khác thì so sánh phiên âm IPA của từ máy nghe được với từ cần đọc để chỉ ra âm nào bị sai (đặc biệt là âm /${t.sym}/).
Chỉ trả về JSON, không thêm chữ nào khác:
{"correct": true/false, "score": số nguyên 0-100, "heard_ipa": "phiên âm IPA của từ máy nghe được", "feedback_vi": "1-2 câu nhận xét tiếng Việt, ngắn gọn, thân thiện", "tip_vi": "1 câu mẹo đặt miệng/lưỡi để đọc đúng âm /${t.sym}/ trong từ này"}`;
  try {
    let r;
    if (caps.sample.json) r = await caps.sample.json(prompt, { modelTier:"quick", cache:false });
    else { const out = await caps.sample(prompt, { modelTier:"quick", cache:false }); r = JSON.parse(out.text.replace(/^[^{]*/, "").replace(/[^}]*$/, "")); }
    const ok = !!r.correct, score = Math.max(0, Math.min(100, parseInt(r.score) || (ok ? 90 : 30)));
    showResult(t.id, ok ? "ok" : "bad",
      `${ok ? "✅" : "❌"} <span class="score">${score}/100</span> · Máy nghe: “${esc(heard)}” ${r.heard_ipa ? `<span class="ipa-inline">${esc(r.heard_ipa)}</span>` : ""}<br>${esc(r.feedback_vi || "")}${r.tip_vi ? `<br>💡 ${esc(r.tip_vi)}` : ""}`);
    recordScore(t, score);
  } catch (e) {
    const code = e && e.code;
    let note = "AI tạm thời chưa trả lời được, đây là kết quả chấm nhanh.";
    if (code === "rate_limited") note = "AI đang bận (giới hạn lượt), thử lại sau ít phút. Đây là kết quả chấm nhanh.";
    if (code === "not_granted") { caps.sample = null; setDot("dot-ai", false); note = "Bạn chưa cho phép AI nhận xét. Đây là kết quả chấm nhanh."; }
    showResult(t.id, lc === "ok" ? "ok" : "bad", quick + `<br><small>${note}</small>`);
    recordScore(t, lc === "ok" ? 100 : 0);
  }
}
function showResult(id, cls, html){
  const el = document.getElementById("res-" + id); if (!el) return;
  el.className = "result show " + cls; el.innerHTML = html;
}
function recordScore(t, score){
  if (t.kind === "test") return;
  const k = "score:" + t.course + ":" + t.word;
  const prev = app.progress[k] || 0;
  if (score > prev) { app.progress[k] = score; saveProgress(app.progress); }
  const s = IPA.find(x => x.key === t.course);
  if (s && t.kind === "speak") {
    const good = s.words.filter(w => (app.progress["score:" + s.key + ":" + w.w] || 0) >= 70).length;
    const lid = s.key + "-3";
    if (good >= 3 && !app.progress[lid]) { app.progress[lid] = true; saveProgress(app.progress); toast("🎉 Hoàn thành bài Luyện nói!"); app.renderCourseSidebar(); }
  }
  if (s && t.kind === "sent") {
    const good = s.sents.filter(x => (app.progress["score:" + s.key + ":" + x.text] || 0) >= 70).length;
    const lid = s.key + "-6";
    if (good >= s.sents.length && !app.progress[lid]) { app.progress[lid] = true; saveProgress(app.progress); toast("🎉 Hoàn thành bài Mẫu câu!"); app.renderCourseSidebar(); }
  }
  if (s && t.kind === "pair") {
    const lid = s.key + "-4";
    if (score >= 70 && !app.progress[lid + ":spoke"]) { app.progress[lid + ":spoke"] = true; saveProgress(app.progress); app.checkPairsDone(s); }
  }
}

/* ================= APP ================= */
const app = {
  progress: loadProgress(),
  cur: null,          // {kind:'ipa'|'course', data}
  lessonIndex: 0,
  ipaFilter: "all",
  quiz: null, quizIndex: 0, quizScore: 0,

  show(section){
    document.querySelectorAll("section[id$='-section']").forEach(el => el.classList.add("hidden"));
    const el = document.getElementById(section + "-section"); if (el) el.classList.remove("hidden");
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.dataset.s === section));
    document.querySelectorAll("#nav .dd").forEach(d => { d.classList.toggle("active", !!d.querySelector("a.active")); d.blur(); });
    if (section === "ipa") this.renderIPA();
    if (section === "courses") this.renderCourses();
    if (section === "practice") this.renderPractice();
    if (section === "progress") this.renderProgress();
    if (section === "chart") this.renderChart();
    if (section === "social") this.renderSocial();
    if (section === "grammar") this.renderGrammar();
    if (section === "fast") this.renderFast();
    if (this["render_" + section]) this["render_" + section]();
    this.setHash(section === "home" ? "" : section);
    if (!window.ILOW_EMBED) window.scrollTo(0, 0); else { const r = ILOW_ROOT(); if (r && r.getBoundingClientRect().top < 0) r.scrollIntoView({ block: "start" }); }
  },
  setHash(h){ ILOW_SETHASH(h); },
  route(){
    const h = ILOW_HASH();
    const m = h.match(/^sound-(\d+)$/);
    if (m && IPA[+m[1]]) { this.openIPA(+m[1]); return; }
    const gm = h.match(/^grammar-([a-z-]+)$/); const gi = gm ? GRAMMAR.findIndex(g => g.id === gm[1]) : -1;
    if (gi >= 0) { this.openGrammar(gi); return; }
    if (h === "phrasal" && this.openPhrasal) { this.openPhrasal(); return; }
    const sm = h.match(/^sub-([a-z]+)$/); if (sm && this.openSubjectCourse && SUBJECT_COURSES[sm[1]]) { this.openSubjectCourse(sm[1]); return; }
    const wm = h.match(/^word-(.+)$/); if (wm && this.openWord) { this.openWord(decodeURIComponent(wm[1])); return; }
    this.show(["home","exam","dict","ipa","chart","kids","placement","roadmap","listen","phonics","social","fast","grammar","vocab","dialog","stress","courses","practice","progress"].includes(h) ? h : "portal");
  },

  /* ---- IPA chart (bảng tổng hợp) ---- */
  renderChart(){
    const rows = [
      ["Nguyên âm đơn", IPA.filter(s => ["sv","lv","sc"].includes(s.group))],
      ["Nguyên âm đôi", IPA.filter(s => s.group === "di")],
      ["Phụ âm", IPA.filter(s => ["vl","vd","co"].includes(s.group))]
    ];
    document.getElementById("chart-body").innerHTML = rows.map(([title, list]) => `
      <h3 style="margin:22px 0 12px">${title} <span class="tag">${list.length}</span></h3>
      <div class="chart-grid">${list.map(s => {
        const done = this.ipaDone(s);
        return `<div class="chart-cell g-${s.group} ${done===IPA_LESSONS.length?"done":""}">
          <button class="chart-sym" onclick="speak('${s.words[0].w}')" title="Nghe: ${s.words[0].w}">/${s.sym}/</button>
          <div class="chart-word">${esc(s.words[0].w)}</div>
          <button class="chart-open" onclick="app.openIPA(${s.idx})">Học ›</button></div>`;
      }).join("")}</div>`).join("") +
      `<div class="chart-legend">${Object.entries(GROUPS).map(([k,v]) => `<span><i class="g-${k}"></i>${v.vi}</span>`).join("")}</div>`;
  },

  /* ---- Ôn tập từ chưa đạt ---- */
  weakList(){
    const out = [];
    IPA.forEach(s => s.words.forEach(w => { const sc = this.progress["score:" + s.key + ":" + w.w]; if (sc != null && sc < 70) out.push({ s, w, sc }); }));
    return out;
  },
  openReview(){
    this.review = this.weakList();
    document.getElementById("quiz-modal").classList.remove("hidden");
    document.getElementById("quiz-title").textContent = `Ôn tập từ chưa đạt (${this.review.length})`;
    const body = document.getElementById("quiz-body");
    if (!this.review.length) { body.innerHTML = `<div class="info">Chưa có từ nào dưới 70 điểm. Hãy vào bài <b>Luyện nói</b> của các khóa IPA để luyện thêm nhé!</div>`; return; }
    body.innerHTML = this.micNotice() + this.review.map((r, i) => `<div class="word-row">
      <span class="w">${esc(r.w.w)}</span><span class="i">${markIPA(r.w.ipa, r.s.sym)}</span><span class="tag">/${r.s.sym}/ · ${r.sc} điểm</span>
      <div class="actions"><button class="btn outline small" onclick="speak('${r.w.w}')">🔊 Nghe</button>
      <button class="btn small" id="mic-r${i}" onclick="app.mic('r',${i})">🎙 Đọc</button></div>
      <div class="live" id="live-r${i}"></div><div class="result" id="res-r${i}"></div></div>`).join("");
  },

  /* ---- Sao lưu / khôi phục tiến độ ---- */
  exportProgress(){
    const data = JSON.stringify({ app:"ILOW", version:2, saved:new Date().toISOString(), progress:this.progress }, null, 1);
    if (CAN_EMBED) {
      try {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([data], { type:"application/json" }));
        a.download = "ilow-tien-do.json"; ILOW_HOST().appendChild(a); a.click(); a.remove();
        toast("Đã tải file ilow-tien-do.json"); return;
      } catch(e) {}
    }
    navigator.clipboard.writeText(data).then(() => toast("Đã copy dữ liệu tiến độ. Dán vào ghi chú để lưu lại."))
      .catch(() => { this.showText("Dữ liệu tiến độ", data); });
  },
  showText(title, text){
    document.getElementById("quiz-modal").classList.remove("hidden");
    document.getElementById("quiz-title").textContent = title;
    document.getElementById("quiz-body").innerHTML = `<p style="font-size:14px;color:var(--text-muted);margin-bottom:8px">Bôi đen và copy đoạn dưới đây để lưu:</p><textarea readonly style="width:100%;height:220px;font-family:monospace;font-size:12px">${esc(text)}</textarea>`;
  },
  importProgress(input){
    const f = input.files && input.files[0]; if (!f) return;
    f.text().then(t => {
      const d = JSON.parse(t); const p = d.progress || d;
      if (typeof p !== "object") throw new Error("bad");
      this.progress = Object.assign({}, this.progress, p); saveProgress(this.progress);
      toast("Đã khôi phục tiến độ!"); this.renderProgress();
    }).catch(() => toast("File không hợp lệ.")).finally(() => { input.value = ""; });
  },
  askReset(){
    document.getElementById("quiz-modal").classList.remove("hidden");
    document.getElementById("quiz-title").textContent = "Xóa toàn bộ tiến độ?";
    document.getElementById("quiz-body").innerHTML = `<p style="margin-bottom:16px">Mọi bài đã học và điểm phát âm sẽ bị xóa khỏi trình duyệt này. Nên sao lưu trước.</p>
      <button class="btn rec" onclick="app.resetProgress()">Xóa hết</button><button class="btn outline" onclick="app.closeQuiz()">Hủy</button>`;
  },
  resetProgress(){ this.progress = {}; saveProgress(this.progress); this.closeQuiz(); this.renderProgress(); toast("Đã xóa tiến độ."); },

  ipaDone(s){ return IPA_LESSONS.filter(l => this.progress[s.key + "-" + l.n]).length; },

  /* ---- IPA list ---- */
  renderIPA(){
    const f = document.getElementById("ipa-filters");
    const opts = [["all","Tất cả (44)"], ...Object.entries(GROUPS).map(([k,v]) => [k, `${v.vi} (${IPA.filter(s=>s.group===k).length})`])];
    f.innerHTML = opts.map(([k,l]) => `<button class="chip ${this.ipaFilter===k?"active":""}" onclick="app.ipaFilter='${k}';app.renderIPA()">${l}</button>`).join("");
    const g = document.getElementById("ipa-grid");
    g.innerHTML = IPA.filter(s => this.ipaFilter === "all" || s.group === this.ipaFilter).map(s => this.ipaCard(s)).join("");
  },
  ipaCard(s){
    const done = this.ipaDone(s), pct = Math.round(done / IPA_LESSONS.length * 100);
    return `<div class="card ipa-card ${done===IPA_LESSONS.length?"done":""}" onclick="app.openIPA(${s.idx})">
      <span class="tag">${GROUPS[s.group].vi}</span>
      <div class="sym">/${s.sym}/</div>
      <div class="ex">${s.bbc.join(" · ")}</div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="progress-text">${done}/${IPA_LESSONS.length} bài</div></div>`;
  },
  openIPA(idx){
    this.cur = { kind:"ipa", data: IPA[idx] };
    const first = IPA_LESSONS.findIndex(l => !this.progress[IPA[idx].key + "-" + l.n]);
    this.lessonIndex = first < 0 ? 0 : first;
    document.getElementById("back-btn").onclick = () => this.show("ipa");
    this.openDetail();
    this.setHash("sound-" + idx);
  },

  /* ---- Original courses ---- */
  renderCourses(){
    const grid = document.getElementById("courses-grid");
    const ipaDoneCount = IPA.filter(s => this.ipaDone(s) === IPA_LESSONS.length).length;
    grid.innerHTML = `<div class="card" onclick="app.show('ipa')">
        <div style="font-size:30px;margin-bottom:10px">🗣️</div><h3>IPA Pronunciation <span class="tag">MỚI</span></h3>
        <p>44 khóa, mỗi khóa một âm IPA. Có video BBC và chấm phát âm.</p>
        <div><span class="tag">Pronunciation</span><span class="tag">AI</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(ipaDoneCount/44*100)}%"></div></div>
        <div class="progress-text">${ipaDoneCount}/44 khóa hoàn thành</div></div>
      <div class="card" onclick="app.show('social')">
        <div style="font-size:30px;margin-bottom:10px">💬</div><h3>Giao tiếp xã giao <span class="tag">MỚI</span></h3>
        <p>${SOCIAL_ITEMS.length} câu như “Hey, what's up?”, có cách đáp, phiên âm và chấm đọc.</p>
        <div><span class="tag">Speaking</span><span class="tag">Everyday English</span></div></div>` +
      `<div class="card" onclick="app.show('grammar')">
        <div style="font-size:30px;margin-bottom:10px">📘</div><h3>Ngữ pháp tiếng Anh <span class="tag">MỚI</span></h3>
        <p>${GRAMMAR.length} chủ điểm A1–B1: lý thuyết tiếng Việt, lỗi hay sai, bài tập tự chấm, luyện viết câu.</p>
        <div><span class="tag">Grammar</span><span class="tag">A1–B1</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(this.grammarDone()/GRAMMAR.length*100)}%"></div></div>
        <div class="progress-text">${this.grammarDone()}/${GRAMMAR.length} chủ điểm hoàn thành</div></div>` +
      COURSES.map((c, i) => {
        if (c.id === "grammar" || c.id === "vocab") return "";
        const done = c.lessons.filter(l => this.progress[l.id]).length, pct = Math.round(done / c.lessons.length * 100);
        return `<div class="card" onclick="app.openCourse(${i})">
          <div style="font-size:30px;margin-bottom:10px">${c.icon}</div><h3>${c.title}</h3><p>${c.desc}</p>
          <div>${c.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="progress-text">${done}/${c.lessons.length} lessons completed</div></div>`;
      }).join("");
  },
  openCourse(i){
    this.cur = { kind:"course", data: COURSES[i] }; this.lessonIndex = 0;
    document.getElementById("back-btn").onclick = () => this.show("courses");
    this.openDetail();
  },

  /* ---- Detail ---- */
  openDetail(){
    document.querySelectorAll("section[id$='-section']").forEach(el => el.classList.add("hidden"));
    document.getElementById("course-detail-section").classList.remove("hidden");
    const sec = this.cur.kind === "grammar" ? "grammar" : this.cur.kind === "ipa" ? "ipa" : "courses";
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.dataset.s === sec));
    this.renderCourseSidebar(); this.renderLesson(); window.scrollTo(0,0);
  },
  lessons(){
    if (this.cur.kind === "grammar") return GRAMMAR_LESSONS.map(l => ({ id: "g-" + this.cur.data.id + "-" + l.n, title: l.title, type: l.type }));
    return this.cur.kind === "ipa" ? IPA_LESSONS.map(l => ({ id: this.cur.data.key + "-" + l.n, title: l.title, type: l.type })) : this.cur.data.lessons; },
  renderCourseSidebar(){
    if (!this.cur) return;
    const ls = this.lessons(), sb = document.getElementById("course-sidebar");
    const head = this.cur.kind === "grammar" ? `<h3>📘 ${esc(this.cur.data.title)} <span class="tag">${this.cur.data.level}</span></h3>` : this.cur.kind === "ipa" ? `<h3><span class="ipa">/${this.cur.data.sym}/</span>${GROUPS[this.cur.data.group].vi}</h3>` : `<h3>${this.cur.data.icon} ${this.cur.data.title}</h3>`;
    const done = ls.filter(l => this.progress[l.id]).length, pct = Math.round(done / ls.length * 100);
    sb.innerHTML = head + `<div class="lesson-list">` + ls.map((l, i) =>
      `<div class="lesson-item ${this.progress[l.id]?"done":""} ${i===this.lessonIndex?"active":""}" onclick="app.openLesson(${i})">${i+1}. ${l.title}</div>`).join("") +
      `</div><div style="margin-top:18px"><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div><div class="progress-text">${done}/${ls.length} bài</div></div>`;
  },
  openLesson(i){ this.lessonIndex = i; this.renderCourseSidebar(); this.renderLesson(); },
  navLesson(d){ const n = this.lessonIndex + d; if (n >= 0 && n < this.lessons().length) this.openLesson(n); },
  refreshLesson(){
    if (this.cur && this.cur.kind === "ipa" && !document.getElementById("course-detail-section").classList.contains("hidden")) {
      const t = this.lessons()[this.lessonIndex].type; if (t === "speak" || t === "pairs") this.renderLesson();
    }
  },
  completeLesson(id){ this.progress[id] = true; saveProgress(this.progress); this.renderCourseSidebar(); this.renderLesson(); },

  renderLesson(){
    const ls = this.lessons(), l = ls[this.lessonIndex], content = document.getElementById("course-content");
    const nav = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
      <button class="btn outline small" onclick="app.navLesson(-1)" ${this.lessonIndex===0?"disabled":""}>‹ Trước</button>
      <span style="font-size:13px;color:var(--text-muted)">Bài ${this.lessonIndex+1}/${ls.length}</span>
      <button class="btn small" onclick="app.navLesson(1)" ${this.lessonIndex===ls.length-1?"disabled":""}>Tiếp ›</button></div>`;
    let html;
    if (this.cur.kind === "grammar") {
      html = this["gr_" + l.type](this.cur.data, l);
    } else if (this.cur.kind === "course") {
      html = `<div class="lesson-header"><h2>${l.title}</h2></div><div class="lesson-meta"><span>${this.cur.data.title}</span></div><div class="lesson-content">${l.content}`;
      if (l.example) html += `<div class="code-block"><button class="copy-btn" onclick="app.copyExample(this)">Copy</button><pre><code>${esc(l.example)}</code></pre></div>`;
      html += `</div>` + this.completeBtn(l.id);
    } else {
      html = this["ipa_" + l.type](this.cur.data, l);
    }
    content.innerHTML = nav + html;
  },
  completeBtn(id, label){
    return this.progress[id] ? `<div style="margin-top:18px;color:var(--success);font-size:14px;font-weight:600">✓ Đã hoàn thành bài này</div>`
      : `<button class="btn" style="margin-top:18px" onclick="app.completeLesson('${id}')">${label || "Đánh dấu hoàn thành"}</button>`;
  },
  header(s, l, sub){
    return `<div class="lesson-header"><h2>${l.title}</h2></div><div class="lesson-meta"><span class="ipa-inline">Âm /${s.sym}/</span><span>${GROUPS[s.group].vi}</span>${sub?`<span>${sub}</span>`:""}</div>`;
  },
  wordRow(s, w, i, kind){
    const id = `${kind}${i}`;
    const best = this.progress["score:" + s.key + ":" + w.w];
    return `<div class="word-row">
      <span class="w">${esc(w.w)}</span><span class="i">${w.ipa ? markIPA(w.ipa, s.sym) : ""}</span>
      ${best != null ? `<span class="tag">Cao nhất: ${best}</span>` : ""}
      <div class="actions">
        <button class="btn outline small" onclick="speak('${w.w.replace(/'/g,"\\'")}')">🔊 Nghe</button>
        ${kind ? `<button class="btn small" id="mic-${id}" onclick="app.mic('${kind}',${i})">🎙 Đọc</button>` : ""}
      </div>
      ${kind ? `<div class="live" id="live-${id}"></div><div class="result" id="res-${id}"></div>` : ""}
    </div>`;
  },
  micNotice(){
    if (caps.dict && (caps.sample || window.ILOW_AI_ENABLED === false)) return "";
    if (!micOK()) return CAN_EMBED
      ? `<div class="notice">🎙 ${esc(ENV.name)} chưa hỗ trợ nhận dạng giọng nói. ${ENV.advice} Bạn vẫn nghe mẫu và làm bài được. <a href="#" onclick="app.deviceCheck();return false" style="text-decoration:underline">Kiểm tra thiết bị</a></div>`
      : `<div class="notice">🎙 Micro chưa bật được ở chế độ xem này. Tính năng đọc to và chấm điểm chạy trên <b>Chrome (máy tính)</b> hoặc <b>ứng dụng Claude desktop</b>, khi bạn đã đăng nhập Claude. Bạn vẫn nghe mẫu và làm bài được.</div>`;
    if (!caps.sample) return `<div class="info">🎙 Đang dùng nhận dạng giọng nói của trình duyệt. Điểm dựa trên việc máy có nghe ra đúng từ và mức tự tin của máy.</div>`;
    return "";
  },
  mic(kind, i){
    if (kind === "r") { const r = this.review[i];
      startRecording({ id:"r"+i, word:r.w.w, ipa:"/"+r.w.ipa+"/", contrast:r.s.contrast ? (r.s.pairs.find(p => p.a.toLowerCase() === r.w.w.toLowerCase()) || {}).b || null : null, sym:r.s.sym, course:r.s.key, kind:"speak" }); return; }
    const s = this.cur.data;
    let t;
    if (kind === "f") { const x = FAST_ITEMS[i]; startRecording({ id:"f"+i, word:x.full, fast:x.fast, ipa:x.ipaFast, keys:[], sym:null, course:"fast", kind:"fast", sentence:true, expand:true, ms:6000 }); return; }
    if (kind === "x") { const x = SOCIAL_ITEMS[i]; startRecording({ id:"x"+i, word:x.en, ipa:x.ipa, keys:[], sym:null, course:"social", kind:"social", sentence:true, ms:6000 }); return; }
    if (kind === "s") { const x = s.sents[i]; startRecording({ id:"s"+i, word:x.text, keys:x.keys, sym:s.sym, course:s.key, kind:"sent", sentence:true, ms:9000 }); return; }
    if (kind === "w") { const w = s.words[i]; t = { id:"w"+i, word:w.w, ipa:"/"+w.ipa+"/", contrast:null, sym:s.sym, course:s.key, kind:"speak" }; }
    else { const p = s.pairs[i]; const w = ALL_WORDS.find(x => x.w.toLowerCase() === p.a.toLowerCase());
      t = { id:"p"+i, word:p.a, ipa: w ? "/"+w.ipa+"/" : "", contrast:p.b, sym:s.sym, course:s.key, kind:"pair" }; }
    startRecording(t);
  },

  ipa_intro(s, l){
    return this.header(s, l) + `<div class="big-sym"><div class="s">/${s.sym}/</div><div class="how"><b>Cách đọc:</b> ${esc(s.how)}</div></div>
      <div class="info">${GROUP_NOTE[s.group]}</div>
      <div class="lesson-content"><h4>Từ mẫu (âm /${s.sym}/ được tô vàng)</h4></div>
      ${s.words.map((w,i) => this.wordRow(s, w, i, "")).join("")}
      ${s.contrast ? `<div class="info">⚠️ Người Việt hay nhầm <span class="ipa-inline"><b>/${s.sym}/</b></span> với <span class="ipa-inline"><b>/${s.contrast}/</b></span>. Bài 4 sẽ luyện riêng lỗi này.</div>` : ""}
      ${this.completeBtn(s.key + "-1", "Đã hiểu, học tiếp")}`;
  },
  ipa_video(s, l){
    const player = CAN_EMBED
      ? `<div style="position:relative;padding-top:56.25%;border-radius:var(--radius);overflow:hidden;background:#000;margin-bottom:12px">
           <iframe src="${s.video.embed}" title="${esc(s.video.title)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
      : "";
    return this.header(s, l, "BBC Learning English") + player + `
      <div class="video-card">
        <a class="video-thumb" href="${s.video.url}" target="_blank" rel="noopener">/${s.sym}/</a>
        <div style="flex:1;min-width:220px">
          <div style="font-weight:600;margin-bottom:4px">${esc(s.video.title)}</div>
          <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px">BBC Learning English · English Pronunciation Tips (khoảng 1 phút)</div>
          <a class="btn" href="${s.video.url}" target="_blank" rel="noopener">▶ Xem video BBC</a>
          <a class="btn outline small" href="${BBC_PLAYLIST}" target="_blank" rel="noopener">Cả 44 video</a>
        </div>
      </div>
      <div class="info">${CAN_EMBED ? "" : "Video mở trong tab mới (trang trong Claude không cho phát YouTube ngay bên trong). "}Xem cô giáo đặt miệng, rồi bấm 🔊 nghe lại 3 từ mẫu dưới đây và nhắc theo.</div>
      <div class="lesson-content"><h4>3 từ mẫu trong video</h4></div>
      ${s.bbc.map((w,i) => { const f = ALL_WORDS.find(x => x.w === w); return this.wordRow(s, {w, ipa: f ? f.ipa : ""}, i, ""); }).join("")}
      ${this.completeBtn(s.key + "-2", "Đã xem video")}`;
  },
  ipa_speak(s, l){
    return this.header(s, l, "Đạt ≥ 70 điểm ở 3/5 từ để hoàn thành") + this.micNotice() + `
      <div class="info">Bấm <b>🔊 Nghe</b> để nghe mẫu, rồi bấm <b>🎙 Đọc</b> và đọc to từ đó (máy tự dừng sau 4 giây). Máy sẽ cho biết nghe ra từ gì, chấm điểm và gợi ý cách sửa.</div>
      ${s.words.map((w,i) => this.wordRow(s, w, i, "w")).join("")}
      <div style="font-size:12px;color:var(--text-muted);margin-top:10px">Lưu ý: điểm dựa trên chữ mà máy nhận dạng giọng nói nghe được, không nghe trực tiếp âm thanh. Đọc rõ từng từ, ở nơi yên tĩnh để có kết quả chính xác.</div>
      ${this.completeBtn(s.key + "-3")}`;
  },
  ipa_pairs(s, l){
    if (!s.pairs.length) {
      return this.header(s, l) + `<div class="info">Âm /${s.sym}/ ít có cặp từ chỉ khác nhau một âm. Bài này luyện nhận diện: nghe từ và chọn đúng từ chứa âm /${s.sym}/.</div>
        <div id="pair-quiz"></div>${this.completeBtn(s.key + "-4")}` + this.deferPairQuiz(s);
    }
    const contrastLabel = s.contrast ? `/${s.contrast}/` : "không có âm đầu";
    return this.header(s, l, `/${s.sym}/ ↔ ${contrastLabel}`) + this.micNotice() + `
      <div class="lesson-content"><h4>① Nghe và so sánh</h4></div>
      ${s.pairs.map((p,i) => `<div class="pair-row">
          <div class="pair-box target"><b>${esc(p.a)}</b><button class="btn outline small" onclick="speak('${p.a}')">🔊</button></div>
          <div class="vs">vs</div>
          <div class="pair-box"><b>${esc(p.b)}</b><button class="btn outline small" onclick="speak('${p.b}')">🔊</button></div></div>`).join("")}
      <div class="lesson-content"><h4>② Nghe và chọn (đúng 3/4 để qua)</h4></div>
      <div id="pair-quiz"></div>
      <div class="lesson-content"><h4>③ Đọc từ có âm /${s.sym}/, AI kiểm tra máy có nghe nhầm sang từ kia không</h4></div>
      ${s.pairs.map((p,i) => `<div class="word-row"><span class="w">${esc(p.a)}</span><span class="vs">không phải “${esc(p.b)}”</span>
        <div class="actions"><button class="btn outline small" onclick="speak('${p.a}')">🔊 Nghe</button>
        <button class="btn small" id="mic-p${i}" onclick="app.mic('p',${i})">🎙 Đọc</button></div>
        <div class="live" id="live-p${i}"></div><div class="result" id="res-p${i}"></div></div>`).join("")}
      ${this.completeBtn(s.key + "-4")}` + this.deferPairQuiz(s);
  },
  deferPairQuiz(s){ setTimeout(() => this.startPairQuiz(s), 0); return ""; },
  startPairQuiz(s){
    let qs;
    if (s.pairs.length) {
      qs = shuffle(s.pairs).slice(0, 4).map(p => { const say = Math.random() < 0.5 ? p.a : p.b; const opts = shuffle([p.a, p.b]); return { say, opts, answer: opts.indexOf(say) }; });
    } else {
      const others = ALL_WORDS.filter(w => !hasSound(w.ipa, s.sym));
      qs = shuffle(s.words).slice(0, 4).map(w => { const opts = shuffle([w.w, ...shuffle(others).slice(0, 2).map(x => x.w)]); return { say: null, opts, answer: opts.indexOf(w.w), word: w.w }; });
    }
    this.pq = { s, qs, i: 0, score: 0 };
    this.renderPairQ();
  },
  renderPairQ(){
    const el = document.getElementById("pair-quiz"); if (!el || !this.pq) return;
    const { qs, i, score, s } = this.pq;
    if (i >= qs.length) {
      const pass = score >= 3;
      el.innerHTML = `<div class="quiz-card"><b>Kết quả: ${score}/${qs.length}</b> ${pass ? "– Tốt lắm! ✅" : "– Chưa đạt, thử lại nhé."}<br><button class="btn small" style="margin-top:10px" onclick="app.startPairQuiz(app.pq.s)">Làm lại</button></div>`;
      if (pass) { this.progress[s.key + "-4:listen"] = true; saveProgress(this.progress); this.checkPairsDone(s); }
      return;
    }
    const q = qs[i];
    const prompt = q.say ? `Câu ${i+1}/${qs.length}: Bấm 🔊 nghe, rồi chọn từ bạn nghe được.` : `Câu ${i+1}/${qs.length}: Từ nào có âm <span class="ipa-inline">/${s.sym}/</span>? (bấm 🔊 cạnh mỗi từ để nghe)`;
    el.innerHTML = `<div class="quiz-card"><div class="quiz-question">${prompt} ${q.say ? `<button class="btn small" onclick="speak(app.pq.qs[${i}].say)">🔊 Nghe</button>` : ""}</div>
      <div class="options">${q.opts.map((o, k) => `<div class="option" style="display:flex;justify-content:space-between;align-items:center" onclick="app.answerPair(${k})"><span>${esc(o)}</span>${q.say ? "" : `<button class="btn outline small" onclick="event.stopPropagation();speak('${o.replace(/'/g,"\\'")}')">🔊</button>`}</div>`).join("")}</div>
      <div class="quiz-feedback" id="pq-fb"></div></div>`;
  },
  answerPair(k){
    const q = this.pq.qs[this.pq.i], opts = document.querySelectorAll("#pair-quiz .option");
    opts.forEach((o, j) => { o.classList.add("locked"); if (j === q.answer) o.classList.add("correct"); else if (j === k) o.classList.add("wrong"); });
    const ok = k === q.answer; if (ok) this.pq.score++;
    const fb = document.getElementById("pq-fb"); fb.className = "quiz-feedback " + (ok ? "correct" : "wrong");
    fb.textContent = ok ? "Đúng rồi!" : `Chưa đúng, đáp án là “${q.opts[q.answer]}”.`;
    setTimeout(() => { this.pq.i++; this.renderPairQ(); }, 1300);
  },
  checkPairsDone(s){
    const lid = s.key + "-4";
    const needSpeak = s.pairs.length && micOK();
    if (!this.progress[lid] && this.progress[lid + ":listen"] && (!needSpeak || this.progress[lid + ":spoke"])) {
      this.progress[lid] = true; saveProgress(this.progress); toast("🎉 Hoàn thành bài Cặp từ dễ nhầm!"); this.renderCourseSidebar();
    }
  },
  /* ================= XÃ GIAO ================= */
  socialFilter: "all",
  renderSocial(){
    const f = document.getElementById("social-filters");
    const n = SOCIAL_ITEMS.length, done = SOCIAL_ITEMS.filter(x => (this.progress["score:social:" + x.en] || 0) >= 70).length;
    f.innerHTML = [["all", `Tất cả (${n})`], ...SOCIAL.map(g => [g.id, `${g.icon} ${g.title} (${g.items.length})`])]
      .map(([k, l]) => `<button class="chip ${this.socialFilter === k ? "active" : ""}" onclick="app.socialFilter='${k}';app.renderSocial()">${l}</button>`).join("") +
      `<span class="tag" style="align-self:center;margin-left:auto">Đã đọc đạt: ${done}/${n}</span>`;
    const list = document.getElementById("social-list");
    list.innerHTML = this.micNotice() + SOCIAL_ITEMS.map((x, i) => (this.socialFilter === "all" || x.topic === this.socialFilter) ? this.socialCard(x, i) : "").join("");
    this.renderChat();
  },
  socialCard(x, i){
    const best = this.progress["score:social:" + x.en];
    return `<div class="word-row social-card">
      <div class="sc-head"><span class="sc-en">${esc(x.en)}</span><span class="lv lv-${x.lv}">${SOCIAL_LEVEL[x.lv]}</span>${best != null ? `<span class="tag">Cao nhất: ${best}</span>` : ""}</div>
      <div class="sc-ipa ipa-inline">${esc(x.ipa)}</div>
      <div class="sent-vi">${esc(x.vi)}</div>
      ${x.replies.length ? `<div class="sc-replies"><b>Cách đáp:</b>${x.replies.map(([en, vi], j) =>
        `<div class="sc-reply"><button class="btn outline small" onclick="app.sayX(${i},${j})">🔊</button><span><b>${esc(en)}</b> <span class="muted">– ${esc(vi)}</span></span></div>`).join("")}</div>` : ""}
      ${x.note ? `<div class="sc-note">💡 ${esc(x.note)}</div>` : ""}
      <div class="actions">
        <button class="btn outline small" onclick="app.sayX(${i})">🔊 Nghe</button>
        <button class="btn outline small" onclick="app.sayX(${i},-1,true)">🐢 Chậm</button>
        <button class="btn small" id="mic-x${i}" onclick="app.mic('x',${i})">🎙 Đọc</button>
      </div>
      <div class="live" id="live-x${i}"></div><div class="result" id="res-x${i}"></div></div>`;
  },
  sayX(i, j, slow){
    const x = SOCIAL_ITEMS[i];
    speak(j != null && j >= 0 ? x.replies[j][0] : x.en, slow ? 0.6 : RATE);
  },
  startSocialQuiz(){
    const pool = SOCIAL_ITEMS.filter(x => x.replies.length);
    const qs = shuffle(pool).slice(0, 8).map(x => {
      const right = pick(x.replies)[0];
      const wrong = shuffle(SOCIAL_ITEMS.filter(y => y.topic !== x.topic && y.replies.length && y.en !== x.en))
        .map(y => pick(y.replies)[0]).filter((v, k, a) => v !== right && a.indexOf(v) === k && !x.replies.some(r => r[0] === v)).slice(0, 3);
      const opts = shuffle([right, ...wrong]);
      return { q:`Ai đó nói: “<b>${esc(x.en)}</b>”. Bạn đáp thế nào cho tự nhiên?`, html:true, say:x.en, options:opts, answer:opts.indexOf(right),
        explain:`“${esc(x.en)}” nghĩa là: ${esc(x.vi)}. Các cách đáp: ${x.replies.map(r => "“" + esc(r[0]) + "”").join(", ")}.` };
    });
    this.startQuiz({ title:"Quiz xã giao: chọn câu đáp", questions: qs });
  },

  /* ---- Trò chuyện với AI (chỉ khi mở trong Claude) ---- */
  chatLog: [],
  renderChat(){
    const box = document.getElementById("social-chat"); if (!box) return;
    if (!caps.sample) {
      box.innerHTML = "";
      return;
    }
    if (!this.chatLog.length) this.chatLog = [{ who:"ai", text:"Hey! What's up?" }];
    box.innerHTML = `<h3 style="margin-bottom:6px">🤖 Trò chuyện với AI</h3>
      <p style="font-size:14px;color:var(--text-muted);margin-bottom:12px">Nói chuyện xã giao bằng tiếng Anh với một người bạn ở London. Gõ hoặc bấm 🎙 để nói. AI trả lời ngắn và gợi ý cách nói tự nhiên hơn.</p>
      <div class="chat-log" id="chat-log">${this.chatLog.map(m => `<div class="msg ${m.who}">${esc(m.text)}${m.tip ? `<div class="tip">💡 ${esc(m.tip)}</div>` : ""}${m.who === "ai" ? ` <button class="mini" onclick="speak(${esc(JSON.stringify(m.text))})">🔊</button>` : ""}</div>`).join("")}${this.chatBusy ? `<div class="msg ai">…</div>` : ""}</div>
      <form class="chat-form" onsubmit="event.preventDefault();app.chatSend(this.q.value);this.q.value=''">
        <input name="q" placeholder="Ví dụ: Not much, you?" autocomplete="off" ${this.chatBusy ? "disabled" : ""}>
        <button type="button" class="btn small" id="mic-chat" onclick="startRecording({id:'chat', word:'', kind:'chat', ms:7000})">🎙</button>
        <button class="btn small" ${this.chatBusy ? "disabled" : ""}>Gửi</button>
        <button type="button" class="btn outline small" onclick="app.chatLog=[];app.renderChat()">Làm lại</button>
      </form><div class="live" id="live-chat"></div><div class="result" id="res-chat"></div>`;
    const log = document.getElementById("chat-log"); if (log) log.scrollTop = log.scrollHeight;
  },
  async chatSend(text){
    text = (text || "").trim(); if (!text || this.chatBusy || !caps.sample) return;
    this.chatLog.push({ who:"me", text }); this.chatBusy = true; this.renderChat();
    const convo = this.chatLog.map(m => (m.who === "ai" ? "Friend: " : "Learner: ") + m.text).join("\n");
    const prompt = `You are a friendly young British friend in London chatting casually with a Vietnamese learner of English (beginner–intermediate).
Conversation so far:
${convo}
Reply as Friend with ONE short, natural, casual British English message (max 2 short sentences), keep small talk going, sometimes ask a simple question back.
Then check the learner's LAST message: if it has a mistake or sounds unnatural, give a short tip in Vietnamese with the more natural English version; otherwise tip is "".
Return only JSON: {"reply": "...", "tip_vi": "..."}`;
    try {
      let a;
      if (caps.sample.json) a = await caps.sample.json(prompt, { modelTier:"quick", cache:false });
      else { const out = await caps.sample(prompt, { modelTier:"quick", cache:false }); a = JSON.parse(out.text.replace(/^[^{]*/, "").replace(/[^}]*$/, "")); }
      if (a.tip_vi) this.chatLog[this.chatLog.length - 1].tip = a.tip_vi;
      this.chatLog.push({ who:"ai", text: a.reply || "Sorry, say that again?" });
      this.chatBusy = false; this.renderChat(); speak(a.reply || "", null, true);
    } catch(e) {
      this.chatBusy = false;
      if (e && e.code === "not_granted") { caps.sample = null; setDot("dot-ai", false); }
      this.chatLog.push({ who:"ai", text: e && e.code === "rate_limited" ? "(AI đang bận, thử lại sau ít phút nhé.)" : "(Chưa kết nối được AI, thử lại nhé.)" });
      this.renderChat();
    }
  },

  /* ================= NÓI NHANH ================= */
  fastFilter: "all",
  renderFast(){
    const f = this.fastFilter;
    document.getElementById("fast-filters").innerHTML = [["all", `Tất cả (${FAST_ITEMS.length})`], ...FAST.map(g => [g.id, `${g.icon} ${g.title}`])]
      .map(([k, l]) => `<button class="chip ${f === k ? "active" : ""}" onclick="app.fastFilter='${k}';app.renderFast()">${l}</button>`).join("");
    const groups = FAST.filter(g => f === "all" || g.id === f);
    document.getElementById("fast-list").innerHTML = this.micNotice() + groups.map(g => `
      <h3 style="margin:22px 0 8px">${g.icon} ${esc(g.title)} <span class="muted" style="font-size:14px">· ${esc(g.en)}</span></h3>
      <div class="info" style="margin-top:0">${esc(g.intro)}</div>
      ${FAST_ITEMS.map((x, i) => x.group === g.id ? this.fastCard(x, i) : "").join("")}`).join("");
  },
  fastCard(x, i){
    const best = this.progress["score:fast:" + x.full];
    return `<div class="word-row fast-card">
      <div class="fc-row"><span class="fc-label">Viết đầy đủ</span><span class="fc-full">${esc(x.full)}</span><span class="ipa-inline fc-ipa">${esc(x.ipaSlow)}</span></div>
      <div class="fc-row"><span class="fc-label fast">Nói nhanh</span><span class="fc-fast">${esc(x.fast)}</span><span class="ipa-inline fc-ipa">${esc(x.ipaFast)}</span></div>
      <div class="sent-vi">${esc(x.vi)}${best != null ? ` <span class="tag">Cao nhất: ${best}</span>` : ""}</div>
      <div class="sc-note">💡 ${esc(x.note)}</div>
      <div class="actions">
        <button class="btn outline small" onclick="app.sayF(${i}, 'slow')">🐢 Chậm, rõ từng từ</button>
        <button class="btn outline small" onclick="app.sayF(${i}, 'fast')">⚡ Nhanh như người bản xứ</button>
        <button class="btn small" id="mic-f${i}" onclick="app.mic('f',${i})">🎙 Nói nhanh</button>
      </div>
      <div class="live" id="live-f${i}"></div><div class="result" id="res-f${i}"></div></div>`;
  },
  sayF(i, mode){
    const x = FAST_ITEMS[i];
    if (mode === "slow") speak(x.full, 0.7); else speak(x.say || x.full, 1.25);
  },
  startFastQuiz(){
    const qs = shuffle(FAST_ITEMS).slice(0, 8).map(x => {
      const others = shuffle(FAST_ITEMS.filter(y => y.full !== x.full)).slice(0, 3).map(y => y.full);
      const opts = shuffle([x.full, ...others]);
      return { q:"Bấm 🔊 nghe câu nói nhanh, rồi chọn câu đầy đủ đúng:", say:x.say || x.full, sayRate:1.25, options:opts, answer:opts.indexOf(x.full),
        explain:`Người bản xứ nói: “${esc(x.fast)}” <span class="ipa-inline">${esc(x.ipaFast)}</span> = “${esc(x.full)}”. ${esc(x.note)}` };
    });
    this.startQuiz({ title:"Nghe nói nhanh", questions: qs });
  },
  startDictation(){
    this.dict = { items: shuffle(FAST_ITEMS).slice(0, 5), i: 0, score: 0 };
    this.renderDictation();
  },
  renderDictation(){
    const d = this.dict, n = d.items.length;
    if (d.i >= n) {
      this.modal("Kết quả chép chính tả", `<div class="quiz-card" style="text-align:center"><div style="font-size:40px;font-weight:700;color:var(--primary)">${d.score}/${n}</div>
        <p style="color:var(--text-muted);margin:6px 0 14px">${d.score >= 4 ? "Tai bạn tốt lắm! 🎉" : "Nghe lại phần ⚡ Nói nhanh rồi thử lại nhé."}</p>
        <button class="btn" onclick="app.startDictation()">Làm lại</button><button class="btn outline" onclick="app.closeQuiz()">Đóng</button></div>`);
      return;
    }
    const x = d.items[d.i];
    this.modal(`Chép chính tả – Câu ${d.i + 1}/${n}`, `<p style="margin-bottom:10px">Nghe câu nói nhanh rồi gõ lại <b>câu đầy đủ</b> (viết tắt kiểu don't, I'm cũng được).</p>
      <button class="btn" onclick="app.sayDict(1.25)">⚡ Nghe tốc độ thật</button><button class="btn outline small" onclick="app.sayDict(0.7)">🐢 Nghe chậm</button>
      <div class="g-input" style="margin-top:12px"><input id="dict-in" placeholder="Gõ câu bạn nghe được…" autocomplete="off" onkeydown="if(event.key==='Enter')app.checkDict()"><button class="btn small" onclick="app.checkDict()">Kiểm tra</button></div>
      <div id="dict-fb"></div>`);
    setTimeout(() => { const el = document.getElementById("dict-in"); if (el) el.focus(); }, 50);
  },
  sayDict(rate){ const x = this.dict.items[this.dict.i]; speak(rate > 1 ? (x.say || x.full) : x.full, rate); },
  checkDict(){
    const d = this.dict, x = d.items[d.i], v = (document.getElementById("dict-in").value || "").trim();
    if (!v) { toast("Hãy gõ câu bạn nghe được."); return; }
    const norm = s => expandSpeech(s).replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
    const ok = norm(v) === norm(x.full);
    if (ok) d.score++;
    document.getElementById("dict-fb").innerHTML = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}" style="margin-top:12px">${ok ? "✅ Chính xác!" : "❌ Chưa đúng."} Câu đầy đủ: <b>${esc(x.full)}</b><br>Nói nhanh: “${esc(x.fast)}” <span class="ipa-inline">${esc(x.ipaFast)}</span><br><span class="muted">${esc(x.note)}</span></div>
      <button class="btn" style="margin-top:12px" onclick="app.dict.i++;app.renderDictation()">${d.i + 1 < d.items.length ? "Câu tiếp ›" : "Xem kết quả"}</button>`;
    const inp = document.getElementById("dict-in"); if (inp) inp.disabled = true;
  },

  /* ================= NGỮ PHÁP ================= */
  grammarDone(){ return GRAMMAR.filter(g => GRAMMAR_LESSONS.every(l => this.progress["g-" + g.id + "-" + l.n])).length; },
  renderGrammar(){
    const lv = this.grammarLevel || "all";
    document.getElementById("grammar-filters").innerHTML = [["all","Tất cả"],["A1","A1"],["A2","A2"],["B1","B1"],["B2","B2"],["C1","C1"],["C2","C2"]]
      .map(([k,l]) => `<button class="chip ${lv===k?"active":""}" onclick="app.grammarLevel='${k}';app.renderGrammar()">${l}</button>`).join("");
    document.getElementById("grammar-grid").innerHTML = GRAMMAR.map((g, i) => {
      if (lv !== "all" && g.level !== lv) return "";
      const d = GRAMMAR_LESSONS.filter(l => this.progress["g-" + g.id + "-" + l.n]).length, best = this.progress["gscore:" + g.id];
      return `<div class="card ${d===GRAMMAR_LESSONS.length?"g-done":""}" onclick="app.openGrammar(${i})">
        <div><span class="tag">${g.level}</span>${best != null ? `<span class="tag">Bài tập: ${best}%</span>` : ""}</div>
        <h3>${esc(g.title)}</h3><p style="margin-bottom:6px"><i>${esc(g.en)}</i></p><p>${esc(g.summary)}</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(d/GRAMMAR_LESSONS.length*100)}%"></div></div>
        <div class="progress-text">${d}/${GRAMMAR_LESSONS.length} bài</div></div>`;
    }).join("");
  },
  openGrammar(i){
    this.cur = { kind:"grammar", data: GRAMMAR[i] };
    const first = GRAMMAR_LESSONS.findIndex(l => !this.progress["g-" + GRAMMAR[i].id + "-" + l.n]);
    this.lessonIndex = first < 0 ? 0 : first; this.gx = null;
    document.getElementById("back-btn").onclick = () => this.show("grammar");
    this.openDetail(); this.setHash("grammar-" + GRAMMAR[i].id);
  },
  gHeader(g, l, sub){ return `<div class="lesson-header"><h2>${l.title}</h2></div><div class="lesson-meta"><span>📘 ${esc(g.title)}</span><span>${g.level}</span>${sub ? `<span>${sub}</span>` : ""}</div>`; },
  gr_theory(g, l){
    return this.gHeader(g, l) + `<div class="big-sym"><div class="how"><b>${esc(g.title)}</b> <i>(${esc(g.en)})</i><br>${esc(g.summary)}</div></div>
      <div class="lesson-content"><h4>Công thức</h4></div>
      <div class="code-block formula">${g.formula.map(f => `<div>${esc(f)}</div>`).join("")}</div>
      <div class="lesson-content"><h4>Cần nhớ</h4><ul>${g.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>
      ${this.completeBtn("g-" + g.id + "-1", "Đã hiểu, học tiếp")}`;
  },
  gr_examples(g, l){
    return this.gHeader(g, l) + `<div class="lesson-content"><h4>Ví dụ (bấm 🔊 để nghe)</h4></div>
      ${g.examples.map(([en, vi]) => `<div class="word-row"><div style="flex:1"><div class="sc-en" style="font-size:17px">${esc(en)}</div><div class="sent-vi">${esc(vi)}</div></div>
        <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(en))})">🔊 Nghe</button></div></div>`).join("")}
      <div class="lesson-content"><h4>Lỗi người Việt hay mắc</h4></div>
      ${g.mistakes.map(([w, r, why]) => `<div class="mistake"><div class="m-wrong">❌ ${esc(w)}</div><div class="m-right">✅ ${esc(r)}</div><div class="m-why">${esc(why)}</div></div>`).join("")}
      ${this.completeBtn("g-" + g.id + "-2")}`;
  },
  /* ---- Bài tập ---- */
  gx: null,
  gr_practice(g, l){
    if (!this.gx || this.gx.id !== g.id) this.gx = { id:g.id, res:{}, order:{}, shuffled:{} };
    const total = g.ex.length, answered = Object.keys(this.gx.res).length, right = Object.values(this.gx.res).filter(Boolean).length;
    const best = this.progress["gscore:" + g.id];
    return this.gHeader(g, l, `Đúng ≥ 80% để hoàn thành${best != null ? " · Cao nhất: " + best + "%" : ""}`) +
      g.ex.map((e, k) => this.gItem(g, e, k)).join("") +
      `<div class="quiz-card" id="gx-sum">${answered < total ? `Đã làm ${answered}/${total} câu · Đúng ${right}` :
        `<b>Kết quả: ${right}/${total} (${Math.round(right/total*100)}%)</b> ${right/total >= 0.8 ? "– Tốt lắm! ✅" : "– Xem lại lý thuyết rồi làm lại nhé."}`}
        <button class="btn outline small" style="margin-left:10px" onclick="app.gx=null;app.renderLesson()">Làm lại</button></div>`;
  },
  gItem(g, e, k){
    const done = k in this.gx.res, ok = this.gx.res[k];
    const label = { mc:"Chọn đáp án đúng", fill:"Điền vào chỗ trống", fix:"Sửa lỗi sai, viết lại cả câu", order:"Sắp xếp thành câu đúng" }[e.t];
    let body = "";
    if (e.t === "mc") {
      body = `<div class="options">${e.o.map((o, j) => `<div class="option ${done ? "locked" : ""} ${done && j === e.a ? "correct" : ""} ${done && this.gx.pick && this.gx.pick[k] === j && j !== e.a ? "wrong" : ""}" onclick="app.gCheck(${k}, ${j})">${esc(o)}</div>`).join("")}</div>`;
    } else if (e.t === "order") {
      if (!this.gx.shuffled[k]) { let w = shuffle(e.w); if (w.join(" ") === e.w.join(" ")) w = w.reverse(); this.gx.shuffled[k] = w; }
      const used = this.gx.order[k] || [];
      body = `<div class="order-line">${used.length ? used.map((wi, p) => `<button class="chip active" ${done ? "disabled" : ""} onclick="app.gOrder(${k}, ${p}, true)">${esc(this.gx.shuffled[k][wi])}</button>`).join("") : `<span class="muted">Bấm các từ bên dưới theo đúng thứ tự…</span>`}</div>
        <div class="order-pool">${this.gx.shuffled[k].map((w, wi) => used.includes(wi) ? "" : `<button class="chip" ${done ? "disabled" : ""} onclick="app.gOrder(${k}, ${wi})">${esc(w)}</button>`).join("")}</div>
        ${done ? "" : `<button class="btn small" onclick="app.gCheck(${k})" ${used.length === e.w.length ? "" : "disabled"}>Kiểm tra</button>`}`;
    } else {
      const val = (this.gx.val && this.gx.val[k]) || "";
      body = `<div class="g-input"><input id="gi-${k}" value="${esc(val)}" ${done ? "disabled" : ""} placeholder="${e.t === "fix" ? "Viết lại câu đúng…" : "Điền từ…"}" onkeydown="if(event.key==='Enter')app.gCheck(${k})">
        ${done ? "" : `<button class="btn small" onclick="app.gCheck(${k})">Kiểm tra</button>`}</div>`;
    }
    const fb = !done ? "" : `<div class="quiz-feedback ${ok ? "correct" : "wrong"}">${ok ? "✅ Đúng!" : "❌ Chưa đúng."} ${!ok || e.t !== "mc" ? `Đáp án: <b>${esc(e.t === "mc" ? e.o[e.a] : e.a[0])}</b>.` : ""} ${e.why ? esc(e.why) : ""}</div>`;
    return `<div class="quiz-card g-item"><div class="g-label">Câu ${k+1} · ${label}</div><div class="quiz-question">${e.t === "order" ? "" : esc(e.q)}</div>${body}${fb}</div>`;
  },
  gOrder(k, i, remove){
    const used = this.gx.order[k] = this.gx.order[k] || [];
    if (remove) used.splice(i, 1); else used.push(i);
    this.renderLesson();
  },
  gCheck(k, pick){
    const g = this.cur.data, e = g.ex[k]; let ok;
    if (e.t === "mc") { ok = pick === e.a; (this.gx.pick = this.gx.pick || {})[k] = pick; }
    else if (e.t === "order") { const s = (this.gx.order[k] || []).map(i => this.gx.shuffled[k][i]).join(" "); ok = e.a.some(a => gEq(a, s)); }
    else { const v = (document.getElementById("gi-" + k) || {}).value || ""; if (!v.trim()) { toast("Hãy nhập câu trả lời."); return; } (this.gx.val = this.gx.val || {})[k] = v; ok = e.a.some(a => gEq(a, v)); }
    this.gx.res[k] = ok;
    const total = g.ex.length;
    if (Object.keys(this.gx.res).length === total) {
      const pct = Math.round(Object.values(this.gx.res).filter(Boolean).length / total * 100);
      if (pct > (this.progress["gscore:" + g.id] || 0)) this.progress["gscore:" + g.id] = pct;
      if (pct >= 80 && !this.progress["g-" + g.id + "-3"]) { this.progress["g-" + g.id + "-3"] = true; toast("🎉 Hoàn thành bài tập!"); }
      saveProgress(this.progress); this.renderCourseSidebar();
    }
    this.renderLesson();
  },
  /* ---- Viết câu – AI sửa ---- */
  gr_write(g, l){
    const last = this.gw && this.gw.id === g.id ? this.gw : null;
    return this.gHeader(g, l) + `<div class="big-sym"><div class="how">✍️ <b>Đề bài:</b> ${esc(g.write)}</div></div>
      <textarea id="gw-text" class="g-text" placeholder="Viết câu tiếng Anh của bạn ở đây…">${last ? esc(last.text) : ""}</textarea>
      <div style="margin:8px 0 4px">
        ${caps.sample ? `<button class="btn" onclick="app.gWriteCheck()">🤖 AI chấm & sửa</button>` : ""}
        <button class="btn outline small" id="mic-gw" onclick="startRecording({id:'gw', word:'', kind:'fillText', target:'gw-text', ms:9000})">🎙 Nói thay vì gõ</button>
      </div><div class="live" id="live-gw"></div><div class="result" id="res-gw"></div>
      <div id="gw-out">${last && last.html ? last.html : ""}</div>
      ${caps.sample ? "" : `<div class="info">✍️ Viết xong, bạn tự so với các câu mẫu: ${g.examples.slice(0,2).map(x => "<i>" + esc(x[0]) + "</i>").join(" · ")}</div>`}
      ${this.completeBtn("g-" + g.id + "-4")}`;
  },
  async gWriteCheck(){
    const g = this.cur.data, text = (document.getElementById("gw-text").value || "").trim();
    if (!text) { toast("Hãy viết ít nhất một câu."); return; }
    if (!caps.sample) return;
    const out = document.getElementById("gw-out");
    out.innerHTML = `<div class="result show wait">🤖 AI đang chấm…</div>`;
    const prompt = `Bạn là giáo viên ngữ pháp tiếng Anh cho người Việt (trình độ ${g.level}).
Chủ điểm: ${g.title} (${g.en}). Đề bài: ${g.write}
Bài viết của học viên:
"""${text}"""
Chấm theo: đúng ngữ pháp, có dùng đúng chủ điểm "${g.en}", tự nhiên. Không chấm chính tả tên riêng.
Chỉ trả về JSON:
{"score": 0-100, "uses_target": true/false, "corrected": "toàn bộ bài đã sửa (giữ ý của học viên)", "errors": [{"wrong":"cụm sai","right":"cụm đúng","why_vi":"giải thích ngắn"}], "comment_vi": "1-2 câu nhận xét, khen điểm tốt", "better_vi": "1 gợi ý nâng cao (có thể để trống)"}`;
    try {
      let a;
      if (caps.sample.json) a = await caps.sample.json(prompt, { modelTier:"default", cache:false });
      else { const r = await caps.sample(prompt, { modelTier:"default", cache:false }); a = JSON.parse(r.text.replace(/^[^{]*/, "").replace(/[^}]*$/, "")); }
      const sc = Math.max(0, Math.min(100, parseInt(a.score) || 0)), pass = sc >= 70 && a.uses_target !== false;
      const html = `<div class="result show ${pass ? "ok" : "bad"}"><span class="score">${sc}/100</span> ${a.uses_target === false ? "· ⚠️ Chưa dùng đúng chủ điểm " + esc(g.en) : ""}<br>${esc(a.comment_vi || "")}</div>
        ${(a.errors || []).length ? `<div class="lesson-content"><h4>Lỗi cần sửa</h4></div>${a.errors.map(e => `<div class="mistake"><div class="m-wrong">❌ ${esc(e.wrong)}</div><div class="m-right">✅ ${esc(e.right)}</div><div class="m-why">${esc(e.why_vi || "")}</div></div>`).join("")}` : ""}
        ${a.corrected ? `<div class="lesson-content"><h4>Bài đã sửa</h4></div><div class="word-row"><div style="flex:1">${esc(a.corrected)}</div><div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(a.corrected))})">🔊</button></div></div>` : ""}
        ${a.better_vi ? `<div class="info">💡 ${esc(a.better_vi)}</div>` : ""}`;
      this.gw = { id:g.id, text, html };
      if (pass && !this.progress["g-" + g.id + "-4"]) { this.progress["g-" + g.id + "-4"] = true; saveProgress(this.progress); toast("🎉 Hoàn thành bài viết!"); }
      this.renderCourseSidebar(); this.renderLesson();
    } catch(e) {
      if (e && e.code === "not_granted") { caps.sample = null; setDot("dot-ai", false); }
      out.innerHTML = `<div class="result show bad">${e && e.code === "rate_limited" ? "AI đang bận, thử lại sau ít phút." : "Chưa kết nối được AI, thử lại nhé."}</div>`;
    }
  },
  startGrammarQuiz(){
    const pool = GRAMMAR.flatMap(g => g.ex.filter(e => e.t === "mc").map(e => ({ g, e })));
    const qs = shuffle(pool).slice(0, 10).map(({ g, e }) => ({ q:`<span class="tag">${esc(g.title)}</span><br>${esc(e.q)}`, html:true, options:e.o, answer:e.a, explain:esc(e.why || "") }));
    this.startQuiz({ title:"Quiz ngữ pháp tổng hợp", questions: qs });
  },

  ipa_sent(s, l){
    return this.header(s, l, "Đạt ≥ 70 điểm ở cả 2 câu để hoàn thành") + this.micNotice() + `
      <div class="info">Nghe câu mẫu, rồi bấm <b>🎙 Đọc</b> và đọc cả câu (máy tự dừng sau khoảng 9 giây hoặc khi bạn bấm ⏹). Từ <u>gạch chân</u> chứa âm <span class="ipa-inline">/${s.sym}/</span> và được tính điểm cao hơn.</div>
      ${s.sents.map((x, i) => `<div class="word-row sent-row">
        <div class="sent-text">${x.raw.replace(/\*([A-Za-z']+)/g, '<u>$1</u>')}</div>
        <div class="sent-vi">${esc(x.vi)}</div>
        ${this.progress["score:" + s.key + ":" + x.text] != null ? `<span class="tag">Cao nhất: ${this.progress["score:" + s.key + ":" + x.text]}</span>` : ""}
        <div class="actions">
          <button class="btn outline small" onclick="app.sayIdx(${i})">🔊 Nghe</button>
          <button class="btn outline small" onclick="app.sayIdx(${i}, true)">🐢 Chậm</button>
          <button class="btn small" id="mic-s${i}" onclick="app.mic('s',${i})">🎙 Đọc</button>
        </div>
        <div class="live" id="live-s${i}"></div><div class="result" id="res-s${i}"></div></div>`).join("")}
      ${this.completeBtn(s.key + "-6")}`;
  },
  sayIdx(i, slow){ speak(this.cur.data.sents[i].text, slow ? 0.6 : RATE); },

  /* ---- Giải thích khi micro / loa không chạy ---- */
  modal(title, html){
    document.getElementById("quiz-modal").classList.remove("hidden");
    document.getElementById("quiz-title").textContent = title;
    document.getElementById("quiz-body").innerHTML = html;
  },
  explainMic(reason){
    let why;
    if (reason === "denied") why = `Trang chưa được phép dùng micro. Bấm vào biểu tượng <b>🔒 ổ khóa</b> bên trái thanh địa chỉ → <b>Micro</b> → <b>Cho phép</b>, rồi tải lại trang.`;
    else if (reason === "network" && !ENV.srLikelyBroken) why = `Không kết nối được dịch vụ nhận dạng giọng nói của ${ENV.name}. Hãy kiểm tra Internet (tắt VPN/chặn quảng cáo nếu có) rồi thử lại.`;
    else if (reason === "network") why = `Bạn đang dùng <b>${ENV.name}</b>. Trình duyệt này có nút micro nhưng không có dịch vụ nhận dạng giọng nói của Google, nên máy không chuyển được giọng thành chữ. ${ENV.advice}`;
    else if (reason === "nomic") why = `Không tìm thấy micro. Hãy cắm tai nghe có micro hoặc kiểm tra micro trong cài đặt máy.`;
    else if (!CAN_EMBED) why = `Micro trong Claude chỉ chạy trên <b>Chrome (máy tính)</b> hoặc <b>ứng dụng Claude desktop</b>, khi bạn đã đăng nhập.`;
    else if (ENV.inApp) why = `Bạn đang mở link trong <b>${ENV.name}</b>. Trình duyệt này chặn micro và giọng đọc. Bấm <b>⋯</b> ở góc màn hình → <b>Mở bằng trình duyệt</b>. ${ENV.advice}`;
    else if (ENV.chromeIOS) why = `Chrome trên iPhone/iPad không hỗ trợ nhận dạng giọng nói. Hãy mở link bằng <b>Safari</b>.`;
    else why = `<b>${ENV.name}</b> không hỗ trợ nhận dạng giọng nói. ${ENV.advice}`;
    if (location.protocol === "file:") why += `<br><br>⚠️ Bạn đang mở file trực tiếp từ máy (file://). Hãy mở qua link https (Sổ ôn tập: haiduc0082998.github.io/Learning/#ilow) hoặc chạy <code>python -m http.server</code>.`;
    this.modal("Vì sao micro chưa chạy?", `<div class="notice" style="margin-top:0">${why}</div>
      <p style="font-size:14px;color:var(--text-muted)">Bạn vẫn học được: nghe mẫu, xem video, làm quiz và bấm “Đánh dấu hoàn thành” ở mỗi bài.</p>
      <button class="btn" onclick="app.deviceCheck()">🔧 Kiểm tra thiết bị</button><button class="btn outline" onclick="app.closeQuiz()">Đóng</button>`);
  },
  explainVoice(reason){
    if (this._voiceWarned) return; this._voiceWarned = true; setTimeout(() => this._voiceWarned = false, 8000);
    let why = reason === "none" ? `<b>${ENV.name}</b> không có chức năng đọc văn bản. ${ENV.advice}`
      : reason === "not-allowed" ? `Trình duyệt chặn âm thanh cho tới khi bạn bấm vào trang. Hãy bấm 🔊 thêm một lần nữa.`
      : `Máy chưa có <b>giọng đọc tiếng Anh</b>. ${ENV.ios ? "Vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh, tải một giọng." : "Trên Android: Cài đặt → Hệ thống → Ngôn ngữ → Chuyển văn bản thành giọng nói → chọn Google, tải gói Tiếng Anh. Trên Windows: Cài đặt → Thời gian & ngôn ngữ → Giọng nói → thêm giọng English (UK)."} Kiểm tra cả âm lượng và chế độ im lặng.`;
    if (ENV.inApp) why = `Bạn đang mở link trong <b>${ENV.name}</b>, nơi thường chặn âm thanh. Bấm <b>⋯</b> → <b>Mở bằng trình duyệt</b>. ${ENV.advice}`;
    this.modal("Vì sao không nghe được?", `<div class="notice" style="margin-top:0">${why}</div><button class="btn" onclick="app.deviceCheck()">🔧 Kiểm tra thiết bị</button><button class="btn outline" onclick="app.closeQuiz()">Đóng</button>`);
  },
  deviceCheck(){
    const en = loadVoices().filter(v => /^en/i.test(v.lang));
    const row = (ok, label, note) => `<div class="word-row"><span style="font-size:20px">${ok === true ? "✅" : ok === false ? "❌" : "⚠️"}</span><div style="flex:1"><b>${label}</b><div style="font-size:13px;color:var(--text-muted)">${note}</div></div></div>`;
    const micState = caps.dict ? true : !SR ? false : ENV.srLikelyBroken ? null : true;
    this.modal("Kiểm tra thiết bị", `
      ${row(true, "Trình duyệt: " + ENV.name, CAN_EMBED ? "Đang mở trên website" : "Đang mở trong Claude")}
      ${row(location.protocol === "https:" || location.hostname === "localhost" ? true : false, "Kết nối an toàn (HTTPS)", location.protocol === "https:" ? "OK" : "Micro chỉ chạy trên https:// hoặc localhost")}
      ${row(micState, "Nhận dạng giọng nói", caps.dict ? "Dùng dictation của Claude" : !SR ? "Không hỗ trợ. " + ENV.advice : ENV.srLikelyBroken ? "Có thể không chạy trên trình duyệt này. " + ENV.advice : "Có hỗ trợ")}
      ${row(caps.tts ? true : !window.speechSynthesis ? false : en.length ? true : null, "Giọng đọc tiếng Anh", caps.tts ? "Dùng giọng Claude" : !window.speechSynthesis ? "Không hỗ trợ" : en.length ? en.length + " giọng (" + esc((enVoice() || en[0]).name) + ")" : "Chưa thấy giọng tiếng Anh (có thể đang tải, bấm Thử loa)")}
      <div style="margin-top:14px">
        <button class="btn" onclick="speak('Hello! Welcome to ILOW.')">🔊 Thử loa</button>
        <button class="btn" id="mic-dev" onclick="startRecording({id:'dev', word:'hello', sym:'h', course:'', kind:'test'})">🎙 Thử micro: nói “hello”</button>
      </div>
      <div class="live" id="live-dev"></div><div class="result" id="res-dev"></div>`);
  },
  ipa_test(s, l){
    const best = this.progress["test:" + s.key];
    return this.header(s, l, "Đạt ≥ 80% để hoàn thành khóa") + `
      <div class="big-sym"><div class="s">/${s.sym}/</div><div class="how">5 câu hỏi: nhận diện từ có âm /${s.sym}/, nghe phân biệt cặp từ, và nhận biết nhóm âm.${best != null ? `<br><b>Điểm cao nhất: ${best}%</b>` : ""}</div></div>
      <button class="btn" onclick="app.startIPATest(${s.idx})">Bắt đầu kiểm tra</button>
      ${this.progress[s.key + "-5"] ? `<div style="margin-top:18px;color:var(--success);font-weight:600">✓ Đã qua bài kiểm tra</div>` : ""}`;
  },

  /* ---- Quiz generation ---- */
  qContains(s){
    const w = pick(s.words), others = shuffle(ALL_WORDS.filter(x => !hasSound(x.ipa, s.sym))).slice(0, 3);
    const opts = shuffle([w, ...others]);
    return { q:`Từ nào có âm <span class="ipa-inline"><b>/${s.sym}/</b></span>?`, html:true, options: opts.map(o => o.w), answer: opts.indexOf(w),
      explain: `“${w.w}” đọc là <span class="ipa-inline">${markIPA(w.ipa, s.sym)}</span>.` };
  },
  qWhichSym(s){
    const w = pick(s.words);
    const inWord = new Set(tokenize(w.ipa).filter(x => x.s).map(x => x.t));
    const pool = SYMBOLS.filter(x => !inWord.has(x));
    const near = s.contrast && !inWord.has(s.contrast) ? [s.contrast] : [];
    const distract = [...near, ...shuffle(pool.filter(x => !near.includes(x)))].slice(0, 3);
    const opts = shuffle([s.sym, ...distract]);
    return { q:`Từ “<b>${esc(w.w)}</b>” có âm nào dưới đây?`, html:true, say:w.w, options: opts.map(o => "/" + o + "/"), answer: opts.indexOf(s.sym), ipaOpts:true,
      explain: `“${w.w}” đọc là <span class="ipa-inline">${markIPA(w.ipa, s.sym)}</span>.` };
  },
  qPair(s){
    const p = pick(s.pairs), say = Math.random() < 0.5 ? p.a : p.b, opts = shuffle([p.a, p.b]);
    return { q:"Bấm 🔊 nghe, rồi chọn từ bạn nghe được:", say, hideWord:true, options: opts, answer: opts.indexOf(say), explain:`Từ được đọc là “${say}”.` };
  },
  qGroup(s){
    const keys = shuffle(Object.keys(GROUPS).filter(k => k !== s.group)).slice(0, 3), opts = shuffle([s.group, ...keys]);
    return { q:`Âm <span class="ipa-inline"><b>/${s.sym}/</b></span> thuộc nhóm nào?`, html:true, options: opts.map(k => GROUPS[k].vi), answer: opts.indexOf(s.group), explain: GROUP_NOTE[s.group] };
  },
  startIPATest(idx){
    const s = IPA[idx];
    const qs = [this.qContains(s), this.qWhichSym(s), s.pairs.length ? this.qPair(s) : this.qContains(s), this.qGroup(s), s.pairs.length ? this.qPair(s) : this.qWhichSym(s)];
    this.startQuiz({ title:`Kiểm tra /${s.sym}/`, questions: qs, onDone:(score, total) => {
      const pct = Math.round(score / total * 100), k = "test:" + s.key;
      if (pct > (this.progress[k] || 0)) this.progress[k] = pct;
      if (pct >= 80) this.progress[s.key + "-5"] = true;
      saveProgress(this.progress); this.renderCourseSidebar(); this.renderLesson();
    }});
  },
  startMixedQuiz(){
    const qs = shuffle(IPA).slice(0, 10).map(s => pick([this.qContains, this.qWhichSym, s.pairs.length ? this.qPair : this.qContains]).call(this, s));
    this.startQuiz({ title:"Kiểm tra nhanh IPA", questions: qs });
  },

  /* ---- Quiz modal ---- */
  renderPractice(){
    const grid = document.getElementById("practice-grid");
    const weak = this.weakList().length;
    const cards = [{ t:"🗣️ Kiểm tra nhanh IPA", d:"10 câu ngẫu nhiên từ 44 âm.", f:"app.startMixedQuiz()" },
      { t:`🔁 Ôn từ chưa đạt (${weak})`, d: weak ? "Luyện lại các từ bạn được dưới 70 điểm." : "Chưa có từ nào cần ôn.", f:"app.openReview()" },
      { t:"🗂️ Bảng IPA tổng hợp", d:"Xem cả 44 âm, bấm để nghe.", f:"app.show('chart')" },
      { t:"💬 Quiz xã giao", d:"8 câu: chọn câu đáp tự nhiên.", f:"app.startSocialQuiz()" },
      { t:"📘 Quiz ngữ pháp", d:"10 câu trộn từ 15 chủ điểm.", f:"app.startGrammarQuiz()" },
      { t:"🗺️ Lộ trình A1 → C2", d:"18 lộ trình, học tuần tự, lên cấp.", f:"app.show('roadmap')" },
      { t:"🎧 Luyện nghe", d:"18 bài nghe A1–C2 + chép chính tả.", f:"app.show('listen')" },
      { t:"🧭 Kiểm tra trình độ", d:"24 câu A1–C2, mở khóa đúng cấp.", f:"app.show('placement')" },
      { t:"🔤 Quiz ghép vần", d:"Chữ ghép, e câm, nguyên âm ghép.", f:"app.show('phonics')" },
      { t:"🧠 Ôn từ vựng hôm nay", d:"Ôn các từ đến hạn (lặp lại ngắt quãng).", f:"app.startReview()" },
      { t:"❓ Quiz từ vựng", d:"10 câu: nghĩa, nghe, chọn từ.", f:"app.startVocabQuiz()" },
      { t:"🎯 Quiz trọng âm", d:"Bấm vào âm tiết được nhấn.", f:"app.startStressQuiz()" },
      { t:"〽️ Quiz ngữ điệu", d:"Lên hay xuống giọng cuối câu?", f:"app.startIntonationQuiz()" },
      { t:"⚡ Nghe nói nhanh", d:"Nghe câu nói nhanh, chọn câu đầy đủ.", f:"app.startFastQuiz()" },
      { t:"✍️ Chép chính tả nói nhanh", d:"Nghe tốc độ thật, gõ lại câu đầy đủ.", f:"app.startDictation()" },
      ...Object.entries(GROUPS).map(([k,v]) => ({ t:`🔤 ${v.vi}`, d:`${IPA.filter(s=>s.group===k).length} âm · 8 câu`, f:`app.startGroupQuiz('${k}')` })),
      ...QUIZZES.map(q => ({ t:q.title, d:`${q.questions.length} questions`, f:`app.startQuiz(QUIZZES.find(x=>x.id==='${q.id}'))` }))];
    grid.innerHTML = cards.map(c => `<div class="card" onclick="${c.f}"><h3>${c.t}</h3><p>${c.d}</p><button class="btn small">Làm bài</button></div>`).join("");
  },
  startGroupQuiz(g){
    const ss = IPA.filter(s => s.group === g);
    const qs = Array.from({length:8}, () => { const s = pick(ss); return pick([this.qContains, this.qWhichSym, s.pairs.length ? this.qPair : this.qContains]).call(this, s); });
    this.startQuiz({ title:`Luyện tập: ${GROUPS[g].vi}`, questions: qs });
  },
  startQuiz(quiz){
    this.quiz = quiz; this.quizIndex = 0; this.quizScore = 0;
    document.getElementById("quiz-modal").classList.remove("hidden");
    this.renderQuizQuestion();
  },
  quizSay(){ const q = this.quiz.questions[this.quizIndex]; if (typeof q.play === "function") return q.play(); if (q.sayLang) speakLang(q.sayLang[0], q.sayLang[1]); else speak(q.say, q.sayRate); },
  closeQuiz(){ document.getElementById("quiz-modal").classList.add("hidden"); },
  renderQuizQuestion(){
    const q = this.quiz.questions[this.quizIndex], n = this.quiz.questions.length;
    document.getElementById("quiz-title").textContent = `${this.quiz.title} – Câu ${this.quizIndex+1}/${n}`;
    const qText = q.html ? q.q : esc(q.q);
    document.getElementById("quiz-body").innerHTML = `
      <div class="quiz-question">${qText} ${q.say || q.sayLang || q.play ? `<button class="btn small" onclick="app.quizSay()">🔊 Nghe</button>` : ""}</div>
      ${q.type === "type" ? `<div class="type-answer"><input id="quiz-type" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.placeholder || "Gõ câu trả lời…")}" onkeydown="if(event.key==='Enter')app.answerQuiz(this.value)"><button class="btn" onclick="app.answerQuiz(document.getElementById('quiz-type').value)">Kiểm tra</button></div>`
        : `<div class="options">${q.options.map((o,i) => `<div class="option ${q.ipaOpts?"ipa-inline":""} ${q.big?"big-opt":""}" onclick="app.answerQuiz(${i})">${esc(o)}</div>`).join("")}</div>`}
      <div class="quiz-feedback" id="quiz-feedback"></div>
      <button class="btn hidden" id="quiz-next" style="margin-top:14px" onclick="app.nextQuizQuestion()">${this.quizIndex === n-1 ? "Xem kết quả" : "Câu tiếp ›"}</button>`;
    if (q.type === "type") { const inp = document.getElementById("quiz-type"); if (inp) setTimeout(() => inp.focus(), 50); if (q.autoSay && q.say) setTimeout(() => speak(q.say), 250); }
    if ((q.sayLang || q.play) && q.autoSay !== false && !q.type) setTimeout(() => this.quizSay(), 250);
  },
  answerQuiz(sel){
    const q = this.quiz.questions[this.quizIndex], opts = document.querySelectorAll("#quiz-body .option");
    if (q.type === "type") {
      const inp = document.getElementById("quiz-type"); if (inp && inp.disabled) return;
      const norm = x => String(x || "").normalize("NFKC").toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}'\/.,+\- −]/gu, "").replace(/−/g, "-").replace(/\s+/g, " ").trim().replace(/[.,]$/, "");
      const tight = x => norm(x).replace(/\s+/g, "").replace(/,/g, ".");
      const ok = q.accept.some(a => norm(a) === norm(sel) || tight(a) === tight(sel));
      if (ok) this.quizScore++;
      if (inp) { inp.disabled = true; inp.classList.add(ok ? "ok" : "bad"); }
      const fb = document.getElementById("quiz-feedback");
      fb.className = "quiz-feedback " + (ok ? "correct" : "wrong");
      fb.innerHTML = (ok ? "✅ Đúng! " : `❌ Đáp án: <b>${esc(q.accept[0])}</b>. `) + (q.explain || "");
      document.getElementById("quiz-next").classList.remove("hidden");
      return;
    }
    opts.forEach((o,i) => { o.classList.add("locked"); if (i === q.answer) o.classList.add("correct"); else if (i === sel) o.classList.add("wrong"); });
    const ok = sel === q.answer; if (ok) this.quizScore++;
    const fb = document.getElementById("quiz-feedback");
    fb.className = "quiz-feedback " + (ok ? "correct" : "wrong");
    fb.innerHTML = (ok ? "✅ Đúng! " : "❌ Chưa đúng. ") + (q.explain || "");
    document.getElementById("quiz-next").classList.remove("hidden");
  },
  nextQuizQuestion(){
    this.quizIndex++;
    const n = this.quiz.questions.length;
    if (this.quizIndex < n) { this.renderQuizQuestion(); return; }
    const pct = Math.round(this.quizScore / n * 100);
    document.getElementById("quiz-title").textContent = "Kết quả";
    document.getElementById("quiz-body").innerHTML = `<div class="quiz-card" style="text-align:center">
      <div style="font-size:40px;font-weight:700;color:var(--primary)">${this.quizScore}/${n}</div>
      <div style="color:var(--text-muted);margin:6px 0 14px">${pct}% ${pct >= 80 ? "– Xuất sắc! 🎉" : pct >= 50 ? "– Khá, luyện thêm nhé." : "– Hãy ôn lại bài nhé."}</div>
      <button class="btn" onclick="app.closeQuiz()">Đóng</button></div>`;
    if (this.quiz.onDone) this.quiz.onDone(this.quizScore, n);
  },

  /* ---- Progress ---- */
  renderProgress(){
    let total = 0, done = 0;
    COURSES.forEach(c => c.lessons.forEach(l => { total++; if (this.progress[l.id]) done++; }));
    IPA.forEach(s => IPA_LESSONS.forEach(l => { total++; if (this.progress[s.key + "-" + l.n]) done++; }));
    const ipaFull = IPA.filter(s => this.ipaDone(s) === IPA_LESSONS.length).length;
    const scores = Object.entries(this.progress).filter(([k]) => k.startsWith("score:")).map(([,v]) => v);
    const avg = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0) / scores.length) : 0;
    document.getElementById("progress-dashboard").innerHTML = `
      <div class="stat-card"><div class="big">${ipaFull}/44</div><div class="label">Khóa IPA hoàn thành</div></div>
      <div class="stat-card"><div class="big">🔥 ${this.streak ? this.streak() : 0}</div><div class="label">Ngày học liên tiếp</div></div>
      <div class="stat-card"><div class="big">${this.vocabStats ? this.vocabStats().known : 0}/${typeof VOCAB_ALL !== "undefined" ? VOCAB_ALL.length : 0}</div><div class="label">Từ vựng đã thuộc</div></div>
      <div class="stat-card"><div class="big">${this.grammarDone()}/${GRAMMAR.length}</div><div class="label">Chủ điểm ngữ pháp</div></div>
      <div class="stat-card"><div class="big">${done}/${total}</div><div class="label">Bài IPA & khóa học</div></div>
      <div class="stat-card"><div class="big">${scores.length}</div><div class="label">Từ đã luyện nói</div></div>
      <div class="stat-card"><div class="big">${scores.length ? avg : "–"}</div><div class="label">Điểm phát âm TB</div></div>`;
    document.getElementById("progress-tools").innerHTML = `
      <button class="btn small" onclick="app.exportProgress()">💾 Sao lưu tiến độ</button>
      <label class="btn outline small" style="cursor:pointer">📂 Khôi phục từ file<input type="file" accept=".json,application/json" hidden onchange="app.importProgress(this)"></label>
      <button class="btn outline small" onclick="app.openReview()">🔁 Ôn từ chưa đạt (${this.weakList().length})</button>
      <button class="btn outline small" onclick="app.askReset()">🗑 Xóa tiến độ</button>`;
    document.getElementById("progress-ipa").innerHTML = IPA.map(s => this.ipaCard(s)).join("");
    document.getElementById("progress-courses").innerHTML = COURSES.map((c,i) => {
      const d = c.lessons.filter(l => this.progress[l.id]).length, p = Math.round(d / c.lessons.length * 100);
      return `<div class="card" onclick="app.openCourse(${i})"><h3>${c.icon} ${c.title}</h3><div class="progress-bar"><div class="progress-fill" style="width:${p}%"></div></div><div class="progress-text">${d}/${c.lessons.length} lessons (${p}%)</div></div>`;
    }).join("");
  },

  copyExample(btn){
    const code = btn.parentElement.querySelector("code").innerText;
    navigator.clipboard.writeText(code).then(() => { btn.textContent = "Copied"; setTimeout(() => btn.textContent = "Copy", 1200); }).catch(() => toast("Không copy được, hãy bôi đen để copy."));
  }
};

if (typeof FEATURES !== "undefined") { Object.assign(app, FEATURES); app.init(); if (app.initUpgrade) app.initUpgrade(); if (app.initKids) app.initKids(); if (app.initRoad) app.initRoad(); if (app.initDaily) app.initDaily(); if (app.initDict) app.initDict(); if (app.initExams) app.initExams(); if (app.initBadges) app.initBadges(); if (app.initTutor) app.initTutor(); if (app.initProfile) app.initProfile(); }
app.route();
(function envBanner(){
  if (!CAN_EMBED) return;
  let msg = "";
  if (ENV.inApp) msg = `Bạn đang mở trong ${ENV.name}: micro và giọng đọc thường bị chặn. Bấm ⋯ → <b>Mở bằng trình duyệt</b>.`;
  else if (!SR) msg = `${ENV.name} không hỗ trợ chấm phát âm bằng micro. ${ENV.advice}`;
  else if (ENV.srLikelyBroken) msg = `${ENV.name} có thể không chấm được phát âm. ${ENV.advice}`;
  if (location.protocol === "file:") msg = "Bạn đang mở file trực tiếp từ máy, micro sẽ không chạy. Hãy mở qua link https.";
  if (!msg) return;
  const b = document.createElement("div"); b.className = "env-banner";
  b.innerHTML = `⚠️ ${msg} <button onclick="app.deviceCheck()">Kiểm tra</button><button onclick="this.parentElement.remove()" aria-label="Đóng">×</button>`;
  ILOW_HOST().insertBefore(b, ILOW_HOST().firstChild);
})();
window.addEventListener("hashchange", () => { if (!window.ILOW_EMBED || /^#ilow(\/|$)/.test(location.hash)) app.route(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") app.closeQuiz(); });
(function(){ const b = document.getElementById("rate-btn"); if (b) b.textContent = RATE > 0.7 ? "🔊 Bình thường" : "🐢 Chậm"; })();
