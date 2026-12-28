(function(){
  if (!window.LV || !window.LV_LANG) return;
  var D = window.LV_LANG;
  var $ = function(id){ return document.getElementById(id); };
  var REVIEW = '🔁 Từ cần ôn';

  var state = { lv: LV.store.get('lang_lv', 'ket'), cat: null, mode: 'card' };
  if (!D[state.lv]) state.lv = D.ket ? 'ket' : Object.keys(D)[0];

  function shuffle(a){ var arr = a.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function speak(w){
    if (!window.speechSynthesis) { LV.toast('Trình duyệt chưa hỗ trợ phát âm'); return; }
    try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch(e){}
  }
  function toObj(w, lv){ return { word: w[0], mean: w[1], ipa: w[2], img: w[3], ex: w[4] || '', lv: lv }; }

  // Tìm thông tin đầy đủ của một từ trong mọi trình độ
  var INDEX = {};
  Object.keys(D).forEach(function(lv){ Object.keys(D[lv].cats).forEach(function(c){ D[lv].cats[c].forEach(function(w){ INDEX[w[0]] = toObj(w, lv); }); }); });

  function reviewWords(){
    var ws = LV.data().words, out = [];
    Object.keys(ws).forEach(function(k){ var w = ws[k]; if (w.w > 0 && w.box < 3 && INDEX[k]) out.push(INDEX[k]); });
    out.sort(function(a, b){ return (ws[a.word].box - ws[b.word].box) || (ws[b.word].w - ws[a.word].w); });
    return out;
  }
  function levelWords(){ var g = D[state.lv].cats, out = []; Object.keys(g).forEach(function(c){ g[c].forEach(function(w){ out.push(toObj(w, state.lv)); }); }); return out; }
  var THEMECAT = null;
  function themeWords(){ var v = window.LVTheme ? window.LVTheme.vocab() : []; return v.map(function(w){ var o = toObj(w, 'theme'); INDEX[o.word] = o; return o; }); }
  function syncTheme(){ var p = window.LVTheme && window.LVTheme.active(); THEMECAT = p && p.vocab && p.vocab.length ? '⭐ ' + p.name : null; themeWords(); }
  function catWords(){
    if (state.cat === REVIEW) return reviewWords();
    if (THEMECAT && state.cat === THEMECAT) return themeWords();
    var g = D[state.lv].cats;
    if (!state.cat || !g[state.cat]) return levelWords();
    return g[state.cat].map(function(w){ return toObj(w, state.lv); });
  }
  function distractorPool(item){
    var pool = levelWords().filter(function(x){ return x.word !== item.word && x.mean !== item.mean; });
    if (pool.length < 3) pool = Object.keys(INDEX).map(function(k){ return INDEX[k]; }).filter(function(x){ return x.word !== item.word; });
    return pool;
  }

  /* ---------- Trình độ & chủ đề ---------- */
  function renderLevels(){
    var box = $('lv-wrap'); box.innerHTML = '';
    Object.keys(D).forEach(function(k){
      var b = document.createElement('button');
      b.className = 'lv-pill' + (k === state.lv ? ' active' : '');
      b.innerHTML = LV.esc(D[k].name) + '<small>' + LV.esc(D[k].sub) + '</small>';
      b.onclick = function(){ state.lv = k; state.cat = null; LV.store.set('lang_lv', k); renderLevels(); renderCats(); restart(); LV.track('lang_level', { lv: k }); };
      box.appendChild(b);
    });
  }
  function renderCats(){
    var box = $('cat-pills'); box.innerHTML = '';
    syncTheme();
    if (state.cat && state.cat.charAt(0) === '⭐' && state.cat !== THEMECAT) state.cat = null;
    var cats = (THEMECAT ? [THEMECAT] : []).concat(['Tất cả']).concat(Object.keys(D[state.lv].cats));
    var rv = reviewWords().length;
    if (rv) cats.push(REVIEW);
    cats.forEach(function(c){
      var b = document.createElement('button');
      var key = c === 'Tất cả' ? null : c;
      b.className = 'pill' + (state.cat === key ? ' active' : '');
      b.textContent = c + (c === REVIEW ? ' (' + rv + ')' : '');
      b.onclick = function(){ state.cat = key; renderCats(); restart(); };
      box.appendChild(b);
    });
  }

  /* ---------- Chế độ ---------- */
  document.querySelectorAll('#mod-language [data-lm]').forEach(function(b){
    b.addEventListener('click', function(){
      state.mode = b.getAttribute('data-lm');
      document.querySelectorAll('#mod-language [data-lm]').forEach(function(x){ x.classList.toggle('active', x === b); });
      ['card','quiz','spell','listen','dict','speak','trans','grammar'].forEach(function(m){ var el = $(m + '-mode'); if (el) el.hidden = m !== state.mode; });
      $('cat-pills').hidden = state.mode === 'grammar';
      restart();
    });
  });
  function restart(){
    if (state.mode === 'card') startCards();
    else if (state.mode === 'quiz') startQuiz();
    else if (state.mode === 'spell') startSpell();
    else if (state.mode === 'listen') startListen();
    else if (window.LVLangExtra && window.LVLangExtra[state.mode]) window.LVLangExtra[state.mode]();
  }

  /* ---------- Flashcard ---------- */
  var deck = [], idx = 0, known = 0;
  function startCards(){
    deck = shuffle(catWords()).slice(0, 10); idx = 0; known = 0;
    $('fc-done').hidden = true;
    var empty = !deck.length;
    $('flip-card').hidden = empty; $('fc-btns').hidden = empty; $('fc-progress').hidden = false;
    if (empty) { $('fc-progress').textContent = 'Chưa có từ nào trong mục này.'; return; }
    showCard();
  }
  function showCard(){
    var w = deck[idx];
    $('fc-word').textContent = w.word; $('fc-mean').textContent = w.mean; $('fc-ipa').textContent = w.ipa;
    $('fc-img').textContent = w.img || '🧠'; $('fc-ex').textContent = w.ex;
    $('flip-card').classList.remove('flipped');
    $('fc-progress').textContent = 'Thẻ ' + (idx + 1) + ' / ' + deck.length;
  }
  function nextCard(ok){
    var w = deck[idx];
    LV.recordWord(w.word, w.mean, ok, w.lv);
    if (ok) { known++; LV.addXP(1); }
    idx++;
    if (idx >= deck.length) {
      $('flip-card').hidden = true; $('fc-btns').hidden = true; $('fc-progress').hidden = true;
      $('fc-done').hidden = false;
      $('fc-score').textContent = 'Đã nhớ ' + known + '/' + deck.length;
      $('fc-score-note').textContent = known === deck.length ? 'Hoàn hảo! Thử trình độ cao hơn nhé.' : (known >= deck.length / 2 ? 'Tốt lắm! Những từ chưa nhớ đã được đưa vào mục “Từ cần ôn”.' : 'Đừng lo — Trợ lý AI sẽ nhắc bạn ôn những từ này.');
      renderCats();
    } else showCard();
  }
  $('flip-card').addEventListener('click', function(){ this.classList.toggle('flipped'); });
  $('flip-card').addEventListener('keydown', function(e){ if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this.classList.toggle('flipped'); } });
  $('fc-speak').onclick = function(e){ e.stopPropagation(); if (deck[idx]) speak(deck[idx].word); };
  $('fc-known').onclick = function(){ nextCard(true); };
  $('fc-unknown').onclick = function(){ nextCard(false); };
  $('fc-again').onclick = startCards;

  /* ---------- Trắc nghiệm ---------- */
  var qDeck = [], qIdx = 0, qScore = 0;
  function startQuiz(){
    qDeck = shuffle(catWords()).slice(0, 10); qIdx = 0; qScore = 0;
    $('quiz-end').hidden = true;
    if (!qDeck.length) { $('quiz-q').textContent = 'Chưa có từ nào trong mục này.'; $('quiz-opts').innerHTML = ''; $('quiz-progress').textContent = ''; return; }
    showQ();
  }
  function showQ(){
    var item = qDeck[qIdx], askEn = qIdx % 2 === 0;
    var correct = askEn ? item.mean : item.word;
    var dis = shuffle(distractorPool(item)).slice(0, 3).map(function(x){ return askEn ? x.mean : x.word; });
    var opts = shuffle(dis.concat([correct]));
    $('quiz-q').textContent = askEn ? (item.img + '  “' + item.word + '” nghĩa là gì?') : ('Từ tiếng Anh của “' + item.mean + '” là gì?');
    var box = $('quiz-opts'); box.innerHTML = '';
    opts.forEach(function(o){
      var b = document.createElement('button');
      b.className = 'quiz-opt'; b.textContent = o;
      b.onclick = function(){
        var ok = o === correct;
        Array.prototype.forEach.call(box.children, function(c){ c.disabled = true; if (c.textContent === correct) c.classList.add('correct'); });
        if (ok) { qScore++; LV.addXP(2); } else b.classList.add('wrong');
        LV.recordWord(item.word, item.mean, ok, item.lv);
        setTimeout(function(){ qIdx++; if (qIdx >= qDeck.length) endQ(); else showQ(); }, ok ? 700 : 1400);
      };
      box.appendChild(b);
    });
    $('quiz-progress').textContent = 'Câu ' + (qIdx + 1) + ' / ' + qDeck.length + ' · Đúng ' + qScore;
  }
  function endQ(){
    $('quiz-q').textContent = ''; $('quiz-opts').innerHTML = ''; $('quiz-progress').textContent = '';
    $('quiz-end').hidden = false;
    $('quiz-score').textContent = qScore + '/' + qDeck.length;
    var r = qScore / qDeck.length;
    $('quiz-note').textContent = r >= .8 ? 'Xuất sắc! 🎉' : (r >= .5 ? 'Khá tốt! Ôn thêm chút nữa nhé.' : 'Cần ôn tập thêm — thử chế độ Flashcard trước.');
    renderCats();
  }
  $('quiz-again').onclick = startQuiz;

  /* ---------- Đánh vần ---------- */
  var spDeck = [], spIdx = 0, spTried = false;
  function normW(s){ return s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim(); }
  function startSpell(){ spDeck = shuffle(catWords()); spIdx = 0; if (spDeck.length) showSpell(); else $('sp-mean').textContent = 'Chưa có từ nào.'; }
  function showSpell(){
    var w = spDeck[spIdx]; spTried = false;
    $('sp-mean').textContent = w.mean; $('sp-ipa').textContent = w.ipa; $('sp-img').textContent = w.img || '🧠';
    $('sp-hint').textContent = 'Gợi ý: ' + w.word.charAt(0) + w.word.slice(1).replace(/[A-Za-z]/g, ' _') + '  (' + w.word.replace(/[^A-Za-z]/g, '').length + ' chữ cái)';
    var inp = $('sp-input'); inp.value = ''; $('sp-msg').textContent = ''; $('sp-msg').className = 'note';
    if (LV.currentMod() === 'language') inp.focus();
  }
  function checkSpell(){
    var w = spDeck[spIdx]; if (!w) return;
    var ok = normW($('sp-input').value) === normW(w.word), msg = $('sp-msg');
    if (!spTried) LV.recordWord(w.word, w.mean, ok, w.lv);
    spTried = true;
    if (ok) {
      msg.textContent = 'Chính xác! ✓'; msg.className = 'msg-ok'; LV.addXP(1);
      setTimeout(function(){ spIdx = (spIdx + 1) % spDeck.length; showSpell(); }, 900);
    } else { msg.textContent = 'Chưa đúng. Đáp án: ' + w.word; msg.className = 'msg-bad'; }
  }
  $('sp-input').addEventListener('keydown', function(e){ if (e.key === 'Enter') checkSpell(); });
  $('sp-speak').onclick = function(){ if (spDeck[spIdx]) speak(spDeck[spIdx].word); };
  $('sp-check').onclick = checkSpell;
  $('sp-next').onclick = function(){ if (!spDeck.length) return; spIdx = (spIdx + 1) % spDeck.length; showSpell(); };

  /* ---------- Luyện nghe ---------- */
  var lsDeck = [], lsIdx = 0;
  function startListen(){ lsDeck = shuffle(catWords()); lsIdx = 0; if (lsDeck.length) showListen(false); }
  function showListen(play){
    var w = lsDeck[lsIdx];
    if (play !== false) speak(w.word);
    var box = $('ls-opts'); box.innerHTML = '';
    $('ls-msg').textContent = ''; $('ls-msg').className = 'note'; $('ls-next').hidden = true;
    var opts = shuffle(shuffle(distractorPool(w)).slice(0, 3).map(function(x){ return x.word; }).concat([w.word]));
    opts.forEach(function(o){
      var b = document.createElement('button');
      b.className = 'quiz-opt'; b.textContent = o;
      b.onclick = function(){
        var ok = o === w.word;
        Array.prototype.forEach.call(box.children, function(c){ c.disabled = true; if (c.textContent === w.word) c.classList.add('correct'); });
        if (!ok) b.classList.add('wrong'); else LV.addXP(2);
        $('ls-msg').textContent = ok ? 'Đúng rồi! “' + w.word + '” = ' + w.mean : 'Sai. Đáp án: ' + w.word + ' (' + w.mean + ')';
        $('ls-msg').className = ok ? 'msg-ok' : 'msg-bad';
        LV.recordWord(w.word, w.mean, ok, w.lv);
        $('ls-next').hidden = false;
      };
      box.appendChild(b);
    });
  }
  $('ls-speak').onclick = function(){ if (lsDeck[lsIdx]) speak(lsDeck[lsIdx].word); };
  $('ls-next').onclick = function(){ lsIdx = (lsIdx + 1) % lsDeck.length; showListen(true); };

  renderLevels(); renderCats(); startCards();
  document.addEventListener('lvthemechange', function(){ syncTheme(); state.cat = THEMECAT; renderCats(); restart(); });

  var firstShow = true;
  document.addEventListener('modshow', function(e){
    if (e.detail !== 'language') return;
    renderCats();
    if (state.mode !== 'card' && state.mode !== 'quiz') restart();
    if (firstShow) { firstShow = false; }
  });

  // để Trợ lý AI mở thẳng mục ôn tập
  window.LVLang = {
    review: function(){
      LV.show('language');
      if (window.LVVocab) window.LVVocab.show('classic');
      state.cat = reviewWords().length ? REVIEW : null;
      renderCats();
      document.querySelector('#mod-language [data-lm="card"]').click();
    },
    reviewWords: reviewWords,
    levels: D,
    words: function(){ return catWords(); },
    distractors: distractorPool,
    level: function(){ return state.lv; },
    speak: speak, shuffle: shuffle
  };
})();
