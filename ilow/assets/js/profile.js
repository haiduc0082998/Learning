/* ================= HỒ SƠ NGƯỜI HỌC: "Bạn là ai?" =================
 4 kiểu: Tiểu học (lớp 1–5), THCS (6–9), THPT (10–12), Người lớn. Lưu trong progress.profile = { mode, grade, size }.
 - Kiểu quyết định: giao diện (chữ to, màu vui cho trẻ em), môn nào hiện trước ở "Dành cho bạn", chương nào mở sẵn.
 - Mỗi chương của các môn được gắn lớp (u.grades = [từ lớp, đến lớp]) theo chương trình GDPT 2018.
 - Người dùng luôn xem được mọi môn; kiểu chỉ là gợi ý.
*/
var AGE_MODES = [
  { id:"kid",   icon:"🧒", name:"Tiểu học",  sub:"Lớp 1 – 5 · bé 6 – 11 tuổi",       grades:[1, 2, 3, 4, 5], color:"#f59e0b",
    hello:"Chào bé! Chọn một môn bên dưới để học và chơi nhé 🌟" },
  { id:"thcs",  icon:"🧑‍🎓", name:"THCS",     sub:"Lớp 6 – 9 · ôn thi vào lớp 10",      grades:[6, 7, 8, 9], color:"#10b981",
    hello:"Học theo đúng lớp của bạn, mỗi ngày một ít. Bài tập tự sinh nên luyện bao nhiêu cũng được." },
  { id:"thpt",  icon:"🎓", name:"THPT",     sub:"Lớp 10 – 12 · ôn thi tốt nghiệp",    grades:[10, 11, 12], color:"#6366f1",
    hello:"Tập trung vào phần của lớp bạn và luyện đề. Phần lớp dưới luôn mở sẵn để ôn lại." },
  { id:"adult", icon:"💼", name:"Người lớn", sub:"Sinh viên, đi làm, tự học",          grades:[], color:"#334155",
    hello:"Học nhanh 10 – 15 phút mỗi ngày. Mọi chương đều mở sẵn, bạn chọn phần mình cần." }
];
// Lớp của từng chương (theo chương trình GDPT 2018; KHTN 6–9 gồm Lý, Hóa, Sinh)
var UNIT_GRADES = {
  math: { arith:[6,6], frac:[6,6], pct:[6,7], powr:[7,9], lin:[8,8], geo:[7,9], func:[8,9], quad:[9,9], stat:[6,9], trig:[11,11], explog:[11,11], seq:[11,11], deriv:[11,12] },
  phys: { si:[6,6], motion:[7,7], optic:[7,7], press:[8,8], energy:[9,9], elec:[9,9], force:[10,10], osc:[11,11], wave:[11,11], ac:[12,12] },
  chem: { atom:[7,7], formula:[7,7], mol:[8,8], react:[8,8], sol:[10,11], org:[11,12] },
  bio:  { cell:[6,6], energy:[7,7], body:[8,8], eco:[8,8], gen:[9,9], dna:[9,9], div:[10,10], pop:[12,12] },
  van:  { ct:[3,6], tu:[6,7], dg:[6,6], tutu:[6,8], cau:[6,8], tg:[6,9], lv:[6,9] }
};
(function(){ if (typeof SUBJECT_COURSES === "undefined") return;
  Object.entries(UNIT_GRADES).forEach(([sid, map]) => { const c = SUBJECT_COURSES[sid]; if (c) c.units.forEach(u => { if (map[u.id]) u.grades = map[u.id]; }); });
})();
// Môn hiện trước ở "Dành cho bạn" theo kiểu người học ("en-kids" = Góc trẻ em tiếng Anh)
var MODE_SUBJECTS = {
  kid:   ["en-kids", "math", "van", "soroban", "piano"],
  thcs:  ["math", "en", "phys", "chem", "bio", "van"],
  thpt:  ["math", "en", "phys", "chem", "bio", "van"],
  adult: ["en", "ja", "ko", "zh", "piano", "soroban"]
};
// Nội dung đang soạn (hiện thông báo “sắp có” thay vì để trống)
var GRADE_SOON = { math:"Toán lớp 1 – 5 đang được soạn (bước tiếp theo của ILOW).", phys:"Phần Vật lý tiểu học nằm trong môn Khoa học (sắp có).", chem:"Hóa học bắt đầu từ lớp 7.", bio:"Sinh học tiểu học nằm trong môn Khoa học (sắp có)." };
var SIZE_OPTS = [[1, "A", "Vừa"], [1.1, "A+", "To"], [1.22, "A++", "Rất to"]];

function gradeLabel(g){ return g ? `Lớp ${g}` : ""; }
function gradesText(gr){ return gr ? (gr[0] === gr[1] ? `Lớp ${gr[0]}` : `Lớp ${gr[0]}–${gr[1]}`) : ""; }
function unitFits(u, grade, band){ if (!u.grades) return false; if (grade) return grade >= u.grades[0] && grade <= u.grades[1]; return band.some(g => g >= u.grades[0] && g <= u.grades[1]); }

