(function(){
  if (!window.LV) return;
  var input = document.getElementById('pp-input');
  var canvas = document.getElementById('pp-canvas');
  var errEl = document.getElementById('pp-err');
  var XMIN = 0, XMAX = 30;
  var plotted = {};

  function niceStep(range){
    var raw = range / 8, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }

  function plot(award){
    var src = input.value.trim();
    var expr = src.replace(/^\s*y\s*(\(\s*x\s*\))?\s*=\s*/i, '');
    var f = LV.fitCanvas(canvas, 360), ctx = f.ctx, w = f.w, h = f.h;
    ctx.clearRect(0, 0, w, h);
    var fn;
    try { fn = LV.compile(expr, ['x']); fn({ x: 1 }); errEl.textContent = ''; }
    catch (err) { errEl.textContent = 'Biểu thức chưa đúng: ' + err.message; return; }

    var ys = [];
    for (var i = 0; i <= 300; i++) { var y = fn({ x: XMIN + (XMAX - XMIN) * i / 300 }); if (isFinite(y)) ys.push(y); }
    if (!ys.length) { errEl.textContent = 'Hàm không xác định trên đoạn [0; 30].'; return; }
    var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys);
    lo = Math.min(lo, 0); hi = Math.max(hi, 0);
    if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    var pad = (hi - lo) * 0.1; hi += pad; lo -= pad * (lo < 0 ? 1 : 0.2);
    var L = 46, B = 30;
    var px = function(x){ return L + (x - XMIN) / (XMAX - XMIN) * (w - L - 14); };
    var py = function(y){ return (h - B) - (y - lo) / (hi - lo) * (h - B - 14); };

    ctx.strokeStyle = LV.css('--cv-grid'); ctx.lineWidth = 1; ctx.fillStyle = LV.css('--cv-axis'); ctx.font = '11px sans-serif';
    for (var gx = 0; gx <= XMAX; gx += 5) { ctx.beginPath(); ctx.moveTo(px(gx), 14); ctx.lineTo(px(gx), h - B); ctx.stroke(); ctx.fillText(gx, px(gx) - 4, h - B + 16); }
    var st = niceStep(hi - lo);
    for (var gy = Math.ceil(lo / st) * st; gy <= hi; gy += st) { ctx.beginPath(); ctx.moveTo(L, py(gy)); ctx.lineTo(w - 14, py(gy)); ctx.stroke(); ctx.fillText(+gy.toFixed(6), 6, py(gy) + 4); }
    ctx.strokeStyle = LV.css('--cv-axis'); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(L, 14); ctx.lineTo(L, h - B); ctx.moveTo(L, py(0)); ctx.lineTo(w - 14, py(0)); ctx.stroke();

    ctx.strokeStyle = LV.css('--c-phys'); ctx.lineWidth = 2.6; ctx.beginPath();
    var pen = false, prev = null;
    for (var sx = 0; sx <= 600; sx++) {
      var x = XMIN + (XMAX - XMIN) * sx / 600, yv = fn({ x: x });
      if (!isFinite(yv) || (prev !== null && Math.abs(yv - prev) > (hi - lo))) { pen = false; prev = isFinite(yv) ? yv : null; continue; }
      if (!pen) { ctx.moveTo(px(x), py(yv)); pen = true; } else ctx.lineTo(px(x), py(yv));
      prev = yv;
    }
    ctx.stroke();
    ctx.fillStyle = LV.css('--cv-text'); ctx.font = '600 12px sans-serif';
    ctx.fillText('y = ' + expr, L + 8, 30);
    if (award && !plotted[expr]) { plotted[expr] = true; LV.addXP(3, 'vẽ đồ thị'); LV.track('physplot', { expr: expr }); }
  }

  document.getElementById('pp-plot').addEventListener('click', function(){ plot(true); });
  input.addEventListener('keydown', function(e){ if (e.key === 'Enter') plot(true); });
  document.querySelectorAll('#pp-presets button').forEach(function(b){
    b.addEventListener('click', function(){ input.value = b.getAttribute('data-fn'); plot(true); });
  });
  document.addEventListener('physplot-show', function(){ plot(false); });
})();
