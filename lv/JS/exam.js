(function(){
  if (!window.LV || !window.LV_EXAM) return;
  var X = window.LV_EXAM, $ = function(id){ return document.getElementById(id); }, esc = LV.esc;
  var home = $('exam-home'), run = $('exam-run');
  var level = LV.store.get('exam_level', 'ts10');
  var session = null, timer = null;

  function shuffle(a){ var arr = a.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- Sinh câu hỏi Toán ngẫu nhiên (luyện vô hạn) ---------- */
  function mcNum(topic, q, ans, wrongs, ex){
    var opts = [ans].concat(wrongs.filter(function(w, i, arr){ return w !== ans && arr.indexOf(w) === i; }).slice(0, 3));
    while (opts.length < 4) opts.push(String(+ans + opts.length * 2 + 1));
    return { type: 'mc', topic: topic, q: q, opts: opts, a: 0, ex: ex, gen: true };
  }
  var GEN = {
    math10: [
      function(){ var x = rnd(-9, 12), a = pick([2, 3, 4, 5, 7]), b = rnd(-10, 10), c = a * x + b;
        return { type: 'short', topic: 'Phương trình', q: 'Giải phương trình ' + a + 'x ' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + ' = ' + c + '. Nghiệm x = ?', a: x, ex: a + 'x = ' + c + ' ' + (b >= 0 ? '− ' + b : '+ ' + (-b)) + ' = ' + (c - b) + ' ⇒ x = ' + x + '.', gen: true }; },
      function(){ var r1 = rnd(-6, 8), r2 = rnd(-6, 8), S = r1 + r2, P = r1 * r2;
        var eq = 'x² ' + (S === 0 ? '' : (S > 0 ? '− ' + S + 'x ' : '+ ' + (-S) + 'x ')) + (P >= 0 ? '+ ' + P : '− ' + (-P)) + ' = 0';
        return mcNum('Hệ thức Vi-ét', 'Phương trình ' + eq + ' có hai nghiệm x₁, x₂. Giá trị x₁ + x₂ là:', String(S), [String(-S), String(P), String(S + 1)], 'Theo Vi-ét: x₁ + x₂ = −b/a = ' + S + ' (hai nghiệm là ' + r1 + ' và ' + r2 + ').'); },
      function(){ var x = rnd(-5, 9), y = rnd(-5, 9), s = x + y, d = x - y;
        return mcNum('Hệ phương trình', 'Nghiệm của hệ { x + y = ' + s + ' ; x − y = ' + d + ' } là:', '(' + x + '; ' + y + ')', ['(' + y + '; ' + x + ')', '(' + (x + 1) + '; ' + (y - 1) + ')', '(' + (-x) + '; ' + (-y) + ')'], 'Cộng vế: 2x = ' + (s + d) + ' ⇒ x = ' + x + '; y = ' + s + ' − ' + x + ' = ' + y + '.'); },
      function(){ var t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]), k = rnd(1, 3);
        return { type: 'short', topic: 'Hệ thức lượng', q: 'Tam giác vuông có hai cạnh góc vuông ' + t[0] * k + ' cm và ' + t[1] * k + ' cm. Cạnh huyền dài bao nhiêu cm?', a: t[2] * k, ex: '√(' + t[0] * k + '² + ' + t[1] * k + '²) = ' + t[2] * k + ' cm.', gen: true }; }
    ],
    math12: [
      function(){ var a = rnd(1, 3), b = rnd(-4, 4), c = rnd(-5, 5), x0 = rnd(-2, 3), d = 3 * a * x0 * x0 + 2 * b * x0 + c;
        return { type: 'short', topic: 'Đạo hàm', q: 'Cho f(x) = ' + a + 'x³ ' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + 'x² ' + (c >= 0 ? '+ ' + c : '− ' + (-c)) + 'x. Tính f\'(' + x0 + ').', a: d, ex: 'f\'(x) = ' + 3 * a + 'x² ' + (2 * b >= 0 ? '+ ' + 2 * b : '− ' + (-2 * b)) + 'x ' + (c >= 0 ? '+ ' + c : '− ' + (-c)) + ' ⇒ f\'(' + x0 + ') = ' + d + '.', gen: true }; },
      function(){ var a = rnd(1, 4) * 2, b = rnd(-3, 5), k = rnd(1, 4), v = a / 2 * k * k + b * k;
        return { type: 'short', topic: 'Tích phân', q: 'Tính ∫₀^' + k + ' (' + a + 'x ' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + ') dx.', a: v, ex: '= (' + a / 2 + 'x² ' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + 'x) |₀^' + k + ' = ' + v + '.', gen: true }; },
      function(){ var base = pick([2, 3, 5]), n = rnd(2, 5), val = Math.pow(base, n);
        return mcNum('Mũ – logarit', 'Giá trị của log' + ['', '', '₂', '₃', '', '₅'][base] + ' ' + val + ' là:', String(n), [String(n + 1), String(n - 1), String(val / base)], base + '^' + n + ' = ' + val + ' ⇒ log = ' + n + '.'); },
      function(){ var u1 = rnd(-5, 10), d = rnd(-3, 6) || 2, n = rnd(8, 20), un = u1 + (n - 1) * d;
        return { type: 'short', topic: 'Dãy số', q: 'Cấp số cộng có u₁ = ' + u1 + ', công sai d = ' + d + '. Tính u' + n + '.', a: un, ex: 'uₙ = u₁ + (n − 1)d = ' + u1 + ' + ' + (n - 1) + '·' + d + ' = ' + un + '.', gen: true }; },
      function(){ var n = rnd(5, 12), k = rnd(2, 3), c = 1; for (var i = 0; i < k; i++) c = c * (n - i) / (i + 1);
        return { type: 'short', topic: 'Tổ hợp', q: 'Có bao nhiêu cách chọn ' + k + ' bạn từ một nhóm ' + n + ' bạn (không kể thứ tự)?', a: c, ex: 'C(' + n + ', ' + k + ') = ' + c + '.', gen: true }; }
    ]
  };

  /* ---------- Chấm điểm ---------- */
  var TF_PTS = [0, 0.4, 1, 2, 4];
  function maxPts(q){ return q.type === 'mc' ? 1 : q.type === 'tf' ? 4 : 2; }
  function normAns(s){ return String(s).trim().toLowerCase().replace(',', '.').replace(/\s+/g, ' '); }
  function grade(q, ans){
    if (q.type === 'mc') return { pts: ans === q.a ? 1 : 0, ok: ans === q.a };
    if (q.type === 'tf') {
      var c = 0; q.items.forEach(function(it, i){ if (ans && ans[i] === it[1]) c++; });
      return { pts: TF_PTS[c], ok: c === 4, partial: c };
    }
    if (ans == null || ans === '') return { pts: 0, ok: false };
    var ok;
    if (typeof q.a === 'number') { var v = parseFloat(normAns(ans)); ok = isFinite(v) && Math.abs(v - q.a) <= (q.tol || 1e-9); }
    else ok = normAns(ans) === normAns(q.a);
    return { pts: ok ? 2 : 0, ok: ok };
  }

  // Chuẩn bị câu hỏi: xáo trộn phương án mc (giữ đáp án đúng)
  function prep(q){
    var c = JSON.parse(JSON.stringify(q));
    if (c.type === 'mc') {
      var idx = shuffle(c.opts.map(function(_, i){ return i; }));
      c.opts = idx.map(function(i){ return q.opts[i]; });
      c.a = idx.indexOf(q.a);
    }
    return c;
  }

  /* ---------- Trang chủ luyện thi ---------- */
  function bestOf(id){ var b = null; LV.data().exams.forEach(function(e){ if (e.set === id && (b === null || e.score > b)) b = e.score; }); return b; }
  function renderHome(){
    run.hidden = true; home.hidden = false;
    clearInterval(timer);
    var sets = X.sets.filter(function(s){ return s.level === level; });
    var h = '<div class="tabs" id="ex-lv">';
    Object.keys(X.levels).forEach(function(k){ h += '<button class="tab' + (k === level ? ' active' : '') + '" data-lv="' + k + '">' + esc(X.levels[k].name) + '</button>'; });
    h += '</div><p class="note" style="margin:-8px 0 14px">' + esc(X.levels[level].desc) + ' · Điểm quy đổi thang 10 theo tỉ lệ: trắc nghiệm 0,25 · đúng/sai tối đa 1 · trả lời ngắn 0,5.</p>';
    h += '<div class="exam-pick">';
    var TP = window.LVTheme && window.LVTheme.active();
    if (TP) {
      var tb = bestOf('theme');
      h += '<div class="exam-card theme-card" style="--c2:var(--c-ai)"><div class="theme-art">' + LV_ART.theme(TP.art) + '</div><h3>' + esc(TP.emoji + ' Đề theo sở thích: ' + TP.name) + '</h3>' +
        '<p>AI sinh bài toán & vật lý mới mỗi lần, đóng vai chủ đề bạn thích · không giới hạn</p><span class="best">' + (tb === null ? 'Chưa làm' : 'Điểm cao nhất: ' + LV.fmt(tb, 2)) + '</span>' +
        '<div class="exam-modes"><button class="btn btn-primary small" data-act="practice" data-set="theme">Luyện 10 bài</button><button class="btn btn-ghost small" data-act="practice" data-set="theme-phys">Chỉ vật lý</button><button class="btn btn-ghost small" data-act="theme-pick">🎨 Đổi</button></div></div>';
    } else h += '<div class="exam-card theme-card" style="--c2:var(--c-ai)"><div class="theme-art">' + LV_ART.theme('tank') + '</div><h3>🎨 Đề theo sở thích</h3><p>Chọn chủ đề bạn mê (xe tăng, bóng đá, vũ trụ…) — AI biến bài toán thành chủ đề đó.</p><div class="exam-modes"><button class="btn btn-primary small" data-act="theme-pick">Chọn chủ đề</button></div></div>';
    sets.forEach(function(s){
      var b = bestOf(s.id), topics = {};
      s.questions.forEach(function(q){ topics[q.topic] = 1; });
      h += '<div class="exam-card" style="--c2:var(' + s.color + ')">' +
        '<div class="ico">' + s.icon + '</div><h3>' + esc(s.subject) + '</h3>' +
        '<p>' + s.questions.length + ' câu · ' + Object.keys(topics).length + ' chủ đề' + (s.gen ? ' · có đề sinh ngẫu nhiên ∞' : '') + '</p>' +
        '<span class="best">' + (b === null ? 'Chưa làm' : 'Điểm cao nhất: ' + LV.fmt(b, 2)) + '</span>' +
        '<div class="exam-modes">' +
          '<button class="btn btn-primary small" data-act="practice" data-set="' + s.id + '">Luyện tập</button>' +
          '<button class="btn btn-ghost small" data-act="mock" data-set="' + s.id + '">⏱ Thi thử</button>' +
          '<select class="ex-topic" data-set="' + s.id + '" style="padding:5px 8px;font-size:12.5px;max-width:100%"><option value="">Theo chủ đề…</option>' +
            Object.keys(topics).map(function(t){ return '<option>' + esc(t) + '</option>'; }).join('') + '</select>' +
        '</div></div>';
    });
    h += '</div>';
    // lịch sử + chủ đề yếu
    var hist = LV.data().exams.filter(function(e){ return e.level === level; }).slice(-8).reverse();
    h += '<div class="ai-grid" style="margin-top:20px"><div class="panel"><div class="panel-title">🕘 Lịch sử làm bài</div>';
    h += hist.length ? '<div class="hist-list">' + hist.map(function(e){
      return '<div><span>' + esc(e.subject) + ' · ' + (e.mode === 'mock' ? 'Thi thử' : 'Luyện tập') + ' <span class="muted">' + new Date(e.t).toLocaleDateString('vi-VN') + '</span></span><b style="color:' + (e.score >= 8 ? 'var(--ok)' : e.score >= 5 ? 'var(--warn)' : 'var(--bad)') + '">' + LV.fmt(e.score, 2) + '</b></div>';
    }).join('') + '</div>' : '<div class="empty">Chưa có bài làm nào. Bắt đầu với “Luyện tập” nhé!</div>';
    h += '</div><div class="panel"><div class="panel-title">⚠️ Chủ đề cần củng cố</div>' + weakTopicsHTML() + '</div></div>';
    home.innerHTML = h;

    home.querySelectorAll('#ex-lv .tab').forEach(function(b){ b.onclick = function(){ level = b.getAttribute('data-lv'); LV.store.set('exam_level', level); renderHome(); }; });
    home.querySelectorAll('[data-act]').forEach(function(b){ b.onclick = function(){ if (b.getAttribute('data-act') === 'theme-pick') { window.LVTheme && window.LVTheme.open(false); return; } start(b.getAttribute('data-set'), b.getAttribute('data-act')); }; });
    home.querySelectorAll('.ex-topic').forEach(function(s){ s.onchange = function(){ if (s.value) start(s.getAttribute('data-set'), 'practice', s.value); }; });
  }
  function weakTopicsHTML(){
    var acc = LV.data().stats.acc, rows = [];
    Object.keys(acc).forEach(function(sub){
      if (sub.indexOf('exam:') !== 0) return;
      Object.keys(acc[sub]).forEach(function(t){ var a = acc[sub][t]; if (a.n >= 2) rows.push({ s: sub.slice(5), t: t, r: a.c / a.n, n: a.n }); });
    });
    rows.sort(function(a, b){ return a.r - b.r; });
    rows = rows.filter(function(r){ return r.r < 0.8; }).slice(0, 6);
    if (!rows.length) return '<div class="empty">Làm thêm vài bài để AI tìm ra chủ đề bạn cần ôn.</div>';
    return '<div class="topic-bars" style="margin:0">' + rows.map(function(r){
      var col = r.r >= .6 ? 'var(--warn)' : 'var(--bad)';
      return '<div class="topic-bar">' + esc(r.s) + ' · <b>' + esc(r.t) + '</b> <span class="muted">— đúng ' + Math.round(r.r * 100) + '% (' + r.n + ' câu)</span><div class="tb"><i style="width:' + Math.round(r.r * 100) + '%;background:' + col + '"></i></div></div>';
    }).join('') + '</div>';
  }

  /* ---------- Bắt đầu làm bài ---------- */
  function start(setId, mode, topic){
    var set;
    if (setId === 'theme' || setId === 'theme-phys') {
      var TP = window.LVTheme && window.LVTheme.active(); if (!TP) return;
      set = { id: 'theme', level: level, subject: TP.emoji + ' ' + TP.name, icon: TP.emoji, color: '--c-ai', minutes: 30, questions: window.LVTheme.problems(10, setId === 'theme-phys') };
    } else set = X.sets.filter(function(s){ return s.id === setId; })[0];
    if (!set) return;
    var pool = set.questions.slice();
    if (topic) pool = pool.filter(function(q){ return q.topic === topic; });
    var qs;
    if (mode === 'practice') {
      qs = shuffle(pool).slice(0, topic ? pool.length : 10);
      if (set.id === 'theme') qs = pool;
      if (set.gen && !topic) { var g = GEN[set.gen]; for (var i = 0; i < 3; i++) qs.splice(rnd(0, qs.length), 0, pick(g)()); }
    } else {
      // Thi thử: sắp xếp theo dạng như đề thật: trắc nghiệm → đúng/sai → trả lời ngắn
      var order = { mc: 0, tf: 1, short: 2 };
      qs = shuffle(pool).sort(function(a, b){ return order[a.type] - order[b.type]; });
      if (set.gen) { var g2 = GEN[set.gen]; for (var j = 0; j < 2; j++) qs.push(pick(g2)()); }
    }
    qs = qs.map(prep);
    var minutes = mode === 'mock' ? Math.max(10, Math.min(set.minutes, Math.ceil(qs.reduce(function(s, q){ return s + (q.type === 'tf' ? 3 : q.type === 'short' ? 2.5 : 1.4); }, 0)))) : 0;
    session = { set: set, mode: mode, topic: topic, qs: qs, ans: qs.map(function(q){ return q.type === 'tf' ? [null, null, null, null] : null; }), idx: 0, checked: {}, start: Date.now(), end: minutes ? Date.now() + minutes * 60000 : 0, minutes: minutes, done: false };
    LV.track('exam_start', { subject: set.subject, mode: mode });
    home.hidden = true; run.hidden = false;
    renderRun();
    clearInterval(timer);
    if (minutes) timer = setInterval(tick, 1000);
  }
  function tick(){
    if (!session || session.done) { clearInterval(timer); return; }
    var left = Math.max(0, session.end - Date.now()), el = $('ex-timer');
    if (el) { var m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000); el.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; el.classList.toggle('low', left < 60000); }
    if (left <= 0) { LV.toast('⏰ Hết giờ! Bài đã được nộp tự động.'); finish(); }
  }

  function answeredCount(){ return session.ans.filter(function(a, i){ return session.qs[i].type === 'tf' ? a.every(function(x){ return x !== null; }) : (a !== null && a !== ''); }).length; }

  function renderRun(){
    var s = session, h = '';
    var prog = s.mode === 'practice' ? (s.idx + (s.checked[s.idx] ? 1 : 0)) / s.qs.length : answeredCount() / s.qs.length;
    h += '<div class="exam-top"><button class="btn btn-ghost small" id="ex-back">← Thoát</button><b>' + esc(s.set.subject) + (s.topic ? ' · ' + esc(s.topic) : '') + '</b>' +
      '<div class="exam-prog"><i style="width:' + (prog * 100).toFixed(0) + '%"></i></div>' +
      '<span class="note">' + (s.mode === 'practice' ? 'Câu ' + (s.idx + 1) + '/' + s.qs.length : answeredCount() + '/' + s.qs.length + ' đã làm') + '</span>' +
      (s.minutes ? '<span class="timer" id="ex-timer">--:--</span><button class="btn btn-primary small" id="ex-submit">Nộp bài</button>' : '') + '</div>';
    if (s.mode === 'practice') {
      h += qHTML(s.idx, !!s.checked[s.idx]);
      h += '<div class="row" style="justify-content:flex-end">' + (s.checked[s.idx]
        ? '<button class="btn btn-primary" id="ex-next">' + (s.idx + 1 < s.qs.length ? 'Câu tiếp theo →' : 'Xem kết quả') + '</button>'
        : '<button class="btn btn-ghost" id="ex-skip">Bỏ qua</button><button class="btn btn-primary" id="ex-check">Kiểm tra</button>') + '</div>';
    } else {
      var lastType = '';
      s.qs.forEach(function(q, i){
        if (q.type !== lastType) { lastType = q.type; h += '<h3 style="margin:18px 0 10px;font-size:15px;color:var(--muted)">' + { mc: 'PHẦN I. Trắc nghiệm nhiều lựa chọn', tf: 'PHẦN II. Trắc nghiệm đúng / sai', short: 'PHẦN III. Trả lời ngắn' }[q.type] + '</h3>'; }
        h += qHTML(i, false);
      });
      h += '<div class="row" style="justify-content:center;margin:10px 0 30px"><button class="btn btn-primary big" id="ex-submit2">Nộp bài</button></div>';
    }
    run.innerHTML = h;
    bindRun();
    if (s.minutes) tick();
  }

  function qHTML(i, reveal){
    var q = session.qs[i], a = session.ans[i], h = '<div class="q-card" data-q="' + i + '">';
    h += '<div class="q-meta"><span class="q-num">Câu ' + (i + 1) + '</span><span class="q-tag">' + esc(q.topic) + '</span>' + (q.themed ? '<span class="q-tag">' + esc(q.themed) + '</span>' : q.gen ? '<span class="q-tag">🎲 sinh ngẫu nhiên</span>' : '') + '<span class="q-tag">' + { mc: 'Trắc nghiệm', tf: 'Đúng / Sai', short: 'Trả lời ngắn' }[q.type] + '</span></div>';
    h += '<div class="q-text">' + esc(q.q) + '</div>';
    if (q.type === 'mc') {
      h += '<div class="q-opts">' + q.opts.map(function(o, k){
        var cls = a === k ? ' picked' : '';
        if (reveal) cls = k === q.a ? ' correct' : (a === k ? ' wrong' : '');
        return '<button class="q-opt' + cls + '" data-k="' + k + '"' + (reveal ? ' disabled' : '') + '><b>' + 'ABCD'[k] + '</b><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
    } else if (q.type === 'tf') {
      h += '<table class="tf-table">' + q.items.map(function(it, k){
        function cls(v){ if (reveal) { if (it[1] === v) return ' correct'; if (a[k] === v) return ' wrong'; return ''; } return a[k] === v ? ' picked' : ''; }
        return '<tr><td>' + 'abcd'[k] + ')</td><td>' + esc(it[0]) + '</td><td><button class="tf-btn' + cls(true) + '" data-k="' + k + '" data-v="1"' + (reveal ? ' disabled' : '') + '>Đúng</button><button class="tf-btn' + cls(false) + '" data-k="' + k + '" data-v="0"' + (reveal ? ' disabled' : '') + '>Sai</button></td></tr>';
      }).join('') + '</table>';
    } else {
      h += '<div class="short-in"><input data-short="' + i + '" placeholder="Nhập đáp án" value="' + esc(a == null ? '' : a) + '"' + (reveal ? ' disabled' : '') + ' autocomplete="off">' + (reveal ? '<span class="note">Đáp án: <b>' + esc(String(q.a).replace('.', ',')) + '</b></span>' : '<span class="note">Số thập phân dùng dấu phẩy hoặc chấm</span>') + '</div>';
    }
    if (reveal) {
      var g = grade(q, a);
      h += '<div class="q-explain' + (g.ok ? '' : ' bad') + '"><b>' + (g.ok ? '✓ Chính xác!' : (q.type === 'tf' ? '◐ Đúng ' + g.partial + '/4 ý' : '✗ Chưa đúng')) + '</b>\n' + esc(q.ex || '') + '</div>';
    }
    return h + '</div>';
  }

  function bindRun(){
    var s = session;
    run.querySelectorAll('.q-card').forEach(function(card){
      var i = +card.getAttribute('data-q');
      card.querySelectorAll('.q-opt').forEach(function(b){ b.onclick = function(){ s.ans[i] = +b.getAttribute('data-k'); card.querySelectorAll('.q-opt').forEach(function(x){ x.classList.toggle('picked', x === b); }); updateTop(); }; });
      card.querySelectorAll('.tf-btn').forEach(function(b){ b.onclick = function(){
        var k = +b.getAttribute('data-k'); s.ans[i][k] = b.getAttribute('data-v') === '1';
        card.querySelectorAll('.tf-btn[data-k="' + k + '"]').forEach(function(x){ x.classList.toggle('picked', x === b); }); updateTop();
      }; });
      var inp = card.querySelector('[data-short]');
      if (inp) {
        inp.oninput = function(){ s.ans[i] = inp.value; updateTop(); };
        inp.onkeydown = function(e){ if (e.key === 'Enter' && s.mode === 'practice') check(); };
      }
    });
    if ($('ex-back')) $('ex-back').onclick = function(){ if (s.mode === 'mock' && !confirm('Thoát sẽ hủy bài đang làm. Bạn chắc chứ?')) return; session = null; clearInterval(timer); renderHome(); };
    if ($('ex-submit')) $('ex-submit').onclick = confirmSubmit;
    if ($('ex-submit2')) $('ex-submit2').onclick = confirmSubmit;
    if ($('ex-check')) $('ex-check').onclick = check;
    if ($('ex-skip')) $('ex-skip').onclick = function(){ check(true); };
    if ($('ex-next')) $('ex-next').onclick = function(){ if (s.idx + 1 < s.qs.length) { s.idx++; renderRun(); window.scrollTo(0, 0); } else finish(); };
  }
  function updateTop(){
    if (session.mode !== 'mock') return;
    var bar = run.querySelector('.exam-prog i'), n = answeredCount();
    if (bar) bar.style.width = (n / session.qs.length * 100).toFixed(0) + '%';
    var note = run.querySelector('.exam-top .note'); if (note) note.textContent = n + '/' + session.qs.length + ' đã làm';
  }
  function confirmSubmit(){
    var left = session.qs.length - answeredCount();
    if (left > 0 && !confirm('Còn ' + left + ' câu chưa làm. Vẫn nộp bài?')) return;
    finish();
  }
  function check(skip){
    var s = session, q = s.qs[s.idx];
    if (!skip) {
      var a = s.ans[s.idx];
      if (q.type === 'tf' ? a.some(function(x){ return x === null; }) : (a === null || a === '')) { LV.toast('Hãy chọn/nhập đáp án trước nhé'); return; }
    }
    s.checked[s.idx] = true;
    var g = grade(q, s.ans[s.idx]);
    LV.recordAnswer('exam:' + s.set.subject, q.topic, g.ok);
    if (g.ok) LV.addXP(3);
    renderRun();
  }

  function finish(){
    var s = session; if (!s || s.done) return;
    s.done = true; clearInterval(timer);
    var earned = 0, max = 0, correct = 0, byTopic = {};
    s.qs.forEach(function(q, i){
      var g = grade(q, s.ans[i]);
      earned += g.pts; max += maxPts(q); if (g.ok) correct++;
      var t = byTopic[q.topic] || (byTopic[q.topic] = { c: 0, n: 0 });
      t.n++; if (g.ok) t.c++;
      if (s.mode === 'mock') LV.recordAnswer('exam:' + s.set.subject, q.topic, g.ok);
    });
    var score = Math.round(earned / max * 100) / 10;
    var mins = Math.round((Date.now() - s.start) / 60000);
    LV.recordExam({ t: Date.now(), set: s.set.id, level: s.set.level, subject: s.set.subject, mode: s.mode, score: score, correct: correct, n: s.qs.length, minutes: mins, topics: byTopic });
    if (s.mode === 'mock') LV.addXP(Math.max(5, correct * 3), 'hoàn thành đề thi');
    else LV.addXP(5, 'hoàn thành bài luyện');

    var col = score >= 8 ? 'var(--ok)' : score >= 5 ? 'var(--warn)' : 'var(--bad)';
    var C = 2 * Math.PI * 64;
    var h = '<div class="panel exam-result"><div class="score-ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" fill="none" stroke="var(--surface3)" stroke-width="12"/><circle cx="75" cy="75" r="64" fill="none" stroke="' + col + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (C * score / 10).toFixed(1) + ' ' + C.toFixed(1) + '"/></svg><b>' + LV.fmt(score, 2) + '<small>/ 10 điểm</small></b></div>' +
      '<h3>' + (score >= 9 ? 'Xuất sắc! 🏆' : score >= 8 ? 'Rất tốt! 🎉' : score >= 6.5 ? 'Khá tốt! 👍' : score >= 5 ? 'Đạt yêu cầu — cố thêm nhé 💪' : 'Cần ôn tập thêm 📚') + '</h3>' +
      '<p class="note">Đúng hoàn toàn ' + correct + '/' + s.qs.length + ' câu · ' + mins + ' phút · ' + (s.mode === 'mock' ? 'Thi thử' : 'Luyện tập') + '</p>' +
      '<div class="topic-bars">' + Object.keys(byTopic).map(function(t){ var r = byTopic[t].c / byTopic[t].n; return '<div class="topic-bar">' + esc(t) + ' <span class="muted">' + byTopic[t].c + '/' + byTopic[t].n + '</span><div class="tb"><i style="width:' + Math.round(r * 100) + '%;background:' + (r >= .8 ? 'var(--ok)' : r >= .5 ? 'var(--warn)' : 'var(--bad)') + '"></i></div></div>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn btn-primary" id="ex-again">Làm đề khác</button><button class="btn btn-ghost" id="ex-home">Về trang luyện thi</button><button class="btn btn-soft" id="ex-ai">🤖 Hỏi AI nên ôn gì</button></div></div>';
    if (s.mode === 'mock') { h += '<h3 style="margin:10px 0">Xem lại bài làm</h3>'; s.qs.forEach(function(q, i){ h += qHTML(i, true); }); }
    run.innerHTML = h;
    window.scrollTo(0, 0);
    $('ex-again').onclick = function(){ start(s.set.id, s.mode, s.topic); };
    $('ex-home').onclick = renderHome;
    $('ex-ai').onclick = function(){ LV.show('ai'); if (window.LVAI) window.LVAI.ask('Sau bài ' + s.set.subject + ' vừa rồi, mình nên ôn gì?'); };
  }

  document.addEventListener('modshow', function(e){ if (e.detail === 'exam' && (!session || session.done)) renderHome(); });
  document.addEventListener('lvthemechange', function(){ if (LV.currentMod() === 'exam' && (!session || session.done)) renderHome(); });
  window.LVExam = { start: start, sets: X.sets };
})();
