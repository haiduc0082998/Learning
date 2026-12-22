/* ================= TỪ VỰNG · HỘI THOẠI · TRỌNG ÂM · MỤC TIÊU =================
 Các hàm dưới đây được gắn vào `app` (xem app.js: Object.assign(app, FEATURES)).
*/
function dayKey(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function addDays(key, n){ const [y,m,d] = key.split("-").map(Number); return dayKey(new Date(y, m-1, d + n)); }

/* ---- Nói theo hàng đợi, chờ nói xong (dùng cho hội thoại) ---- */
function speakAsync(text, voiceIdx, rate){
  return new Promise(resolve => {
    const done = () => resolve();
    if (caps.tts) {
      caps.tts.speak(text, { language:"en", rate: Math.max(0.7, Math.min(1.5, rate || RATE)), voice: voiceIdx ? "glassy" : "buttery" }).then(done, () => browserSpeakAsync(text, voiceIdx, rate).then(done));
    } else browserSpeakAsync(text, voiceIdx, rate).then(done);
  });
}
function browserSpeakAsync(text, voiceIdx, rate){
  return new Promise(resolve => {
    const ss = window.speechSynthesis;
    if (!ss) { setTimeout(resolve, 600); return; }
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB"; u.rate = rate || RATE;
      const en = loadVoices().filter(v => /^en/i.test(v.lang));
      const v = voiceIdx ? (en.find(x => /male|Daniel|Arthur|George|Ryan/i.test(x.name) && !/female/i.test(x.name)) || en[1] || enVoice()) : enVoice();
      if (v) u.voice = v;
      u.pitch = voiceIdx ? 0.85 : 1.1;
      let fin = false; const end = () => { if (!fin) { fin = true; resolve(); } };
      u.onend = end; u.onerror = end;
      setTimeout(end, 1500 + text.length * 90 / (rate || RATE));
      if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(() => ss.speak(u), 120); } else ss.speak(u);
    } catch(e) { resolve(); }
  });
}

