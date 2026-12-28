/* =========================================================
   LearnVerse — Chỉ huy chiến dịch lịch sử (game theo lượt)
   Bạn vào vai vị chỉ huy: ra lệnh di chuyển, tấn công, cố thủ;
   đưa ra các quyết định then chốt rồi so sánh với lịch sử thật
   và xem “nếu chọn khác thì sao”.
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, fmt = LV.fmt;
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function rnd(a, b){ return a + Math.random() * (b - a); }
  function cheb(a, b, c, d){ return Math.max(Math.abs(a - c), Math.abs(b - d)); }

  /* ---------- Địa hình & binh chủng ---------- */
  var TER = {
    '.': { n: 'Đồng bằng', cost: 1, def: 1, col: '#d5e6ad' },
    'f': { n: 'Rừng', cost: 2, def: 1.3, col: '#86b873' },
    'h': { n: 'Đồi', cost: 2, def: 1.4, col: '#d2bb84' },
    'm': { n: 'Núi', cost: 3, def: 1.7, col: '#a8977f' },
    's': { n: 'Đầm lầy', cost: 3, def: 1.1, col: '#a9cfa6' },
    'w': { n: 'Sông / biển', cost: 99, def: 1, col: '#62a9e2' },
    'c': { n: 'Thành phố / làng', cost: 1, def: 1.5, col: '#dcd5c9' },
    'x': { n: 'Đồn lũy / cứ điểm', cost: 1, def: 1.9, col: '#cdb99c' },
    'b': { n: 'Cầu / bến', cost: 1, def: 0.9, col: '#9b7a55' },
    'a': { n: 'Sân bay', cost: 1, def: 1, col: '#dedad0' },
    'l': { n: 'Bến phà', cost: 1, def: 1.2, col: '#c7b79b' }
  };
  var TYPES = {
    inf:   { n: 'Bộ binh', mv: 2, atk: 10, def: 10, rng: 1 },
    cav:   { n: 'Kỵ binh', mv: 4, atk: 11, def: 7, rng: 1 },
    arm:   { n: 'Thiết giáp', mv: 4, atk: 16, def: 13, rng: 1 },
    art:   { n: 'Pháo binh', mv: 1, atk: 14, def: 5, rng: 3 },
    arch:  { n: 'Cung thủ', mv: 2, atk: 8, def: 7, rng: 2 },
    eleph: { n: 'Voi chiến', mv: 2, atk: 16, def: 12, rng: 1 },
    naval: { n: 'Thủy quân', mv: 3, atk: 10, def: 9, rng: 1, naval: true }
  };

  /* ---------- Trạng thái ván chơi ---------- */
  var G = null, root, cv, ctx, ts = 40, ox = 0, oy = 0, hover = null, busy = false, floats = [];
  var REC = LV.store.get('war', null) || {};
  function saveRec(){ LV.store.set('war', REC); }

  var A = {
    unit: function(side, type, name, x, y, o){
      var t = TYPES[type], u = { id: G.nid++, side: side, type: type, name: name, x: x, y: y, str: 100, mor: 80, mv: t.mv, atk: t.atk, def: t.def, rng: t.rng, naval: !!t.naval, ai: 'attack', moved: false, acted: false, dug: false };
      if (o) for (var k in o) u[k] = o[k];
      u.home = { x: u.x, y: u.y };
      G.units.push(u); return u;
    },
    at: function(x, y){ for (var i = 0; i < G.units.length; i++) if (G.units[i].x === x && G.units[i].y === y) return G.units[i]; return null; },
    ter: function(x, y){ return (G.map[y] || '')[x] || 'w'; },
    setTer: function(x, y, ch){ var r = G.map[y]; G.map[y] = r.slice(0, x) + ch + r.slice(x + 1); },
    units: function(side){ return G.units.filter(function(u){ return u.side === side; }); },
    strOf: function(side){ return A.units(side).reduce(function(s, u){ return s + u.str; }, 0); },
    log: function(t, cls){ G.log.unshift({ t: t, c: cls || '', turn: G.turn }); if (G.log.length > 80) G.log.pop(); },
    spawn: function(side, type, name, x, y, o){
      var p = A.free(x, y, TYPES[type].naval); if (!p) return null;
      return A.unit(side, type, name, p.x, p.y, o);
    },
    free: function(x, y, naval){
      for (var r = 0; r < 4; r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        var X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= G.W || Y >= G.H) continue;
        var ch = A.ter(X, Y); if (naval ? ch !== 'w' : ch === 'w') continue;
        if (!A.at(X, Y)) return { x: X, y: Y };
      }
      return null;
    },
    owner: function(id){ var o = G.obj.filter(function(o){ return o.id === id; })[0]; return o ? o.owner : null; },
    hurt: function(u, n){ u.str -= n; if (u.str <= 0) kill(u, 'kiệt quệ'); },
    flag: function(k, v){ if (v !== undefined) G.flags[k] = v; return G.flags[k]; }
  };
  function kill(u, why){
    G.units = G.units.filter(function(x){ return x !== u; });
    if (u.side === 'P') G.stats.lostP++; else G.stats.lostE++;
    A.log((u.side === 'P' ? '💀 ' : '🎯 ') + u.name + ' ' + (why || 'bị tiêu diệt'), u.side === 'P' ? 'bad' : 'ok');
    if (G.sel === u) G.sel = null;
  }

  /* ---------- Di chuyển ---------- */
  function cost(u, x, y){
    var ch = A.ter(x, y);
    if (u.naval) return ch === 'w' ? 1 : 99;
    if (ch === 'w') return 99;
    var c = TER[ch].cost;
    if (u.type === 'arm' && (ch === 'f' || ch === 's' || ch === 'm')) c += 2;
    return c;
  }
  function enemyAdj(u, x, y){
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; var o = A.at(x + dx, y + dy); if (o && o.side !== u.side) return true; }
    return false;
  }
  function reach(u){
    var mv = u.mv + (u.mvMod || 0), best = {}, out = [], q = [{ x: u.x, y: u.y, r: mv }];
    best[u.x + ',' + u.y] = mv;
    while (q.length) {
      q.sort(function(a, b){ return b.r - a.r; });
      var c = q.shift();
      if (c.r <= 0 || (enemyAdj(u, c.x, c.y) && !(c.x === u.x && c.y === u.y))) continue;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        var X = c.x + dx, Y = c.y + dy; if (X < 0 || Y < 0 || X >= G.W || Y >= G.H) continue;
        var o = A.at(X, Y); if (o && o.side !== u.side) continue;
        var k = cost(u, X, Y); if (k >= 99) continue;
        var r = c.r - k; if (r < 0) { if (c.r === mv && k < 99) r = 0; else continue; } // luôn đi được ít nhất 1 ô
        var key = X + ',' + Y;
        if (best[key] === undefined || best[key] < r) { best[key] = r; q.push({ x: X, y: Y, r: r }); }
      }
    }
    for (var key2 in best) { var p = key2.split(','), X2 = +p[0], Y2 = +p[1]; if ((X2 !== u.x || Y2 !== u.y) && !A.at(X2, Y2)) out.push({ x: X2, y: Y2 }); }
    return out;
  }
  function targets(u){
    return G.units.filter(function(o){ return o.side !== u.side && cheb(u.x, u.y, o.x, o.y) <= u.rng && !(o.naval && !u.naval && u.rng === 1 && false); });
  }
  function moveTo(u, x, y){
    u.x = x; u.y = y; u.moved = true; u.dug = false;
    if (u.rng > 1 && u.type === 'art') u.acted = true; // pháo đã di chuyển thì không bắn
    updateObj();
  }
  function updateObj(){
    G.obj.forEach(function(o){ var u = A.at(o.x, o.y); if (u && u.side !== o.owner) { o.owner = u.side; A.log('🚩 ' + (u.side === 'P' ? 'Ta' : 'Địch') + ' chiếm ' + o.name, u.side === 'P' ? 'ok' : 'bad'); if (G.sc.onCapture) G.sc.onCapture(G, A, o); } });
  }

  /* ---------- Giao tranh ---------- */
  function power(u, role){ var v = (role === 'a' ? u.atk * (u.atkMod || 1) : u.def * (u.defMod || 1)) * (u.str / 100) * (0.55 + u.mor / 220); return Math.max(0.1, v); }
  function odds(a, d){ return power(a, 'a') / (power(d, 'd') * TER[A.ter(d.x, d.y)].def * (d.dug ? 1.35 : 1)); }
  function fight(a, d){
    var dist = cheb(a.x, a.y, d.x, d.y);
    var ap = power(a, 'a') * rnd(0.85, 1.15), dp = power(d, 'd') * TER[A.ter(d.x, d.y)].def * (d.dug ? 1.35 : 1) * rnd(0.85, 1.15);
    if (G.sc.combatMod) { var m = G.sc.combatMod(G, A, a, d); ap *= m.a || 1; dp *= m.d || 1; }
    var r = ap / dp, dmgD = clamp(11 * r, 2, 32) * (dist > 1 ? 0.6 : 1), dmgA = 0;
    if (dist === 1 && d.type !== 'art') dmgA = clamp(6 / r, 1, 20) * (a.counterMod || 1);
    d.str -= dmgD; d.mor = clamp(d.mor - dmgD * 0.45, 0, 100);
    a.str -= dmgA; a.mor = clamp(a.mor - dmgA * 0.3 + (r > 1 ? 2 : 0), 0, 100);
    a.acted = true; a.dug = false;
    floats.push({ x: d.x, y: d.y, t: '−' + Math.round(dmgD), c: '#e5484d', life: 1.2 });
    if (dmgA >= 1) floats.push({ x: a.x, y: a.y, t: '−' + Math.round(dmgA), c: '#e8930c', life: 1.2 });
    A.log((a.side === 'P' ? '⚔️ ' : '🔥 ') + a.name + ' đánh ' + d.name + ': −' + Math.round(dmgD) + (dmgA >= 1 ? ' / phản kích −' + Math.round(dmgA) : ''), a.side === 'P' ? '' : 'warn');
    if (a.str <= 0) kill(a, 'bị đánh bật');
    if (d.str <= 0) { kill(d); if (a.str > 0 && dist === 1 && a.type !== 'art' && cost(a, d.x, d.y) < 99 && !a.noAdvance) { a.x = d.x; a.y = d.y; updateObj(); } return; }
    if (d.mor < 12) retreat(d, a);
  }
  function retreat(d, a){
    var best = null, bd = -1;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      var X = d.x + dx, Y = d.y + dy; if (X < 0 || Y < 0 || X >= G.W || Y >= G.H || A.at(X, Y) || cost(d, X, Y) >= 99) continue;
      var dd = cheb(X, Y, a.x, a.y); if (dd > bd) { bd = dd; best = { x: X, y: Y }; }
    }
    if (best && bd > 1) { d.x = best.x; d.y = best.y; d.mor += 10; A.log('🏳️ ' + d.name + ' tan rã, rút lui', d.side === 'P' ? 'bad' : 'ok'); updateObj(); }
    else kill(d, 'bị bao vây, đầu hàng');
  }

  /* ---------- AI đối phương ---------- */
  function nearest(u, list){ var b = null, bd = 1e9; list.forEach(function(o){ var d = cheb(u.x, u.y, o.x, o.y); if (d < bd) { bd = d; b = o; } }); return b; }
  function bestTarget(u){
    var t = targets(u); if (!t.length) return null;
    t.sort(function(p, q){ return odds(u, q) - odds(u, p); });
    return t[0];
  }
  function aiUnit(u){
    if (!G.units.includes(u) || u.stuck) { if (u.stuck && G.units.includes(u)) { var t0 = bestTarget(u); if (t0) fight(u, t0); } return; }
    var mode = typeof u.ai === 'function' ? u.ai(G, A, u) : u.ai;
    if (G.sc.aiMode) mode = G.sc.aiMode(G, A, u, mode) || mode;
    var foes = A.units(u.side === 'E' ? 'P' : 'E');
    if (mode === 'hold' || mode === 'static') {
      var t = bestTarget(u);
      if (t && (mode === 'hold' ? odds(u, t) > 0.75 : true)) fight(u, t); else u.dug = true;
      return;
    }
    var goal = null;
    if (mode === 'goal' && u.goal) goal = u.goal;
    else if (mode === 'guard') { var nf = nearest(u, foes); if (nf && cheb(nf.x, nf.y, u.home.x, u.home.y) <= (u.radius || 2)) goal = nf; else goal = u.home; }
    else { var tgt = G.sc.aiTarget ? G.sc.aiTarget(G, A, u) : null; goal = tgt || nearest(u, foes); }
    var t1 = bestTarget(u);
    if (t1 && (u.type === 'art' || u.type === 'arch' || odds(u, t1) > 0.6 || mode === 'attack')) { fight(u, t1); return; }
    if (!goal) { u.dug = true; return; }
    var opts = reach(u), cur = cheb(u.x, u.y, goal.x, goal.y), pick = null, ps = cur * 10 - TER[A.ter(u.x, u.y)].def * 2;
    opts.forEach(function(p){
      var d = cheb(p.x, p.y, goal.x, goal.y), sc = d * 10 - TER[A.ter(p.x, p.y)].def * 2;
      if (u.type === 'art') { var inR = foes.some(function(f){ return cheb(p.x, p.y, f.x, f.y) <= u.rng; }); if (inR) sc -= 15; if (foes.some(function(f){ return cheb(p.x, p.y, f.x, f.y) <= 1; })) sc += 30; }
      if (sc < ps) { ps = sc; pick = p; }
    });
    if (pick) moveTo(u, pick.x, pick.y);
    var t2 = bestTarget(u);
    if (t2 && !u.acted && (odds(u, t2) > 0.5 || mode === 'attack' || u.rng > 1)) fight(u, t2);
    else if (!pick) u.dug = true;
  }

  /* ---------- Lượt chơi ---------- */
  function endTurn(){
    if (busy || !G || G.over) return;
    busy = true; G.sel = null;
    var list = A.units('E').slice().sort(function(a, b){ return (a.type === 'art' ? 0 : 1) - (b.type === 'art' ? 0 : 1); });
    var i = 0;
    (function step(){
      if (!G || G.over) { busy = false; return; }
      if (i >= list.length) return upkeep();
      aiUnit(list[i++]); draw();
      setTimeout(step, 110);
    })();
  }
  function upkeep(){
    G.units.forEach(function(u){
      if (!u.moved && !u.acted) { u.mor = clamp(u.mor + 4, 0, 95); if (u.dug) u.str = Math.min(u.maxStr || 100, u.str + 1); }
      u.moved = u.acted = false;
    });
    if (G.sc.upkeep) G.sc.upkeep(G, A);
    G.units.slice().forEach(function(u){ if (u.str <= 0) kill(u, 'kiệt quệ vì thiếu tiếp tế'); });
    var r = G.sc.check(G, A, false);
    if (r) return finish(r);
    G.turn++;
    if (G.turn > G.sc.turns) return finish(G.sc.check(G, A, true) || { res: 'lose', text: 'Hết thời gian mà chưa đạt mục tiêu.' });
    A.log('— Lượt ' + G.turn + ': ' + label() + ' —', 'turn');
    busy = false;
    runEvents();
    render();
  }
  function label(){ return G.sc.label ? G.sc.label(G.turn) : 'Lượt ' + G.turn; }
  function runEvents(){
    var evs = (G.sc.events || []).filter(function(e){ return e.t === G.turn && (!e.when || e.when(G, A)) && !G.seen[e.id]; });
    (function next(){
      var e = evs.shift(); if (!e) { render(); return; }
      G.seen[e.id] = true;
      if (!e.choices) { if (e.fx) e.fx(G, A); A.log('📣 ' + e.title, 'ev'); modal(e, null, next); return; }
      modal(e, function(i){ var ch = e.choices[i]; G.choices.push({ e: e, pick: i }); if (ch.fx) ch.fx(G, A); A.log('🧭 Quyết định: ' + ch.label, 'ev'); render(); }, next);
    })();
  }

  /* ---------- Hộp thoại sự kiện / quyết định ---------- */
  function modal(e, onPick, done){
    busy = true;
    var bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal modal-wide war-modal"><div class="wm-head"><span>' + (e.icon || '📜') + '</span><div><small>' + esc(label()) + '</small><h3>' + esc(e.title) + '</h3></div></div><div class="wm-text">' + e.text + '</div>' +
      (e.choices ? '<div class="wm-choices">' + e.choices.map(function(c, i){ return '<button class="wm-ch" data-i="' + i + '"' + (c.hist ? ' data-h="1"' : '') + '><b>' + esc(c.label) + '</b><span>' + esc(c.desc || '') + '</span></button>'; }).join('') + '</div><p class="note">💭 Hãy suy nghĩ như vị chỉ huy thật. Cuối trận bạn sẽ biết lịch sử đã chọn gì và điều gì xảy ra nếu chọn khác.</p>'
        : '<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-primary" id="wm-ok">Tiếp tục</button></div>') + '</div>';
    LV_HOST().appendChild(bg);
    function close(){ bg.parentNode.removeChild(bg); busy = false; draw(); done && done(); }
    if (e.choices) bg.querySelectorAll('.wm-ch').forEach(function(b){ b.onclick = function(){ onPick(+b.getAttribute('data-i')); close(); }; });
    else bg.querySelector('#wm-ok').onclick = close;
  }

  /* ---------- Kết thúc & so sánh lịch sử ---------- */
  function finish(r){
    G.over = true; busy = false;
    var sc = G.sc, win = r.res === 'win';
    var rec = REC[sc.id + (G.sideKey || '')] || {}; rec.plays = (rec.plays || 0) + 1; if (win) rec.wins = (rec.wins || 0) + 1; REC[sc.id + (G.sideKey || '')] = rec; saveRec();
    LV.addXP(win ? 40 : 15, win ? 'Chiến thắng ' + sc.short : 'Hoàn thành chiến dịch');
    LV.track('war_end', { sc: sc.id, res: r.res }); LV.recordAnswer('hist', sc.name, win);
    var h = '<div class="war-end ' + (win ? 'ok' : r.res === 'draw' ? 'mid' : 'bad') + '"><div class="we-ico">' + (win ? '🏆' : r.res === 'draw' ? '⚖️' : '🏳️') + '</div><div><h3>' + (win ? 'Chiến thắng!' : r.res === 'draw' ? 'Kết quả hòa / thành công một phần' : 'Thất bại') + '</h3><p>' + r.text + '</p>' +
      '<p class="note">Lượt ' + Math.min(G.turn, sc.turns) + '/' + sc.turns + ' · Ta mất ' + G.stats.lostP + ' đơn vị · Tiêu diệt ' + G.stats.lostE + ' đơn vị địch</p></div></div>';
    h += '<div class="panel"><div class="panel-title">🧭 Các quyết định của bạn so với lịch sử</div>' + (G.choices.length ? G.choices.map(function(c){
      var e = c.e, mine = e.choices[c.pick], histI = e.choices.findIndex(function(x){ return x.hist; }), same = histI === c.pick;
      return '<div class="dec-row"><b>' + esc(e.title) + '</b><div class="dec-grid"><div class="' + (same ? 'same' : 'diff') + '"><small>Bạn chọn</small><p><b>' + esc(mine.label) + '</b></p><p>' + (mine.res || '') + '</p></div>' +
        (same ? '<div class="alt"><small>❓ Nếu chọn khác thì sao?</small>' + e.choices.filter(function(x, i){ return i !== c.pick; }).map(function(x){ return '<p><b>' + esc(x.label) + ':</b> ' + (x.res || '') + '</p>'; }).join('') + '</div>'
              : '<div class="hist"><small>📜 Lịch sử đã chọn</small><p><b>' + esc(e.choices[histI].label) + '</b></p><p>' + (e.choices[histI].res || '') + '</p></div>') + '</div></div>';
    }).join('') : '<p class="note">Không có quyết định nào.</p>') + '</div>';
    h += '<div class="panel hist-box"><div class="panel-title">📜 Lịch sử thật đã diễn ra thế nào?</div>' + sc.history + '</div>';
    h += '<div class="row" style="gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn btn-ghost" id="we-list">← Chọn chiến dịch khác</button><button class="btn btn-primary" id="we-again">↻ Chơi lại & thử lựa chọn khác</button><button class="btn btn-soft" id="we-ai">🤖 Hỏi AI về trận này</button></div>';
    $('war-side').innerHTML = ''; $('war-end').innerHTML = h; $('war-end').hidden = false; $('war-play').hidden = true;
    window.scrollTo(0, 0);
    $('we-list').onclick = list; $('we-again').onclick = function(){ start(sc, G.sideKey); };
    $('we-ai').onclick = function(){ LV.show('ai'); if (window.LVAI) LVAI.ask('Phân tích trận ' + sc.name + ': nguyên nhân thắng/thua và bài học lịch sử.'); };
  }

  /* =========================================================
     KỊCH BẢN
     ========================================================= */
  var SC = [];

  /* ---------- 1. Bạch Đằng 938 ---------- */
  SC.push({ id: 'bachdang', short: 'Bạch Đằng 938', name: 'Trận Bạch Đằng năm 938', era: 'Việt Nam · Thế kỉ X', icon: '🌊', diff: 2,
    role: 'Ngô Quyền', desc: 'Quân Nam Hán do Hoằng Thao chỉ huy kéo thủy quân vào sông Bạch Đằng. Bạn có dám dùng kế cắm cọc và nhử địch?',
    colors: { P: '#c8102e', E: '#5b4bb7' }, flags: { P: '🔴', E: '🟣' }, turns: 10,
    label: function(t){ return 'Giờ thứ ' + t + (t < 6 ? ' · 🌊 Triều đang lên' : ' · 🏝️ Triều rút') ; },
    map: ['hhhff..fhhh.ff..', 'hf..f.ff..ff.f..', 'sssss.ssss.sssss', 'wwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwww', 'sssss.sssss.ssss', 'f.ff..fhh..f..f.', 'hhff.hh..ffhh.hh'],
    obj: [],
    goal: 'Tiêu diệt ≥ 70% sức mạnh thủy quân Nam Hán trong 10 giờ và không để thuyền địch tiến tới thượng nguồn (2 cột bên trái).',
    setup: function(G, A){
      A.unit('P', 'naval', 'Thuyền nhẹ 1', 10, 4, { str: 70, mv: 4 }); A.unit('P', 'naval', 'Thuyền nhẹ 2', 10, 5, { str: 70, mv: 4 });
      A.unit('P', 'naval', 'Thủy quân chủ lực', 2, 4, { atk: 12 }); A.unit('P', 'naval', 'Thủy quân Dương Tam Kha', 2, 5, { atk: 12 });
      A.unit('P', 'arch', 'Cung thủ bờ Bắc', 6, 2, { atk: 6 }); A.unit('P', 'arch', 'Cung thủ bờ Bắc 2', 8, 2, { atk: 6 }); A.unit('P', 'arch', 'Cung thủ bờ Nam', 6, 7, { atk: 6 }); A.unit('P', 'arch', 'Cung thủ bờ Nam 2', 8, 7, { atk: 6 });
      A.unit('P', 'inf', 'Bộ binh phục kích', 5, 1); A.unit('P', 'inf', 'Bộ binh phục kích 2', 7, 8);
      [[13, 3], [14, 4], [13, 5], [14, 6], [15, 3], [15, 5], [15, 4], [15, 6]].forEach(function(p, i){ A.unit('E', 'naval', 'Chiến thuyền Nam Hán ' + (i + 1), p[0], p[1], { atk: 14, def: 13, mv: 2, ai: 'hold' }); });
      G.flags.init = A.strOf('E');
    },
    events: [
      { t: 1, id: 'coc', icon: '🪵', title: 'Kế sách: cắm cọc ở lòng sông?', text: 'Thám báo báo tin: thủy quân Nam Hán đông và thuyền lớn hơn quân ta. Sông Bạch Đằng có <b>thủy triều lên xuống</b> rất mạnh. Một tướng đề xuất: <b>đẽo gỗ nhọn, bịt sắt, cắm ngầm</b> dưới lòng sông đoạn giữa. Khi triều lên, cọc chìm, thuyền địch vẫn qua được; khi triều rút…',
        choices: [
          { label: 'Cắm cọc ngầm ở lòng sông', desc: 'Mất công sức nhưng có thể biến dòng sông thành cái bẫy.', hist: true, fx: function(G, A){ G.flags.stakes = true; },
            res: 'Bãi cọc ngầm giữa sông (vùng có chấm đen trên bản đồ) sẽ đâm thủng thuyền địch khi nước rút. Đây chính là mưu kế thiên tài giúp Ngô Quyền thắng một đạo thủy quân mạnh hơn.' },
          { label: 'Không cắm cọc, đánh trực diện', desc: 'Dồn sức cho thủy quân đánh thẳng.', fx: function(G, A){ G.flags.stakes = false; },
            res: 'Không có bãi cọc, thủy quân ta nhỏ hơn phải đối đầu thuyền lớn của Nam Hán — rất dễ thua. Lịch sử cho thấy chính địa hình và thủy triều mới là “vũ khí” quyết định.' } ] },
      { t: 2, id: 'nhu', icon: '🎣', title: 'Nhử địch vào trận địa?', text: 'Triều đang lên. Đoàn thuyền Hoằng Thao đã đến cửa sông nhưng còn dè dặt. Có nên cho <b>thuyền nhẹ ra khiêu chiến rồi giả thua</b>, dụ địch đuổi theo vào sâu trong sông?',
        choices: [
          { label: 'Cho thuyền nhẹ khiêu chiến, giả thua', desc: 'Địch hăng máu đuổi theo vượt qua bãi cọc.', hist: true, fx: function(G, A){ G.flags.lure = true; A.units('E').forEach(function(u){ u.ai = 'attack'; }); },
            res: 'Hoằng Thao trẻ tuổi, kiêu ngạo, đã dốc thuyền đuổi theo — lọt vào trận địa cọc đúng lúc triều bắt đầu rút. Hãy giữ thuyền nhẹ trong bãi cọc đến giờ thứ 6!' },
          { label: 'Chờ địch tự tiến vào', desc: 'Không mạo hiểm thuyền nhẹ.', fx: function(G, A){ G.flags.lure = false; },
            res: 'Địch thận trọng đứng ở cửa sông. Khi triều rút, thuyền giặc không nằm trên bãi cọc nên kế hoạch mất tác dụng — cơ hội vàng bị bỏ lỡ.' } ] },
      { t: 6, id: 'trieu', icon: '🏝️', title: 'Nước triều rút!', text: 'Mực nước sông hạ nhanh. Ta lệnh cho toàn quân <b>phản công từ ba phía</b>: thủy quân từ thượng nguồn đánh xuống, cung thủ và bộ binh hai bên bờ đánh ra.',
        fx: function(G, A){
          var hit = 0;
          A.units('E').forEach(function(u){
            u.mor = clamp(u.mor - 15, 0, 100);
            if (G.flags.stakes && u.naval && u.x >= 4 && u.x <= 9) { u.str -= 50; u.mor = clamp(u.mor - 30, 0, 100); u.mv = 0; u.stuck = true; hit++; }
          });
          A.units('E').filter(function(u){ return u.str <= 0; }).forEach(function(u){ kill(u, 'đâm phải cọc, vỡ tan'); });
          A.units('E').forEach(function(u){ u.ai = 'attack'; });
          A.log(hit ? '🪵 ' + hit + ' chiến thuyền địch mắc cọc, vỡ đắm!' : '🌊 Không thuyền địch nào mắc cọc.', hit ? 'ok' : 'warn');
        } }
    ],
    aiMode: function(G, A, u, m){ if (G.turn < 6 && !G.flags.lure) return 'hold'; return m; },
    aiTarget: function(G, A, u){ var ps = A.units('P').filter(function(p){ return p.naval; }); var b = null, bd = 99; ps.forEach(function(p){ var d = Math.abs(p.x - u.x) + Math.abs(p.y - u.y); if (d < bd) { bd = d; b = p; } }); return b || { x: 0, y: u.y }; },
    check: function(G, A, final){
      if (A.units('E').some(function(u){ return u.x <= 1; })) return { res: 'lose', text: 'Thủy quân Nam Hán đã vượt qua trận địa, tiến sâu vào nội địa.' };
      if (!A.units('P').some(function(u){ return u.naval; })) return { res: 'lose', text: 'Toàn bộ thủy quân ta đã bị đánh chìm.' };
      var left = A.strOf('E') / G.flags.init;
      if (left <= 0.3) return { res: 'win', text: 'Đạo thủy quân Nam Hán bị tiêu diệt gần hết. Như lịch sử: Hoằng Thao tử trận, nhà Nam Hán từ bỏ mộng xâm lược!' };
      if (final) return left <= 0.55 ? { res: 'draw', text: 'Địch bị thiệt hại nặng và rút lui, nhưng chưa phải chiến thắng vang dội.' } : { res: 'lose', text: 'Thủy quân địch còn mạnh, ta không giữ được thế chủ động.' };
      return null;
    },
    history: '<p>Cuối năm <b>938</b>, Ngô Quyền cho đóng cọc gỗ đầu bịt sắt ở cửa sông Bạch Đằng. Lúc triều lên, ông cho thuyền nhẹ ra khiêu chiến rồi giả thua. <b>Hoằng Thao</b> đuổi theo vượt qua bãi cọc. Khi nước triều rút, quân ta đánh quật lại, thuyền giặc va vào cọc vỡ tan; Hoằng Thao tử trận.</p><p>Chiến thắng <b>chấm dứt hơn một nghìn năm Bắc thuộc</b>. Năm 939 Ngô Quyền xưng vương, đóng đô ở Cổ Loa. Kế cắm cọc về sau còn được nhà Trần dùng lại trong trận Bạch Đằng năm 1288.</p>'
  });

  /* ---------- 2. Quang Trung 1789 ---------- */
  SC.push({ id: 'quangtrung', short: 'Ngọc Hồi – Đống Đa', name: 'Quang Trung đại phá quân Thanh (Tết Kỷ Dậu 1789)', era: 'Việt Nam · Thế kỉ XVIII', icon: '🐘', diff: 3,
    role: 'Hoàng đế Quang Trung', desc: '29 vạn quân Thanh đã chiếm Thăng Long. Hành quân thần tốc, đánh vào dịp Tết hay chờ đợi?',
    colors: { P: '#d62828', E: '#1d5fa8' }, flags: { P: '🔴', E: '🔵' }, turns: 8,
    label: function(t){ return ['Đêm 30 Tết', 'Mùng 1 Tết', 'Mùng 2 Tết', 'Đêm mùng 3', 'Mùng 4 Tết', 'Rạng sáng mùng 5', 'Trưa mùng 5', 'Chiều mùng 5'][t - 1] || 'Mùng 6'; },
    map: ['ffff..cccc..ffff', 'f.....c..c.....f', '..x.......ss....', '..........s.....', 'ss.....x....ss..', 's...............', '......x.........', 'ff............ff', 'hhf..........fhh', 'hhhh........hhhh'],
    obj: [{ id: 'hh', name: 'Đồn Hà Hồi', x: 6, y: 6, owner: 'E' }, { id: 'nh', name: 'Đồn Ngọc Hồi', x: 7, y: 4, owner: 'E' }, { id: 'kt', name: 'Đồn Khương Thượng (Đống Đa)', x: 2, y: 2, owner: 'E' }, { id: 'tl', name: 'Thăng Long', x: 7, y: 0, owner: 'E' }],
    goal: 'Giải phóng Thăng Long trước chiều mùng 5 Tết (8 lượt).',
    setup: function(G, A){
      [[5, 9], [6, 9], [9, 9], [10, 9]].forEach(function(p, i){ A.unit('P', 'inf', 'Đạo quân Tây Sơn ' + (i + 1), p[0], p[1]); });
      A.unit('P', 'eleph', 'Voi chiến 1', 7, 8); A.unit('P', 'eleph', 'Voi chiến 2', 8, 8); A.unit('P', 'art', 'Hỏa hổ', 8, 9, { rng: 2 });
      A.unit('P', 'inf', 'Đô đốc Long', 1, 7); A.unit('P', 'cav', 'Kỵ binh Đô đốc Long', 2, 7);
      A.unit('E', 'inf', 'Quân Thanh ở Hà Hồi', 6, 6, { ai: 'hold', dug: true, str: 70 });
      A.unit('E', 'inf', 'Quân Thanh ở Ngọc Hồi', 7, 4, { ai: 'hold', dug: true }); A.unit('E', 'art', 'Pháo Ngọc Hồi', 8, 3, { ai: 'hold' }); A.unit('E', 'inf', 'Quân Thanh tiền tiêu', 6, 4, { ai: 'guard', radius: 2 });
      A.unit('E', 'inf', 'Sầm Nghi Đống', 2, 2, { ai: 'hold', dug: true }); A.unit('E', 'inf', 'Quân Khương Thượng', 3, 3, { ai: 'guard', radius: 2 });
      A.unit('E', 'inf', 'Tôn Sĩ Nghị', 7, 0, { ai: 'hold', dug: true }); A.unit('E', 'cav', 'Kỵ binh Thanh', 8, 1, { ai: 'guard', radius: 3 });
    },
    events: [
      { t: 1, id: 'tet', icon: '🧧', title: 'Đánh vào dịp Tết?', text: 'Quân ta đã tập kết ở Tam Điệp. Quân Thanh chiếm Thăng Long đang <b>mải ăn Tết, chủ quan</b>. Các tướng hỏi: nên cho quân ăn Tết sớm rồi <b>hành quân thần tốc đánh ngay đêm 30</b>, hay đợi qua Tết chuẩn bị chu đáo hơn?',
        choices: [
          { label: 'Ăn Tết sớm, đánh ngay đêm 30 Tết', desc: '“Mùng 7 vào Thăng Long mở tiệc ăn mừng”.', hist: true, fx: function(G, A){ G.flags.surprise = true; A.units('E').forEach(function(u){ u.mor -= 30; u.defMod = 0.75; }); },
            res: 'Yếu tố <b>bất ngờ</b> làm quân Thanh hoảng loạn, tinh thần sụt giảm, phòng thủ lỏng lẻo trong những ngày đầu.' },
          { label: 'Đợi qua Tết, chuẩn bị kĩ', desc: 'An toàn hơn, nhưng địch cũng có thời gian.', fx: function(G, A){ G.flags.surprise = false; A.spawn('E', 'inf', 'Viện binh Thanh', 7, 2, { ai: 'guard', radius: 3 }); A.spawn('E', 'inf', 'Viện binh Thanh 2', 5, 1, { ai: 'guard', radius: 3 }); A.units('E').forEach(function(u){ u.mor = 90; }); },
            res: 'Quân Thanh được tăng viện, củng cố đồn lũy và tinh thần ổn định — trận đánh sẽ kéo dài, tốn xương máu hơn nhiều.' } ] },
      { t: 6, id: 'mocrom', icon: '🛡️', title: 'Tấn công đồn Ngọc Hồi', text: 'Đồn Ngọc Hồi có <b>đại bác và hỏa khí</b>, chông sắt dày đặc. Có nên cho quân dùng <b>những tấm ván ghép, bọc rơm ướt</b> làm lá chắn, theo sau là voi chiến, tiến sát đồn?',
        choices: [
          { label: 'Dùng ván bọc rơm ướt & voi chiến', desc: 'Che chắn trước súng hỏa mai, phá đồn.', hist: true, fx: function(G, A){ A.units('P').forEach(function(u){ u.defMod = 1.5; if (u.type === 'eleph') u.atkMod = 1.4; }); },
            res: 'Lá chắn rơm ướt giúp quân ta áp sát đồn mà ít thương vong; voi chiến dày xéo trận địa — đồn Ngọc Hồi vỡ ngay buổi sáng mùng 5.' },
          { label: 'Xung phong trực diện', desc: 'Dựa vào số đông và khí thế.', fx: function(){},
            res: 'Không có lá chắn, quân ta hứng trọn hỏa lực, thương vong lớn trước khi tới được chân đồn.' } ] }
    ],
    check: function(G, A, final){
      if (A.owner('tl') === 'P') return { res: 'win', text: G.turn <= 7 ? 'Thăng Long được giải phóng đúng như lịch sử: trưa mùng 5 Tết vua Quang Trung tiến vào kinh thành, chiến bào sạm đen khói súng!' : 'Thăng Long được giải phóng!' };
      if (!A.units('P').length) return { res: 'lose', text: 'Quân Tây Sơn bị đánh bại.' };
      if (final) return A.owner('nh') === 'P' ? { res: 'draw', text: 'Ta phá được Ngọc Hồi nhưng chưa vào được Thăng Long.' } : { res: 'lose', text: 'Không phá được tuyến phòng thủ của quân Thanh.' };
      return null;
    },
    history: '<p>Cuối năm 1788, Nguyễn Huệ lên ngôi hoàng đế (hiệu <b>Quang Trung</b>), tiến quân ra Bắc. Ông cho quân <b>ăn Tết sớm</b>, hẹn mùng 7 vào Thăng Long ăn mừng.</p><p>Đêm 30 Tết, quân Tây Sơn vượt sông Gián Khẩu; đêm mùng 3 vây đồn <b>Hà Hồi</b>, quân địch đầu hàng. Rạng sáng mùng 5, quân ta dùng <b>ván ghép bọc rơm ướt</b> che chắn, tấn công đồn <b>Ngọc Hồi</b>; cùng lúc cánh quân Đô đốc Long đánh <b>Khương Thượng (Đống Đa)</b>, Sầm Nghi Đống thắt cổ tự tử. <b>Trưa mùng 5</b>, Quang Trung tiến vào Thăng Long. Tôn Sĩ Nghị hoảng hốt bỏ chạy qua cầu phao sông Hồng.</p>'
  });

  /* ---------- 3. Waterloo 1815 ---------- */
  SC.push({ id: 'waterloo', short: 'Waterloo 1815', name: 'Trận Waterloo (18/6/1815)', era: 'Thế giới · Châu Âu thế kỉ XIX', icon: '🎖️', diff: 4,
    role: 'Hoàng đế Napoléon', desc: 'Quân Anh – Đồng minh của Wellington cố thủ trên sườn đồi, quân Phổ đang kéo đến. Quyết đánh thế nào?',
    colors: { P: '#1f3f99', E: '#c0262d' }, flags: { P: '🇫🇷', E: '🇬🇧' }, turns: 10,
    label: function(t){ return (10 + t) + ':30 ngày 18/6/1815'; },
    map: ['ffff....c.....ff', 'f..hhhhhhhhhh..f', '...............f', '..x.....x.......', '................', '................', '..............ff', 'ff.....hhh.....f', 'f..............f', 'fff....c.....fff'],
    obj: [{ id: 'hg', name: 'Hougoumont', x: 2, y: 3, owner: 'E' }, { id: 'lhs', name: 'La Haye Sainte', x: 8, y: 3, owner: 'E' }, { id: 'msj', name: 'Mont-Saint-Jean', x: 8, y: 0, owner: 'E' }],
    goal: 'Chiếm Mont-Saint-Jean hoặc tiêu diệt ≥ 60% quân Anh – Đồng minh trong 10 lượt.',
    setup: function(G, A){
      [[3, 7], [5, 7], [7, 8], [9, 8], [11, 7], [13, 7]].forEach(function(p, i){ A.unit('P', 'inf', 'Quân đoàn ' + ['I', 'II', 'VI', 'I-b', 'II-b', 'VI-b'][i], p[0], p[1]); });
      A.unit('P', 'cav', 'Kỵ binh Ney', 6, 8, { atk: 13 }); A.unit('P', 'cav', 'Kỵ binh thiết giáp', 10, 8, { atk: 13 });
      A.unit('P', 'art', 'Đại pháo đội', 8, 7); A.unit('P', 'art', 'Pháo binh II', 4, 8);
      G.flags.guard = A.unit('P', 'inf', 'Cận vệ Hoàng gia', 8, 9, { atk: 16, def: 15, mor: 95, locked: true });
      [[4, 1], [6, 1], [8, 1], [10, 1], [12, 1]].forEach(function(p, i){ A.unit('E', 'inf', 'Sư đoàn Anh ' + (i + 1), p[0], p[1], { ai: 'hold', dug: true, def: 12, mor: 90 }); });
      A.unit('E', 'inf', 'Đồn Hougoumont', 2, 3, { ai: 'hold', dug: true, def: 12 }); A.unit('E', 'inf', 'Đồn La Haye Sainte', 8, 3, { ai: 'hold', dug: true });
      A.unit('E', 'cav', 'Kỵ binh Uxbridge', 10, 0, { ai: 'guard', radius: 3 }); A.unit('E', 'art', 'Pháo binh Anh', 7, 1, { ai: 'hold' }); A.unit('E', 'inf', 'Wellington & quân dự bị', 8, 0, { ai: 'hold', dug: true, def: 12 }); A.unit('E', 'inf', 'Quân Brunswick', 13, 1, { ai: 'guard', radius: 2 }); A.unit('E', 'inf', 'Quân Hà Lan – Bỉ', 3, 1, { ai: 'guard', radius: 2 });
      G.flags.initE = A.strOf('E'); G.flags.prussT = 5;
    },
    events: [
      { t: 1, id: 'mud', icon: '🌧️', title: 'Mặt đất lầy lội sau cơn mưa', text: 'Cả đêm qua mưa lớn. Đất lầy làm đại bác khó di chuyển, đạn pháo cắm xuống bùn không nảy. Nên <b>đánh ngay từ sáng sớm</b> hay <b>chờ đất khô</b> đến gần trưa?',
        choices: [
          { label: 'Chờ đất khô (đánh lúc gần trưa)', desc: 'Pháo binh phát huy hết sức mạnh.', hist: true, fx: function(G){ G.flags.prussT = 5; },
            res: 'Pháo binh mạnh hơn, nhưng mất vài giờ quý giá — quân Phổ có thêm thời gian hành quân tới chiến trường (đến ở lượt 5).' },
          { label: 'Đánh ngay khi trời sáng', desc: 'Tranh thủ thời gian trước khi quân Phổ đến.', fx: function(G, A){ G.flags.prussT = 7; A.units('P').forEach(function(u){ if (u.type === 'art') u.atkMod = 0.7; if (u.type === 'cav') u.mvMod = -1; }); G.flags.mudUntil = 4; },
            res: 'Pháo yếu đi và kỵ binh chậm trong bùn ở 3 lượt đầu, nhưng quân Phổ chỉ đến ở lượt 7. Nhiều sử gia cho rằng đánh sớm có thể đã đổi kết cục!' } ] },
      { t: 3, id: 'grouchy', icon: '📯', title: 'Thống chế Grouchy nghe tiếng súng', text: 'Grouchy cùng <b>33.000 quân</b> đang truy đuổi quân Phổ ở Wavre. Tướng Gérard khuyên ông <b>“hành quân về phía tiếng súng”</b>. Lệnh của bạn cho Grouchy là gì?',
        choices: [
          { label: 'Tiếp tục truy đuổi quân Phổ ở Wavre', desc: 'Làm đúng mệnh lệnh ban đầu.', hist: true, fx: function(){},
            res: 'Grouchy bị một quân đoàn Phổ nhỏ giữ chân ở Wavre, trong khi phần lớn quân Phổ đã đến Waterloo.' },
          { label: 'Quay về chiến trường Waterloo', desc: 'Hành quân về phía tiếng súng.', fx: function(G){ G.flags.grouchy = true; G.flags.prussT += 1; },
            res: 'Viện binh Grouchy tới sườn đông và chặn bớt quân Phổ — một trong những “nếu như” nổi tiếng nhất lịch sử quân sự.' } ] },
      { t: 5, id: 'prus', icon: '⚫', when: function(G){ return G.flags.prussT === 5; }, title: 'Quân Phổ xuất hiện ở sườn đông!', text: 'Quân đoàn IV Phổ của Bülow tiến vào làng Plancenoit, đánh vào sườn phải quân Pháp.', fx: function(G, A){ prussians(G, A); } },
      { t: 6, id: 'prus6', icon: '⚫', when: function(G){ return G.flags.prussT === 6; }, title: 'Quân Phổ xuất hiện ở sườn đông!', text: 'Quân Phổ đến muộn hơn, nhưng vẫn kịp tham chiến.', fx: function(G, A){ prussians(G, A); } },
      { t: 6, id: 'grou6', icon: '🇫🇷', when: function(G){ return G.flags.grouchy; }, title: 'Grouchy đã đến!', text: 'Hai sư đoàn của Grouchy xuất hiện ở sườn đông, chặn đánh quân Phổ.', fx: function(G, A){ A.spawn('P', 'inf', 'Quân Grouchy 1', 15, 5); A.spawn('P', 'inf', 'Quân Grouchy 2', 15, 7); } },
      { t: 7, id: 'prus7', icon: '⚫', when: function(G){ return G.flags.prussT === 7; }, title: 'Quân Phổ xuất hiện ở sườn đông!', text: 'Quân Phổ đến muộn — quân Pháp đã có nhiều thời gian hơn.', fx: function(G, A){ prussians(G, A); } },
      { t: 8, id: 'guard', icon: '🦅', title: 'Tung Cận vệ Hoàng gia?', text: 'Trời đã về chiều. Đội <b>Cận vệ Hoàng gia</b> — lực lượng tinh nhuệ nhất, chưa từng thua — đang chờ lệnh. Tung vào đánh quyết định, hay giữ lại để bảo toàn quân đội?',
        choices: [
          { label: 'Tung Cận vệ vào trận', desc: 'Đòn quyết định cuối cùng.', hist: true, fx: function(G){ if (G.flags.guard) G.flags.guard.locked = false; },
            res: 'Cận vệ tiến lên sườn đồi và bị bộ binh Anh nấp sau đỉnh đồi bắn trả dữ dội. Khi nghe tiếng hô “Cận vệ rút lui!”, cả quân Pháp tan vỡ.' },
          { label: 'Giữ Cận vệ làm hậu bị', desc: 'Bảo toàn lực lượng để rút lui có trật tự.', fx: function(G){ G.flags.keepGuard = true; },
            res: 'Không có đòn quyết định, trận đánh khó thắng, nhưng quân Pháp có thể rút lui có trật tự thay vì tan rã.' } ] }
    ],
    aiTarget: function(G, A, u){ return null; },
    upkeep: function(G, A){ if (G.flags.mudUntil && G.turn >= G.flags.mudUntil) { A.units('P').forEach(function(u){ if (u.type === 'art') u.atkMod = 1; if (u.type === 'cav') u.mvMod = 0; }); G.flags.mudUntil = 0; } },
    check: function(G, A, final){
      var e = A.strOf('E') / G.flags.initE;
      if (A.owner('msj') === 'P' || e <= 0.3) return { res: 'win', text: 'Quân Anh – Đồng minh bị đánh bật khỏi Mont-Saint-Jean. Bạn đã thay đổi lịch sử: con đường tới Brussels rộng mở!' };
      if (A.strOf('P') < 300) return { res: 'lose', text: 'Quân Pháp tan rã — giống như lịch sử tối 18/6/1815.' };
      if (final) return (A.owner('lhs') === 'P' || G.flags.keepGuard) ? { res: 'draw', text: 'Không thắng được, nhưng quân Pháp còn giữ được đội hình' + (G.flags.keepGuard ? ' nhờ Cận vệ hậu bị' : '') + '.' } : { res: 'lose', text: 'Không phá được phòng tuyến của Wellington trước khi trời tối.' };
      return null;
    },
    history: '<p>Sáng 18/6/1815, vì đất lầy sau mưa, Napoléon <b>hoãn tấn công đến khoảng 11 giờ 30</b>. Quân Pháp đánh Hougoumont và La Haye Sainte (chiếm được lúc khoảng 18 giờ) nhưng không phá được phòng tuyến trên sườn đồi Mont-Saint-Jean.</p><p>Từ khoảng 16 giờ 30, <b>quân Phổ của Blücher</b> lần lượt tới đánh vào sườn phải quân Pháp ở Plancenoit. Thống chế <b>Grouchy</b> vẫn mải truy đuổi quân Phổ ở Wavre. Khoảng 19 giờ 30, <b>Cận vệ Hoàng gia</b> tấn công và bị đẩy lùi; quân Pháp tan rã. Napoléon thoái vị lần thứ hai, bị đày ra đảo Saint Helena — chấm dứt thời kì “Trăm ngày”.</p>'
  });
  function prussians(G, A){ [[15, 3], [15, 5], [15, 7], [14, 8]].forEach(function(p, i){ A.spawn('E', i === 3 ? 'cav' : 'inf', 'Quân Phổ ' + (i + 1), p[0], p[1], { ai: 'attack' }); }); }

  /* ---------- 4. Stalingrad 1942–1943 (chọn phe) ---------- */
  var STAL_MAP = ['..........ccc.w.', '...f.......cc.w.', '...........hh.w.', '..s........cc.w.', 'b.........ccclw.', '...........cc.w.', '..f........xc.w.', '...........cc.w.', '..s.........c.w.', '..............w.'];
  var STAL_DATES = ['13/9/1942', '27/9/1942', '14/10/1942', '28/10/1942', '11/11/1942', '16/11/1942', '19/11/1942', '23/11/1942', '30/11/1942', '12/12/1942', '19/12/1942', '24/12/1942', '10/1/1943', '17/1/1943', '26/1/1943', '2/2/1943'];
  var STAL_OBJ = [{ id: 'tractor', name: 'Nhà máy máy kéo', x: 11, y: 0, owner: 'S' }, { id: 'kurgan', name: 'Đồi Mamayev Kurgan', x: 11, y: 2, owner: 'S' }, { id: 'landing', name: 'Bến phà trung tâm', x: 13, y: 4, owner: 'S' }, { id: 'elev', name: 'Kho lúa (Elevator)', x: 11, y: 6, owner: 'S' }, { id: 'kalach', name: 'Cầu Kalach (sông Đông)', x: 0, y: 4, owner: 'D' }];
  var STAL_HIST = '<p>Mùa hè 1942, Tập đoàn quân 6 của Đức Quốc xã do tướng <b>Friedrich Paulus</b> chỉ huy tiến đến Stalingrad bên sông Volga. Từ tháng 9, giao tranh từng con phố, từng ngôi nhà diễn ra khốc liệt; Tập đoàn quân 62 của Liên Xô do <b>Vasily Chuikov</b> chỉ huy bám trụ dọc bờ sông với chiến thuật <b>“ôm chặt”</b> — luôn áp sát quân Đức để vô hiệu hóa không quân và pháo binh Đức.</p><p>Ngày <b>19/11/1942</b>, Liên Xô mở <b>Chiến dịch Sao Thiên Vương</b>, đánh vào hai cánh do quân Romania phòng giữ. Ngày <b>23/11</b> hai gọng kìm gặp nhau ở Kalach, khoảng 250–300 nghìn quân phe Trục bị bao vây. Hitler <b>cấm phá vây</b>, hứa tiếp tế bằng đường không nhưng không quân Đức không đáp ứng nổi. Tháng 12, cuộc giải vây “Bão Mùa đông” của Manstein bị chặn lại cách thành phố khoảng 50 km; Paulus không phá vây ra đón.</p><p>Ngày <b>31/1/1943</b> Paulus đầu hàng; ngày <b>2/2/1943</b> những đơn vị cuối cùng hạ vũ khí. Khoảng <b>91.000</b> lính phe Trục bị bắt. Trận Stalingrad là một trong những trận đánh đẫm máu nhất lịch sử loài người (gần 2 triệu thương vong cả hai phía, kể cả dân thường) và là <b>bước ngoặt</b> của Chiến tranh thế giới thứ hai ở mặt trận phía Đông.</p>';
  function stalSetup(G, A, me){
    var D = me === 'D' ? 'P' : 'E', S = me === 'S' ? 'P' : 'E';
    G.obj.forEach(function(o){ o.owner = o.owner === 'S' ? S : D; });
    G.flags.D = D; G.flags.S = S;
    A.unit(D, 'inf', 'Sư đoàn bộ binh 71', 8, 3, { ai: 'attack' }); A.unit(D, 'inf', 'Sư đoàn bộ binh 295', 8, 1, { ai: 'attack' }); A.unit(D, 'inf', 'Sư đoàn bộ binh 94', 8, 6, { ai: 'attack' }); A.unit(D, 'inf', 'Sư đoàn bộ binh 389', 7, 8, { ai: 'attack' });
    A.unit(D, 'arm', 'Sư đoàn thiết giáp 14', 7, 4, { ai: 'attack' }); A.unit(D, 'arm', 'Sư đoàn thiết giáp 24', 7, 2, { ai: 'attack' }); A.unit(D, 'art', 'Pháo binh Tập đoàn quân 6', 6, 4, { ai: 'attack', rng: 3 });
    A.unit(D, 'inf', 'Tập đoàn quân 3 Romania', 3, 0, { ai: 'hold', str: 75, def: 8 }); A.unit(D, 'inf', 'Tập đoàn quân 4 Romania', 3, 9, { ai: 'hold', str: 75, def: 8 });
    A.unit(S, 'inf', 'Sư đoàn 37 Cận vệ', 11, 0, { ai: 'hold', dug: true }); A.unit(S, 'inf', 'Sư đoàn 284', 11, 2, { ai: 'hold', dug: true }); A.unit(S, 'inf', 'Sư đoàn 13 Cận vệ', 11, 4, { ai: 'hold', dug: true }); A.unit(S, 'inf', 'Lữ đoàn bảo vệ bến phà', 13, 4, { ai: 'hold', dug: true, str: 80 });
    A.unit(S, 'inf', 'Sư đoàn 62', 10, 4, { ai: 'hold', dug: true, str: 80 }); A.unit(S, 'inf', 'Sư đoàn 35 Cận vệ', 11, 6, { ai: 'hold', dug: true });
    A.unit(S, 'art', 'Pháo binh bờ Đông', 15, 3, { ai: 'hold', rng: 4 }); A.unit(S, 'art', 'Pháo binh bờ Đông 2', 15, 6, { ai: 'hold', rng: 4 });
    G.flags.dInit = A.strOf(D);
  }
  function stalReinf(G, A){
    var S = G.flags.S;
    if (A.owner('landing') === S && G.turn <= 12 && G.turn % 2 === 0) { var u = A.spawn(S, 'inf', 'Viện binh vượt sông Volga', 12, 4, { ai: 'hold', str: 70 }); if (u) A.log('⛴️ Viện binh Liên Xô vượt sông Volga vào thành phố', S === 'P' ? 'ok' : 'warn'); }
  }
  function uranus(G, A){
    var S = G.flags.S, D = G.flags.D;
    A.units(D).forEach(function(u){ if (/Romania/.test(u.name)) { u.str *= 0.45; u.mor = 15; } });
    [[0, 0, 'arm', 'Tập đoàn quân xe tăng 5'], [1, 1, 'inf', 'Tập đoàn quân 21'], [0, 9, 'arm', 'Quân đoàn cơ giới 4'], [1, 8, 'inf', 'Tập đoàn quân 51']].forEach(function(p){
      A.spawn(S, p[2], p[3], p[0], p[1], { ai: 'goal', goal: { x: 0, y: 4 }, mor: 90 });
    });
    A.log('❄️ Chiến dịch Sao Thiên Vương bắt đầu! Hai gọng kìm Liên Xô đánh vào hai cánh quân Romania.', 'ev');
  }
  function stalScenario(me){
    var isD = me === 'D';
    return { id: 'stalingrad', short: 'Stalingrad', name: 'Trận Stalingrad (1942–1943)', era: 'Thế giới · Chiến tranh thế giới thứ hai', icon: '❄️', diff: isD ? 5 : 4,
      role: isD ? 'Tướng Friedrich Paulus (Tập đoàn quân 6, Đức)' : 'Tướng Vasily Chuikov & Bộ tổng tư lệnh Liên Xô',
      desc: isD ? 'Chiếm thành phố bên sông Volga. Khi bị bao vây: tuân lệnh “giữ vững” hay phá vây cứu quân?' : 'Bám trụ từng khu phố đến khi phản công bao vây Tập đoàn quân 6.',
      colors: isD ? { P: '#5a6270', E: '#c8102e' } : { P: '#c8102e', E: '#5a6270' }, flags: isD ? { P: '⬛', E: '🟥' } : { P: '🟥', E: '⬛' }, turns: 16,
      label: function(t){ return STAL_DATES[t - 1] + (t >= 8 ? ' · ❄️ mùa đông' : ''); },
      winter: function(t){ return t >= 8; },
      map: STAL_MAP, obj: STAL_OBJ,
      goal: isD ? 'Chiếm bến phà trung tâm để cắt viện binh. Sau khi bị bao vây (nếu có): đưa quân thoát ra mép trái bản đồ.' : 'Giữ bến phà trung tâm. Sau đó chiếm cầu Kalach để khép vòng vây và tiêu diệt Tập đoàn quân 6.',
      setup: function(G, A){ stalSetup(G, A, me); G.sideKey = me; },
      events: isD ? [
        { t: 1, id: 'stD1', icon: '🏙️', title: 'Tháng 9/1942: đánh vào thành phố', text: 'Tập đoàn quân 6 đến ngoại ô Stalingrad. Thành phố đổ nát vì không kích. Quân Liên Xô bám trụ dọc sông Volga và nhận viện binh mỗi đêm qua <b>bến phà</b>. Bạn sẽ tấn công thế nào?',
          choices: [
            { label: 'Đánh thẳng vào trung tâm thành phố', desc: 'Dồn xe tăng vào giao tranh đường phố.', hist: true, fx: function(G, A){ A.units('P').forEach(function(u){ if (u.type === 'arm') u.atkMod = 0.8; }); },
              res: 'Xe tăng mất ưu thế trong đống đổ nát, giao tranh từng nhà làm hao mòn lực lượng — đúng như “cối xay thịt” Stalingrad trong lịch sử.' },
            { label: 'Bao vây, dùng pháo binh và cắt bến phà', desc: 'Tránh đánh nhau từng nhà.', fx: function(G, A){ A.units('P').forEach(function(u){ if (u.type === 'art') u.atkMod = 1.3; }); },
              res: 'Ít thương vong hơn, nhưng quân Liên Xô áp sát (“ôm chặt”) khiến pháo binh khó bắn mà không trúng quân mình.' } ] },
        { t: 7, id: 'stD2', icon: '❄️', title: '19/11/1942 — Chiến dịch Sao Thiên Vương', text: 'Tin khẩn: hàng trăm nghìn quân và xe tăng Liên Xô chọc thủng tuyến quân Romania ở cả hai cánh! Nếu hai gọng kìm gặp nhau ở Kalach, Tập đoàn quân 6 sẽ bị bao vây. Hitler ra lệnh: <b>“Không được rút lui. Giữ vững Stalingrad, không quân sẽ tiếp tế.”</b>',
          fx: function(G, A){ uranus(G, A); },
          choices: [
            { label: 'Tuân lệnh: giữ vững, chờ tiếp tế đường không', desc: 'Lập “pháo đài” chờ giải vây.', hist: true, fx: function(G){ G.flags.hold = true; },
              res: 'Không quân Đức chỉ chở được một phần nhỏ lương thực, đạn dược cần thiết. Quân trong vòng vây đói rét, kiệt quệ dần.' },
            { label: 'Trái lệnh: phá vây ngay về phía tây', desc: 'Bỏ thành phố, cứu quân.', fx: function(G, A){ G.flags.breakout = true; G.flags.esc = 0; A.units('P').forEach(function(u){ u.mvMod = 1; }); },
              res: 'Nhiều sử gia cho rằng nếu phá vây ngay trong những ngày đầu (khi vòng vây còn mỏng), một phần lớn Tập đoàn quân 6 có thể thoát — nhưng phải bỏ lại vũ khí nặng và thương binh.' } ] },
        { t: 10, id: 'stD3', icon: '🛡️', when: function(G){ return G.flags.hold; }, title: '12/12/1942 — Manstein đến giải vây', text: 'Cụm tập đoàn quân của Manstein mở chiến dịch “Bão Mùa đông”, tiến đến cách bạn khoảng 50 km. Ông đề nghị bạn <b>đột phá ra đón</b> (“Sấm sét”). Nhưng xe tăng chỉ đủ nhiên liệu đi khoảng 30 km, và Hitler vẫn chưa cho phép.',
          choices: [
            { label: 'Không đột phá, tiếp tục giữ thành phố', desc: 'Chờ lệnh Hitler, chờ đủ nhiên liệu.', hist: true, fx: function(){},
              res: 'Cơ hội cuối cùng trôi qua. Manstein bị chặn và phải rút; số phận Tập đoàn quân 6 coi như đã được định đoạt.' },
            { label: 'Đột phá về phía tây nam đón Manstein', desc: 'Liều lĩnh, thiếu nhiên liệu.', fx: function(G, A){ G.flags.breakout = true; G.flags.esc = 0; A.spawn('P', 'arm', 'Sư đoàn thiết giáp 6 (Manstein)', 0, 8, { mor: 85 }); A.units('P').forEach(function(u){ u.mvMod = 1; }); },
              res: 'Một cơ hội mong manh: quân thoát ra được sẽ gặp lực lượng Manstein. Các sử gia vẫn tranh luận liệu đột phá có thành công hay không.' } ] },
        { t: 13, id: 'stD4', icon: '💍', title: '10/1/1943 — Chiến dịch Vành đai', text: 'Hồng quân mở cuộc tấn công cuối cùng nhằm tiêu diệt quân bị vây. Đề nghị đầu hàng của Liên Xô đã bị từ chối theo lệnh Hitler.', fx: function(G, A){ A.units('E').forEach(function(u){ u.ai = 'attack'; u.mor = 95; }); A.spawn('E', 'arm', 'Tập đoàn quân 65', 2, 4, { ai: 'attack' }); } }
      ] : [
        { t: 1, id: 'stS1', icon: '🤝', title: 'Chiến thuật “ôm chặt”', text: 'Không quân và pháo binh Đức mạnh hơn hẳn. Tướng Chuikov đề xuất: luôn <b>áp sát quân Đức chỉ cách vài chục mét</b>, để máy bay và pháo Đức không dám bắn vì sợ trúng quân mình.',
          choices: [
            { label: '“Ôm chặt” kẻ thù', desc: 'Giao tranh cự li gần trong đổ nát.', hist: true, fx: function(G){ G.flags.hug = true; },
              res: 'Pháo binh và xe tăng Đức mất ưu thế trong đống đổ nát; mỗi tòa nhà thành một pháo đài nhỏ.' },
            { label: 'Rút về giữ tuyến gần bờ sông', desc: 'Tránh tổn thất, giữ lực lượng.', fx: function(G, A){ A.units('P').forEach(function(u){ if (u.x <= 11) u.mor -= 10; }); },
              res: 'Quân Đức dễ dàng dùng pháo và máy bay đánh phá từng tuyến — thành phố rất có thể đã thất thủ.' } ] },
        { t: 7, id: 'stS2', icon: '❄️', title: 'Thời cơ phản công', text: 'Quân Đức đã dồn hết lực lượng vào thành phố. Hai cánh do quân <b>Romania</b> (trang bị yếu) phòng giữ. Bộ tổng tư lệnh (Zhukov, Vasilevsky) chuẩn bị một kế hoạch lớn.',
          choices: [
            { label: 'Mở Chiến dịch Sao Thiên Vương', desc: 'Đánh vào hai cánh, bao vây toàn bộ quân Đức.', hist: true, fx: function(G, A){ uranus(G, A); },
              res: 'Hai gọng kìm gặp nhau ở Kalach ngày 23/11, bao vây khoảng 250–300 nghìn quân phe Trục — chiến thắng mang tính bước ngoặt.' },
            { label: 'Tăng viện trực tiếp vào thành phố', desc: 'Đổ thêm quân giữ từng khu phố.', fx: function(G, A){ A.spawn('P', 'inf', 'Viện binh 1', 12, 3, { ai: 'hold' }); A.spawn('P', 'inf', 'Viện binh 2', 12, 5, { ai: 'hold' }); },
              res: 'Thành phố có thể giữ được, nhưng Tập đoàn quân 6 không bị tiêu diệt và chiến tranh kéo dài hơn nhiều.' } ] }
      ],
      combatMod: function(G, A, a, d){
        var m = { a: 1, d: 1 };
        if (G.sc.winter(G.turn) && a.side === G.flags.D.toString() ) m.a *= 0.85;
        if (G.flags.hug && a.side === G.flags.D && a.type === 'art' && cheb(a.x, a.y, d.x, d.y) > 1) m.a *= 0.6;
        return m;
      },
      aiMode: function(G, A, u, m){
        if (u.side === G.flags.D && G.turn >= 7 && !G.flags.breakoutAI && me === 'S') return 'hold';
        return m;
      },
      aiTarget: function(G, A, u){
        if (u.side === G.flags.D) { if (A.owner('landing') !== G.flags.D) return { x: 13, y: 4 }; return null; }
        return null;
      },
      upkeep: function(G, A){
        stalReinf(G, A);
        var D = G.flags.D;
        if (G.turn >= 8 && A.owner('kalach') !== D) {
          G.flags.encircled = true;
          A.units(D).forEach(function(u){ if (u.x >= 1) { u.str -= G.flags.breakout ? 3 : 5; u.mor = clamp(u.mor - 4, 5, 100); } });
          if (G.turn === 8) A.log('⭕ Vòng vây khép lại ở Kalach! Tập đoàn quân 6 bị cô lập, thiếu lương thực, đạn dược.', D === 'P' ? 'bad' : 'ok');
        }
        if (G.flags.breakout && D === 'P') {
          A.units('P').slice().forEach(function(u){ if (u.x === 0 && !/Manstein/.test(u.name)) { G.flags.esc += u.str; G.units = G.units.filter(function(x){ return x !== u; }); A.log('🚪 ' + u.name + ' đã thoát khỏi vòng vây (' + Math.round(u.str) + '%)', 'ok'); } });
        }
      },
      check: function(G, A, final){
        var D = G.flags.D;
        if (me === 'D') {
          if (G.flags.breakout) {
            var pct = G.flags.esc / G.flags.dInit;
            if (pct >= 0.35) return { res: 'win', text: 'Bạn đã đưa khoảng ' + Math.round(pct * 100) + '% lực lượng thoát khỏi vòng vây. Đây là “lịch sử thay thế”: Tập đoàn quân 6 không bị xóa sổ, dù thành phố đã mất.' };
            if (!A.units('P').length || final) return pct >= 0.15 ? { res: 'draw', text: 'Chỉ khoảng ' + Math.round(pct * 100) + '% lực lượng thoát ra được. Phần còn lại bị tiêu diệt hoặc bị bắt.' } : { res: 'lose', text: 'Cuộc phá vây thất bại, Tập đoàn quân 6 bị tiêu diệt.' };
            return null;
          }
          if (!A.units('P').filter(function(u){ return !/Romania/.test(u.name); }).length) return { res: 'lose', text: 'Tập đoàn quân 6 bị tiêu diệt hoàn toàn.' };
          if (final) return { res: 'lose', text: 'Ngày 2/2/1943: quân trong vòng vây kiệt quệ và phải đầu hàng — giống hệt lịch sử. Tuân lệnh “giữ vững” đã dẫn tới thảm họa.' };
          return null;
        }
        if (A.owner('landing') !== 'P' && G.turn < 7) return { res: 'lose', text: 'Bến phà trung tâm thất thủ, viện binh không thể vượt sông Volga — thành phố rơi vào tay quân Đức.' };
        var dl = A.strOf('E') / G.flags.dInit;
        if (G.flags.encircled && dl <= 0.12) return { res: 'win', text: 'Tập đoàn quân 6 bị bao vây và tiêu diệt — đúng như chiến thắng lịch sử của Hồng quân!' };
        if (final) return G.flags.encircled ? { res: 'win', text: 'Ngày 2/2/1943, những đơn vị Đức cuối cùng trong vòng vây hạ vũ khí — đúng như lịch sử. Stalingrad trở thành bước ngoặt của cuộc chiến.' } : A.owner('landing') === 'P' ? { res: 'draw', text: 'Bạn giữ được Stalingrad, nhưng quân Đức chưa bị tiêu diệt.' } : { res: 'lose', text: 'Không giữ được bờ sông Volga.' };
        return null;
      },
      history: STAL_HIST
    };
  }
  SC.push({ id: 'stalingrad', short: 'Stalingrad', name: 'Trận Stalingrad (1942–1943)', era: 'Thế giới · Chiến tranh thế giới thứ hai', icon: '❄️', diff: 5, multi: true,
    role: 'Chọn phe: Đức (Paulus) hoặc Liên Xô (Chuikov)', desc: 'Trận đánh bước ngoặt của Thế chiến II. Vào vai tướng Đức hoặc Liên Xô, đưa ra những quyết định đã định đoạt số phận hàng trăm nghìn người.' });

  /* ---------- 5. Điện Biên Phủ 1954 ---------- */
  SC.push({ id: 'dbp', short: 'Điện Biên Phủ', name: 'Chiến dịch Điện Biên Phủ (1954)', era: 'Việt Nam · Kháng chiến chống Pháp', icon: '⭐', diff: 4,
    role: 'Đại tướng Võ Nguyên Giáp', desc: 'Tập đoàn cứ điểm mạnh nhất Đông Dương. “Đánh nhanh thắng nhanh” hay “Đánh chắc tiến chắc”?',
    colors: { P: '#c8102e', E: '#2a5caa' }, flags: { P: '⭐', E: '🔵' }, turns: 12,
    label: function(t){ return ['13/3/1954', '14/3/1954', '17/3/1954', '30/3/1954', '6/4/1954', '15/4/1954', '22/4/1954', '1/5/1954', '3/5/1954', '5/5/1954', '6/5/1954', '7/5/1954'][t - 1]; },
    map: ['mmmhh..x...hhmmm', 'mmh........x.hmm', 'mh.x..........hm', 'mh....aa......hm', 'mh.........x..hm', 'mh.....c...x..hm', 'mh....x.......hm', 'mh............hm', 'mmh...........mm', 'mmmh...x....hmmm'],
    obj: [{ id: 'hl', name: 'Him Lam', x: 11, y: 1, owner: 'E' }, { id: 'dl', name: 'Đồi Độc Lập', x: 7, y: 0, owner: 'E' }, { id: 'bk', name: 'Bản Kéo', x: 3, y: 2, owner: 'E' }, { id: 'sb', name: 'Sân bay Mường Thanh', x: 7, y: 3, owner: 'E' }, { id: 'a1', name: 'Đồi A1', x: 11, y: 5, owner: 'E' }, { id: 'c1', name: 'Đồi C1', x: 11, y: 4, owner: 'E' }, { id: 'hq', name: 'Hầm De Castries', x: 7, y: 5, owner: 'E' }],
    goal: 'Tiêu diệt các cứ điểm và bắt sống Bộ chỉ huy De Castries trước ngày 7/5/1954.',
    setup: function(G, A){
      A.unit('P', 'inf', 'Đại đoàn 312', 12, 0); A.unit('P', 'inf', 'Đại đoàn 308', 5, 0); A.unit('P', 'inf', 'Đại đoàn 316', 14, 5, { mv: 2 }); A.unit('P', 'inf', 'Đại đoàn 304', 6, 9);
      A.unit('P', 'inf', 'Trung đoàn 57', 2, 1); A.unit('P', 'inf', 'Trung đoàn 98', 13, 7);
      A.unit('E', 'inf', 'Cứ điểm Him Lam', 11, 1, { ai: 'hold', dug: true }); A.unit('E', 'inf', 'Cứ điểm Độc Lập', 7, 0, { ai: 'hold', dug: true }); A.unit('E', 'inf', 'Cứ điểm Bản Kéo', 3, 2, { ai: 'hold', dug: true, str: 75 });
      A.unit('E', 'inf', 'Đồi C1', 11, 4, { ai: 'hold', dug: true }); A.unit('E', 'inf', 'Đồi A1', 11, 5, { ai: 'hold', dug: true, def: 13 });
      A.unit('E', 'inf', 'Lính dù Bigeard', 7, 4, { ai: 'guard', radius: 3, atk: 12 }); A.unit('E', 'arm', 'Xe tăng M24', 8, 5, { ai: 'guard', radius: 3 }); A.unit('E', 'inf', 'Bộ chỉ huy De Castries', 7, 5, { ai: 'hold', dug: true, def: 12 });
      A.unit('E', 'art', 'Pháo binh Pháp', 6, 6, { ai: 'hold', rng: 4 }); A.unit('E', 'inf', 'Phân khu Hồng Cúm', 7, 9, { ai: 'hold', dug: true });
    },
    events: [
      { t: 1, id: 'phuongcham', icon: '⭐', title: 'Phương châm tác chiến', text: 'Ngày 26/1/1954, các đơn vị đã sẵn sàng theo kế hoạch <b>“đánh nhanh, giải quyết nhanh”</b> trong 2 đêm 3 ngày. Nhưng địch đã tăng cường lực lượng, công sự kiên cố, pháo ta kéo vào còn ở vị trí trống trải. Bạn quyết định thế nào?',
        choices: [
          { label: 'Giữ kế hoạch: đánh nhanh thắng nhanh', desc: 'Tấn công ngay, không cho địch kịp tăng viện.', fx: function(G, A){ G.flags.fast = true; [[2, 4], [13, 3], [4, 8]].forEach(function(p, i){ A.unit('P', 'art', 'Pháo binh ' + (i + 1) + ' (trận địa lộ thiên)', p[0], p[1], { rng: 3 }); }); A.units('E').forEach(function(u){ u.mor = 90; }); },
            res: 'Pháo của ta ở trận địa trống trải, dễ bị pháo binh và máy bay Pháp phát hiện, phá hủy; bộ đội phải xung phong qua cánh đồng trống. Đại tướng Võ Nguyên Giáp nhận định đánh như vậy <b>chắc chắn thất bại</b>.' },
          { label: 'Đổi sang: đánh chắc, tiến chắc', desc: 'Kéo pháo ra, chuẩn bị lại, đào hào áp sát.', hist: true, fx: function(G, A){ G.flags.sure = true; [[1, 4], [14, 3], [3, 9], [13, 0]].forEach(function(p, i){ A.unit('P', 'art', 'Pháo binh 351 – ' + (i + 1), p[0], p[1], { rng: 4, def: 9, dug: true }); }); A.units('P').forEach(function(u){ if (u.type === 'inf') { u.counterMod = 0.6; u.mvMod = 1; u.atk = 11; } }); },
            res: 'Pháo được đặt trong <b>hầm kiên cố trên sườn núi</b>, hệ thống <b>chiến hào</b> giúp bộ đội áp sát cứ điểm mà ít thương vong. Đây là “quyết định khó khăn nhất trong đời chỉ huy” của Đại tướng — và là chìa khóa của chiến thắng.' } ] },
      { t: 4, id: 'hao', icon: '⛏️', title: '30/3 — Siết chặt vòng vây', text: 'Đợt 1 đã kết thúc. Địch vẫn nhận tiếp tế và quân dù qua <b>sân bay Mường Thanh</b>. Có nên đào chiến hào cắt ngang sân bay, dùng pháo cao xạ khống chế bầu trời?',
        choices: [
          { label: 'Đào hào, khống chế sân bay', desc: 'Siết vòng vây, cắt tiếp tế.', hist: true, fx: function(G){ G.flags.airCut = true; },
            res: 'Từ cuối tháng 3, máy bay Pháp không hạ cánh được, chỉ còn thả dù — phần lớn hàng rơi vào trận địa của ta.' },
          { label: 'Tập trung đánh chiếm đồi phía đông', desc: 'Dồn sức tấn công A1, C1.', fx: function(G, A){ A.units('P').forEach(function(u){ if (u.type === 'inf') u.atkMod = 1.15; }); },
            res: 'Đánh mạnh hơn trước mắt, nhưng địch vẫn được tiếp tế đều đặn qua sân bay nên chiến dịch kéo dài và tốn kém hơn.' } ] },
      { t: 8, id: 'dot3', icon: '💥', title: '1/5 — Mở đợt tấn công thứ ba', text: 'Khối bộc phá gần 1 tấn đã được đào đường hầm đặt dưới lòng đồi A1. Toàn mặt trận chuẩn bị tổng công kích.', fx: function(G, A){ var a1 = A.at(11, 5); if (a1 && a1.side === 'E') { a1.str -= 35; a1.mor -= 30; A.log('💥 Khối bộc phá phát nổ dưới đồi A1!', 'ok'); } A.units('P').forEach(function(u){ u.mor = clamp(u.mor + 15, 0, 100); }); } }
    ],
    upkeep: function(G, A){
      var hq = A.at(7, 5);
      var own = A.owner('sb') === 'E', every = G.flags.airCut ? 3 : own ? 1 : 2;
      if (G.turn % every === 0 && A.units('E').length) { var u = A.spawn('E', 'inf', 'Tiểu đoàn dù tăng viện', 7, 4, { ai: 'guard', radius: 3, str: G.flags.airCut || !own ? 45 : 70 }); if (u) A.log('🪂 Quân Pháp được thả dù tăng viện', 'warn'); }
      if (G.flags.fast) A.units('P').forEach(function(u){ if (u.type === 'art' && Math.random() < 0.6) { u.str -= 12; floats.push({ x: u.x, y: u.y, t: '−12', c: '#e5484d', life: 1.2 }); } });
      A.units('P').slice().forEach(function(u){ if (u.str <= 0) kill(u, 'bị pháo địch phá hủy'); });
    },
    check: function(G, A, final){
      if (A.owner('hq') === 'P') return { res: 'win', text: 'Bộ chỉ huy tập đoàn cứ điểm bị bắt sống! Như lịch sử: 17 giờ 30 ngày 7/5/1954, lá cờ “Quyết chiến Quyết thắng” tung bay trên nóc hầm De Castries.' };
      if (!A.units('P').filter(function(u){ return u.type === 'inf'; }).length) return { res: 'lose', text: 'Các đại đoàn bộ binh bị tổn thất quá nặng, chiến dịch phải dừng lại.' };
      if (final) { var n = G.obj.filter(function(o){ return o.owner === 'P'; }).length; return n >= 4 ? { res: 'draw', text: 'Ta chiếm được ' + n + ' cứ điểm nhưng chưa tiêu diệt được Bộ chỉ huy.' } : { res: 'lose', text: 'Tập đoàn cứ điểm vẫn đứng vững.' }; }
      return null;
    },
    history: '<p>Ngày <b>26/1/1954</b>, Đại tướng <b>Võ Nguyên Giáp</b> quyết định thay đổi phương châm từ “đánh nhanh, giải quyết nhanh” sang <b>“đánh chắc, tiến chắc”</b>, cho kéo pháo ra, xây dựng trận địa pháo trên sườn núi và hệ thống chiến hào bao quanh.</p><p>Chiến dịch mở màn ngày <b>13/3/1954</b> bằng trận Him Lam; 14/3 diệt Độc Lập; 17/3 Bản Kéo đầu hàng. Đợt 2 (từ 30/3) đánh các cao điểm phía đông, giành giật quyết liệt ở đồi A1; sân bay Mường Thanh bị khống chế. Đợt 3 (từ 1/5) tổng công kích; đêm 6/5 khối bộc phá gần 1 tấn nổ trên đồi A1. <b>17 giờ 30 ngày 7/5/1954</b>, tướng De Castries cùng Bộ chỉ huy bị bắt sống.</p><p>Chiến thắng “lừng lẫy năm châu, chấn động địa cầu” buộc Pháp kí <b>Hiệp định Giơ-ne-vơ (21/7/1954)</b>, chấm dứt chiến tranh ở Đông Dương.</p>'
  });

  /* =========================================================
     GIAO DIỆN
     ========================================================= */
  function list(){
    G = null; busy = false;
    $('war-end').hidden = true; $('war-play').hidden = true; $('war-list').hidden = false; headHide(false);
    var groups = [['🇻🇳 Lịch sử Việt Nam', ['bachdang', 'quangtrung', 'dbp']], ['🌍 Lịch sử thế giới', ['waterloo', 'stalingrad']]];
    var h = '<div class="war-hero"><div><h3>🎖️ Bạn là vị chỉ huy</h3><p>Ra lệnh cho từng đơn vị: <b>di chuyển, tấn công, cố thủ</b>. Ở những thời khắc then chốt, bạn phải đưa ra <b>quyết định lịch sử</b>. Cuối trận, so sánh với điều đã thật sự xảy ra và khám phá: <b>“Nếu không làm vậy thì sao?”</b></p></div><div class="war-legend"><span><i class="lg inf"></i>Bộ binh</span><span><i class="lg arm"></i>Thiết giáp</span><span><i class="lg art"></i>Pháo binh</span><span><i class="lg cav"></i>Kỵ binh</span><span><i class="lg naval"></i>Thủy quân</span></div></div>';
    groups.forEach(function(g){
      h += '<div class="cat-head"><h3>' + g[0] + '</h3></div><div class="war-cards">';
      g[1].forEach(function(id){
        var s = SC.filter(function(x){ return x.id === id; })[0], rec = REC[id] || {}, recD = REC[id + 'D'] || {}, recS = REC[id + 'S'] || {};
        var played = s.multi ? (recD.plays || 0) + (recS.plays || 0) : rec.plays || 0, wins = s.multi ? (recD.wins || 0) + (recS.wins || 0) : rec.wins || 0;
        h += '<div class="war-card"><div class="wc-top"><span class="wc-ico">' + s.icon + '</span><div><small>' + esc(s.era) + '</small><h4>' + esc(s.name) + '</h4></div></div><p class="note">' + esc(s.desc) + '</p><p class="wc-role">👤 Vai: <b>' + esc(s.role) + '</b></p>' +
          '<div class="row" style="gap:6px"><span class="chip-s">Độ khó ' + '★'.repeat(s.diff) + '</span>' + (played ? '<span class="chip-s ok">Đã chơi ' + played + ' · thắng ' + wins + '</span>' : '') + '</div>' +
          (s.multi ? '<div class="row" style="gap:8px;margin-top:10px"><button class="btn btn-primary small" data-play="' + id + '" data-side="D">⬛ Chơi phe Đức</button><button class="btn btn-primary small" data-play="' + id + '" data-side="S">🟥 Chơi phe Liên Xô</button></div>'
                   : '<button class="btn btn-primary small" style="margin-top:10px" data-play="' + id + '">▶ Vào trận</button>') + '</div>';
      });
      h += '</div>';
    });
    h += '<p class="note" style="margin-top:14px">⚠️ Đây là trò chơi mô phỏng đơn giản để học lịch sử: số liệu lực lượng đã được rút gọn; các “lựa chọn khác” là giả định để suy ngẫm, không phải sự thật lịch sử.</p>';
    $('war-list').innerHTML = h;
    $('war-list').querySelectorAll('[data-play]').forEach(function(b){ b.onclick = function(){ var id = b.getAttribute('data-play'), s = SC.filter(function(x){ return x.id === id; })[0]; start(s, b.getAttribute('data-side')); }; });
  }

  function start(s, side){
    var sc = s.multi || s.id === 'stalingrad' ? stalScenario(side || 'D') : s;
    G = { sc: sc, sideKey: side || '', map: sc.map.slice(), W: sc.map[0].length, H: sc.map.length, units: [], nid: 1, turn: 1, sel: null, log: [], choices: [], seen: {}, flags: {}, over: false, stats: { lostP: 0, lostE: 0 }, obj: (sc.obj || []).map(function(o){ return { id: o.id, name: o.name, x: o.x, y: o.y, owner: o.owner }; }) };
    sc.setup(G, A);
    $('war-list').hidden = true; $('war-end').hidden = true; $('war-play').hidden = false; headHide(true);
    $('war-title').textContent = sc.name; $('war-role').textContent = '👤 ' + sc.role;
    A.log('— Lượt 1: ' + label() + ' —', 'turn');
    LV.track('war_start', { sc: sc.id + (side || '') });
    fit(); render();
    modal({ icon: sc.icon, title: 'Nhiệm vụ: ' + sc.name, text: '<p>Bạn vào vai <b>' + esc(sc.role) + '</b>.</p><p>🎯 <b>Mục tiêu:</b> ' + esc(sc.goal) + '</p><p>🕹️ <b>Cách chơi:</b> bấm vào đơn vị của ta (viền sáng) → ô vàng là nơi có thể đi, địch viền đỏ là có thể tấn công. Đánh xong bấm <b>Kết thúc lượt</b>. Đơn vị đứng yên được hồi tinh thần; “Cố thủ” tăng phòng thủ. Địa hình rừng, đồi, đồn lũy giúp phòng thủ tốt hơn.</p>' }, null, function(){ runEvents(); });
  }

  function headHide(v){ var h = document.querySelector('#mod-war .mod-head'); if (h) h.hidden = v; }
  function fit(){
    if (!cv) return;
    var wrap = cv.parentElement, w = wrap.getBoundingClientRect().width;
    ts = Math.floor(Math.min(w / G.W, 56)); var hh = ts * G.H;
    var dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(ts * G.W * dpr); cv.height = Math.round(hh * dpr); cv.style.width = ts * G.W + 'px'; cv.style.height = hh + 'px';
    ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ---------- Vẽ bản đồ ---------- */
  function draw(){
    if (!G || !ctx) return;
    var W = G.W, H = G.H, winter = G.sc.winter && G.sc.winter(G.turn);
    ctx.clearRect(0, 0, W * ts, H * ts);
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var ch = A.ter(x, y), t = TER[ch], X = x * ts, Y = y * ts, col = t.col;
      if (winter && ch !== 'w') col = { '.': '#eef3f8', f: '#bcd3c4', h: '#e3e6ea', s: '#dce8ea', c: '#d8dbe0', x: '#d3d0cc' }[ch] || col;
      ctx.fillStyle = col; ctx.fillRect(X, Y, ts + 0.5, ts + 0.5);
      if (ch === 'f') { ctx.fillStyle = winter ? '#6f9a80' : '#4f8f45'; [[0.3, 0.35], [0.7, 0.4], [0.5, 0.72]].forEach(function(p){ ctx.beginPath(); ctx.arc(X + p[0] * ts, Y + p[1] * ts, ts * 0.13, 0, 7); ctx.fill(); }); }
      else if (ch === 'h') { ctx.strokeStyle = 'rgba(120,90,40,.45)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X + ts / 2, Y + ts * 0.75, ts * 0.32, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.arc(X + ts / 2, Y + ts * 0.75, ts * 0.18, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else if (ch === 'm') { ctx.fillStyle = 'rgba(80,65,50,.5)'; ctx.beginPath(); ctx.moveTo(X + ts * 0.15, Y + ts * 0.8); ctx.lineTo(X + ts * 0.45, Y + ts * 0.25); ctx.lineTo(X + ts * 0.75, Y + ts * 0.8); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(X + ts * 0.37, Y + ts * 0.4); ctx.lineTo(X + ts * 0.45, Y + ts * 0.25); ctx.lineTo(X + ts * 0.53, Y + ts * 0.4); ctx.fill(); }
      else if (ch === 'w') { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X + ts * 0.15, Y + ts * 0.5); ctx.quadraticCurveTo(X + ts * 0.3, Y + ts * 0.38, X + ts * 0.45, Y + ts * 0.5); ctx.quadraticCurveTo(X + ts * 0.6, Y + ts * 0.62, X + ts * 0.75, Y + ts * 0.5); ctx.stroke(); }
      else if (ch === 's') { ctx.strokeStyle = 'rgba(40,90,60,.45)'; ctx.lineWidth = 1; for (var k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(X + ts * 0.2, Y + ts * (0.3 + k * 0.2)); ctx.lineTo(X + ts * 0.8, Y + ts * (0.3 + k * 0.2)); ctx.stroke(); } }
      else if (ch === 'c') { ctx.fillStyle = winter ? '#9aa0aa' : '#a59c8e'; [[0.15, 0.2, 0.3, 0.3], [0.55, 0.15, 0.3, 0.35], [0.2, 0.6, 0.35, 0.25], [0.62, 0.58, 0.22, 0.28]].forEach(function(b){ ctx.fillRect(X + b[0] * ts, Y + b[1] * ts, b[2] * ts, b[3] * ts); }); }
      else if (ch === 'x') { ctx.strokeStyle = '#6b5638'; ctx.lineWidth = 2; ctx.strokeRect(X + ts * 0.18, Y + ts * 0.18, ts * 0.64, ts * 0.64); ctx.beginPath(); for (var j = 0; j < 4; j++) { ctx.moveTo(X + ts * (0.18 + j * 0.21), Y + ts * 0.18); ctx.lineTo(X + ts * (0.18 + j * 0.21), Y + ts * 0.08); } ctx.stroke(); }
      else if (ch === 'b' || ch === 'l') { ctx.fillStyle = '#62a9e2'; ctx.fillRect(X, Y + ts * 0.2, ts, ts * 0.6); ctx.fillStyle = '#8a6a44'; for (var p = 0; p < 5; p++) ctx.fillRect(X + p * ts / 5 + 1, Y + ts * 0.25, ts / 5 - 2, ts * 0.5); }
      else if (ch === 'a') { ctx.fillStyle = '#8f8a80'; ctx.fillRect(X, Y + ts * 0.38, ts, ts * 0.24); ctx.strokeStyle = '#fff'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(X, Y + ts / 2); ctx.lineTo(X + ts, Y + ts / 2); ctx.stroke(); ctx.setLineDash([]); }
      if (G.flags.stakes && ch === 'w' && x >= 4 && x <= 9) { ctx.fillStyle = G.turn >= 6 ? 'rgba(60,40,20,.85)' : 'rgba(40,30,20,.28)'; for (var s2 = 0; s2 < 3; s2++) { var sx = X + ts * (0.25 + s2 * 0.25), sy = Y + ts * (0.35 + (s2 % 2) * 0.3); ctx.beginPath(); ctx.moveTo(sx - 3, sy + 6); ctx.lineTo(sx, sy - 6); ctx.lineTo(sx + 3, sy + 6); ctx.fill(); } }
    }
    ctx.strokeStyle = 'rgba(0,0,0,.06)'; ctx.lineWidth = 1;
    for (var gx = 0; gx <= W; gx++) { ctx.beginPath(); ctx.moveTo(gx * ts, 0); ctx.lineTo(gx * ts, H * ts); ctx.stroke(); }
    for (var gy = 0; gy <= H; gy++) { ctx.beginPath(); ctx.moveTo(0, gy * ts); ctx.lineTo(W * ts, gy * ts); ctx.stroke(); }
    // mục tiêu
    G.obj.forEach(function(o){
      var X = o.x * ts, Y = o.y * ts, col = o.owner === 'P' ? G.sc.colors.P : G.sc.colors.E;
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(X + 2, Y + 2, ts - 4, ts - 4);
      ctx.fillStyle = '#3b2f20'; ctx.fillRect(X + ts - 10, Y + 3, 2, ts * 0.42);
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X + ts - 8, Y + 3); ctx.lineTo(X + ts - 1, Y + 8); ctx.lineTo(X + ts - 8, Y + 13); ctx.fill();
    });
    // vùng đi được & mục tiêu tấn công
    var u = G.sel;
    if (u && !busy) {
      if (!u.moved && !u.acted) reach(u).forEach(function(p){ ctx.fillStyle = 'rgba(255,214,0,.35)'; ctx.fillRect(p.x * ts + 1, p.y * ts + 1, ts - 2, ts - 2); });
      if (!u.acted) targets(u).forEach(function(e){ ctx.strokeStyle = '#ff2d55'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x * ts + ts / 2, e.y * ts + ts / 2, ts * 0.47, 0, 7); ctx.stroke(); });
    }
    G.units.forEach(drawUnit);
    if (hover && hover.x >= 0) { ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2; ctx.strokeRect(hover.x * ts + 1, hover.y * ts + 1, ts - 2, ts - 2); }
    floats.forEach(function(f){ ctx.globalAlpha = clamp(f.life, 0, 1); ctx.fillStyle = f.c; ctx.font = '800 ' + Math.round(ts * 0.36) + 'px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f.t, f.x * ts + ts / 2, f.y * ts + ts * 0.2 - (1.2 - f.life) * 18); ctx.textAlign = 'left'; ctx.globalAlpha = 1; });
  }
  function drawUnit(u){
    var X = u.x * ts, Y = u.y * ts, p = ts * 0.1, w = ts - 2 * p, h = ts * 0.62, col = u.side === 'P' ? G.sc.colors.P : G.sc.colors.E;
    var dim = u.side === 'P' && (u.acted || (u.moved && u.type === 'art'));
    ctx.globalAlpha = dim ? 0.55 : 1;
    if (u.dug) { ctx.fillStyle = '#8b6b3e'; ctx.beginPath(); ctx.ellipse(X + ts / 2, Y + p + h + 2, w * 0.55, 5, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = col; roundRect(X + p, Y + p, w, h, 5); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.92)'; var ix = X + p + 4, iy = Y + p + 4, iw = w - 8, ih = h - 8; ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2;
    if (u.type === 'inf' || u.type === 'arch') { ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(ix + iw, iy + ih); ctx.moveTo(ix + iw, iy); ctx.lineTo(ix, iy + ih); ctx.stroke(); if (u.type === 'arch') { ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih / 2, ih * 0.3, -1.2, 1.2); ctx.stroke(); } }
    else if (u.type === 'arm') { ctx.beginPath(); ctx.ellipse(ix + iw / 2, iy + ih / 2, iw * 0.36, ih * 0.3, 0, 0, 7); ctx.stroke(); }
    else if (u.type === 'art') { ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih / 2, ih * 0.22, 0, 7); ctx.fill(); }
    else if (u.type === 'cav') { ctx.beginPath(); ctx.moveTo(ix + iw, iy); ctx.lineTo(ix, iy + ih); ctx.stroke(); }
    else if (u.type === 'eleph') { ctx.font = Math.round(ih * 0.85) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🐘', ix + iw / 2, iy + ih * 0.85); ctx.textAlign = 'left'; }
    else if (u.type === 'naval') { ctx.beginPath(); ctx.moveTo(ix + 2, iy + ih * 0.55); ctx.lineTo(ix + iw - 2, iy + ih * 0.55); ctx.lineTo(ix + iw * 0.78, iy + ih - 2); ctx.lineTo(ix + iw * 0.22, iy + ih - 2); ctx.closePath(); ctx.fill(); ctx.fillRect(ix + iw / 2 - 1, iy + 2, 2, ih * 0.5); }
    if (u.locked) { ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(X + p, Y + p, w, h); ctx.fillStyle = '#fff'; ctx.font = Math.round(ts * 0.3) + 'px sans-serif'; ctx.fillText('🔒', X + ts * 0.36, Y + ts * 0.48); }
    // thanh sức mạnh
    var sw = w * clamp(u.str / 100, 0, 1);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(X + p, Y + p + h + 3, w, 5);
    ctx.fillStyle = u.str > 60 ? '#22c55e' : u.str > 30 ? '#f5b301' : '#e5484d'; ctx.fillRect(X + p, Y + p + h + 3, sw, 5);
    ctx.fillStyle = '#5b8def'; ctx.fillRect(X + p, Y + p + h + 9, w * clamp(u.mor / 100, 0, 1), 3);
    ctx.globalAlpha = 1;
    if (G.sel === u) { ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 3; roundRect(X + p - 3, Y + p - 3, w + 6, h + 6, 7); ctx.stroke(); }
    else if (u.side === 'P' && !u.acted && !u.locked && !(u.moved && u.type === 'art')) { ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1.5; roundRect(X + p - 1.5, Y + p - 1.5, w + 3, h + 3, 6); ctx.stroke(); }
  }
  function roundRect(x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* ---------- Bảng bên ---------- */
  function render(){
    if (!G) return;
    draw();
    var sc = G.sc, u = G.sel;
    var pS = Math.round(A.strOf('P')), eS = Math.round(A.strOf('E'));
    var h = '<div class="ws-turn"><b>Lượt ' + G.turn + '/' + sc.turns + '</b><span>' + esc(label()) + '</span></div>' +
      '<div class="ws-bal"><span style="color:' + sc.colors.P + '">' + sc.flags.P + ' Ta ' + pS + '</span><div class="ws-bar"><i style="width:' + (pS / Math.max(1, pS + eS) * 100) + '%;background:' + sc.colors.P + '"></i><i style="flex:1;background:' + sc.colors.E + '"></i></div><span style="color:' + sc.colors.E + '">' + eS + ' Địch ' + sc.flags.E + '</span></div>';
    if (u) {
      var t = TYPES[u.type], tr = TER[A.ter(u.x, u.y)];
      h += '<div class="ws-unit"><div class="wu-h"><b>' + esc(u.name) + '</b><span>' + (u.side === 'P' ? 'Quân ta' : 'Quân địch') + ' · ' + t.n + '</span></div>' +
        '<div class="wu-bar"><small>Sức mạnh</small><div><i style="width:' + clamp(u.str, 0, 100) + '%;background:#22c55e"></i></div><b>' + Math.round(u.str) + '</b></div>' +
        '<div class="wu-bar"><small>Tinh thần</small><div><i style="width:' + clamp(u.mor, 0, 100) + '%;background:#5b8def"></i></div><b>' + Math.round(u.mor) + '</b></div>' +
        '<p class="note">⚔️ Công ' + Math.round(u.atk * (u.atkMod || 1)) + ' · 🛡️ Thủ ' + Math.round(u.def * (u.defMod || 1)) + ' · 👣 ' + (u.mv + (u.mvMod || 0)) + ' · 🎯 Tầm ' + u.rng + '<br>📍 ' + tr.n + ' (phòng thủ ×' + fmt(tr.def, 1) + ')' + (u.dug ? ' · 🛡️ đang cố thủ' : '') + (u.locked ? '<br>🔒 Đang chờ lệnh (hậu bị)' : '') + '</p>' +
        (u.side === 'P' && !u.acted && !u.locked ? '<div class="row" style="gap:6px"><button class="btn btn-soft small" id="w-dig">🛡️ Cố thủ</button><button class="btn btn-ghost small" id="w-desel">Bỏ chọn</button></div>' : '') + '</div>';
    } else h += '<p class="note ws-hint">👆 Bấm vào một đơn vị <b>có viền trắng</b> của ta để ra lệnh. Di chuột lên ô để xem địa hình.</p>';
    h += '<div class="row" style="gap:8px"><button class="btn btn-primary" id="w-end" ' + (busy ? 'disabled' : '') + '>⏭ Kết thúc lượt</button><button class="btn btn-ghost small" id="w-next" title="Chọn đơn vị chưa hành động">➡ Đơn vị kế</button></div>';
    if (G.obj.length) h += '<div class="ws-obj"><small>MỤC TIÊU</small>' + G.obj.map(function(o){ return '<div><i style="background:' + (o.owner === 'P' ? sc.colors.P : sc.colors.E) + '"></i>' + esc(o.name) + '<b>' + (o.owner === 'P' ? 'Ta' : 'Địch') + '</b></div>'; }).join('') + '</div>';
    h += '<div class="ws-goal">🎯 ' + esc(sc.goal) + '</div>';
    h += '<div class="ws-log">' + G.log.slice(0, 30).map(function(l){ return '<div class="' + l.c + '">' + esc(l.t) + '</div>'; }).join('') + '</div>';
    h += '<div class="row" style="gap:6px"><button class="btn btn-ghost small" id="w-quit">← Bỏ trận</button><button class="btn btn-ghost small" id="w-help">❓ Cách chơi</button></div>';
    $('war-side').innerHTML = h;
    $('w-end').onclick = endTurn;
    $('w-next').onclick = function(){ var l = A.units('P').filter(function(x){ return !x.acted && !x.locked && !(x.moved && x.type === 'art'); }); if (!l.length) { LV.toast('Mọi đơn vị đã hành động — hãy kết thúc lượt'); return; } var i = l.indexOf(G.sel); G.sel = l[(i + 1) % l.length]; render(); };
    if ($('w-dig')) $('w-dig').onclick = function(){ u.dug = true; u.acted = true; u.moved = true; A.log('🛡️ ' + u.name + ' cố thủ'); G.sel = null; render(); };
    if ($('w-desel')) $('w-desel').onclick = function(){ G.sel = null; render(); };
    $('w-quit').onclick = function(){ if (confirm('Bỏ trận đang chơi?')) list(); };
    $('w-help').onclick = function(){ modal({ icon: '❓', title: 'Cách chơi', text: '<ul><li>Bấm đơn vị của ta → <b>ô vàng</b>: nơi có thể đi; <b>vòng đỏ</b>: địch trong tầm đánh.</li><li>Mỗi lượt, mỗi đơn vị có thể <b>đi rồi đánh</b> (pháo binh: đi <i>hoặc</i> bắn).</li><li>Đứng cạnh địch thì phải dừng lại (vùng kiểm soát).</li><li><b>Cố thủ</b>: phòng thủ ×1,35 và hồi sức. Rừng, đồi, thành phố, đồn lũy tăng phòng thủ.</li><li>Tinh thần thấp → đơn vị tan rã, rút lui hoặc đầu hàng.</li><li>Thanh xanh lá: sức mạnh · thanh xanh dương: tinh thần.</li></ul>' }, null, null); };
  }

  function tileAt(e){ var r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return { x: Math.floor((t.clientX - r.left) / ts), y: Math.floor((t.clientY - r.top) / ts) }; }
  function click(e){
    if (!G || busy || G.over) return;
    var p = tileAt(e); if (p.x < 0 || p.y < 0 || p.x >= G.W || p.y >= G.H) return;
    var o = A.at(p.x, p.y), u = G.sel;
    if (u && u.side === 'P' && !u.locked) {
      if (o && o.side !== 'P' && !u.acted && targets(u).indexOf(o) >= 0) { fight(u, o); if (!G.units.includes(u)) G.sel = null; render(); checkNow(); return; }
      if (!o && !u.moved && !u.acted && reach(u).some(function(q){ return q.x === p.x && q.y === p.y; })) { moveTo(u, p.x, p.y); render(); checkNow(); return; }
    }
    G.sel = o || null; render();
  }
  function checkNow(){ var r = G.sc.check(G, A, false); if (r && (r.res === 'win' || r.res === 'lose')) setTimeout(function(){ finish(r); }, 400); }

  function init(){
    root = $('war-root'); if (!root) return;
    root.innerHTML = '<div id="war-list"></div><div id="war-play" hidden><div class="war-top"><div><h3 id="war-title"></h3><p class="note" id="war-role"></p></div></div><div class="war-grid"><div class="war-map"><canvas id="war-cv"></canvas></div><div class="war-side" id="war-side"></div></div></div><div id="war-end" hidden></div>';
    cv = $('war-cv');
    cv.addEventListener('click', click);
    cv.addEventListener('mousemove', function(e){ if (!G) return; var p = tileAt(e); hover = p; var t = TER[A.ter(p.x, p.y)]; cv.title = t ? t.n + ' — phòng thủ ×' + fmt(t.def, 1) + (A.at(p.x, p.y) ? ' · ' + A.at(p.x, p.y).name : '') : ''; });
    cv.addEventListener('mouseleave', function(){ hover = null; });
    list();
    var last = performance.now();
    (function tick(now){ var dt = (now - last) / 1000; last = now; if (floats.length) { floats.forEach(function(f){ f.life -= dt; }); floats = floats.filter(function(f){ return f.life > 0; }); } if (G && LV.currentMod() === 'war' && !$('war-play').hidden) draw(); requestAnimationFrame(tick); })(last);
    document.addEventListener('lvresize', function(){ if (G && !$('war-play').hidden) { fit(); draw(); } });
    document.addEventListener('modshow', function(e){ if (e.detail === 'war' && G && !$('war-play').hidden) { fit(); render(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.LVWar = {
    list: function(){ return SC; },
    open: function(id, side){ LV.show('war'); var s = SC.filter(function(x){ return x.id === id; })[0]; if (s) start(s, side); },
    _A: A, _G: function(){ return G; }, _busy: function(){ return busy; }, _move: moveTo, _end: endTurn, _ai: aiUnit, _fight: fight, _reach: reach, _targets: targets
  };
})();
