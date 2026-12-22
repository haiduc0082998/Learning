/* ================= LỘ TRÌNH: 6 cấp × 3 lộ trình =================
 Mỗi lộ trình gồm các bài; học xong tất cả bài (kể cả bài kiểm tra cuối) thì mở lộ trình tiếp theo.
 Xong 3 lộ trình của một cấp → lên cấp mới + nhận chứng nhận.
*/
var CURRICULUM = [
 { id:"A1-1", title:"Làm quen", lessons:[{t:"listen",id:"a1-1"},{t:"phonics",ids:["letters","cvc"]},{t:"grammar",id:"be"},{t:"vocabL",id:"a1-1"},{t:"shadow",id:"a1-1"},{t:"test"}] },
 { id:"A1-2", title:"Đời sống hằng ngày", lessons:[{t:"listen",id:"a1-2"},{t:"phonics",ids:["digraph","magic-e"]},{t:"grammar",id:"present-simple"},{t:"social",n:5},{t:"vocabL",id:"a1-2"},{t:"test"}] },
 { id:"A1-3", title:"Ăn uống & nơi chốn", lessons:[{t:"listen",id:"a1-3"},{t:"phonics",ids:["teams"]},{t:"grammar",id:"there-is"},{t:"grammar",id:"articles"},{t:"dialog",id:"restaurant"},{t:"test"}] },
 { id:"A2-1", title:"Kể chuyện đã qua", lessons:[{t:"listen",id:"a2-1"},{t:"ipa",syms:["ɪ","iː","e","æ","ʌ","ɑː"]},{t:"grammar",id:"present-continuous"},{t:"grammar",id:"past-simple"},{t:"vocabL",id:"a2-1"},{t:"test"}] },
 { id:"A2-2", title:"Mua sắm & đặt chỗ", lessons:[{t:"listen",id:"a2-2"},{t:"ipa",syms:["ɒ","ɔː","ʊ","uː","ɜː","ə"]},{t:"grammar",id:"countable"},{t:"dialog",id:"shopping"},{t:"vocabL",id:"a2-2"},{t:"test"}] },
 { id:"A2-3", title:"Đi lại & du lịch", lessons:[{t:"listen",id:"a2-3"},{t:"ipa",syms:["θ","ð","s","z","ʃ","tʃ"]},{t:"grammar",id:"time-prep"},{t:"grammar",id:"future"},{t:"dialog",id:"airport"},{t:"test"}] },
 { id:"B1-1", title:"Công việc & ý kiến", lessons:[{t:"listen",id:"b1-1"},{t:"grammar",id:"present-perfect"},{t:"fast",group:"reduce",n:4},{t:"stressq"},{t:"vocabL",id:"b1-1"},{t:"test"}] },
 { id:"B1-2", title:"Sức khỏe & lời khuyên", lessons:[{t:"listen",id:"b1-2"},{t:"grammar",id:"modals"},{t:"fast",group:"assim",n:3},{t:"dialog",id:"doctor"},{t:"shadow",id:"b1-2"},{t:"test"}] },
 { id:"B1-3", title:"Tin tức & cộng đồng", lessons:[{t:"listen",id:"b1-3"},{t:"grammar",id:"conditionals"},{t:"grammar",id:"passive"},{t:"fast",group:"link",n:3},{t:"dialog",id:"interview"},{t:"test"}] },
 { id:"B2-1", title:"Thói quen & bản thân", lessons:[{t:"listen",id:"b2-1"},{t:"grammar",id:"cond3"},{t:"fast",group:"real",n:3},{t:"vocabL",id:"b2-1"},{t:"shadow",id:"b2-1"},{t:"test"}] },
 { id:"B2-2", title:"Du lịch & xã hội", lessons:[{t:"listen",id:"b2-2"},{t:"grammar",id:"reported"},{t:"intoq"},{t:"vocabL",id:"b2-2"},{t:"shadow",id:"b2-2"},{t:"test"}] },
 { id:"B2-3", title:"Học tập hiệu quả", lessons:[{t:"listen",id:"b2-3"},{t:"grammar",id:"relative"},{t:"vocabL",id:"b2-3"},{t:"dict",id:"b2-3"},{t:"shadow",id:"b2-3"},{t:"test"}] },
 { id:"C1-1", title:"Tranh luận", lessons:[{t:"listen",id:"c1-1"},{t:"grammar",id:"inversion"},{t:"vocabL",id:"c1-1"},{t:"dict",id:"c1-1"},{t:"shadow",id:"c1-1"},{t:"test"}] },
 { id:"C1-2", title:"Kể chuyện tự nhiên", lessons:[{t:"listen",id:"c1-2"},{t:"grammar",id:"cleft"},{t:"vocabL",id:"c1-2"},{t:"dict",id:"c1-2"},{t:"shadow",id:"c1-2"},{t:"test"}] },
 { id:"C1-3", title:"Tin kinh tế", lessons:[{t:"listen",id:"c1-3"},{t:"grammar",id:"participle"},{t:"vocabL",id:"c1-3"},{t:"dict",id:"c1-3"},{t:"shadow",id:"c1-3"},{t:"test"}] },
 { id:"C2-1", title:"Văn hóa & giao tiếp", lessons:[{t:"listen",id:"c2-1"},{t:"grammar",id:"subjunctive"},{t:"vocabL",id:"c2-1"},{t:"dict",id:"c2-1"},{t:"shadow",id:"c2-1"},{t:"test"}] },
 { id:"C2-2", title:"Khoa học", lessons:[{t:"listen",id:"c2-2"},{t:"grammar",id:"ellipsis"},{t:"vocabL",id:"c2-2"},{t:"dict",id:"c2-2"},{t:"shadow",id:"c2-2"},{t:"test"}] },
 { id:"C2-3", title:"Ngôn ngữ & dịch thuật", lessons:[{t:"listen",id:"c2-3"},{t:"grammar",id:"collocations"},{t:"vocabL",id:"c2-3"},{t:"dict",id:"c2-3"},{t:"shadow",id:"c2-3"},{t:"test"}] }
];
CURRICULUM.forEach((s, i) => { s.idx = i; s.level = s.id.slice(0, 2); s.n = +s.id.slice(3); s.lessons.splice(s.lessons.length - 1, 0, { t:"wb" }); });
Object.assign(LEVEL_INFO, {
  C1:{ name:"Cao cấp (C1)", desc:"Dùng tiếng Anh linh hoạt, hiệu quả cho học tập và công việc; hiểu được văn bản dài, ý ngầm." },
  C2:{ name:"Thành thạo (C2)", desc:"Hiểu gần như mọi thứ nghe và đọc; diễn đạt trôi chảy, chính xác, tinh tế như người bản xứ có học vấn." }
});

