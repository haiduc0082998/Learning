/* ================= ILOW – Internet Learning Online Web =================
 Cổng nhiều môn học. Mỗi môn là một "khung" riêng; dùng chung lõi: tài khoản, XP, chuỗi ngày, huy hiệu,
 thẻ ghi nhớ (lặp lại ngắt quãng), quiz, lộ trình mở khóa, buổi học mỗi ngày.
 Tiếng Anh đã chạy; các môn khác đang xây dựng (status: "soon").
*/
var SUBJECTS = [
  { id:"en", group:"lang", icon:"🇬🇧", name:"Tiếng Anh", status:"live", color:"#6366f1", section:"home",
    desc:"Phát âm IPA, từ vựng A1→C2, ngữ pháp, nghe, giao tiếp, luyện thi Cambridge." },
  { id:"ja", group:"lang", icon:"🇯🇵", name:"Tiếng Nhật", status:"soon", color:"#ef4444",
    desc:"Hiragana, Katakana, Kanji và lộ trình JLPT.",
    plan:["Bảng chữ Hiragana & Katakana (có thứ tự nét)","JLPT N5 – giao tiếp cơ bản","JLPT N4","JLPT N3","JLPT N2","JLPT N1"],
    features:["Thẻ Kanji ôn tập lặp lại ngắt quãng","Luyện viết theo nét","Nghe hội thoại & chấm phát âm","Ngữ pháp theo cấp JLPT"] },
  { id:"ko", group:"lang", icon:"🇰🇷", name:"Tiếng Hàn", status:"soon", color:"#0ea5e9",
    desc:"Hangul, giao tiếp và lộ trình TOPIK.",
    plan:["Bảng chữ Hangul & cách ghép âm","TOPIK I – cấp 1","TOPIK I – cấp 2","TOPIK II – cấp 3–4","TOPIK II – cấp 5–6"],
    features:["Ghép âm Hangul tương tác","Từ vựng theo chủ đề","Kính ngữ & đuôi câu","Luyện nghe – nói có chấm điểm"] },
  { id:"zh", group:"lang", icon:"🇨🇳", name:"Tiếng Trung", status:"soon", color:"#f59e0b",
    desc:"Pinyin, thanh điệu, chữ Hán và lộ trình HSK.",
    plan:["Pinyin & 4 thanh điệu","HSK 1","HSK 2","HSK 3","HSK 4","HSK 5–6"],
    features:["Luyện thanh điệu có chấm phát âm","Chữ Hán: bộ thủ & thứ tự nét","Từ vựng HSK ôn tập lặp lại","Hội thoại tình huống"] },
  { id:"math", group:"sci", icon:"📐", name:"Toán", status:"soon", color:"#10b981",
    desc:"Từ tiểu học đến THPT, ôn thi vào 10 và tốt nghiệp THPT.",
    plan:["Tiểu học: số học, hình học cơ bản","THCS lớp 6–9: đại số, hình học","Ôn thi vào lớp 10","THPT lớp 10–12: hàm số, lượng giác, tích phân, xác suất","Ôn thi tốt nghiệp THPT"],
    features:["Bài tập tự chấm, giải thích từng bước","Đồ thị & hình học tương tác","Lộ trình theo lớp, mở khóa dần","Đề luyện bấm giờ"] },
  { id:"phys", group:"sci", icon:"⚛️", name:"Vật lý", status:"soon", color:"#3b82f6",
    desc:"Cơ, nhiệt, điện, quang… kèm mô phỏng thí nghiệm.",
    plan:["Khoa học tự nhiên 6–9 (phần Vật lý)","Lớp 10: động học, động lực học, năng lượng","Lớp 11: dao động, sóng, điện trường","Lớp 12: vật lý nhiệt, từ trường, hạt nhân","Ôn thi tốt nghiệp THPT"],
    features:["Mô phỏng thí nghiệm tương tác","Công thức & đơn vị có giải thích","Bài tập theo dạng, chấm tự động"] },
  { id:"chem", group:"sci", icon:"🧪", name:"Hóa học", status:"soon", color:"#a855f7",
    desc:"Bảng tuần hoàn, phản ứng, cân bằng phương trình, hữu cơ.",
    plan:["Khoa học tự nhiên 6–9 (phần Hóa học)","Lớp 10: nguyên tử, bảng tuần hoàn, liên kết","Lớp 11: cân bằng hóa học, hữu cơ cơ bản","Lớp 12: hữu cơ nâng cao, kim loại","Ôn thi tốt nghiệp THPT"],
    features:["Bảng tuần hoàn tương tác","Luyện cân bằng phương trình","Thẻ ghi nhớ công thức & tên chất"] },
  { id:"bio", group:"sci", icon:"🧬", name:"Sinh học", status:"soon", color:"#22c55e",
    desc:"Tế bào, di truyền, cơ thể người, sinh thái.",
    plan:["Khoa học tự nhiên 6–9 (phần Sinh học)","Lớp 10: tế bào, vi sinh vật","Lớp 11: sinh lý thực vật & động vật","Lớp 12: di truyền, tiến hóa, sinh thái","Ôn thi tốt nghiệp THPT"],
    features:["Sơ đồ & hình ảnh tương tác","Bài tập di truyền từng bước","Thẻ ghi nhớ thuật ngữ"] },
  { id:"van", group:"skill", icon:"📚", name:"Ngữ văn", status:"soon", color:"#e11d48",
    desc:"Tiếng Việt, chính tả, biện pháp tu từ, làm văn, văn học dân gian & tác giả.", plan:[], features:[] },
  { id:"soroban", group:"skill", icon:"🧮", name:"Soroban", status:"soon", color:"#d97706",
    desc:"Bàn tính Nhật: gạt hạt trên màn hình, công thức bạn nhỏ, bạn lớn, tính nhẩm Flash Anzan.", plan:[], features:[] },
  { id:"piano", group:"skill", icon:"🎹", name:"Piano", status:"soon", color:"#334155",
    desc:"Bàn phím bấm ra tiếng, đọc nốt khóa Sol & khóa Fa, trường độ, luyện tai và tập đàn theo bản nhạc.", plan:[], features:[] }
];
// môn nào đã có nội dung khóa học thì chuyển sang "live"
SUBJECTS.forEach(s => { if (s.id !== "en" && typeof SUBJECT_COURSES !== "undefined" && SUBJECT_COURSES[s.id]) { s.status = "live"; s.section = "subject"; } });
var SUBJECT_GROUPS = [["lang","🌏 Ngoại ngữ"],["sci","🔬 Toán & Khoa học tự nhiên"],["skill","📚 Ngữ văn & Kỹ năng"]];

