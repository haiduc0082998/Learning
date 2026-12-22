/* ================= BỘ MÁY KHÓA HỌC DÙNG CHUNG (mọi môn) =================
 Mỗi môn: SUBJECT_COURSES[id] = { lang, units:[{ id, title, icon, lessons:[ bài ] }] }
 Loại bài:
  - read : lý thuyết  { t:"read", title, html }  (trong html: <span class="say" data-say="…">…</span> để bấm nghe)
  - cards: thẻ ghi nhớ { t:"cards", title, cards:"mặt trước|mặt sau|ghi chú" (mỗi dòng 1 thẻ), quiz? }
  - quiz : bài kiểm tra { t:"quiz", title, qs:[[câu hỏi, [lựa chọn], đáp án, giải thích]] }
                         hoặc { gen:"tên.bộ.sinh", n } (đề tự sinh, mỗi lần khác nhau)
                         hoặc { from:["id bài thẻ", …] } (tự tạo câu hỏi từ thẻ)
 Hoàn thành: read → bấm “Đã học xong”; cards → xem hết thẻ; quiz → đạt ≥ 70%.
 Mở khóa: chương sau mở khi xong mọi bài của chương trước.
*/
var SUBJECT_COURSES = {};
var SUBJ_GEN = {};          // bộ sinh câu hỏi: name → () => { q, html?, options|accept, answer, explain, type? }
var LANG_NAMES = { "ja-JP":"Nhật", "ko-KR":"Hàn", "zh-CN":"Trung", "vi-VN":"Việt" }, LANG_WARNED = {};