var PROFILE_METHODS = {
  profile(){ return this.progress.profile || null; },
  modeInfo(){ const p = this.profile(); return p ? AGE_MODES.find(m => m.id === p.mode) : null; },
  setProfile(patch){
    const p = Object.assign({ mode:"thcs", grade:null, size:1 }, this.profile() || {}, patch);
    const m = AGE_MODES.find(x => x.id === p.mode); if (!m.grades.includes(p.grade)) p.grade = null;
    this.progress.profile = p; saveProgress(this.progress); this.applyProfile();
  },
  applyProfile(){
    const p = this.profile(), root = document.documentElement;
    AGE_MODES.forEach(m => document.body.classList.toggle("mode-" + m.id, !!p && p.mode === m.id));
    // Trẻ em: bật giao diện vui (chữ tròn, màu sáng) của Góc trẻ em; các kiểu khác: theo lựa chọn nút 🧸
    if (p) { const wantKids = p.mode === "kid"; if ((root.getAttribute("data-kids") === "1") !== wantKids && (wantKids || this._kidsByProfile)) {
        root.setAttribute("data-kids", wantKids ? "1" : "0"); this._kidsByProfile = wantKids;
        const b = document.getElementById("kids-btn"); if (b) b.classList.toggle("on", wantKids);
        if (wantKids) root.setAttribute("data-theme", "light"); } }
    const z = p && p.size ? p.size : 1; document.body.style.zoom = z === 1 ? "" : String(z);
    const chip = document.getElementById("profile-chip");
    if (chip) { const m = this.modeInfo(); chip.innerHTML = m ? `${m.icon} <span>${p.grade ? gradeLabel(p.grade) : esc(m.name)}</span>` : `👤 <span>Bạn là ai?</span>`; }
  },
  /* ---------- Màn hình chọn ---------- */
  showProfilePicker(step){
    const p = this.profile() || {}, mode = step || null, m = mode ? AGE_MODES.find(x => x.id === mode) : null;
    if (!m) return this.modal("👋 Bạn là ai?", `<p class="muted" style="margin-bottom:12px">ILOW sẽ hiện đúng môn và đúng lớp cho bạn. Đổi lại lúc nào cũng được (bấm nút cấp học ở góc trên).</p>
      <div class="who-grid">${AGE_MODES.map(x => `<button class="who-card ${p.mode === x.id ? "on" : ""}" style="--wc:${x.color}" onclick="app.showProfilePicker('${x.id}')">
        <span class="who-ico">${x.icon}</span><b>${esc(x.name)}</b><small>${esc(x.sub)}</small></button>`).join("")}</div>
      ${this.profile() ? "" : `<div style="text-align:center;margin-top:12px"><a href="#" class="muted" style="font-size:13px" onclick="app.setProfile({mode:'adult'});app.closeQuiz();app.render_portal();return false">Bỏ qua, tôi tự chọn môn</a></div>`}`);
    const size = p.size || (mode === "kid" ? 1.1 : 1);
    this.modal(`${m.icon} ${m.name}`, `
      ${m.grades.length ? `<h4 style="margin-bottom:8px">Bạn đang học lớp mấy?</h4>
        <div class="grade-row">${m.grades.map(g => `<button class="grade-btn ${p.grade === g && p.mode === mode ? "on" : ""}" onclick="app._pickGrade=${g};document.querySelectorAll('.grade-btn').forEach(b=>b.classList.toggle('on', b===this))">${g}</button>`).join("")}</div>
        <p class="muted" style="font-size:12px;margin:6px 0 14px">Chương của lớp bạn và các lớp dưới sẽ mở sẵn. Lớp trên mở dần khi bạn học xong.</p>` : `<p class="muted" style="margin-bottom:14px">Mọi chương của mọi môn đều mở sẵn để bạn chọn phần mình cần.</p>`}
      <h4 style="margin-bottom:8px">Cỡ chữ</h4>
      <div class="grade-row">${SIZE_OPTS.map(([v, a, t]) => `<button class="grade-btn size-btn ${Math.abs(size - v) < .01 ? "on" : ""}" style="font-size:${14 * v}px" onclick="app._pickSize=${v};document.querySelectorAll('.size-btn').forEach(b=>b.classList.toggle('on', b===this))">${a}<small>${t}</small></button>`).join("")}</div>
      <div style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap"><button class="btn" onclick="app.finishProfile('${mode}')">Xong ›</button>
        <button class="btn outline" onclick="app.showProfilePicker()">‹ Chọn lại</button></div>`);
    this._pickGrade = p.mode === mode ? p.grade : null; this._pickSize = size;
  },
  finishProfile(mode){
    const m = AGE_MODES.find(x => x.id === mode);
    if (m.grades.length && !this._pickGrade) return toast("Bạn chọn lớp giúp ILOW nhé 🙂");
    this.setProfile({ mode, grade: m.grades.length ? this._pickGrade : null, size: this._pickSize || 1 });
    this.closeQuiz(); this.show("portal"); window.scrollTo(0, 0);
    toast(`${m.icon} Đã chọn: ${m.name}${this._pickGrade && m.grades.length ? " · Lớp " + this._pickGrade : ""}`);
  },
  /* ---------- Mục "Dành cho bạn" ở cổng ---------- */
  forYouHTML(){
    const p = this.profile(), m = this.modeInfo(); if (!p || !m) return `<div class="foryou empty"><b>👋 Bạn là ai?</b> Chọn cấp học để ILOW hiện đúng môn và đúng lớp cho bạn.
      <button class="btn small" onclick="app.showProfilePicker()">Chọn ngay</button></div>`;
    const ids = MODE_SUBJECTS[p.mode] || [];
    const cards = ids.map(id => {
      if (id === "en-kids") return `<button class="fy-card" style="--sc:#f43f5e" onclick="app.show('kids');window.scrollTo(0,0)"><span class="fy-ico">🧸</span><b>Tiếng Anh cho bé</b>
        <small>Học từ qua hình, nghe, nói, chơi lật thẻ, sưu tầm sticker</small><span class="fy-go">Vào học ›</span></button>`;
      const s = SUBJECTS.find(x => x.id === id); if (!s) return "";
      if (id === "en") { const en = this.enSummary();
        return `<button class="fy-card" style="--sc:${s.color}" onclick="app.show('${p.mode === "adult" ? "daily" : "home"}');window.scrollTo(0,0)"><span class="fy-ico">${s.icon}</span><b>${esc(s.name)}</b>
          <small>${en.cur ? `Lộ trình ${esc(en.cur.id)} – ${esc(en.cur.title)}` : "Lộ trình A1 → C2"} · ${en.words} từ đã học</small><span class="fy-go">${p.mode === "adult" ? "Buổi học hôm nay ›" : "Học tiếp ›"}</span></button>`; }
      const c = SUBJECT_COURSES[id]; if (!c) return "";
      const graded = c.units.some(u => u.grades);
      if (!graded) { const st = this.subjStats(id);
        return `<button class="fy-card" style="--sc:${s.color}" onclick="app.openSubjectCourse('${id}')"><span class="fy-ico">${s.icon}</span><b>${esc(s.name)}</b>
          <small>${c.units.length} chương · ${st.done}/${st.total} bài · mọi lứa tuổi</small><span class="fy-go">${st.done ? "Học tiếp ›" : "Bắt đầu ›"}</span></button>`; }
      const mine = c.units.filter(u => unitFits(u, p.grade, m.grades));
      if (!mine.length) return `<button class="fy-card soon" style="--sc:${s.color}" onclick="app.openSubjectCourse('${id}')"><span class="fy-ico">${s.icon}</span><b>${esc(s.name)}</b>
        <small>🚧 ${esc(GRADE_SOON[id] || "Phần cho lớp của bạn đang được soạn.")}</small><span class="fy-go">Xem các lớp khác ›</span></button>`;
      const all = mine.flatMap(u => u.lessons), done = all.filter(L => this.lessonDone(id, L)).length;
      return `<button class="fy-card" style="--sc:${s.color}" onclick="app.openSubjectCourse('${id}', ${p.grade || "null"})"><span class="fy-ico">${s.icon}</span><b>${esc(s.name)}</b>
        <small>${p.grade ? gradeLabel(p.grade) : esc(m.name)}: ${mine.length} chương · ${done}/${all.length} bài</small>
        <div class="progress-bar"><div class="progress-fill" style="width:${all.length ? Math.round(done / all.length * 100) : 0}%;background:${s.color}"></div></div><span class="fy-go">${done ? "Học tiếp ›" : "Bắt đầu ›"}</span></button>`;
    }).join("");
    return `<div class="foryou"><div class="fy-head"><div><h3 style="margin:0">${m.icon} Dành cho bạn · ${esc(m.name)}${p.grade ? " · " + gradeLabel(p.grade) : ""}</h3>
      <div class="muted" style="font-size:14px">${esc(m.hello)}</div></div><button class="btn outline small" onclick="app.showProfilePicker()">Đổi</button></div>
      <div class="fy-grid">${cards}</div></div>`;
  },
  initProfile(){
    if (!document.getElementById("profile-chip")) { const k = document.getElementById("kids-btn");
      if (k) k.insertAdjacentHTML("beforebegin", `<button class="icon-btn profile-chip" id="profile-chip" onclick="app.showProfilePicker()" title="Cấp học & cỡ chữ"></button>`); }
    this.applyProfile();
    const h = (location.hash || "").slice(1);
    if (!this.profile() && (!h || h === "portal")) setTimeout(() => { if (!this.profile() && document.getElementById("quiz-modal").classList.contains("hidden")) this.showProfilePicker(); }, 500);
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, PROFILE_METHODS);
