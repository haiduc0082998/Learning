/* ================= NÂNG CẤP: chế độ tối · app (PWA) · xếp trình độ · lộ trình · chứng nhận · tài khoản ================= */

/* ---------- Chế độ tối: áp dụng sớm để không bị nháy ---------- */
(function(){
  let t = null; try { t = localStorage.getItem("ilow_theme"); } catch(e) {}
  if (!t) t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);
})();

/* ---------- Bài kiểm tra xếp trình độ ---------- */
var LEVELS = ["A1","A2","B1","B2"];
var LEVEL_INFO = {
  "Pre-A1":{ name:"Mới bắt đầu", desc:"Bạn nên bắt đầu từ ghép vần và các câu chào hỏi cơ bản." },
  A1:{ name:"Sơ cấp (A1)", desc:"Hiểu và dùng được câu rất đơn giản về bản thân, gia đình, mua sắm." },
  A2:{ name:"Tiền trung cấp (A2)", desc:"Giao tiếp được các tình huống quen thuộc: đi lại, ăn uống, công việc đơn giản." },
  B1:{ name:"Trung cấp (B1)", desc:"Xoay xở được hầu hết tình huống khi du lịch, kể chuyện, nêu ý kiến ngắn." },
  B2:{ name:"Trung cao cấp (B2)", desc:"Nói chuyện khá trôi chảy với người bản xứ, hiểu ý chính của nội dung phức tạp." }
};
var B2_QUESTIONS = [
  { q:"If I had studied harder, I ___ the exam.", o:["would pass","would have passed","will pass"], a:1, why:"Câu điều kiện loại 3: If + had V3, would have V3." },
  { q:"She asked me where I ___.", o:["live","lived","am living"], a:1, why:"Câu tường thuật: lùi thì live → lived." },
  { q:"The man ___ car was stolen called the police.", o:["who","whose","which"], a:1, why:"whose = của người đó (sở hữu)." },
  { q:"I'm not used to ___ up so early.", o:["get","getting","got"], a:1, why:"be used to + V-ing: quen với việc gì." },
  { q:"We need to come up ___ a better idea.", o:["with","for","to"], a:0, why:"come up with = nghĩ ra." },
  { q:"Hardly ___ arrived when it started to rain.", o:["we had","had we","we have"], a:1, why:"Đảo ngữ sau Hardly: Hardly had + S + V3." },
  { q:"He denied ___ the window.", o:["to break","breaking","broke"], a:1, why:"deny + V-ing." },
  { q:"By next year, she ___ here for ten years.", o:["will work","will have worked","works"], a:1, why:"Tương lai hoàn thành: by + mốc tương lai." }
];
var B1_WORDS = ["experience","appointment","recover","confident","schedule","reservation","souvenir","patient"];

