/* Chạy trong Sổ ôn tập (Learning): LearnVerse được tách thành các trang của Learning (#lv-physics, #lv-chemistry…).
   Khung <div id="lv-root"> được chuyển vào trang đang mở; tài khoản lấy từ tài khoản Sổ ôn tập. */
window.LV_EMBED = !!document.getElementById('lv-root');
window.LV_ROOT = function(){ return document.getElementById('lv-root') || document.documentElement; };
window.LV_HOST = function(){ return document.getElementById('lv-root') || document.body; };
/* =========================================================
   LearnVerse — lõi ứng dụng
   - Người dùng, lưu trữ theo từng tài khoản
   - XP / cấp độ / chuỗi ngày học
   - Bộ theo dõi thói quen học tập (dữ liệu cho Trợ lý AI)
   - Điều hướng module, giao diện sáng/tối, toast
   - Bộ phân tích biểu thức toán an toàn (không dùng eval)
   ========================================================= */
(function(){
  'use strict';

  function safeParse(s, def){ try { var v = JSON.parse(s); return v == null ? def : v; } catch(e){ return def; } }
  function lsGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  function lsDel(k){ try { localStorage.removeItem(k); } catch(e){} }

  var user = safeParse(lsGet('lv_user'), null);
  if (window.LV_EMBED) { try { var A = window.L2Acc, U = A && A.user && A.user(); user = { name: (A && A.name && A.name()) || (U && U.displayName) || 'Bạn', email: (U && U.email) || 'khach@soontap' }; } catch(e) { user = { name: 'Bạn', email: 'khach@soontap' }; } }
  if (!user || !user.email) { location.replace('signin.html'); return; }

  /* ---------- Lưu trữ theo người dùng ---------- */
  var PREFIX = 'lv:' + user.email + ':';
  var store = {
    get: function(k, def){ var v = lsGet(PREFIX + k); return v == null ? def : safeParse(v, def); },
    set: function(k, v){ lsSet(PREFIX + k, JSON.stringify(v)); },
    del: function(k){ lsDel(PREFIX + k); }
  };
  // chuyển dữ liệu cũ (phiên bản trước lưu chung cho mọi người dùng)
  if (store.get('xp', null) === null && lsGet('lv_xp')) {
    store.set('xp', parseInt(lsGet('lv_xp'), 10) || 0);
    var oldChem = safeParse(lsGet('lv_chem_explored'), null);
    if (oldChem) store.set('chem_explored', oldChem);
  }

  function $(id){ return document.getElementById(id); }
  function pad(n){ return n < 10 ? '0' + n : '' + n; }
  function dayKey(d){ d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  var MODS = {
    home:      { name: 'Hôm nay',    icon: '🏠', color: '--accent' },
    courses:   { name: 'Khóa học',   icon: '📚', color: '--c-chem' },
    ai:        { name: 'Trợ lý AI',  icon: '🤖', color: '--c-ai' },
    code:      { name: 'Lập trình',  icon: '💻', color: '--c-code' },
    physics:   { name: 'Vật lý',     icon: '🪐', color: '--c-phys' },
    circuit:   { name: 'Mạch điện',  icon: '⚡', color: '--c-circ' },
    chemistry: { name: 'Hóa học',    icon: '⚗️', color: '--c-chem' },
    biology:   { name: 'Sinh học',   icon: '🧬', color: '--c-bio' },
    sims:      { name: 'Mô phỏng',   icon: '🔬', color: '--c-geo' },
    war:       { name: 'Chỉ huy lịch sử', icon: '🎖️', color: '--c-exam' },
    language:  { name: 'Ngoại ngữ',  icon: '🌏', color: '--c-lang' },
    math:      { name: 'Toán học',   icon: '📈', color: '--c-math' },
    geometry:  { name: 'Hình học',   icon: '📐', color: '--c-geo' },
    exam:      { name: 'Luyện thi',  icon: '🎯', color: '--c-exam' },
  };

  /* ---------- Toast ---------- */
  function toast(msg, cls){
    var box = $('toast'); if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast-item' + (cls ? ' ' + cls : '');
    el.textContent = msg;
    box.appendChild(el);
    while (box.children.length > 4) box.removeChild(box.firstChild);
    setTimeout(function(){ el.style.opacity = '0'; }, 2300);
    setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 2800);
  }

  /* ---------- XP & cấp độ ---------- */
  var TITLES = ['Tân binh','Người khám phá','Học trò chăm chỉ','Nhà thám hiểm','Chiến binh tri thức','Học giả','Chuyên gia','Bậc thầy','Huyền thoại'];
  function levelInfo(x){
    var lvl = 1, need = 100, rest = x;
    while (rest >= need) { rest -= need; lvl++; need = 100 + 50 * (lvl - 1); }
    return { level: lvl, into: rest, need: need, title: TITLES[Math.min(TITLES.length - 1, Math.floor((lvl - 1) / 3))] };
  }
  var xp = store.get('xp', 0) || 0;
  function renderXP(){
    var li = levelInfo(xp);
    $('xp-fill').style.width = (li.into / li.need * 100).toFixed(1) + '%';
    $('xp-text').textContent = 'Cấp ' + li.level + ' · ' + xp + ' XP';
    $('xp-wrap').title = li.title + ' — còn ' + (li.need - li.into) + ' XP để lên cấp ' + (li.level + 1);
  }
  function addXP(n, reason){
    if (!n) return;
    var before = levelInfo(xp).level;
    xp += n;
    store.set('xp', xp);
    var d = stats.days[dayKey()] || (stats.days[dayKey()] = { sec: 0, mods: {}, xp: 0 });
    d.xp = (d.xp || 0) + n;
    saveStats();
    renderXP();
    toast('+' + n + ' XP' + (reason ? ' · ' + reason : ''), 'ok');
    var after = levelInfo(xp).level;
    if (after > before) toast('🎉 Lên cấp ' + after + ' — ' + levelInfo(xp).title, 'lvl');
  }

  /* ---------- Chuỗi ngày ---------- */
  var streak = store.get('streak', { count: 0, last: '', best: 0 });
  (function(){
    var today = dayKey();
    if (streak.last !== today) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      streak.count = (streak.last === dayKey(y)) ? (streak.count || 0) + 1 : 1;
      streak.last = today;
      streak.best = Math.max(streak.best || 0, streak.count);
      store.set('streak', streak);
    }
  })();

  /* ---------- Bộ theo dõi thói quen ---------- */
  // stats: { days: {YYYY-MM-DD: {sec, mods:{mod:sec}, xp}}, hours:[24], wd:[7], sessions:[{start,end,sec}], acc:{subject:{topic:{c,n}}} }
  var stats = store.get('stats', null) || {};
  stats.days = stats.days || {};
  stats.hours = stats.hours || new Array(24).fill(0);
  stats.wd = stats.wd || new Array(7).fill(0);
  stats.sessions = stats.sessions || [];
  stats.acc = stats.acc || {};
  stats.visits = stats.visits || {};
  var events = store.get('events', []);
  var words = store.get('words', {});
  var exams = store.get('exams', []);

  var saveTimer = null;
  function saveStats(){
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function(){
      store.set('stats', stats);
      store.set('events', events.slice(-1500));
      store.set('words', words);
    }, 300);
  }
  function flushStats(){ clearTimeout(saveTimer); store.set('stats', stats); store.set('events', events.slice(-1500)); store.set('words', words); }

  function track(type, data){
    var e = { t: Date.now(), m: current, type: type };
    if (data) for (var k in data) e[k] = data[k];
    events.push(e);
    if (events.length > 1800) events = events.slice(-1500);
    saveStats();
    document.dispatchEvent(new CustomEvent('lvtrack', { detail: e }));
  }
  function recordAnswer(subject, topic, correct){
    var s = stats.acc[subject] || (stats.acc[subject] = {});
    var t = s[topic || 'Chung'] || (s[topic || 'Chung'] = { c: 0, n: 0 });
    t.n++; if (correct) t.c++;
    track('answer', { subject: subject, topic: topic, ok: !!correct });
  }
  function recordWord(word, mean, correct, level){
    var w = words[word] || (words[word] = { mean: mean, c: 0, w: 0, box: 0, last: 0, lv: level || '' });
    if (correct) { w.c++; w.box = Math.min(5, w.box + 1); } else { w.w++; w.box = 0; }
    w.last = Date.now(); w.mean = mean;
    if (level) w.lv = level;
    recordAnswer('language', level || 'Từ vựng', correct);
  }
  function recordExam(r){
    exams.push(r);
    if (exams.length > 200) exams = exams.slice(-200);
    store.set('exams', exams);
    track('exam', { subject: r.subject, score: r.score });
  }

  // Thời gian học thực tế: chỉ tính khi tab đang mở và có tương tác trong 90 giây gần nhất
  var lastActive = Date.now(), sessionStart = Date.now(), sessionSec = 0;
  ['mousemove','keydown','click','touchstart','scroll','input'].forEach(function(ev){
    window.addEventListener(ev, function(){ lastActive = Date.now(); }, { passive: true, capture: true });
  });
  var TICK = 15;
  setInterval(function(){
    if (document.hidden || Date.now() - lastActive > 90000) return;
    var now = new Date(), k = dayKey(now);
    var d = stats.days[k] || (stats.days[k] = { sec: 0, mods: {}, xp: 0 });
    d.sec += TICK;
    d.mods[current] = (d.mods[current] || 0) + TICK;
    stats.hours[now.getHours()] += TICK;
    stats.wd[now.getDay()] += TICK;
    sessionSec += TICK;
    var last = stats.sessions[stats.sessions.length - 1];
    if (last && last.start === sessionStart) { last.end = Date.now(); last.sec = sessionSec; }
    else stats.sessions.push({ start: sessionStart, end: Date.now(), sec: sessionSec });
    if (stats.sessions.length > 300) stats.sessions = stats.sessions.slice(-300);
    saveStats();
  }, TICK * 1000);
  window.addEventListener('beforeunload', flushStats);
  document.addEventListener('visibilitychange', function(){ if (document.hidden) flushStats(); });

  /* ---------- Theme ---------- */
  function cssVar(name){ return getComputedStyle(LV_ROOT()).getPropertyValue(name).trim(); }
  var themeBtn = $('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', function(){
    var next = LV_ROOT().getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    LV_ROOT().setAttribute('data-theme', next);
    lsSet('lv_theme', next);
    document.dispatchEvent(new CustomEvent('lvtheme'));
    document.dispatchEvent(new CustomEvent('lvresize'));
  });

  /* ---------- Điều hướng ---------- */
  var current = 'home';
  function showMod(mod, opts){
    if (!MODS[mod] || !$('mod-' + mod)) mod = 'home';
    var changed = mod !== current;
    current = mod;
    document.querySelectorAll('.module').forEach(function(m){ m.hidden = m.id !== 'mod-' + mod; });
    document.querySelectorAll('.nav-btn').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-mod') === mod); });
    if (!window.LV_EMBED && location.hash !== '#' + mod) { try { history.replaceState(null, '', '#' + mod); } catch(e){} }
    stats.visits[mod] = (stats.visits[mod] || 0) + 1;
    if (changed || (opts && opts.force)) track('open', { mod: mod });
    if (!window.LV_EMBED) window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('modshow', { detail: mod }));
  }
  document.querySelectorAll('.nav-btn').forEach(function(b){
    b.addEventListener('click', function(){ showMod(b.getAttribute('data-mod')); });
  });

  var rT = null;
  window.addEventListener('resize', function(){
    clearTimeout(rT);
    rT = setTimeout(function(){ document.dispatchEvent(new CustomEvent('lvresize', { detail: current })); }, 120);
  });

  /* ---------- Thông tin người dùng ---------- */
  $('user-name').textContent = user.name;
  $('user-avatar').textContent = (user.name || '?').trim().charAt(0).toUpperCase();
  $('streak-n').textContent = streak.count || 0;
  $('logout').addEventListener('click', function(){
    flushStats();
    lsDel('lv_user');
    location.href = 'homepage.html';
  });

  /* ---------- Bộ phân tích biểu thức an toàn ---------- */
  var FN = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: function(x){ return 1 / Math.tan(x); },
    asin: Math.asin, acos: Math.acos, atan: Math.atan, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
    abs: Math.abs, sqrt: Math.sqrt, cbrt: Math.cbrt, exp: Math.exp,
    ln: Math.log, log: Math.log, log10: Math.log10, log2: Math.log2,
    ceil: Math.ceil, floor: Math.floor, round: Math.round, sign: Math.sign,
    min: Math.min, max: Math.max, pow: Math.pow
  };
  var CONST = { pi: Math.PI, PI: Math.PI, 'π': Math.PI, E: Math.E, e: Math.E };

  function tokenize(src){
    var toks = [], i = 0, s = String(src).replace(/×|·/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/√/g, 'sqrt');
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        var m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
        if (!m) throw new Error('Số không hợp lệ');
        toks.push({ t: 'num', v: parseFloat(m[1]) }); i += m[1].length; continue;
      }
      if (/[A-Za-z_\u0370-\u03FF]/.test(c)) {
        var m2 = /^([A-Za-z_\u0370-\u03FF][A-Za-z0-9_\u0370-\u03FF]*)/.exec(s.slice(i));
        toks.push({ t: 'id', v: m2[1] }); i += m2[1].length; continue;
      }
      if ('+-*/^(),|'.indexOf(c) >= 0) {
        if (c === '*' && s[i + 1] === '*') { toks.push({ t: 'op', v: '^' }); i += 2; continue; }
        toks.push({ t: 'op', v: c }); i++; continue;
      }
      throw new Error('Ký tự không hợp lệ: "' + c + '"');
    }
    return toks;
  }

  // Trả về hàm f(env) với env là đối tượng biến, ví dụ {x: 1}
  function compile(src, vars){
    vars = vars || ['x'];
    var toks = tokenize(src), p = 0;
    function peek(){ return toks[p]; }
    function isOp(v){ var t = toks[p]; return t && t.t === 'op' && t.v === v; }
    function expect(v){ if (!isOp(v)) throw new Error('Thiếu "' + v + '"'); p++; }
    function parseExpr(){
      var left = parseTerm();
      while (isOp('+') || isOp('-')) {
        var op = toks[p++].v, right = parseTerm();
        left = (function(a, b, o){ return o === '+' ? function(e){ return a(e) + b(e); } : function(e){ return a(e) - b(e); }; })(left, right, op);
      }
      return left;
    }
    function startsFactor(t){ return t && (t.t === 'num' || t.t === 'id' || (t.t === 'op' && t.v === '(')); }
    function parseTerm(){
      var left = parseUnary();
      for (;;) {
        if (isOp('*') || isOp('/')) {
          var op = toks[p++].v, right = parseUnary();
          left = (function(a, b, o){ return o === '*' ? function(e){ return a(e) * b(e); } : function(e){ return a(e) / b(e); }; })(left, right, op);
        } else if (startsFactor(peek())) { // nhân ngầm: 2x, 3(x+1), x sin(x)
          var r2 = parseUnary();
          left = (function(a, b){ return function(e){ return a(e) * b(e); }; })(left, r2);
        } else break;
      }
      return left;
    }
    function parseUnary(){
      if (isOp('-')) { p++; var u = parseUnary(); return function(e){ return -u(e); }; }
      if (isOp('+')) { p++; return parseUnary(); }
      return parsePower();
    }
    function parsePower(){
      var base = parsePrimary();
      if (isOp('^')) { p++; var ex = parseUnary(); return function(e){ return Math.pow(base(e), ex(e)); }; }
      return base;
    }
    function parsePrimary(){
      var t = toks[p];
      if (!t) throw new Error('Biểu thức chưa hoàn chỉnh');
      if (t.t === 'num') { p++; var v = t.v; return function(){ return v; }; }
      if (t.t === 'op' && t.v === '(') { p++; var e1 = parseExpr(); expect(')'); return e1; }
      if (t.t === 'op' && t.v === '|') { p++; var e2 = parseExpr(); expect('|'); return function(e){ return Math.abs(e2(e)); }; }
      if (t.t === 'id') {
        p++;
        var name = t.v;
        if (vars.indexOf(name) >= 0) return function(e){ return e[name]; };
        if (FN[name]) {
          var f = FN[name], args = [];
          if (isOp('(')) {
            p++;
            if (!isOp(')')) { args.push(parseExpr()); while (isOp(',')) { p++; args.push(parseExpr()); } }
            expect(')');
          } else { args.push(parseUnary()); } // sin x
          return function(e){ var a = []; for (var i = 0; i < args.length; i++) a.push(args[i](e)); return f.apply(null, a); };
        }
        if (CONST.hasOwnProperty(name)) { var c = CONST[name]; return function(){ return c; }; }
        throw new Error('Không hiểu "' + name + '"');
      }
      throw new Error('Không mong đợi "' + t.v + '"');
    }
    var fn = parseExpr();
    if (p < toks.length) throw new Error('Thừa ký tự "' + toks[p].v + '"');
    return fn;
  }

  function idents(src){
    var out = [];
    tokenize(src).forEach(function(t){ if (t.t === 'id' && !FN[t.v] && !CONST.hasOwnProperty(t.v) && out.indexOf(t.v) < 0) out.push(t.v); });
    return out;
  }

  /* ---------- Canvas helper ---------- */
  function fitCanvas(cv, hCss){
    var dpr = window.devicePixelRatio || 1;
    var w = Math.max(60, cv.parentElement.getBoundingClientRect().width);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(hCss * dpr);
    cv.style.height = hCss + 'px';
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: hCss };
  }

  function fmt(n, d){
    if (n === Infinity) return '∞';
    if (!isFinite(n)) return '—';
    d = d == null ? 2 : d;
    var r = Math.round(n * Math.pow(10, d)) / Math.pow(10, d);
    return String(r).replace('.', ',');
  }

  function escapeHTML(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  window.LV = {
    user: user, store: store, MODS: MODS,
    addXP: addXP, toast: toast, track: track,
    recordAnswer: recordAnswer, recordWord: recordWord, recordExam: recordExam,
    currentMod: function(){ return current; },
    show: function(m, o){ if (window.LV_EMBED && window.LV_NAV && window.LV_NAV(m)) return; showMod(m, o); }, rawShow: showMod,
    css: cssVar, compile: compile, idents: idents, fitCanvas: fitCanvas, fmt: fmt, esc: escapeHTML, dayKey: dayKey,
    levelInfo: function(){ return levelInfo(xp); },
    data: function(){ return { xp: xp, streak: streak, stats: stats, events: events, words: words, exams: exams }; },
    resetData: function(){ ['xp','streak','stats','events','words','exams','chem_explored','plan','chat'].forEach(store.del); lsDel('lv_xp'); location.reload(); }
  };

  renderXP();
  document.addEventListener('DOMContentLoaded', function(){
    var start = (location.hash || '').replace('#', '');
    showMod(MODS[start] ? start : 'home', { force: true });
  });
})();
