/* ================= BUỔI HỌC MỖI NGÀY =================
 4 bước: 🧠 Ôn tập (từ đến hạn) → 🆕 Từ mới (5–50 từ, người dùng tự chọn) → 📘 Ngữ pháp → ✍️ Bài tập tổng hợp.
 Từ mới lấy theo lộ trình đang học: chủ đề của lộ trình hiện tại → cả cấp → cấp cao hơn → cấp thấp hơn.
*/
var DAILY_METHODS = {
  dailyN(){ return Math.min(50, Math.max(5, +this.progress.dailyN || 10)); },
  wordOrder(){
    const si = this.currentStage ? this.currentStage() : 0, s = CURRICULUM[si], li = CEFR.indexOf(s.level);
    const levels = [...CEFR.slice(li), ...CEFR.slice(0, li).reverse()];
    const first = stageTopics(s.level, s.n).flatMap(t => t.list);
    const rest = levels.flatMap(L => levelTopics(L).flatMap(t => t.list));
    const seen = new Set(), out = [];
    [...first, ...rest].forEach(v => { if (!seen.has(v.w)) { seen.add(v.w); out.push(v); } });
    return out;
  },
  findWord(w){ return this.allWords().find(v => v.w === w); },
  dayPlan(){
    const key = "day:" + dayKey(); let p = this.progress[key];
    if (!p || !Array.isArray(p.words)) {
      p = { words: this.wordOrder().filter(v => !this.srs(v.w)).slice(0, this.dailyN()).map(v => v.w), review:false, gdone:false, gscore:null, ex:null };
      p.grammar = this.pickDailyGrammar();
      this.progress[key] = p; saveProgress(this.progress);
    }
    return p;
  },
  savePlan(p){ this.progress["day:" + dayKey()] = p; saveProgress(this.progress); },
  pickDailyGrammar(){
    const si = this.currentStage ? this.currentStage() : 0, s = CURRICULUM[si];
    const own = s.lessons.filter(L => L.t === "grammar").map(L => L.id).find(id => !this.progress["g-" + id + "-3"]);
    if (own) return own;
    const lv = GRAMMAR.filter(g => g.level === s.level), pool = lv.length ? lv : GRAMMAR;
    const day = Math.floor(Date.now() / 864e5);
    return pool[day % pool.length].id;
  },
  setDailyN(n){
    n = Math.min(50, Math.max(5, Math.round(+n) || 10));
    this.progress.dailyN = n;
    const p = this.dayPlan(), learned = p.words.filter(w => this.srs(w));
    let words = learned.slice();
    if (words.length < n) { const extra = this.wordOrder().filter(v => !this.srs(v.w) && !words.includes(v.w)).slice(0, n - words.length).map(v => v.w); words = words.concat(extra); }
    p.words = words; this.savePlan(p);
    toast(`Mỗi ngày ${n} từ mới`); this.refreshDaily();
  },
  dailySteps(){
    const p = this.dayPlan(), due = this.srsDue().filter(v => !p.words.includes(v.w)).length;
    const learned = p.words.filter(w => this.srs(w)).length, g = GRAMMAR.find(x => x.id === p.grammar);
    return [
      { k:"review", icon:"🧠", title:"Ôn tập", sub: p.review || !due ? (p.review ? "Đã ôn xong" : "Không có từ đến hạn") : `${due} từ đến hạn ôn`, done: p.review || !due, go:() => this.dailyReview() },
      { k:"learn", icon:"🆕", title:`Học ${p.words.length} từ mới`, sub:`${learned}/${p.words.length} từ`, done: p.words.length > 0 && learned >= p.words.length, go:() => this.dailyLearn() },
      { k:"grammar", icon:"📘", title:"Ngữ pháp", sub: g ? `${g.title}${p.gscore != null ? " · " + p.gscore + "%" : ""}` : "", done: p.gdone, go:() => this.dailyGrammar() },
      { k:"ex", icon:"✍️", title:"Bài tập tổng hợp", sub: p.ex != null ? `Điểm ${p.ex}%` : "Từ mới + ngữ pháp hôm nay", done: p.ex != null, go:() => this.dailyExercise() }
    ];
  },
  dailyHTML(){
    const st = this.dailySteps(), d = st.filter(x => x.done).length, n = this.dailyN(), nextI = st.findIndex(x => !x.done);
    const opts = [5, 10, 15, 20, 30, 40, 50];
    return `<div class="daily-card">
      <div class="daily-head"><div><b style="font-size:18px">📅 Buổi học hôm nay</b> <span class="muted" style="font-size:13px">${d}/4 bước${d === 4 ? " · Hoàn thành! 🎉" : ""}</span></div>
        <label class="daily-n">Từ mới mỗi ngày:
          <select onchange="app.setDailyN(this.value)">${opts.map(o => `<option ${o === n ? "selected" : ""}>${o}</option>`).join("")}${opts.includes(n) ? "" : `<option selected>${n}</option>`}</select>
          <input type="number" min="5" max="50" value="${n}" onchange="app.setDailyN(this.value)" title="Tự nhập 5–50"></label></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${d * 25}%"></div></div>
      <div class="daily-steps">${st.map((x, i) => `<button class="daily-step ${x.done ? "ok" : ""} ${i === nextI ? "next" : ""}" onclick="app.dailyGo(${i})">
        <span class="ds-ico">${x.done ? "✅" : x.icon}</span><b>${i + 1}. ${esc(x.title)}</b><small>${esc(x.sub)}</small></button>`).join("")}</div>
      ${nextI >= 0 ? `<button class="btn" style="margin-top:10px" onclick="app.dailyGo(${nextI})">${d ? "Học tiếp" : "Bắt đầu buổi học"} ›</button>` : `<div class="muted" style="margin-top:8px">Mai quay lại nhé! Bạn có thể tăng số từ hoặc làm lại bài tập.</div>`}
    </div>`;
  },
  dailyGo(i){ this.dailySteps()[i].go(); },
  refreshDaily(){
    document.querySelectorAll(".daily-slot").forEach(el => el.innerHTML = this.dailyHTML());
  },
  dailyNext(msg){
    const st = this.dailySteps(), i = st.findIndex(x => !x.done);
    this.refreshDaily();
    if (i < 0) {
      const p = this.dayPlan();
      if (!p.finished) { p.finished = true; this.savePlan(p); this.addXP(20); if (typeof confetti === "function") confetti(60); }
      this.modal("🎉 Xong buổi học hôm nay!", `<div class="quiz-card" style="text-align:center"><p>Bạn đã ôn tập, học ${p.words.length} từ mới, học ngữ pháp và làm bài tập.</p>
        <p class="muted" style="margin:8px 0 14px">Điểm bài tập: <b>${p.ex}%</b> · +20 XP</p><button class="btn" onclick="app.closeQuiz();app.refreshDaily()">Đóng</button></div>`);
      return;
    }
    this.modal(msg || "Xong bước này 👍", `<div class="quiz-card" style="text-align:center"><p style="margin-bottom:14px">Bước tiếp theo: <b>${st[i].icon} ${esc(st[i].title)}</b></p>
      <button class="btn" onclick="app.dailyGo(${i})">Tiếp tục ›</button> <button class="btn outline" onclick="app.closeQuiz()">Để sau</button></div>`);
  },

  /* ---- Bước 1: ôn tập ---- */
  dailyReview(){
    const p = this.dayPlan(), q = shuffle(this.srsDue().filter(v => !p.words.includes(v.w)));
    if (!q.length) { p.review = true; this.savePlan(p); return this.dailyNext("Không có từ cần ôn 👍"); }
    this.fc = { title:"🧠 Ôn tập hôm nay", queue:q, total:q.length, done:0, known:0, flipped:false, onDone:() => { p.review = true; this.savePlan(p); this.dailyNext(`Đã ôn ${q.length} từ 👏`); } };
    this.renderFlash();
  },
  /* ---- Bước 2: từ mới ---- */
  dailyLearn(){
    const p = this.dayPlan(), list = p.words.map(w => this.findWord(w)).filter(Boolean);
    if (!list.length) { toast("Bạn đã học hết kho từ! 🎉"); return; }
    const q = [...list.filter(v => !this.srs(v.w)), ...list.filter(v => this.srs(v.w))];
    this.fc = { title:"🆕 Từ mới hôm nay", queue:q, total:q.length, done:0, known:0, flipped:false, onDone:() => this.dailyNext(`Đã học ${list.length} từ mới 🎉`) };
    this.renderFlash();
  },
  /* ---- Bước 3: ngữ pháp ---- */
  dailyGrammar(){
    const p = this.dayPlan(), g = GRAMMAR.find(x => x.id === p.grammar), gi = GRAMMAR.indexOf(g);
    this.modal(`📘 ${g.title} (${g.en} · ${g.level})`, `
      <div class="info">${esc(g.summary)}</div>
      <div class="code-block formula" style="margin:10px 0">${g.formula.map(f => `<div>${esc(f)}</div>`).join("")}</div>
      <ul style="margin:0 0 6px 18px;line-height:1.6">${g.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
      <div style="margin:10px 0">${g.examples.slice(0, 4).map(([en, vi]) => `<div class="word-row"><div style="flex:1"><b>${esc(en)}</b><div class="muted">${esc(vi)}</div></div><button class="btn outline small" onclick="speak(${esc(JSON.stringify(en))})">🔊</button></div>`).join("")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" onclick="app.dailyGrammarQuiz()">✍️ Làm bài luyện</button>
        <button class="btn outline" onclick="app.closeQuiz();app.openGrammar(${gi})">📘 Học đầy đủ chủ điểm</button></div>`);
  },
  grammarQs(g, max){
    const mc = g.ex.filter(e => e.t === "mc").map(e => ({ q:`📘 ${esc(e.q)}`, html:true, options:e.o, answer:e.a, explain:esc(e.why || "") }));
    const fix = g.mistakes.map(([bad, good, why]) => { const o = shuffle([good, bad]); return { q:"📘 Câu nào <b>đúng</b>?", html:true, options:o, answer:o.indexOf(good), explain:esc(why) }; });
    const fill = g.ex.filter(e => e.t === "fill").map(e => { const right = e.a[0], wrong = shuffle(g.ex.filter(x => x.t === "fill" && x !== e).map(x => x.a[0]).filter(x => x !== right)).slice(0, 2);
      if (wrong.length < 1) return null; const o = shuffle([right, ...wrong]); return { q:`📘 Điền vào chỗ trống: ${esc(e.q)}`, html:true, options:o, answer:o.indexOf(right), explain:esc(e.why || "") }; }).filter(Boolean);
    return shuffle([...mc, ...fix, ...fill]).slice(0, max);
  },
  dailyGrammarQuiz(){
    const p = this.dayPlan(), g = GRAMMAR.find(x => x.id === p.grammar);
    this.startQuiz({ title:`📘 ${g.title}`, questions: this.grammarQs(g, 6), onDone:(sc, n) => {
      p.gscore = Math.max(p.gscore || 0, Math.round(sc / n * 100)); p.gdone = true; this.savePlan(p); this.addXP(5);
      setTimeout(() => this.dailyNext(`Ngữ pháp: ${sc}/${n} câu đúng`), 900);
    }});
  },
  /* ---- Bước 4: bài tập tổng hợp ---- */
  distractors(v, pool){
    pool = pool || this.allWords(); const out = [], used = new Set([v.w, v.vi]);
    for (const o of [...shuffle(pool.filter(o => o.pos === v.pos)), ...shuffle(pool)]) { if (out.length >= 3) break; if (!used.has(o.w) && !used.has(o.vi)) { out.push(o); used.add(o.w); used.add(o.vi); } }
    return out;
  },
  wordQs(list, max){
    const pool = this.allWords();
    return shuffle(list).slice(0, max).map((v, i) => {
      const others = [], used = new Set([v.w, v.vi]);
      for (const o of [...shuffle(pool.filter(o => o.pos === v.pos)), ...shuffle(pool)]) { if (others.length >= 3) break; if (!used.has(o.w) && !used.has(o.vi)) { others.push(o); used.add(o.w); used.add(o.vi); } }
      const kinds = ["en", "vi", "listen"];
      const re = new RegExp("\\b" + v.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (re.test(v.ex) && !v.w.includes("...")) kinds.push("blank", "blank");
      const kind = kinds[(i + Math.floor(Math.random() * kinds.length)) % kinds.length], opts = shuffle([v, ...others]);
      if (kind === "blank") return { q:`✍️ Điền từ: <i>${esc(v.ex.replace(re, "_____"))}</i><div class="muted" style="font-size:13px">${esc(v.exVi)}</div>`, html:true, options:opts.map(o => o.w), answer:opts.indexOf(v), explain:esc(v.ex), say:v.ex };
      if (kind === "vi") return { q:`🃏 Từ nào nghĩa là “<b>${esc(v.vi)}</b>”?`, html:true, options:opts.map(o => o.w), answer:opts.indexOf(v), explain:`${esc(v.w)} ${esc(v.ipa)}: ${esc(v.ex)}` };
      if (kind === "listen") return { q:"🔊 Nghe rồi chọn từ bạn nghe được:", say:v.w, options:opts.map(o => o.w), answer:opts.indexOf(v), explain:`${esc(v.w)} ${esc(v.ipa)} = ${esc(v.vi)}` };
      return { q:`🃏 “<b>${esc(v.w)}</b>” <span class="ipa-inline muted">${esc(v.ipa)}</span> nghĩa là gì?`, html:true, say:v.w, options:opts.map(o => o.vi), answer:opts.indexOf(v), explain:esc(v.ex) + " – " + esc(v.exVi) };
    });
  },
  typeQs(list, max){
    return shuffle(list.filter(v => !/\.\.\./.test(v.w) && v.w.length <= 24)).slice(0, max).map((v, i) => i % 2 === 0
      ? { type:"type", q:`🎧 Nghe rồi <b>gõ lại</b> từ tiếng Anh:<div class="muted" style="font-size:13px">(${esc(v.vi)})</div>`, html:true, say:v.w, autoSay:true, accept:[v.w], answer:0, options:[], placeholder:"Gõ từ bạn nghe…", explain:`${esc(v.w)} ${esc(v.ipa)}` }
      : { type:"type", q:`✍️ Gõ từ tiếng Anh nghĩa là “<b>${esc(v.vi)}</b>”<div class="muted" style="font-size:13px">Gợi ý: ${esc(v.w[0])}${"_".repeat(Math.max(0, v.w.length - 1)).replace(/_/g, "_ ")} (${v.w.length} ký tự)</div>`, html:true, accept:[v.w], answer:0, options:[], placeholder:"Gõ từ…", explain:`${esc(v.ex)} – ${esc(v.exVi)}`, say:v.w });
  },
  dailyExercise(){
    const p = this.dayPlan(), g = GRAMMAR.find(x => x.id === p.grammar);
    let list = p.words.map(w => this.findWord(w)).filter(Boolean);
    if (list.length < 8) { const recent = this.allWords().filter(v => this.srs(v.w) && !list.includes(v)); list = list.concat(shuffle(recent).slice(0, 8 - list.length)); }
    const wq = this.wordQs(list, Math.min(12, Math.max(6, list.length)));
    const qs = [...wq, ...this.typeQs(list, Math.min(4, Math.ceil(list.length / 3))), ...this.grammarQs(g, 3)];
    if (!qs.length) { toast("Hãy học vài từ trước nhé!"); return; }
    this.startQuiz({ title:"✍️ Bài tập hôm nay", questions: qs, onDone:(sc, n) => {
      p.ex = Math.max(p.ex || 0, Math.round(sc / n * 100)); this.savePlan(p); this.addXP(10);
      setTimeout(() => this.dailyNext(`Bài tập: ${sc}/${n} câu đúng`), 900);
    }});
  },
  initDaily(){
    const _rp = this.renderProgress;
    this.renderProgress = function(){ _rp.call(this); const box = document.getElementById("progress-road"); if (box) box.innerHTML = this.roadProgressHTML(); };
  },
  roadProgressHTML(){
    const P = this.progress, cur = CURRICULUM[this.currentStage()], stDone = CURRICULUM.filter(s => this.stageDone(s.idx)).length;
    const lis = LISTENING.filter(p => (P["lis:" + p.id] || 0) >= 67).length, words = this.allWords(), seen = words.filter(v => this.srs(v.w)).length;
    const days = Object.keys(P).filter(k => k.startsWith("day:") && P[k] && P[k].finished).length;
    const cal = Array.from({ length: 14 }, (_, i) => { const d = addDays(dayKey(), i - 13), p = P["day:" + d], xp = P["xp:" + d] || 0;
      return `<div class="cal-d ${p && p.finished ? "full" : xp ? "some" : ""}" title="${d}${p && p.finished ? " · xong buổi học" : xp ? " · " + xp + " XP" : ""}"><span>${+d.slice(8)}</span></div>`; }).join("");
    return `<div class="dashboard">
        <div class="stat-card"><div class="big">${cur.level}</div><div class="label">Đang học: ${esc(cur.id)} – ${esc(cur.title)}</div></div>
        <div class="stat-card"><div class="big">${stDone}/18</div><div class="label">Lộ trình hoàn thành</div></div>
        <div class="stat-card"><div class="big">${lis}/${LISTENING.length}</div><div class="label">Bài nghe đạt</div></div>
        <div class="stat-card"><div class="big">${seen}/${words.length}</div><div class="label">Từ vựng đã học</div></div>
        <div class="stat-card"><div class="big">${days}</div><div class="label">Buổi học trọn vẹn</div></div></div>
      <div class="cal-wrap"><b>14 ngày gần nhất</b> <span class="muted" style="font-size:12px">🟩 xong buổi học · 🟨 có học</span><div class="cal">${cal}</div></div>
      <div class="road-mini">${CEFR.map(L => `<div><b>${L}</b>${CURRICULUM.filter(s => s.level === L).map(s => `<i class="${this.stageDone(s.idx) ? "d" : this.stageSkipped(s.idx) ? "s" : s.idx === cur.idx ? "c" : ""}" title="${s.id}"></i>`).join("")}</div>`).join("")}</div>`;
  },
  vocabSearch(q){
    const box = document.getElementById("vocab-search-res"); q = (q || "").trim().toLowerCase();
    if (!q) { box.innerHTML = ""; return; }
    const res = this.allWords().filter(v => v.w.toLowerCase().includes(q) || v.vi.toLowerCase().includes(q)).slice(0, 12);
    this._found = res;
    box.innerHTML = res.length ? res.map((v, i) => `<div class="word-row"><div style="flex:1"><b>${esc(v.w)}</b> <span class="ipa-inline muted">${esc(v.ipa)}</span> ${v.level ? `<span class="tag">${v.level}</span>` : ""}${this.srs(v.w) ? `<span class="tag" style="background:var(--success-bg);color:var(--success)">Đã học</span>` : ""}
      <div>${esc(v.vi)}</div><div class="sent-vi"><i>${esc(v.ex)}</i></div></div>
      <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(v.w))})">🔊</button><button class="btn outline small" onclick="app.openDict(${esc(JSON.stringify(v.w))})">📖</button><button class="btn small" onclick="app.flashList([app._found[${i}]], '🃏 ${esc(v.w).replace(/'/g, "")}')">Học</button></div></div>`).join("")
      : `<div class="muted" style="padding:8px">Không có “${esc(q)}” trong kho từ của ILOW.</div>`;
    if (/^[a-z][a-z' -]*$/i.test(q)) box.innerHTML += `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="btn small" onclick="app.openDict(${esc(JSON.stringify(q))})">📖 Tra “${esc(q)}” trong từ điển</button><button class="btn outline small" onclick="openCambridge(${esc(JSON.stringify(q))}, true)">Cambridge Anh–Việt ↗</button></div>`;
  },
  /* ---- Học thẻ theo danh sách bất kỳ ---- */
  flashList(list, title, onDone){
    const q = [...list.filter(v => !this.srs(v.w)), ...list.filter(v => this.srs(v.w))].slice(0, 20);
    this.fc = { title, queue:q, total:q.length, done:0, known:0, flipped:false, onDone };
    this.renderFlash();
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, DAILY_METHODS);
