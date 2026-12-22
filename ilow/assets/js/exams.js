/* ================= LUYỆN THI CAMBRIDGE: Starters · Movers · Flyers · A2 Key · B1 Preliminary ================= */
var EXAMS = [
  { id:"starters", name:"Pre A1 Starters", short:"Starters", cefr:"Pre-A1", level:"A1", icon:"🐣", kids:true, color:"#f59e0b",
    who:"Bậc đầu tiên dành cho học sinh tiểu học mới làm quen tiếng Anh.",
    papers:[["🎧 Nghe","khoảng 20 phút","4 phần · 20 câu"],["📖 Đọc & Viết","20 phút","5 phần · 25 câu"],["🗣️ Nói","3–5 phút","4 phần"]],
    score:"Không đỗ/trượt; mỗi kỹ năng tối đa 5 khiên 🛡️." },
  { id:"movers", name:"A1 Movers", short:"Movers", cefr:"A1", level:"A1", icon:"🐥", kids:true, color:"#10b981",
    who:"Bậc thứ hai cho trẻ đã nói được câu đơn giản về bản thân, gia đình, trường lớp.",
    papers:[["🎧 Nghe","khoảng 25 phút","5 phần · 25 câu"],["📖 Đọc & Viết","30 phút","6 phần · 39 câu"],["🗣️ Nói","5–7 phút","4 phần"]],
    score:"Không đỗ/trượt; mỗi kỹ năng tối đa 5 khiên 🛡️." },
  { id:"flyers", name:"A2 Flyers", short:"Flyers", cefr:"A2", level:"A2", icon:"🦅", kids:true, color:"#3b82f6",
    who:"Bậc cao nhất của kỳ thi thiếu nhi, tương đương độ khó A2 Key nhưng chủ đề hợp với trẻ.",
    papers:[["🎧 Nghe","khoảng 25 phút","5 phần · 25 câu"],["📖 Đọc & Viết","40 phút","7 phần · 44 câu"],["🗣️ Nói","7–9 phút","4 phần"]],
    score:"Không đỗ/trượt; mỗi kỹ năng tối đa 5 khiên 🛡️." },
  { id:"ket", name:"A2 Key (KET)", short:"KET", cefr:"A2", level:"A2", icon:"🔑", kids:false, color:"#8b5cf6",
    who:"Chứng nhận dùng tiếng Anh trong tình huống hằng ngày đơn giản (bản for Schools có chủ đề hợp với học sinh).",
    papers:[["📖 Đọc & Viết","60 phút","7 phần · 32 câu"],["🎧 Nghe","khoảng 30 phút","5 phần · 25 câu"],["🗣️ Nói","8–10 phút","2 phần, thi theo cặp"]],
    score:"Thang điểm Cambridge English Scale; đạt loại A, B, C." },
  { id:"pet", name:"B1 Preliminary (PET)", short:"PET", cefr:"B1", level:"B1", icon:"🎓", kids:false, color:"#ec4899",
    who:"Chứng nhận dùng tiếng Anh độc lập cho học tập, công việc, du lịch ở mức trung cấp.",
    papers:[["📖 Đọc","45 phút","6 phần · 32 câu"],["✍️ Viết","45 phút","2 phần (email + bài viết/truyện)"],["🎧 Nghe","khoảng 30 phút","4 phần · 25 câu"],["🗣️ Nói","12–17 phút","4 phần, thi theo cặp"]],
    score:"Thang điểm Cambridge English Scale; đạt loại A, B, C." }
];
(function(){
  const index = {}; VOCAB_ALL.forEach(v => index[v.w.toLowerCase()] = v);
  EXAMS.forEach(ex => {
    const seen = new Set(), items = [], fresh = [];
    EXAM_DATA[ex.id].trim().split("\n").forEach(line => {
      const f = line.split("|"); const w = f[0].trim(); if (!w || seen.has(w.toLowerCase())) return; seen.add(w.toLowerCase());
      let v = index[w.toLowerCase()];
      if (ex.kids) {
        const [, ipa, emoji, vi] = f;
        if (!v) { v = { topic:"exam-" + ex.id, level:ex.level, w, ipa:"/" + ipa + "/", pos:"", vi, ex:"", exVi:"" }; fresh.push(v); index[w.toLowerCase()] = v; }
        if (!v.emoji) v.emoji = emoji;
        items.push({ v, emoji, vi: vi || v.vi });
      } else {
        const [, ipa, pos, vi, def, exs, exVi] = f;
        if (!v) { v = { topic:"exam-" + ex.id, level:ex.level, w, ipa:"/" + ipa + "/", pos, vi, ex:exs, exVi }; fresh.push(v); index[w.toLowerCase()] = v; }
        items.push({ v, def, vi: vi || v.vi, ex: exs || v.ex, exVi: exVi || v.exVi });
      }
    });
    ex.items = items;
    if (fresh.length) VOCAB.push({ id:"exam-" + ex.id, level:ex.level, title:`Từ thi ${ex.short}`, icon:ex.icon, extra:true, exam:ex.id, list:fresh });
  });
  VOCAB_ALL = VOCAB.flatMap(t => t.list);
})();

