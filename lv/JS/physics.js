(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); };
  var C = {};
  function loadColors(){
    C = { bg: LV.css('--cv-bg'), grid: LV.css('--cv-grid'), axis: LV.css('--cv-axis'), text: LV.css('--cv-text'), ink: LV.css('--cv-ink'),
          phys: LV.css('--c-phys'), accent: LV.css('--accent'), accent2: LV.css('--accent2'), pink: LV.css('--c-math'), ok: LV.css('--ok'), orange: LV.css('--c-circ'), bad: LV.css('--bad') };
  }
  loadColors();
  document.addEventListener('lvtheme', function(){ loadColors(); drawActive(); });
  document.addEventListener('lvthemechange', function(){ if (visible()) drawActive(); });

  var awarded = LV.store.get('phys_awarded', {});
  function award(key){
    if (!awarded[key]) { awarded[key] = true; LV.store.set('phys_awarded', awarded); LV.addXP(10, 'mô phỏng mới'); }
    LV.track('sim_run', { sim: key });
  }
  function visible(){ return LV.currentMod() === 'physics'; }

  var activeSim = 'pendulum';
  var running = { pendulum: false, projectile: false, wave: false, spring: false };

  function setPlayBtn(id, on, labelOn, labelOff){ $(id).textContent = on ? (labelOn || '⏸ Tạm dừng') : (labelOff || '▶ Chạy'); }

  document.querySelectorAll('#sim-tabs .tab').forEach(function(tab){
    tab.addEventListener('click', function(){
      document.querySelectorAll('#sim-tabs .tab').forEach(function(t){ t.classList.toggle('active', t === tab); });
      activeSim = tab.getAttribute('data-sim');
      document.querySelectorAll('#mod-physics .sim-pane').forEach(function(p){ p.hidden = p.id !== 'sim-' + activeSim; });
      resizeActive();
    });
  });

  function resizeActive(){
    if (activeSim === 'pendulum') pendResize();
    else if (activeSim === 'projectile') projResize();
    else if (activeSim === 'wave') waveResize();
    else if (activeSim === 'spring') sprResize();
    else if (activeSim === 'physplot') document.dispatchEvent(new CustomEvent('physplot-show'));
  }
  function drawActive(){
    if (activeSim === 'pendulum') pendDraw();
    else if (activeSim === 'projectile') projDraw();
    else if (activeSim === 'wave') waveDraw();
    else if (activeSim === 'spring') sprDraw();
    else if (activeSim === 'physplot') document.dispatchEvent(new CustomEvent('physplot-show'));
  }

  function grid(ctx, w, h, step){
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    ctx.beginPath();
    for (var x = 0; x <= w; x += step) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); }
    for (var y = 0; y <= h; y += step) { ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); }
    ctx.stroke();
  }

  var lastT = performance.now(), loopOn = false;
  function masterLoop(now){
    var dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    if (visible()) {
      if (activeSim === 'pendulum' && running.pendulum) { pendPhysics(dt); pendDraw(); }
      else if (activeSim === 'projectile' && running.projectile) { projPhysics(dt); projDraw(); }
      else if (activeSim === 'wave' && running.wave) { waveT += dt; waveDraw(); }
      else if (activeSim === 'spring' && running.spring) { SP.t += dt; sprDraw(); }
    }
    requestAnimationFrame(masterLoop);
  }

  /* ---------------- Con lắc đơn ---------------- */
  var PS = { L: 1, g: 9.81, th: Math.PI / 6, om: 0, t: 0, ctx: null, cw: 0, ch: 0, trail: [] };
  function pendPhysics(dt){
    var n = 8, h = dt / n;
    for (var i = 0; i < n; i++) {           // Euler bán ẩn, chia nhỏ bước để ổn định
      PS.om += -(PS.g / PS.L) * Math.sin(PS.th) * h;
      PS.th += PS.om * h;
    }
    PS.t += dt;
    $('pend-th').textContent = (PS.th * 180 / Math.PI).toFixed(1) + '°';
    $('pend-t').textContent = PS.t.toFixed(2) + ' s';
    $('pend-v').textContent = Math.abs(PS.om * PS.L).toFixed(2) + ' m/s';
  }
  function pendResize(){
    var f = LV.fitCanvas($('cv-pendulum'), 360);
    PS.ctx = f.ctx; PS.cw = f.w; PS.ch = f.h;
    pendDraw();
  }
  function pendDraw(){
    var ctx = PS.ctx; if (!ctx) return;
    var w = PS.cw, h = PS.ch;
    ctx.clearRect(0, 0, w, h);
    grid(ctx, w, h, 30);
    var scale = (h - 80) / 2;
    var px = w / 2, py = 34;
    ctx.fillStyle = C.axis; ctx.fillRect(px - 60, py - 8, 120, 6);
    var bx = px + PS.L * scale * Math.sin(PS.th), by = py + PS.L * scale * Math.cos(PS.th);
    // đường thẳng đứng
    ctx.setLineDash([4, 5]); ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + PS.L * scale + 20); ctx.stroke(); ctx.setLineDash([]);
    if (running.pendulum) { PS.trail.push({ x: bx, y: by }); if (PS.trail.length > 70) PS.trail.shift(); }
    for (var i = 1; i < PS.trail.length; i++) {
      ctx.strokeStyle = 'rgba(139,92,246,' + (i / PS.trail.length * 0.5) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(PS.trail[i - 1].x, PS.trail[i - 1].y); ctx.lineTo(PS.trail[i].x, PS.trail[i].y); ctx.stroke();
    }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fill();
    var gr = ctx.createRadialGradient(bx - 5, by - 5, 2, bx, by, 18);
    gr.addColorStop(0, '#d9c8ff'); gr.addColorStop(1, C.phys);
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(bx, by, 17, 0, 7); ctx.fill();
    // cung góc
    ctx.strokeStyle = C.orange; ctx.lineWidth = 2;
    ctx.beginPath();
    var a0 = Math.PI / 2, a1 = Math.PI / 2 - PS.th;
    ctx.arc(px, py, 46, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
    ctx.fillStyle = C.text; ctx.font = '600 13px "Be Vietnam Pro", sans-serif';
    ctx.fillText('θ', px + (PS.th > 0 ? 8 : -18), py + 66);
    ctx.fillText('L = ' + PS.L.toFixed(2) + ' m', 12, h - 14);
  }
  function pendReset(){
    PS.th = parseFloat($('pend-a').value) * Math.PI / 180;
    PS.om = 0; PS.t = 0; PS.trail = [];
    $('pend-th').textContent = (PS.th * 180 / Math.PI).toFixed(1) + '°';
    $('pend-t').textContent = '0.00 s'; $('pend-v').textContent = '0.00 m/s';
    pendDraw();
  }
  function pendPeriod(){ $('pend-T').textContent = (2 * Math.PI * Math.sqrt(PS.L / PS.g)).toFixed(2) + ' s'; }
  $('pend-l').addEventListener('input', function(){ PS.L = parseFloat(this.value); $('pend-l-v').textContent = PS.L.toFixed(2) + ' m'; pendPeriod(); pendDraw(); });
  $('pend-g').addEventListener('input', function(){ PS.g = parseFloat(this.value); $('pend-g-v').textContent = PS.g.toFixed(2) + ' m/s²'; pendPeriod(); });
  $('pend-a').addEventListener('input', function(){ $('pend-a-v').textContent = this.value + '°'; pendReset(); });
  $('pend-reset').addEventListener('click', pendReset);
  $('pend-play').addEventListener('click', function(){
    running.pendulum = !running.pendulum;
    if (running.pendulum) award('pendulum');
    setPlayBtn('pend-play', running.pendulum);
  });

  /* ---------------- Ném xiên ---------------- */
  var PJ = { v: 20, a: 45 * Math.PI / 180, g: 9.81, t: 0, ctx: null, cw: 0, ch: 0, done: false };
  function projT(){ return 2 * PJ.v * Math.sin(PJ.a) / PJ.g; }
  function projResize(){
    var f = LV.fitCanvas($('cv-projectile'), 360);
    PJ.ctx = f.ctx; PJ.cw = f.w; PJ.ch = f.h;
    projReadouts(); projDraw();
  }
  function projScale(){
    // tỉ lệ cố định theo giá trị lớn nhất của thanh trượt để so sánh được giữa các lần ném
    var R = PJ.v * PJ.v / PJ.g, H = PJ.v * PJ.v / (2 * PJ.g);
    return Math.min((PJ.cw - 70) / Math.max(R, 1), (PJ.ch - 70) / Math.max(H, 1));
  }
  function projReset(){
    PJ.t = 0; PJ.done = false; running.projectile = false;
    setPlayBtn('proj-play', false, '', '▶ Ném');
    $('proj-y').textContent = '0.0 m';
    projReadouts(); projDraw();
  }
  function projReadouts(){
    var R = PJ.v * PJ.v * Math.sin(2 * PJ.a) / PJ.g, H = Math.pow(PJ.v * Math.sin(PJ.a), 2) / (2 * PJ.g);
    $('proj-R').textContent = R.toFixed(1) + ' m';
    $('proj-H').textContent = H.toFixed(1) + ' m';
    $('proj-t').textContent = projT().toFixed(2) + ' s';
  }
  function projPhysics(dt){
    if (PJ.done) return;
    PJ.t += dt;
    if (PJ.t >= projT()) { PJ.t = projT(); PJ.done = true; running.projectile = false; setPlayBtn('proj-play', false, '', '↻ Ném lại'); }
    $('proj-y').textContent = Math.max(0, projY(PJ.t)).toFixed(1) + ' m';
  }
  function projX(t){ return PJ.v * Math.cos(PJ.a) * t; }
  function projY(t){ return PJ.v * Math.sin(PJ.a) * t - 0.5 * PJ.g * t * t; }
  function projDraw(){
    var ctx = PJ.ctx; if (!ctx) return;
    var w = PJ.cw, h = PJ.ch;
    ctx.clearRect(0, 0, w, h);
    var s = projScale(), ox = 40, oy = h - 34;
    // lưới theo mét
    var stepM = s * 5 > 30 ? 5 : 10;
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.fillStyle = C.axis; ctx.font = '11px sans-serif';
    for (var m = 0; ox + m * s < w; m += stepM) { ctx.beginPath(); ctx.moveTo(ox + m * s, 0); ctx.lineTo(ox + m * s, oy); ctx.stroke(); ctx.fillText(m + '', ox + m * s - 4, oy + 16); }
    for (var mm = stepM; oy - mm * s > 0; mm += stepM) { ctx.beginPath(); ctx.moveTo(ox, oy - mm * s); ctx.lineTo(w, oy - mm * s); ctx.stroke(); ctx.fillText(mm + '', 12, oy - mm * s + 4); }
    ctx.fillStyle = 'rgba(18,168,116,.12)'; ctx.fillRect(0, oy, w, h - oy);
    ctx.strokeStyle = C.axis; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
    // quỹ đạo dự kiến
    var T = projT();
    ctx.strokeStyle = C.phys; ctx.globalAlpha = .35; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i <= 80; i++) { var tt = T * i / 80, xx = ox + projX(tt) * s, yy = oy - projY(tt) * s; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    // đường đã bay
    ctx.strokeStyle = C.phys; ctx.lineWidth = 3; ctx.beginPath();
    for (var j = 0; j <= 60; j++) { var t2 = PJ.t * j / 60, x2 = ox + projX(t2) * s, y2 = oy - projY(t2) * s; if (j === 0) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2); }
    ctx.stroke();
    // vector vận tốc ban đầu
    ctx.strokeStyle = C.orange; ctx.lineWidth = 2.5;
    var vx = Math.cos(PJ.a) * 50, vy = Math.sin(PJ.a) * 50;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + vx, oy - vy); ctx.stroke();
    ctx.fillStyle = C.orange; ctx.font = '600 12px sans-serif'; ctx.fillText('v₀', ox + vx + 4, oy - vy - 4);
    // vật (đổi hình theo chủ đề yêu thích)
    var skin = window.LVTheme ? window.LVTheme.skin() : null;
    var cx = ox + projX(PJ.t) * s, cy = oy - Math.max(0, projY(PJ.t)) * s;
    if (skin === 'tank') {
      ctx.save(); ctx.translate(ox, oy);
      ctx.fillStyle = '#3b4a2a'; ctx.fillRect(-34, -10, 60, 10); ctx.fillStyle = '#5f7a3a'; ctx.fillRect(-30, -22, 52, 12);
      ctx.fillStyle = '#7a9a4a'; ctx.beginPath(); ctx.arc(-6, -22, 13, Math.PI, 0); ctx.fill();
      ctx.translate(-6, -22); ctx.rotate(-PJ.a); ctx.fillStyle = '#4e6430'; ctx.fillRect(0, -3, 40, 6);
      ctx.restore();
      ctx.fillStyle = '#3b4a2a'; ctx.beginPath(); ctx.ellipse(cx, cy, 7, 4, -Math.atan2(PJ.v * Math.sin(PJ.a) - PJ.g * PJ.t, PJ.v * Math.cos(PJ.a)), 0, 7); ctx.fill();
      if (PJ.t < 0.15 && running.projectile) { ctx.fillStyle = 'rgba(255,170,60,.8)'; ctx.beginPath(); ctx.arc(ox - 6 + Math.cos(PJ.a) * 44, oy - 22 - Math.sin(PJ.a) * 44, 10, 0, 7); ctx.fill(); }
    } else if (skin === 'rocket') {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.atan2(PJ.v * Math.sin(PJ.a) - PJ.g * PJ.t, PJ.v * Math.cos(PJ.a)) + Math.PI / 2);
      ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(0, -14); ctx.lineTo(6, 10); ctx.fill(); ctx.fillStyle = '#ffb84d'; ctx.fillRect(-3, 10, 6, 6); ctx.restore();
    } else if (skin === 'ball') {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, 7); ctx.fill();
    } else { ctx.fillStyle = C.pink; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 7); ctx.fill(); }
    if (skin && window.LVTheme.active()) { ctx.fillStyle = C.text; ctx.font = '600 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(window.LVTheme.active().emoji + ' ' + window.LVTheme.active().n.shooter + ' → ' + window.LVTheme.active().n.obj, 50, 22); }
    if (PJ.done) {
      ctx.fillStyle = C.ok || C.accent2; ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Chạm đất · L = ' + projX(PJ.t).toFixed(1) + ' m', Math.max(10, Math.min(cx - 70, w - 200)), Math.max(cy - 18, 20));
    }
  }
  function projInput(){
    PJ.v = parseFloat($('proj-v').value); PJ.a = parseFloat($('proj-a').value) * Math.PI / 180; PJ.g = parseFloat($('proj-g').value);
    $('proj-v-v').textContent = PJ.v + ' m/s'; $('proj-a-v').textContent = $('proj-a').value + '°'; $('proj-g-v').textContent = PJ.g.toFixed(2) + ' m/s²';
    projReset();
  }
  ['proj-v','proj-a','proj-g'].forEach(function(id){ $(id).addEventListener('input', projInput); });
  $('proj-reset').addEventListener('click', projReset);
  $('proj-play').addEventListener('click', function(){
    if (PJ.done) { PJ.t = 0; PJ.done = false; }
    running.projectile = !running.projectile;
    if (running.projectile) award('projectile');
    setPlayBtn('proj-play', running.projectile, '⏸ Tạm dừng', '▶ Tiếp tục');
  });

  /* ---------------- Sóng cơ ---------------- */
  var WV = { A: 40, f: 1, v: 120, ctx: null, cw: 0, ch: 0 }, waveT = 0;
  function waveResize(){ var f = LV.fitCanvas($('cv-wave'), 360); WV.ctx = f.ctx; WV.cw = f.w; WV.ch = f.h; waveReadouts(); waveDraw(); }
  function waveReadouts(){ $('wave-l').textContent = (WV.v / WV.f).toFixed(0) + ' px'; $('wave-t').textContent = (1 / WV.f).toFixed(2) + ' s'; }
  function waveDraw(){
    var ctx = WV.ctx; if (!ctx) return;
    var w = WV.cw, h = WV.ch, mid = h / 2;
    ctx.clearRect(0, 0, w, h);
    grid(ctx, w, h, 30);
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
    var lam = WV.v / WV.f, k = 2 * Math.PI / lam, om = 2 * Math.PI * WV.f;
    function u(x){ return WV.A * Math.cos(om * waveT - k * x); }
    // phần tử môi trường
    ctx.fillStyle = C.accent2;
    for (var x = 10; x <= w; x += 16) { ctx.beginPath(); ctx.arc(x, mid - u(x), 3, 0, 7); ctx.fill(); }
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.beginPath();
    for (var x2 = 0; x2 <= w; x2 += 2) { var y = mid - u(x2); if (x2 === 0) ctx.moveTo(x2, y); else ctx.lineTo(x2, y); }
    ctx.stroke();
    // phần tử đánh dấu
    var mx = Math.round(w * 0.35 / 16) * 16 + 10;
    ctx.fillStyle = C.bad; ctx.beginPath(); ctx.arc(mx, mid - u(mx), 7, 0, 7); ctx.fill();
    ctx.setLineDash([3, 4]); ctx.strokeStyle = C.bad; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(mx, mid - WV.A - 10); ctx.lineTo(mx, mid + WV.A + 10); ctx.stroke(); ctx.setLineDash([]);
    // bước sóng
    var x0 = 20, y0 = mid + WV.A + 34;
    if (x0 + lam < w) {
      ctx.strokeStyle = C.orange; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + lam, y0); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y0 + 6); ctx.moveTo(x0 + lam, y0 - 6); ctx.lineTo(x0 + lam, y0 + 6); ctx.stroke();
      ctx.fillStyle = C.orange; ctx.font = '600 13px sans-serif'; ctx.fillText('λ = ' + lam.toFixed(0) + ' px', x0 + lam / 2 - 30, y0 + 20);
    }
    ctx.fillStyle = C.text; ctx.font = '12px sans-serif'; ctx.fillText('t = ' + waveT.toFixed(2) + ' s', 12, 20);
  }
  $('wave-a').addEventListener('input', function(){ WV.A = parseFloat(this.value); $('wave-a-v').textContent = WV.A + ' px'; waveDraw(); });
  $('wave-f').addEventListener('input', function(){ WV.f = parseFloat(this.value); $('wave-f-v').textContent = WV.f.toFixed(1) + ' Hz'; waveReadouts(); waveDraw(); });
  $('wave-v').addEventListener('input', function(){ WV.v = parseFloat(this.value); $('wave-v-v').textContent = WV.v + ' px/s'; waveReadouts(); waveDraw(); });
  $('wave-play').addEventListener('click', function(){
    running.wave = !running.wave; if (running.wave) award('wave');
    setPlayBtn('wave-play', running.wave);
  });

  /* ---------------- Con lắc lò xo ---------------- */
  var SP = { m: 0.5, k: 20, A: 0.10, t: 0, ctx: null, cw: 0, ch: 0 };
  function sprResize(){ var f = LV.fitCanvas($('cv-spring'), 360); SP.ctx = f.ctx; SP.cw = f.w; SP.ch = f.h; sprReadouts(); sprDraw(); }
  function sprReadouts(){ $('spr-T').textContent = (2 * Math.PI * Math.sqrt(SP.m / SP.k)).toFixed(2) + ' s'; }
  function sprDraw(){
    var ctx = SP.ctx; if (!ctx) return;
    var w = SP.cw, h = SP.ch;
    ctx.clearRect(0, 0, w, h);
    grid(ctx, w, h, 30);
    var om = Math.sqrt(SP.k / SP.m), x = SP.A * Math.cos(om * SP.t), v = -SP.A * om * Math.sin(om * SP.t);
    var wd = 0.5 * SP.m * v * v * 1000, wt = 0.5 * SP.k * x * x * 1000;
    $('spr-x').textContent = (x * 100).toFixed(1) + ' cm';
    $('spr-wd').textContent = wd.toFixed(0) + ' mJ';
    $('spr-wt').textContent = wt.toFixed(0) + ' mJ';
    var floorY = h * 0.55, wallX = 40, eqX = w * 0.5, pxPerM = Math.min(900, (w * 0.4) / 0.2);
    var bx = eqX + x * pxPerM, bw = 30 + SP.m * 20;
    ctx.fillStyle = C.axis; ctx.fillRect(wallX - 14, floorY - 90, 14, 92); ctx.fillRect(wallX - 14, floorY, w, 4);
    // vạch cân bằng
    ctx.setLineDash([4, 4]); ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(eqX, floorY - 100); ctx.lineTo(eqX, floorY + 20); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = C.text; ctx.font = '12px sans-serif'; ctx.fillText('O', eqX - 4, floorY + 34);
    ctx.fillText('−A', eqX - SP.A * pxPerM - 8, floorY + 34); ctx.fillText('+A', eqX + SP.A * pxPerM - 8, floorY + 34);
    // lò xo
    var y0 = floorY - bw / 2, x1 = bx - bw / 2, coils = 14;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wallX, y0);
    var seg = (x1 - wallX - 20) / coils;
    ctx.lineTo(wallX + 10, y0);
    for (var i = 0; i < coils; i++) ctx.lineTo(wallX + 10 + seg * (i + .5), y0 + (i % 2 ? 12 : -12));
    ctx.lineTo(x1 - 10, y0); ctx.lineTo(x1, y0); ctx.stroke();
    // vật
    ctx.fillStyle = C.phys; ctx.fillRect(x1, floorY - bw, bw, bw);
    ctx.fillStyle = '#fff'; ctx.font = '700 12px sans-serif'; ctx.fillText('m', bx - 5, floorY - bw / 2 + 4);
    // thanh năng lượng
    var W = wd + wt || 1, barW = Math.min(260, w - 60), bx0 = 30, by0 = h - 70;
    ctx.fillStyle = C.text; ctx.font = '600 12px sans-serif'; ctx.fillText('Động năng', bx0, by0 - 6); ctx.fillText('Thế năng', bx0, by0 + 30);
    ctx.fillStyle = C.grid; ctx.fillRect(bx0 + 76, by0 - 18, barW, 14); ctx.fillRect(bx0 + 76, by0 + 18, barW, 14);
    ctx.fillStyle = C.accent2; ctx.fillRect(bx0 + 76, by0 - 18, barW * wd / W, 14);
    ctx.fillStyle = C.orange; ctx.fillRect(bx0 + 76, by0 + 18, barW * wt / W, 14);
  }
  function sprInput(){
    SP.m = parseFloat($('spr-m').value); SP.k = parseFloat($('spr-k').value); SP.A = parseFloat($('spr-a').value) / 100;
    $('spr-m-v').textContent = SP.m.toFixed(2) + ' kg'; $('spr-k-v').textContent = SP.k + ' N/m'; $('spr-a-v').textContent = Math.round(SP.A * 100) + ' cm';
    sprReadouts(); sprDraw();
  }
  ['spr-m','spr-k','spr-a'].forEach(function(id){ $(id).addEventListener('input', sprInput); });
  $('spr-reset').addEventListener('click', function(){ SP.t = 0; sprDraw(); });
  $('spr-play').addEventListener('click', function(){
    running.spring = !running.spring; if (running.spring) award('spring');
    setPlayBtn('spr-play', running.spring);
  });

  document.addEventListener('modshow', function(e){
    if (e.detail !== 'physics') return;
    resizeActive();
    if (!loopOn) { loopOn = true; lastT = performance.now(); requestAnimationFrame(masterLoop); }
  });
  document.addEventListener('lvresize', function(){ if (visible()) resizeActive(); });
})();