/* ---------- Lộ trình theo trình độ ---------- */
function pCount(prefix, pred){ return Object.entries(app.progress).filter(([k, v]) => k.startsWith(prefix) && (!pred || pred(v, k))).length; }
var PATHS = {
  A1:[
    { t:"Ghép vần bước 1–4 (quiz ≥ 80%)", go:"phonics", c:() => [["letters","cvc","digraph","magic-e"].filter(id => (app.progress["phq:" + id] || 0) >= 80).length, 4] },
    { t:"Ngữ pháp A1: xong bài tập 6 chủ điểm", go:"grammar", c:() => [GRAMMAR.filter(g => g.level === "A1" && app.progress["g-" + g.id + "-3"]).length, GRAMMAR.filter(g => g.level === "A1").length] },
    { t:"Từ vựng: thuộc 20 từ", go:"vocab", c:() => [Math.min(20, app.vocabStats().known), 20] },
    { t:"Đọc đạt ≥ 70 điểm 10 câu xã giao", go:"social", c:() => [Math.min(10, pCount("score:social:", v => v >= 70)), 10] },
    { t:"Đóng vai 2 hội thoại", go:"dialog", c:() => [Math.min(2, pCount("dlg:")), 2] }
  ],
  A2:[
    { t:"Học xong 12 âm nguyên âm IPA (bài Luyện nói)", go:"ipa", c:() => [Math.min(12, IPA.filter(s => ["sv","lv","sc","di"].includes(s.group) && app.progress[s.key + "-3"]).length), 12] },
    { t:"Ngữ pháp A2: xong bài tập", go:"grammar", c:() => [GRAMMAR.filter(g => g.level === "A2" && app.progress["g-" + g.id + "-3"]).length, GRAMMAR.filter(g => g.level === "A2").length] },
    { t:"Từ vựng: thuộc 50 từ", go:"vocab", c:() => [Math.min(50, app.vocabStats().known), 50] },
    { t:"Nói nhanh: luyện 8 câu (≥ 70 điểm)", go:"fast", c:() => [Math.min(8, pCount("score:fast:", v => v >= 70)), 8] },
    { t:"Đóng vai 5 hội thoại", go:"dialog", c:() => [Math.min(5, pCount("dlg:")), 5] }
  ],
  B1:[
    { t:"Hoàn thành 30 khóa IPA", go:"ipa", c:() => [Math.min(30, IPA.filter(s => app.ipaDone(s) === IPA_LESSONS.length).length), 30] },
    { t:"Ngữ pháp B1: xong bài tập", go:"grammar", c:() => [GRAMMAR.filter(g => g.level === "B1" && app.progress["g-" + g.id + "-3"]).length, GRAMMAR.filter(g => g.level === "B1").length] },
    { t:"Viết câu theo mẫu: đạt 5 chủ điểm", go:"grammar", c:() => [Math.min(5, GRAMMAR.filter(g => app.progress["g-" + g.id + "-4"]).length), 5] },
    { t:"Từ vựng: thuộc 80 từ", go:"vocab", c:() => [Math.min(80, app.vocabStats().known), 80] },
    { t:"Đóng vai cả 8 hội thoại", go:"dialog", c:() => [Math.min(8, pCount("dlg:")), 8] }
  ],
  B2:[
    { t:"Hoàn thành cả 44 khóa IPA", go:"ipa", c:() => [IPA.filter(s => app.ipaDone(s) === IPA_LESSONS.length).length, 44] },
    { t:"Ngữ pháp: cả 15 chủ điểm xong 4 bài", go:"grammar", c:() => [app.grammarDone(), GRAMMAR.length] },
    { t:"Từ vựng: thuộc cả 96 từ", go:"vocab", c:() => [app.vocabStats().known, VOCAB_ALL.length] },
    { t:"Nói nhanh: 30 câu ≥ 70 điểm", go:"fast", c:() => [Math.min(30, pCount("score:fast:", v => v >= 70)), 30] },
    { t:"Đóng vai: cả 8 hội thoại đạt ≥ 80 điểm", go:"dialog", c:() => [DIALOGS.filter(d => (app.progress["dlg:" + d.id] || 0) >= 80).length, 8] }
  ]
};

function loadScript(src){ return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function weekKey(d){ d = d || new Date(); const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayKey(x); }
function snapData(s){ if (!s) return null; if (typeof s.data === "function") return s.data(); if (s.data && typeof s.data === "object") return s.data; return s; }
function snapList(s){ const arr = s && (s.docs || s.items || (Array.isArray(s) ? s : [])); return (arr || []).map(d => ({ id: d.id || (d.ref && d.ref.id), ...(snapData(d) || {}) })); }
function withTimeout(p, ms){ return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej({ code:"timeout" }), ms || 10000))]); }

// Gộp tiến độ của 2 máy: true thắng, số lấy lớn hơn, thẻ từ lấy hộp cao hơn, danh sách gộp lại
function mergeProgress(a, b){
  const out = Object.assign({}, a);
  for (const [k, v] of Object.entries(b || {})) {
    const cur = out[k];
    if (cur === undefined) out[k] = v;
    else if (typeof v === "boolean" || typeof cur === "boolean") out[k] = !!(cur || v);
    else if (typeof v === "number" && typeof cur === "number") out[k] = k === "goal" ? cur : Math.max(cur, v);
    else if (Array.isArray(v) && Array.isArray(cur)) out[k] = [...new Set([...cur, ...v])];
    else if (v && typeof v === "object" && "b" in v) out[k] = (v.b > (cur.b || 0) || (v.b === cur.b && v.d > cur.d)) ? v : cur;
  }
  return out;
}