function speakLang(text, lang){
  if (!lang || lang.startsWith("en")) return speak(text);
  try {
    const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (v) u.voice = v; else if (!LANG_WARNED[lang] && (LANG_WARNED[lang] = 1)) toast(`Máy chưa có giọng đọc tiếng ${LANG_NAMES[lang] || lang}. Hãy cài thêm giọng đọc trong cài đặt máy.`);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) { toast("Trình duyệt không hỗ trợ đọc."); }
}
/* Ảnh thật từ Wikimedia Commons (giấy phép tự do, ghi nguồn). Trong khung xem bị chặn ảnh ngoài thì hiện link mở ảnh. */
var PHOTO_PATHS = {"Canadian Pond Weed Leaf Tip.jpg": "8/8e", "Chloroplasts - Microscopic view of Elodea canadensis.jpg": "0/0e", "Copper Sulfate Crystals.jpg": "8/8e", "Grand piano and upright piano.jpg": "c/c8", "Magnesium ribbon burning.jpg": "8/8a", "Newtons Cradle.jpg": "3/37", "Onion root mitosis.jpg": "d/d3", "Pianist hands in black and white (Unsplash).jpg": "6/6d", "Piano Keys.JPG": "d/de", "Prisms.jpg": "7/75", "SEM blood cells.jpg": "8/82", "Soroban (Abacus).JPG": "9/98"};
function realPhoto(file, caption, author){
  const f = file.replace(/ /g, "_"), page = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f);
  const h = PHOTO_PATHS[file], src = h ? `https://upload.wikimedia.org/wikipedia/commons/thumb/${h}/${encodeURIComponent(f)}/960px-${encodeURIComponent(f)}` : "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=960";
  return `<figure class="photo"><a href="${page}" target="_blank" rel="noopener"><img loading="lazy" src="${src}" alt="${caption.replace(/"/g, "&quot;")}" data-alt="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=960" onerror="if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=''}else this.closest('figure').classList.add('noimg')"><span class="photo-off">📷 Bấm để xem ảnh thật</span></a>
    <figcaption>${caption} <span class="muted">· Ảnh: ${author} / Wikimedia Commons</span></figcaption></figure>`;
}
function rint(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
function fmtNum(x){ return Number.isInteger(x) ? String(x) : String(+x.toFixed(4)).replace(".", ","); }
function numAccept(x){ const s = fmtNum(x); return [s, s.replace(",", ".")]; }
function mcNums(ans, spread){ const set = new Set([fmtNum(ans)]); let g = 0; while (set.size < 4 && g++ < 50) { const d = rint(1, spread || 5) * (Math.random() < .5 ? -1 : 1); const v = typeof ans === "number" ? ans + d * (Number.isInteger(ans) ? 1 : 0.5) : ans; set.add(fmtNum(v)); } const o = shuffle([...set]); return { options:o, answer:o.indexOf(fmtNum(ans)) }; }

var SUBJECT_ENGINE = {
  course(id){ return SUBJECT_COURSES[id]; },
  subjMeta(id){ return SUBJECTS.find(s => s.id === id); },
  lessonKey(sid, L){ return `sub:${sid}:${L.id}`; },
  lessonDone(sid, L){ return !!this.progress[this.lessonKey(sid, L)]; },
  unitDone(sid, u){ return u.lessons.every(L => this.lessonDone(sid, L)); },
  unitOpen(sid, i){ const c = this.course(sid), u = c.units[i], p = this.progress.profile;
    if (i === 0 || this.progress[`subskip:${sid}`]) return true;
    if (p && p.mode === "adult") return true;                                   // người lớn: mở hết
    if (p && p.grade && u.grades && u.grades[0] <= p.grade) return true;        // chương của lớp mình và lớp dưới: mở sẵn
    return this.unitDone(sid, c.units[i - 1]); },
  subjStats(sid){ const c = this.course(sid); if (!c) return null; const all = c.units.flatMap(u => u.lessons); const d = all.filter(L => this.lessonDone(sid, L)).length; return { done:d, total:all.length, pct: all.length ? Math.round(d / all.length * 100) : 0 }; },
  parseCards(L){ if (!L._cards) L._cards = L.cards.trim().split("\n").map(x => { const [f, b, n] = x.split("|"); return { f:f.trim(), b:(b || "").trim(), n:(n || "").trim() }; }); return L._cards; },
  findLesson(sid, lid){ for (const u of this.course(sid).units) { const L = u.lessons.find(x => x.id === lid); if (L) return { u, L }; } return null; },
  cardKey(sid, c){ return `srs:${sid}:${c.f}`; },
  subjDue(sid){ const t = dayKey(), out = []; this.course(sid).units.forEach(u => u.lessons.filter(L => L.t === "cards").forEach(L => this.parseCards(L).forEach(c => { const s = this.progress[this.cardKey(sid, c)]; if (s && s.d <= t) out.push({ c, L }); }))); return out; },

  openSubjectCourse(sid, grade){ const p = this.progress.profile, c = this.course(sid);
    if (grade === undefined) grade = p && p.grade && c.units.some(u => u.grades && unitFits(u, p.grade, [])) ? p.grade : null;
    this.subj = { id: sid, lesson: null, open: null, grade: grade || null }; this.show("subject"); window.scrollTo(0, 0); },
  render_subject(){
    const S = this.subj; if (!S) return this.show("portal");
    const sid = S.id, c = this.course(sid), m = this.subjMeta(sid), st = this.subjStats(sid);
    if (S.lesson) return this.renderSubjLesson();
    const due = this.subjDue(sid).length, curU = c.units.findIndex((u, i) => (!S.grade || unitFits(u, S.grade, [])) && this.unitOpen(sid, i) && !this.unitDone(sid, u));
    document.getElementById("subject-view").innerHTML = `
      <button class="btn outline small" onclick="app.show('portal')">← Cổng ILOW</button>
      <div class="exam-hero" style="--ec:${m.color};margin-top:12px">
        <div style="flex:1;min-width:220px"><div class="eh-name">${m.icon} ${esc(m.name)}</div><div class="muted" style="margin:4px 0 8px">${esc(m.desc)}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${st.pct}%;background:${m.color}"></div></div><div class="progress-text">${st.done}/${st.total} bài · ${c.units.length} chương</div></div>
        <div class="wh-actions">${due ? `<button class="btn" style="background:${m.color};border-color:${m.color}" onclick="app.subjReview('${sid}')">🧠 Ôn ${due} thẻ đến hạn</button>` : ""}
          ${curU >= 0 ? `<button class="btn ${due ? "outline" : ""}" onclick="app.subjContinue('${sid}')">Học tiếp ›</button>` : ""}</div></div>
      ${c.note ? `<div class="info" style="margin-bottom:12px">${c.note}</div>` : ""}
      ${(() => { const gs = [...new Set(c.units.filter(u => u.grades).flatMap(u => { const r = []; for (let g = u.grades[0]; g <= u.grades[1]; g++) r.push(g); return r; }))].sort((a, b) => a - b);
        if (!gs.length) return ""; const p = this.progress.profile;
        return `<div class="grade-filter"><span class="muted">Lọc theo lớp:</span><button class="chip ${!S.grade ? "on" : ""}" onclick="app.subj.grade=null;app.subj.open=null;app.render_subject()">Tất cả</button>${gs.map(g => `<button class="chip ${S.grade === g ? "on" : ""}" onclick="app.subj.grade=${g};app.subj.open=null;app.render_subject()">Lớp ${g}${p && p.grade === g ? " ⭐" : ""}</button>`).join("")}</div>
          ${S.grade && !c.units.some(u => unitFits(u, S.grade, [])) ? `<div class="info">🚧 Chưa có chương riêng cho lớp ${S.grade}. ${esc(GRADE_SOON[sid] || "Phần này đang được soạn.")}</div>` : ""}`; })()}
      <div class="road-stages">${c.units.map((u, i) => { if (S.grade && !unitFits(u, S.grade, [])) return "";
        const open = this.unitOpen(sid, i), done = this.unitDone(sid, u), d = u.lessons.filter(L => this.lessonDone(sid, L)).length;
        const firstVis = S.grade ? c.units.findIndex(x => unitFits(x, S.grade, []) && !this.unitDone(sid, x)) : -1;
        const expanded = S.open === u.id || (S.open == null && i === (S.grade ? (firstVis < 0 ? c.units.findIndex(x => unitFits(x, S.grade, [])) : firstVis) : (curU < 0 ? 0 : curU)));
        return `<div class="stage ${done ? "done" : ""} ${open ? "" : "locked"} ${i === curU ? "current" : ""}">
          <div class="stage-head" onclick="app.subj.open='${u.id}';app.render_subject()"><div class="stage-num">${done ? "✓" : open ? esc(u.icon || String(i + 1)) : "🔒"}</div>
            <div style="flex:1"><b>Chương ${i + 1}: ${esc(u.title)}</b>${u.grades ? ` <span class="tag grade-tag">${gradesText(u.grades)}</span>` : ""}<div class="progress-bar"><div class="progress-fill" style="width:${Math.round(d / u.lessons.length * 100)}%"></div></div>
            <div class="progress-text">${open ? `${d}/${u.lessons.length} bài` : "Hoàn thành chương trước để mở khóa"}</div></div><span class="muted">${expanded ? "▴" : "▾"}</span></div>
          ${expanded ? `<div class="stage-lessons">${u.lessons.map(L => { const ok = this.lessonDone(sid, L), best = this.progress[`subq:${sid}:${L.id}`];
            return `<div class="road-lesson ${ok ? "ok" : ""}"><span class="rl-ico">${ok ? "✅" : { read:"📖", cards:"🃏", quiz:"✍️" }[L.t]}</span>
              <div style="flex:1">${esc(L.title)}<div class="muted" style="font-size:12px">${(L.t === "read" ? "Lý thuyết" : L.t === "cards" ? `Thẻ ghi nhớ · ${this.parseCards(L).length} thẻ` : L.gen ? "Bài tập tự sinh · mỗi lần một đề mới" : "Bài kiểm tra")}${best != null ? ` · cao nhất ${best}%` : ""}</div></div>
              <button class="btn small ${ok ? "outline" : ""}" ${open ? "" : "disabled"} onclick="app.openSubjLesson('${sid}','${L.id}')">${ok ? "Ôn lại" : "Học"} ›</button></div>`; }).join("")}</div>` : ""}</div>`; }).join("")}</div>
      <div class="muted" style="font-size:12px;margin-top:14px">Đã biết phần đầu? <a href="#" onclick="app.progress['subskip:${sid}']=!app.progress['subskip:${sid}'];saveProgress(app.progress);app.render_subject();return false" style="text-decoration:underline">${this.progress[`subskip:${sid}`] ? "Khóa lại theo thứ tự" : "Mở khóa tất cả chương"}</a></div>`;
  },
  subjContinue(sid){ const c = this.course(sid), g = this.subj && this.subj.id === sid ? this.subj.grade : null; for (let i = 0; i < c.units.length; i++) { if (g && !unitFits(c.units[i], g, [])) continue; if (!this.unitOpen(sid, i)) break; const L = c.units[i].lessons.find(L => !this.lessonDone(sid, L)); if (L) return this.openSubjLesson(sid, L.id); } },
  openSubjLesson(sid, lid){ this.subj = { ...(this.subj || {}), id: sid, lesson: lid }; const { L } = this.findLesson(sid, lid); if (L.t === "quiz") { this.subj.lesson = null; this.render_subject(); return this.runSubjQuiz(sid, L); } this.show("subject"); window.scrollTo(0, 0); },
  markSubjDone(sid, lid, silent){ const { L } = this.findLesson(sid, lid); const k = this.lessonKey(sid, L); if (!this.progress[k]) { this.progress[k] = dayKey(); saveProgress(this.progress); this.addXP(5); if (!silent) toast("✅ Hoàn thành bài!"); } },
  nextSubjLesson(sid, lid){ const all = this.course(sid).units.flatMap(u => u.lessons), i = all.findIndex(L => L.id === lid); return all[i + 1] || null; },
  renderSubjLesson(){
    const S = this.subj, sid = S.id, { u, L } = this.findLesson(sid, S.lesson), c = this.course(sid), m = this.subjMeta(sid), next = this.nextSubjLesson(sid, L.id);
    let body = "";
    if (L.t === "read") body = `<div class="subj-read">${L.html}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn" onclick="app.markSubjDone('${sid}','${L.id}');${next ? `app.openSubjLesson('${sid}','${next.id}')` : "app.subj.lesson=null;app.render_subject()"}">✓ Đã học xong${next ? " · Bài tiếp ›" : ""}</button></div>`;
    if (L.t === "cards") { const cards = this.parseCards(L), seen = cards.filter(x => this.progress[this.cardKey(sid, x)]).length;
      body = `<div class="muted" style="margin-bottom:8px">Đã xem ${seen}/${cards.length} thẻ. Bấm thẻ để lật, rồi chọn “Nhớ rồi / Chưa nhớ”. Thẻ sẽ được hẹn ôn lại đúng lúc sắp quên.</div>
        <button class="btn" onclick="app.subjFlash('${sid}','${L.id}')">🃏 Học thẻ</button>
        <div class="sc-grid">${cards.map(x => `<button class="sc ${this.progress[this.cardKey(sid, x)] ? "seen" : ""}" onclick="${c.lang ? `speakLang(${esc(JSON.stringify(x.f))},'${c.lang}')` : ""}"><b class="${c.lang ? "sc-big" : ""}">${esc(x.f)}</b><span>${esc(x.b)}</span>${x.n ? `<small>${esc(x.n)}</small>` : ""}</button>`).join("")}</div>`; }
    document.getElementById("subject-view").innerHTML = `
      <button class="btn outline small" onclick="app.subj.lesson=null;app.render_subject()">← ${m.icon} ${esc(m.name)}</button>
      <div class="muted" style="margin:12px 0 2px">Chương: ${esc(u.title)}</div><h2 style="margin-bottom:12px">${esc(L.title)}</h2>${body}`;
    document.querySelectorAll("#subject-view .say").forEach(el => el.onclick = () => speakLang(el.dataset.say || el.textContent, el.dataset.lang || c.lang || "en-GB"));
    if (L.after && typeof this[L.after] === "function") this[L.after](L, sid);
  },
  /* ---------- Thẻ ghi nhớ của môn ---------- */
  subjFlash(sid, lid){ const { L } = this.findLesson(sid, lid), cards = this.parseCards(L); const q = [...cards.filter(x => !this.progress[this.cardKey(sid, x)]), ...cards.filter(x => this.progress[this.cardKey(sid, x)])];
    this.sf = { sid, lid, queue: q.map(c => ({ c, L })), total: q.length, done: 0, flipped: false }; this.renderSubjFlash(); },
  subjReview(sid){ const q = shuffle(this.subjDue(sid)); this.sf = { sid, lid: null, queue: q, total: q.length, done: 0, flipped: false }; this.renderSubjFlash(); },
  renderSubjFlash(){
    const F = this.sf, c = this.course(F.sid);
    if (!F.queue.length) {
      if (F.lid) { const { L } = this.findLesson(F.sid, F.lid); if (this.parseCards(L).every(x => this.progress[this.cardKey(F.sid, x)])) this.markSubjDone(F.sid, F.lid, true); }
      this.modal("Xong lượt thẻ 🎉", `<div class="quiz-card" style="text-align:center"><p style="margin-bottom:12px">Bạn đã ôn ${F.done} lượt thẻ.</p><button class="btn" onclick="app.closeQuiz();app.render_subject()">Xong</button></div>`); return;
    }
    const { c: x } = F.queue[0], L = c.lang;
    this.modal(`🃏 ${F.done + 1} · còn ${F.queue.length} thẻ`, `<div class="flash ${F.flipped ? "flipped" : ""}" onclick="app.sf.flipped=true;app.renderSubjFlash()">
        <div class="flash-word ${L ? "sc-big" : ""}">${esc(x.f)}</div>
        ${L ? `<button class="btn outline small" onclick="event.stopPropagation();speakLang(${esc(JSON.stringify(x.f))},'${L}')">🔊 Nghe</button>` : ""}
        ${F.flipped ? `<div class="flash-back"><div class="flash-vi">${esc(x.b)}</div>${x.n ? `<div class="muted">${esc(x.n)}</div>` : ""}</div>` : `<div class="muted" style="margin-top:10px">Bấm để lật thẻ</div>`}</div>
      <div class="flash-actions">${F.flipped ? `<button class="btn rec" onclick="app.rateSubjFlash(false)">😕 Chưa nhớ</button><button class="btn" style="background:var(--success);border-color:var(--success)" onclick="app.rateSubjFlash(true)">🙂 Nhớ rồi</button>` : `<button class="btn" onclick="app.sf.flipped=true;app.renderSubjFlash()">Lật thẻ</button>`}</div>`);
    if (L && !F.flipped && F.autoSaid !== F.done) { F.autoSaid = F.done; setTimeout(() => speakLang(x.f, L), 200); }
  },
  rateSubjFlash(ok){
    const F = this.sf, item = F.queue.shift(), k = this.cardKey(F.sid, item.c), s = this.progress[k] || { b:0, d:dayKey() };
    if (ok) { s.b = Math.min(5, s.b + 1); s.d = addDays(dayKey(), SRS_DAYS[s.b]); } else { s.b = 1; s.d = dayKey(); F.queue.push(item); }
    this.progress[k] = s; saveProgress(this.progress); F.done++; F.flipped = false; this.addXP(1);
    if (F.done > F.total * 3) F.queue = [];
    this.renderSubjFlash();
  },
  /* ---------- Bài kiểm tra ---------- */
  cardQs(sid, ids, n){
    const c = this.course(sid), pool = ids.flatMap(id => this.parseCards(this.findLesson(sid, id).L));
    return shuffle(pool).slice(0, n).map((x, i) => {
      const others = [], usedF = new Set([x.f]), usedB = new Set([x.b]), kind = i % 3;
      for (const o of shuffle(pool)) { if (others.length >= 3) break; if (usedF.has(o.f) || usedB.has(o.b)) continue; others.push(o); usedF.add(o.f); usedB.add(o.b); }
      if (kind === 0) { const o = shuffle([x, ...others]); return { q:`<span class="${c.lang ? "sc-big" : ""}" style="font-size:${c.lang ? 44 : 22}px">${esc(x.f)}</span><div class="muted">nghĩa là / đọc là?</div>`, html:true, options:o.map(z => z.b), answer:o.indexOf(x), explain:`${esc(x.f)} = ${esc(x.b)}${x.n ? " · " + esc(x.n) : ""}` }; }
      if (kind === 1 || !c.lang) { const o = shuffle([x, ...others]); return { q:`Chọn đúng: <b>${esc(x.b)}</b>`, html:true, options:o.map(z => z.f), answer:o.indexOf(x), explain:`${esc(x.b)} = ${esc(x.f)}`, big: !!c.lang && x.f.length <= 3 }; }
      const o = shuffle([x, ...others]); return { q:"🔊 Nghe rồi chọn đúng:", sayLang:[x.f, c.lang], options:o.map(z => z.f), answer:o.indexOf(x), explain:`${esc(x.f)} = ${esc(x.b)}`, big: x.f.length <= 3 };
    });
  },
  runSubjQuiz(sid, L){
    let qs;
    if (L.gen) { const gens = L.gen.split(","); qs = Array.from({ length: L.n || 10 }, (_, i) => SUBJ_GEN[gens[i % gens.length].trim()]()); }
    else if (L.from) qs = this.cardQs(sid, L.from, L.n || 10);
    else qs = shuffle(L.qs).slice(0, L.n || L.qs.length).map(([q, o, a, why]) => { const oo = o.map((t, i) => ({ t, i })), sh = shuffle(oo); return { q:esc(q), html:true, options:sh.map(z => z.t), answer:sh.findIndex(z => z.i === a), explain:esc(why || "") }; });
    qs = qs.map(q => q.type === "type" ? { answer:0, options:[], ...q } : q);
    this.startQuiz({ title:`✍️ ${L.title}`, questions: shuffle(qs), onDone:(sc, n) => {
      const pct = Math.round(sc / n * 100), k = `subq:${sid}:${L.id}`;
      if (pct > (this.progress[k] || 0)) this.progress[k] = pct;
      saveProgress(this.progress); this.addXP(Math.round(sc / n * 10));
      if (pct >= 70) this.markSubjDone(sid, L.id, true);
      const next = this.nextSubjLesson(sid, L.id);
      document.getElementById("quiz-body").insertAdjacentHTML("beforeend", `<div style="text-align:center;margin-top:10px">${pct >= 70 ? `<div style="color:var(--success);font-weight:700;margin-bottom:8px">✅ Đạt! Bài đã hoàn thành.</div>${next ? `<button class="btn" onclick="app.closeQuiz();app.openSubjLesson('${sid}','${next.id}')">Bài tiếp: ${esc(next.title)} ›</button>` : ""}` : `<div class="muted" style="margin-bottom:8px">Cần đạt 70% để hoàn thành. ${L.gen ? "Làm lại sẽ có đề mới." : ""}</div><button class="btn" onclick="app.closeQuiz();app.runSubjQuiz('${sid}', app.findLesson('${sid}','${L.id}').L)">Làm lại</button>`}</div>`);
      setTimeout(() => { if (!document.getElementById("subject-section").classList.contains("hidden")) this.render_subject(); }, 30);
    }});
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, SUBJECT_ENGINE);