var EXAM_METHODS = {
  initExams(){
    const _rs = window.recordScore;
    window.recordScore = function(t, score){
      _rs(t, score);
      const S = app.xs;
      if (S && t && t.course === "exam-" + S.ex.id && S.i < S.items.length) S.scores[S.i] = Math.max(S.scores[S.i] || 0, score);
    };
  },
  examById(id){ return EXAMS.find(e => e.id === id); },
  examWord(it){ return { ...it.v, emoji: it.emoji, vi: it.vi || it.v.vi, ex: it.ex || it.v.ex, exVi: it.exVi || it.v.exVi }; },
  examStats(ex){ const learned = ex.items.filter(it => this.srs(it.v.w)).length, known = ex.items.filter(it => (this.srs(it.v.w) || {}).b >= 3).length; return { total: ex.items.length, learned, known }; },
  render_exam(){
    const cur = this.examId = this.examId || "starters", ex = this.examById(cur), st = this.examStats(ex), P = this.progress;
    const acts = ex.kids
      ? [["pic","👀","Nhìn hình chọn từ","Giống phần nối tranh với từ"],["listen","🎧","Nghe chọn hình","Giống phần Nghe"],["spell","🔤","Xếp chữ thành từ","Viết đúng chính tả từng chữ"],["tf","✅","Đúng hay sai?","Giống phần Đọc: “Đây có phải là…?”"],["missing","✏️","Điền chữ còn thiếu","Luyện chính tả"],["speak","🗣️","Nói: What's this?","Giống phần thi Nói, máy chấm phát âm"],["mock","📝","Đề luyện tổng hợp","15 câu trộn các dạng"]]
      : [["def","📖","Đọc định nghĩa chọn từ","Giống phần Đọc/Viết"],["gap","🧩","Điền từ vào câu","Giống phần Điền từ (cloze)"],["spell","✍️","Viết đúng chính tả","Gõ từ theo định nghĩa"],["listen","🎧","Nghe chọn từ","Luyện nghe từ"],["meaning","🇻🇳","Chọn nghĩa tiếng Việt","Ôn nghĩa nhanh"],["read","📰","Đọc biển báo & tin nhắn","Giống phần Đọc: hiểu ý chính"],["speak","🗣️","Nói: trả lời câu hỏi","Giống Phần 1 thi Nói, có câu mẫu"],["mock","📝","Đề luyện tổng hợp","20 câu trộn các dạng"]];
    document.getElementById("exam-view").innerHTML = `
      <div class="exam-tabs">${EXAMS.map(e => { const s = this.examStats(e); return `<button class="exam-tab ${e.id === cur ? "on" : ""}" style="--ec:${e.color}" onclick="app.examId='${e.id}';app.render_exam()">
        <span class="et-ico">${e.icon}</span><b>${e.short}</b><small>${e.cefr} · ${s.learned}/${s.total}</small></button>`; }).join("")}</div>
      <div class="exam-hero" style="--ec:${ex.color}">
        <div style="flex:1;min-width:230px"><div class="eh-name">${ex.icon} ${esc(ex.name)} <span class="tag">CEFR ${ex.cefr}</span></div>
          <div class="muted" style="margin:4px 0 8px">${esc(ex.who)}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(st.learned / st.total * 100)}%;background:${ex.color}"></div></div>
          <div class="progress-text">Đã học ${st.learned}/${st.total} từ · thuộc ${st.known}</div></div>
        <div class="wh-actions"><button class="btn" style="background:${ex.color};border-color:${ex.color}" onclick="app.examFlash('${ex.id}')">🃏 Học 15 từ mới</button>
          <button class="btn outline" onclick="app.examQuiz('${ex.id}','mock')">📝 Làm đề luyện</button></div></div>
      <div class="wh-card"><h4>📋 Cấu trúc bài thi</h4><div class="exam-papers">${ex.papers.map(p => `<div class="ep"><b>${p[0]}</b><span>${p[1]}</span><small>${p[2]}</small></div>`).join("")}</div>
        <div class="muted" style="font-size:13px;margin-top:6px">${esc(ex.score)} Thông tin tham khảo, xem chi tiết tại cambridgeenglish.org.</div></div>
      <h3 style="margin:16px 0 8px">🎯 Luyện tập</h3>
      <div class="exam-acts">${acts.map(([k, ico, t, d]) => { const best = P[`exam:${ex.id}:${k}`];
        return `<button class="exam-act" onclick="${k === "speak" ? `app.examSpeak('${ex.id}')` : `app.examQuiz('${ex.id}','${k}')`}"><span class="ea-ico">${ico}</span><b>${t}</b><small>${d}</small>${best != null ? `<span class="ea-best">${best}%</span>` : ""}</button>`; }).join("")}</div>
      <h3 style="margin:18px 0 8px">📚 Danh sách từ (${ex.items.length})</h3>
      <div class="${ex.kids ? "exam-kgrid" : "exam-list"}">${ex.items.map(it => { const s = this.wordStatus(it.v);
        return ex.kids
          ? `<button class="ek ${s}" onclick="speak(${esc(JSON.stringify(it.v.w))})" ondblclick="app.openWord(${esc(JSON.stringify(it.v.w))})" title="Bấm để nghe, bấm đúp để mở trang từ"><span>${it.emoji}</span><b>${esc(it.v.w)}</b><small>${esc(it.vi)}</small></button>`
          : `<div class="el-row ${s}" onclick="app.openWord(${esc(JSON.stringify(it.v.w))})"><div><b>${esc(it.v.w)}</b> <span class="ipa-inline muted">${esc(it.v.ipa || "")}</span> ${it.v.pos ? `<span class="tag">${esc(posVi(it.v.pos))}</span>` : ""}<div>${esc(it.vi)}</div></div>
              <div class="muted" style="font-size:13px"><i>${esc(it.def || "")}</i></div><button class="mini" onclick="event.stopPropagation();speak(${esc(JSON.stringify(it.v.w))})">🔊</button></div>`; }).join("")}</div>`;
  },
  examFlash(id){
    const ex = this.examById(id), list = ex.items.map(it => this.examWord(it));
    const q = [...list.filter(v => !this.srs(v.w)), ...list.filter(v => this.srs(v.w) && this.srs(v.w).d <= dayKey())].slice(0, 15);
    if (!q.length) { toast("Bạn đã học hết từ của kỳ thi này! Hãy làm đề luyện."); return; }
    this.flashList(q, `${ex.icon} Từ thi ${ex.short}`, () => { this.closeQuiz(); this.render_exam(); });
  },
  examQ(ex, it, kind, pool){
    const v = it.v, others = [], used = new Set([v.w, it.vi, it.emoji].filter(Boolean));
    for (const o of shuffle(pool)) { if (others.length >= 3) break; const keys = [o.v.w, o.vi, o.emoji].filter(Boolean); if (keys.some(k => used.has(k))) continue; others.push(o); keys.forEach(k => used.add(k)); }
    const all = shuffle([it, ...others]);
    switch (kind) {
      case "pic": return { q:`<div class="exam-emoji">${it.emoji}</div>Đây là gì?`, html:true, options:all.map(o => o.v.w), answer:all.indexOf(it), explain:`${esc(v.w)} = ${esc(it.vi)}` };
      case "listen": return ex.kids
        ? { q:"🎧 Nghe rồi chọn hình đúng:", say:v.w, options:all.map(o => o.emoji), answer:all.indexOf(it), explain:`${esc(v.w)} = ${esc(it.vi)}`, big:true }
        : { q:"🎧 Nghe rồi chọn từ bạn nghe được:", say:v.w, options:all.map(o => o.v.w), answer:all.indexOf(it), explain:`${esc(v.w)} = ${esc(it.vi)}` };
      case "spell": {
        if (ex.kids) { const letters = shuffle(v.w.replace(/\s/g, "").split("")).join(" ").toUpperCase();
          return { type:"type", q:`<div class="exam-emoji">${it.emoji}</div>Xếp các chữ cái thành từ: <b class="scramble">${esc(letters)}</b>`, html:true, accept:[v.w], answer:0, options:[], say:v.w, placeholder:"Gõ từ…", explain:`${esc(v.w)} = ${esc(it.vi)}` }; }
        return { type:"type", q:`✍️ ${esc(it.def)}<div class="muted" style="font-size:13px">Bắt đầu bằng “${esc(v.w[0])}”, ${v.w.length} ký tự</div>`, html:true, accept:[v.w], answer:0, options:[], placeholder:"Gõ từ…", explain:`${esc(v.w)} = ${esc(it.vi)}` };
      }
      case "tf": { const yes = Math.random() < 0.5, shown = yes ? it : others[0] || it;
        return { q:`<div class="exam-emoji">${shown.emoji}</div>Is this a <b>${esc(v.w)}</b>?`, html:true, say:`Is this a ${v.w}?`, options:["Yes ✅","No ❌"], answer: shown === it ? 0 : 1, explain: shown === it ? `Đúng, đây là ${esc(v.w)}.` : `Không, đây là ${esc(shown.v.w)} (${esc(shown.vi)}).` }; }
      case "missing": { const w = v.w, idx = shuffle([...w].map((c, i) => /[a-z]/i.test(c) ? i : -1).filter(i => i >= 0)).slice(0, Math.max(1, Math.floor(w.length / 3)));
        const masked = [...w].map((c, i) => idx.includes(i) ? "_" : c).join(" ");
        return { type:"type", q:`<div class="exam-emoji">${it.emoji}</div>Điền chữ còn thiếu: <b class="scramble">${esc(masked)}</b>`, html:true, accept:[w], answer:0, options:[], say:w, placeholder:"Gõ cả từ…", explain:`${esc(w)} = ${esc(it.vi)}` }; }
      case "def": return { q:`📖 Từ nào phù hợp với định nghĩa?<div class="exam-def">“${esc(it.def)}”</div>`, html:true, options:all.map(o => o.v.w), answer:all.indexOf(it), explain:`${esc(v.w)} = ${esc(it.vi)}` };
      case "gap": { const re = new RegExp("\\b" + v.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
        if (!it.ex || !re.test(it.ex)) return this.examQ(ex, it, "def", pool);
        return { q:`🧩 Chọn từ điền vào chỗ trống:<div class="exam-def">${esc(it.ex.replace(re, "_____"))}</div><div class="muted" style="font-size:13px">${esc(it.exVi || "")}</div>`, html:true, options:all.map(o => o.v.w), answer:all.indexOf(it), explain:esc(it.ex) }; }
      case "meaning": return { q:`“<b>${esc(v.w)}</b>” <span class="ipa-inline muted">${esc(v.ipa || "")}</span> nghĩa là gì?`, html:true, say:v.w, options:all.map(o => o.vi), answer:all.indexOf(it), explain:esc(it.def || it.ex || "") };
    }
  },
  examRead(id){
    const ex = this.examById(id), bank = (typeof EXAM_READ !== "undefined" && EXAM_READ[id]) || [];
    const qs = shuffle(bank).slice(0, 8).map(([text, q, o, a, why]) => { const oo = shuffle(o.map((t, i) => ({ t, i })));
      return { q:`<div class="exam-notice">${esc(text).replace(/\n/g, "<br>")}</div><b>${esc(q)}</b>`, html:true, options:oo.map(x => x.t), answer:oo.findIndex(x => x.i === a), explain:esc(why) }; });
    if (!qs.length) return toast("Chưa có bài đọc cho kỳ thi này.");
    this.startQuiz({ title:`${ex.icon} ${ex.short} · 📰 Đọc hiểu`, questions: qs, onDone:(sc, n) => { const pct = Math.round(sc / n * 100), key = `exam:${ex.id}:read`;
      if (pct > (this.progress[key] || 0)) { this.progress[key] = pct; saveProgress(this.progress); } this.addXP(Math.round(sc / n * 8)); setTimeout(() => { if (!document.getElementById("exam-section").classList.contains("hidden")) this.render_exam(); }, 50); } });
  },
  /* ---------- Luyện Nói ---------- */
  examSpeak(id){
    const ex = this.examById(id);
    const items = ex.kids
      ? shuffle(ex.items).slice(0, 8).map(it => ({ emoji: it.emoji, ask: "What's this?", askVi: "Đây là gì?", ans: it.v.w, model: `It's a ${it.v.w}.`, vi: it.vi }))
      : shuffle(EXAM_SPEAK[id] || []).slice(0, 6).map(([q, a]) => ({ ask: q, ans: a, model: a }));
    this.xs = { ex, items, i: 0, scores: [], show: false };
    this.renderExamSpeak();
  },
  renderExamSpeak(){
    const S = this.xs, ex = S.ex;
    if (S.i >= S.items.length) {
      const good = S.scores.filter(x => x >= 70).length, pct = Math.round(good / S.items.length * 100), key = `exam:${ex.id}:speak`;
      if (pct > (this.progress[key] || 0)) { this.progress[key] = pct; saveProgress(this.progress); }
      this.addXP(good * 2);
      this.modal(`${ex.icon} Kết quả luyện nói`, `<div class="quiz-card" style="text-align:center"><div style="font-size:40px;font-weight:700;color:var(--primary)">${good}/${S.items.length}</div>
        <p class="muted" style="margin:6px 0 14px">câu đạt từ 70 điểm${!micOK() ? " (máy này không chấm được giọng nói, hãy dùng Chrome/Edge để được chấm)" : ""}</p>
        <button class="btn" onclick="app.examSpeak('${ex.id}')">Luyện lượt mới</button> <button class="btn outline" onclick="app.closeQuiz();app.render_exam()">Xong</button></div>`);
      return;
    }
    const it = S.items[S.i], target = ex.kids ? it.ans : it.model, sc = S.scores[S.i];
    const T = esc(JSON.stringify(target));
    this.modal(`${ex.icon} ${ex.short} · Nói ${S.i + 1}/${S.items.length}`, `
      ${it.emoji ? `<div class="exam-emoji">${it.emoji}</div>` : ""}
      <div class="xs-ask">👩‍🏫 <b>${esc(it.ask)}</b> <button class="mini" onclick="speak(${esc(JSON.stringify(it.ask))})">🔊</button>${it.askVi ? `<div class="muted" style="font-size:13px">${esc(it.askVi)}</div>` : ""}</div>
      <div class="xs-hint">${S.show ? `💡 ${ex.kids ? `Trả lời: <b>${esc(it.model)}</b> hoặc chỉ cần nói <b>${esc(it.ans)}</b> (${esc(it.vi)})` : `Câu mẫu: <i>${esc(it.model)}</i>`} <button class="mini" onclick="speak(${esc(JSON.stringify(it.model))})">🔊</button>`
        : `<button class="btn outline small" onclick="app.xs.show=true;app.renderExamSpeak()">💡 ${ex.kids ? "Gợi ý" : "Xem câu trả lời mẫu"}</button>`}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
        <button class="btn" id="mic-xs" onclick="app.xsRecord()">🎙 ${ex.kids ? "Trả lời" : "Nói câu trả lời (theo câu mẫu)"}</button>
        <button class="btn outline" onclick="app.xs.i++;app.xs.show=false;app.renderExamSpeak()">${sc != null ? "Tiếp ›" : "Bỏ qua ›"}</button></div>
      <div class="live" id="live-xs"></div><div class="result" id="res-xs"></div>
      ${!ex.kids ? `<div class="muted" style="font-size:12px;margin-top:8px">Mẹo: trả lời đủ câu, thêm lý do (because…) và ví dụ. Máy chấm độ rõ khi bạn đọc câu mẫu; tự đặt câu của mình để luyện phản xạ.</div>` : ""}`);
    if (S.i === 0 || S.autoAsk !== S.i) { S.autoAsk = S.i; setTimeout(() => speak(it.ask), 250); }
  },
  xsRecord(){
    const S = this.xs, it = S.items[S.i], ex = S.ex, target = ex.kids ? it.ans : it.model;
    S.show = S.show || !ex.kids;
    startRecording({ id:"xs", word: target, ipa:"", keys:[], sym:null, course:"exam-" + ex.id, kind:"vocab", vocabWord: ex.kids, sentence: true, ms: ex.kids ? 4000 : 9000 });
  },
  examQuiz(id, kind){
    if (kind === "read") return this.examRead(id);
    const ex = this.examById(id), pool = ex.items;
    const n = kind === "mock" ? (ex.kids ? 15 : 20) : 10;
    const kinds = ex.kids ? ["pic","listen","spell","tf","missing"] : ["def","gap","spell","listen","meaning"];
    // ưu tiên từ đã học (để ôn) trộn với từ mới
    const learned = shuffle(pool.filter(it => this.srs(it.v.w))), fresh = shuffle(pool.filter(it => !this.srs(it.v.w)));
    const pickList = shuffle([...learned.slice(0, Math.ceil(n * 0.6)), ...fresh]).slice(0, n);
    const qs = pickList.map((it, i) => this.examQ(ex, it, kind === "mock" ? kinds[i % kinds.length] : kind, pool));
    const label = kind === "mock" ? "📝 Đề luyện" : ({ pic:"👀 Nhìn hình", listen:"🎧 Nghe", spell:"🔤 Chính tả", tf:"✅ Đúng/Sai", missing:"✏️ Chữ còn thiếu", def:"📖 Định nghĩa", gap:"🧩 Điền từ", meaning:"🇻🇳 Nghĩa" })[kind];
    this.startQuiz({ title:`${ex.icon} ${ex.short} · ${label}`, questions: shuffle(qs), onDone:(sc, tot) => {
      const pct = Math.round(sc / tot * 100), key = `exam:${ex.id}:${kind}`;
      if (pct > (this.progress[key] || 0)) this.progress[key] = pct;
      // từ làm đúng → đưa vào ôn tập
      saveProgress(this.progress); this.addXP(Math.round(sc / tot * (kind === "mock" ? 15 : 8)));
      if (kind === "mock") {
        const shields = Math.max(1, Math.round(pct / 20));
        document.getElementById("quiz-body").insertAdjacentHTML("afterbegin", `<div class="quiz-card" style="text-align:center;margin-bottom:10px">${ex.kids ? `<div style="font-size:30px">${"🛡️".repeat(shields)}${"▫️".repeat(5 - shields)}</div><div class="muted">${shields}/5 khiên (ước lượng vui, không phải điểm thi thật)</div>` : `<div class="muted">${pct >= 85 ? "Rất tốt! Bạn nắm chắc từ vựng " + ex.short + "." : pct >= 70 ? "Khá! Ôn thêm các từ sai nhé." : "Cần học thêm từ vựng của kỳ thi này."}</div>`}</div>`);
      }
      setTimeout(() => { if (!document.getElementById("exam-section").classList.contains("hidden")) this.render_exam(); }, 50);
    }});
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, EXAM_METHODS);
