/* =========================================================
   LearnVerse — Khóa học các môn
   - Kích hoạt miễn phí, mở bài dần theo tiến độ (đạt ≥ 70% bài trước)
   - Mỗi bài: Lý thuyết (thẻ minh họa) → Thực hành (mô phỏng / công cụ / viết code) → Kiểm tra
   - Bài lập trình chạy code thật: JavaScript (Web Worker) và Python (Pyodide, tải khi cần)
   Dữ liệu: window.LV_SC (courses-data-*.js)
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); };
  var esc = LV.esc;

  var SUBJ = {
    math: { name: 'Toán', icon: '📐', col: '#e33f8a', mod: 'math' },
    phys: { name: 'Vật lý', icon: '🪐', col: '#8b5cf6', mod: 'physics' },
    chem: { name: 'Hóa học', icon: '⚗️', col: '#10a874', mod: 'chemistry' },
    bio:  { name: 'Sinh học', icon: '🧬', col: '#22a861', mod: 'biology' },
    it:   { name: 'Tin học & Lập trình', icon: '💻', col: '#2f7bf5', mod: 'code' },
    hist: { name: 'Lịch sử', icon: '🏛️', col: '#c2702a' },
    geo:  { name: 'Địa lý', icon: '🌏', col: '#0f9d8a' },
    lit:  { name: 'Ngữ văn', icon: '📖', col: '#d6336c' }
  };
  var SUBJ_ORDER = ['it', 'math', 'phys', 'chem', 'bio', 'lit', 'hist', 'geo'];
  var MOD_LABEL = { math: 'Vẽ đồ thị', geometry: 'Vẽ hình học', physics: 'Phòng Vật lý', circuit: 'Vẽ mạch điện', chemistry: 'Bảng tuần hoàn', biology: 'Phòng Sinh học', code: 'Sân chơi code', exam: 'Luyện thi', language: 'Từ vựng' };

  var COURSES = [], BYID = {};
  function build(){
    COURSES = (window.LV_SC || []).slice();
    BYID = {};
    COURSES.forEach(function(c){ BYID[c.id] = c; });
  }

  /* ---------- Trạng thái ---------- */
  var S = LV.store.get('sc', null) || {};
  S.active = S.active || {}; S.done = S.done || {}; S.code = S.code || {}; S.read = S.read || {};
  function save(){ LV.store.set('sc', S); }
  function key(c, i){ return c.id + ':' + i; }
  function lessonDone(c, i){ return !!S.done[key(c, i)]; }
  function unlocked(c, i){ return !!S.active[c.id] && (i === 0 || lessonDone(c, i - 1)); }
  function courseProg(c){ var n = 0; c.lessons.forEach(function(l, i){ if (lessonDone(c, i)) n++; }); return c.lessons.length ? n / c.lessons.length : 0; }
  function activate(c, silent){
    if (S.active[c.id]) return;
    S.active[c.id] = Date.now(); save();
    if (!silent) LV.toast('⚡ Đã kích hoạt: ' + c.name, 'ok');
    LV.track('sc_activate', { c: c.id });
  }

  /* ---------- Định dạng nội dung ---------- */
  function md(s){
    var lines = String(s).split('\n'), out = [], list = false, box = null;
    function inline(x){ return esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>'); }
    function closeBox(){ if (box) { out.push('<pre class="fbox">' + box.join('\n') + '</pre>'); box = null; } }
    lines.forEach(function(line){
      if (/^» ?/.test(line)) { if (list) { out.push('</ul>'); list = false; } (box = box || []).push(esc(line.replace(/^» ?/, ''))); return; }
      closeBox();
      if (/^- /.test(line)) { if (!list) { out.push('<ul>'); list = true; } out.push('<li>' + inline(line.slice(2)) + '</li>'); return; }
      if (list) { out.push('</ul>'); list = false; }
      if (line.trim()) out.push('<p>' + inline(line) + '</p>');
    });
    closeBox();
    if (list) out.push('</ul>');
    return out.join('');
  }
  function diffBar(d){ var col = ['#22c55e', '#84cc16', '#f5b301', '#f2711c', '#e5484d'][(d || 1) - 1]; return '<div class="diff"><span>ĐỘ KHÓ</span><b style="color:' + col + '">' + d + '/5</b><div class="tb"><i style="width:' + d * 20 + '%;background:' + col + '"></i></div></div>'; }
  function prog(p){ return '<div class="cprog"><div class="tb"><i style="width:' + Math.round(p * 100) + '%"></i></div><span>' + Math.round(p * 100) + '%</span></div>'; }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s){ return String(s == null ? '' : s).replace(/\r/g, '').split('\n').map(function(l){ return l.replace(/\s+$/, ''); }).join('\n').replace(/^\n+|\n+$/g, ''); }
  function num(s){ var v = parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); return isFinite(v) ? v : NaN; }

  /* =========================================================
     Bộ chạy code — JavaScript & Python trong Web Worker
     ========================================================= */
  var PYO = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  var PY_PRE = [
    '_lv_lines = _lv_in.split("\\n") if _lv_in else []',
    '_lv_pos = [0]',
    'def input(prompt=""):',
    '    if _lv_pos[0] >= len(_lv_lines):',
    '        raise EOFError("Hết dữ liệu vào: hãy nhập thêm dòng ở ô Dữ liệu vào")',
    '    _lv_pos[0] += 1',
    '    return _lv_lines[_lv_pos[0] - 1]'
  ].join('\n');
  var PY_WORKER = "var IDX=" + JSON.stringify(PYO) + ";var PRE=" + JSON.stringify(PY_PRE) + ";" +
    "try{importScripts(IDX+'pyodide.js');}catch(e){postMessage({fatal:'Không tải được Python (cần Internet lần đầu).'});}" +
    "var P=self.loadPyodide?loadPyodide({indexURL:IDX}).then(function(py){postMessage({ready:true});return py;},function(e){postMessage({fatal:'Không khởi động được Python: '+e});}):null;" +
    "onmessage=function(ev){if(!P)return;P.then(function(py){var out='',dec=new TextDecoder();" +
    "var w={write:function(b){out+=dec.decode(b);return b.length;}};py.setStdout(w);py.setStderr(w);" +
    "var ns=py.globals.get('dict')();ns.set('_lv_in',ev.data.stdin||'');var err=null;" +
    "try{py.runPython(PRE,{globals:ns});py.runPython(ev.data.code,{globals:ns});}catch(e){err=String(e&&e.message||e);}" +
    "try{py.runPython('import sys\\nsys.stdout.flush()\\nsys.stderr.flush()');}catch(e){}" +
    "try{ns.destroy();}catch(e){}postMessage({out:out,err:err});});};";
  var JS_WORKER = "onmessage=function(ev){var out='',lines=ev.data.stdin?String(ev.data.stdin).split('\\n'):[],p=0;" +
    "function f(a){return Array.prototype.map.call(a,function(x){if(typeof x==='string')return x;if(typeof x==='number'||typeof x==='boolean'||x==null)return String(x);try{return JSON.stringify(x);}catch(e){return String(x);}}).join(' ');}" +
    "var con={log:function(){out+=f(arguments)+'\\n';},info:function(){out+=f(arguments)+'\\n';},warn:function(){out+=f(arguments)+'\\n';},error:function(){out+=f(arguments)+'\\n';}};" +
    "function print(){con.log.apply(null,arguments);}function input(){if(p>=lines.length)throw new Error('Hết dữ liệu vào: hãy nhập thêm dòng ở ô Dữ liệu vào');return lines[p++];}" +
    "var err=null;try{(new Function('console','print','input',ev.data.code))(con,print,input);}catch(e){err=(e&&e.name?e.name+': ':'')+(e&&e.message||e);}postMessage({out:out,err:err});};";

  function blobWorker(src){ return new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' }))); }
  var R = { py: { w: null, ready: false, fatal: null, waiting: [] }, js: { w: null } };
  function pyStatus(){ return R.py.fatal ? 'error' : R.py.ready ? 'ready' : R.py.w ? 'loading' : 'idle'; }
  function pyBoot(onReady){
    var st = R.py;
    if (st.ready) { if (onReady) onReady(); return; }
    if (onReady) st.waiting.push(onReady);
    if (st.w) return;
    st.fatal = null;
    st.w = blobWorker(PY_WORKER);
    st.w.onmessage = function(e){
      var d = e.data;
      if (d.ready) { st.ready = true; var q = st.waiting; st.waiting = []; q.forEach(function(f){ f(); }); document.dispatchEvent(new CustomEvent('lvpy')); return; }
      if (d.fatal) { st.fatal = d.fatal; try { st.w.terminate(); } catch(x){} st.w = null; var q2 = st.waiting; st.waiting = []; q2.forEach(function(f){ f(d.fatal); }); document.dispatchEvent(new CustomEvent('lvpy')); return; }
      if (st.cb) { var cb = st.cb; st.cb = null; clearTimeout(st.timer); cb(d); }
    };
    st.w.onerror = function(e){ st.fatal = 'Không khởi động được Python' + (e && e.message ? ': ' + e.message : ''); st.w = null; var q = st.waiting; st.waiting = []; q.forEach(function(f){ f(st.fatal); }); document.dispatchEvent(new CustomEvent('lvpy')); };
  }
  function runCode(lang, code, stdin, cb){
    if (lang === 'py') {
      pyBoot(function(fatal){
        if (fatal) { cb({ out: '', err: fatal, fatal: true }); return; }
        var st = R.py;
        st.cb = cb;
        st.timer = setTimeout(function(){
          if (!st.cb) return;
          var c2 = st.cb; st.cb = null;
          try { st.w.terminate(); } catch(x){}
          st.w = null; st.ready = false;
          c2({ out: '', err: 'Hết thời gian (10 giây) — có thể chương trình bị lặp vô hạn. Python sẽ khởi động lại.' });
        }, 10000);
        st.w.postMessage({ code: code, stdin: stdin || '' });
      });
      return;
    }
    var w = blobWorker(JS_WORKER), done = false;
    var t = setTimeout(function(){ if (done) return; done = true; w.terminate(); cb({ out: '', err: 'Hết thời gian (3 giây) — có thể chương trình bị lặp vô hạn.' }); }, 3000);
    w.onmessage = function(e){ if (done) return; done = true; clearTimeout(t); w.terminate(); cb(e.data); };
    w.onerror = function(e){ if (done) return; done = true; clearTimeout(t); w.terminate(); cb({ out: '', err: (e && e.message) || 'Lỗi cú pháp' }); if (e && e.preventDefault) e.preventDefault(); };
    w.postMessage({ code: code, stdin: stdin || '' });
  }
  function cleanErr(lang, err){
    if (!err) return '';
    if (lang === 'py') {
      var lines = String(err).split('\n'), i = -1;
      lines.forEach(function(l, k){ if (/File "<exec>"/.test(l) && i < 0) i = k; });
      if (i >= 0) lines = ['Traceback (most recent call last):'].concat(lines.slice(i));
      return lines.join('\n').replace(/File "<exec>", line (\d+)(, in <module>)?/g, 'Dòng $1').trim();
    }
    return String(err);
  }
  function errHint(err){
    var e = String(err || '');
    var H = [
      [/IndentationError|unexpected indent|expected an indented block/, 'Lỗi thụt lề: các lệnh trong if/for/while/def phải thụt vào 4 dấu cách và thẳng hàng nhau.'],
      [/SyntaxError/, 'Lỗi cú pháp: kiểm tra dấu ngoặc, dấu hai chấm ":" cuối if/for/def, dấu nháy của chuỗi.'],
      [/NameError|is not defined/, 'Dùng tên chưa được tạo: kiểm tra chính tả tên biến/hàm (phân biệt hoa thường) hoặc bạn quên gán giá trị trước.'],
      [/TypeError.*(str|concatenate|\+)/, 'Kiểu dữ liệu không khớp: input() trả về chuỗi — dùng int() hoặc float() để đổi sang số.'],
      [/TypeError/, 'Sai kiểu dữ liệu: kiểm tra phép toán giữa số và chuỗi, hoặc số đối số khi gọi hàm.'],
      [/ValueError/, 'Giá trị không hợp lệ: thường do int("abc") — dữ liệu vào không phải số.'],
      [/ZeroDivisionError/, 'Chia cho 0: hãy kiểm tra mẫu số trước khi chia.'],
      [/IndexError|out of range/, 'Truy cập vượt chỉ số danh sách: chỉ số chạy từ 0 đến len − 1.'],
      [/EOFError|Hết dữ liệu vào/, 'Chương trình gọi input() nhiều hơn số dòng ở ô "Dữ liệu vào".'],
      [/Hết thời gian/, 'Kiểm tra điều kiện dừng của vòng lặp while.'],
      [/Internet|tải được Python/, 'Python cần Internet để tải lần đầu (~10 MB), sau đó trình duyệt lưu lại.']
    ];
    for (var i = 0; i < H.length; i++) if (H[i][0].test(e)) return H[i][1];
    return '';
  }

  /* ---------- Trình soạn code nhỏ: Tab, tự thụt lề, Ctrl+Enter ---------- */
  function codeEditor(ta, lang, onRun){
    var unit = lang === 'py' ? '    ' : '  ';
    ta.addEventListener('keydown', function(e){
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (onRun) onRun(); return; }
      var s = ta.selectionStart, en = ta.selectionEnd, v = ta.value;
      if (e.key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey) {
          var ls = v.lastIndexOf('\n', s - 1) + 1;
          if (v.substr(ls, unit.length) === unit) { ta.value = v.slice(0, ls) + v.slice(ls + unit.length); ta.selectionStart = ta.selectionEnd = Math.max(ls, s - unit.length); }
          return;
        }
        ta.value = v.slice(0, s) + unit + v.slice(en); ta.selectionStart = ta.selectionEnd = s + unit.length; return;
      }
      if (e.key === 'Enter' && !e.shiftKey) {
        var lineStart = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(lineStart, s);
        var ind = (/^\s*/.exec(line) || [''])[0];
        if (lang === 'py' && /:\s*$/.test(line)) ind += unit;
        if (lang === 'js' && /[{(\[]\s*$/.test(line)) ind += unit;
        e.preventDefault();
        ta.value = v.slice(0, s) + '\n' + ind + v.slice(en);
        ta.selectionStart = ta.selectionEnd = s + 1 + ind.length;
      }
    });
  }

  /* =========================================================
     GIAO DIỆN
     ========================================================= */
  var root, view = 'home', filt = 'all', query = '', cur = null, curL = 0, tab = 'th', quiz = null;

  function show(v){
    view = v;
    var head = root && root.parentNode.querySelector('.mod-head'); if (head) head.hidden = v !== 'home';
    if (v === 'home') renderHome();
    else if (v === 'course') renderCourse();
    else if (v === 'lesson') renderLesson();
    window.scrollTo(0, 0);
  }

  function courseCard(c){
    var s = SUBJ[c.subj] || SUBJ.math, act = !!S.active[c.id], p = courseProg(c);
    var nCode = 0; c.lessons.forEach(function(l){ nCode += (l.code || []).length; });
    return '<div class="course-card sc-card' + (act ? ' act' : '') + '" data-c="' + c.id + '" style="--sc:' + s.col + '">' +
      '<div class="sc-band"><span class="sc-ico">' + (c.icon || s.icon) + '</span><span class="sc-sub">' + esc(s.name) + '</span></div>' +
      '<h4>' + esc(c.name) + '</h4><p class="note">' + esc(c.desc || '') + '</p>' +
      '<div class="row" style="gap:6px;margin:6px 0;flex-wrap:wrap"><span class="chip-s">🎓 ' + esc(c.lv || '') + '</span><span class="chip-s">📚 ' + c.lessons.length + ' bài</span>' + (nCode ? '<span class="chip-s">⌨️ ' + nCode + ' bài code</span>' : '') + '</div>' +
      diffBar(c.diff || 2) +
      (act ? prog(p) + '<button class="btn btn-primary small cc-go">' + (p >= 1 ? '✓ Ôn lại' : '▶ Tiếp tục học') + '</button>'
           : '<button class="btn btn-soft small cc-act">⚡ Kích hoạt miễn phí</button>') + '</div>';
  }
  function bindCards(box){
    box.querySelectorAll('.sc-card').forEach(function(card){
      var c = BYID[card.getAttribute('data-c')];
      var go = function(){ cur = c.id; show('course'); };
      var a = card.querySelector('.cc-act');
      if (a) a.onclick = function(e){ e.stopPropagation(); activate(c); go(); };
      var g = card.querySelector('.cc-go');
      if (g) g.onclick = function(e){ e.stopPropagation(); var i = nextLesson(c); cur = c.id; curL = i; tab = 'th'; show('lesson'); };
      card.addEventListener('click', go);
    });
  }
  function nextLesson(c){
    for (var i = 0; i < c.lessons.length; i++) if (!lessonDone(c, i)) return i;
    return 0;
  }
  function match(c){
    if (filt !== 'all' && c.subj !== filt) return false;
    if (!query) return true;
    var q = query.toLowerCase(), hay = (c.name + ' ' + (c.desc || '') + ' ' + (c.lv || '') + ' ' + c.lessons.map(function(l){ return l.n; }).join(' ')).toLowerCase();
    return hay.indexOf(q) >= 0;
  }

  function renderHome(){
    build();
    var total = COURSES.length, nAct = Object.keys(S.active).filter(function(k){ return BYID[k]; }).length;
    var nDone = Object.keys(S.done).length;
    var h = '<div class="sc-hero"><div><h3>Chọn khóa học, kích hoạt miễn phí và học theo lộ trình</h3><p class="note">' + total + ' khóa học · ' + COURSES.reduce(function(s, c){ return s + c.lessons.length; }, 0) + ' bài · Mỗi bài có lý thuyết minh họa, thực hành và bài kiểm tra. Bài sau mở khi bạn đạt ≥ 70% bài trước.</p></div>' +
      '<div class="sc-mini"><div><b>' + nAct + '</b><span>đang học</span></div><div><b>' + nDone + '</b><span>bài đã xong</span></div></div></div>';
    h += '<div class="sc-tools"><input id="sc-q" type="search" placeholder="🔍 Tìm khóa học hoặc bài: phương trình, Python, khúc xạ, Trần Hưng Đạo…" value="' + esc(query) + '"><div class="pill-row" id="sc-filt">' +
      '<button class="pill' + (filt === 'all' ? ' active' : '') + '" data-f="all">Tất cả</button>' +
      SUBJ_ORDER.map(function(k){ var n = COURSES.filter(function(c){ return c.subj === k; }).length; if (!n) return ''; return '<button class="pill' + (filt === k ? ' active' : '') + '" data-f="' + k + '">' + SUBJ[k].icon + ' ' + esc(SUBJ[k].name) + ' <small>' + n + '</small></button>'; }).join('') + '</div></div>';
    var act = COURSES.filter(function(c){ return S.active[c.id] && match(c); });
    if (act.length) h += '<div class="cat-head"><h3>📌 Khóa học của tôi</h3><span class="chip-s">' + act.length + '</span></div><div class="course-row">' + act.map(courseCard).join('') + '</div>';
    var any = false;
    SUBJ_ORDER.forEach(function(k){
      var list = COURSES.filter(function(c){ return c.subj === k && match(c); });
      if (!list.length) return;
      any = true;
      h += '<div class="cat-head"><h3>' + SUBJ[k].icon + ' ' + esc(SUBJ[k].name) + '</h3><span class="chip-s">' + list.length + ' khóa</span></div><div class="course-row">' + list.map(courseCard).join('') + '</div>';
    });
    if (!any) h += '<div class="empty-state">Không tìm thấy khóa học nào khớp “' + esc(query) + '”. Thử từ khóa khác nhé.</div>';
    root.innerHTML = h;
    bindCards(root);
    root.querySelectorAll('#sc-filt .pill').forEach(function(b){ b.onclick = function(){ filt = b.getAttribute('data-f'); renderHome(); }; });
    var qi = $('sc-q'), qt = null;
    qi.oninput = function(){ clearTimeout(qt); qt = setTimeout(function(){ query = qi.value.trim(); var pos = qi.selectionStart; renderHome(); var n = $('sc-q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch(e){} }, 250); };
  }

  function renderCourse(){
    var c = BYID[cur]; if (!c) { show('home'); return; }
    var s = SUBJ[c.subj], act = !!S.active[c.id], p = courseProg(c);
    var h = '<div class="course-top" style="--sc:' + s.col + '"><button class="btn btn-ghost small" id="sc-back">← Tất cả khóa học</button>' +
      '<span class="sc-ico big">' + (c.icon || s.icon) + '</span><div style="flex:1;min-width:200px"><h3>' + esc(c.name) + '</h3><p class="note">' + esc(s.name) + ' · ' + esc(c.lv || '') + ' · ' + c.lessons.length + ' bài</p></div>' +
      (act ? '<div style="width:200px">' + prog(p) + '</div>' : '<button class="btn btn-primary" id="sc-activate">⚡ Kích hoạt khóa học (miễn phí)</button>') + '</div>';
    if (!act) h += '<div class="q-explain" style="margin-bottom:14px">Khóa học cần được <b>kích hoạt</b> trước khi học — hoàn toàn miễn phí. Bài đầu tiên mở ngay, các bài sau mở khi bạn đạt ≥ 70% bài kiểm tra của bài trước.</div>';
    else if (c.desc) h += '<p class="note" style="margin:0 0 12px">' + esc(c.desc) + '</p>';
    h += '<div class="lesson-grid">' + c.lessons.map(function(l, i){
      var open = unlocked(c, i), d = S.done[key(c, i)];
      var meta = (l.th || []).length + ' thẻ lý thuyết · ' + (l.q || []).length + ' câu hỏi' + ((l.code || []).length ? ' · ' + l.code.length + ' bài code' : '');
      return '<div class="lesson' + (open ? '' : ' locked') + (d ? ' done' : '') + '" data-i="' + i + '" style="--c-lang:' + s.col + '">' +
        '<div class="ls-num">' + (open ? (d ? '✓' : (l.i || '📘')) : '🔒') + '<small>Bài ' + (i + 1) + '</small></div>' +
        '<div class="ls-body"><b>' + esc(l.n) + '</b><span class="note">' + (open ? meta : act ? 'Mở khi đạt ≥ 70% bài ' + i : 'Cần kích hoạt khóa học') + '</span>' +
        (d ? '<span class="chip-s ok">Điểm cao nhất ' + d.best + '%</span>' : '') + '</div>' +
        (open ? '<button class="ls-play" title="Vào học">▶</button>' : '') + '</div>';
    }).join('') + '</div>';
    root.innerHTML = h;
    $('sc-back').onclick = function(){ show('home'); };
    if ($('sc-activate')) $('sc-activate').onclick = function(){ activate(c); renderCourse(); };
    root.querySelectorAll('.lesson').forEach(function(el){
      el.addEventListener('click', function(){
        var i = +el.getAttribute('data-i');
        if (!act) { LV.toast('Hãy bấm “Kích hoạt khóa học” trước nhé'); return; }
        if (!unlocked(c, i)) {
          if (confirm('Bài “' + c.lessons[i].n + '” đang khóa.\n\nLàm bài kiểm tra của bài ' + i + ' (“' + c.lessons[i - 1].n + '”) để mở ngay?')) { curL = i - 1; tab = 'quiz'; show('lesson'); }
          return;
        }
        curL = i; tab = 'th'; show('lesson');
      });
    });
  }

  /* ---------- Trang bài học ---------- */
  function lessonTabs(l){
    var t = [['th', '📖 Lý thuyết']];
    if (l.code && l.code.length) t.push(['code', '⌨️ Viết code']);
    if (l.sim || l.mod || l.war || l.bio || l.cb) t.push(['lab', l.war ? '🎖️ Chỉ huy trận đánh' : '🔬 Thực hành']);
    if (l.q && l.q.length) t.push(['quiz', '✅ Kiểm tra']);
    return t;
  }
  function renderLesson(){
    var c = BYID[cur]; if (!c) { show('home'); return; }
    var l = c.lessons[curL], s = SUBJ[c.subj], tabs = lessonTabs(l);
    if (!tabs.some(function(t){ return t[0] === tab; })) tab = 'th';
    S.last = { c: c.id, l: curL, t: Date.now() }; save();
    var h = '<div class="course-top" style="--sc:' + s.col + '"><button class="btn btn-ghost small" id="sl-back">← ' + esc(c.name) + '</button>' +
      '<span class="sc-ico big">' + (l.i || c.icon || s.icon) + '</span><div style="flex:1;min-width:180px"><h3>Bài ' + (curL + 1) + ': ' + esc(l.n) + '</h3><p class="note">' + esc(s.name) + ' · ' + esc(c.lv || '') + '</p></div>' +
      '<button class="btn btn-soft small" id="sl-ai" title="Hỏi Trợ lý AI về bài này">🤖 Hỏi AI</button></div>';
    h += '<div class="steps-tabs">' + tabs.map(function(t, k){ return '<button class="st-tab' + (t[0] === tab ? ' active' : '') + '" data-t="' + t[0] + '" style="--sc:' + s.col + '"><i>' + (k + 1) + '</i>' + t[1] + '</button>'; }).join('<span class="st-line"></span>') + '</div>';
    h += '<div id="sl-body"></div>';
    root.innerHTML = h;
    $('sl-back').onclick = function(){ quiz = null; show('course'); };
    $('sl-ai').onclick = function(){ LV.show('ai'); if (window.LVAI) LVAI.ask('Giải thích dễ hiểu giúp mình bài "' + l.n + '" (' + s.name + ', ' + (c.lv || '') + '), kèm 1 ví dụ.'); };
    root.querySelectorAll('.st-tab').forEach(function(b){ b.onclick = function(){ tab = b.getAttribute('data-t'); quiz = null; renderLesson(); }; });
    var body = $('sl-body');
    if (tab === 'th') renderTheory(c, l, body, tabs);
    else if (tab === 'code') renderCode(c, l, body);
    else if (tab === 'lab') renderLab(c, l, body, tabs);
    else renderQuiz(c, l, body);
  }
  function nextTab(tabs){ var k = 0; tabs.forEach(function(t, i){ if (t[0] === tab) k = i; }); return tabs[k + 1]; }

  function renderTheory(c, l, body, tabs){
    var s = SUBJ[c.subj];
    var h = '<div class="th-grid">' + (l.th || []).map(function(card, k){
      return '<div class="th-card" style="--sc:' + s.col + '"><div class="th-head"><span class="th-emo">' + (card[0] || '💡') + '</span><b>' + esc(card[1] || '') + '</b><small>' + (k + 1) + '/' + l.th.length + '</small></div><div class="th-body">' + md(card[2] || '') + '</div></div>';
    }).join('') + '</div>';
    var nx = nextTab(tabs);
    h += '<div class="row" style="justify-content:flex-end;margin-top:14px;gap:10px">' + (nx ? '<button class="btn btn-primary" id="th-next">Tôi đã hiểu → ' + nx[1] + '</button>' : '') + '</div>';
    body.innerHTML = h;
    if (!S.read[key(c, curL)]) { S.read[key(c, curL)] = Date.now(); save(); LV.track('sc_read', { c: c.id, l: curL }); }
    if (nx) $('th-next').onclick = function(){ tab = nx[0]; renderLesson(); };
  }

  function renderLab(c, l, body, tabs){
    var h = '<div class="lab-card">';
    if (l.cb) {
      h += '<div class="lab-ico">🧍</div><div style="flex:1"><b>Tình huống: hóa chất & cơ thể</b><p class="note">' + esc(l.labTip || '') + '</p></div><button class="btn btn-primary" id="lab-go">Vào tình huống →</button>';
    } else if (l.bio) {
      h += '<div class="lab-ico">🧬</div><div style="flex:1"><b>Phòng thí nghiệm Sinh học</b><p class="note">' + esc(l.labTip || 'Mở mô phỏng để thực hành.') + '</p></div><button class="btn btn-primary" id="lab-go">Mở mô phỏng →</button>';
    } else if (l.war) {
      var ws = (window.LVWar && LVWar.list() || []).filter(function(x){ return x.id === l.war; })[0];
      h += '<div class="lab-ico">🎖️</div><div style="flex:1"><b>Vào vai chỉ huy: ' + esc(ws ? ws.name : l.war) + '</b><p class="note">' + esc(ws ? ws.desc : '') + ' Ra lệnh cho quân đội, đưa ra quyết định then chốt rồi so sánh với lịch sử thật.</p></div><button class="btn btn-primary" id="lab-go">Vào trận →</button>';
    } else if (l.sim) {
      var sim = (window.LVSims && LVSims.list || []).filter(function(x){ return x.id === l.sim; })[0];
      h += '<div class="lab-ico">🔬</div><div style="flex:1"><b>Mô phỏng: ' + esc(sim ? sim.name : l.sim) + '</b><p class="note">' + esc(l.labTip || (sim ? sim.desc : 'Mở phòng mô phỏng để thực hành.')) + '</p></div><button class="btn btn-primary" id="lab-go">Mở mô phỏng →</button>';
    } else {
      h += '<div class="lab-ico">🧪</div><div style="flex:1"><b>Công cụ: ' + esc(MOD_LABEL[l.mod] || l.mod) + '</b><p class="note">' + esc(l.labTip || 'Mở công cụ để tự thử nghiệm với kiến thức vừa học.') + '</p></div><button class="btn btn-primary" id="lab-go">Mở công cụ →</button>';
    }
    h += '</div><p class="note" style="margin-top:10px">Mẹo: sau khi thử xong, bấm <b>“Khóa học”</b> ở thanh bên để quay lại đúng bài này.</p>';
    var nx = nextTab(tabs);
    if (nx) h += '<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn btn-soft" id="lab-next">Tiếp: ' + nx[1] + ' →</button></div>';
    body.innerHTML = h;
    $('lab-go').onclick = function(){
      LV.track('sc_lab', { c: c.id, l: curL });
      if (l.cb && window.LVChemBody) LVChemBody.open(l.cb[0], l.cb[1]); else if (l.bio && window.LVBio2) LVBio2.tab(l.bio); else if (l.war && window.LVWar) { if (l.war === 'stalingrad') LV.show('war'); else LVWar.open(l.war); } else if (l.sim && window.LVSims) LVSims.open(l.sim); else LV.show(l.mod);
    };
    if (nx) $('lab-next').onclick = function(){ tab = nx[0]; renderLesson(); };
  }

  /* ---------- Bài code ---------- */
  var codeIdx = 0;
  function codeKey(c, k){ return key(c, curL) + ':' + k; }
  function renderCode(c, l, body){
    if (codeIdx >= l.code.length) codeIdx = 0;
    var t = l.code[codeIdx], lang = t.lang || 'py', ck = codeKey(c, codeIdx);
    var saved = (S.code[ck] && S.code[ck].src) || t.s || '';
    var h = '';
    if (l.code.length > 1) h += '<div class="pill-row" style="margin-bottom:10px">' + l.code.map(function(x, k){ var ok = S.code[codeKey(c, k)] && S.code[codeKey(c, k)].ok; return '<button class="pill' + (k === codeIdx ? ' active' : '') + '" data-k="' + k + '">' + (ok ? '✅ ' : '') + 'Bài ' + (k + 1) + '</button>'; }).join('') + '</div>';
    h += '<div class="code-task"><div class="ct-head"><span class="lang-tag ' + lang + '">' + (lang === 'py' ? '🐍 Python' : '🟨 JavaScript') + '</span><b>' + esc(t.title || ('Bài ' + (codeIdx + 1))) + '</b></div>' + md(t.t) +
      (t.tests && t.tests[0] ? '<div class="io-ex"><div><small>Ví dụ dữ liệu vào</small><pre>' + esc(t.tests[0].i || '(không có)') + '</pre></div><div><small>Kết quả mong đợi</small><pre>' + esc(t.tests[0].o) + '</pre></div></div>' : '') + '</div>';
    h += '<div class="code-wrap"><div class="code-main"><div class="ed-bar"><span>' + (lang === 'py' ? 'main.py' : 'main.js') + '</span><span class="spacer"></span><button class="btn btn-ghost small" id="cd-reset">↺ Viết lại từ đầu</button>' + (t.hint ? '<button class="btn btn-ghost small" id="cd-hint">💡 Gợi ý</button>' : '') + '</div>' +
      '<textarea class="code-ed" id="cd-src" spellcheck="false" autocapitalize="off" autocomplete="off">' + esc(saved) + '</textarea>' +
      '<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn btn-soft" id="cd-run">▶ Chạy thử</button><button class="btn btn-primary" id="cd-test">✔ Nộp bài (chấm ' + (t.tests || []).length + ' test)</button><span class="note" id="cd-st"></span></div></div>' +
      '<div class="code-side"><label class="note"><b>Dữ liệu vào</b> (mỗi dòng cho một lần input())</label><textarea class="code-in" id="cd-in" spellcheck="false">' + esc(t.tests && t.tests[0] ? t.tests[0].i || '' : '') + '</textarea>' +
      '<label class="note"><b>Kết quả</b></label><pre class="code-out" id="cd-out"><span class="muted">Bấm “Chạy thử” hoặc Ctrl + Enter.</span></pre><div id="cd-res"></div></div></div>';
    body.innerHTML = h;
    body.querySelectorAll('.pill[data-k]').forEach(function(b){ b.onclick = function(){ codeIdx = +b.getAttribute('data-k'); renderCode(c, l, body); }; });
    var ta = $('cd-src');
    var persist = function(){ var o = S.code[ck] || {}; o.src = ta.value; S.code[ck] = o; save(); };
    var pt = null; ta.addEventListener('input', function(){ clearTimeout(pt); pt = setTimeout(persist, 400); });
    codeEditor(ta, lang, function(){ run(); });
    $('cd-reset').onclick = function(){ if (confirm('Xóa code hiện tại và viết lại từ đầu?')) { ta.value = t.s || ''; persist(); } };
    if ($('cd-hint')) $('cd-hint').onclick = function(){ $('cd-res').innerHTML = '<div class="q-explain">💡 ' + md(t.hint) + (t.sol ? '<details style="margin-top:6px"><summary>Xem lời giải mẫu</summary><pre class="code-out">' + esc(t.sol) + '</pre></details>' : '') + '</div>'; };
    var st = $('cd-st');
    function pyNote(){
      if (lang !== 'py') return;
      var p = pyStatus();
      st.textContent = p === 'loading' ? '⏳ Đang tải Python (lần đầu ~10 MB)…' : p === 'ready' ? '🐍 Python sẵn sàng' : p === 'error' ? '⚠️ ' + R.py.fatal : '';
    }
    if (lang === 'py') { pyBoot(); pyNote(); document.addEventListener('lvpy', pyNote); }
    function busy(on){ $('cd-run').disabled = on; $('cd-test').disabled = on; }
    function run(){
      persist(); busy(true);
      $('cd-out').innerHTML = '<span class="muted">' + (lang === 'py' && pyStatus() !== 'ready' ? '⏳ Đang tải Python…' : '⏳ Đang chạy…') + '</span>';
      runCode(lang, ta.value, $('cd-in').value, function(r){
        busy(false); pyNote();
        var e = cleanErr(lang, r.err), hint = errHint(e);
        $('cd-out').innerHTML = (r.out ? esc(r.out) : (e ? '' : '<span class="muted">(chương trình không in gì)</span>')) + (e ? '<span class="err">' + esc(e) + '</span>' : '');
        $('cd-res').innerHTML = hint ? '<div class="q-explain">💡 ' + esc(hint) + '</div>' : '';
        LV.track('code_run', { lang: lang, ok: !e });
      });
    }
    function test(){
      persist(); busy(true);
      var tests = t.tests || [], res = [], k = 0;
      $('cd-res').innerHTML = '<p class="note">⏳ Đang chấm…</p>';
      (function next(){
        if (k >= tests.length) return report();
        var tc = tests[k];
        runCode(lang, ta.value, tc.i || '', function(r){
          res.push({ tc: tc, out: r.out, err: cleanErr(lang, r.err), ok: !r.err && norm(r.out) === norm(tc.o) });
          if (r.fatal) { k = tests.length; }
          k++; next();
        });
      })();
      function report(){
        busy(false); pyNote();
        var nOk = res.filter(function(x){ return x.ok; }).length, all = nOk === tests.length && tests.length > 0;
        var h2 = '<div class="test-sum ' + (all ? 'ok' : 'bad') + '">' + (all ? '🎉 Đạt ' : '✗ Đạt ') + nOk + '/' + tests.length + ' test</div>';
        h2 += res.map(function(x, i){
          return '<div class="test-row ' + (x.ok ? 'ok' : 'bad') + '"><b>' + (x.ok ? '✓' : '✗') + ' Test ' + (i + 1) + '</b>' + (x.ok ? '' :
            '<div class="io-ex"><div><small>Dữ liệu vào</small><pre>' + esc(x.tc.i || '(trống)') + '</pre></div><div><small>Mong đợi</small><pre>' + esc(x.tc.o) + '</pre></div><div><small>Bạn in ra</small><pre>' + esc(x.err ? x.err.split('\n').pop() : (x.out || '(trống)')) + '</pre></div></div>') + '</div>';
        }).join('');
        var fh = res.filter(function(x){ return x.err; })[0];
        if (fh && errHint(fh.err)) h2 += '<div class="q-explain">💡 ' + esc(errHint(fh.err)) + '</div>';
        else if (!all && res.some(function(x){ return !x.err && norm(x.out).replace(/\s+/g, '') === norm(x.tc.o).replace(/\s+/g, ''); })) h2 += '<div class="q-explain">💡 Gần đúng rồi! Chỉ khác khoảng trắng/xuống dòng — kiểm tra dấu cách trong print.</div>';
        $('cd-res').innerHTML = h2;
        LV.recordAnswer('code', c.name, all);
        var o = S.code[ck] || {};
        if (all && !o.ok) { o.ok = Date.now(); S.code[ck] = o; save(); LV.addXP(10, 'Bài code đạt'); checkDone(c, l); renderCode(c, l, body); $('cd-res').innerHTML = h2; }
        else { S.code[ck] = o; save(); }
      }
    }
    $('cd-run').onclick = run;
    $('cd-test').onclick = test;
  }
  function codeAllOk(c, l, li){
    var idx = li == null ? curL : li;
    return (l.code || []).every(function(x, k){ var o = S.code[c.id + ':' + idx + ':' + k]; return o && o.ok; });
  }

  /* ---------- Kiểm tra ---------- */
  function renderQuiz(c, l, body){
    if (!quiz || quiz.c !== c.id || quiz.l !== curL) quiz = { c: c.id, l: curL, qs: shuffle(l.q || []), i: 0, ok: 0, answered: false };
    var Q = quiz.qs[quiz.i];
    if (!Q) return quizEnd(c, l, body);
    var s = SUBJ[c.subj];
    var h = '<div class="quiz-box" style="--sc:' + s.col + '"><div class="exam-prog" style="margin-bottom:10px"><i style="width:' + (quiz.i / quiz.qs.length * 100) + '%;background:' + s.col + '"></i></div>' +
      '<div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Câu ' + (quiz.i + 1) + '/' + quiz.qs.length + '</b><span class="chip-s ok">Đúng ' + quiz.ok + '</span></div>' +
      '<div class="qz-q">' + md(Q.q) + '</div>';
    if (Q.o) {
      var order = Q._ord || (Q._ord = shuffle(Q.o.map(function(_, k){ return k; })));
      h += '<div class="q-opts">' + order.map(function(k, p){ return '<button class="q-opt" data-k="' + k + '"><b>' + 'ABCD'[p] + '.</b> ' + md(Q.o[k]).replace(/^<p>|<\/p>$/g, '') + '</button>'; }).join('') + '</div>';
    } else if (Q.tf != null) {
      h += '<div class="q-opts"><button class="q-opt" data-tf="1"><b>✓</b> Đúng</button><button class="q-opt" data-tf="0"><b>✗</b> Sai</button></div>';
    } else {
      h += '<div class="row" style="gap:8px;max-width:420px"><input id="qz-num" inputmode="decimal" placeholder="Nhập đáp số' + (Q.u ? ' (' + esc(Q.u) + ')' : '') + '" autocomplete="off"><button class="btn btn-primary" id="qz-ok">Kiểm tra</button></div>';
    }
    h += '<div id="qz-fb"></div></div>';
    body.innerHTML = h;
    function answer(ok, btn){
      if (quiz.answered) return;
      quiz.answered = true;
      if (ok) quiz.ok++;
      LV.recordAnswer(c.subj === 'it' ? 'code' : c.subj, c.name, ok);
      body.querySelectorAll('.q-opt').forEach(function(b){
        b.disabled = true;
        var right = Q.o ? +b.getAttribute('data-k') === Q.a : Q.tf != null ? (b.getAttribute('data-tf') === '1') === Q.tf : false;
        if (right) b.classList.add('correct');
      });
      if (btn && !ok) btn.classList.add('wrong');
      var ans = Q.o ? Q.o[Q.a] : Q.tf != null ? (Q.tf ? 'Đúng' : 'Sai') : LV.fmt(Q.n, 4) + (Q.u ? ' ' + Q.u : '');
      $('qz-fb').innerHTML = '<div class="q-explain ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ <b>Chính xác!</b> ' : '❌ <b>Chưa đúng.</b> Đáp án: <b>' + md(ans).replace(/^<p>|<\/p>$/g, '') + '</b>. ') + (Q.e ? md(Q.e) : '') + '</div>' +
        '<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn btn-primary" id="qz-next">' + (quiz.i + 1 < quiz.qs.length ? 'Câu tiếp →' : 'Xem kết quả') + '</button></div>';
      $('qz-next').onclick = function(){ quiz.i++; quiz.answered = false; renderQuiz(c, l, body); };
      $('qz-next').focus();
    }
    body.querySelectorAll('.q-opt').forEach(function(b){
      b.onclick = function(){
        var ok = Q.o ? +b.getAttribute('data-k') === Q.a : (b.getAttribute('data-tf') === '1') === Q.tf;
        answer(ok, b);
      };
    });
    if ($('qz-ok')) {
      var go = function(){
        var v = num($('qz-num').value);
        if (isNaN(v)) { LV.toast('Hãy nhập một số'); return; }
        var tol = Q.tol != null ? Q.tol : Math.max(1e-9, Math.abs(Q.n) * 0.01);
        $('qz-num').disabled = true; $('qz-ok').disabled = true;
        answer(Math.abs(v - Q.n) <= tol);
      };
      $('qz-ok').onclick = go;
      $('qz-num').addEventListener('keydown', function(e){ if (e.key === 'Enter') go(); });
      $('qz-num').focus();
    }
  }
  function quizEnd(c, l, body){
    var n = quiz.qs.length, pct = n ? Math.round(quiz.ok / n * 100) : 100, pass = pct >= 70;
    var k = key(c, curL), prev = S.done[k];
    var needCode = (l.code || []).length && !codeAllOk(c, l);
    var h = '<div class="quiz-end ' + (pass ? 'ok' : 'bad') + '"><div class="qe-ring" style="--p:' + pct + '"><b>' + pct + '%</b></div><div style="flex:1;min-width:200px">' +
      '<h3>' + (pass ? (pct === 100 ? '🏆 Xuất sắc!' : '🎉 Đạt yêu cầu!') : '💪 Cố thêm chút nữa!') + '</h3><p>Bạn trả lời đúng <b>' + quiz.ok + '/' + n + '</b> câu. ' +
      (pass ? (needCode ? 'Hoàn thành nốt <b>bài code</b> để mở bài tiếp theo.' : (curL + 1 < c.lessons.length ? 'Bài ' + (curL + 2) + ' đã được mở.' : 'Bạn đã hoàn thành cả khóa học!')) : 'Cần ≥ 70% để mở bài tiếp theo. Xem lại lý thuyết rồi làm lại nhé.') + '</p></div></div>';
    if (pass) {
      if (!prev) LV.addXP(20 + (pct === 100 ? 10 : 0), 'Hoàn thành bài học');
      var rec = prev || {}; rec.best = Math.max(rec.best || 0, pct); rec.t = Date.now(); rec.quiz = true;
      if (!needCode) S.done[k] = rec; else S.pend = S.pend || {}, S.pend[k] = rec;
      save();
    } else if (prev) { prev.best = Math.max(prev.best || 0, pct); save(); }
    LV.track('sc_quiz', { c: c.id, l: curL, score: pct });
    h += '<div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap;justify-content:flex-end">' +
      '<button class="btn btn-ghost" id="qe-th">📖 Xem lại lý thuyết</button><button class="btn btn-soft" id="qe-again">↻ Làm lại</button>' +
      (needCode && pass ? '<button class="btn btn-primary" id="qe-code">⌨️ Làm bài code</button>' : '') +
      (lessonDone(c, curL) && curL + 1 < c.lessons.length ? '<button class="btn btn-primary" id="qe-next">Bài tiếp theo →</button>' : '') +
      (lessonDone(c, curL) && curL + 1 >= c.lessons.length ? '<button class="btn btn-primary" id="qe-home">Chọn khóa khác</button>' : '') + '</div>';
    body.innerHTML = h;
    $('qe-th').onclick = function(){ tab = 'th'; quiz = null; renderLesson(); };
    $('qe-again').onclick = function(){ quiz = null; renderQuiz(c, l, body); };
    if ($('qe-code')) $('qe-code').onclick = function(){ tab = 'code'; quiz = null; renderLesson(); };
    if ($('qe-next')) $('qe-next').onclick = function(){ curL++; tab = 'th'; quiz = null; renderLesson(); window.scrollTo(0, 0); };
    if ($('qe-home')) $('qe-home').onclick = function(){ quiz = null; show('home'); };
  }
  // Bài có cả code + kiểm tra: khi code xong mà kiểm tra đã đạt trước đó → hoàn thành
  function checkDone(c, l){
    var k = key(c, curL);
    if (S.done[k] || !codeAllOk(c, l)) return;
    if (!(l.q && l.q.length)) { S.done[k] = { best: 100, t: Date.now() }; save(); LV.toast('🎉 Hoàn thành bài ' + (curL + 1), 'ok'); return; }
    if (S.pend && S.pend[k]) { S.done[k] = S.pend[k]; delete S.pend[k]; save(); LV.addXP(10, 'Hoàn thành bài học'); LV.toast('🎉 Hoàn thành bài ' + (curL + 1) + ' — bài tiếp theo đã mở', 'ok'); }
  }

  /* ---------- Sân chơi Python trong khu Lập trình ---------- */
  function pyPlayground(){
    var host = $('pypg'); if (!host) return;
    var DEF = '# Sân chơi Python — viết code rồi bấm Chạy (Ctrl + Enter)\nten = input()\nprint("Xin chào,", ten)\nfor i in range(1, 6):\n    print(i, "x", i, "=", i * i)\n';
    var src = LV.store.get('pypg_src', null) || DEF;
    host.innerHTML = '<div class="code-wrap"><div class="code-main"><div class="ed-bar"><span>🐍 main.py</span><span class="spacer"></span><select id="pypg-ex"><option value="">Ví dụ…</option><option value="0">Chào hỏi + bình phương</option><option value="1">Giải phương trình bậc 2</option><option value="2">Kiểm tra số nguyên tố</option><option value="3">Dãy Fibonacci</option><option value="4">Đếm từ trong câu</option></select></div>' +
      '<textarea class="code-ed" id="pypg-src" spellcheck="false">' + esc(src) + '</textarea><div class="row" style="gap:8px;margin-top:8px"><button class="btn btn-primary" id="pypg-run">▶ Chạy Python</button><span class="note" id="pypg-st"></span></div></div>' +
      '<div class="code-side"><label class="note"><b>Dữ liệu vào</b></label><textarea class="code-in" id="pypg-in">LearnVerse</textarea><label class="note"><b>Kết quả</b></label><pre class="code-out" id="pypg-out"><span class="muted">Kết quả sẽ hiện ở đây.</span></pre><div id="pypg-hint"></div></div></div>';
    var EX = [
      [DEF, 'LearnVerse'],
      ['import math\na = float(input())\nb = float(input())\nc = float(input())\nd = b * b - 4 * a * c\nif d < 0:\n    print("Vô nghiệm")\nelif d == 0:\n    print("Nghiệm kép x =", -b / (2 * a))\nelse:\n    x1 = (-b + math.sqrt(d)) / (2 * a)\n    x2 = (-b - math.sqrt(d)) / (2 * a)\n    print("x1 =", x1, "; x2 =", x2)\n', '1\n-3\n2'],
      ['n = int(input())\nla_nt = n >= 2\nfor i in range(2, int(n ** 0.5) + 1):\n    if n % i == 0:\n        la_nt = False\n        break\nprint(n, "là số nguyên tố" if la_nt else "không phải số nguyên tố")\n', '97'],
      ['n = int(input())\na, b = 0, 1\nday = []\nfor _ in range(n):\n    day.append(a)\n    a, b = b, a + b\nprint(*day)\n', '10'],
      ['cau = input().lower().split()\ndem = {}\nfor tu in cau:\n    dem[tu] = dem.get(tu, 0) + 1\nfor tu, so in sorted(dem.items(), key=lambda x: -x[1]):\n    print(tu, so)\n', 'học học nữa học mãi']
    ];
    var ta = $('pypg-src');
    var st = $('pypg-st');
    function note(){ var p = pyStatus(); st.textContent = p === 'loading' ? '⏳ Đang tải Python…' : p === 'ready' ? '🐍 Sẵn sàng' : p === 'error' ? '⚠️ ' + R.py.fatal : 'Python sẽ được tải khi bạn bấm Chạy (cần Internet lần đầu).'; }
    note(); document.addEventListener('lvpy', note);
    function run(){
      LV.store.set('pypg_src', ta.value);
      $('pypg-run').disabled = true;
      $('pypg-out').innerHTML = '<span class="muted">⏳ ' + (pyStatus() === 'ready' ? 'Đang chạy…' : 'Đang tải Python…') + '</span>';
      runCode('py', ta.value, $('pypg-in').value, function(r){
        $('pypg-run').disabled = false; note();
        var e = cleanErr('py', r.err), hint = errHint(e);
        $('pypg-out').innerHTML = esc(r.out || '') + (e ? '<span class="err">' + esc(e) + '</span>' : (r.out ? '' : '<span class="muted">(không in gì)</span>'));
        $('pypg-hint').innerHTML = hint ? '<div class="q-explain">💡 ' + esc(hint) + '</div>' : '';
        if (!e) { var d = LV.store.get('pypg_runs', 0) + 1; LV.store.set('pypg_runs', d); if (d === 1 || d % 10 === 0) LV.addXP(5, 'Chạy Python'); }
        LV.track('code_run', { lang: 'py', ok: !e });
      });
    }
    codeEditor(ta, 'py', run);
    $('pypg-run').onclick = run;
    $('pypg-ex').onchange = function(){ var v = this.value; if (v === '') return; ta.value = EX[+v][0]; $('pypg-in').value = EX[+v][1]; this.value = ''; };
  }

  /* ---------- Khởi động ---------- */
  function init(){
    root = $('sc-root'); if (!root) return;
    build();
    renderHome();
    pyPlayground();
    document.addEventListener('modshow', function(e){
      if (e.detail === 'courses') { if (view === 'lesson') renderLesson(); else if (view === 'course') renderCourse(); else renderHome(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.LVCourses = {
    SUBJ: SUBJ,
    list: function(){ build(); return COURSES; },
    state: function(){ return S; },
    progress: courseProg,
    lessonDone: lessonDone,
    open: function(cid, li){ build(); if (!BYID[cid]) return; cur = cid; LV.show('courses'); if (li != null && unlocked(BYID[cid], li)) { curL = li; tab = 'th'; quiz = null; show('lesson'); } else show('course'); },
    home: function(f){ filt = f || 'all'; query = ''; LV.show('courses'); view = 'home'; renderHome(); },
    activate: function(cid, silent){ build(); if (BYID[cid]) activate(BYID[cid], silent); },
    resume: function(){
      build();
      if (S.last && BYID[S.last.c]) { var c = BYID[S.last.c]; return { c: c, l: S.last.l, lesson: c.lessons[S.last.l] }; }
      return null;
    },
    run: runCode
  };
})();
