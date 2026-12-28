(function(){
  if (!window.LV) return;
  var input = document.getElementById('fn-input');
  var canvas = document.getElementById('fn-canvas');
  var coord = document.getElementById('fn-coord');
  var legend = document.getElementById('fn-legend');
  var errEl = document.getElementById('fn-err');
  var COLORS = ['--c-math', '--accent', '--c-chem', '--c-circ', '--c-phys', '--c-geo'];
  var view = { cx: 0, cy: 0, scale: 10 }; // scale = nửa chiều rộng theo đơn vị x
  var fns = [], W = 0, H = 420, plottedSet = {}, marks = [];

  function niceStep(range){
    var raw = range / 10, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }
  function bounds(){
    var xr = view.scale, yr = view.scale * H / W;
    return { x0: view.cx - xr, x1: view.cx + xr, y0: view.cy - yr, y1: view.cy + yr };
  }

  function parseAll(){
    var parts = input.value.split(/;|\n/).map(function(s){ return s.trim().replace(/^\s*(y|f\(x\)|g\(x\)|h\(x\))\s*=\s*/i, ''); }).filter(Boolean).slice(0, 6);
    var out = [], errs = [];
    parts.forEach(function(p, i){
      try { var f = LV.compile(p, ['x']); f({ x: 0.5 }); out.push({ src: p, f: f, color: COLORS[i % COLORS.length] }); }
      catch (e) { errs.push('“' + p + '”: ' + e.message); }
    });
    errEl.textContent = errs.length ? 'Lỗi — ' + errs.join(' · ') : '';
    return out;
  }

  function draw(){
    var f = LV.fitCanvas(canvas, H), ctx = f.ctx; W = f.w;
    var b = bounds();
    var px = function(x){ return (x - b.x0) / (b.x1 - b.x0) * W; };
    var py = function(y){ return H - (y - b.y0) / (b.y1 - b.y0) * H; };
    ctx.clearRect(0, 0, W, H);
    var st = niceStep(b.x1 - b.x0);
    ctx.lineWidth = 1;
    ctx.strokeStyle = LV.css('--cv-grid');
    ctx.beginPath();
    for (var gx = Math.ceil(b.x0 / st) * st; gx <= b.x1; gx += st) { ctx.moveTo(px(gx) + .5, 0); ctx.lineTo(px(gx) + .5, H); }
    for (var gy = Math.ceil(b.y0 / st) * st; gy <= b.y1; gy += st) { ctx.moveTo(0, py(gy) + .5); ctx.lineTo(W, py(gy) + .5); }
    ctx.stroke();
    var axX = Math.min(Math.max(py(0), 0), H), axY = Math.min(Math.max(px(0), 0), W);
    ctx.strokeStyle = LV.css('--cv-axis'); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, axX); ctx.lineTo(W, axX); ctx.moveTo(axY, 0); ctx.lineTo(axY, H); ctx.stroke();
    ctx.fillStyle = LV.css('--cv-axis'); ctx.font = '11px sans-serif';
    function lab(v){ return +v.toFixed(6) + ''; }
    for (var lx = Math.ceil(b.x0 / st) * st; lx <= b.x1; lx += st) if (Math.abs(lx) > st / 2) ctx.fillText(lab(lx), px(lx) - 6, Math.min(axX + 14, H - 4));
    for (var ly = Math.ceil(b.y0 / st) * st; ly <= b.y1; ly += st) if (Math.abs(ly) > st / 2) ctx.fillText(lab(ly), Math.min(axY + 5, W - 30), py(ly) + 4);
    ctx.fillText('O', axY + 4, axX + 14);
    ctx.font = 'italic 600 13px serif'; ctx.fillText('x', W - 12, axX - 6); ctx.fillText('y', axY + 6, 14);

    fns.forEach(function(fn){
      ctx.strokeStyle = LV.css(fn.color); ctx.lineWidth = 2.6; ctx.beginPath();
      var pen = false, prevY = null, yr = b.y1 - b.y0;
      for (var sx = 0; sx <= W; sx += 1) {
        var x = b.x0 + sx / W * (b.x1 - b.x0), y;
        try { y = fn.f({ x: x }); } catch (e) { y = NaN; }
        if (!isFinite(y) || (prevY !== null && Math.abs(y - prevY) > yr * 1.5)) { pen = false; prevY = isFinite(y) ? y : null; continue; }
        var cy = Math.max(-1000, Math.min(H + 1000, py(y)));
        if (!pen) { ctx.moveTo(sx, cy); pen = true; } else ctx.lineTo(sx, cy);
        prevY = y;
      }
      ctx.stroke();
    });
    marks.forEach(function(mk){
      var X = px(mk.x), Y = py(mk.y);
      if (X < -20 || X > W + 20 || Y < -20 || Y > H + 20) return;
      ctx.setLineDash([3, 4]); ctx.strokeStyle = LV.css('--cv-axis'); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, axX); ctx.moveTo(X, Y); ctx.lineTo(axY, Y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = mk.color ? LV.css(mk.color) : LV.css('--c-circ');
      ctx.beginPath(); ctx.arc(X, Y, 5.5, 0, 7); ctx.fill();
      ctx.strokeStyle = LV.css('--surface'); ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '700 12px "Be Vietnam Pro", sans-serif'; ctx.fillStyle = LV.css('--cv-text');
      var lab = (mk.label ? mk.label + ' ' : '') + '(' + LV.fmt(mk.x, 2) + '; ' + LV.fmt(mk.y, 2) + ')';
      var tw = ctx.measureText(lab).width;
      var lx = Math.min(W - tw - 6, X + 8), ly = Y - 10 < 14 ? Y + 20 : Y - 10;
      ctx.fillStyle = LV.css('--surface'); ctx.globalAlpha = .85; ctx.fillRect(lx - 3, ly - 12, tw + 6, 16); ctx.globalAlpha = 1;
      ctx.fillStyle = LV.css('--cv-text'); ctx.fillText(lab, lx, ly);
    });
    legend.innerHTML = fns.map(function(fn){ return '<span><i style="background:var(' + fn.color + ')"></i>y = ' + LV.esc(fn.src) + '</span>'; }).join('');
  }

  function plot(award){
    marks = [];
    fns = parseAll();
    draw();
    if (award) {
      var fresh = fns.filter(function(f){ return !plottedSet[f.src]; });
      if (fresh.length) {
        fresh.forEach(function(f){ plottedSet[f.src] = true; });
        LV.addXP(5, 'đồ thị mới');
        LV.track('plot', { fns: fns.map(function(f){ return f.src; }) });
      }
    }
  }

  function zoom(k, ax, ay){
    var b = bounds();
    var mx = ax == null ? view.cx : b.x0 + ax / W * (b.x1 - b.x0);
    var my = ay == null ? view.cy : b.y1 - ay / H * (b.y1 - b.y0);
    view.scale = Math.min(500, Math.max(0.05, view.scale * k));
    var nb = bounds();
    if (ax != null) { view.cx = mx - (ax / W - .5) * (nb.x1 - nb.x0); view.cy = my + (ay / H - .5) * (nb.y1 - nb.y0); }
    draw();
  }

  canvas.addEventListener('wheel', function(e){ e.preventDefault(); var r = canvas.getBoundingClientRect(); zoom(e.deltaY > 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  var drag = null;
  canvas.addEventListener('pointerdown', function(e){ drag = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointerup', function(){ drag = null; });
  canvas.addEventListener('pointermove', function(e){
    var r = canvas.getBoundingClientRect(), b = bounds();
    var x = b.x0 + (e.clientX - r.left) / W * (b.x1 - b.x0), y = b.y1 - (e.clientY - r.top) / H * (b.y1 - b.y0);
    var s = 'x = ' + x.toFixed(2) + ', y = ' + y.toFixed(2);
    if (fns[0]) { var fy = fns[0].f({ x: x }); if (isFinite(fy)) s += '  ·  f(x) = ' + fy.toFixed(3); }
    coord.textContent = s;
    if (drag) {
      view.cx = drag.cx - (e.clientX - drag.x) / W * (b.x1 - b.x0);
      view.cy = drag.cy + (e.clientY - drag.y) / H * (b.y1 - b.y0);
      draw();
    }
  });
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'none';

  document.getElementById('fn-zin').addEventListener('click', function(){ zoom(1 / 1.5); });
  document.getElementById('fn-zout').addEventListener('click', function(){ zoom(1.5); });
  document.getElementById('fn-zreset').addEventListener('click', function(){ view = { cx: 0, cy: 0, scale: 10 }; draw(); });
  document.getElementById('fn-plot').addEventListener('click', function(){ plot(true); });
  input.addEventListener('keydown', function(e){ if (e.key === 'Enter') plot(true); });
  document.querySelectorAll('#fn-presets button').forEach(function(b){
    b.addEventListener('click', function(){ input.value = b.getAttribute('data-fn'); plot(true); });
  });

  document.addEventListener('modshow', function(e){ if (e.detail === 'math') plot(false); });
  window.LVMath = {
    set: function(srcList, mk, v){ input.value = srcList.join('; '); fns = parseAll(); marks = mk || []; if (v) view = v; draw(); },
    clearMarks: function(){ marks = []; },
    compileAll: parseAll
  };
  document.addEventListener('lvresize', function(){ if (LV.currentMod() === 'math') draw(); });
  document.addEventListener('lvtheme', function(){ if (LV.currentMod() === 'math') draw(); });
})();