var CURRICULUM_METHODS = {
  initRoad(){
    const _show = this.show;
    this.show = function(sec){ _show.call(this, sec); const b = document.getElementById("road-back"); if (b) b.classList.toggle("hidden", !this.roadReturn || sec === "roadmap" || sec === "home"); if (sec === "roadmap") this.roadReturn = null; };
    const _od = this.openDetail; this.openDetail = function(){ _od.call(this); const b = document.getElementById("road-back"); if (b) b.classList.toggle("hidden", !this.roadReturn); };
  },
  /* ---------- Kiểm tra từng bài ---------- */
  lessonInfo(stage, L){
    const r = this._lessonInfo(stage, L);
    if (["social","fast","dialog","ipa"].includes(L.t)) {
      r.manualKey = "rm:" + stage.id + ":" + L.t + ":" + (L.id || L.group || L.n || (L.syms || []).join(""));
      if (!r.done && this.progress[r.manualKey]) { r.done = true; r.prog = "Đã tự luyện (không có micro)"; }
    }
    return r;
  },
  markManual(si, k){
    const s = CURRICULUM[si], i = this.lessonInfo(s, s.lessons[k]);
    this.progress[i.manualKey] = true; saveProgress(this.progress);
    toast("Đã ghi nhận. Khi có máy hỗ trợ micro, hãy luyện nói lại để được chấm điểm nhé!"); this.render_roadmap();
  },
  _lessonInfo(stage, L){
    const P = this.progress, gram = id => GRAMMAR.find(g => g.id === id), lis = id => LISTENING.find(p => p.id === id);
    switch (L.t) {
      case "listen": { const p = lis(L.id); return { icon:"🎧", title:`Nghe hiểu: ${p.title}`, done:(P["lis:" + p.id] || 0) >= 67, prog:P["lis:" + p.id] != null ? P["lis:" + p.id] + "%" : "", go:() => this.openListen(p.id, "quiz") }; }
      case "wb": { const ts = stageTopics(stage.level, stage.n), list = ts.flatMap(t => t.list), n = list.filter(v => this.srs(v.w)).length;
        return { icon:"🃏", title:`Từ vựng ${stage.level}: ${ts.map(t => t.title).join(" + ")}`, done:n >= list.length, prog:`${n}/${list.length} từ`, go:() => this.flashList(list, `🃏 ${ts.map(t => t.title).join(" + ")}`, () => { this.closeQuiz(); this.show("roadmap"); }) }; }
      case "shadow": { const p = lis(L.id), n = this.shadowCount(p); return { icon:"🗣️", title:`Nhại lại: ${p.title}`, done:n >= 3 || !!P["shd-manual:" + p.id], prog:`${n}/3 câu`, go:() => this.openListen(p.id, "shadow") }; }
      case "dict": { const p = lis(L.id); return { icon:"✍️", title:`Chép chính tả: ${p.title}`, done:!!P["dic:" + p.id], prog:"", go:() => this.openListen(p.id, "dict") }; }
      case "vocabL": { const p = lis(L.id), n = p.wordList.filter(w => this.srs(w.w)).length; return { icon:"🃏", title:`Từ vựng bài “${p.title}”`, done:n >= p.wordList.length, prog:`${n}/${p.wordList.length} từ`, go:() => this.flashWords(p.id) }; }
      case "grammar": { const g = gram(L.id), gi = GRAMMAR.indexOf(g); return { icon:"📘", title:`Ngữ pháp: ${g.title}`, done:!!P["g-" + g.id + "-3"], prog:P["gscore:" + g.id] != null ? P["gscore:" + g.id] + "%" : "", go:() => { this.openGrammar(gi); this.openLesson(0); } }; }
      case "phonics": { const n = L.ids.filter(id => (P["phq:" + id] || 0) >= 80).length, names = L.ids.map(id => PHONICS.find(x => x.id === id).title);
        return { icon:"🔤", title:`Ghép vần: ${names.join(" + ")}`, done:n === L.ids.length, prog:`${n}/${L.ids.length} quiz ≥ 80%`, go:() => { this.phonicsTab = L.ids.find(id => (P["phq:" + id] || 0) < 80) || L.ids[0]; this.show("phonics"); } }; }
      case "ipa": { const ss = L.syms.map(sym => IPA.find(s => s.sym === sym)), n = ss.filter(s => P[s.key + "-3"]).length;
        return { icon:"🗣️", title:`Phát âm: ${L.syms.map(x => "/" + x + "/").join(" ")}`, done:n === ss.length, prog:`${n}/${ss.length} âm (bài Luyện nói)`, go:() => { const s = ss.find(x => !P[x.key + "-3"]) || ss[0]; this.openIPA(s.idx); this.openLesson(2); } }; }
      case "social": { const n = Object.entries(P).filter(([k, v]) => k.startsWith("score:social:") && v >= 70).length; return { icon:"💬", title:`Câu xã giao: đọc đạt ${L.n} câu`, done:n >= L.n, prog:`${Math.min(n, L.n)}/${L.n}`, go:() => this.show("social") }; }
      case "dialog": { const d = DIALOGS.find(x => x.id === L.id), sc = P["dlg:" + d.id]; return { icon:"🎭", title:`Đóng vai: ${d.title}`, done:sc != null, prog:sc != null ? sc + " điểm" : "", go:() => { this.show("dialog"); this.openDialog(DIALOGS.indexOf(d)); } }; }
      case "fast": { const g = FAST.find(x => x.id === L.group), n = FAST_ITEMS.filter(x => x.group === g.id && (P["score:fast:" + x.full] || 0) >= 70).length;
        return { icon:"⚡", title:`Nói nhanh: ${g.title} (${L.n} câu ≥ 70)`, done:n >= L.n, prog:`${Math.min(n, L.n)}/${L.n}`, go:() => { this.fastFilter = g.id; this.show("fast"); } }; }
      case "stressq": return { icon:"〽️", title:"Trọng âm từ: quiz đạt ≥ 7/10", done:(P.stressq || 0) >= 70, prog:P.stressq != null ? P.stressq + "%" : "", go:() => { this.stressTab = "word"; this.show("stress"); this.startStressQuiz(); } };
      case "intoq": return { icon:"〽️", title:"Ngữ điệu: quiz đạt ≥ 6/8", done:(P.intoq || 0) >= 75, prog:P.intoq != null ? P.intoq + "%" : "", go:() => { this.stressTab = "intonation"; this.show("stress"); this.startIntonationQuiz(); } };
      case "test": { const others = stage.lessons.filter(x => x.t !== "test").every(x => this.lessonInfo(stage, x).done);
        return { icon:"🏁", title:"Bài kiểm tra cuối lộ trình (≥ 75%)", done:!!P["stage:" + stage.id], prog:P["stagescore:" + stage.id] != null ? P["stagescore:" + stage.id] + "%" : (others ? "Sẵn sàng!" : "Học xong các bài trên trước"), locked:!others, go:() => this.startStageTest(stage.idx) }; }
    }
  },
  stageDone(i){ return !!this.progress["stage:" + CURRICULUM[i].id]; },
  startIdx(){ return this.progress.startStage || 0; },
  stageUnlocked(i){ return i <= this.startIdx() || i === 0 || this.stageDone(i - 1) || this.stageSkipped(i - 1); },
  stageSkipped(i){ return i < this.startIdx() && !this.stageDone(i); },
  currentStage(){ for (let i = 0; i < CURRICULUM.length; i++) if (this.stageUnlocked(i) && !this.stageDone(i) && !this.stageSkipped(i)) return i; return CURRICULUM.length - 1; },
  levelDone(L){ return CURRICULUM.filter(s => s.level === L).every(s => this.stageDone(s.idx)); },

  /* ---------- Trang lộ trình ---------- */
  render_roadmap(){
    const cur = this.currentStage(), curL = CURRICULUM[cur].level;
    const lv = this.roadLevel = this.roadLevel || curL;
    const el = document.getElementById("roadmap-body");
    el.innerHTML = `
      <div class="road-levels">${CEFR.map(L => { const st = CURRICULUM.filter(s => s.level === L), d = st.filter(s => this.stageDone(s.idx)).length,
          open = this.stageUnlocked(st[0].idx), skipped = st.every(s => this.stageSkipped(s.idx));
          return `<button class="road-lv ${lv === L ? "active" : ""} ${d === 3 ? "done" : ""} ${open ? "" : "locked"}" onclick="app.roadLevel='${L}';app.render_roadmap()">
            <b>${L}</b><span>${d === 3 ? "✓ Hoàn thành" : skipped ? "Đã miễn" : open ? `${d}/3 lộ trình` : "🔒"}</span></button>`; }).join("")}</div>
      <div class="info"><b>${LEVEL_INFO[lv].name}.</b> ${LEVEL_INFO[lv].desc}</div>
      <div class="road-stages">${CURRICULUM.filter(s => s.level === lv).map(s => this.stageHTML(s, cur)).join("")}</div>
      ${this.levelDone(lv) ? `<div class="quiz-card" style="text-align:center">🏅 <b>Bạn đã hoàn thành cấp ${lv}!</b> <button class="btn small" onclick="app.makeCert('path','${lv}')">Nhận giấy chứng nhận</button></div>` : ""}
      <div class="muted" style="font-size:13px;margin-top:14px">Chưa biết bắt đầu từ đâu? <a href="#" onclick="app.show('placement');return false" style="text-decoration:underline">Làm bài kiểm tra xếp trình độ</a> – trang sẽ mở khóa đúng cấp của bạn.</div>`;
  },
  stageHTML(s, cur){
    const open = this.stageUnlocked(s.idx), done = this.stageDone(s.idx), skipped = this.stageSkipped(s.idx);
    const items = s.lessons.map(L => this.lessonInfo(s, L)), d = items.filter(x => x.done).length;
    const expanded = this.roadOpen === s.id || (this.roadOpen == null && s.idx === cur);
    return `<div class="stage ${done ? "done" : ""} ${open ? "" : "locked"} ${s.idx === cur ? "current" : ""}">
      <div class="stage-head" onclick="app.roadOpen='${s.id}';app.render_roadmap()">
        <div class="stage-num">${done ? "✓" : open ? s.n : "🔒"}</div>
        <div style="flex:1"><b>Lộ trình ${s.n}: ${esc(s.title)}</b>
          <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(d / items.length * 100)}%"></div></div>
          <div class="progress-text">${done ? "Hoàn thành" : skipped ? "Đã miễn theo bài xếp trình độ (vẫn có thể học)" : open ? `${d}/${items.length} bài` : `Hoàn thành lộ trình trước để mở khóa`}</div></div>
        <span class="muted">${expanded ? "▴" : "▾"}</span></div>
      ${expanded ? `<div class="stage-lessons">${items.map((x, k) => `<div class="road-lesson ${x.done ? "ok" : ""}">
          <span class="rl-ico">${x.done ? "✅" : x.icon}</span><div style="flex:1">${esc(x.title)}${x.prog ? `<div class="muted" style="font-size:12px">${esc(x.prog)}</div>` : ""}</div>
          <div class="rl-btns"><button class="btn small ${x.done ? "outline" : ""}" ${!open || x.locked ? "disabled" : ""} onclick="app.goLesson(${s.idx},${k})">${x.done ? "Ôn lại" : "Học"} ›</button>
          ${x.manualKey && !x.done && open && !micOK() ? `<button class="btn outline small" title="Máy/trình duyệt này không chấm được giọng nói" onclick="app.markManual(${s.idx},${k})">✓ Đã tự luyện</button>` : ""}</div></div>`).join("")}</div>` : ""}
    </div>`;
  },
  goLesson(si, k){ const s = CURRICULUM[si]; this.roadReturn = s.id; this.lessonInfo(s, s.lessons[k]).go(); },

  /* ---------- Bài kiểm tra cuối lộ trình ---------- */
  startStageTest(si){
    const s = CURRICULUM[si], qs = [];
    const lisIds = s.lessons.filter(L => ["listen","vocabL","shadow","dict"].includes(L.t)).map(L => L.id);
    const p = LISTENING.find(x => x.id === lisIds[0]);
    // 2 câu hỏi nghe hiểu (nghe lại 1 câu then chốt)
    shuffle(p.q).slice(0, 2).forEach(([q, o, a, why]) => qs.push({ q:`🎧 <i>${esc(p.title)}</i><br>${esc(q)}`, html:true, say: p.lines.map(l => l[1]).join(" "), options:o, answer:a, explain:esc(why) }));
    // 2 câu nghe chọn câu đúng
    const sents = p.lines.map(l => l[1]);
    for (let i = 0; i < 2; i++) { const t = pick(sents), others = shuffle(LISTENING.filter(x => x.level === s.level).flatMap(x => x.lines.map(l => l[1])).filter(x => x !== t)).slice(0, 3), o = shuffle([t, ...others]);
      qs.push({ q:"🔊 Nghe và chọn câu bạn nghe được:", say:t, options:o, answer:o.indexOf(t), explain:esc(t) }); }
    // 2 câu từ vựng
    shuffle(p.wordList).slice(0, 2).forEach(v => { const others = this.distractors(v), o = shuffle([v, ...others]);
      qs.push({ q:`🃏 “<b>${esc(v.w)}</b>” nghĩa là gì?`, html:true, say:v.w, options:o.map(x => x.vi), answer:o.indexOf(v), explain:`${esc(v.ex)} – ${esc(v.exVi)}` }); });
    // 2 câu từ vựng của chủ đề lộ trình
    const wbl = stageTopics(s.level, s.n).flatMap(t => t.list);
    shuffle(wbl).slice(0, 2).forEach(v => { const others = this.distractors(v), o = shuffle([v, ...others]);
      qs.push({ q:`🃏 “<b>${esc(v.w)}</b>” nghĩa là gì?`, html:true, say:v.w, options:o.map(x => x.vi), answer:o.indexOf(v), explain:`${esc(v.ex)} – ${esc(v.exVi)}` }); });
    // 2–3 câu ngữ pháp
    const gids = s.lessons.filter(L => L.t === "grammar").map(L => L.id);
    const pool = shuffle(GRAMMAR.filter(g => gids.includes(g.id)).flatMap(g => g.ex.filter(e => e.t === "mc").map(e => ({ g, e }))));
    pool.slice(0, gids.length ? 3 : 0).forEach(({ g, e }) => qs.push({ q:`📘 ${esc(e.q)}`, html:true, options:e.o, answer:e.a, explain:esc(e.why || "") }));
    if (!gids.length) { const lv = GRAMMAR.filter(g => g.level === s.level); shuffle(lv.flatMap(g => g.ex.filter(e => e.t === "mc"))).slice(0, 2).forEach(e => qs.push({ q:`📘 ${esc(e.q)}`, html:true, options:e.o, answer:e.a, explain:esc(e.why || "") })); }
    this.startQuiz({ title:`🏁 Kiểm tra lộ trình ${s.id}`, questions: qs, onDone:(sc, n) => {
      const pct = Math.round(sc / n * 100);
      if (pct > (this.progress["stagescore:" + s.id] || 0)) this.progress["stagescore:" + s.id] = pct;
      const pass = pct >= 75;
      if (pass) this.progress["stage:" + s.id] = true;
      saveProgress(this.progress);
      const next = CURRICULUM[si + 1], levelUp = pass && (!next || next.level !== s.level);
      document.getElementById("quiz-title").textContent = pass ? "🎉 Qua lộ trình!" : "Chưa qua";
      document.getElementById("quiz-body").innerHTML = `<div class="quiz-card" style="text-align:center">
        <div style="font-size:40px;font-weight:700;color:var(--primary)">${pct}%</div>
        <p style="margin:8px 0 14px">${pass ? (levelUp ? `Bạn đã hoàn thành <b>cấp ${s.level}</b>! 🏅` : `Đã mở khóa <b>Lộ trình ${next.n} – ${esc(next.title)}</b>.`) : "Cần đạt 75%. Ôn lại các bài rồi làm lại nhé!"}</p>
        ${levelUp ? `<button class="btn" onclick="app.makeCert('path','${s.level}')">🏅 Nhận chứng nhận ${s.level}</button>` : ""}
        <button class="btn ${levelUp ? "outline" : ""}" onclick="app.closeQuiz();${next && pass ? `app.roadLevel='${next.level}';app.roadOpen='${next.id}';` : ""}app.show('roadmap')">Về lộ trình</button></div>`;
      if (pass) { this.addXP(20); if (typeof confetti === "function") confetti(60); }
    }});
  },

  /* ---------- Bài xếp trình độ mới: A1 → C2 ---------- */
  startPlacement(){
    const qs = [];
    for (const L of CEFR) {
      const gram = shuffle(GRAMMAR.filter(g => g.level === L).flatMap(g => g.ex.filter(e => e.t === "mc").map(e => ({ g, e })))).slice(0, 2);
      gram.forEach(({ g, e }) => qs.push({ band:L, skill:"grammar", q:esc(e.q), html:true, options:e.o, answer:e.a, explain:esc(e.why || "") + ` <span class="muted">(${esc(g.title)})</span>` }));
      const ps = LISTENING.filter(p => p.level === L), words = ps.flatMap(p => p.wordList);
      const v = pick(words), vo = shuffle([v, ...this.distractors(v)]);
      qs.push({ band:L, skill:"vocab", q:`“<b>${esc(v.w)}</b>” nghĩa là gì?`, html:true, options:vo.map(x => x.vi), answer:vo.indexOf(v), explain:esc(v.ex) });
      const p = pick(ps), [q, o, a, why] = pick(p.q);
      qs.push({ band:L, skill:"listen", q:`🎧 Nghe đoạn ngắn rồi trả lời:<br><b>${esc(q)}</b>`, html:true, say:p.lines.map(l => l[1]).join(" "), options:o, answer:a, explain:esc(why) });
      const sents = ps.flatMap(x => x.lines.map(l => l[1])), t = pick(sents), so = shuffle([t, ...shuffle(sents.filter(x => x !== t)).slice(0, 3)]);
      qs.push({ band:L, skill:"listen", q:"🔊 Nghe và chọn câu bạn nghe được:", say:t, options:so, answer:so.indexOf(t), explain:esc(t) });
    }
    this.placeAns = [];
    this.startQuiz({ title:"Kiểm tra xếp trình độ (A1–C2)", placement:true, questions: qs, onDone:() => this.finishPlacement(qs) });
  },
  finishPlacement(qs){
    const bands = {}, skills = { grammar:[0,0], vocab:[0,0], listen:[0,0] };
    qs.forEach((q, i) => { const ok = this.placeAns[i] === q.answer; bands[q.band] = (bands[q.band] || 0) + (ok ? 1 : 0); skills[q.skill][1]++; if (ok) skills[q.skill][0]++; });
    let level = "Pre-A1";
    for (const L of CEFR) { if ((bands[L] || 0) >= 4) level = L; else break; }
    const start = level === "Pre-A1" ? 0 : CURRICULUM.findIndex(s => s.level === (level === "C2" ? "C2" : CEFR[CEFR.indexOf(level) + 1]));
    this.progress.placement = { level, bands, skills, at: Date.now(), per: 5 };
    this.progress.startStage = Math.max(this.progress.startStage || 0, start);
    saveProgress(this.progress); this.addXP(15);
    const startStage = CURRICULUM[this.progress.startStage];
    document.getElementById("quiz-title").textContent = "Kết quả xếp trình độ";
    document.getElementById("quiz-body").innerHTML = `<div class="quiz-card" style="text-align:center">
      <div class="muted">Trình độ của bạn</div><div class="lv-badge big">${level === "Pre-A1" ? "<small>Mới bắt đầu</small>" : level}</div>
      <p style="margin:8px 0 6px"><b>${LEVEL_INFO[level].name}</b><br>${LEVEL_INFO[level].desc}</p>
      <p class="muted" style="font-size:13px;margin-bottom:14px">${CEFR.map(L => `${L}: ${bands[L] || 0}/5`).join(" · ")}</p>
      <p style="margin-bottom:14px">🗺️ Lộ trình của bạn bắt đầu từ <b>${startStage.id} – ${esc(startStage.title)}</b>.</p>
      <button class="btn" onclick="app.closeQuiz();app.roadLevel='${startStage.level}';app.roadOpen=null;app.show('roadmap')">Bắt đầu lộ trình</button>
      <button class="btn outline" onclick="app.makeCert('placement','${level}')">🏅 Giấy chứng nhận</button></div>`;
  },
  render_placement(){
    const r = this.progress.placement, lv = r ? r.level : null, per = r && r.per ? r.per : 6;
    document.getElementById("placement-body").innerHTML = `<div class="place-hero"><div><h3>🧭 Bài kiểm tra xếp trình độ</h3>
      <p>24 câu, khoảng 10–15 phút: ngữ pháp, từ vựng và nghe, từ A1 đến C2. Làm xong, lộ trình sẽ mở khóa đúng cấp của bạn (các cấp dưới được miễn).</p>
      <button class="btn" onclick="app.startPlacement()">${r ? "Làm lại bài kiểm tra" : "Bắt đầu kiểm tra"}</button>
      <button class="btn outline" onclick="app.show('roadmap')">🗺️ Xem lộ trình</button></div>
      ${r ? `<div class="lv-badge">${lv === "Pre-A1" ? "<small>Mới bắt đầu</small>" : lv}<span>${dayKey(new Date(r.at))}</span></div>` : ""}</div>
      ${r ? `<div class="dashboard" style="margin-top:16px">${Object.entries(r.skills).map(([k, v]) => `<div class="stat-card"><div class="big">${v[0]}/${v[1]}</div><div class="label">${{grammar:"Ngữ pháp",vocab:"Từ vựng",listen:"Nghe"}[k]}</div></div>`).join("")}</div>
        <div class="info"><b>${LEVEL_INFO[lv].name}.</b> ${LEVEL_INFO[lv].desc} <span class="muted">(${Object.entries(r.bands).map(([k, v]) => `${k}: ${v}/${per}`).join(" · ")})</span></div>` : ""}`;
  },

  /* ---------- Thẻ “Tiếp tục học” ở trang chủ ---------- */
  continueCard(){
    const i = this.currentStage(), s = CURRICULUM[i], items = s.lessons.map(L => this.lessonInfo(s, L)), d = items.filter(x => x.done).length;
    const k = items.findIndex(x => !x.done && !x.locked), next = k >= 0 ? items[k] : null;
    return `<div class="continue-card">
      <div class="cc-lv">${s.level}<small>Lộ trình ${s.n}/3</small></div>
      <div style="flex:1;min-width:200px"><div class="muted" style="font-size:13px">Đang học</div><b style="font-size:18px">${esc(s.title)}</b>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(d / items.length * 100)}%"></div></div>
        <div class="progress-text">${d}/${items.length} bài${next ? ` · Tiếp theo: ${next.icon} ${esc(next.title)}` : ""}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">${next ? `<button class="btn" onclick="app.goLesson(${i},${k})">Học tiếp ›</button>` : ""}<button class="btn outline" onclick="app.roadLevel='${s.level}';app.roadOpen=null;app.show('roadmap')">🗺️ Lộ trình</button></div></div>`;
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, CURRICULUM_METHODS);