var SUBJECT_METHODS = {
  enSummary(){
    const P = this.progress, cur = this.currentStage ? CURRICULUM[this.currentStage()] : null;
    const words = Object.keys(P).filter(k => k.startsWith("srs:") && !/^srs:[a-z]+:/.test(k)).length;
    return { cur, words, stages: this.stageDone ? CURRICULUM.filter(s => this.stageDone(s.idx)).length : 0 };
  },
  render_portal(){
    if (this.applyProfile) this.applyProfile();
    const xp = this.totalXP ? this.totalXP() : 0, streak = this.streak ? this.streak() : 0, badges = Object.keys(this.progress.badges || {}).length;
    const en = this.enSummary();
    document.getElementById("portal-view").innerHTML = `
      <div class="portal-hero">
        <div class="ph-logo">ILOW</div>
        <div class="ph-sub"><b>I</b>nternet <b>L</b>earning <b>O</b>nline <b>W</b>eb</div>
        ${this.profile && this.profile() ? "" : `<p>Một nơi học nhiều thứ: ngoại ngữ, Toán và khoa học tự nhiên. Chọn môn bên dưới để bắt đầu: mỗi môn có lộ trình mở khóa dần, thẻ ghi nhớ và bài luyện.</p>`}
        <div class="ph-stats"><span>🔥 <b>${streak}</b> ngày liên tiếp</span><span>💎 <b>${xp}</b> XP</span><span>🏅 <b>${badges}</b> huy hiệu</span><span>🃏 <b>${en.words}</b> từ đã học</span></div>
      </div>
      ${this.forYouHTML ? this.forYouHTML() : ""}
      <div class="advisor-box">${this.advisorHTML()}</div>
      <h3 class="portal-h" style="margin-top:22px">📚 Tất cả môn học</h3>
      ${SUBJECT_GROUPS.map(([g, title]) => `<h3 class="portal-h">${title}</h3>
        <div class="subj-grid">${SUBJECTS.filter(s => s.group === g).map(s => `<button class="subj ${s.status}" style="--sc:${s.color}" onclick="app.openSubject('${s.id}')">
          <span class="sj-ico">${s.icon}</span><b>${esc(s.name)}</b><small>${esc(s.desc)}</small>
          ${s.status === "live" ? `<span class="sj-tag live">${s.id === "en" ? `Đang học${en.cur ? ` · ${en.cur.id}` : ""}` : (() => { const st = this.subjStats(s.id); return st.done ? `${st.done}/${st.total} bài` : "Bắt đầu học"; })()}</span>` : `<span class="sj-tag">Sắp ra mắt${this.progress["interest:" + s.id] ? " · 🔔" : ""}</span>`}</button>`).join("")}</div>`).join("")}
      <div class="muted" style="font-size:12px;margin-top:18px;text-align:center">Tiến độ, XP, chuỗi ngày và huy hiệu dùng chung cho mọi môn. Đăng nhập để đồng bộ giữa các thiết bị.</div>`;
  },
  openSubject(id){
    const s = SUBJECTS.find(x => x.id === id);
    if (s.status === "live") { if (s.id !== "en") return this.openSubjectCourse(id); this.show(s.section); window.scrollTo(0, 0); return; }
    const on = !!this.progress["interest:" + id];
    this.modal(`${s.icon} ${s.name} · Sắp ra mắt`, `
      <p style="margin-bottom:10px">${esc(s.desc)}</p>
      <h4 style="margin:10px 0 6px">🗺️ Lộ trình dự kiến</h4>
      <ol class="sj-plan">${s.plan.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
      <h4 style="margin:12px 0 6px">✨ Tính năng dự kiến</h4>
      <ul class="sj-feat">${s.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <p class="muted" style="font-size:13px;margin:10px 0">Dùng chung lõi ILOW: XP, chuỗi ngày, huy hiệu, ôn tập lặp lại ngắt quãng, buổi học mỗi ngày và cố vấn AI.</p>
      <button class="btn ${on ? "outline" : ""}" onclick="app.toggleInterest('${id}')">${on ? "🔔 Đã đăng ký quan tâm" : "🔔 Báo tôi khi ra mắt"}</button>
      <button class="btn outline" onclick="app.closeQuiz();app.show('home')">Học Tiếng Anh trước ›</button>`);
  },
  toggleInterest(id){
    const k = "interest:" + id; if (this.progress[k]) delete this.progress[k]; else this.progress[k] = dayKey();
    saveProgress(this.progress); toast(this.progress[k] ? "Đã ghi nhận! ILOW sẽ báo khi môn này ra mắt." : "Đã bỏ đăng ký.");
    this.openSubject(id); this.render_portal();
  },

  /* ================= 🤖 CỐ VẤN HỌC TẬP ================= */
  advisorFacts(){
    const P = this.progress, today = dayKey();
    const si = this.currentStage ? this.currentStage() : 0, st = CURRICULUM[si];
    const items = st.lessons.map(L => this.lessonInfo(st, L)), next = items.find(x => !x.done && !x.locked);
    const plan = P["day:" + today], due = this.srsDue ? this.srsDue().length : 0;
    const weakGram = GRAMMAR.filter(g => P["gscore:" + g.id] != null && P["gscore:" + g.id] < 70).map(g => g.title);
    const lisLevel = LISTENING.filter(p => p.level === st.level), lisDone = lisLevel.filter(p => (P["lis:" + p.id] || 0) >= 67).length;
    const lowSpeak = Object.entries(P).filter(([k, v]) => k.startsWith("score:") && v < 60).length;
    const xpToday = P["xp:" + today] || 0, goal = P.goal || 30;
    const exams = EXAMS.map(e => ({ exam: e.short, learned: this.examStats(e).learned, total: e.items.length, mock: P[`exam:${e.id}:mock`] ?? null }));
    return { level: st.level, stage: `${st.id} – ${st.title}`, stageDone: items.filter(x => x.done).length, stageTotal: items.length, nextLesson: next ? next.title : null,
      placement: P.placement ? P.placement.level : null, dueReviews: due, dailyDone: !!(plan && plan.finished), dailyWords: this.dailyN ? this.dailyN() : 10,
      streak: this.streak ? this.streak() : 0, xpToday, goal, weakGrammar: weakGram.slice(0, 3), listeningAtLevel: `${lisDone}/${lisLevel.length}`,
      wordsLearned: Object.keys(P).filter(k => k.startsWith("srs:") && !/^srs:[a-z]+:/.test(k)).length, lowPronunciation: lowSpeak, exams: exams.filter(e => e.learned || e.mock != null) };
  },
  advisorRules(f){
    const tips = [];
    if (!f.placement) tips.push({ icon:"🧭", title:"Làm bài kiểm tra xếp trình độ", why:"Để ILOW mở đúng lộ trình, không phải học lại phần đã biết.", min:12, act:"placement" });
    if (f.dueReviews > 0) tips.push({ icon:"🧠", title:`Ôn ${f.dueReviews} từ đến hạn`, why:"Ôn đúng lúc sắp quên giúp nhớ lâu gấp nhiều lần.", min:Math.max(3, Math.ceil(f.dueReviews / 6)), act:"review" });
    if (!f.dailyDone) tips.push({ icon:"📅", title:"Hoàn thành buổi học hôm nay", why:`Từ mới (${f.dailyWords} từ) + ngữ pháp + bài tập, giữ nhịp học đều.`, min:15, act:"daily" });
    if (f.nextLesson) tips.push({ icon:"🗺️", title:`Lộ trình ${f.stage}: ${f.nextLesson}`, why:`Bạn đã xong ${f.stageDone}/${f.stageTotal} bài của lộ trình này.`, min:10, act:"next" });
    if (f.weakGrammar.length) tips.push({ icon:"📘", title:`Ôn lại ngữ pháp: ${f.weakGrammar[0]}`, why:"Điểm bài tập chủ điểm này còn dưới 70%.", min:10, act:"grammar" });
    if (f.lowPronunciation > 5) tips.push({ icon:"🎙️", title:"Luyện lại phát âm từ chưa đạt", why:`Có ${f.lowPronunciation} lần đọc dưới 60 điểm.`, min:8, act:"weak" });
    if (f.streak === 0) tips.push({ icon:"🔥", title:"Bắt đầu chuỗi ngày học", why:"Chỉ cần đạt mục tiêu XP hôm nay để giữ lửa.", min:5, act:"daily" });
    SUBJECTS.filter(x => x.status === "live" && x.id !== "en").forEach(x => { const due = this.subjDue(x.id).length, st = this.subjStats(x.id);
      if (due) tips.push({ icon:x.icon, title:`${x.name}: ôn ${due} thẻ đến hạn`, why:"Giữ trí nhớ cho môn bạn đang học.", min:Math.max(3, Math.ceil(due / 6)), act:"subj:" + x.id });
      else if (st.done && st.done < st.total) tips.push({ icon:x.icon, title:`${x.name}: học tiếp (${st.done}/${st.total} bài)`, why:"Đều đặn mỗi ngày một bài.", min:10, act:"subj:" + x.id }); });
    return tips.slice(0, 5);
  },
  advisorHTML(){
    const f = this.advisorFacts(), ai = this.aiPlan && this.aiPlan.day === dayKey() ? this.aiPlan : null;
    const tips = ai ? ai.plan : this.advisorRules(f);
    return `<div class="advisor">
      <div class="adv-head"><span class="adv-ico">🧭</span><div style="flex:1"><b>Cố vấn học tập ILOW</b>
        <div class="muted" style="font-size:13px">${ai ? esc(ai.assessment) : `Bạn đang ở <b>${f.level}</b> · ${esc(f.stage)} · 🔥 ${f.streak} ngày · ${f.xpToday}/${f.goal} XP hôm nay`}</div></div>
        ${caps.sample ? `<button class="btn small" id="adv-ai" onclick="app.askAdvisor()">${ai ? "🔄 Hỏi lại AI" : "✨ Lập kế hoạch bằng AI"}</button>` : ""}</div>
      ${tips.length ? `<div class="adv-list">${tips.map((t, i) => `<div class="adv-item"><span class="ai-ico">${t.icon || "👉"}</span><div style="flex:1"><b>${esc(t.title)}</b><div class="muted" style="font-size:13px">${esc(t.why)}${t.min ? ` · ~${t.min} phút` : ""}</div></div>
        <button class="btn small" onclick="app.advisorGo('${esc(t.act || "")}')">Làm ›</button></div>`).join("")}</div>`
        : `<div class="muted">Tuyệt vời! Bạn đã làm hết việc hôm nay. Thử một đề luyện Cambridge hoặc tra từ mới trong Kho từ điển nhé.</div>`}
      ${ai && ai.tip ? `<div class="adv-tip">💡 ${esc(ai.tip)}</div>` : ""}
      ${!caps.sample ? `<div class="muted" style="font-size:11px;margin-top:6px">Gợi ý dựa trên tiến độ của bạn.</div>` : ""}</div>`;
  },
  async askAdvisor(){
    const btn = document.getElementById("adv-ai"); if (btn) { btn.disabled = true; btn.textContent = "AI đang phân tích…"; }
    const f = this.advisorFacts();
    const prompt = `Bạn là cố vấn học tập của ILOW (nền tảng học trực tuyến; hiện học viên đang học Tiếng Anh). Dựa trên dữ liệu tiến độ JSON dưới đây, hãy viết bằng tiếng Việt, thân thiện, ngắn gọn.
Trả về DUY NHẤT JSON: {"assessment": "1 câu nhận xét tình hình", "plan": [{"icon":"1 emoji","title":"việc cần làm (≤ 60 ký tự)","why":"lý do ngắn","min": số phút,"act":"một trong: review, daily, next, grammar, weak, listen, vocab, exam, dict, phrasal, placement, roadmap"}], "tip": "1 mẹo học cụ thể"}
Kế hoạch 3–4 việc cho hôm nay, ưu tiên việc quan trọng nhất trước, tổng thời gian khoảng 30–45 phút.
Dữ liệu: ${JSON.stringify(f)}`;
    try {
      let a;
      if (caps.sample.json) a = await caps.sample.json(prompt, { modelTier:"quick", cache:false });
      else { const out = await caps.sample(prompt, { modelTier:"quick", cache:false }); a = JSON.parse(out.text.replace(/^[^{]*/, "").replace(/[^}]*$/, "")); }
      if (!a || !Array.isArray(a.plan)) throw new Error("bad");
      this.aiPlan = { day: dayKey(), assessment: a.assessment || "", plan: a.plan.slice(0, 5), tip: a.tip || "" };
    } catch (e) { toast(e && (e.code === "limit" || e.code === "busy") ? "🤖 " + e.message : "AI chưa trả lời được, dùng gợi ý tự động nhé."); }
    document.querySelectorAll(".advisor-box").forEach(b => b.innerHTML = this.advisorHTML());
  },
  advisorGo(act){
    if (act && act.startsWith("subj:")) { const id = act.slice(5); return this.subjDue(id).length ? this.subjReview(id) : (this.openSubjectCourse(id), this.subjContinue(id)); }
    switch (act) {
      case "review": return this.startReview();
      case "daily": { const i = this.dailySteps().findIndex(x => !x.done); return i >= 0 ? this.dailyGo(i) : this.show("vocab"); }
      case "next": { const si = this.currentStage(), s = CURRICULUM[si], k = s.lessons.findIndex(L => { const x = this.lessonInfo(s, L); return !x.done && !x.locked; }); return k >= 0 ? this.goLesson(si, k) : this.show("roadmap"); }
      case "grammar": { const g = GRAMMAR.find(g => this.progress["gscore:" + g.id] != null && this.progress["gscore:" + g.id] < 70); return g ? this.openGrammar(GRAMMAR.indexOf(g)) : this.show("grammar"); }
      case "weak": return this.openReview ? this.openReview() : this.show("practice");
      case "listen": return this.show("listen");
      case "vocab": return this.show("vocab");
      case "exam": return this.show("exam");
      case "dict": return this.show("dict");
      case "phrasal": return this.openPhrasal();
      case "placement": return this.show("placement");
      default: return this.show("roadmap");
    }
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, SUBJECT_METHODS);
