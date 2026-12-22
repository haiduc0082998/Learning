/* ================= HUY HIỆU (thành tích) ================= */
var BADGES = [
  // [id, icon, tên, mô tả, hàm kiểm tra (trả [hiện tại, mục tiêu])]
  ["first-word","🌱","Hạt mầm","Học từ vựng đầu tiên", a => [a.enWords(), 1]],
  ["words-50","📗","Mọt sách nhỏ","Học 50 từ", a => [a.enWords(), 50]],
  ["words-200","📘","Kho chữ","Học 200 từ", a => [a.enWords(), 200]],
  ["words-500","📚","Từ điển sống","Học 500 từ", a => [a.enWords(), 500]],
  ["known-100","🧠","Trí nhớ thép","Thuộc 100 từ (ôn đúng ≥ 3 lần)", a => [Object.entries(a.progress).filter(([k, v]) => k.startsWith("srs:") && !/^srs:[a-z]+:/.test(k) && v && v.b >= 3).length, 100]],
  ["streak-3","🔥","Khởi động","Học 3 ngày liên tiếp", a => [a.streak ? a.streak() : 0, 3]],
  ["streak-7","🔥","Một tuần chăm chỉ","Học 7 ngày liên tiếp", a => [a.streak ? a.streak() : 0, 7]],
  ["streak-30","🌋","Ngọn lửa bất tận","Học 30 ngày liên tiếp", a => [a.streak ? a.streak() : 0, 30]],
  ["daily-1","📅","Buổi học trọn vẹn","Hoàn thành 1 buổi học mỗi ngày", a => [a.cntDays(), 1]],
  ["daily-10","🗓️","Nề nếp","Hoàn thành 10 buổi học mỗi ngày", a => [a.cntDays(), 10]],
  ["stage-1","🗺️","Lên đường","Hoàn thành lộ trình đầu tiên", a => [a.cnt("stage:"), 1]],
  ["level-A2","🥉","Qua A2","Hoàn thành cấp A2 (hoặc được miễn)", a => [a.lvDone("A2") ? 1 : 0, 1]],
  ["level-B1","🥈","Qua B1","Hoàn thành cấp B1 (hoặc được miễn)", a => [a.lvDone("B1") ? 1 : 0, 1]],
  ["level-C1","🥇","Qua C1","Hoàn thành cấp C1 (hoặc được miễn)", a => [a.lvDone("C1") ? 1 : 0, 1]],
  ["listen-5","🎧","Đôi tai thính","Đạt 5 bài nghe", a => [Object.entries(a.progress).filter(([k, v]) => k.startsWith("lis:") && v >= 67).length, 5]],
  ["speak-10","🎙️","Dám nói","10 lần đọc đạt ≥ 70 điểm", a => [a.goodScores(), 10]],
  ["speak-100","🎤","Phát thanh viên","100 lần đọc đạt ≥ 70 điểm", a => [a.goodScores(), 100]],
  ["grammar-5","📐","Thợ ngữ pháp","Hoàn thành bài tập 5 chủ điểm ngữ pháp", a => [Object.keys(a.progress).filter(k => /^g-.+-3$/.test(k)).length, 5]],
  ["phrasal-30","🔗","Bậc thầy cụm động từ","Học 30 cụm động từ", a => [a.phrasalList ? a.phrasalList("all").filter(v => a.srs(v.w)).length : 0, 30]],
  ["exam-mock","🎓","Sẵn sàng đi thi","Đạt ≥ 80% một đề luyện Cambridge", a => [Object.entries(a.progress).some(([k, v]) => /^exam:.+:mock$/.test(k) && v >= 80) ? 1 : 0, 1]],
  ["my-words-5","⭐","Nhà sưu tầm","Thêm 5 từ vào Từ của tôi", a => [a.cnt("myword:"), 5]],
  ["multi-subject","🌐","Học đa môn","Hoàn thành bài ở 3 môn khác nhau", a => [typeof SUBJECT_COURSES === "undefined" ? 0 : Object.keys(SUBJECT_COURSES).filter(id => Object.keys(a.progress).some(k => k.startsWith("sub:" + id + ":"))).length + (a.enWords() ? 1 : 0), 3]],
  ["xp-1000","💎","1000 XP","Tích lũy 1000 XP", a => [a.totalXP(), 1000]]
];
var BADGE_METHODS = {
  enWords(){ return Object.keys(this.progress).filter(k => k.startsWith("srs:") && !/^srs:[a-z]+:/.test(k)).length; },
  cnt(prefix){ return Object.keys(this.progress).filter(k => k.startsWith(prefix) && this.progress[k]).length; },
  cntDays(){ return Object.entries(this.progress).filter(([k, v]) => k.startsWith("day:") && v && v.finished).length; },
  goodScores(){ return Object.entries(this.progress).filter(([k, v]) => k.startsWith("score:") && v >= 70).length; },
  totalXP(){ return Object.entries(this.progress).filter(([k]) => k.startsWith("xp:")).reduce((a, [, v]) => a + (+v || 0), 0); },
  lvDone(L){ if (typeof CURRICULUM === "undefined") return false; return CURRICULUM.filter(s => s.level === L).every(s => this.stageDone(s.idx) || this.stageSkipped(s.idx)); },
  badgeState(){ return BADGES.map(([id, icon, name, desc, fn]) => { let cur = 0, goal = 1; try { [cur, goal] = fn(this); } catch (e) {} return { id, icon, name, desc, cur: Math.min(cur, goal), goal, done: cur >= goal }; }); },
  checkBadges(silent){
    const got = this.progress.badges || {}; let changed = false;
    this.badgeState().forEach(b => { if (b.done && !got[b.id]) { got[b.id] = dayKey(); changed = true; if (!silent) setTimeout(() => toast(`🏅 Huy hiệu mới: ${b.icon} ${b.name}!`), 600); } });
    if (changed) { this.progress.badges = got; saveProgress(this.progress); }
  },
  initBadges(){
    const _x = this.addXP; this.addXP = function(n){ const r = _x.call(this, n); try { this.checkBadges(); } catch (e) {} return r; };
    const _rp = this.renderProgress; this.renderProgress = function(){ _rp.call(this); const el = document.getElementById("progress-badges"); if (el) el.innerHTML = this.badgesHTML(); };
    this.checkBadges(true);
  },
  badgesHTML(){
    const list = this.badgeState().sort((a, b) => b.done - a.done), n = list.filter(b => b.done).length, got = this.progress.badges || {};
    return `<div class="muted" style="margin-bottom:8px">Đã mở <b>${n}/${list.length}</b> huy hiệu</div>
      <div class="badge-grid">${list.map(b => `<div class="badge ${b.done ? "on" : ""}" title="${esc(b.desc)}">
        <div class="bd-ico">${b.done ? b.icon : "🔒"}</div><b>${esc(b.name)}</b><small>${esc(b.desc)}</small>
        ${b.done ? `<small class="bd-date">${got[b.id] || ""}</small>` : `<div class="progress-bar"><div class="progress-fill" style="width:${Math.round(b.cur / b.goal * 100)}%"></div></div><small>${b.cur}/${b.goal}</small>`}</div>`).join("")}</div>`;
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, BADGE_METHODS);
