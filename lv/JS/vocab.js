/* =========================================================
   Khóa học từ vựng (kiểu luyện từ): kích hoạt khóa học miễn phí,
   bài học mở dần theo tiến độ, Từ vựng của tôi, Học từ vựng với
   nhiều dạng bài + ôn tập ngắt quãng (SRS). Không có gói PRO.
   ========================================================= */
(function(){
  if (!window.LV || !window.LV_LANG) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, DAY = 864e5;
  var root = $('mod-language');

  /* ---------- Dữ liệu khóa học ---------- */
  var CATS = [['theme', '⭐ Chủ đề yêu thích', 'AI tạo theo sở thích của bạn'], ['thcs', 'THCS & thi vào 10', 'A2 – B1'], ['thpt', 'THPT & Đại học', 'B1 – B2, đề tốt nghiệp'], ['ielts', 'IELTS & chứng chỉ', 'B2 – C1']];
  var LVMAP = { starters: ['tieuhoc', 1], movers: ['tieuhoc', 1], flyers: ['tieuhoc', 2], ket: ['thcs', 2], pet: ['thcs', 3], thpt10: ['thcs', 3], fce: ['thpt', 4], thptqg: ['thpt', 4], c1: ['ielts', 5] };
  var COURSES = [], BYID = {}, ALL = {};
  function wobj(a, cid){ return { word: a[0], mean: a[1], ipa: a[2] || '', img: a[3] || '📘', ex: a[4] || '', type: a[5] || guessType(a[0], a[1]), lv: cid }; }
  function guessType(w, m){ if (/\s/.test(w)) return 'phr'; if (/^(xin|chào|cảm ơn)/i.test(m)) return 'phr'; return /^(màu|nóng|lạnh|buồn|vui|đói|ngon|có|thuộc|tự|nhân|bền|lỗi|gây|ít|bắt)/i.test(m) ? 'adj' : 'n'; }
  function build(){
    COURSES = []; BYID = {};
    Object.keys(LV_LANG).forEach(function(k){
      var L = LV_LANG[k], m = LVMAP[k] || ['thcs', 3];
      COURSES.push({ id: k, cat: m[0], diff: m[1], name: L.name, desc: L.sub, lessons: Object.keys(L.cats).map(function(c){ return { name: c, words: L.cats[c].map(function(a){ return wobj(a, k); }) }; }) });
    });
    (window.LV_COURSES_EXTRA || []).forEach(function(c){ COURSES.push({ id: c.id, cat: c.cat, diff: c.diff, name: c.name, desc: c.desc, lessons: c.lessons.map(function(l){ return { name: l.name, words: l.words.map(function(a){ return wobj(a, c.id); }) }; }) }); });
    var T = window.LVTheme;
    if (T) {
      var st = T.state(), keys = st.keys.slice();
      Object.keys(T.packs).forEach(function(k){ if (keys.indexOf(k) < 0) keys.push(k); });
      Object.keys(st.custom || {}).forEach(function(k){ if (keys.indexOf(k) < 0) keys.push(k); });
      keys.forEach(function(k){
        var p = T.packs[k] || st.custom[k]; if (!p || !p.vocab || !p.vocab.length) return;
        var ws = p.vocab.map(function(a){ return wobj(a, 'th_' + k); }), half = Math.ceil(ws.length / 2);
        COURSES.push({ id: 'th_' + k, cat: 'theme', diff: 2, name: p.emoji + ' ' + p.name, desc: 'Từ vựng chủ đề ' + p.name, art: p.art, fav: st.keys.indexOf(k) >= 0, lessons: [{ name: p.name + ' (phần 1)', words: ws.slice(0, half) }, { name: p.name + ' (phần 2)', words: ws.slice(half) }] });
      });
    }
    COURSES.forEach(function(c){ BYID[c.id] = c; c.lessons.forEach(function(l){ l.words.forEach(function(w){ if (!ALL[w.word]) ALL[w.word] = w; }); }); });
    Object.keys(my()).forEach(function(k){ var m = my()[k]; ALL[k] = { word: k, mean: m.mean, ipa: m.ipa || '', img: m.img || '📝', ex: m.ex || '', type: m.type || '', lv: 'my' }; });
  }

  /* ---------- Trạng thái ---------- */
  var VC = LV.store.get('vc', null) || { active: {}, unlocked: {}, known: {} };
  VC.active = VC.active || {}; VC.unlocked = VC.unlocked || {}; VC.known = VC.known || {};
  function saveVC(){ LV.store.set('vc', VC); }
  function my(){ return LV.store.get('myvocab', {}); }
  function setMy(m){ LV.store.set('myvocab', m); }
  function wstat(w){ return LV.data().words[w] || null; }
  function isKnown(w){ if (VC.known[w] === true) return true; if (VC.known[w] === false) return false; var s = wstat(w); return !!(s && s.box >= 2); }
  var INT = [0, 1, 2, 4, 7, 15];
  function isDue(w){ var s = wstat(w); if (!s || !(s.c + s.w)) return false; return Date.now() - s.last >= INT[Math.min(5, s.box)] * DAY; }
  function lessonProg(l){ var k = 0; l.words.forEach(function(w){ if (isKnown(w.word)) k++; }); return l.words.length ? k / l.words.length : 0; }
  function courseProg(c){ var t = 0, k = 0; c.lessons.forEach(function(l){ l.words.forEach(function(w){ t++; if (isKnown(w.word)) k++; }); }); return t ? k / t : 0; }
  function unlockedCount(c){
    var n = Math.max(1, VC.unlocked[c.id] || 1);
    for (var i = 1; i < c.lessons.length; i++) if (lessonProg(c.lessons[i - 1]) >= 0.7) n = Math.max(n, i + 1);
    return Math.min(c.lessons.length, n);
  }
  function speak(w){ if (!window.speechSynthesis) return; try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch(e){} }
  function shuffle(a){ var r = a.slice(); for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  function diffBar(d){ var col = ['#22c55e', '#84cc16', '#f5b301', '#f2711c', '#e5484d'][d - 1]; return '<div class="diff"><span>ĐỘ KHÓ</span><b style="color:' + col + '">' + d + '/5</b><div class="tb"><i style="width:' + d * 20 + '%;background:' + col + '"></i></div></div>'; }

  /* ---------- Điều hướng trong khu ---------- */
  var view = 'home', curCourse = null;
  function show(v){
    view = v;
    ['home', 'course', 'my', 'learn', 'run', 'classic'].forEach(function(k){ var el = $('lt-' + k); if (el) el.hidden = k !== v; });
    var tab = v === 'course' ? 'home' : v === 'run' ? null : v;
    root.querySelectorAll('#lang-top .tab').forEach(function(t){ if (tab) t.classList.toggle('active', t.getAttribute('data-lt') === tab); });
    if (v === 'home') renderHome(); else if (v === 'course') renderCourse(); else if (v === 'my') renderMy(); else if (v === 'learn') renderLearn();
    window.scrollTo(0, 0);
  }
  root.querySelectorAll('#lang-top .tab').forEach(function(t){ t.addEventListener('click', function(){ if (runState && view === 'run' && !confirm('Thoát bài đang làm?')) return; runState = null; show(t.getAttribute('data-lt')); }); });

  /* ---------- Trang chủ khóa học ---------- */
  function courseCard(c){
    var act = !!VC.active[c.id], p = courseProg(c), nW = c.lessons.reduce(function(s, l){ return s + l.words.length; }, 0);
    return '<div class="course-card' + (act ? ' act' : '') + '" data-c="' + c.id + '">' +
      (c.art && window.LV_ART ? '<div class="cc-art">' + LV_ART.theme(c.art) + '</div>' : '') +
      '<h4>' + esc(c.name) + '</h4><p class="note">' + esc(c.desc || '') + '</p>' +
      '<div class="row" style="gap:6px;margin:6px 0"><span class="chip-s">📚 ' + c.lessons.length + ' bộ từ</span><span class="chip-s">🔤 ' + nW + ' từ</span></div>' +
      diffBar(c.diff) +
      (act ? '<div class="cprog"><div class="tb"><i style="width:' + Math.round(p * 100) + '%"></i></div><span>' + Math.round(p * 100) + '%</span></div><button class="btn btn-primary small cc-go">▶ Tiếp tục học</button>'
           : '<button class="btn btn-soft small cc-act">⚡ Kích hoạt miễn phí</button>') + '</div>';
  }
  function renderHome(){
    build();
    var box = $('lt-home'), h = '';
    var actives = COURSES.filter(function(c){ return VC.active[c.id]; });
    var due = Object.keys(LV.data().words).filter(isDue).length;
    h += '<div class="srs-band"><div><b>🔁 Ôn tập ngắt quãng (SRS)</b><p>Hệ thống nhắc lại từ bạn sắp quên. ' + (due ? 'Hôm nay có <b>' + due + ' từ</b> cần ôn.' : 'Chưa có từ đến hạn ôn — hãy học thêm!') + '</p></div><button class="btn" id="srs-go"' + (due ? '' : ' disabled') + '>▶ Bắt đầu ôn tập</button></div>';
    if (actives.length) h += '<div class="cat-head"><h3>📌 Khóa học của tôi</h3><span class="chip-s">' + actives.length + ' khóa</span></div><div class="course-row">' + actives.map(courseCard).join('') + '</div>';
    CATS.forEach(function(cat){
      var list = COURSES.filter(function(c){ return c.cat === cat[0]; });
      if (cat[0] === 'theme') list.sort(function(a, b){ return (b.fav ? 1 : 0) - (a.fav ? 1 : 0); });
      if (!list.length) return;
      h += '<div class="cat-head"><h3>' + esc(cat[1]) + '</h3><span class="chip-s">' + list.length + ' lộ trình</span><span class="spacer"></span><span class="note">' + esc(cat[2]) + '</span></div><div class="course-row">' + list.map(courseCard).join('') + '</div>';
    });
    box.innerHTML = h;
    box.querySelectorAll('.course-card').forEach(function(card){
      var id = card.getAttribute('data-c');
      var go = function(){ curCourse = id; show('course'); };
      var a = card.querySelector('.cc-act');
      if (a) a.onclick = function(e){ e.stopPropagation(); VC.active[id] = Date.now(); saveVC(); LV.toast('⚡ Đã kích hoạt: ' + BYID[id].name, 'ok'); LV.track('course_activate', { c: id }); go(); };
      var g = card.querySelector('.cc-go'); if (g) g.onclick = function(e){ e.stopPropagation(); go(); };
      card.addEventListener('click', go);
    });
    if ($('srs-go')) $('srs-go').onclick = function(){ startRun(Object.keys(LV.data().words).filter(isDue).map(function(w){ return ALL[w]; }).filter(Boolean).slice(0, 20), 'special', 'Ôn tập ngắt quãng'); };
  }

  /* ---------- Trang khóa học ---------- */
  function renderCourse(){
    build();
    var c = BYID[curCourse]; if (!c) { show('home'); return; }
    var act = !!VC.active[c.id], un = unlockedCount(c), p = courseProg(c);
    var h = '<div class="course-top"><button class="btn btn-ghost small" id="cc-back">← Khóa học</button><div style="flex:1;min-width:200px"><h3>' + esc(c.name) + '</h3><p class="note">' + esc(c.desc || '') + ' · ' + c.lessons.length + ' bộ từ</p></div>' +
      (act ? '<div class="cprog" style="width:200px"><div class="tb"><i style="width:' + Math.round(p * 100) + '%"></i></div><span>' + Math.round(p * 100) + '%</span></div>' : '<button class="btn btn-primary" id="cc-activate">⚡ Kích hoạt khóa học (miễn phí)</button>') + '</div>';
    if (!act) h += '<div class="q-explain" style="margin-bottom:14px">Khóa học cần được <b>kích hoạt</b> trước khi học. Kích hoạt hoàn toàn miễn phí — các bộ từ sẽ mở dần khi bạn thuộc ≥ 70% bộ trước, hoặc vượt bài kiểm tra nhanh.</div>';
    h += '<div class="lesson-grid">' + c.lessons.map(function(l, i){
      var open = act && i < un, lp = lessonProg(l);
      return '<div class="lesson' + (open ? '' : ' locked') + '" data-i="' + i + '">' +
        '<div class="ls-num">' + (open ? (lp >= 1 ? '✓' : '📂') : '🔒') + '<small>#' + (i + 1) + '</small></div>' +
        '<div class="ls-body"><b>' + esc(l.name) + '</b><span class="note">' + (open ? Math.round(lp * l.words.length) + ' / ' : '') + l.words.length + ' từ' + (open ? '' : act ? ' · mở khi thuộc 70% bộ trước' : ' · cần kích hoạt') + '</span>' +
        (open ? '<div class="cprog"><div class="tb"><i style="width:' + Math.round(lp * 100) + '%"></i></div><span>' + Math.round(lp * 100) + '%</span></div>' : '') + '</div>' +
        (open ? '<button class="ls-play" title="Học bộ này">▶</button>' : '') + '</div>';
    }).join('') + '</div><div id="lesson-panel"></div>';
    $('lt-course').innerHTML = h;
    $('cc-back').onclick = function(){ show('home'); };
    if ($('cc-activate')) $('cc-activate').onclick = function(){ VC.active[c.id] = Date.now(); saveVC(); LV.toast('⚡ Đã kích hoạt khóa học', 'ok'); renderCourse(); };
    $('lt-course').querySelectorAll('.lesson').forEach(function(el){
      el.addEventListener('click', function(){
        var i = +el.getAttribute('data-i');
        if (!act) { LV.toast('Hãy kích hoạt khóa học trước nhé'); return; }
        if (el.classList.contains('locked')) { offerSkip(c, i); return; }
        openLesson(c, i);
      });
    });
    var firstOpen = c.lessons.findIndex(function(l, i){ return act && i < un && lessonProg(l) < 1; });
    if (act) openLesson(c, firstOpen >= 0 ? firstOpen : 0, true);
  }
  function offerSkip(c, i){
    var prev = c.lessons[i - 1];
    if (!confirm('Bộ “' + c.lessons[i].name + '” sẽ mở khi bạn thuộc ≥ 70% bộ “' + prev.name + '” (hiện ' + Math.round(lessonProg(prev) * 100) + '%).\n\nLàm bài kiểm tra nhanh 5 câu của bộ trước để mở ngay? (cần đúng 4/5)')) return;
    startRun(shuffle(prev.words).slice(0, 5), 'quiz', 'Kiểm tra mở khóa', function(score, n){
      if (score >= 4) { VC.unlocked[c.id] = Math.max(VC.unlocked[c.id] || 1, i + 1); saveVC(); LV.toast('🔓 Đã mở khóa bộ ' + (i + 1), 'ok'); }
      else LV.toast('Cần đúng 4/5 — ôn thêm rồi thử lại nhé');
    }, function(){ curCourse = c.id; show('course'); });
  }
  function openLesson(c, i, quiet){
    var l = c.lessons[i], box = $('lesson-panel');
    $('lt-course').querySelectorAll('.lesson').forEach(function(e){ e.classList.toggle('cur', +e.getAttribute('data-i') === i); });
    box.innerHTML = '<div class="panel" style="margin-top:16px"><div class="panel-title">📂 Bộ ' + (i + 1) + ': ' + esc(l.name) + ' <small>' + l.words.length + ' từ · chọn dạng bài để học</small></div>' +
      '<div class="ex-grid small">' + TYPES.map(function(t){ return '<button class="ex-card" data-t="' + t.id + '" style="--g1:' + t.c1 + ';--g2:' + t.c2 + '">' + (t.hot ? '<em>HOT</em>' : '') + '<i>' + t.icon + '</i><b>' + t.name + '</b><span>+' + t.xp + ' XP</span></button>'; }).join('') + '</div>' +
      '<div class="word-list">' + l.words.map(function(w){ var k = isKnown(w.word); return '<div class="wl-item' + (k ? ' known' : '') + '"><span class="wl-img">' + w.img + '</span><div><b>' + esc(w.word) + '</b> <span class="muted">' + esc(w.ipa) + '</span><br><span>' + esc(w.mean) + '</span></div><button class="icon-btn" data-sp="' + esc(w.word) + '">🔊</button>' + (k ? '<span class="chip-s ok">Đã thuộc</span>' : '') + '</div>'; }).join('') + '</div></div>';
    box.querySelectorAll('[data-sp]').forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); speak(b.getAttribute('data-sp')); }; });
    box.querySelectorAll('.ex-card').forEach(function(b){ b.onclick = function(){ startRun(shuffle(l.words), b.getAttribute('data-t'), c.name + ' · ' + l.name, null, function(){ curCourse = c.id; show('course'); }); }; });
    if (!quiet) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Từ vựng của tôi ---------- */
  var myFilter = 'all', mySearch = '';
  function myRows(){
    build();
    var map = {}, m = my();
    Object.keys(m).forEach(function(k){ map[k] = ALL[k]; });
    Object.keys(LV.data().words).forEach(function(k){ if (ALL[k]) map[k] = ALL[k]; });
    return Object.keys(map).map(function(k){ return map[k]; }).filter(Boolean);
  }
  function renderMy(){
    var rows = myRows(), known = rows.filter(function(w){ return isKnown(w.word); }).length, m = my();
    var q = mySearch.toLowerCase();
    var list = rows.filter(function(w){
      if (q && w.word.toLowerCase().indexOf(q) < 0 && w.mean.toLowerCase().indexOf(q) < 0) return false;
      if (myFilter === 'known') return isKnown(w.word);
      if (myFilter === 'unknown') return !isKnown(w.word);
      if (myFilter === 'due') return isDue(w.word);
      if (myFilter === 'mine') return !!m[w.word];
      return true;
    });
    var h = '<div class="stat-row"><div class="stat st-blue"><span>📘 TỔNG</span><b>' + rows.length + '</b></div><div class="stat st-green"><span>✅ THUỘC</span><b>' + known + '</b></div><div class="stat st-orange"><span>⏳ CHƯA</span><b>' + (rows.length - known) + '</b></div><div class="stat st-purple"><span>% THUỘC</span><b>' + (rows.length ? Math.round(known / rows.length * 100) : 0) + '%</b></div></div>' +
      '<div class="panel my-bar"><input id="my-q" placeholder="🔍 Tìm từ hoặc nghĩa…" value="' + esc(mySearch) + '"><select id="my-f">' + [['all', 'Tất cả'], ['unknown', 'Chưa thuộc'], ['known', 'Đã thuộc'], ['due', 'Cần ôn hôm nay'], ['mine', 'Từ tôi tự thêm']].map(function(o){ return '<option value="' + o[0] + '"' + (o[0] === myFilter ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select><span class="spacer"></span><button class="btn btn-primary small" id="my-ai">⚡ Thêm từ với AI</button><button class="btn btn-soft small" id="my-bulk">≡ Thêm nhiều từ</button><button class="btn btn-ghost small" id="my-learn">▶ Học các từ này</button></div>';
    h += '<div class="panel" style="padding:0;overflow:auto"><table class="vtable"><tr><th>Từ vựng</th><th>Nghĩa</th><th>Loại từ</th><th>Ví dụ</th><th>Thuộc</th><th></th></tr>' +
      (list.length ? list.map(function(w){ return '<tr><td><span class="wl-img">' + w.img + '</span> <b>' + esc(w.word) + '</b> <button class="icon-btn" data-sp="' + esc(w.word) + '">🔊</button><br><small class="muted">' + esc(w.ipa) + '</small></td><td>' + esc(w.mean) + '</td><td><span class="chip-s">' + esc(w.type || '—') + '</span></td><td class="ex-cell">' + esc(w.ex) + '</td><td><label class="switch"><input type="checkbox" data-k="' + esc(w.word) + '"' + (isKnown(w.word) ? ' checked' : '') + '><i></i></label></td><td>' + (m[w.word] ? '<button class="icon-btn" data-del="' + esc(w.word) + '" title="Xóa">🗑</button>' : '') + '</td></tr>'; }).join('')
        : '<tr><td colspan="6"><div class="empty" style="padding:30px">📖 Không có từ vựng nào.<br>Học một bộ từ trong Khóa học, hoặc bấm “Thêm từ với AI”.</div></td></tr>') + '</table></div>';
    $('lt-my').innerHTML = h;
    $('my-q').oninput = function(){ mySearch = this.value; var pos = this.selectionStart; renderMy(); var i = $('my-q'); i.focus(); i.setSelectionRange(pos, pos); };
    $('my-f').onchange = function(){ myFilter = this.value; renderMy(); };
    $('lt-my').querySelectorAll('[data-sp]').forEach(function(b){ b.onclick = function(){ speak(b.getAttribute('data-sp')); }; });
    $('lt-my').querySelectorAll('input[data-k]').forEach(function(c){ c.onchange = function(){ VC.known[c.getAttribute('data-k')] = c.checked; saveVC(); renderMy(); }; });
    $('lt-my').querySelectorAll('[data-del]').forEach(function(b){ b.onclick = function(){ var mm = my(); delete mm[b.getAttribute('data-del')]; setMy(mm); renderMy(); }; });
    $('my-ai').onclick = addWithAI;
    $('my-bulk').onclick = addBulk;
    $('my-learn').onclick = function(){ if (!list.length) return; startRun(shuffle(list).slice(0, 20), 'special', 'Từ vựng của tôi', null, function(){ show('my'); }); };
  }
  function aiCfg(){ try { return JSON.parse(localStorage.getItem('lv_ai_cfg') || '{}'); } catch(e){ return {}; } }
  function askClaude(prompt, maxTok){
    var c = aiCfg();
    return fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': c.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: c.model || 'claude-haiku-5-5', max_tokens: maxTok || 800, messages: [{ role: 'user', content: prompt }] }) })
      .then(function(r){ return r.json(); }).then(function(j){ if (j.error) throw new Error(j.error.message); return (j.content || []).map(function(x){ return x.text || ''; }).join(''); });
  }
  function addWords(entries){
    var m = my(), n = 0;
    entries.forEach(function(e){ if (!e.word) return; m[e.word] = { mean: e.mean || '', ipa: e.ipa || '', img: e.img || '📝', ex: e.ex || '', type: e.type || '', added: Date.now() }; n++; });
    setMy(m); build(); return n;
  }
  function modal(html){ var bg = document.createElement('div'); bg.className = 'modal-bg'; bg.innerHTML = '<div class="modal">' + html + '</div>'; LV_HOST().appendChild(bg); bg.addEventListener('click', function(e){ if (e.target === bg) bg.remove(); }); return bg; }
  function addWithAI(){
    var hasKey = !!aiCfg().key;
    var bg = modal('<h3>⚡ Thêm từ với AI</h3><p class="note">Gõ một hoặc nhiều từ tiếng Anh (cách nhau dấu phẩy). AI tự điền nghĩa, phiên âm, loại từ, ví dụ.' + (hasKey ? '' : ' <b>Chế độ ngoại tuyến:</b> tra trong kho ' + Object.keys(ALL).length + ' từ có sẵn; từ không có sẵn bạn tự nhập nghĩa (hoặc kết nối Claude trong ⚙️ Cài đặt AI).') + '</p>' +
      '<div class="field"><input id="vai-words" placeholder="ví dụ: resilient, curiosity, tank"></div><div id="vai-res"></div><div class="row"><span class="spacer"></span><button class="btn btn-ghost" id="vai-close">Đóng</button><button class="btn btn-primary" id="vai-go">Tra & thêm</button></div>');
    bg.querySelector('#vai-close').onclick = function(){ bg.remove(); };
    var input = bg.querySelector('#vai-words'); input.focus();
    bg.querySelector('#vai-go').onclick = function(){
      var ws = input.value.split(/[,;\n]/).map(function(s){ return s.trim().toLowerCase(); }).filter(Boolean);
      if (!ws.length) return;
      var found = [], missing = [];
      ws.forEach(function(w){ var f = ALL[w] || ALL[Object.keys(ALL).filter(function(k){ return k.toLowerCase() === w; })[0]]; if (f) found.push(f); else missing.push(w); });
      var res = bg.querySelector('#vai-res');
      function finish(extra){
        var n = addWords(found.concat(extra || []));
        res.innerHTML = '<div class="q-explain">✅ Đã thêm ' + n + ' từ vào “Từ vựng của tôi”.</div>';
        renderMy();
      }
      if (!missing.length) { finish(); return; }
      if (hasKey) {
        res.innerHTML = '<p class="note">⏳ Claude đang tra ' + missing.length + ' từ…</p>';
        askClaude('Với mỗi từ tiếng Anh sau: ' + missing.join(', ') + '. Trả về DUY NHẤT một mảng JSON, mỗi phần tử: {"word":"","mean":"nghĩa tiếng Việt ngắn","ipa":"/IPA/","type":"n|v|adj|adv|phr","img":"1 emoji minh họa","ex":"một câu ví dụ tiếng Anh ngắn có chứa đúng từ đó"}', 1200)
          .then(function(t){ var m = /\[[\s\S]*\]/.exec(t); if (!m) throw new Error('AI không trả về JSON'); finish(JSON.parse(m[0])); })
          .catch(function(e){ res.innerHTML = '<div class="q-explain bad">⚠️ ' + esc(e.message) + '</div>'; finish(); });
        return;
      }
      res.innerHTML = '<p class="note">Không có sẵn trong kho — hãy nhập nghĩa:</p>' + missing.map(function(w, i){ return '<div class="row" style="margin-bottom:6px"><b style="min-width:110px">' + esc(w) + '</b><input data-mi="' + i + '" placeholder="nghĩa tiếng Việt" style="flex:1"></div>'; }).join('') + '<button class="btn btn-soft small" id="vai-manual">Lưu</button>';
      res.querySelector('#vai-manual').onclick = function(){ finish(missing.map(function(w, i){ return { word: w, mean: res.querySelector('[data-mi="' + i + '"]').value.trim() || '(chưa có nghĩa)', ex: '' }; })); };
    };
  }
  function addBulk(){
    var bg = modal('<h3>≡ Thêm nhiều từ</h3><p class="note">Mỗi dòng một từ, dạng <code>từ - nghĩa</code> hoặc <code>từ: nghĩa</code>. Bỏ trống nghĩa nếu từ đã có trong kho.</p><textarea id="bulk-t" style="width:100%;min-height:160px" placeholder="resilient - kiên cường\ncuriosity: sự tò mò\ntank"></textarea><div class="row" style="margin-top:10px"><span class="spacer"></span><button class="btn btn-ghost" id="bk-close">Đóng</button><button class="btn btn-primary" id="bk-go">Thêm</button></div>');
    bg.querySelector('#bk-close').onclick = function(){ bg.remove(); };
    bg.querySelector('#bk-go').onclick = function(){
      var ents = bg.querySelector('#bulk-t').value.split('\n').map(function(line){
        var p = line.split(/\s+-\s+|:|\t/); var w = (p[0] || '').trim(); if (!w) return null;
        var base = ALL[w.toLowerCase()] || ALL[w];
        return { word: w, mean: (p[1] || '').trim() || (base ? base.mean : '(chưa có nghĩa)'), ipa: base ? base.ipa : '', img: base ? base.img : '📝', ex: base ? base.ex : '', type: base ? base.type : '' };
      }).filter(Boolean);
      var n = addWords(ents); bg.remove(); LV.toast('Đã thêm ' + n + ' từ', 'ok'); renderMy();
    };
  }

  /* ---------- Học từ vựng ---------- */
  var TYPES = [
    { id: 'flash', name: 'Flashcard', icon: '🃏', xp: 5, c1: '#6a7bff', c2: '#7b5cf0' },
    { id: 'quiz', name: 'Trắc nghiệm', icon: '☑️', xp: 10, c1: '#ff9a3c', c2: '#ff6a2b' },
    { id: 'pic', name: 'Nhìn hình đoán từ', icon: '🖼️', xp: 10, c1: '#22b8cf', c2: '#1c7ed6' },
    { id: 'match', name: 'Nối từ với nghĩa', icon: '🔗', xp: 10, c1: '#20c997', c2: '#0ca678' },
    { id: 'type', name: 'Gõ từ vựng', icon: '⌨️', xp: 10, c1: '#40c057', c2: '#2b8a3e' },
    { id: 'dict', name: 'Nghe viết', icon: '🎧', xp: 15, c1: '#15aabf', c2: '#0b7285' },
    { id: 'fill', name: 'Ghép từ vào chỗ trống', icon: '🧩', xp: 15, c1: '#f59f00', c2: '#e67700' },
    { id: 'write', name: 'Viết câu', icon: '✍️', xp: 20, c1: '#e64980', c2: '#a61e4d' },
    { id: 'special', name: 'Đặc biệt', icon: '🔀', xp: 20, c1: '#f783ac', c2: '#cc5de8', hot: true }
  ];
  var LS = LV.store.get('vc_learn', { deck: 'all', filter: 'unknown', order: 'random', count: 20 });
  function deckWords(){
    build();
    var ws = [];
    if (LS.deck === 'all') COURSES.forEach(function(c){ if (!VC.active[c.id]) return; var un = unlockedCount(c); c.lessons.slice(0, un).forEach(function(l){ ws = ws.concat(l.words); }); });
    else if (LS.deck === 'my') ws = Object.keys(my()).map(function(k){ return ALL[k]; });
    else if (BYID[LS.deck]) { var c = BYID[LS.deck], un = unlockedCount(c); c.lessons.slice(0, VC.active[c.id] ? un : 1).forEach(function(l){ ws = ws.concat(l.words); }); }
    var seen = {}; ws = ws.filter(function(w){ if (!w || seen[w.word]) return false; seen[w.word] = 1; return true; });
    if (LS.filter === 'unknown') ws = ws.filter(function(w){ return !isKnown(w.word); });
    else if (LS.filter === 'known') ws = ws.filter(function(w){ return isKnown(w.word); });
    else if (LS.filter === 'due') ws = ws.filter(function(w){ return isDue(w.word); });
    if (LS.order === 'random') ws = shuffle(ws);
    return ws.slice(0, LS.count);
  }
  function renderLearn(){
    build();
    var actives = COURSES.filter(function(c){ return VC.active[c.id]; });
    var opts = '<option value="all">Tất cả bộ đã kích hoạt</option><option value="my">Từ vựng của tôi</option>' + actives.map(function(c){ return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('');
    var ws = deckWords();
    var due = Object.keys(LV.data().words).filter(isDue).length;
    var h = '<div class="learn-sel">' +
      '<label>Bộ từ vựng<select id="ls-deck">' + opts + '</select></label>' +
      '<label>Bộ lọc<select id="ls-filter"><option value="unknown">Chưa thuộc</option><option value="all">Tất cả</option><option value="known">Đã thuộc</option><option value="due">Cần ôn hôm nay</option></select></label>' +
      '<label>Thứ tự<select id="ls-order"><option value="random">Ngẫu nhiên</option><option value="seq">Theo thứ tự</option></select></label>' +
      '<label>Số lượng<select id="ls-count"><option>10</option><option>20</option><option>30</option><option>50</option></select></label></div>' +
      '<div class="row" style="margin:6px 0 12px"><b>Chọn dạng bài:</b><span class="spacer"></span><span class="chip-s ' + (ws.length ? 'ok' : 'bad') + '">' + ws.length + ' TỪ SẴN SÀNG</span></div>' +
      (!actives.length ? '<div class="q-explain" style="margin-bottom:12px">Bạn chưa kích hoạt khóa học nào. <button class="btn btn-soft small" id="ls-gohome">Chọn khóa học</button></div>' : '') +
      '<div class="ex-grid">' + TYPES.map(function(t){ return '<button class="ex-card" data-t="' + t.id + '" style="--g1:' + t.c1 + ';--g2:' + t.c2 + '"' + (ws.length ? '' : ' disabled') + '>' + (t.hot ? '<em>HOT 🔥</em>' : '') + '<i>' + t.icon + '</i><b>' + t.name + '</b><span>+' + t.xp + ' XP</span></button>'; }).join('') + '</div>' +
      '<div class="srs-band" style="margin-top:18px"><div><b>🔁 Ôn tập ngắt quãng (SRS)</b><p>Tự động nhắc lại từ bạn sắp quên. Học ít, nhớ lâu! ' + (due ? '<b>' + due + ' từ</b> đến hạn.' : '') + '</p></div><button class="btn" id="ls-srs"' + (due ? '' : ' disabled') + '>▶ Bắt đầu ôn tập</button></div>';
    $('lt-learn').innerHTML = h;
    $('ls-deck').value = BYID[LS.deck] || LS.deck === 'my' ? LS.deck : 'all';
    $('ls-filter').value = LS.filter; $('ls-order').value = LS.order; $('ls-count').value = String(LS.count);
    [['ls-deck', 'deck'], ['ls-filter', 'filter'], ['ls-order', 'order'], ['ls-count', 'count']].forEach(function(p){ $(p[0]).onchange = function(){ LS[p[1]] = p[1] === 'count' ? +this.value : this.value; LV.store.set('vc_learn', LS); renderLearn(); }; });
    if ($('ls-gohome')) $('ls-gohome').onclick = function(){ show('home'); };
    $('lt-learn').querySelectorAll('.ex-card').forEach(function(b){ b.onclick = function(){ startRun(deckWords(), b.getAttribute('data-t'), 'Học từ vựng', null, function(){ show('learn'); }); }; });
    $('ls-srs').onclick = function(){ startRun(Object.keys(LV.data().words).filter(isDue).map(function(w){ return ALL[w]; }).filter(Boolean).slice(0, 20), 'special', 'Ôn tập ngắt quãng', null, function(){ show('learn'); }); };
  }

  /* ---------- Bộ chạy bài tập ---------- */
  var runState = null;
  function pool(){ return Object.keys(ALL).map(function(k){ return ALL[k]; }); }
  function distract(w, n, key){
    var all = pool().filter(function(x){ return x.word !== w.word && x[key] !== w[key] && (key !== 'img' || x.img !== w.img); });
    var p = shuffle(all.filter(function(x){ return x.lv === w.lv; })).concat(shuffle(all.filter(function(x){ return x.lv !== w.lv; })));
    var out = [], seen = {}; seen[w[key]] = 1;
    for (var i = 0; i < p.length && out.length < n; i++) if (!seen[p[i][key]]) { seen[p[i][key]] = 1; out.push(p[i]); }
    return out;
  }
  function normEn(s){ return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ').trim(); }

  function startRun(words, type, title, onDone, onBack){
    words = (words || []).filter(Boolean);
    if (!words.length) { LV.toast('Không có từ nào phù hợp — đổi bộ lọc nhé'); return; }
    var T = TYPES.filter(function(t){ return t.id === type; })[0] || TYPES[1];
    var steps = [];
    if (type === 'match') for (var i = 0; i < words.length; i += 5) steps.push({ t: 'match', ws: words.slice(i, i + 5) });
    else if (type === 'fill') {
      var withEx = words.filter(function(w){ return w.ex && normEn(w.ex).indexOf(normEn(w.word)) >= 0; });
      if (withEx.length < 2) { LV.toast('Bộ này chưa đủ câu ví dụ cho dạng ghép từ'); return; }
      for (var j = 0; j < withEx.length; j += 4) steps.push({ t: 'fill', ws: withEx.slice(j, j + 4) });
    } else if (type === 'special') {
      var kinds = ['quiz', 'pic', 'type', 'dict', 'order', 'quiz2'];
      words.forEach(function(w, k){ var kk = kinds[k % kinds.length]; if (kk === 'order' && !(w.ex && w.ex.split(' ').length >= 4)) kk = 'type'; steps.push({ t: kk, w: w }); });
      steps = shuffle(steps);
      if (words.length >= 5) steps.splice(Math.floor(steps.length / 2), 0, { t: 'match', ws: shuffle(words).slice(0, 5) });
    } else words.forEach(function(w, k){ steps.push({ t: type === 'quiz' ? (k % 2 ? 'quiz2' : 'quiz') : type, w: w }); });
    runState = { title: title, T: T, steps: steps, i: 0, ok: 0, n: 0, onDone: onDone, onBack: onBack, words: words };
    show('run'); renderStep();
  }
  function header(){
    var s = runState, p = s.i / s.steps.length;
    return '<div class="exam-top"><button class="btn btn-ghost small" id="run-x">✕</button><b>' + s.T.icon + ' ' + esc(s.T.name) + '</b><span class="note">' + esc(s.title) + '</span><div class="exam-prog"><i style="width:' + Math.round(p * 100) + '%;background:var(--c-lang)"></i></div><span class="note">' + Math.min(s.i + 1, s.steps.length) + '/' + s.steps.length + ' · ✓ ' + s.ok + '</span></div>';
  }
  function answer(w, ok){ runState.n++; if (ok) runState.ok++; if (w) LV.recordWord(w.word, w.mean, ok, w.lv); }
  function nextBtn(label){ return '<div class="fc-btns"><button class="btn btn-primary" id="run-next">' + (label || 'Tiếp tục →') + '</button></div>'; }
  function next(){ runState.i++; renderStep(); }
  function renderStep(){
    var s = runState, box = $('lt-run');
    if (s.i >= s.steps.length) return finish();
    var st = s.steps[s.i], w = st.w, h = header() + '<div class="panel run-card">';
    if (st.t === 'flash') {
      h += '<div class="flip-card big" id="rf"><div class="flip-inner"><div class="flip-front"><div class="pic-xl">' + w.img + '</div><span class="w">' + esc(w.word) + '</span><small>' + esc(w.ipa) + '</small><small style="opacity:.7">Nhấn để lật</small></div><div class="flip-back"><span class="m">' + esc(w.mean) + '</span><span class="ex">' + esc(w.ex) + '</span></div></div></div>' +
        '<div class="fc-btns"><button class="btn btn-ghost" id="r-sp">🔊</button><button class="btn btn-danger" id="r-no">Chưa nhớ</button><button class="btn btn-primary" id="r-yes">Đã nhớ ✓</button></div>';
      box.innerHTML = h + '</div>';
      $('rf').onclick = function(){ this.classList.toggle('flipped'); };
      $('r-sp').onclick = function(){ speak(w.word); }; speak(w.word);
      $('r-no').onclick = function(){ answer(w, false); next(); }; $('r-yes').onclick = function(){ answer(w, true); next(); };
    } else if (st.t === 'quiz' || st.t === 'quiz2' || st.t === 'pic') {
      var en = st.t === 'quiz', pic = st.t === 'pic';
      var key = en ? 'mean' : 'word', ds = distract(w, 3, pic ? 'img' : key), opts = shuffle([w].concat(ds));
      h += (pic ? '<div class="pic-xl huge">' + w.img + '</div><div class="quiz-q">Hình này là từ nào?</div>' : '<div class="quiz-q">' + (en ? w.img + ' “' + esc(w.word) + '” nghĩa là gì?' : 'Từ tiếng Anh của “' + esc(w.mean) + '” là gì?') + '</div>') +
        '<div class="quiz-opts">' + opts.map(function(o, k){ return '<button class="quiz-opt" data-k="' + k + '">' + esc(en ? o.mean : o.word) + '</button>'; }).join('') + '</div><div id="r-after"></div>';
      box.innerHTML = h + '</div>';
      box.querySelectorAll('.quiz-opt').forEach(function(b){ b.onclick = function(){
        var o = opts[+b.getAttribute('data-k')], ok = o === w;
        box.querySelectorAll('.quiz-opt').forEach(function(x){ x.disabled = true; if (opts[+x.getAttribute('data-k')] === w) x.classList.add('correct'); });
        if (!ok) b.classList.add('wrong');
        answer(w, ok); speak(w.word);
        $('r-after').innerHTML = '<p class="note" style="text-align:center;margin-top:10px">' + w.img + ' <b>' + esc(w.word) + '</b> ' + esc(w.ipa) + ' — ' + esc(w.mean) + '</p>' + nextBtn();
        $('run-next').onclick = next;
        if (ok) setTimeout(function(){ if (runState && runState.steps[runState.i] === st) next(); }, 900);
      }; });
    } else if (st.t === 'type' || st.t === 'dict') {
      var dict = st.t === 'dict';
      h += (dict ? '<div class="pic-xl">🎧</div><div class="quiz-q">Nghe và viết lại từ</div><div class="fc-btns" style="margin:0 0 10px"><button class="btn btn-primary" id="r-play">🔊 Nghe</button><button class="btn btn-ghost" id="r-slow">🐢 Chậm</button></div>'
                 : '<div class="pic-xl">' + w.img + '</div><div class="quiz-q">' + esc(w.mean) + '</div><p class="note" style="text-align:center">' + esc(w.ipa) + ' · ' + w.word.length + ' ký tự</p>') +
        '<div class="spell-wrap" style="padding:0"><input id="r-in" class="big-in" autocomplete="off" spellcheck="false" placeholder="Gõ từ tiếng Anh"><div class="fc-btns"><button class="btn btn-ghost" id="r-hint">💡 Gợi ý</button><button class="btn btn-primary" id="r-chk">Kiểm tra</button></div><p class="note" id="r-msg"></p></div>';
      box.innerHTML = h + '</div>';
      var hints = 0, done = false, inp = $('r-in'); inp.focus();
      if (dict) { setTimeout(function(){ speak(w.word); }, 200); $('r-play').onclick = function(){ speak(w.word); }; $('r-slow').onclick = function(){ try { var u = new SpeechSynthesisUtterance(w.word); u.lang = 'en-US'; u.rate = 0.55; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch(e){} }; }
      $('r-hint').onclick = function(){ hints++; $('r-msg').textContent = 'Gợi ý: ' + w.word.slice(0, hints) + w.word.slice(hints).replace(/[A-Za-z]/g, '_'); };
      var chk = function(){
        if (done) { next(); return; }
        var ok = normEn(inp.value) === normEn(w.word); done = true;
        answer(w, ok && hints < 2);
        $('r-msg').innerHTML = (ok ? '<span class="msg-ok">✓ Chính xác!</span>' : '<span class="msg-bad">✗ Đáp án: ' + esc(w.word) + '</span>') + ' ' + w.img + ' ' + esc(w.mean);
        $('r-chk').textContent = 'Tiếp tục →'; speak(w.word);
      };
      $('r-chk').onclick = chk; inp.onkeydown = function(e){ if (e.key === 'Enter') chk(); };
    } else if (st.t === 'order') {
      var toks = w.ex.replace(/([.,!?])$/, ' $1').split(/\s+/), built = [], locked = false;
      h += '<div class="pic-xl">' + w.img + '</div><div class="quiz-q" style="font-size:16px">Sắp xếp thành câu đúng có chứa từ <b>' + esc(w.word) + '</b> (' + esc(w.mean) + ')</div><div class="order-built" id="ob"></div><div class="order-chips" id="oc">' +
        shuffle(toks.map(function(t, k){ return { t: t, k: k }; })).map(function(c){ return '<button class="chip" data-k="' + c.k + '">' + esc(c.t) + '</button>'; }).join('') + '</div><div class="fc-btns"><button class="btn btn-ghost" id="o-undo">↶</button><button class="btn btn-primary" id="o-chk">Kiểm tra</button></div><p class="note" id="r-msg" style="text-align:center"></p>';
      box.innerHTML = h + '</div>';
      var draw = function(){ $('ob').innerHTML = built.map(function(k){ return '<span class="chip on">' + esc(toks[k]) + '</span>'; }).join('') || '<span class="note">Bấm các từ theo thứ tự…</span>'; box.querySelectorAll('#oc .chip').forEach(function(c){ c.disabled = built.indexOf(+c.getAttribute('data-k')) >= 0; }); };
      draw();
      box.querySelectorAll('#oc .chip').forEach(function(c){ c.onclick = function(){ if (!locked) { built.push(+c.getAttribute('data-k')); draw(); } }; });
      $('o-undo').onclick = function(){ if (!locked) { built.pop(); draw(); } };
      $('o-chk').onclick = function(){
        if (locked) { next(); return; }
        if (built.length < toks.length) { $('r-msg').textContent = 'Hãy dùng hết các từ.'; return; }
        locked = true;
        var ok = built.map(function(k){ return toks[k]; }).join(' ') === toks.join(' ');
        answer(w, ok);
        $('r-msg').innerHTML = (ok ? '<span class="msg-ok">✓ Chính xác!</span> ' : '<span class="msg-bad">✗ Câu đúng:</span> ') + esc(w.ex);
        $('o-chk').textContent = 'Tiếp tục →';
      };
    } else if (st.t === 'match') {
      var ws = st.ws, left = shuffle(ws), right = shuffle(ws), selL = null, done = {}, wrong = {};
      h += '<div class="quiz-q">🔗 Nối từ với nghĩa đúng</div><div class="match-grid"><div>' + left.map(function(x, k){ return '<button class="m-item" data-l="' + k + '"><span>' + x.img + '</span> ' + esc(x.word) + '</button>'; }).join('') + '</div><div>' +
        right.map(function(x, k){ return '<button class="m-item" data-r="' + k + '">' + esc(x.mean) + '</button>'; }).join('') + '</div></div><div id="r-after"></div>';
      box.innerHTML = h + '</div>';
      box.querySelectorAll('[data-l]').forEach(function(b){ b.onclick = function(){ box.querySelectorAll('[data-l]').forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel'); selL = +b.getAttribute('data-l'); speak(left[selL].word); }; });
      box.querySelectorAll('[data-r]').forEach(function(b){ b.onclick = function(){
        if (selL === null) { LV.toast('Chọn một từ ở cột trái trước'); return; }
        var L = left[selL], R = right[+b.getAttribute('data-r')], lb = box.querySelector('[data-l="' + selL + '"]');
        if (L === R) {
          lb.classList.remove('sel'); lb.classList.add('ok'); b.classList.add('ok'); lb.disabled = b.disabled = true;
          done[L.word] = 1; answer(L, !wrong[L.word]); selL = null;
          if (Object.keys(done).length === ws.length) { $('r-after').innerHTML = '<p class="msg-ok" style="text-align:center;margin-top:10px">🎉 Hoàn thành!</p>' + nextBtn(); $('run-next').onclick = next; }
        } else { wrong[L.word] = 1; b.classList.add('bad'); lb.classList.add('bad'); setTimeout(function(){ b.classList.remove('bad'); lb.classList.remove('bad'); }, 500); }
      }; });
    } else if (st.t === 'fill') {
      var items = st.ws, bank = shuffle(items.map(function(x){ return x.word; })), placed = {}, picked = null;
      function blankSentence(x, k){
        var re = new RegExp('(' + x.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i');
        return esc(x.ex).replace(re, '<span class="drop" data-k="' + k + '">&nbsp;</span>');
      }
      h += '<div class="quiz-q">🧩 Kéo (hoặc bấm) từ vào đúng chỗ trống</div><div class="fill-bank" id="fb">' + bank.map(function(b, k){ return '<span class="chip drag" draggable="true" data-b="' + k + '">' + esc(b) + '</span>'; }).join('') + '</div>' +
        '<ol class="fill-list">' + items.map(function(x, k){ return '<li>' + x.img + ' ' + blankSentence(x, k) + '</li>'; }).join('') + '</ol><div class="fc-btns"><button class="btn btn-ghost" id="f-reset">↺ Làm lại</button><button class="btn btn-primary" id="f-chk">Kiểm tra</button></div><div id="r-after"></div>';
      box.innerHTML = h + '</div>';
      var put = function(slot, bi){
        Object.keys(placed).forEach(function(s){ if (placed[s] === bi) { delete placed[s]; } });
        placed[slot] = bi; redraw();
      };
      var redraw = function(){
        box.querySelectorAll('.drop').forEach(function(d){ var k = d.getAttribute('data-k'); d.innerHTML = placed[k] != null ? esc(bank[placed[k]]) : '&nbsp;'; d.classList.toggle('filled', placed[k] != null); });
        var used = {}; Object.keys(placed).forEach(function(s){ used[placed[s]] = 1; });
        box.querySelectorAll('#fb .chip').forEach(function(c){ c.classList.toggle('used', !!used[c.getAttribute('data-b')]); c.classList.toggle('sel', picked === +c.getAttribute('data-b')); });
      };
      box.querySelectorAll('#fb .chip').forEach(function(c){
        c.addEventListener('dragstart', function(e){ e.dataTransfer.setData('text/plain', c.getAttribute('data-b')); });
        c.addEventListener('click', function(){ picked = +c.getAttribute('data-b'); redraw(); });
      });
      box.querySelectorAll('.drop').forEach(function(d){
        d.addEventListener('dragover', function(e){ e.preventDefault(); d.classList.add('over'); });
        d.addEventListener('dragleave', function(){ d.classList.remove('over'); });
        d.addEventListener('drop', function(e){ e.preventDefault(); d.classList.remove('over'); put(d.getAttribute('data-k'), +e.dataTransfer.getData('text/plain')); });
        d.addEventListener('click', function(){ if (picked != null) { put(d.getAttribute('data-k'), picked); picked = null; redraw(); } else if (placed[d.getAttribute('data-k')] != null) { delete placed[d.getAttribute('data-k')]; redraw(); } });
      });
      $('f-reset').onclick = function(){ placed = {}; picked = null; redraw(); };
      var checked = false;
      $('f-chk').onclick = function(){
        if (checked) { next(); return; }
        if (Object.keys(placed).length < items.length) { LV.toast('Hãy điền hết các chỗ trống'); return; }
        checked = true;
        items.forEach(function(x, k){ var ok = bank[placed[k]] === x.word, d = box.querySelector('.drop[data-k="' + k + '"]'); d.classList.add(ok ? 'right' : 'wrongd'); if (!ok) d.innerHTML += ' <small>→ ' + esc(x.word) + '</small>'; answer(x, ok); });
        $('f-chk').textContent = 'Tiếp tục →';
      };
    } else if (st.t === 'write') {
      h += '<div class="pic-xl">' + w.img + '</div><div class="quiz-q">✍️ Viết một câu tiếng Anh có dùng từ <b>' + esc(w.word) + '</b></div><p class="note" style="text-align:center">' + esc(w.mean) + ' · ' + esc(w.ipa) + '</p>' +
        '<textarea id="w-in" class="write-in" placeholder="Ví dụ câu của bạn…"></textarea><div class="fc-btns"><button class="btn btn-ghost" id="w-skip">Bỏ qua</button><button class="btn btn-primary" id="w-chk">🤖 Chấm điểm</button></div><div id="w-res"></div>';
      box.innerHTML = h + '</div>';
      $('w-in').focus();
      var graded = false;
      $('w-skip').onclick = function(){ answer(w, false); next(); };
      $('w-chk').onclick = function(){
        if (graded) { next(); return; }
        var txt = $('w-in').value.trim(); if (!txt) return;
        var g = gradeSentence(txt, w);
        var showRes = function(g2, ai){
          graded = true; answer(w, g2.score >= 70);
          $('w-res').innerHTML = '<div class="speak-score"><div class="ring-s" style="--p:' + g2.score + '"><b>' + g2.score + '</b></div><div style="flex:1"><p><b>' + (g2.score >= 85 ? 'Rất tốt! 🎉' : g2.score >= 70 ? 'Đạt yêu cầu 👍' : 'Cần sửa thêm ✏️') + '</b>' + (ai ? ' <span class="chip-s">Claude chấm</span>' : '') + '</p>' + g2.notes.map(function(n){ return '<p class="note">• ' + esc(n) + '</p>'; }).join('') + (g2.corrected ? '<p class="note">✅ Gợi ý sửa: <b>' + esc(g2.corrected) + '</b></p>' : '') + '<p class="note">📘 Câu mẫu: <i>' + esc(w.ex) + '</i></p></div></div>';
          $('w-chk').textContent = 'Tiếp tục →';
        };
        if (aiCfg().key) {
          $('w-res').innerHTML = '<p class="note">⏳ Claude đang chấm…</p>';
          askClaude('Học sinh Việt Nam viết câu tiếng Anh dùng từ "' + w.word + '" (' + w.mean + '): "' + txt + '". Chấm điểm 0-100 về ngữ pháp, dùng từ đúng nghĩa, tự nhiên. Trả về DUY NHẤT JSON: {"score":số,"corrected":"câu đã sửa (giữ nguyên nếu đúng)","notes":["nhận xét ngắn bằng tiếng Việt", "..."]}', 600)
            .then(function(t){ var m = /\{[\s\S]*\}/.exec(t); var d = JSON.parse(m[0]); showRes({ score: Math.max(0, Math.min(100, Math.round(+d.score || 0))), corrected: d.corrected, notes: d.notes || [] }, true); })
            .catch(function(){ showRes(g); });
        } else showRes(g);
      };
    }
    $('run-x').onclick = function(){ if (!confirm('Thoát bài đang làm?')) return; var b = runState.onBack; runState = null; if (b) b(); else show('learn'); };
    if ($('run-next')) $('run-next').onclick = next;
  }
  function gradeSentence(txt, w){
    var notes = [], score = 0, t = txt.trim(), lower = ' ' + t.toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
    var base = w.word.toLowerCase(), forms = [base, base + 's', base + 'es', base + 'ed', base + 'd', base + 'ing', base.replace(/y$/, 'ies'), base.replace(/y$/, 'ied'), base.replace(/e$/, 'ing')];
    if (base.indexOf(' ') > 0) { var parts = base.split(' '); forms.push(parts[0] + 's ' + parts.slice(1).join(' '), parts[0] + 'ed ' + parts.slice(1).join(' '), parts[0] + 'ing ' + parts.slice(1).join(' ')); }
    var has = forms.some(function(f){ return lower.indexOf(' ' + f + ' ') >= 0; });
    if (has) score += 40; else notes.push('Câu chưa chứa từ “' + w.word + '”.');
    var nWords = t.split(/\s+/).filter(Boolean).length;
    if (nWords >= 5) score += 20; else if (nWords >= 3) { score += 10; notes.push('Câu hơi ngắn — thử viết dài hơn (≥ 5 từ).'); } else notes.push('Câu quá ngắn.');
    if (/^[A-Z]/.test(t)) score += 15; else notes.push('Chữ cái đầu câu cần viết hoa.');
    if (/[.!?]$/.test(t)) score += 15; else notes.push('Cuối câu cần dấu chấm, chấm than hoặc chấm hỏi.');
    var errs = 0;
    var mA = / a ([aeiou]\w*)/i.exec(' ' + t.replace(/[^A-Za-z' ]/g, ' ') + ' '); if (mA && !/^(uni|use|eu|one|u[sr])/i.test(mA[1])) { errs++; notes.push('Trước “' + mA[1] + '” (bắt đầu bằng nguyên âm) nên dùng “an”.'); }
    var mAn = / an ([b-df-hj-np-tv-z]\w*)/i.exec(' ' + t.replace(/[^A-Za-z' ]/g, ' ') + ' '); if (mAn && !/^(hour|honest|honou?r|heir)/i.test(mAn[1])) { errs++; notes.push('Trước “' + mAn[1] + '” nên dùng “a”.'); }
    if (/(^|\s)i(\s|'|’)/.test(t)) { errs++; notes.push('Đại từ “I” luôn viết hoa.'); }
    if (/\b(he|she|it) (have|do|go|like|want|play)\b/i.test(t)) { errs++; notes.push('Ngôi thứ 3 số ít ở hiện tại đơn: dùng has/does/goes/likes… '); }
    if (/\b(\w+) \1\b/i.test(t)) { errs++; notes.push('Có từ bị lặp liên tiếp.'); }
    if (/\b(i|you|we|they) (is)\b|\b(he|she|it) (are|am)\b/i.test(t)) { errs++; notes.push('Động từ “to be” chưa hợp với chủ ngữ.'); }
    score += errs ? 0 : 10;
    score = Math.max(0, score - errs * 10);
    if (!notes.length) notes.push('Câu đúng cấu trúc cơ bản. Kết nối Claude để được chấm kỹ ngữ pháp và độ tự nhiên.');
    return { score: score, notes: notes };
  }
  function finish(){
    var s = runState, box = $('lt-run'), pct = s.n ? s.ok / s.n : 0, xp = Math.max(2, Math.round(s.T.xp * pct + s.ok));
    LV.addXP(xp, s.T.name);
    LV.track('vocab_run', { type: s.T.id, ok: s.ok, n: s.n });
    if (s.onDone) s.onDone(s.ok, s.n);
    box.innerHTML = '<div class="panel exam-result"><div class="pic-xl huge">' + (pct >= 0.8 ? '🏆' : pct >= 0.5 ? '👍' : '📚') + '</div><h3>' + (pct >= 0.8 ? 'Xuất sắc!' : pct >= 0.5 ? 'Làm tốt lắm!' : 'Cố gắng thêm nhé!') + '</h3><p class="note">Đúng ' + s.ok + '/' + s.n + ' · +' + xp + ' XP · Từ sai sẽ được đưa vào lịch ôn tập ngắt quãng.</p>' +
      '<div class="row" style="justify-content:center;margin-top:14px"><button class="btn btn-primary" id="fin-again">↻ Học lại</button><button class="btn btn-ghost" id="fin-back">Quay lại</button></div></div>';
    var words = s.words, type = s.T.id, title = s.title, onDone = s.onDone, onBack = s.onBack;
    runState = null;
    $('fin-again').onclick = function(){ startRun(shuffle(words), type, title, onDone, onBack); };
    $('fin-back').onclick = function(){ if (onBack) onBack(); else show('learn'); };
  }

  document.addEventListener('modshow', function(e){ if (e.detail === 'language' && !runState && view !== 'classic') show(view === 'run' ? 'home' : view); });
  document.addEventListener('lvthemechange', function(){ if (LV.currentMod() === 'language' && view === 'home') renderHome(); });
  window.LVVocab = { show: show, start: startRun, courses: function(){ build(); return COURSES; }, isKnown: isKnown, grade: gradeSentence };
  build();
})();