var UPGRADE = {
  initUpgrade(){
    this.renderThemeBtn();
    this.initPWA();
    this.initCloud();
    const _show = this.show;
    this.show = function(sec){ _show.call(this, sec); document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("active", a.dataset.s === sec || (a.dataset.s === "learn" && !["portal","roadmap","practice","progress"].includes(sec)))); };
    const _aq = this.answerQuiz; this.answerQuiz = function(sel){ if (this.quiz && this.quiz.placement) this.placeAns[this.quizIndex] = sel; _aq.call(this, sel); };
    this.renderAccountBtn();
  },

  /* ---------- Chế độ tối ---------- */
  toggleTheme(){
    if (this.kidsOn && this.kidsOn()) { this.toggleKids(false); }
    const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("ilow_theme", t); } catch(e) {}
    this.renderThemeBtn();
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === "dark" ? "#111827" : "#6366f1";
  },
  renderThemeBtn(){ const b = document.getElementById("theme-btn"); if (b) b.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙"; },

  /* ---------- Menu đầy đủ (điện thoại) ---------- */
  openMenu(){
    const items = [["home","🏠","Trang chủ"],["kids","🧸","Góc trẻ em"],["roadmap","🗺️","Lộ trình A1 → C2"],["listen","🎧","Luyện nghe"],["placement","🧭","Kiểm tra trình độ"],["phonics","🔤","Ghép vần"],["ipa","🗣️","Khóa IPA (44 âm)"],["chart","🗂️","Bảng IPA"],
      ["stress","〽️","Trọng âm & ngữ điệu"],["fast","⚡","Nói nhanh"],["vocab","🃏","Từ vựng"],["dict","📚","Kho từ điển"],["exam","🎓","Luyện thi Cambridge"],["grammar","📘","Ngữ pháp"],["social","💬","Câu xã giao"],
      ["dialog","🎭","Hội thoại tình huống"],["courses","📚","Khóa học khác"],["practice","🎯","Luyện tập"],["progress","📈","Tiến độ"]];
    this.modal("Học gì hôm nay?", `<div class="menu-grid">${items.map(([s, i, t]) => `<button class="menu-item" onclick="app.closeQuiz();app.show('${s}')"><span>${i}</span>${t}</button>`).join("")}</div>
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn small outline" onclick="app.deviceCheck()">🔧 Kiểm tra micro & loa</button><button class="btn small outline" onclick="app.toggleTheme()">🌗 Đổi sáng / tối</button><button class="btn small outline" onclick="app.closeQuiz();app.toggleKids()">🧸 Bật/tắt chế độ trẻ em</button><button class="btn small outline" onclick="app.openAccount()">👤 Tài khoản</button></div>`);
  },

  /* ---------- Cài như app (PWA) ---------- */
  initPWA(){
    if (!CAN_EMBED || !("serviceWorker" in navigator) || !/^https:|^http:\/\/localhost/.test(location.href)) return;
    navigator.serviceWorker.register("sw.js").catch(() => {});
    window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); this.installEvt = e; this.renderInstallBtn(); });
    window.addEventListener("appinstalled", () => { this.installEvt = null; this.renderInstallBtn(); toast("Đã cài ILOW! Mở từ màn hình chính nhé."); });
    this.renderInstallBtn();
  },
  isStandalone(){ return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; },
  renderInstallBtn(){
    const b = document.getElementById("install-btn"); if (!b) return;
    const show = CAN_EMBED && !this.isStandalone() && (this.installEvt || ENV.ios);
    b.classList.toggle("hidden", !show);
  },
  async installApp(){
    if (this.installEvt) { this.installEvt.prompt(); try { await this.installEvt.userChoice; } catch(e) {} this.installEvt = null; this.renderInstallBtn(); return; }
    this.modal("📲 Cài ILOW lên điện thoại", ENV.ios
      ? `<ol style="padding-left:20px;line-height:1.9"><li>Mở trang này bằng <b>Safari</b>.</li><li>Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên ↑) ở dưới màn hình.</li><li>Chọn <b>Thêm vào MH chính</b> (Add to Home Screen) → <b>Thêm</b>.</li></ol>`
      : `<ol style="padding-left:20px;line-height:1.9"><li>Mở trang bằng <b>Chrome</b>.</li><li>Bấm <b>⋮</b> (góc trên bên phải).</li><li>Chọn <b>Cài đặt ứng dụng</b> / <b>Thêm vào màn hình chính</b>.</li></ol>`);
  },

  /* ---------- Kiểm tra xếp trình độ ---------- */
  render_placement(){
    const r = this.progress.placement;
    const lv = r ? r.level : null;
    let html = `<div class="place-hero"><div><h3>🧭 Bài kiểm tra xếp trình độ</h3>
      <p>24 câu, khoảng 10 phút: ngữ pháp, từ vựng và nghe, từ A1 đến B2. Làm xong, trang xếp trình độ và gợi ý lộ trình học phù hợp.</p>
      <button class="btn" onclick="app.startPlacement()">${r ? "Làm lại bài kiểm tra" : "Bắt đầu kiểm tra"}</button></div>
      ${r ? `<div class="lv-badge">${lv === "Pre-A1" ? "<small>Mới bắt đầu</small>" : lv}<span>${dayKey(new Date(r.at))}</span></div>` : ""}</div>`;
    if (r) {
      html += `<div class="dashboard" style="margin-top:16px">${Object.entries(r.skills).map(([k, v]) => `<div class="stat-card"><div class="big">${v[0]}/${v[1]}</div><div class="label">${{grammar:"Ngữ pháp",vocab:"Từ vựng",listen:"Nghe"}[k]}</div></div>`).join("")}
        <div class="stat-card"><div class="big">${LEVELS.map(L => `${L}: ${r.bands[L] || 0}/6`).join("<br>")}</div><div class="label">Điểm từng mức</div></div></div>
        <div class="info"><b>${LEVEL_INFO[lv].name}.</b> ${LEVEL_INFO[lv].desc}</div>`;
    }
    const target = r ? (lv === "Pre-A1" ? "A1" : lv === "B2" ? "B2" : LEVELS[Math.min(3, LEVELS.indexOf(lv) + 1)]) : (this.pathLevel || "A1");
    this.pathLevel = this.pathLevel || target;
    html += `<h3 style="margin:24px 0 10px">🗺️ Lộ trình học</h3>
      <div class="filters">${LEVELS.map(L => `<button class="chip ${this.pathLevel === L ? "active" : ""}" onclick="app.pathLevel='${L}';app.render_placement()">Lên ${L}${r && L === target ? " ⭐" : ""}</button>`).join("")}</div>
      ${this.pathHTML(this.pathLevel)}`;
    document.getElementById("placement-body").innerHTML = html;
  },
  pathHTML(L){
    const items = PATHS[L].map(it => { const [d, n] = it.c(); return { ...it, d, n, ok: d >= n }; });
    const done = items.filter(x => x.ok).length;
    return `<div class="path">${items.map((x, i) => `<div class="path-item ${x.ok ? "ok" : ""}">
        <div class="path-dot">${x.ok ? "✓" : i + 1}</div>
        <div style="flex:1"><b>${esc(x.t)}</b><div class="progress-bar"><div class="progress-fill" style="width:${Math.round(x.d / x.n * 100)}%"></div></div><div class="progress-text">${x.d}/${x.n}</div></div>
        <button class="btn small ${x.ok ? "outline" : ""}" onclick="app.show('${x.go}')">${x.ok ? "Ôn lại" : "Học"} ›</button></div>`).join("")}</div>
      <div class="quiz-card" style="margin-top:12px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <div style="flex:1">🏅 <b>Chứng nhận hoàn thành lộ trình ${L}</b><div class="muted" style="font-size:13px">${done}/${items.length} mục đã xong${done === items.length ? " – bạn đã đủ điều kiện!" : ""}</div></div>
        <button class="btn small" ${done === items.length ? "" : "disabled"} onclick="app.makeCert('path','${L}')">Nhận chứng nhận</button></div>`;
  },
  startPlacement(){
    const pickMc = (lv, n) => shuffle(GRAMMAR.filter(g => g.level === lv).flatMap(g => g.ex.filter(e => e.t === "mc").map(e => ({ e, g })))).slice(0, n)
      .map(({ e, g }) => ({ band:lv, skill:"grammar", q:esc(e.q), html:true, options:e.o, answer:e.a, explain:esc(e.why || "") + ` <span class="muted">(${esc(g.title)})</span>` }));
    const vocabQ = (pool, lv) => { const v = pick(pool); const others = shuffle(VOCAB_ALL.filter(o => o.w !== v.w && o.vi !== v.vi)).slice(0, 3); const opts = shuffle([v, ...others]);
      return { band:lv, skill:"vocab", q:`“<b>${esc(v.w)}</b>” nghĩa là gì?`, html:true, options:opts.map(o => o.vi), answer:opts.indexOf(v), explain:esc(v.ex) }; };
    const listenQ = (text, pool, lv) => { const others = shuffle(pool.filter(x => x !== text)).slice(0, 3); const opts = shuffle([text, ...others]);
      return { band:lv, skill:"listen", q:"Bấm 🔊 nghe, rồi chọn câu bạn nghe được:", say:text, options:opts, answer:opts.indexOf(text), explain:esc(text) }; };
    const easyWords = VOCAB.filter(t => ["family","food","home","feelings"].includes(t.id)).flatMap(t => t.list).filter(v => !B1_WORDS.includes(v.w));
    const midWords = VOCAB.filter(t => ["work","travel","shopping","health"].includes(t.id)).flatMap(t => t.list).filter(v => !B1_WORDS.includes(v.w));
    const hardWords = VOCAB_ALL.filter(v => B1_WORDS.includes(v.w));
    const socialTexts = SOCIAL_ITEMS.map(x => x.en);
    const dialogA = DIALOGS.filter(d => d.level !== "B1").flatMap(d => d.lines.map(l => l[1])).filter(s => s.length < 45);
    const dialogB = DIALOGS.flatMap(d => d.lines.map(l => l[1])).filter(s => s.length >= 45);
    const fastTexts = FAST_ITEMS.map(x => x.full);
    const qs = [
      ...pickMc("A1", 3), vocabQ(easyWords, "A1"), vocabQ(easyWords, "A1"), listenQ(pick(socialTexts), socialTexts, "A1"),
      ...pickMc("A2", 3), vocabQ(midWords, "A2"), listenQ(pick(dialogA), dialogA, "A2"), listenQ(pick(dialogA), dialogA, "A2"),
      ...pickMc("B1", 3), vocabQ(hardWords, "B1"), listenQ(pick(dialogB), dialogB, "B1"), { ...listenQ(pick(fastTexts), fastTexts, "B1"), sayRate:1.2 },
      ...shuffle(B2_QUESTIONS).slice(0, 6).map(x => ({ band:"B2", skill:"grammar", q:esc(x.q), html:true, options:x.o, answer:x.a, explain:esc(x.why) }))
    ];
    this.placeAns = [];
    this.startQuiz({ title:"Kiểm tra xếp trình độ", placement:true, questions: qs, onDone:() => this.finishPlacement(qs) });
  },
  finishPlacement(qs){
    const bands = {}, skills = { grammar:[0,0], vocab:[0,0], listen:[0,0] };
    qs.forEach((q, i) => { const ok = this.placeAns[i] === q.answer; bands[q.band] = (bands[q.band] || 0) + (ok ? 1 : 0); skills[q.skill][1]++; if (ok) skills[q.skill][0]++; });
    let level = "Pre-A1";
    for (const L of LEVELS) { if ((bands[L] || 0) >= 4) level = L; else break; }
    this.progress.placement = { level, bands, skills, at: Date.now() }; saveProgress(this.progress);
    this.pathLevel = level === "Pre-A1" ? "A1" : level === "B2" ? "B2" : LEVELS[Math.min(3, LEVELS.indexOf(level) + 1)];
    this.addXP(15);
    document.getElementById("quiz-body").innerHTML = `<div class="quiz-card" style="text-align:center">
      <div class="muted">Trình độ của bạn</div><div class="lv-badge big">${level === "Pre-A1" ? "<small>Mới bắt đầu</small>" : level}</div>
      <p style="margin:8px 0 14px"><b>${LEVEL_INFO[level].name}</b><br>${LEVEL_INFO[level].desc}</p>
      <button class="btn" onclick="app.closeQuiz();app.show('placement')">Xem lộ trình của tôi</button>
      <button class="btn outline" onclick="app.makeCert('placement','${level}')">🏅 Giấy chứng nhận</button></div>`;
    document.getElementById("quiz-title").textContent = "Kết quả xếp trình độ";
  },

  /* ---------- Chứng nhận ---------- */
  certName(){ return this.progress.displayName || ""; },
  makeCert(kind, L){
    const name = this.certName();
    this.modal("🏅 Giấy chứng nhận", `<p style="margin-bottom:8px">Nhập tên hiển thị trên giấy chứng nhận:</p>
      <div class="g-input"><input id="cert-name" value="${esc(name)}" placeholder="Họ và tên" maxlength="40"><button class="btn small" onclick="app.drawCert('${kind}','${L}')">Tạo</button></div><div id="cert-out" style="margin-top:12px"></div>`);
    if (name) this.drawCert(kind, L);
  },
  drawCert(kind, L){
    const name = (document.getElementById("cert-name").value || "").trim() || "ILOW Learner";
    this.progress.displayName = name; saveProgress(this.progress);
    const W = 1600, H = 1130, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#eef2ff"); g.addColorStop(1, "#fdf2f8"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#6366f1"; x.lineWidth = 14; x.strokeRect(40, 40, W - 80, H - 80);
    x.strokeStyle = "#ec4899"; x.lineWidth = 3; x.strokeRect(70, 70, W - 140, H - 140);
    x.textAlign = "center"; x.fillStyle = "#6366f1"; x.font = "bold 64px 'Be Vietnam Pro', sans-serif"; x.fillText("ILOW", W / 2, 190);
    x.fillStyle = "#0f172a"; x.font = "600 46px 'Be Vietnam Pro', sans-serif";
    x.fillText(kind === "placement" ? "GIẤY CHỨNG NHẬN TRÌNH ĐỘ" : "GIẤY CHỨNG NHẬN HOÀN THÀNH", W / 2, 300);
    x.fillStyle = "#64748b"; x.font = "32px 'Be Vietnam Pro', sans-serif"; x.fillText("Chứng nhận", W / 2, 390);
    x.fillStyle = "#be185d"; x.font = "bold 86px 'Be Vietnam Pro', serif"; x.fillText(name, W / 2, 500);
    x.fillStyle = "#0f172a"; x.font = "34px 'Be Vietnam Pro', sans-serif";
    x.fillText(kind === "placement" ? "đã hoàn thành bài kiểm tra xếp trình độ tiếng Anh, đạt trình độ" : "đã hoàn thành lộ trình học tiếng Anh ILOW cấp độ", W / 2, 600);
    const label = L === "Pre-A1" ? "Mới bắt đầu" : L;
    x.fillStyle = "#6366f1"; x.font = "bold 120px 'Be Vietnam Pro', sans-serif"; x.fillText(label, W / 2, 750);
    x.fillStyle = "#64748b"; x.font = "28px 'Be Vietnam Pro', sans-serif";
    x.fillText((LEVEL_INFO[L] || {}).name || "", W / 2, 800);
    const d = new Date(); x.fillText(`Ngày ${d.getDate()} tháng ${d.getMonth() + 1} năm ${d.getFullYear()}`, W / 2, 900);
    x.font = "italic 26px serif"; x.fillText("ILOW – Internet Learning Online Web", W / 2, 1000);
    const url = c.toDataURL("image/png");
    document.getElementById("cert-out").innerHTML = `<img src="${url}" alt="Giấy chứng nhận" style="width:100%;border-radius:8px;border:1px solid var(--border)">
      <div style="margin-top:8px">${CAN_EMBED ? `<a class="btn small" href="${url}" download="ILOW-chung-nhan-${label}.png">⬇ Tải ảnh PNG</a>` : `<span class="muted" style="font-size:13px">Nhấn giữ (điện thoại) hoặc chuột phải vào ảnh → Lưu ảnh.</span>`}</div>`;
    this.addXP(0);
  },

  /* ---------- Tài khoản & đồng bộ ---------- */
  async initCloud(){
    const _sp = saveProgress, self = this;
    saveProgress = function(p){ _sp(p); self.scheduleSync(); };
    if (!CAN_EMBED && window.claude && claude.use) {          // Trong Claude: dùng db + user của Claude
      try {
        const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
        if (!db || !user) return;
        const id = await user.id();
        this.cloud = { kind:"claude", db, user, id,
          pull: async () => { const s = await withTimeout(db.collection("data/users/" + id).doc("progress").get()); const d = snapData(s); return d && d.json ? JSON.parse(d.json) : null; },
          push: async (p, lb) => { await withTimeout(db.collection("data/users/" + id).doc("progress").set({ json: JSON.stringify(p), updated: Date.now() }));
                                   await withTimeout(db.doc("leaderboard/" + id).set(lb)); },
          board: async () => { const s = await withTimeout(db.collection("leaderboard").orderBy("weekXP", "desc").limit(30).get()); const rows = snapList(s);
                               const ids = rows.map(r => r.id); let ps = {}; try { ps = await user.profiles(ids); } catch(e) {}
                               return rows.map(r => ({ ...r, name: (ps[r.id] && ps[r.id].name) || "Người học", me: r.id === id })); }
        };
        this.cloudPull();
      } catch(e) {}
      return;
    }
    const cfg = window.ILOW_SUPABASE;
    if (CAN_EMBED && cfg && cfg.url && cfg.anonKey) {       // Trên website: Supabase
      try {
        await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2");
        const sb = window.supabase.createClient(cfg.url, cfg.anonKey);
        this.sb = sb;
        const uid = () => this.sbUser && this.sbUser.id;
        this.cloud = { kind:"supabase",
          pull: async () => { const { data, error } = await sb.from("progress").select("data").eq("user_id", uid()).maybeSingle(); if (error) throw error; return data ? data.data : null; },
          push: async (p, lb) => { let r = await sb.from("progress").upsert({ user_id: uid(), data: p, updated_at: new Date().toISOString() }); if (r.error) throw r.error;
                                   r = await sb.from("leaderboard").upsert({ user_id: uid(), display_name: lb.name, week: lb.week, week_xp: lb.weekXP, streak: lb.streak, updated_at: new Date().toISOString() }); if (r.error) throw r.error; },
          board: async () => { const { data, error } = await sb.from("leaderboard").select("user_id,display_name,week,week_xp,streak").eq("week", weekKey()).order("week_xp", { ascending:false }).limit(30); if (error) throw error;
                               return (data || []).map(r => ({ id:r.user_id, name:r.display_name || "Người học", weekXP:r.week_xp, streak:r.streak, week:r.week, me:r.user_id === uid() })); }
        };
        const { data } = await sb.auth.getSession(); this.sbUser = data.session ? data.session.user : null;
        sb.auth.onAuthStateChange((_e, s) => { const was = !!this.sbUser; this.sbUser = s ? s.user : null; this.renderAccountBtn(); if (this.sbUser && !was) this.cloudPull(); });
        if (this.sbUser) this.cloudPull();
        this.renderAccountBtn();
      } catch(e) { this.cloudErr = "Không tải được thư viện Supabase."; }
    }
  },
  cloudReady(){ return this.cloud && (this.cloud.kind === "claude" || this.sbUser); },
  weekXP(){ const w = weekKey(); let n = 0; for (let i = 0; i < 7; i++) n += this.xpOn(addDays(w, i)); return n; },
  async cloudPull(){
    if (!this.cloudReady()) return;
    this.syncState = "Đang đồng bộ…"; this.renderAccountBtn();
    try {
      const remote = await this.cloud.pull();
      if (remote) { this.progress = mergeProgress(this.progress, remote); try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress)); } catch(e) {} }
      await this.cloudPush();
      this.renderXPBadge(); const cur = (location.hash || "").slice(1) || "home"; if (this["render_" + cur]) this["render_" + cur]();
    } catch(e) { this.syncState = "Lỗi đồng bộ, sẽ thử lại."; this.renderAccountBtn(); }
  },
  scheduleSync(){ if (!this.cloudReady()) return; clearTimeout(this.syncT); this.syncT = setTimeout(() => this.cloudPush(), 4000); },
  async cloudPush(){
    if (!this.cloudReady() || this.pushing) { if (this.pushing) this.pushAgain = true; return; }
    this.pushing = true;
    try {
      await this.cloud.push(this.progress, { weekXP: this.weekXP(), streak: this.streak(), week: weekKey(), name: this.progress.displayName || "", updated: Date.now() });
      this.syncState = "Đã đồng bộ lúc " + new Date().toLocaleTimeString("vi-VN", { hour:"2-digit", minute:"2-digit" });
    } catch(e) { this.syncState = "Lỗi đồng bộ, sẽ thử lại."; }
    this.pushing = false; this.renderAccountBtn();
    if (this.pushAgain) { this.pushAgain = false; this.scheduleSync(); }
  },
  renderAccountBtn(){
    const b = document.getElementById("account-btn"); if (!b) return;
    const on = this.cloudReady();
    b.textContent = on ? "👤 ✓" : "👤";
    b.title = on ? (this.syncState || "Đã đăng nhập") : "Tài khoản & đồng bộ";
  },
  async openAccount(){
    let body = "";
    if (this.cloud && this.cloud.kind === "claude") {
      body = `<div class="result show ok">✅ Tiến độ đang đồng bộ với <b>tài khoản Claude</b> của bạn. Mở trang này trên máy khác (đăng nhập cùng tài khoản) là học tiếp được.</div>
        <p class="muted" style="font-size:13px;margin:8px 0">${esc(this.syncState || "")}</p>`;
    } else if (!CAN_EMBED) {
      body = `<div class="notice">Đồng bộ trong Claude cần bạn đăng nhập Claude và cho phép trang lưu dữ liệu. Hãy tải lại trang và bấm “Cho phép” khi được hỏi.</div>`;
    } else if (!window.ILOW_SUPABASE || !window.ILOW_SUPABASE.url) {
      body = `<div class="info">🔐 <b>Chưa bật đăng nhập trên website.</b> Tiến độ hiện lưu trên trình duyệt này (có thể <a href="#" onclick="app.closeQuiz();app.show('progress');return false" style="text-decoration:underline">sao lưu ra file</a>).</div>
        <p class="muted" style="font-size:13px">Dành cho chủ website: tạo dự án Supabase miễn phí, chạy file <code>supabase/schema.sql</code>, rồi điền URL và anon key vào <code>assets/js/config.js</code>. Xem README.</p>`;
    } else if (!this.sbUser) {
      body = `<div class="auth-tabs"><button class="chip ${this.authMode !== "up" ? "active" : ""}" onclick="app.authMode='in';app.openAccount()">Đăng nhập</button><button class="chip ${this.authMode === "up" ? "active" : ""}" onclick="app.authMode='up';app.openAccount()">Tạo tài khoản</button></div>
        <form onsubmit="event.preventDefault();app.doAuth(this)" class="auth-form">
          ${this.authMode === "up" ? `<input name="name" placeholder="Tên hiển thị (bảng xếp hạng)" maxlength="30" required>` : ""}
          <input name="email" type="email" placeholder="Email" required autocomplete="email">
          <input name="pw" type="password" placeholder="Mật khẩu (ít nhất 6 ký tự)" minlength="6" required autocomplete="${this.authMode === "up" ? "new-password" : "current-password"}">
          <button class="btn">${this.authMode === "up" ? "Tạo tài khoản" : "Đăng nhập"}</button></form>
        <div id="auth-msg"></div><p class="muted" style="font-size:12px">Đăng nhập để lưu tiến độ trên mạng, học trên nhiều máy và vào bảng xếp hạng tuần.</p>`;
    } else {
      body = `<div class="result show ok">✅ Đã đăng nhập: <b>${esc(this.sbUser.email || "")}</b></div>
        <div class="g-input" style="margin:10px 0"><input id="acc-name" value="${esc(this.progress.displayName || "")}" placeholder="Tên hiển thị" maxlength="30"><button class="btn small" onclick="app.saveName()">Lưu tên</button></div>
        <p class="muted" style="font-size:13px">${esc(this.syncState || "")}</p>
        <button class="btn small outline" onclick="app.sb.auth.signOut().then(()=>{app.closeQuiz();toast('Đã đăng xuất');})">Đăng xuất</button>`;
    }
    this.modal("👤 Tài khoản & bảng xếp hạng", body + `<div id="board"></div>`);
    if (this.cloudReady()) {
      if (this.cloud.kind === "claude") body += "";
      document.getElementById("board").innerHTML = `<p class="muted" style="margin-top:14px">Đang tải bảng xếp hạng…</p>`;
      try { await this.cloudPush(); const rows = (await this.cloud.board()).filter(r => r.week === weekKey()); this.renderBoard(rows); }
      catch(e) { document.getElementById("board").innerHTML = `<p class="muted" style="margin-top:14px">Chưa tải được bảng xếp hạng.</p>`; }
    }
  },
  renderBoard(rows){
    const el = document.getElementById("board"); if (!el) return;
    el.innerHTML = `<h4 style="margin:18px 0 8px">🏆 Bảng xếp hạng tuần này (XP)</h4>` + (rows.length ? `<div class="board">${rows.map((r, i) =>
      `<div class="board-row ${r.me ? "me" : ""}"><span class="rank">${["🥇","🥈","🥉"][i] || i + 1}</span><span class="nm"></span><span>🔥 ${r.streak || 0}</span><b>${r.weekXP || 0} XP</b></div>`).join("")}</div>` : `<p class="muted">Chưa có ai trong tuần này. Bạn là người đầu tiên!</p>`);
    el.querySelectorAll(".board-row .nm").forEach((n, i) => { n.textContent = (rows[i].name || "Người học") + (rows[i].me ? " (bạn)" : ""); });
  },
  async doAuth(f){
    const email = f.email.value.trim(), pw = f.pw.value, msg = document.getElementById("auth-msg");
    msg.innerHTML = `<p class="muted">Đang xử lý…</p>`;
    try {
      if (this.authMode === "up") {
        const { data, error } = await this.sb.auth.signUp({ email, password: pw }); if (error) throw error;
        this.progress.displayName = f.name.value.trim(); saveProgress(this.progress);
        msg.innerHTML = data.session ? `<div class="result show ok">🎉 Tạo tài khoản thành công!</div>` : `<div class="result show wait">📧 Kiểm tra email để xác nhận tài khoản, rồi quay lại đăng nhập.</div>`;
      } else {
        const { error } = await this.sb.auth.signInWithPassword({ email, password: pw }); if (error) throw error;
        msg.innerHTML = `<div class="result show ok">Đăng nhập thành công!</div>`; setTimeout(() => this.openAccount(), 600);
      }
    } catch(e) { msg.innerHTML = `<div class="result show bad">${esc(/Invalid login/i.test(e.message || "") ? "Sai email hoặc mật khẩu." : e.message || "Có lỗi, thử lại nhé.")}</div>`; }
  },
  saveName(){ const v = document.getElementById("acc-name").value.trim(); this.progress.displayName = v; saveProgress(this.progress); toast("Đã lưu tên"); }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, UPGRADE);