function plainSentence(s){ s = s.toLowerCase().replace(/\bi\b/g, "I").replace(/\bi'd\b/g, "I'd"); return s.charAt(0).toUpperCase() + s.slice(1); }

var FEATURES = {
  /* ================= XP · MỤC TIÊU · CHUỖI NGÀY ================= */
  init(){
    const self = this;
    // Cộng XP cho các hoạt động
    const _rs = recordScore;
    recordScore = function(t, score){ _rs(t, score); if (t.kind === "dialog") self.dlScored(score); if (t.kind !== "test") self.addXP(score >= 70 ? 5 : 1); };
    const _cl = this.completeLesson; this.completeLesson = function(id){ if (!this.progress[id]) this.addXP(10); _cl.call(this, id); };
    const _gc = this.gCheck; this.gCheck = function(k, p){ _gc.call(this, k, p); if (this.gx && this.gx.res[k]) this.addXP(2); };
    const _aq = this.answerQuiz; this.answerQuiz = function(sel){ const q = this.quiz.questions[this.quizIndex]; _aq.call(this, sel); if (sel === q.answer) this.addXP(2); };
    const _ap = this.answerPair; this.answerPair = function(k){ const ok = this.pq.qs[this.pq.i].answer === k; _ap.call(this, k); if (ok) this.addXP(1); };
    const _cd = this.checkDict; this.checkDict = function(){ const before = this.dict.score; _cd.call(this); if (this.dict.score > before) this.addXP(3); };
    this.renderXPBadge();
  },
  goal(){ return this.progress.goal || 30; },
  xpOn(key){ return this.progress["xp:" + key] || 0; },
  addXP(n){
    const k = "xp:" + dayKey(), before = this.progress[k] || 0, g = this.goal();
    this.progress[k] = before + n; saveProgress(this.progress);
    if (before < g && before + n >= g) toast(`🔥 Hoàn thành mục tiêu hôm nay! Chuỗi ${this.streak()} ngày`);
    this.renderXPBadge();
  },
  streak(){
    const g = this.goal(); let k = dayKey(), n = 0;
    if (this.xpOn(k) < g) k = addDays(k, -1);           // hôm nay chưa xong thì tính từ hôm qua
    while (this.xpOn(k) >= g) { n++; k = addDays(k, -1); }
    return n;
  },
  renderXPBadge(){
    const el = document.getElementById("xp-badge"); if (!el) return;
    const x = this.xpOn(dayKey()), g = this.goal();
    el.innerHTML = `🔥 ${this.streak()} <span class="muted">·</span> ${Math.min(x, 999)}/${g} XP`;
    el.classList.toggle("met", x >= g);
  },
  setGoal(n){ this.progress.goal = n; saveProgress(this.progress); this.renderXPBadge(); this.render_home(); toast(`Mục tiêu mới: ${n} XP mỗi ngày`); },

  /* ---- Trang chủ: bảng “Hôm nay” ---- */
  render_home(){
    const box = document.getElementById("today-panel"); if (!box) return;
    const today = dayKey(), x = this.xpOn(today), g = this.goal(), pct = Math.min(100, Math.round(x / g * 100)), st = this.streak();
    const days = Array.from({length:7}, (_, i) => addDays(today, i - 6));
    const maxX = Math.max(g, ...days.map(d => this.xpOn(d)));
    const wd = ["CN","T2","T3","T4","T5","T6","T7"];
    const due = this.srsDue().length;
    const nextIPA = IPA.find(s => this.ipaDone(s) < IPA_LESSONS.length) || IPA[0];
    const r = 34, c = 2 * Math.PI * r;
    const left = Math.max(0, g - x);
    const cp = document.getElementById("continue-panel"); if (cp && this.continueCard) cp.innerHTML = this.continueCard();
    if (this.refreshDaily) this.refreshDaily();
    if (this.advisorHTML) document.querySelectorAll("#home-section .advisor-box").forEach(b => b.innerHTML = this.advisorHTML());
    box.innerHTML = `
      <div class="today-grid">
        <div class="today-card goal-card">
          <svg viewBox="0 0 84 84" class="ring"><circle cx="42" cy="42" r="${r}" class="ring-bg"/><circle cx="42" cy="42" r="${r}" class="ring-fg" style="stroke-dasharray:${c};stroke-dashoffset:${c * (1 - pct/100)}"/></svg>
          <div class="ring-text"><b>${x}</b><span>/${g} XP</span></div>
          <div class="goal-info"><div class="big-line">${x >= g ? "🎉 Đã đạt mục tiêu hôm nay!" : `Còn <b>${left} XP</b> để đạt mục tiêu`}</div>
            <div class="muted" style="font-size:13px">${x >= g ? "Học thêm để giỏi hơn nữa nhé." : st ? `Học tiếp để giữ chuỗi 🔥 ${st} ngày!` : "Bắt đầu chuỗi ngày học của bạn hôm nay."}</div>
            <div style="margin-top:8px;font-size:13px">Mục tiêu: ${[10,20,30,50].map(n => `<button class="chip ${g===n?"active":""}" onclick="app.setGoal(${n})">${n}</button>`).join(" ")}</div></div>
        </div>
        <div class="today-card">
          <div class="streak-num">🔥 ${st}</div><div class="muted">ngày liên tiếp</div>
          <div class="bars">${days.map(d => { const v = this.xpOn(d), h = Math.round(v / maxX * 56); const dt = new Date(d); return `<div class="bar-col" title="${d}: ${v} XP"><div class="bar ${v >= g ? "met" : ""}" style="height:${Math.max(3, h)}px"></div><span>${d === today ? "Nay" : wd[dt.getDay()]}</span></div>`; }).join("")}</div>
        </div>
        <div class="today-card next-card">
          <b>Gợi ý hôm nay</b>
          <button class="btn small ${due ? "" : "outline"}" onclick="app.startReview()">🧠 Ôn từ vựng ${due ? `(${due} từ đến hạn)` : "(chưa có từ đến hạn)"}</button>
          <button class="btn small outline" onclick="app.openIPA(${nextIPA.idx})">🗣️ Học tiếp âm /${nextIPA.sym}/</button>
          <button class="btn small outline" onclick="app.show('dialog')">🎭 Đóng vai một hội thoại</button>
          <div class="muted" style="font-size:12px;margin-top:4px">XP: hoàn thành bài +10, đọc đạt ≥70 điểm +5, trả lời đúng +2, ôn 1 từ +1.</div>
        </div>
      </div>`;
  },

  /* ================= TỪ VỰNG ================= */
  srs(w){ return this.progress["srs:" + w] || null; },
  allWords(){
    let all = typeof LISTEN_WORDS !== "undefined" ? VOCAB_ALL.concat(LISTEN_WORDS.filter(w => !VOCAB_ALL.some(v => v.w === w.w))) : VOCAB_ALL;
    if (this.myWords) { const mine = this.myWords().filter(m => !all.some(v => v.w.toLowerCase() === m.w.toLowerCase())); if (mine.length) all = all.concat(mine); }
    return all;
  },
  srsDue(){ const t = dayKey(); return this.allWords().filter(v => { const s = this.srs(v.w); return s && s.d <= t; }); },
  vocabStats(topic){
    const list = topic ? VOCAB.find(x => x.id === topic).list : VOCAB_ALL;
    const seen = list.filter(v => this.srs(v.w)).length, known = list.filter(v => (this.srs(v.w) || {}).b >= 3).length;
    return { total: list.length, seen, known };
  },
  render_vocab(){
    const lv = this.vocabLevel || "all", topics = VOCAB.filter(t => lv === "all" || t.level === lv).sort((a, b) => CEFR.indexOf(a.level) - CEFR.indexOf(b.level));
    const words = topics.flatMap(t => t.list), seen = words.filter(v => this.srs(v.w)).length, known = words.filter(v => (this.srs(v.w) || {}).b >= 3).length, due = this.srsDue().length;
    document.getElementById("vocab-top").innerHTML = `
      <div class="daily-slot">${this.dailyHTML ? this.dailyHTML() : ""}</div>
      <div class="dashboard" style="margin:16px 0">
        <div class="stat-card"><div class="big">${known}/${words.length}</div><div class="label">Từ đã thuộc ${lv === "all" ? "" : "cấp " + lv} (ôn đúng ≥ 3 lần)</div></div>
        <div class="stat-card"><div class="big">${seen}</div><div class="label">Từ đã học</div></div>
        <div class="stat-card"><div class="big">${due}</div><div class="label">Từ đến hạn ôn hôm nay</div><button class="btn small" style="margin-top:8px" onclick="app.startReview()" ${due ? "" : "disabled"}>🧠 Ôn ngay</button></div>
      </div>
      <div class="vocab-search"><div style="display:flex;gap:8px"><input id="vocab-q" placeholder="🔍 Tra từ: gõ tiếng Anh hoặc tiếng Việt, Enter để tra từ điển…" oninput="app.vocabSearch(this.value)" onkeydown="if(event.key==='Enter'&&this.value.trim())app.openDict(this.value.trim())">
        <button class="btn outline" onclick="app.show('dict')">📚 Kho từ điển</button><button class="btn outline" onclick="app.myWordsList()">⭐ Từ của tôi (${this.myWords ? this.myWords().length : 0})</button></div><div id="vocab-search-res"></div></div>
      <div class="chips" style="margin-bottom:14px">${[["all","Tất cả"], ...CEFR.map(L => [L, L])].map(([k, t]) => {
        const n = VOCAB.filter(x => k === "all" || x.level === k).reduce((a, x) => a + x.list.length, 0);
        return `<button class="chip ${lv === k ? "active" : ""}" onclick="app.vocabLevel='${k}';app.render_vocab()">${t} <small>${n}</small></button>`; }).join("")}</div>`;
    document.getElementById("vocab-grid").innerHTML = topics.map(t => {
      const s = this.vocabStats(t.id), pct = Math.round(s.known / s.total * 100);
      return `<div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start"><div style="font-size:30px;margin-bottom:6px">${t.icon}</div><span class="tag">${t.level}</span></div><h3>${esc(t.title)}</h3>
        <p>${t.list.slice(0, 4).map(v => esc(v.w)).join(", ")}…</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="progress-text">Thuộc ${s.known}/${s.total} · đã học ${s.seen}</div>
        <div style="margin-top:10px"><button class="btn small" onclick="app.startFlash('${t.id}')">🃏 Học thẻ</button><button class="btn small outline" onclick="app.vocabList('${t.id}')">📋 Danh sách</button><button class="btn small outline" onclick="app.startVocabQuiz('${t.id}')">❓ Quiz</button></div></div>`;
    }).join("");
  },
  vocabList(id){
    const t = VOCAB.find(x => x.id === id);
    this.modal(`${t.icon} ${t.title}`, t.list.map((v, i) => `<div class="word-row" style="align-items:flex-start">
      <span class="wimg wimg-thumb" data-mini="1" data-w="${esc(v.w)}" data-pos="${esc(v.pos || "")}"></span><div style="flex:1"><b style="font-size:17px">${esc(v.w)}</b> <span class="ipa-inline muted">${esc(v.ipa)}</span> <span class="tag">${esc(v.pos)}</span>
        ${(this.srs(v.w) || {}).b >= 3 ? `<span class="tag" style="background:var(--success-bg);color:var(--success)">Đã thuộc</span>` : ""}
        <div>${esc(v.vi)}</div><div class="sent-vi"><i>${esc(v.ex)}</i> – ${esc(v.exVi)}</div></div>
      <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(v.w))})">🔊</button><button class="btn outline small" onclick="speak(${esc(JSON.stringify(v.ex))})">🔊 Câu</button><button class="btn outline small" onclick="app.openDict(${esc(JSON.stringify(v.w))})">📖</button></div></div>`).join(""));
  },
  startFlash(id){
    const t = VOCAB.find(x => x.id === id), today = dayKey();
    // ưu tiên: từ đến hạn → từ mới → từ đang học
    const due = t.list.filter(v => { const s = this.srs(v.w); return s && s.d <= today; });
    const fresh = t.list.filter(v => !this.srs(v.w));
    const rest = t.list.filter(v => { const s = this.srs(v.w); return s && s.d > today && s.b < 5; });
    const q = [...due, ...shuffle(fresh), ...rest].slice(0, 12);
    this.fc = { title:`${t.icon} ${t.title}`, queue:q, total:q.length, done:0, known:0, flipped:false };
    this.renderFlash();
  },
  startReview(){
    const q = shuffle(this.srsDue());
    if (!q.length) { toast("Chưa có từ nào đến hạn ôn. Hãy học thẻ mới!"); this.show("vocab"); return; }
    this.fc = { title:"🧠 Ôn tập hôm nay", queue:q, total:q.length, done:0, known:0, flipped:false };
    this.renderFlash();
  },
  renderFlash(){
    const f = this.fc;
    if (!f.queue.length) {
      if (f.onDone) { const cb = f.onDone; f.onDone = null; return cb(f); }
      this.modal("Xong lượt học thẻ 🎉", `<div class="quiz-card" style="text-align:center"><div style="font-size:40px;font-weight:700;color:var(--primary)">${f.known}/${f.done}</div>
        <p class="muted" style="margin:6px 0 14px">lần bấm “Nhớ rồi”. Từ chưa nhớ sẽ được nhắc lại sớm hơn.</p>
        <button class="btn" onclick="app.closeQuiz();app.show('vocab')">Về trang Từ vựng</button></div>`);
      return;
    }
    const v = f.queue[0], s = this.srs(v.w), box = s ? s.b : 0;
    this.modal(`${f.title} · ${f.done + 1}`, `
      <div class="flash ${f.flipped ? "flipped" : ""}">
        ${v.emoji ? `<div style="font-size:60px;line-height:1.1">${v.emoji}</div>` : ""}<div class="wimg wimg-flash" data-w="${esc(v.w)}" data-pos="${esc(v.pos || "")}"></div><div class="flash-word">${esc(v.w)}</div>
        <div class="ipa-inline muted" style="font-size:17px">${esc(v.ipa)} <span class="tag">${esc(v.pos)}</span></div>
        <div style="margin:10px 0"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(v.w))})">🔊 Nghe</button>
          <button class="btn outline small" id="mic-vc" onclick="startRecording({id:'vc', word:${esc(JSON.stringify(v.w))}, ipa:${esc(JSON.stringify(v.ipa))}, keys:[], sym:null, course:'vocab', kind:'vocab', vocabWord:true, sentence:true, ms:4000})">🎙 Đọc</button>
          <button class="btn outline small" onclick="app.openDict(${esc(JSON.stringify(v.w))}, 'flash')">📖 Từ điển</button></div>
        <div class="live" id="live-vc"></div><div class="result" id="res-vc"></div>
        ${f.flipped ? `<div class="flash-back"><div class="flash-vi">${esc(v.vi)}</div>
          <div><i>${esc(v.ex)}</i> <button class="mini" onclick="speak(${esc(JSON.stringify(v.ex))})">🔊</button></div><div class="muted">${esc(v.exVi)}</div></div>` : ""}
      </div>
      <div class="flash-actions">${f.flipped
        ? `<button class="btn rec" onclick="app.rateFlash(false)">😕 Chưa nhớ</button><button class="btn" style="background:var(--success);border-color:var(--success)" onclick="app.rateFlash(true)">🙂 Nhớ rồi</button>`
        : `<button class="btn" onclick="app.fc.flipped=true;app.renderFlash()">Lật thẻ xem nghĩa</button>`}</div>
      <div class="muted" style="font-size:12px;text-align:center;margin-top:8px">Còn ${f.queue.length} thẻ · Hộp ${box}/5 ${box ? `· ôn lại sau ${SRS_DAYS[Math.min(5, box + 1)]} ngày nếu nhớ` : "· từ mới"}</div>`);
  },
  rateFlash(ok){
    const f = this.fc, v = f.queue.shift(), s = this.srs(v.w) || { b:0, d:dayKey() };
    if (ok) { s.b = Math.min(5, s.b + 1); s.d = addDays(dayKey(), SRS_DAYS[s.b]); f.known++; }
    else { s.b = 1; s.d = dayKey(); f.queue.push(v); }       // chưa nhớ: xem lại cuối lượt này
    this.progress["srs:" + v.w] = s; saveProgress(this.progress);
    f.done++; f.flipped = false; this.addXP(1);
    if (f.done > f.total * 3) f.queue = [];                     // chặn vòng lặp quá dài
    this.renderFlash();
  },
  startVocabQuiz(id){
    const list = id ? VOCAB.find(x => x.id === id).list : VOCAB_ALL;
    const qs = shuffle(list).slice(0, 10).map(v => {
      const others = shuffle(VOCAB_ALL.filter(o => o.w !== v.w && o.vi !== v.vi)).slice(0, 3);
      const kind = pick(["en", "vi", "listen"]);
      if (kind === "vi") { const opts = shuffle([v, ...others]); return { q:`Từ nào nghĩa là “<b>${esc(v.vi)}</b>”?`, html:true, options:opts.map(o => o.w), answer:opts.indexOf(v), explain:`${esc(v.w)} ${esc(v.ipa)}: ${esc(v.ex)}` }; }
      if (kind === "listen") { const opts = shuffle([v, ...others]); return { q:"Bấm 🔊 nghe rồi chọn từ bạn nghe được:", say:v.w, options:opts.map(o => o.w), answer:opts.indexOf(v), explain:`${esc(v.w)} ${esc(v.ipa)} = ${esc(v.vi)}` }; }
      const opts = shuffle([v, ...others]); return { q:`“<b>${esc(v.w)}</b>” <span class="ipa-inline muted">${esc(v.ipa)}</span> nghĩa là gì?`, html:true, say:v.w, options:opts.map(o => o.vi), answer:opts.indexOf(v), explain:esc(v.ex) + " – " + esc(v.exVi) };
    });
    this.startQuiz({ title:"Quiz từ vựng", questions: qs });
  },

  /* ================= HỘI THOẠI ================= */
  render_dialog(){
    document.getElementById("dialog-grid").innerHTML = DIALOGS.map((d, i) => {
      const best = this.progress["dlg:" + d.id];
      return `<div class="card" onclick="app.openDialog(${i})"><div style="font-size:30px;margin-bottom:6px">${d.icon}</div>
        <h3>${esc(d.title)}</h3><div><span class="tag">${d.level}</span><span class="tag">${d.lines.length} câu</span>${best != null ? `<span class="tag">Đóng vai: ${best} điểm</span>` : ""}</div>
        <p style="margin-top:8px"><i>“${esc(d.lines[0][1])}”</i></p></div>`;
    }).join("");
    document.getElementById("dialog-view").innerHTML = "";
    document.getElementById("dialog-grid").classList.remove("hidden");
  },
  openDialog(i){
    this.dl = { d: DIALOGS[i], idx: i, mode: "read", showVi: true, role: null, step: 0, scores: [] };
    document.getElementById("dialog-grid").classList.add("hidden");
    this.renderDialog(); window.scrollTo(0, 0);
  },
  renderDialog(){
    const { d, mode, showVi, role, step } = this.dl;
    const view = document.getElementById("dialog-view");
    const visible = mode === "role" ? d.lines.slice(0, step + 1) : d.lines;
    view.innerHTML = `<button class="btn outline small" onclick="app.stopDialog();app.render_dialog()">← Tất cả hội thoại</button>
      <h2 style="margin:14px 0 4px">${d.icon} ${esc(d.title)}</h2>
      <div class="lesson-meta"><span>${d.level}</span><span>${esc(d.roles[0])} (${esc(d.roleVi[0])}) ↔ ${esc(d.roles[1])} (${esc(d.roleVi[1])})</span></div>
      <div class="dl-tools">
        <button class="btn small" onclick="app.playDialog()">▶ Nghe cả bài</button>
        <button class="btn small outline" onclick="app.stopDialog()">⏹ Dừng</button>
        <button class="btn small ${role === 0 ? "" : "outline"}" onclick="app.startRole(0)">🎭 Đóng vai ${esc(d.roleVi[0])}</button>
        <button class="btn small ${role === 1 ? "" : "outline"}" onclick="app.startRole(1)">🎭 Đóng vai ${esc(d.roleVi[1])}</button>
        <label class="muted" style="font-size:13px;margin-left:6px"><input type="checkbox" ${showVi ? "checked" : ""} onchange="app.dl.showVi=this.checked;app.renderDialog()"> Hiện nghĩa tiếng Việt</label>
      </div>
      ${mode === "role" ? this.micNotice() : ""}
      <div class="dl-chat">${visible.map(([r, en, vi], k) => {
        const mine = mode === "role" && r === role, current = mode === "role" && k === step;
        return `<div class="dl-line side${r} ${mine ? "mine" : ""} ${current ? "current" : ""} ${this.dl.playing === k ? "playing" : ""}">
          <div class="dl-who">${esc(d.roles[r])}</div>
          <div class="dl-en">${esc(en)} <button class="mini" onclick="speak(${esc(JSON.stringify(en))})">🔊</button></div>
          ${showVi ? `<div class="dl-vi">${esc(vi)}</div>` : ""}
          ${mine ? `<div class="live" id="live-dl${k}"></div><div class="result" id="res-dl${k}"></div>` : ""}
          ${current && mine ? `<div style="margin-top:6px"><button class="btn small" id="mic-dl${k}" onclick="app.dlMic(${k})">🎙 Nói câu của bạn</button><button class="btn outline small" onclick="app.nextRole()">Tiếp ›</button></div>` : ""}
        </div>`; }).join("")}</div>
      ${mode === "role" && step >= d.lines.length ? this.roleSummary() : ""}
      <div class="lesson-content"><h4>Cụm từ quan trọng</h4></div>
      ${d.phrases.map(([en, vi]) => `<div class="word-row"><b>${esc(en)}</b><span class="muted">${esc(vi)}</span><div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(en.replace(/…/g, "")))})">🔊</button></div></div>`).join("")}`;
  },
  async playDialog(){
    this.stopDialog(); const token = this.dlToken = {};
    this.dl.mode = "read"; this.dl.role = null;
    for (let k = 0; k < this.dl.d.lines.length; k++) {
      if (this.dlToken !== token) return;
      this.dl.playing = k; this.renderDialog();
      const [r, en] = this.dl.d.lines[k];
      await speakAsync(en, r);
      await new Promise(res => setTimeout(res, 250));
    }
    this.dl.playing = null; if (this.dlToken === token) this.renderDialog();
  },
  stopDialog(){
    this.dlToken = null;
    try { if (caps.tts) caps.tts.stop(); } catch(e) {}
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch(e) {}
    if (this.dl) { this.dl.playing = null; }
  },
  startRole(r){
    this.stopDialog();
    Object.assign(this.dl, { mode:"role", role:r, step:0, scores:[] });
    this.advanceRole();
  },
  async advanceRole(){
    const token = this.dlToken = {};
    const dl = this.dl;
    while (dl.step < dl.d.lines.length && dl.d.lines[dl.step][0] !== dl.role) {
      this.renderDialog();
      dl.playing = dl.step; this.renderDialog();
      await speakAsync(dl.d.lines[dl.step][1], dl.d.lines[dl.step][0]);
      if (this.dlToken !== token) return;
      dl.playing = null; dl.step++;
      await new Promise(res => setTimeout(res, 200));
    }
    this.renderDialog();
    if (dl.step >= dl.d.lines.length) this.finishRole();
  },
  dlMic(k){
    const en = this.dl.d.lines[k][1];
    startRecording({ id:"dl" + k, word:en, keys:[], sym:null, course:"dialog", kind:"dialog", sentence:true, expand:true, ms:9000 });
  },
  dlScored(score){ if (this.dl && this.dl.mode === "role") this.dl.scores[this.dl.step] = score; },
  nextRole(){ this.dl.step++; return this.advanceRole(); },
  finishRole(){
    const sc = this.dl.scores.filter(x => x != null);
    if (!sc.length) return;
    const avg = Math.round(sc.reduce((a, b) => a + b, 0) / sc.length), k = "dlg:" + this.dl.d.id;
    if (avg > (this.progress[k] || 0)) { this.progress[k] = avg; saveProgress(this.progress); }
    this.addXP(10); this.renderDialog();
  },
  roleSummary(){
    const sc = this.dl.scores.filter(x => x != null);
    const avg = sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : null;
    return `<div class="quiz-card" style="text-align:center;margin-top:12px"><b>🎉 Xong hội thoại!</b> ${avg != null ? `Điểm trung bình các câu bạn nói: <b>${avg}/100</b>` : "Bạn có thể bấm 🎙 để máy chấm từng câu lần sau."}
      <div style="margin-top:8px"><button class="btn small" onclick="app.startRole(${1 - this.dl.role})">Đổi vai</button><button class="btn small outline" onclick="app.startRole(${this.dl.role})">Làm lại</button></div></div>`;
  },

  /* ================= TRỌNG ÂM & NGỮ ĐIỆU ================= */
  stressTab: "word",
  render_stress(){
    const tab = this.stressTab;
    document.getElementById("stress-tabs").innerHTML = [["word","🔤 Trọng âm từ"],["sentence","📢 Trọng âm câu"],["intonation","〽️ Ngữ điệu"]]
      .map(([k, l]) => `<button class="chip ${tab === k ? "active" : ""}" onclick="app.stressTab='${k}';app.render_stress()">${l}</button>`).join("");
    const body = document.getElementById("stress-body");
    if (tab === "word") {
      body.innerHTML = `<div class="info">Trọng âm là âm tiết được đọc <b>to hơn, dài hơn, cao hơn</b>. Nhấn sai trọng âm, người nghe có thể không hiểu dù bạn phát âm đúng từng âm. Từ điển đánh dấu trọng âm bằng dấu <b class="ipa-inline">ˈ</b> đặt trước âm tiết được nhấn.</div>
        <div class="lesson-content"><h4>Quy tắc hay gặp</h4></div>
        <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${STRESS_RULES.map(r => `<div class="quiz-card" style="margin:0"><b>${esc(r.title)}</b><div class="muted" style="margin-top:4px">${esc(r.ex)}</div></div>`).join("")}</div>
        <div class="lesson-content"><h4>Luyện tập: bấm vào âm tiết được nhấn</h4></div>
        <button class="btn small" onclick="app.startStressQuiz()">🎯 Làm 10 câu</button>
        <div class="lesson-content"><h4>Danh sách từ (âm tiết <span class="st-on">IN ĐẬM</span> là âm được nhấn)</h4></div>
        <div class="st-list">${STRESS_WORDS.map(w => `<div class="st-word" onclick="speak(${esc(JSON.stringify(w.w.replace(/ \(.+\)/, "")))})" title="${esc(w.note)}">
          <div>${w.syl.map((s, i) => i === w.s ? `<span class="st-on">${esc(s.toUpperCase())}</span>` : `<span>${esc(s)}</span>`).join("·")}</div>
          <div class="ipa-inline muted" style="font-size:13px">${esc(w.ipa)}</div><div style="font-size:12px" class="muted">${esc(w.w)}</div></div>`).join("")}</div>`;
    } else if (tab === "sentence") {
      body.innerHTML = `<div class="info">Trong câu, người bản xứ chỉ nhấn <b>từ mang nghĩa</b> (danh từ, động từ chính, tính từ, trạng từ, từ để hỏi, từ phủ định). Các từ nhỏ như <i>a, the, to, of, and, can, is</i> đọc lướt rất nhẹ. Nhờ vậy tiếng Anh có nhịp “mạnh – nhẹ – mạnh”, khác hẳn tiếng Việt đọc đều từng chữ.</div>
        ${SENT_STRESS.map(([s, vi]) => `<div class="word-row"><div style="flex:1"><div class="ss">${s.split(" ").map(w => { const L = w.replace(/[^A-Za-zÉ]/g, ""); return L.length > 1 && L === L.toUpperCase() ? `<span class="st-on">${esc(w)}</span>` : `<span class="ss-weak">${esc(w)}</span>`; }).join(" ")}</div><div class="sent-vi">${esc(vi)}</div></div>
          <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(plainSentence(s)))})">🔊 Nghe</button></div></div>`).join("")}
        <div class="sc-note">💡 Mẹo: vỗ tay vào mỗi từ viết hoa khi đọc. Khoảng cách giữa các tiếng vỗ gần đều nhau, các từ nhỏ chen vào giữa thật nhanh.</div>`;
    } else {
      body.innerHTML = `<div class="info">Ngữ điệu là giọng <b>lên ↗</b> hay <b>xuống ↘</b> ở cuối câu. Nó cho người nghe biết bạn đang hỏi, đang kể, hay đã nói xong. Lưu ý: máy chấm giọng nói chỉ nhận ra chữ, không đo được độ cao giọng, nên phần này luyện bằng cách nghe và chọn.</div>
        ${INTONATION_RULES.map(r => `<div class="word-row"><div class="into-ico ${r.type}">${r.type === "up" ? "↗" : r.type === "down" ? "↘" : "↗↘"}</div><div style="flex:1"><b>${esc(r.title)}</b><div>${esc(r.ex)}</div>${r.why ? `<div class="sent-vi">${esc(r.why)}</div>` : ""}</div>
          <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(r.ex.split(" / ")[0].replace(/[↗↘]|\(.+?\)/g, "").trim()))})">🔊</button></div></div>`).join("")}
        <button class="btn" style="margin-top:10px" onclick="app.startIntonationQuiz()">🎯 Quiz: lên hay xuống giọng?</button>`;
    }
  },
  startStressQuiz(){
    this.sq = { list: shuffle(STRESS_WORDS).slice(0, 10), i: 0, score: 0, picked: null };
    this.renderStressQ();
  },
  renderStressQ(){
    const q = this.sq;
    if (q.i >= q.list.length) {
      const pct = Math.round(q.score / q.list.length * 100); if (pct > (this.progress.stressq || 0)) { this.progress.stressq = pct; saveProgress(this.progress); }
      this.modal("Kết quả trọng âm", `<div class="quiz-card" style="text-align:center"><div style="font-size:40px;font-weight:700;color:var(--primary)">${q.score}/${q.list.length}</div>
        <button class="btn" onclick="app.startStressQuiz()">Làm lại</button><button class="btn outline" onclick="app.closeQuiz()">Đóng</button></div>`);
      return;
    }
    const w = q.list[q.i], done = q.picked != null;
    this.modal(`Trọng âm – Câu ${q.i + 1}/${q.list.length}`, `<p>Âm tiết nào được nhấn trong từ <b>${esc(w.w)}</b>? <button class="btn outline small" onclick="speak(${esc(JSON.stringify(w.w.replace(/ \(.+\)/, "")))})">🔊 Nghe</button></p>
      <div class="st-pick">${w.syl.map((s, i) => `<button class="st-btn ${done && i === w.s ? "correct" : ""} ${done && i === q.picked && i !== w.s ? "wrong" : ""}" ${done ? "disabled" : ""} onclick="app.pickStress(${i})">${esc(s)}</button>`).join("")}</div>
      ${done ? `<div class="quiz-feedback ${q.picked === w.s ? "correct" : "wrong"}">${q.picked === w.s ? "✅ Đúng!" : "❌ Chưa đúng."} <span class="ipa-inline">${esc(w.ipa)}</span>: ${w.syl.map((s, i) => i === w.s ? s.toUpperCase() : s).join("·")}. ${esc(w.note)}</div>
        <button class="btn" style="margin-top:12px" onclick="app.sq.i++;app.sq.picked=null;app.renderStressQ()">Câu tiếp ›</button>` : ""}`);
  },
  pickStress(i){ const q = this.sq; q.picked = i; if (i === q.list[q.i].s) { q.score++; this.addXP(2); } this.renderStressQ(); speak(q.list[q.i].w.replace(/ \(.+\)/, "")); },
  startIntonationQuiz(){
    const qs = shuffle(INTONATION_QUIZ).slice(0, 8).map(([s, t, why]) => ({ q:`Cuối câu này lên hay xuống giọng?<br><b style="font-size:18px">${esc(s)}</b>`, html:true, say:s, options:["↗ Lên giọng","↘ Xuống giọng"], answer: t === "up" ? 0 : 1, explain:esc(why) }));
    this.startQuiz({ title:"Quiz ngữ điệu", questions: qs, onDone:(sc, n) => { const pct = Math.round(sc / n * 100); if (pct > (this.progress.intoq || 0)) { this.progress.intoq = pct; saveProgress(this.progress); } } });
  }
};
