/* =========================================================
   Trợ lý AI học tập
   - Phân tích dữ liệu học thật của người dùng (thời gian, giờ học, độ chính xác,
     từ vựng sai, điểm thi) để đưa ra nhận xét + kế hoạch hằng ngày
   - Trò chuyện: bộ máy suy luận ngoại tuyến; tùy chọn kết nối Claude API
   ========================================================= */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, MODS = LV.MODS;
  var DAY = 864e5;

  function mins(sec){ var m = Math.round(sec / 60); return m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ ' + (m % 60 ? m % 60 + ' phút' : ''); }
  function pct(x){ return Math.round(x * 100) + '%'; }
  function dk(offset){ var d = new Date(); d.setDate(d.getDate() - (offset || 0)); return LV.dayKey(d); }
  var SUBJ_VN = { language: 'Tiếng Anh', math: 'Toán', physics: 'Vật lý', chemistry: 'Hóa học' };
  function subjName(s){ return s.indexOf('exam:') === 0 ? 'Luyện thi ' + s.slice(5) : (SUBJ_VN[s] || s); }

  /* ---------- Phân tích dữ liệu ---------- */
  function analyze(){
    var D = LV.data(), st = D.stats, ev = D.events, now = Date.now();
    var A = { name: LV.user.name, xp: D.xp, level: LV.levelInfo(), streak: D.streak };
    // thời gian
    A.week = 0; A.prevWeek = 0; A.today = (st.days[dk(0)] || {}).sec || 0; A.activeDays14 = 0;
    A.modWeek = {};
    for (var i = 0; i < 14; i++) {
      var d = st.days[dk(i)]; if (!d) continue;
      if (d.sec > 0 || d.xp > 0) A.activeDays14++;
      if (i < 7) { A.week += d.sec; Object.keys(d.mods || {}).forEach(function(m){ A.modWeek[m] = (A.modWeek[m] || 0) + d.mods[m]; }); }
      else A.prevWeek += d.sec;
    }
    A.totalSec = Object.keys(st.days).reduce(function(s, k){ return s + (st.days[k].sec || 0); }, 0);
    // giờ học ưa thích
    var hrs = st.hours, best = -1, bestV = 0;
    for (var h = 0; h < 24; h++) { var v = hrs[h] + (hrs[(h + 1) % 24] || 0); if (v > bestV) { bestV = v; best = h; } }
    A.peakHour = bestV > 0 ? best : null;
    var wdMax = -1, wdI = null; st.wd.forEach(function(v, i){ if (v > wdMax && v > 0) { wdMax = v; wdI = i; } });
    A.peakWd = wdI;
    // độ chính xác theo giờ (từ sự kiện trả lời)
    var byHour = {};
    ev.forEach(function(e){ if (e.type !== 'answer') return; var hh = new Date(e.t).getHours(); var slot = Math.floor(hh / 3); var b = byHour[slot] || (byHour[slot] = { c: 0, n: 0 }); b.n++; if (e.ok) b.c++; });
    A.bestSlot = null; A.worstSlot = null;
    Object.keys(byHour).forEach(function(k){ var b = byHour[k]; if (b.n < 6) return; b.r = b.c / b.n;
      if (!A.bestSlot || b.r > byHour[A.bestSlot].r) A.bestSlot = k;
      if (!A.worstSlot || b.r < byHour[A.worstSlot].r) A.worstSlot = k; });
    A.byHour = byHour;
    // phiên học
    var ses = st.sessions.filter(function(s){ return s.sec >= 60; }).slice(-20);
    A.avgSession = ses.length ? ses.reduce(function(a, s){ return a + s.sec; }, 0) / ses.length : 0;
    A.sessions = ses.length;
    // độ chính xác theo chủ đề
    A.topics = []; A.subjects = {};
    Object.keys(st.acc).forEach(function(sub){
      var tot = { c: 0, n: 0 };
      Object.keys(st.acc[sub]).forEach(function(t){ var a = st.acc[sub][t]; tot.c += a.c; tot.n += a.n; if (a.n >= 3) A.topics.push({ sub: sub, topic: t, r: a.c / a.n, n: a.n }); });
      if (tot.n && (sub === 'language' || sub.indexOf('exam:') === 0)) A.subjects[sub] = { c: tot.c, n: tot.n, r: tot.c / tot.n };
    });
    var quizTopics = A.topics.filter(function(t){ return t.sub.indexOf('exam:') === 0 || t.sub === 'language'; });
    A.weak = quizTopics.filter(function(t){ return t.r < 0.7; }).sort(function(a, b){ return a.r - b.r; });
    A.strong = quizTopics.filter(function(t){ return t.r >= 0.85 && t.n >= 4; }).sort(function(a, b){ return b.r - a.r; });
    var totC = 0, totN = 0; Object.keys(A.subjects).forEach(function(s){ totC += A.subjects[s].c; totN += A.subjects[s].n; });
    A.accuracy = totN ? totC / totN : null; A.answers = totN;
    // từ vựng
    A.reviewWords = Object.keys(D.words).filter(function(w){ var x = D.words[w]; return x.w > 0 && x.box < 3; })
      .sort(function(a, b){ return D.words[b].w - D.words[a].w; }).map(function(w){ return { w: w, mean: D.words[w].mean, wrong: D.words[w].w }; });
    A.wordsKnown = Object.keys(D.words).filter(function(w){ return D.words[w].box >= 3; }).length;
    // bài thi
    A.exams = D.exams.slice(-30);
    if (A.exams.length >= 4) {
      var last3 = A.exams.slice(-3), prev = A.exams.slice(-6, -3);
      A.examTrend = last3.reduce(function(s, e){ return s + e.score; }, 0) / 3 - (prev.length ? prev.reduce(function(s, e){ return s + e.score; }, 0) / prev.length : 0);
    }
    // module chưa khám phá / bỏ quên
    A.lastOpen = {};
    ev.forEach(function(e){ if (e.type === 'open' && e.mod) A.lastOpen[e.mod] = e.t; });
    A.neglected = Object.keys(MODS).filter(function(m){ return m !== 'ai' && m !== 'home' && (!A.lastOpen[m] || now - A.lastOpen[m] > 7 * DAY); });
    A.never = Object.keys(MODS).filter(function(m){ return m !== 'ai' && m !== 'home' && !st.visits[m]; });
    A.isNew = A.totalSec < 300 && A.answers < 5 && D.exams.length === 0;
    A.eventsToday = ev.filter(function(e){ return e.t > new Date().setHours(0, 0, 0, 0); });
    return A;
  }

  /* ---------- Nhận xét ---------- */
  var WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  function slotName(k){ k = +k; return (k * 3) + 'h–' + (k * 3 + 3) + 'h'; }
  function insights(A){
    var out = [], TP = window.LVTheme && window.LVTheme.active();
    if (TP) out.push(['🎨', 'Mình đã cá nhân hóa theo chủ đề <b>' + esc(TP.emoji + ' ' + TP.name) + '</b>: có ' + (TP.vocab.length ? TP.vocab.length + ' từ vựng riêng, ' : '') + 'bài toán – vật lý “đóng vai” ' + esc(TP.name.toLowerCase()) + ' trong Luyện thi, ví dụ riêng ở Mạch điện và Vật lý.']);
    else out.push(['🎨', 'Bạn thích gì — xe tăng, bóng đá, vũ trụ…? Bấm <b>🎨 Chủ đề yêu thích</b> để mình biến bài học thành chủ đề bạn mê.']);
    if (A.isNew) {
      out.push(['👋', 'Chào mừng <b>' + esc(A.name) + '</b>! Mình là trợ lý học tập. Mình sẽ âm thầm ghi lại <b>thời gian, giờ học, câu đúng/sai</b> để tìm ra cách học hợp với bạn.']);
      out.push(['🚀', 'Bắt đầu nhẹ nhàng: thử <b>Luyện tập 10 câu</b> ở mục Luyện thi, hoặc học một bộ flashcard tiếng Anh. Sau vài buổi mình sẽ có nhận xét chính xác hơn.']);
      return out;
    }
    if (A.peakHour !== null) out.push(['⏰', 'Bạn thường học nhiều nhất vào khoảng <b>' + A.peakHour + 'h–' + ((A.peakHour + 2) % 24) + 'h</b>' + (A.peakWd !== null ? ', và chăm nhất vào <b>' + WD[A.peakWd] + '</b>' : '') + '. Hãy giữ khung giờ này làm “giờ vàng” để tạo thói quen.']);
    if (A.bestSlot && A.worstSlot && A.bestSlot !== A.worstSlot && A.byHour[A.bestSlot].r - A.byHour[A.worstSlot].r > 0.12)
      out.push(['🎯', 'Bạn trả lời đúng <b>' + pct(A.byHour[A.bestSlot].r) + '</b> khi học lúc ' + slotName(A.bestSlot) + ', nhưng chỉ <b>' + pct(A.byHour[A.worstSlot].r) + '</b> lúc ' + slotName(A.worstSlot) + '. Nên dành phần khó cho khung ' + slotName(A.bestSlot) + '.']);
    if (A.streak.count >= 3) out.push(['🔥', 'Chuỗi <b>' + A.streak.count + ' ngày</b> học liên tục — tuyệt vời! Kỷ lục của bạn là ' + A.streak.best + ' ngày.']);
    else if (A.activeDays14 <= 3 && A.totalSec > 0) out.push(['📅', 'Trong 14 ngày qua bạn chỉ học <b>' + A.activeDays14 + ' ngày</b>. Học đều 15 phút mỗi ngày hiệu quả hơn học dồn 2 tiếng một lần.']);
    if (A.week > 0) {
      var diff = A.prevWeek ? (A.week - A.prevWeek) / A.prevWeek : null;
      out.push(['📊', 'Tuần này bạn đã học <b>' + mins(A.week) + '</b>' + (diff === null ? '.' : diff >= 0 ? ', <b style="color:var(--ok)">tăng ' + pct(diff) + '</b> so với tuần trước.' : ', <b style="color:var(--bad)">giảm ' + pct(-diff) + '</b> so với tuần trước.')]);
    }
    if (A.avgSession > 50 * 60) out.push(['☕', 'Mỗi buổi bạn học trung bình <b>' + mins(A.avgSession) + '</b>. Thử phương pháp Pomodoro: 25 phút học, 5 phút nghỉ để não ghi nhớ tốt hơn.']);
    else if (A.sessions >= 3 && A.avgSession < 6 * 60) out.push(['⏳', 'Các buổi học của bạn khá ngắn (~' + mins(A.avgSession) + '). Hãy thử kéo dài lên 15–20 phút để đi sâu hơn một chủ đề.']);
    if (A.weak.length) out.push(['⚠️', 'Chủ đề cần củng cố nhất: <b>' + esc(A.weak[0].topic) + '</b> (' + esc(subjName(A.weak[0].sub)) + ', đúng ' + pct(A.weak[0].r) + ')' + (A.weak[1] ? ', tiếp theo là <b>' + esc(A.weak[1].topic) + '</b>' : '') + '.']);
    if (A.strong.length) out.push(['💪', 'Điểm mạnh: <b>' + esc(A.strong[0].topic) + '</b> (' + esc(subjName(A.strong[0].sub)) + ', đúng ' + pct(A.strong[0].r) + '). Có thể chuyển sang mức khó hơn.']);
    if (A.examTrend !== undefined) out.push([A.examTrend >= 0 ? '📈' : '📉', 'Điểm 3 bài thi gần nhất ' + (A.examTrend >= 0 ? '<b style="color:var(--ok)">cao hơn ' + LV.fmt(A.examTrend, 1) + ' điểm</b>' : '<b style="color:var(--bad)">thấp hơn ' + LV.fmt(-A.examTrend, 1) + ' điểm</b>') + ' so với 3 bài trước đó.']);
    if (A.reviewWords.length) out.push(['🔁', 'Có <b>' + A.reviewWords.length + ' từ vựng</b> bạn từng sai cần ôn lại (ví dụ: <i>' + A.reviewWords.slice(0, 3).map(function(x){ return esc(x.w); }).join(', ') + '</i>). Ôn đúng lúc sắp quên giúp nhớ lâu gấp nhiều lần.']);
    var top = Object.keys(A.modWeek).filter(function(m){ return m !== 'ai'; }).sort(function(a, b){ return A.modWeek[b] - A.modWeek[a]; });
    if (top.length >= 1 && A.week > 600 && A.modWeek[top[0]] / A.week > 0.6) out.push(['⚖️', 'Hơn ' + pct(A.modWeek[top[0]] / A.week) + ' thời gian tuần này dành cho <b>' + MODS[top[0]].name + '</b>. Thử xen kẽ môn khác để cân bằng.']);
    if (A.never.length && A.never.length < 8) out.push(['🧭', 'Bạn chưa thử: ' + A.never.map(function(m){ return '<b>' + MODS[m].name + '</b>'; }).join(', ') + '.']);
    return out.slice(0, 7);
  }

  /* ---------- Kế hoạch hôm nay ---------- */
  function buildPlan(A){
    var saved = LV.store.get('plan', null);
    if (saved && saved.date === dk(0)) return saved;
    var items = [];
    if (A.reviewWords.length) items.push({ id: 'words', icon: '🔁', title: 'Ôn ' + Math.min(10, A.reviewWords.length) + ' từ vựng hay sai', sub: 'Flashcard · khoảng 5 phút', act: 'review', check: 'answer:language' });
    if (A.weak.length) {
      var w = A.weak[0];
      if (w.sub.indexOf('exam:') === 0) items.push({ id: 'weak', icon: '🎯', title: 'Luyện chủ đề “' + w.topic + '”', sub: subjName(w.sub) + ' · đang đúng ' + pct(w.r), act: 'exam', check: 'answer:exam' });
      else items.push({ id: 'weak', icon: '🎯', title: 'Trắc nghiệm tiếng Anh: ' + w.topic, sub: 'Đang đúng ' + pct(w.r), act: 'language', check: 'answer:language' });
    }
    var TPp = window.LVTheme && window.LVTheme.active();
    if (TPp) items.push({ id: 'exam', icon: TPp.emoji, title: 'Giải bộ bài toán chủ đề ' + TPp.name, sub: 'Luyện thi · đề theo sở thích', act: 'exam', check: 'exam' });
    else items.push({ id: 'exam', icon: '📝', title: 'Làm 1 bài luyện tập 10 câu', sub: 'Mục Luyện thi', act: 'exam', check: 'exam' });
    var explore = A.never[0] || A.neglected.filter(function(m){ return m !== 'exam'; })[0] || 'circuit';
    var exploreTxt = { war: 'Chỉ huy một chiến dịch lịch sử', courses: 'Kích hoạt và học một bài trong Khóa học các môn', sims: 'Thử một thí nghiệm trong Phòng mô phỏng', biology: 'Khám phá tế bào và dịch mã ADN', circuit: 'Giải một bài mạch điện bằng cách nhập đề', physics: 'Chạy một mô phỏng vật lý', chemistry: 'Khám phá 5 nguyên tố mới', math: 'Vẽ đồ thị một hàm số mới', geometry: 'Vẽ hình từ một đề hình học', code: 'Viết và chạy một đoạn code', language: 'Học một bộ flashcard mới', exam: 'Làm một đề thi thử' }[explore];
    items.push({ id: 'explore', icon: MODS[explore].icon, title: exploreTxt, sub: 'Khám phá ' + MODS[explore].name, act: explore, check: 'mod:' + explore });
    items.push({ id: 'time', icon: '⏱️', title: 'Học đủ 20 phút hôm nay', sub: 'Giữ chuỗi ngày học', act: null, check: 'time' });
    var plan = { date: dk(0), items: items.slice(0, 4) };
    LV.store.set('plan', plan);
    return plan;
  }
  function isDone(item, A){
    var evs = A.eventsToday;
    if (item.check === 'time') return A.today >= 20 * 60;
    if (item.check === 'exam') return evs.some(function(e){ return e.type === 'exam'; });
    if (item.check.indexOf('answer:') === 0) { var s = item.check.slice(7); return evs.filter(function(e){ return e.type === 'answer' && String(e.subject).indexOf(s) === 0; }).length >= 5; }
    if (item.check.indexOf('mod:') === 0) { var m = item.check.slice(4); var types = { war: 'war_start', courses: 'sc_read', sims: 'sim_open', biology: 'organelle', circuit: 'circuit', physics: 'sim_run', chemistry: 'element', math: 'plot', geometry: 'geometry', code: 'code_run', language: 'answer', exam: 'exam' }; return evs.some(function(e){ return e.type === types[m]; }); }
    return false;
  }
  function doAct(act){
    if (!act) return;
    if (act === 'review') { if (window.LVLang) window.LVLang.review(); return; }
    LV.show(act);
  }

  /* ---------- Vẽ bảng điều khiển ---------- */
  function render(){
    var A = analyze();
    var hr = new Date().getHours();
    $('ai-greet').textContent = (hr < 11 ? 'Chào buổi sáng' : hr < 14 ? 'Chào buổi trưa' : hr < 18 ? 'Chào buổi chiều' : 'Chào buổi tối') + ', ' + A.name + '! ✨';
    var TP = window.LVTheme && window.LVTheme.active();
    $('ai-summary').innerHTML = (TP ? '<span class="q-tag" style="margin-right:6px">' + TP.emoji + ' ' + esc(TP.name) + '</span>' : '') + (A.isNew ? 'Mình là trợ lý AI của LearnVerse. Học vài phút để mình bắt đầu hiểu thói quen của bạn nhé.'
      : 'Hôm nay bạn đã học <b>' + mins(A.today) + '</b> · ' + A.level.title + ' (cấp ' + A.level.level + ')' + (A.weak.length ? ' · Gợi ý ưu tiên: <b>' + esc(A.weak[0].topic) + '</b>' : ''));

    $('ai-stats').innerHTML =
      '<div class="stat"><span>Thời gian 7 ngày</span><b>' + mins(A.week) + '</b><small>Tổng: ' + mins(A.totalSec) + '</small></div>' +
      '<div class="stat"><span>Chuỗi ngày học</span><b>🔥 ' + A.streak.count + '</b><small>Kỷ lục: ' + (A.streak.best || A.streak.count) + ' ngày</small></div>' +
      '<div class="stat"><span>Độ chính xác</span><b>' + (A.accuracy === null ? '—' : pct(A.accuracy)) + '</b><small>' + A.answers + ' câu đã trả lời</small></div>' +
      '<div class="stat"><span>Cấp độ</span><b>' + A.level.level + '</b><small>' + esc(A.level.title) + ' · ' + A.xp + ' XP</small></div>';

    $('ai-insights').innerHTML = insights(A).map(function(x){ return '<div class="insight"><span class="ie">' + x[0] + '</span><div>' + x[1] + '</div></div>'; }).join('');

    var plan = buildPlan(A), doneN = 0;
    $('ai-plan').innerHTML = plan.items.map(function(it, i){
      var done = isDone(it, A); if (done) doneN++;
      return '<div class="plan-item' + (done ? ' done' : '') + '"><span class="pi">' + (done ? '✅' : it.icon) + '</span><div><b>' + esc(it.title) + '</b><small>' + esc(it.sub) + '</small></div>' + (it.act && !done ? '<button class="btn btn-soft small" data-plan="' + i + '">Bắt đầu</button>' : '') + '</div>';
    }).join('');
    $('ai-plan-sub').textContent = doneN + '/' + plan.items.length + ' hoàn thành';
    $('ai-plan').querySelectorAll('[data-plan]').forEach(function(b){ b.onclick = function(){ doAct(plan.items[+b.getAttribute('data-plan')].act); }; });

    // heatmap 16 tuần
    var st = LV.data().stats, cells = [], start = new Date(); start.setDate(start.getDate() - (16 * 7 - 1) - start.getDay());
    var maxSec = 1; Object.keys(st.days).forEach(function(k){ maxSec = Math.max(maxSec, st.days[k].sec || 0); });
    var activeN = 0;
    for (var i = 0; i < 16 * 7 + new Date().getDay() + 1 && i < 120; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      if (d > new Date()) break;
      var rec = st.days[LV.dayKey(d)], v = rec ? Math.max(rec.sec || 0, (rec.xp || 0) * 20) : 0;
      if (v > 0) activeN++;
      var lv = v <= 0 ? 0 : Math.min(4, 1 + Math.floor(v / Math.max(maxSec, 1200) * 3.99));
      var bg = ['var(--surface3)', 'color-mix(in srgb,var(--c-ai) 30%,var(--surface3))', 'color-mix(in srgb,var(--c-ai) 55%,var(--surface3))', 'color-mix(in srgb,var(--c-ai) 80%,var(--surface3))', 'var(--c-ai)'][lv];
      cells.push('<i style="background:' + bg + '" title="' + d.toLocaleDateString('vi-VN') + ': ' + (rec ? mins(rec.sec || 0) + ', +' + (rec.xp || 0) + ' XP' : 'không học') + '"></i>');
    }
    $('ai-heat').innerHTML = cells.join('');
    $('ai-heat-sub').textContent = activeN + ' ngày có học';

    var H = st.hours, hm = Math.max.apply(null, H) || 1;
    $('ai-hours').innerHTML = H.map(function(v, h){ return '<div class="' + (A.peakHour !== null && (h === A.peakHour || h === (A.peakHour + 1) % 24) ? 'peak' : '') + '" style="height:' + Math.max(2, v / hm * 100) + '%" title="' + h + 'h: ' + mins(v) + '"></div>'; }).join('');
    $('ai-hours-sub').textContent = A.peakHour === null ? 'chưa đủ dữ liệu' : 'giờ vàng: ' + A.peakHour + 'h–' + ((A.peakHour + 2) % 24) + 'h';

    var mods = Object.keys(A.modWeek).sort(function(a, b){ return A.modWeek[b] - A.modWeek[a]; }), mm = mods.length ? A.modWeek[mods[0]] : 1;
    $('ai-mods').innerHTML = mods.length ? mods.map(function(m){ var md = MODS[m] || { name: m, color: '--accent' };
      return '<div class="bar-row"><span>' + md.name + '</span><div class="bt"><i style="width:' + (A.modWeek[m] / mm * 100) + '%;background:var(' + md.color + ')"></i></div><em>' + mins(A.modWeek[m]) + '</em></div>'; }).join('')
      : '<div class="empty">Chưa có dữ liệu thời gian — mình đếm thời gian bạn thực sự tương tác với trang.</div>';

    var subs = Object.keys(A.subjects).sort(function(a, b){ return A.subjects[a].r - A.subjects[b].r; });
    $('ai-acc').innerHTML = subs.length ? subs.map(function(s){ var r = A.subjects[s].r;
      return '<div class="bar-row"><span title="' + esc(subjName(s)) + '">' + esc(subjName(s).replace('Luyện thi ', '🎯 ')) + '</span><div class="bt"><i style="width:' + Math.round(r * 100) + '%;background:' + (r >= .8 ? 'var(--ok)' : r >= .6 ? 'var(--warn)' : 'var(--bad)') + '"></i></div><em>' + pct(r) + ' · ' + A.subjects[s].n + '</em></div>'; }).join('')
      : '<div class="empty">Trả lời vài câu hỏi để thấy độ chính xác theo môn.</div>';

    $('ai-words').innerHTML = A.reviewWords.length ? A.reviewWords.slice(0, 18).map(function(x){ return '<span title="' + esc(x.mean) + '">' + esc(x.w) + '<b>×' + x.wrong + '</b></span>'; }).join('') : '<div class="empty">Chưa có từ nào cần ôn. Giỏi lắm! 🎉</div>';
    $('ai-review-go').hidden = !A.reviewWords.length;
    return A;
  }
  $('ai-review-go').onclick = function(){ if (window.LVLang) window.LVLang.review(); };
  $('ai-theme').onclick = function(){ if (window.LVTheme) window.LVTheme.open(false); };
  document.addEventListener('lvthemechange', function(){ LV.store.del('plan'); if (LV.currentMod() === 'ai') render(); });

  /* ---------- Trò chuyện ---------- */
  var log = $('chat-log'), history = LV.store.get('chat', []);
  var cfg = (function(){ try { return JSON.parse(localStorage.getItem('lv_ai_cfg') || '{}'); } catch(e){ return {}; } })();
  function setMode(){ $('ai-mode').textContent = cfg.key ? 'Đã kết nối Claude · ' + (cfg.model || 'claude-haiku-5-5') : 'Chế độ ngoại tuyến'; }
  setMode();

  function addMsg(who, html, actions, save){
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    d.innerHTML = html;
    if (actions && actions.length) {
      var row = document.createElement('div'); row.className = 'row'; row.style.marginTop = '8px';
      actions.forEach(function(a){ var b = document.createElement('button'); b.className = 'btn btn-soft small'; b.textContent = a[0]; b.onclick = function(){ doAct(a[1]); }; row.appendChild(b); });
      d.appendChild(row);
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    if (save !== false) { history.push({ who: who, html: html, actions: actions || [] }); history = history.slice(-40); LV.store.set('chat', history); }
    return d;
  }

  function norm(s){ return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function has(q, words){ return words.some(function(w){ return q.indexOf(w) >= 0; }); }

  function localAnswer(text){
    var q = norm(text), A = analyze(), acts = [];
    var navMap = [['khoa hoc', 'courses'], ['lich su', 'courses'], ['dia ly', 'courses'], ['ngu van', 'courses'], ['python', 'code'], ['mo phong', 'sims'], ['mach dien', 'circuit'], ['vat ly', 'physics'], ['con lac', 'physics'], ['hoa hoc', 'chemistry'], ['nguyen to', 'chemistry'], ['bang tuan hoan', 'chemistry'], ['do thi', 'math'], ['ham so', 'math'], ['hinh hoc', 'geometry'], ['tam giac', 'geometry'], ['lap trinh', 'code'], ['code', 'code'], ['thi thu', 'exam'], ['de thi', 'exam'], ['vao lop 10', 'exam'], ['dai hoc', 'exam'], ['tieng anh', 'language'], ['tu vung', 'language']];
    var tm = /(?:tao chu de|chu de|toi thich|minh thich|em thich|so thich(?: cua (?:toi|minh|em))? la)\s+(.{2,40})/.exec(q);
    if (tm && window.LVTheme && !/^(gi|nao|yeu thich)\b/.test(tm[1])) return { pending: window.LVTheme.createFromText(text.slice(text.length - tm[1].length).replace(/[?.!]+$/, '')).then(function(r){
      return ['Tuyệt! Mình đã bật chủ đề <b>' + esc(r.pack.emoji + ' ' + r.pack.name) + '</b> ' + (r.via === 'ai' ? '(Claude vừa tạo riêng cho bạn)' : r.via === 'match' ? '' : '(bản ngoại tuyến)') + '.\n• Tiếng Anh: thêm mục “⭐ ' + esc(r.pack.name) + '”' + (r.pack.vocab.length ? ' với ' + r.pack.vocab.length + ' từ' : '') + '\n• Luyện thi: bộ bài toán & vật lý theo chủ đề\n• Vật lý & Mạch điện: ví dụ riêng' + (r.pack.n.skin === 'tank' ? ', mô phỏng xe tăng bắn đạn tập' : ''), [['Giải bài theo chủ đề', 'exam'], ['Học từ vựng', 'language']]];
    }) };
    if (has(q, ['doi chu de', 'chu de yeu thich', 'so thich'])) { window.LVTheme && window.LVTheme.open(false); return ['Mình đã mở bảng chọn chủ đề yêu thích 🎨', []]; }
    if (has(q, ['chao', 'hello', 'hi ', 'xin chao']) && q.length < 20) return ['Chào ' + esc(A.name) + '! 😊 Mình có thể phân tích thói quen học, chỉ ra điểm yếu, lập kế hoạch hôm nay hoặc gợi ý bài luyện. Bạn muốn bắt đầu từ đâu?', []];
    if (has(q, ['hoc gi', 'nen hoc', 'ke hoach', 'hom nay', 'lam gi', 'bat dau', 'goi y'])) {
      var plan = buildPlan(A), left = plan.items.filter(function(it){ return !isDone(it, A); });
      if (!left.length) return ['Bạn đã hoàn thành cả kế hoạch hôm nay rồi! 🎉 Nghỉ ngơi một chút, hoặc thử một đề thi thử để thử thách bản thân.', [['Thi thử', 'exam']]];
      return ['Kế hoạch hôm nay của bạn (sắp theo mức ưu tiên):\n' + left.map(function(it, i){ return (i + 1) + '. ' + esc(it.title) + ' — ' + esc(it.sub); }).join('\n') + (A.peakHour !== null ? '\n\n💡 Theo dữ liệu, bạn học tốt nhất khoảng ' + A.peakHour + 'h–' + ((A.peakHour + 2) % 24) + 'h.' : ''), left.filter(function(it){ return it.act; }).slice(0, 3).map(function(it){ return [it.icon + ' ' + it.title.slice(0, 22), it.act]; })];
    }
    if (has(q, ['diem yeu', 'yeu', 'sai nhieu', 'can on', 'kem', 'nen on', 'on gi', 'chua tot'])) {
      if (!A.weak.length) return [A.answers < 10 ? 'Mình chưa có đủ dữ liệu (mới ' + A.answers + ' câu trả lời). Làm thêm một bài luyện tập 10 câu để mình phân tích nhé!' : 'Hiện chưa có chủ đề nào dưới 70% — bạn đang làm rất tốt! Thử chuyển sang chế độ Thi thử để kiểm tra kỹ hơn.', [['Mở Luyện thi', 'exam']]];
      return ['Những chủ đề bạn cần củng cố:\n' + A.weak.slice(0, 5).map(function(t){ return '• ' + esc(t.topic) + ' (' + esc(subjName(t.sub)) + '): đúng ' + pct(t.r) + ' trên ' + t.n + ' câu'; }).join('\n') + '\n\nCách ôn hiệu quả: đọc lại phần giải thích của các câu sai, rồi làm “Theo chủ đề” trong mục Luyện thi cho đến khi đạt trên 80%.', [['🎯 Luyện theo chủ đề', 'exam']].concat(A.reviewWords.length ? [['🔁 Ôn từ vựng', 'review']] : [])];
    }
    if (has(q, ['diem manh', 'gioi', 'tot nhat', 'manh'])) {
      return [A.strong.length ? 'Điểm mạnh của bạn:\n' + A.strong.slice(0, 4).map(function(t){ return '• ' + esc(t.topic) + ' (' + esc(subjName(t.sub)) + '): ' + pct(t.r); }).join('\n') + '\nHãy thử mức khó hơn để tiếp tục tiến bộ!' : 'Chưa đủ dữ liệu để xác định điểm mạnh. Mỗi chủ đề cần ít nhất 4 câu trả lời.', []];
    }
    if (has(q, ['thong ke', 'bao lau', 'thoi gian', 'tuan', 'tien do', 'bao nhieu'])) {
      var mods = Object.keys(A.modWeek).sort(function(a, b){ return A.modWeek[b] - A.modWeek[a]; });
      return ['📊 Thống kê của bạn:\n• Hôm nay: ' + mins(A.today) + '\n• 7 ngày qua: ' + mins(A.week) + (A.prevWeek ? ' (tuần trước: ' + mins(A.prevWeek) + ')' : '') + '\n• Tổng cộng: ' + mins(A.totalSec) + '\n• Chuỗi ngày: ' + A.streak.count + ' (kỷ lục ' + (A.streak.best || A.streak.count) + ')\n• Cấp ' + A.level.level + ' — ' + A.level.title + ', ' + A.xp + ' XP' + (A.accuracy !== null ? '\n• Độ chính xác chung: ' + pct(A.accuracy) : '') + (mods.length ? '\n• Môn học nhiều nhất tuần này: ' + MODS[mods[0]].name : ''), []];
    }
    if (has(q, ['gio nao', 'khung gio', 'luc nao', 'thoi quen', 'gio vang', 'khi nao'])) {
      if (A.peakHour === null) return ['Mình cần thêm vài buổi học để biết thói quen của bạn. Thời gian chỉ được tính khi bạn thực sự tương tác với trang.', []];
      var s = 'Thói quen học của bạn:\n• Giờ học nhiều nhất: ' + A.peakHour + 'h–' + ((A.peakHour + 2) % 24) + 'h' + (A.peakWd !== null ? '\n• Ngày chăm nhất: ' + WD[A.peakWd] : '') + '\n• Độ dài trung bình mỗi buổi: ' + mins(A.avgSession);
      if (A.bestSlot) s += '\n• Bạn trả lời đúng nhiều nhất trong khung ' + slotName(A.bestSlot) + ' (' + pct(A.byHour[A.bestSlot].r) + ')';
      return [s + '\n\n💡 Hãy đặt lịch học cố định vào giờ vàng — não sẽ quen và vào trạng thái tập trung nhanh hơn.', []];
    }
    if (has(q, ['tu vung', 'tu moi', 'tu sai', 'tieng anh']) && A.reviewWords.length) {
      return ['Bạn có ' + A.reviewWords.length + ' từ cần ôn. Những từ hay sai nhất:\n' + A.reviewWords.slice(0, 8).map(function(x){ return '• ' + esc(x.w) + ' — ' + esc(x.mean) + ' (sai ' + x.wrong + ' lần)'; }).join('\n') + '\n\nĐã thuộc chắc: ' + A.wordsKnown + ' từ.', [['🔁 Ôn ngay', 'review']]];
    }
    if (has(q, ['diem thi', 'ket qua', 'bai thi', 'thi cu', 'diem so', 'sau bai'])) {
      if (!A.exams.length) return ['Bạn chưa làm bài thi nào. Bắt đầu với Luyện tập 10 câu nhé!', [['Mở Luyện thi', 'exam']]];
      var last = A.exams.slice(-5).reverse();
      return ['Kết quả gần đây:\n' + last.map(function(e){ return '• ' + esc(e.subject) + ' (' + (e.mode === 'mock' ? 'thi thử' : 'luyện tập') + '): ' + LV.fmt(e.score, 2) + ' điểm'; }).join('\n') + (A.examTrend !== undefined ? '\n\nXu hướng: ' + (A.examTrend >= 0 ? 'đang tiến bộ 📈' : 'đang giảm nhẹ 📉 — hãy ôn lại các chủ đề yếu') : '') + (A.weak.length ? '\nNên ôn tiếp: ' + esc(A.weak[0].topic) + '.' : ''), [['🎯 Luyện tiếp', 'exam']]];
    }
    if (has(q, ['chan', 'met', 'luoi', 'dong luc', 'nan', 'stress', 'ap luc', 'buon ngu'])) {
      return ['Cảm giác đó rất bình thường 💛 Vài mẹo nhỏ:\n• Đặt mục tiêu siêu nhỏ: chỉ 5 phút, ví dụ 10 flashcard.\n• Học theo Pomodoro: 25 phút học, 5 phút nghỉ, đứng dậy vận động.\n• Đổi môn khi thấy bí — thử một mô phỏng vật lý hay vẽ mạch điện cho vui.\n• Ngủ đủ giấc quan trọng hơn thức khuya học dồn.' + (A.streak.count >= 2 ? '\n\nBạn đã giữ chuỗi ' + A.streak.count + ' ngày rồi, đừng để đứt nhé! 🔥' : ''), [['Học 5 phút flashcard', 'language']]];
    }
    if (has(q, ['tuyen sinh', 'lop 10', 'thpt', 'dai hoc', 'on thi'])) {
      return ['Lộ trình ôn thi gợi ý:\n1. Làm 1 đề thi thử để biết trình độ hiện tại.\n2. Xem “Chủ đề cần củng cố” và luyện theo chủ đề cho đến khi đạt >80%.\n3. Mỗi tuần làm lại 1 đề thi thử để theo dõi tiến bộ.\n4. Với Toán, dùng câu “sinh ngẫu nhiên” để luyện không giới hạn.', [['⏱ Thi thử', 'exam']]];
    }
    for (var i = 0; i < navMap.length; i++) if (q.indexOf(navMap[i][0]) >= 0) { var m = navMap[i][1]; acts.push(['Mở ' + MODS[m].name, m]); return ['Mục <b>' + MODS[m].name + '</b> có thể giúp bạn. ' + (cfg.key ? '' : 'Với câu hỏi kiến thức mở, bạn có thể bật kết nối Claude trong ⚙️ Cài đặt AI để mình trả lời chi tiết hơn.'), acts]; }
    return ['Mình chưa hiểu rõ câu hỏi này ở chế độ ngoại tuyến. Bạn có thể hỏi:\n• “Hôm nay mình nên học gì?”\n• “Điểm yếu của mình là gì?”\n• “Mình hay học vào giờ nào?”\n• “Thống kê tuần này”\n• “Từ vựng nào cần ôn?”' + (cfg.key ? '' : '\n\n💡 Muốn hỏi kiến thức bất kỳ (giải bài, giải thích khái niệm)? Bật kết nối Claude trong ⚙️ Cài đặt AI.'), []];
  }

  function contextSummary(){
    var A = analyze();
    return {
      ten: A.name, cap_do: A.level.level, xp: A.xp, chuoi_ngay: A.streak.count,
      phut_hoc_hom_nay: Math.round(A.today / 60), phut_hoc_7_ngay: Math.round(A.week / 60), phut_hoc_tuan_truoc: Math.round(A.prevWeek / 60),
      gio_hoc_nhieu_nhat: A.peakHour, so_ngay_hoc_14_ngay: A.activeDays14, phut_trung_binh_moi_buoi: Math.round(A.avgSession / 60),
      thoi_gian_theo_mon_7_ngay_phut: Object.keys(A.modWeek).reduce(function(o, m){ o[(MODS[m] || {}).name || m] = Math.round(A.modWeek[m] / 60); return o; }, {}),
      do_chinh_xac_theo_mon: Object.keys(A.subjects).reduce(function(o, s){ o[subjName(s)] = pct(A.subjects[s].r) + ' (' + A.subjects[s].n + ' câu)'; return o; }, {}),
      chu_de_yeu: A.weak.slice(0, 6).map(function(t){ return t.topic + ' – ' + subjName(t.sub) + ': ' + pct(t.r); }),
      chu_de_manh: A.strong.slice(0, 4).map(function(t){ return t.topic + ': ' + pct(t.r); }),
      tu_vung_can_on: A.reviewWords.slice(0, 15).map(function(x){ return x.w + ' (' + x.mean + ')'; }),
      bai_thi_gan_day: A.exams.slice(-6).map(function(e){ return e.subject + ' ' + (e.mode === 'mock' ? 'thi thử' : 'luyện tập') + ': ' + e.score + '/10'; }),
      muc_chua_thu: A.never.map(function(m){ return MODS[m].name; }),
      chu_de_yeu_thich: (window.LVTheme && window.LVTheme.active()) ? window.LVTheme.active().name : null
    };
  }

  var busy = false;
  function askClaude(text){
    var typing = addMsg('bot typing', 'Claude đang suy nghĩ…', null, false);
    var msgs = history.filter(function(h){ return h.who === 'me' || h.who === 'bot'; }).slice(-10).map(function(h){
      var tmp = document.createElement('div'); tmp.innerHTML = h.html; return { role: h.who === 'me' ? 'user' : 'assistant', content: tmp.textContent || ' ' };
    });
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    var merged = [];
    msgs.forEach(function(m){ if (merged.length && merged[merged.length - 1].role === m.role) merged[merged.length - 1].content += '\n' + m.content; else merged.push(m); });
    if (!merged.length || merged[merged.length - 1].role !== 'user') merged.push({ role: 'user', content: text });
    var system = 'Bạn là trợ lý học tập thân thiện trong ứng dụng LearnVerse dành cho học sinh Việt Nam (ôn thi vào lớp 10, THPT, đại học). Trả lời bằng tiếng Việt, ngắn gọn, rõ ràng, có ví dụ; khi giải bài thì trình bày từng bước. Dựa vào dữ liệu học tập thật của học sinh dưới đây để cá nhân hóa lời khuyên; nếu có chủ đề yêu thích thì lấy ví dụ, bài tập theo chủ đề đó cho hấp dẫn; không bịa thêm số liệu không có trong dữ liệu. Các mục trong ứng dụng: Trợ lý AI, Vật lý (mô phỏng), Mạch điện (nhập đề để vẽ và giải), Hóa học, Đồ thị hàm số, Hình học, Tiếng Anh (9 trình độ), Lập trình, Luyện thi.\n\nDỮ LIỆU HỌC TẬP: ' + JSON.stringify(contextSummary());
    busy = true;
    fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': cfg.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: cfg.model || 'claude-haiku-5-5', max_tokens: 900, system: system, messages: merged })
    }).then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); }).then(function(res){
      typing.remove();
      if (!res.ok) throw new Error((res.j && res.j.error && res.j.error.message) || 'Lỗi kết nối');
      var txt = (res.j.content || []).filter(function(c){ return c.type === 'text'; }).map(function(c){ return c.text; }).join('\n');
      addMsg('bot', esc(txt).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'));
    }).catch(function(err){
      typing.remove();
      var a = localAnswer(text);
      addMsg('bot', '⚠️ Không gọi được Claude (' + esc(err.message) + '). Trả lời ngoại tuyến:\n\n' + a[0], a[1]);
    }).then(function(){ busy = false; });
  }

  function ask(text){
    text = (text || '').trim(); if (!text || busy) return;
    addMsg('me', esc(text));
    LV.track('ai_chat');
    var nq = norm(text);
    if (cfg.key && !/(tao chu de|toi thich|minh thich|em thich|doi chu de)/.test(nq)) { askClaude(text); return; }
    var typing = addMsg('bot typing', 'Đang phân tích dữ liệu của bạn…', null, false);
    setTimeout(function(){
      var a = localAnswer(text);
      if (a && a.pending) { a.pending.then(function(r){ typing.remove(); addMsg('bot', r[0], r[1]); render(); }, function(e){ typing.remove(); addMsg('bot', '⚠️ ' + esc(e.message)); }); return; }
      typing.remove(); addMsg('bot', a[0], a[1]);
    }, 450);
  }

  $('chat-form').addEventListener('submit', function(e){ e.preventDefault(); var i = $('chat-input'); ask(i.value); i.value = ''; });
  var SUGG = ['Tạo chủ đề xe tăng', 'Hôm nay mình nên học gì?', 'Điểm yếu của mình?', 'Mình hay học giờ nào?', 'Thống kê tuần này', 'Từ vựng cần ôn', 'Mình thấy chán học 😩'];
  $('chat-sugg').innerHTML = SUGG.map(function(s){ return '<button type="button">' + esc(s) + '</button>'; }).join('');
  $('chat-sugg').querySelectorAll('button').forEach(function(b){ b.onclick = function(){ ask(b.textContent); }; });

  function restoreChat(){
    log.innerHTML = '';
    if (!history.length) addMsg('bot', 'Xin chào! Mình là trợ lý học tập AI 🤖\nMình theo dõi thời gian, giờ học, câu đúng/sai và điểm thi của bạn (chỉ lưu trên trình duyệt này) để đưa ra lời khuyên phù hợp. Hỏi mình bất cứ điều gì nhé!', null, true);
    else history.forEach(function(h){ addMsg(h.who, h.html, h.actions, false); });
  }

  /* ---------- Cài đặt ---------- */
  $('ai-settings').onclick = function(){
    var bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal"><h3>⚙️ Cài đặt Trợ lý AI</h3>' +
      '<p class="note">Mặc định trợ lý chạy <b>ngoại tuyến</b>: mọi phân tích diễn ra ngay trên máy bạn. Nếu muốn hỏi kiến thức mở (giải bài, giải thích khái niệm), bạn có thể kết nối Claude bằng API key của mình. Khi bật, câu hỏi và <b>bản tóm tắt dữ liệu học tập</b> sẽ được gửi tới Anthropic. Key chỉ lưu trong trình duyệt này.</p>' +
      '<div class="field"><label>Anthropic API key</label><input id="cfg-key" type="password" placeholder="sk-ant-..." value="' + esc(cfg.key || '') + '"></div>' +
      '<div class="field"><label>Model</label><input id="cfg-model" value="' + esc(cfg.model || 'claude-haiku-5-5') + '"></div>' +
      '<div class="row" style="margin-top:6px"><button class="btn btn-primary" id="cfg-save">Lưu</button><button class="btn btn-ghost" id="cfg-off">Dùng ngoại tuyến</button><span class="spacer"></span><button class="btn btn-ghost" id="cfg-close">Đóng</button></div>' +
      '<hr style="border:none;border-top:1px solid var(--border);margin:18px 0">' +
      '<div class="row"><button class="btn btn-ghost small" id="cfg-clearchat">Xóa lịch sử trò chuyện</button><button class="btn btn-danger small" id="cfg-reset">Xóa toàn bộ dữ liệu học</button></div></div>';
    LV_HOST().appendChild(bg);
    function close(){ bg.remove(); }
    bg.addEventListener('click', function(e){ if (e.target === bg) close(); });
    $('cfg-close').onclick = close;
    $('cfg-save').onclick = function(){ cfg = { key: $('cfg-key').value.trim(), model: $('cfg-model').value.trim() || 'claude-haiku-5-5' }; try { localStorage.setItem('lv_ai_cfg', JSON.stringify(cfg)); } catch(e){} setMode(); LV.toast(cfg.key ? 'Đã kết nối Claude' : 'Đã lưu'); close(); };
    $('cfg-off').onclick = function(){ cfg = {}; try { localStorage.removeItem('lv_ai_cfg'); } catch(e){} setMode(); LV.toast('Đã chuyển sang chế độ ngoại tuyến'); close(); };
    $('cfg-clearchat').onclick = function(){ history = []; LV.store.set('chat', []); restoreChat(); close(); };
    $('cfg-reset').onclick = function(){ if (confirm('Xóa toàn bộ XP, thống kê, lịch sử thi và từ vựng của tài khoản này?')) LV.resetData(); };
  };

  /* ---------- Vòng đời ---------- */
  var chatReady = false, rT = null;
  document.addEventListener('modshow', function(e){
    if (e.detail !== 'ai') return;
    render();
    if (!chatReady) { chatReady = true; restoreChat(); }
  });
  document.addEventListener('lvtrack', function(){ if (LV.currentMod() === 'ai') { clearTimeout(rT); rT = setTimeout(render, 400); } });
  setInterval(function(){ if (LV.currentMod() === 'ai' && !document.hidden) render(); }, 60000);

  window.LVAI = { ask: function(t){ if (!chatReady) { chatReady = true; restoreChat(); } ask(t); }, analyze: analyze };
})();
