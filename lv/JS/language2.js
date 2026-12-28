/* =========================================================
   Tiếng Anh — các dạng luyện mới:
   Nghe – viết · Nói (AI chấm phát âm) · Nghe – dịch nghĩa · Ngữ pháp
   ========================================================= */
(function(){
  if (!window.LV || !window.LVLang) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, L = window.LVLang;
  function shuffle(a){ return L.shuffle(a); }
  function lev(a, b){
    var m = a.length, n = b.length, d = []; for (var i = 0; i <= m; i++) { d[i] = [i]; } for (var j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function sim(a, b){ if (!a && !b) return 1; return 1 - lev(a, b) / Math.max(a.length, b.length, 1); }
  function normEn(s){ return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function normVi(s){ return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function speakSlow(w){ if (!window.speechSynthesis) return; try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = 0.6; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch(e){} }

  /* ---------- Nghe – viết ---------- */
  var dk = [], di = 0, dTried = false, dScore = 0;
  function dictStart(){ dk = shuffle(L.words()).slice(0, 10); di = 0; dScore = 0; dictShow(); }
  function dictShow(){
    if (!dk.length) { $('dict-msg').textContent = 'Chưa có từ trong mục này.'; return; }
    if (di >= dk.length) { $('dict-msg').innerHTML = '<b class="msg-ok">Hoàn thành! Đúng ' + dScore + '/' + dk.length + '</b>'; $('dict-progress').textContent = ''; $('dict-hint').textContent = ''; $('dict-input').value = ''; di = 0; dk = shuffle(L.words()).slice(0, 10); dScore = 0; return; }
    dTried = false; $('dict-input').value = ''; $('dict-msg').textContent = ''; $('dict-msg').className = 'note'; $('dict-hint').textContent = '';
    $('dict-progress').textContent = 'Từ ' + (di + 1) + ' / ' + dk.length + ' · Đúng ' + dScore;
    setTimeout(function(){ L.speak(dk[di].word); }, 250);
    if (LV.currentMod() === 'language') $('dict-input').focus();
  }
  function dictCheck(){
    var w = dk[di]; if (!w) return;
    var v = normEn($('dict-input').value), ok = v === normEn(w.word), s = sim(v, normEn(w.word));
    if (!dTried) { LV.recordWord(w.word, w.mean, ok, w.lv); if (ok) { dScore++; LV.addXP(2); } }
    dTried = true;
    var m = $('dict-msg');
    if (ok) { m.innerHTML = '<span class="msg-ok">✓ Chính xác: ' + esc(w.word) + ' ' + esc(w.img) + ' — ' + esc(w.mean) + '</span>'; setTimeout(function(){ di++; dictShow(); }, 1200); }
    else m.innerHTML = '<span class="msg-bad">' + (s > 0.7 ? 'Gần đúng rồi! ' : 'Chưa đúng. ') + 'Đáp án: <b>' + esc(w.word) + '</b> ' + esc(w.ipa) + ' — ' + esc(w.mean) + '</span>';
  }
  $('dict-play').onclick = function(){ if (dk[di]) L.speak(dk[di].word); };
  $('dict-slow').onclick = function(){ if (dk[di]) speakSlow(dk[di].word); };
  $('dict-hint-btn').onclick = function(){ var w = dk[di]; if (w) $('dict-hint').textContent = 'Gợi ý: ' + w.word.charAt(0) + w.word.slice(1).replace(/[A-Za-z]/g, ' _') + ' · nghĩa: ' + w.mean; };
  $('dict-check').onclick = dictCheck;
  $('dict-next').onclick = function(){ di++; dictShow(); };
  $('dict-input').addEventListener('keydown', function(e){ if (e.key === 'Enter') dictCheck(); });

  /* ---------- Nói: AI chấm phát âm ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, sk = [], si = 0, listening = false;
  function speakStart(){ sk = shuffle(L.words()); si = 0; speakShow(); if (!SR) $('speak-res').innerHTML = '<div class="q-explain bad">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy dùng Google Chrome hoặc Microsoft Edge (mở web qua http://localhost hoặc https để bật micro).</div>'; }
  function speakShow(){
    var w = sk[si]; if (!w) { $('speak-word').textContent = 'Chưa có từ'; return; }
    $('speak-img').textContent = w.img || '🗣️'; $('speak-word').textContent = w.word; $('speak-ipa').textContent = w.ipa; $('speak-mean').textContent = w.mean;
    $('speak-ex').textContent = w.ex || '';
    if (SR) $('speak-res').innerHTML = '<p class="note">Bấm 🔊 để nghe mẫu, rồi bấm 🎤 và đọc to từ trên.</p>';
  }
  function stars(n){ var s = ''; for (var i = 0; i < 5; i++) s += i < n ? '★' : '☆'; return s; }
  function grade(results, target){
    var t = normEn(target), best = { s: 0, txt: '', conf: 0 };
    for (var i = 0; i < results.length; i++) {
      var txt = normEn(results[i].transcript), s1 = sim(txt, t), conf = results[i].confidence || 0;
      if (txt.indexOf(t) >= 0 && t.length > 2) s1 = Math.max(s1, 0.95);
      if (s1 > best.s || (s1 === best.s && conf > best.conf)) best = { s: s1, txt: results[i].transcript, conf: conf };
    }
    var score = Math.round(100 * (best.conf ? 0.8 * best.s + 0.2 * best.conf : best.s));
    return { score: score, heard: best.txt, sim: best.s };
  }
  $('speak-play').onclick = function(){ if (sk[si]) L.speak(sk[si].word); };
  $('speak-next').onclick = function(){ si = (si + 1) % Math.max(1, sk.length); speakShow(); };
  $('speak-mic').onclick = function(){
    if (!SR) { LV.toast('Trình duyệt chưa hỗ trợ nhận giọng nói'); return; }
    var w = sk[si]; if (!w) return;
    if (listening && rec) { rec.stop(); return; }
    rec = new SR(); rec.lang = 'en-US'; rec.maxAlternatives = 5; rec.interimResults = false;
    listening = true; $('speak-mic').classList.add('rec'); $('speak-mic').textContent = '⏺ Đang nghe… (bấm để dừng)';
    $('speak-res').innerHTML = '<p class="note">🎙️ Hãy đọc: <b>' + esc(w.word) + '</b></p>';
    rec.onresult = function(e){
      var alts = []; for (var i = 0; i < e.results[0].length; i++) alts.push(e.results[0][i]);
      var g = grade(alts, w.word), n = g.score >= 90 ? 5 : g.score >= 75 ? 4 : g.score >= 60 ? 3 : g.score >= 40 ? 2 : 1;
      var fb = n >= 5 ? 'Xuất sắc! Phát âm rất rõ ràng 🎉' : n >= 4 ? 'Tốt lắm! Gần như chuẩn.' : n >= 3 ? 'Khá ổn — hãy nghe lại mẫu và chú ý trọng âm.' : 'Chưa rõ — nghe mẫu chậm, đọc từng âm tiết rồi thử lại nhé.';
      var tip = /θ|ð/.test(w.ipa) ? ' Mẹo: âm /θ/, /ð/ đặt đầu lưỡi giữa hai hàm răng.' : /ʃ|tʃ|dʒ/.test(w.ipa) ? ' Mẹo: âm /ʃ/, /tʃ/ chu môi ra trước.' : /[^aeiouəɪʊ]\/$/.test(w.ipa) ? ' Mẹo: đừng quên âm cuối của từ.' : '';
      $('speak-res').innerHTML = '<div class="speak-score"><div class="ring-s" style="--p:' + g.score + '"><b>' + g.score + '</b></div><div><div class="stars">' + stars(n) + '</div><p>Máy nghe được: “<b>' + esc(g.heard || '…') + '</b>”</p><p class="note">' + esc(fb + tip) + '</p></div></div>';
      LV.recordWord(w.word, w.mean, g.score >= 75, w.lv);
      LV.track('speak', { word: w.word, score: g.score });
      if (g.score >= 75) LV.addXP(3, 'phát âm tốt');
    };
    rec.onerror = function(e){ $('speak-res').innerHTML = '<div class="q-explain bad">Không nghe được (' + esc(e.error) + '). ' + (e.error === 'not-allowed' ? 'Hãy cho phép trình duyệt dùng micro.' : 'Thử lại và nói to, rõ hơn.') + '</div>'; };
    rec.onend = function(){ listening = false; $('speak-mic').classList.remove('rec'); $('speak-mic').textContent = '🎤 Nói'; };
    try { rec.start(); } catch(err){ listening = false; }
  };

  /* ---------- Nghe – dịch nghĩa ---------- */
  var tk = [], ti = 0, tTried = false, tScore = 0;
  function transStart(){ tk = shuffle(L.words()).slice(0, 10); ti = 0; tScore = 0; transShow(); }
  function transShow(){
    if (!tk.length) return;
    if (ti >= tk.length) { $('trans-msg').innerHTML = '<b class="msg-ok">Hoàn thành! Đúng ' + tScore + '/' + tk.length + '</b>'; tk = shuffle(L.words()).slice(0, 10); ti = 0; tScore = 0; return; }
    tTried = false; $('trans-input').value = ''; $('trans-msg').textContent = ''; $('trans-word').textContent = '🔊 ???';
    $('trans-progress').textContent = 'Câu ' + (ti + 1) + ' / ' + tk.length + ' · Đúng ' + tScore;
    setTimeout(function(){ L.speak(tk[ti].word); }, 250);
    if (LV.currentMod() === 'language') $('trans-input').focus();
  }
  function meaningOk(ans, mean){
    var a = normVi(ans); if (!a) return false;
    var parts = mean.split(/[\/,;()]/).map(normVi).filter(Boolean);
    parts.push(normVi(mean));
    var drop = /^(con|cai|qua|chiec|bong|nguoi|su|viec|mot|buoi|mau|doi|cay|to|tam|ong|ba) /;
    return parts.some(function(p){
      var p2 = p.replace(drop, ''), a2 = a.replace(drop, '');
      return a === p || a2 === p2 || (a2.length >= 3 && p2.indexOf(a2) >= 0) || (p2.length >= 3 && a2.indexOf(p2) >= 0) || sim(a2, p2) >= 0.8;
    });
  }
  function transCheck(){
    var w = tk[ti]; if (!w) return;
    var ok = meaningOk($('trans-input').value, w.mean);
    if (!tTried) { LV.recordWord(w.word, w.mean, ok, w.lv); if (ok) { tScore++; LV.addXP(2); } }
    tTried = true;
    $('trans-word').textContent = w.img + ' ' + w.word;
    $('trans-msg').innerHTML = ok ? '<span class="msg-ok">✓ Đúng! “' + esc(w.word) + '” = ' + esc(w.mean) + '</span>' : '<span class="msg-bad">Chưa đúng. “' + esc(w.word) + '” ' + esc(w.ipa) + ' nghĩa là: <b>' + esc(w.mean) + '</b></span>';
    if (ok) setTimeout(function(){ ti++; transShow(); }, 1300);
  }
  $('trans-play').onclick = function(){ if (tk[ti]) L.speak(tk[ti].word); };
  $('trans-check').onclick = transCheck;
  $('trans-next').onclick = function(){ ti++; transShow(); };
  $('trans-input').addEventListener('keydown', function(e){ if (e.key === 'Enter') transCheck(); });

  /* ---------- Ngữ pháp ---------- */
  var G = window.LV_GRAMMAR, gq = [], gi = 0, gScore = 0, gLock = false, built = [];
  function group(){ var lv = L.level(); return ['starters', 'movers', 'flyers'].indexOf(lv) >= 0 ? 'basic' : ['ket', 'pet', 'thpt10'].indexOf(lv) >= 0 ? 'mid' : 'adv'; }
  function gramStart(){
    var gk = group();
    gq = shuffle(G[gk].items).slice(0, 10).map(function(it){
      if (it.t !== 'mc') return it;
      var idx = shuffle(it.o.map(function(_, i){ return i; }));
      return { t: 'mc', topic: it.topic, q: it.q, o: idx.map(function(i){ return it.o[i]; }), a: idx.indexOf(it.a), ex: it.ex };
    });
    gi = 0; gScore = 0; $('gram-level').textContent = 'Mức: ' + G[gk].name + ' (theo trình độ đang chọn)';
    gramShow();
  }
  function gramShow(){
    var box = $('gram-box');
    if (gi >= gq.length) {
      box.innerHTML = '<div class="quiz-end"><b>' + gScore + '/' + gq.length + '</b><p class="note">' + (gScore >= 8 ? 'Ngữ pháp rất chắc! 🎉' : gScore >= 5 ? 'Khá tốt — xem lại các câu sai nhé.' : 'Cần ôn thêm — Trợ lý AI sẽ ghi nhận chủ đề yếu.') + '</p><button class="btn btn-primary" id="gram-again" style="margin-top:12px">Làm bộ khác</button></div>';
      $('gram-again').onclick = gramStart; return;
    }
    var it = gq[gi]; gLock = false; built = [];
    var h = '<div class="q-meta" style="justify-content:center;display:flex;gap:8px;margin-bottom:6px"><span class="q-tag">' + esc(it.topic) + '</span><span class="q-tag">Câu ' + (gi + 1) + '/' + gq.length + ' · Đúng ' + gScore + '</span></div>';
    if (it.t === 'mc') {
      h += '<div class="quiz-q">' + esc(it.q) + '</div><div class="quiz-opts">' + it.o.map(function(o, k){ return '<button class="quiz-opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    } else {
      h += '<div class="quiz-q" style="font-size:16px">Sắp xếp thành câu đúng: <span class="muted" style="font-weight:500">“' + esc(it.vi) + '”</span></div>' +
        '<div class="order-built" id="gram-built"><span class="note">Bấm các từ bên dưới theo đúng thứ tự…</span></div>' +
        '<div class="order-chips" id="gram-chips">' + shuffle(it.w.map(function(w, k){ return { w: w, k: k }; })).map(function(c){ return '<button class="chip" data-k="' + c.k + '">' + esc(c.w) + '</button>'; }).join('') + '</div>' +
        '<div class="fc-btns"><button class="btn btn-ghost" id="gram-undo">↶ Xóa từ cuối</button><button class="btn btn-primary" id="gram-check">Kiểm tra</button></div>';
    }
    h += '<p class="note" id="gram-msg" style="text-align:center;margin-top:12px"></p>';
    box.innerHTML = h;
    if (it.t === 'mc') {
      box.querySelectorAll('.quiz-opt').forEach(function(b){ b.onclick = function(){
        if (gLock) return; gLock = true;
        var ok = +b.getAttribute('data-k') === it.a;
        box.querySelectorAll('.quiz-opt').forEach(function(x){ x.disabled = true; if (+x.getAttribute('data-k') === it.a) x.classList.add('correct'); });
        if (!ok) b.classList.add('wrong');
        gramResult(ok, it, it.ex);
      }; });
    } else {
      var chips = $('gram-chips'), out = $('gram-built');
      function draw(){ out.innerHTML = built.length ? built.map(function(k){ return '<span class="chip on">' + esc(it.w[k]) + '</span>'; }).join('') : '<span class="note">Bấm các từ bên dưới theo đúng thứ tự…</span>'; chips.querySelectorAll('.chip').forEach(function(c){ c.disabled = built.indexOf(+c.getAttribute('data-k')) >= 0; }); }
      chips.querySelectorAll('.chip').forEach(function(c){ c.onclick = function(){ if (gLock) return; built.push(+c.getAttribute('data-k')); draw(); }; });
      $('gram-undo').onclick = function(){ if (!gLock) { built.pop(); draw(); } };
      $('gram-check').onclick = function(){
        if (gLock) return;
        if (built.length < it.w.length) { $('gram-msg').textContent = 'Hãy dùng hết các từ.'; return; }
        gLock = true;
        var sent = built.map(function(k){ return it.w[k]; }).join(' '), right = it.w.join(' ');
        var ok = sent === right;
        gramResult(ok, it, ok ? '' : 'Câu đúng: “' + right.replace(/ ([,?.!])/g, '$1') + '”');
      };
    }
  }
  function gramResult(ok, it, ex){
    if (ok) { gScore++; LV.addXP(2); }
    LV.recordAnswer('language', 'Ngữ pháp – ' + it.topic, ok);
    $('gram-msg').innerHTML = (ok ? '<span class="msg-ok">✓ Chính xác!</span> ' : '<span class="msg-bad">✗ Chưa đúng.</span> ') + esc(ex || '') + ' <button class="btn btn-primary small" id="gram-next" style="margin-left:6px">Tiếp →</button>';
    $('gram-next').onclick = function(){ gi++; gramShow(); };
  }

  window.LVLangExtra = { dict: dictStart, speak: speakStart, trans: transStart, grammar: gramStart };
})();
