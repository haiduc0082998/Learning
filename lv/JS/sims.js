/* =========================================================
   Phòng mô phỏng tương tác (lấy cảm hứng từ PhET)
   Mỗi mô phỏng: kéo thả, thanh trượt, số liệu đo trực tiếp.
   ========================================================= */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, fmt = LV.fmt;
  var C = {};
  function colors(){ C = { bg: LV.css('--cv-bg'), grid: LV.css('--cv-grid'), grid2: LV.css('--cv-grid2'), axis: LV.css('--cv-axis'), text: LV.css('--cv-text'), ink: LV.css('--cv-ink'), acc: LV.css('--accent'), ok: LV.css('--ok'), bad: LV.css('--bad'), phys: LV.css('--c-phys'), circ: LV.css('--c-circ'), chem: LV.css('--c-chem'), math: LV.css('--c-math'), geo: LV.css('--c-geo'), surf: LV.css('--surface'), warn: LV.css('--warn') }; }
  colors(); document.addEventListener('lvtheme', colors);

  /* ---------- Khung giao diện chung ---------- */
  function layout(host, H){
    host.innerHTML = '<div class="sim-grid"><div class="stage sim-stage-x"><canvas></canvas></div><div class="sim-side"></div></div>';
    var cv = host.querySelector('canvas'), side = host.querySelector('.sim-side'), S = { cv: cv, side: side, H: H || 420 };
    S.fit = function(){ var f = LV.fitCanvas(cv, S.H); S.ctx = f.ctx; S.w = f.w; S.h = f.h; };
    S.fit();
    S.pos = function(e){ var r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return { x: t.clientX - r.left, y: t.clientY - r.top }; };
    return S;
  }
  function slider(side, o){
    var d = document.createElement('div'); d.className = 'ctl';
    d.innerHTML = '<label>' + o.label + ' <span class="val"></span></label><input type="range" min="' + o.min + '" max="' + o.max + '" step="' + o.step + '" value="' + o.val + '">';
    side.appendChild(d);
    var inp = d.querySelector('input'), val = d.querySelector('.val');
    function upd(){ val.textContent = (o.fmt ? o.fmt(+inp.value) : fmt(+inp.value, 2)) + (o.unit ? ' ' + o.unit : ''); }
    inp.addEventListener('input', function(){ upd(); if (o.on) o.on(+inp.value); }); upd();
    return { get: function(){ return +inp.value; }, set: function(v){ inp.value = v; upd(); }, el: inp };
  }
  function select(side, label, opts, on, val){
    var d = document.createElement('div'); d.className = 'ctl';
    d.innerHTML = '<label>' + label + '</label><select style="width:100%">' + opts.map(function(o, i){ return '<option value="' + i + '">' + esc(o[0]) + '</option>'; }).join('') + '</select>';
    side.appendChild(d); var s = d.querySelector('select'); if (val != null) s.value = val;
    s.addEventListener('change', function(){ on(opts[+s.value], +s.value); });
    return s;
  }
  function buttons(side, list){ var d = document.createElement('div'); d.className = 'sim-btns'; list.forEach(function(b){ var x = document.createElement('button'); x.className = 'btn ' + (b[2] || 'btn-ghost') + ' small'; x.textContent = b[0]; x.onclick = b[1]; d.appendChild(x); b.el = x; }); side.appendChild(d); return d; }
  function readouts(side, list){ var d = document.createElement('div'); d.className = 'readouts'; d.innerHTML = list.map(function(r){ return '<div>' + r[1] + '<b data-r="' + r[0] + '">—</b></div>'; }).join(''); side.appendChild(d); return function(id, v){ var b = d.querySelector('[data-r="' + id + '"]'); if (b) b.textContent = v; }; }
  function note(side, html){ var p = document.createElement('p'); p.className = 'note'; p.innerHTML = html; side.appendChild(p); return p; }
  function check(side, label, val, on){ var d = document.createElement('label'); d.className = 'note'; d.style.display = 'flex'; d.style.gap = '6px'; d.innerHTML = '<input type="checkbox"' + (val ? ' checked' : '') + '> ' + label; side.appendChild(d); var c = d.querySelector('input'); c.onchange = function(){ on(c.checked); }; return c; }
  function arrow(ctx, x1, y1, x2, y2, col, w){
    var a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
    ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w || 3;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * 8, y2 - Math.sin(a) * 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(a - 0.4) * 12, y2 - Math.sin(a - 0.4) * 12); ctx.lineTo(x2 - Math.cos(a + 0.4) * 12, y2 - Math.sin(a + 0.4) * 12); ctx.closePath(); ctx.fill();
  }
  function txt(ctx, s, x, y, col, size, align){ ctx.fillStyle = col || C.text; ctx.font = '600 ' + (size || 12) + 'px "Be Vietnam Pro", sans-serif'; ctx.textAlign = align || 'left'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function loop(fn){ var on = true, last = performance.now(); function f(now){ if (!on) return; var dt = Math.min(0.05, (now - last) / 1000); last = now; if (LV.currentMod() === 'sims') fn(dt); requestAnimationFrame(f); } requestAnimationFrame(f); return function(){ on = false; }; }
  function drag(S, onDown, onMove, onUp){
    var down = false;
    function d(e){ var p = S.pos(e); if (onDown(p) !== false) { down = true; e.preventDefault(); } }
    function m(e){ if (down) { onMove(S.pos(e)); e.preventDefault(); } }
    function u(){ if (down && onUp) onUp(); down = false; }
    S.cv.addEventListener('mousedown', d); window.addEventListener('mousemove', m); window.addEventListener('mouseup', u);
    S.cv.addEventListener('touchstart', d, { passive: false }); window.addEventListener('touchmove', m, { passive: false }); window.addEventListener('touchend', u);
    S.cv.style.touchAction = 'none';
    return function(){ window.removeEventListener('mousemove', m); window.removeEventListener('mouseup', u); window.removeEventListener('touchmove', m); window.removeEventListener('touchend', u); };
  }
  function gcd(a, b){ return b ? gcd(b, a % b) : Math.abs(a); }
  function sub(n){ return String(n).split('').map(function(c){ return '₀₁₂₃₄₅₆₇₈₉'[+c] || c; }).join(''); }
  function sup(n){ return String(n).split('').map(function(c){ return { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' }[c] || c; }).join(''); }

  var SIMS = [];

  /* ================= 1. Khúc xạ ánh sáng ================= */
  SIMS.push({ id: 'light', sub: 'phys', name: 'Khúc xạ ánh sáng', desc: 'Kéo đèn laser, đổi môi trường, quan sát định luật Snell và phản xạ toàn phần.',
    thumb: '<rect width="120" height="40" fill="#e8f4ff"/><rect y="40" width="120" height="40" fill="#9fd3f7"/><path d="M20 4L60 40L85 76" stroke="#e5484d" stroke-width="3" fill="none"/><path d="M60 40L100 4" stroke="#e5484d" stroke-width="1.5" opacity=".5"/><path d="M60 0v80" stroke="#5d6984" stroke-dasharray="3 3"/>',
    run: function(host){
      var S = layout(host, 420), MED = [['Không khí (n = 1,00)', 1.0], ['Nước (n = 1,33)', 1.33], ['Thủy tinh (n = 1,50)', 1.5], ['Kim cương (n = 2,42)', 2.42]];
      var st = { n1: 1.0, n2: 1.33, ang: 45, on: true, t: 0 };
      select(S.side, 'Môi trường phía trên', MED, function(o){ st.n1 = o[1]; }, 0);
      select(S.side, 'Môi trường phía dưới', MED, function(o){ st.n2 = o[1]; }, 1);
      var sA = slider(S.side, { label: 'Góc tới i', min: 0, max: 85, step: 1, val: 45, unit: '°', fmt: function(v){ return v; }, on: function(v){ st.ang = v; } });
      buttons(S.side, [['🔦 Bật/tắt laser', function(){ st.on = !st.on; }, 'btn-primary']]);
      var R = readouts(S.side, [['i', 'Góc tới i'], ['r', 'Góc khúc xạ r'], ['c', 'Góc tới hạn'], ['R', 'Phản xạ']]);
      note(S.side, 'n₁·sin i = n₂·sin r. Khi ánh sáng đi từ môi trường chiết quang hơn sang kém hơn và i ≥ i_gh thì xảy ra <b>phản xạ toàn phần</b>. 💡 Kéo trực tiếp đèn laser trên hình.');
      var undrag = drag(S, function(p){ return p.y < S.h / 2; }, function(p){ var dx = S.w / 2 - p.x, dy = S.h / 2 - p.y; if (dy <= 2) return; st.ang = Math.max(0, Math.min(85, Math.round(Math.atan2(Math.abs(dx), dy) * 180 / Math.PI))); sA.set(st.ang); });
      var stop = loop(function(dt){
        st.t += dt; var ctx = S.ctx, w = S.w, h = S.h, cx = w / 2, cy = h / 2, L = Math.min(w, h) * 0.46;
        ctx.clearRect(0, 0, w, h);
        function medCol(n, top){ var a = Math.min(0.55, (n - 1) * 0.35 + 0.06); return top ? 'rgba(120,180,255,' + a + ')' : 'rgba(40,140,230,' + a + ')'; }
        ctx.fillStyle = medCol(st.n1, true); ctx.fillRect(0, 0, w, cy); ctx.fillStyle = medCol(st.n2, false); ctx.fillRect(0, cy, w, h - cy);
        ctx.setLineDash([5, 5]); ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke(); ctx.setLineDash([]);
        txt(ctx, 'n₁ = ' + fmt(st.n1, 2), 12, 22); txt(ctx, 'n₂ = ' + fmt(st.n2, 2), 12, h - 12);
        var i = st.ang * Math.PI / 180, sr = st.n1 / st.n2 * Math.sin(i), tir = sr > 1;
        var cosi = Math.cos(i), cosr = tir ? 0 : Math.sqrt(1 - sr * sr);
        var Rs = tir ? 1 : Math.pow((st.n1 * cosi - st.n2 * cosr) / (st.n1 * cosi + st.n2 * cosr), 2), Rp = tir ? 1 : Math.pow((st.n1 * cosr - st.n2 * cosi) / (st.n1 * cosr + st.n2 * cosi), 2), Rf = (Rs + Rp) / 2;
        var sx = cx - L * Math.sin(i), sy = cy - L * Math.cos(i);
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.atan2(cy - sy, cx - sx)); ctx.fillStyle = '#3b3f55'; ctx.fillRect(-46, -11, 50, 22); ctx.fillStyle = '#e5484d'; ctx.fillRect(2, -5, 8, 10); ctx.restore();
        function ray(x1, y1, x2, y2, alpha){ ctx.strokeStyle = 'rgba(229,72,77,' + alpha + ')'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,' + alpha * 0.6 + ')'; ctx.lineWidth = 2; ctx.setLineDash([3, 9]); ctx.lineDashOffset = -st.t * 40; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
        if (st.on) {
          ray(sx, sy, cx, cy, 1);
          ray(cx, cy, cx + L * Math.sin(i), cy - L * Math.cos(i), Math.max(0.12, Rf));
          if (!tir) { var r = Math.asin(sr); ray(cx, cy, cx + L * Math.sin(r), cy + L * Math.cos(r), Math.max(0.15, 1 - Rf)); ctx.strokeStyle = C.circ; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, 40, Math.PI / 2 - r, Math.PI / 2, false); ctx.stroke(); txt(ctx, 'r', cx + 10, cy + 56, C.circ, 13); }
          ctx.strokeStyle = C.phys; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, 40, -Math.PI / 2 - i, -Math.PI / 2, false); ctx.stroke(); txt(ctx, 'i', cx - 18, cy - 46, C.phys, 13);
          if (tir) txt(ctx, '⚠ PHẢN XẠ TOÀN PHẦN', cx + 20, cy + 30, C.bad, 14);
        }
        R('i', st.ang + '°'); R('r', tir ? '— (không có)' : fmt(Math.asin(sr) * 180 / Math.PI, 1) + '°');
        R('c', st.n1 > st.n2 ? fmt(Math.asin(st.n2 / st.n1) * 180 / Math.PI, 1) + '°' : 'không có (n₁ < n₂)'); R('R', Math.round(Rf * 100) + '%');
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= 2. Thấu kính ================= */
  SIMS.push({ id: 'lens', sub: 'phys', name: 'Thấu kính & sự tạo ảnh', desc: 'Kéo vật, đổi tiêu cự, xem đường truyền tia sáng và tính chất ảnh.',
    thumb: '<path d="M0 40h120" stroke="#5d6984"/><ellipse cx="60" cy="40" rx="6" ry="30" fill="#bfe3ff" stroke="#2f8ff0"/><path d="M25 40V18" stroke="#e5484d" stroke-width="3"/><path d="M25 18L60 18L100 58M25 18L100 66" stroke="#f5a623" fill="none"/><path d="M100 40V62" stroke="#8b5cf6" stroke-width="3"/>',
    run: function(host){
      var S = layout(host, 400), st = { conv: true, f: 12, d: 30, h: 5 };
      select(S.side, 'Loại thấu kính', [['Thấu kính hội tụ'], ['Thấu kính phân kỳ']], function(o, i){ st.conv = i === 0; });
      var sf = slider(S.side, { label: 'Tiêu cự |f|', min: 5, max: 25, step: 0.5, val: 12, unit: 'cm', on: function(v){ st.f = v; } });
      var sd = slider(S.side, { label: 'Khoảng cách vật d', min: 2, max: 60, step: 0.5, val: 30, unit: 'cm', on: function(v){ st.d = v; } });
      slider(S.side, { label: 'Chiều cao vật h', min: 1, max: 8, step: 0.5, val: 5, unit: 'cm', on: function(v){ st.h = v; } });
      var R = readouts(S.side, [['dp', "Ảnh d'"], ['k', 'Độ phóng đại k'], ['hp', "Chiều cao ảnh h'"], ['t', 'Tính chất ảnh']]);
      note(S.side, "Công thức: 1/f = 1/d + 1/d'; k = −d'/d. Thấu kính phân kỳ có f < 0. 💡 Kéo mũi tên vật trên hình.");
      var sc = 1;
      var undrag = drag(S, function(p){ var ox = S.w / 2 - st.d * sc; return Math.abs(p.x - ox) < 24; }, function(p){ st.d = Math.max(2, Math.min(60, Math.round((S.w / 2 - p.x) / sc * 2) / 2)); sd.set(st.d); });
      var stop = loop(function(){
        var ctx = S.ctx, w = S.w, h = S.h, cx = w / 2, cy = h / 2; sc = Math.min((w / 2 - 20) / 62, 7);
        ctx.clearRect(0, 0, w, h);
        var f = st.conv ? st.f : -st.f, d = st.d;
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
        ctx.fillStyle = 'rgba(80,170,255,.25)'; ctx.strokeStyle = '#2f8ff0'; ctx.lineWidth = 2; ctx.beginPath();
        if (st.conv) ctx.ellipse(cx, cy, 9, h * 0.4, 0, 0, 7); else { ctx.moveTo(cx - 10, cy - h * 0.4); ctx.quadraticCurveTo(cx - 2, cy, cx - 10, cy + h * 0.4); ctx.lineTo(cx + 10, cy + h * 0.4); ctx.quadraticCurveTo(cx + 2, cy, cx + 10, cy - h * 0.4); ctx.closePath(); }
        ctx.fill(); ctx.stroke();
        [-1, 1].forEach(function(s){ var x = cx + s * Math.abs(f) * sc; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, cy, 3.5, 0, 7); ctx.fill(); txt(ctx, s < 0 ? (st.conv ? 'F' : "F'") : (st.conv ? "F'" : 'F'), x - 4, cy + 18); });
        txt(ctx, 'O', cx + 6, cy + 16);
        var ox = cx - d * sc, oh = st.h * sc;
        arrow(ctx, ox, cy, ox, cy - oh, C.bad, 4); txt(ctx, 'Vật', ox - 14, cy + 18, C.bad);
        var inf = Math.abs(d - f) < 1e-6, dp = inf ? Infinity : d * f / (d - f), k = inf ? Infinity : -dp / d, hp = k * st.h;
        var top = { x: ox, y: cy - oh };
        ctx.lineWidth = 1.8;
        // tia 1: song song trục chính
        ctx.strokeStyle = '#f5a623'; ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(cx, top.y); ctx.stroke();
        var Fp = st.conv ? { x: cx + f * sc, y: cy } : { x: cx + f * sc, y: cy }; // f < 0 với phân kỳ
        var dir = st.conv ? { x: Fp.x - cx, y: cy - top.y } : { x: cx - Fp.x, y: top.y - cy };
        var len = Math.hypot(dir.x, dir.y); dir.x /= len; dir.y /= len;
        ctx.beginPath(); ctx.moveTo(cx, top.y); ctx.lineTo(cx + dir.x * w, top.y + dir.y * w); ctx.stroke();
        if (!st.conv || dp < 0) { ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(cx, top.y); ctx.lineTo(cx - dir.x * w, top.y - dir.y * w); ctx.stroke(); ctx.setLineDash([]); }
        // tia 2: qua quang tâm
        ctx.strokeStyle = '#12a874'; var d2 = { x: cx - top.x, y: cy - top.y }, l2 = Math.hypot(d2.x, d2.y); d2.x /= l2; d2.y /= l2;
        ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(top.x + d2.x * w * 1.5, top.y + d2.y * w * 1.5); ctx.stroke();
        if (dp < 0) { ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(top.x - d2.x * w, top.y - d2.y * w); ctx.stroke(); ctx.setLineDash([]); }
        if (isFinite(dp)) { var ix = cx + dp * sc; ctx.setLineDash(dp < 0 ? [5, 4] : []); arrow(ctx, ix, cy, ix, cy - hp * sc, C.phys, 4); ctx.setLineDash([]); txt(ctx, dp < 0 ? 'Ảnh ảo' : 'Ảnh thật', ix - 20, cy + (hp > 0 ? 18 : -8) + (hp < 0 ? 0 : 0), C.phys); }
        R('dp', isFinite(dp) ? fmt(dp, 2) + ' cm' : '∞');
        R('k', isFinite(k) ? fmt(k, 2) : '∞'); R('hp', isFinite(hp) ? fmt(Math.abs(hp), 2) + ' cm' : '—');
        R('t', !isFinite(dp) ? 'Ảnh ở vô cực' : (dp > 0 ? 'Thật, ngược chiều, ' : 'Ảo, cùng chiều, ') + (Math.abs(k) > 1.001 ? 'lớn hơn vật' : Math.abs(k) < 0.999 ? 'nhỏ hơn vật' : 'bằng vật'));
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= 3. Khí lý tưởng ================= */
  SIMS.push({ id: 'gas', sub: 'phys', name: 'Chất khí: p – V – T', desc: 'Đun nóng, nén pít-tông, thêm phân tử — quan sát áp suất thay đổi.',
    thumb: '<rect x="8" y="10" width="104" height="62" fill="none" stroke="#5d6984" stroke-width="3"/><rect x="88" y="10" width="8" height="62" fill="#8b5cf6"/>' + [[25, 25], [45, 50], [60, 30], [35, 60], [70, 55], [55, 20], [20, 45]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#e5484d"/>'; }).join(''),
    run: function(host){
      var S = layout(host, 400), P = [], st = { N: 60, T: 300, V: 1, press: 0, imp: 0, acc: 0 };
      function spawn(n){ while (P.length < n) { var a = Math.random() * 7; P.push({ x: 40 + Math.random() * 200, y: 40 + Math.random() * 200, vx: Math.cos(a), vy: Math.sin(a), s: 0.6 + Math.random() * 0.8 }); } P.length = n; }
      spawn(st.N);
      slider(S.side, { label: 'Số phân tử N', min: 10, max: 150, step: 1, val: 60, fmt: function(v){ return v; }, on: function(v){ st.N = v; spawn(v); } });
      var sT = slider(S.side, { label: 'Nhiệt độ T', min: 50, max: 1000, step: 10, val: 300, unit: 'K', fmt: function(v){ return v; }, on: function(v){ st.T = v; } });
      slider(S.side, { label: 'Thể tích V (pít-tông)', min: 0.4, max: 1, step: 0.01, val: 1, unit: 'V₀', on: function(v){ st.V = v; } });
      buttons(S.side, [['🔥 Đun nóng', function(){ st.T = Math.min(1000, st.T + 50); sT.set(st.T); }, 'btn-danger'], ['❄️ Làm lạnh', function(){ st.T = Math.max(50, st.T - 50); sT.set(st.T); }]]);
      var R = readouts(S.side, [['p', 'Áp suất (đo)'], ['V', 'Thể tích'], ['v', 'Tốc độ TB'], ['k', 'pV / NT (≈ hằng số)']]);
      note(S.side, 'Áp suất do các phân tử va đập vào thành bình. Tăng T → phân tử chạy nhanh hơn → p tăng; giảm V → va chạm nhiều hơn → p tăng.');
      var stop = loop(function(dt){
        var ctx = S.ctx, w = S.w, h = S.h, x0 = 30, y0 = 30, H = h - 60, Wmax = w - 90, W = Wmax * st.V, speed = 140 * Math.sqrt(st.T / 300);
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(x0, y0, Wmax, H);
        ctx.fillStyle = C.phys; ctx.fillRect(x0 + W, y0, 10, H); ctx.fillStyle = C.axis; ctx.fillRect(x0 + W + 10, y0 + H / 2 - 5, Wmax - W + 30, 10);
        var imp = 0, sub = 4;
        for (var s = 0; s < sub; s++) P.forEach(function(p){
          p.x += p.vx * p.s * speed * dt / sub; p.y += p.vy * p.s * speed * dt / sub;
          if (p.x < x0 + 5) { p.x = x0 + 5; p.vx = Math.abs(p.vx); imp += p.s * speed * Math.abs(p.vx); }
          if (p.x > x0 + W - 5) { p.x = x0 + W - 5; p.vx = -Math.abs(p.vx); imp += p.s * speed * Math.abs(p.vx); }
          if (p.y < y0 + 5) { p.y = y0 + 5; p.vy = Math.abs(p.vy); imp += p.s * speed * Math.abs(p.vy); }
          if (p.y > y0 + H - 5) { p.y = y0 + H - 5; p.vy = -Math.abs(p.vy); imp += p.s * speed * Math.abs(p.vy); }
        });
        st.imp += imp * 2; st.acc += dt;
        if (st.acc > 0.4) { st.press = st.press * 0.5 + 0.5 * st.imp / st.acc / (2 * (W + H)) * 0.12; st.imp = 0; st.acc = 0; }
        P.forEach(function(p){ var sp = p.s * Math.sqrt(st.T / 300); ctx.fillStyle = sp > 1.4 ? '#e5484d' : sp > 0.9 ? '#f5a623' : '#2f8ff0'; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fill(); });
        // nhiệt kế
        var tx = w - 34, th = H * (st.T / 1000);
        ctx.fillStyle = C.grid; ctx.fillRect(tx, y0, 12, H); ctx.fillStyle = '#e5484d'; ctx.fillRect(tx, y0 + H - th, 12, th); txt(ctx, st.T + 'K', tx - 8, y0 - 8, C.text, 11);
        var Vrel = st.V;
        R('p', fmt(st.press, 1) + ' kPa'); R('V', fmt(Vrel * 10, 1) + ' L'); R('v', Math.round(speed * 1.9) + ' m/s'); R('k', fmt(st.press * Vrel / (st.N * st.T) * 1000, 2));
      });
      return stop;
    } });

  /* ================= 4. Va chạm ================= */
  SIMS.push({ id: 'collide', sub: 'phys', name: 'Phòng thí nghiệm va chạm', desc: 'Hai quả bóng va chạm đàn hồi / mềm — kiểm chứng bảo toàn động lượng.',
    thumb: '<path d="M5 60h110" stroke="#5d6984" stroke-width="2"/><circle cx="35" cy="45" r="14" fill="#4f6bff"/><circle cx="82" cy="50" r="10" fill="#e33f8a"/><path d="M50 30h15M75 32h-12" stroke="#1d2747" stroke-width="2"/>',
    run: function(host){
      var S = layout(host, 360), st = {};
      var m1 = slider(S.side, { label: 'Khối lượng m₁', min: 0.5, max: 5, step: 0.1, val: 2, unit: 'kg' });
      var m2 = slider(S.side, { label: 'Khối lượng m₂', min: 0.5, max: 5, step: 0.1, val: 1, unit: 'kg' });
      var v1 = slider(S.side, { label: 'Vận tốc v₁', min: -4, max: 4, step: 0.1, val: 2, unit: 'm/s' });
      var v2 = slider(S.side, { label: 'Vận tốc v₂', min: -4, max: 4, step: 0.1, val: -1, unit: 'm/s' });
      var e = slider(S.side, { label: 'Độ đàn hồi (0 = mềm, 1 = đàn hồi)', min: 0, max: 1, step: 0.05, val: 1 });
      function reset(){ st = { x1: -3, x2: 3, u1: v1.get(), u2: v2.get(), m1: m1.get(), m2: m2.get(), run: false, hit: false }; st.p0 = st.m1 * st.u1 + st.m2 * st.u2; st.k0 = 0.5 * st.m1 * st.u1 * st.u1 + 0.5 * st.m2 * st.u2 * st.u2; }
      [m1, m2, v1, v2].forEach(function(s){ s.el.addEventListener('input', reset); });
      reset();
      buttons(S.side, [['▶ Chạy', function(){ if (st.done) reset(); st.run = !st.run; LV.track('sim_run', { sim: 'collide' }); }, 'btn-primary'], ['↺ Đặt lại', reset]]);
      var R = readouts(S.side, [['p0', 'p trước (kg·m/s)'], ['p', 'p hiện tại'], ['k0', 'Wđ trước (J)'], ['k', 'Wđ hiện tại']]);
      note(S.side, 'Động lượng p = m₁v₁ + m₂v₂ luôn bảo toàn. Động năng chỉ bảo toàn khi va chạm đàn hồi (= 1).');
      var stop = loop(function(dt){
        var ctx = S.ctx, w = S.w, h = S.h, sc = w / 14, cx = w / 2, gy = h * 0.62;
        if (st.run) {
          st.x1 += st.u1 * dt; st.x2 += st.u2 * dt;
          var r1 = 0.25 * Math.cbrt(st.m1), r2 = 0.25 * Math.cbrt(st.m2);
          if (st.x2 - st.x1 <= r1 + r2 && st.u1 - st.u2 > 0) {
            var E = e.get(), M = st.m1 + st.m2, P0 = st.m1 * st.u1 + st.m2 * st.u2;
            var n1 = (P0 + st.m2 * E * (st.u2 - st.u1)) / M, n2 = (P0 + st.m1 * E * (st.u1 - st.u2)) / M;
            st.u1 = n1; st.u2 = n2; st.hit = true;
          }
          if (Math.abs(st.x1) > 7.5 || Math.abs(st.x2) > 7.5) { st.run = false; st.done = true; }
        }
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = C.axis; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        for (var m = -7; m <= 7; m++) { ctx.beginPath(); ctx.moveTo(cx + m * sc, gy); ctx.lineTo(cx + m * sc, gy + 6); ctx.stroke(); txt(ctx, m, cx + m * sc - 4, gy + 20, C.axis, 10); }
        [[st.x1, st.m1, st.u1, '#4f6bff', '1'], [st.x2, st.m2, st.u2, '#e33f8a', '2']].forEach(function(b){
          var r = 0.25 * Math.cbrt(b[1]) * sc, x = cx + b[0] * sc;
          ctx.fillStyle = b[3]; ctx.beginPath(); ctx.arc(x, gy - r, r, 0, 7); ctx.fill();
          txt(ctx, b[4], x - 4, gy - r + 4, '#fff', 13);
          if (Math.abs(b[2]) > 0.01) arrow(ctx, x, gy - 2 * r - 16, x + b[2] * sc * 0.6, gy - 2 * r - 16, b[3], 3);
          txt(ctx, fmt(b[2], 2) + ' m/s', x - 22, gy - 2 * r - 26, b[3], 11);
        });
        if (st.hit) txt(ctx, '💥 Đã va chạm', 12, 22, C.circ, 13);
        R('p0', fmt(st.p0, 2)); R('p', fmt(st.m1 * st.u1 + st.m2 * st.u2, 2)); R('k0', fmt(st.k0, 2)); R('k', fmt(0.5 * st.m1 * st.u1 * st.u1 + 0.5 * st.m2 * st.u2 * st.u2, 2));
      });
      return stop;
    } });

  /* ================= 5. Lực & chuyển động ================= */
  SIMS.push({ id: 'forces', sub: 'phys', name: 'Lực, ma sát & chuyển động', desc: 'Đẩy thùng hàng, thay đổi khối lượng và hệ số ma sát — xem hợp lực và gia tốc.',
    thumb: '<path d="M0 62h120" stroke="#5d6984" stroke-width="3"/><rect x="50" y="32" width="30" height="30" fill="#f5a623"/><path d="M14 47h32" stroke="#4f6bff" stroke-width="4"/><path d="M84 58h18" stroke="#e5484d" stroke-width="3"/>',
    run: function(host){
      var S = layout(host, 360), st = { x: 0, v: 0 };
      var F = slider(S.side, { label: 'Lực đẩy F', min: -300, max: 300, step: 5, val: 0, unit: 'N', fmt: function(v){ return v; } });
      var M = slider(S.side, { label: 'Khối lượng m', min: 10, max: 200, step: 5, val: 50, unit: 'kg', fmt: function(v){ return v; } });
      var MU = slider(S.side, { label: 'Hệ số ma sát μ', min: 0, max: 0.6, step: 0.01, val: 0.2 });
      buttons(S.side, [['⏹ Dừng lại', function(){ st.v = 0; F.set(0); }], ['↺ Về vị trí đầu', function(){ st.v = 0; st.x = 0; F.set(0); }]]);
      var R = readouts(S.side, [['fms', 'Lực ma sát'], ['fn', 'Hợp lực'], ['a', 'Gia tốc a'], ['v', 'Vận tốc v']]);
      note(S.side, 'Định luật II Newton: a = F_hl / m. Khi chưa chuyển động, lực ma sát nghỉ cân bằng lực đẩy (nếu F ≤ μmg).');
      var stop = loop(function(dt){
        var f = F.get(), m = M.get(), mu = MU.get(), g = 9.8, fr;
        if (Math.abs(st.v) < 1e-3) { st.v = 0; fr = Math.abs(f) <= mu * m * g ? -f : -Math.sign(f) * mu * m * g; }
        else fr = -Math.sign(st.v) * mu * m * g;
        var net = f + fr, a = net / m, vOld = st.v;
        st.v += a * dt; if (vOld !== 0 && Math.sign(st.v) !== Math.sign(vOld) && Math.abs(f) <= mu * m * g) st.v = 0;
        st.v = Math.max(-25, Math.min(25, st.v)); st.x += st.v * dt;
        var ctx = S.ctx, w = S.w, h = S.h, gy = h * 0.7, cx = w / 2, sc = 40;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(160,120,70,.18)'; ctx.fillRect(0, gy, w, h - gy);
        ctx.strokeStyle = C.axis; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        var off = (st.x * sc) % 80; for (var k = -2; k < w / 80 + 2; k++) { var X = k * 80 - off; ctx.beginPath(); ctx.moveTo(X, gy); ctx.lineTo(X - 14, gy + 14); ctx.stroke(); }
        var bs = 40 + Math.sqrt(m) * 5, bx = cx - bs / 2, by = gy - bs;
        ctx.fillStyle = '#e8a33c'; ctx.fillRect(bx, by, bs, bs); ctx.strokeStyle = '#b77a1c'; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bs, bs); txt(ctx, m + ' kg', cx, by + bs / 2 + 4, '#5a3a06', 12, 'center');
        if (f) { var px = f > 0 ? bx - 30 : bx + bs + 30; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, gy - 74, 9, 0, 7); ctx.moveTo(px, gy - 65); ctx.lineTo(px, gy - 30); ctx.moveTo(px, gy - 30); ctx.lineTo(px - 10, gy); ctx.moveTo(px, gy - 30); ctx.lineTo(px + 10, gy); ctx.moveTo(px, gy - 55); ctx.lineTo(f > 0 ? bx : bx + bs, by + bs / 2); ctx.stroke(); }
        var ay = by - 20, k2 = 0.35;
        if (f) { arrow(ctx, cx, ay, cx + f * k2, ay, '#4f6bff', 4); txt(ctx, 'F = ' + f + ' N', cx + f * k2 + (f > 0 ? 6 : -70), ay - 6, '#4f6bff'); }
        if (Math.abs(fr) > 0.5) { arrow(ctx, cx, gy + 18, cx + fr * k2, gy + 18, C.bad, 4); txt(ctx, 'F_ms', cx + fr * k2 + (fr > 0 ? 6 : -40), gy + 34, C.bad); }
        if (Math.abs(net) > 0.5) { arrow(ctx, cx, ay - 30, cx + net * k2, ay - 30, C.ok, 4); txt(ctx, 'F_hl', cx + net * k2 + (net > 0 ? 6 : -36), ay - 36, C.ok); }
        txt(ctx, 'x = ' + fmt(st.x, 1) + ' m', 12, 22);
        R('fms', fmt(Math.abs(fr), 1) + ' N'); R('fn', fmt(net, 1) + ' N'); R('a', fmt(Math.abs(st.v) < 1e-3 && Math.abs(net) < 0.01 ? 0 : a, 2) + ' m/s²'); R('v', fmt(st.v, 2) + ' m/s');
      });
      return stop;
    } });

  /* ================= 6. Hấp dẫn & quỹ đạo ================= */
  SIMS.push({ id: 'orbit', sub: 'phys', name: 'Hấp dẫn & quỹ đạo', desc: 'Thay đổi khối lượng Mặt Trời và vận tốc hành tinh — quỹ đạo tròn, elip hay văng ra ngoài.',
    thumb: '<rect width="120" height="80" fill="#1d2150"/><circle cx="60" cy="40" r="10" fill="#f5a623"/><ellipse cx="60" cy="40" rx="45" ry="26" fill="none" stroke="#9b8cff" stroke-dasharray="3 3"/><circle cx="105" cy="40" r="5" fill="#4cc3f5"/>',
    run: function(host){
      var S = layout(host, 440), st = {}, trail = [];
      var Ms = slider(S.side, { label: 'Khối lượng Mặt Trời', min: 0.4, max: 2, step: 0.05, val: 1, unit: 'M☉' });
      var V0 = slider(S.side, { label: 'Vận tốc ban đầu hành tinh', min: 0.3, max: 1.6, step: 0.01, val: 1, unit: '× v tròn' });
      var showV = true, showG = true;
      check(S.side, 'Hiện vectơ vận tốc', true, function(v){ showV = v; }); check(S.side, 'Hiện lực hấp dẫn', true, function(v){ showG = v; });
      function reset(){ st = { x: 1, y: 0, vx: 0, vy: V0.get(), t: 0, crash: false, run: true, lastA: 0, period: null }; trail = []; }
      reset(); V0.el.addEventListener('input', reset);
      buttons(S.side, [['⏯ Chạy / dừng', function(){ st.run = !st.run; }, 'btn-primary'], ['↺ Đặt lại', reset]]);
      var R = readouts(S.side, [['r', 'Khoảng cách'], ['v', 'Tốc độ'], ['T', 'Chu kì quay'], ['s', 'Dạng quỹ đạo']]);
      note(S.side, 'F = G·M·m / r². Vận tốc vừa đủ → quỹ đạo tròn; nhỏ hơn → elip; lớn hơn √2 lần → thoát khỏi Mặt Trời.');
      var stars = []; for (var i = 0; i < 80; i++) stars.push([Math.random(), Math.random()]);
      var stop = loop(function(dt){
        var ctx = S.ctx, w = S.w, h = S.h, cx = w / 2, cy = h / 2, sc = Math.min(w, h) * 0.3, GM = Ms.get();
        if (st.run && !st.crash) {
          var n = 40, hdt = dt * 1.6 / n;
          for (var k = 0; k < n; k++) {
            var r = Math.hypot(st.x, st.y), ax = -GM * st.x / (r * r * r), ay = -GM * st.y / (r * r * r);
            st.vx += ax * hdt; st.vy += ay * hdt; st.x += st.vx * hdt; st.y += st.vy * hdt; st.t += hdt;
            if (r < 0.07) { st.crash = true; break; }
          }
          var ang = Math.atan2(st.y, st.x); if (st.lastA < 0 && ang >= 0 && st.t > 0.5 && st.period === null) st.period = st.t; st.lastA = ang;
          trail.push([st.x, st.y]); if (trail.length > 900) trail.shift();
        }
        ctx.fillStyle = '#0f1430'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,.7)'; stars.forEach(function(s){ ctx.fillRect(s[0] * w, s[1] * h, 1.5, 1.5); });
        ctx.strokeStyle = 'rgba(155,140,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); trail.forEach(function(p, i){ var X = cx + p[0] * sc, Y = cy - p[1] * sc; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke();
        var sr = 14 + 8 * GM, gr = ctx.createRadialGradient(cx, cy, 2, cx, cy, sr * 1.8); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(0.5, '#f5a623'); gr.addColorStop(1, 'rgba(245,166,35,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, sr * 1.8, 0, 7); ctx.fill();
        var px = cx + st.x * sc, py = cy - st.y * sc;
        ctx.fillStyle = '#4cc3f5'; ctx.beginPath(); ctx.arc(px, py, 8, 0, 7); ctx.fill();
        var rr = Math.hypot(st.x, st.y), vv = Math.hypot(st.vx, st.vy);
        if (showV) arrow(ctx, px, py, px + st.vx * 60, py - st.vy * 60, '#b07bff', 3);
        if (showG) { var gmag = Math.min(80, 40 * GM / (rr * rr)); arrow(ctx, px, py, px - st.x / rr * gmag, py + st.y / rr * gmag, '#3ddc97', 3); }
        if (st.crash) txt(ctx, '💥 Hành tinh lao vào Mặt Trời!', cx, 30, '#ff6b6f', 15, 'center');
        var E = 0.5 * vv * vv - GM / rr;
        R('r', fmt(rr, 2) + ' AU'); R('v', fmt(vv * 29.8, 1) + ' km/s'); R('T', st.period ? fmt(st.period / (2 * Math.PI), 2) + ' năm' : '…');
        R('s', st.crash ? 'Va chạm' : E >= 0 ? 'Thoát ra ngoài' : Math.abs(V0.get() * V0.get() - GM) < 0.03 ? 'Gần tròn' : 'Elip');
      });
      return stop;
    } });

  /* ================= 7. Xây dựng nguyên tử ================= */
  var ELS = [['', ''], ['H', 'Hiđro'], ['He', 'Heli'], ['Li', 'Liti'], ['Be', 'Beri'], ['B', 'Bo'], ['C', 'Cacbon'], ['N', 'Nitơ'], ['O', 'Oxi'], ['F', 'Flo'], ['Ne', 'Neon'], ['Na', 'Natri'], ['Mg', 'Magie'], ['Al', 'Nhôm'], ['Si', 'Silic'], ['P', 'Photpho'], ['S', 'Lưu huỳnh'], ['Cl', 'Clo'], ['Ar', 'Argon']];
  var STABLE = { 1: [0, 1], 2: [1, 2], 3: [3, 4], 4: [5], 5: [5, 6], 6: [6, 7], 7: [7, 8], 8: [8, 9, 10], 9: [10], 10: [10, 11, 12], 11: [12], 12: [12, 13, 14], 13: [14], 14: [14, 15, 16], 15: [16], 16: [16, 17, 18, 20], 17: [18, 20], 18: [18, 20, 22] };
  SIMS.push({ id: 'atom', sub: 'chem', name: 'Xây dựng nguyên tử', desc: 'Thêm proton, nơtron, electron — tạo nguyên tố, đồng vị và ion.',
    thumb: '<circle cx="60" cy="40" r="32" fill="none" stroke="#9aa4c8"/><circle cx="60" cy="40" r="18" fill="none" stroke="#9aa4c8"/><circle cx="56" cy="38" r="5" fill="#e5484d"/><circle cx="64" cy="42" r="5" fill="#9aa4c8"/><circle cx="60" cy="34" r="5" fill="#e5484d"/><circle cx="92" cy="40" r="4" fill="#2f8ff0"/><circle cx="60" cy="22" r="4" fill="#2f8ff0"/>',
    run: function(host){
      var S = layout(host, 420), st = { p: 6, n: 6, e: 6 }, goal = null;
      var cnt = document.createElement('div'); cnt.className = 'atom-ctl';
      cnt.innerHTML = [['p', 'Proton', '#e5484d', 18], ['n', 'Nơtron', '#8c97b1', 22], ['e', 'Electron', '#2f8ff0', 18]].map(function(x){ return '<div><i style="background:' + x[2] + '"></i><b>' + x[1] + '</b><button data-d="-1" data-k="' + x[0] + '">−</button><span data-v="' + x[0] + '"></span><button data-d="1" data-k="' + x[0] + '" data-max="' + x[3] + '">+</button></div>'; }).join('');
      S.side.appendChild(cnt);
      cnt.querySelectorAll('button').forEach(function(b){ b.onclick = function(){ var k = b.getAttribute('data-k'), max = { p: 18, n: 22, e: 18 }[k]; st[k] = Math.max(0, Math.min(max, st[k] + +b.getAttribute('data-d'))); }; });
      var R = readouts(S.side, [['el', 'Nguyên tố'], ['A', 'Số khối A'], ['q', 'Điện tích'], ['s', 'Hạt nhân']]);
      var gEl = note(S.side, '');
      buttons(S.side, [['🎯 Thử thách', function(){
        var IONQ = { 1: 1, 3: 1, 4: 2, 7: -3, 8: -2, 9: -1, 11: 1, 12: 2, 13: 3, 16: -2, 17: -1 }, ionZ = Object.keys(IONQ).map(Number);
        var k = ['atom', 'ion', 'iso'][Math.floor(Math.random() * 3)], Z = k === 'ion' ? ionZ[Math.floor(Math.random() * ionZ.length)] : 1 + Math.floor(Math.random() * 18);
        var N = STABLE[Z][Math.floor(Math.random() * STABLE[Z].length)], q = k === 'ion' ? IONQ[Z] : 0;
        goal = { Z: Z, N: N, q: q, E: Z - q };
        gEl.innerHTML = '🎯 Hãy tạo: <b>' + sup(Z + N) + ELS[Z][0] + (q ? sup((Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-')) : '') + '</b> (' + ELS[Z][1] + (q ? ', ion' : '') + ') rồi bấm Kiểm tra.';
      }, 'btn-soft'], ['✔ Kiểm tra', function(){
        if (!goal) { LV.toast('Bấm “Thử thách” để nhận đề'); return; }
        var ok = st.p === goal.Z && st.n === goal.N && st.e === goal.E;
        LV.recordAnswer('chemistry', 'Cấu tạo nguyên tử', ok);
        gEl.innerHTML += ok ? ' <span class="msg-ok">✓ Chính xác!</span>' : ' <span class="msg-bad">✗ Chưa đúng: cần ' + goal.Z + 'p, ' + goal.N + 'n, ' + goal.E + 'e</span>';
        if (ok) { LV.addXP(3, 'nguyên tử'); goal = null; }
      }, 'btn-primary']]);
      note(S.side, 'Số proton Z quyết định nguyên tố. A = Z + N. Điện tích = số p − số e. Cùng Z khác N là các <b>đồng vị</b>.');
      var t = 0;
      var stop = loop(function(dt){
        t += dt;
        cnt.querySelectorAll('[data-v]').forEach(function(s){ s.textContent = st[s.getAttribute('data-v')]; });
        var ctx = S.ctx, w = S.w, h = S.h, cx = w / 2, cy = h / 2;
        ctx.clearRect(0, 0, w, h);
        var shells = [2, 8, 8], rad = [60, 105, 150], left = st.e;
        rad.forEach(function(r){ ctx.strokeStyle = C.grid2; ctx.lineWidth = 1.5; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.setLineDash([]); });
        var mixed = [], pp = st.p, nn = st.n; while (pp || nn) { if (pp) { mixed.push('#e5484d'); pp--; } if (nn) { mixed.push('#8c97b1'); nn--; } }
        mixed.forEach(function(c, k){ var a = k * 2.4, r = 5.2 * Math.sqrt(k); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), 7, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1; ctx.stroke(); });
        shells.forEach(function(cap, s){ var n = Math.min(cap, left); left -= n; for (var j = 0; j < n; j++) { var a = t * (0.6 - s * 0.15) + j / n * Math.PI * 2; ctx.fillStyle = '#2f8ff0'; ctx.beginPath(); ctx.arc(cx + rad[s] * Math.cos(a), cy + rad[s] * Math.sin(a), 6, 0, 7); ctx.fill(); } });
        var Z = st.p, q = st.p - st.e, A = st.p + st.n;
        if (Z > 0 && Z <= 18) { txt(ctx, ELS[Z][0], w - 70, 60, C.ink, 40, 'center'); txt(ctx, String(A), w - 104, 28, C.text, 14); txt(ctx, String(Z), w - 104, 68, C.text, 14); if (q) txt(ctx, (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−'), w - 40, 28, q > 0 ? C.bad : '#2f8ff0', 15); }
        R('el', Z ? (ELS[Z] ? ELS[Z][1] + ' (' + ELS[Z][0] + ')' : '?') : 'Chưa có proton');
        R('A', String(A)); R('q', q === 0 ? '0 (trung hòa)' : (q > 0 ? '+' + q + ' (cation)' : q + ' (anion)'));
        R('s', !Z ? '—' : (STABLE[Z] && STABLE[Z].indexOf(st.n) >= 0 ? 'Bền ✓' : 'Không bền ✗'));
      });
      return stop;
    } });

  /* ================= 8. Cân bằng phương trình hóa học ================= */
  var RX = [
    [['H2', 'O2'], ['H2O'], [2, 1, 2]], [['N2', 'H2'], ['NH3'], [1, 3, 2]], [['CH4', 'O2'], ['CO2', 'H2O'], [1, 2, 1, 2]],
    [['Fe', 'O2'], ['Fe2O3'], [4, 3, 2]], [['Al', 'O2'], ['Al2O3'], [4, 3, 2]], [['Na', 'Cl2'], ['NaCl'], [2, 1, 2]],
    [['Mg', 'HCl'], ['MgCl2', 'H2'], [1, 2, 1, 1]], [['KClO3'], ['KCl', 'O2'], [2, 2, 3]], [['Fe', 'Cl2'], ['FeCl3'], [2, 3, 2]],
    [['Al', 'HCl'], ['AlCl3', 'H2'], [2, 6, 2, 3]], [['C3H8', 'O2'], ['CO2', 'H2O'], [1, 5, 3, 4]], [['P', 'O2'], ['P2O5'], [4, 5, 2]]
  ];
  var ACOL = { H: '#f1f3f9', O: '#e5484d', N: '#2f8ff0', C: '#3b3f55', Cl: '#22c55e', Na: '#8b5cf6', Fe: '#c2783a', Al: '#9aa4c8', Mg: '#5cc26a', K: '#b07bff', P: '#f2711c' };
  function atoms(f){ var r = {}, re = /([A-Z][a-z]?)(\d*)/g, m; while ((m = re.exec(f))) r[m[1]] = (r[m[1]] || 0) + (m[2] ? +m[2] : 1); return r; }
  SIMS.push({ id: 'balance', sub: 'chem', name: 'Cân bằng phương trình hóa học', desc: 'Chỉnh hệ số, đếm nguyên tử hai vế như một chiếc cân.',
    thumb: '<path d="M60 20v40M20 30h80" stroke="#5d6984" stroke-width="3"/><path d="M60 60l-14 12h28z" fill="#5d6984"/><circle cx="30" cy="38" r="6" fill="#e5484d"/><circle cx="38" cy="38" r="6" fill="#f1f3f9" stroke="#9aa4c8"/><circle cx="88" cy="38" r="6" fill="#e5484d"/><circle cx="96" cy="38" r="6" fill="#2f8ff0"/>',
    run: function(host){
      host.innerHTML = '<div class="panel"><div class="row" style="margin-bottom:12px"><b>Phản ứng:</b><select id="bal-sel"></select><span class="spacer"></span><button class="btn btn-ghost small" id="bal-hint">💡 Gợi ý</button><button class="btn btn-primary small" id="bal-chk">✔ Kiểm tra</button></div><div id="bal-eq" class="bal-eq"></div><div id="bal-scale" class="bal-scale"></div><p class="note" id="bal-msg" style="text-align:center"></p><p class="note">Định luật bảo toàn khối lượng: số nguyên tử mỗi nguyên tố ở hai vế phải bằng nhau. Hệ số phải là các số nguyên tối giản.</p></div>';
      var sel = $('bal-sel'), cur = 0, co = [], hints = 0;
      sel.innerHTML = RX.map(function(r, i){ return '<option value="' + i + '">' + r[0].join(' + ') + ' → ' + r[1].join(' + ') + '</option>'; }).join('');
      function fmtF(f){ return f.replace(/(\d+)/g, function(m){ return sub(m); }); }
      function molSvg(f){ var a = atoms(f), list = []; Object.keys(a).forEach(function(k){ for (var i = 0; i < a[k]; i++) list.push(k); }); return '<span class="mol">' + list.map(function(k){ return '<i style="background:' + (ACOL[k] || '#ccc') + '" title="' + k + '"></i>'; }).join('') + '</span>'; }
      function render(){
        var r = RX[cur], sp = r[0].concat(r[1]);
        $('bal-eq').innerHTML = sp.map(function(f, i){
          return (i === r[0].length ? '<span class="bal-arrow">→</span>' : i ? '<span class="bal-plus">+</span>' : '') +
            '<div class="bal-sp"><div class="bal-co"><button data-i="' + i + '" data-d="1">▲</button><b>' + co[i] + '</b><button data-i="' + i + '" data-d="-1">▼</button></div><div class="bal-f">' + fmtF(f) + '</div><div class="bal-mols">' + Array(Math.min(co[i], 6) + 1).join(molSvg(f)) + (co[i] > 6 ? '…' : '') + '</div></div>';
        }).join('');
        $('bal-eq').querySelectorAll('button').forEach(function(b){ b.onclick = function(){ var i = +b.getAttribute('data-i'); co[i] = Math.max(1, Math.min(12, co[i] + +b.getAttribute('data-d'))); $('bal-msg').textContent = ''; render(); }; });
        var L = {}, Rr = {};
        r[0].forEach(function(f, i){ var a = atoms(f); Object.keys(a).forEach(function(k){ L[k] = (L[k] || 0) + a[k] * co[i]; }); });
        r[1].forEach(function(f, j){ var a = atoms(f); Object.keys(a).forEach(function(k){ Rr[k] = (Rr[k] || 0) + a[k] * co[r[0].length + j]; }); });
        var els = Object.keys(L), allEq = els.every(function(k){ return L[k] === Rr[k]; });
        var tilt = els.reduce(function(s, k){ return s + (Rr[k] - L[k]); }, 0);
        $('bal-scale').innerHTML = '<div class="beam" style="transform:rotate(' + Math.max(-12, Math.min(12, tilt * 2)) + 'deg)"><span>Vế trái</span><span>Vế phải</span></div>' +
          '<table class="circ-results" style="max-width:420px;margin:12px auto"><tr><th>Nguyên tố</th><th>Vế trái</th><th>Vế phải</th><th></th></tr>' + els.map(function(k){ return '<tr><td><i class="dot-c" style="background:' + (ACOL[k] || '#ccc') + '"></i>' + k + '</td><td>' + L[k] + '</td><td>' + Rr[k] + '</td><td>' + (L[k] === Rr[k] ? '✅' : '❌') + '</td></tr>'; }).join('') + '</table>';
        return allEq;
      }
      function load(i){ cur = i; hints = 0; co = RX[i][0].concat(RX[i][1]).map(function(){ return 1; }); $('bal-msg').textContent = ''; render(); }
      sel.onchange = function(){ load(+sel.value); };
      $('bal-hint').onclick = function(){ var ans = RX[cur][2]; if (hints < ans.length) { co[hints] = ans[hints]; hints++; render(); } };
      $('bal-chk').onclick = function(){
        var eq = render(), g = co.reduce(gcd);
        var ok = eq && g === 1;
        LV.recordAnswer('chemistry', 'Cân bằng phương trình', ok);
        $('bal-msg').innerHTML = ok ? '<span class="msg-ok">🎉 Cân bằng chính xác!</span>' : eq ? '<span class="msg-bad">Đã cân bằng nhưng chưa tối giản (chia tất cả cho ' + g + ').</span>' : '<span class="msg-bad">Chưa cân bằng — xem bảng đếm nguyên tử.</span>';
        if (ok) LV.addXP(4, 'cân bằng PTHH');
      };
      load(0);
      return function(){};
    } });

  /* ================= 9. Thang pH ================= */
  var SOL = [['Dung dịch HCl 0,1M', 1.0], ['Nước cốt chanh', 2.0], ['Nước ngọt có ga', 2.5], ['Giấm ăn', 2.9], ['Cà phê', 5.0], ['Sữa', 6.6], ['Nước tinh khiết', 7.0], ['Máu', 7.4], ['Nước xà phòng', 10.0], ['Nước vôi trong', 12.4], ['Dung dịch NaOH 0,1M', 13.0]];
  function phColor(p){ var stops = [[0, [229, 46, 46]], [3, [245, 130, 32]], [5, [245, 200, 40]], [7, [80, 190, 80]], [9, [40, 150, 200]], [11, [60, 80, 200]], [14, [110, 40, 160]]]; for (var i = 1; i < stops.length; i++) if (p <= stops[i][0]) { var a = stops[i - 1], b = stops[i], t = (p - a[0]) / (b[0] - a[0]); return 'rgb(' + a[1].map(function(v, k){ return Math.round(v + (b[1][k] - v) * t); }).join(',') + ')'; } return 'rgb(110,40,160)'; }
  SIMS.push({ id: 'ph', sub: 'chem', name: 'Thang pH', desc: 'Đo pH các dung dịch quen thuộc, pha loãng bằng nước và xem pH thay đổi.',
    thumb: '<defs><linearGradient id="phg"><stop offset="0" stop-color="#e52e2e"/><stop offset=".5" stop-color="#50be50"/><stop offset="1" stop-color="#6e28a0"/></linearGradient></defs><rect x="10" y="60" width="100" height="10" fill="url(#phg)"/><path d="M40 10h30v40h-30z" fill="#f5c828" opacity=".7" stroke="#5d6984"/>',
    run: function(host){
      var S = layout(host, 400), st = { ph0: 2.0, name: SOL[1][0], Vw: 0 };
      select(S.side, 'Dung dịch (0,5 L)', SOL, function(o){ st.ph0 = o[1]; st.name = o[0]; Wt.set(0); st.Vw = 0; }, 1);
      var Wt = slider(S.side, { label: 'Thêm nước cất', min: 0, max: 1.5, step: 0.05, val: 0, unit: 'L', on: function(v){ st.Vw = v; } });
      var R = readouts(S.side, [['ph', 'pH'], ['h', '[H₃O⁺] (mol/L)'], ['oh', '[OH⁻] (mol/L)'], ['t', 'Tính chất']]);
      note(S.side, 'pH = −log[H₃O⁺]. pH < 7: axit, = 7: trung tính, > 7: bazơ. Pha loãng làm pH tiến dần về 7. <i>Mô hình gần đúng: coi chất tan như axit/bazơ mạnh.</i>');
      function calc(){
        var V0 = 0.5, V = V0 + st.Vw, ph;
        if (Math.abs(st.ph0 - 7) < 1e-9) ph = 7;
        else if (st.ph0 < 7) { var c = Math.pow(10, -st.ph0) * V0 / V, H = c / 2 + Math.sqrt(c * c / 4 + 1e-14); ph = -Math.log10(H); }
        else { var c2 = Math.pow(10, -(14 - st.ph0)) * V0 / V, OH = c2 / 2 + Math.sqrt(c2 * c2 / 4 + 1e-14); ph = 14 + Math.log10(OH); }
        return ph;
      }
      var t = 0;
      var stop = loop(function(dt){
        t += dt;
        var ctx = S.ctx, w = S.w, h = S.h, ph = calc(), V = 0.5 + st.Vw;
        ctx.clearRect(0, 0, w, h);
        var bx = w * 0.18, bw = w * 0.36, by = 50, bh = h - 120, lh = bh * (V / 2.1);
        ctx.fillStyle = phColor(ph); ctx.globalAlpha = 0.75; ctx.fillRect(bx, by + bh - lh, bw, lh); ctx.globalAlpha = 1;
        ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by - 10); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by - 10); ctx.stroke();
        for (var k = 1; k <= 4; k++) { var yy = by + bh - bh * (k * 0.5 / 2.1); ctx.beginPath(); ctx.moveTo(bx + bw - 14, yy); ctx.lineTo(bx + bw, yy); ctx.stroke(); txt(ctx, (k * 0.5).toFixed(1).replace('.', ',') + ' L', bx + bw + 6, yy + 4, C.axis, 10); }
        txt(ctx, st.name, bx + bw / 2, by + bh + 26, C.text, 13, 'center');
        // đầu dò pH
        var px = bx + bw * 0.62; ctx.fillStyle = '#5d6984'; ctx.fillRect(px - 4, 20, 8, by + bh - lh + 30 - 20); ctx.fillStyle = '#3b3f55'; ctx.fillRect(px - 40, 6, 80, 30);
        txt(ctx, 'pH ' + fmt(ph, 2), px, 27, '#7CFFB2', 15, 'center');
        // thang pH
        var sx = w * 0.68, sy = 40, sh = h - 90;
        for (var i = 0; i <= 140; i++) { ctx.fillStyle = phColor(i / 10); ctx.fillRect(sx, sy + sh - sh * i / 140, 34, sh / 140 + 1); }
        for (i = 0; i <= 14; i += 2) txt(ctx, String(i), sx + 40, sy + sh - sh * i / 14 + 4, C.text, 11);
        var my = sy + sh - sh * ph / 14; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(sx - 4, my); ctx.lineTo(sx - 16, my - 7); ctx.lineTo(sx - 16, my + 7); ctx.fill();
        txt(ctx, 'axit', sx + 70, sy + sh - 10, C.bad, 12); txt(ctx, 'bazơ', sx + 70, sy + 14, '#6e28a0', 12);
        // giọt nước khi thêm
        if (st.Vw > 0) { ctx.fillStyle = 'rgba(80,170,255,.7)'; var dy = (t * 160) % 60; ctx.beginPath(); ctx.arc(bx + bw * 0.25, by - 10 + dy, 4, 0, 7); ctx.fill(); }
        var Hc = Math.pow(10, -ph);
        R('ph', fmt(ph, 2)); R('h', Hc.toExponential(2).replace('.', ',')); R('oh', (1e-14 / Hc).toExponential(2).replace('.', ',')); R('t', ph < 6.95 ? 'Axit' : ph > 7.05 ? 'Bazơ' : 'Trung tính');
      });
      return stop;
    } });

  /* ================= 10. Nam châm & la bàn ================= */
  SIMS.push({ id: 'magnet', sub: 'phys', name: 'Nam châm & từ trường', desc: 'Kéo nam châm, xem kim la bàn và đường sức từ đổi hướng.',
    thumb: '<rect x="30" y="32" width="30" height="16" fill="#e5484d"/><rect x="60" y="32" width="30" height="16" fill="#2f8ff0"/><path d="M90 40c20-30-80-30-60 0M90 40c20 30-80 30-60 0" fill="none" stroke="#9aa4c8"/>',
    run: function(host){
      var S = layout(host, 420), st = { x: 0, y: 0, k: 1, flip: false, lines: true, init: false };
      slider(S.side, { label: 'Độ mạnh nam châm', min: 0.3, max: 2, step: 0.05, val: 1, on: function(v){ st.k = v; } });
      buttons(S.side, [['⇄ Đảo cực', function(){ st.flip = !st.flip; }, 'btn-primary']]);
      check(S.side, 'Hiện đường sức từ', true, function(v){ st.lines = v; });
      var R = readouts(S.side, [['b', 'Độ lớn B tại chuột'], ['d', 'Hướng kim la bàn']]);
      note(S.side, 'Đường sức từ đi ra từ cực Bắc (N, đỏ) và đi vào cực Nam (S, xanh). Kim la bàn luôn nằm dọc theo đường sức. 💡 Kéo nam châm, rê chuột để đo B.');
      var mouse = null;
      S.cv.addEventListener('mousemove', function(e){ mouse = S.pos(e); });
      var undrag = drag(S, function(p){ return Math.abs(p.x - st.x) < 70 && Math.abs(p.y - st.y) < 22; }, function(p){ st.x = p.x; st.y = p.y; });
      function B(x, y){
        var L = 55, nx = st.x + (st.flip ? -L : L), sx = st.x - (st.flip ? -L : L), bx = 0, by = 0;
        [[nx, st.y, 1], [sx, st.y, -1]].forEach(function(p){ var dx = x - p[0], dy = y - p[1], r2 = dx * dx + dy * dy + 80, r3 = r2 * Math.sqrt(r2); bx += p[2] * dx / r3; by += p[2] * dy / r3; });
        return [bx * st.k * 1e4, by * st.k * 1e4];
      }
      var stop = loop(function(){
        var ctx = S.ctx, w = S.w, h = S.h;
        if (!st.init) { st.x = w / 2; st.y = h / 2; st.init = true; }
        ctx.clearRect(0, 0, w, h);
        if (st.lines) {
          ctx.strokeStyle = 'rgba(139,92,246,.35)'; ctx.lineWidth = 1.3;
          var L = 55, nx = st.x + (st.flip ? -L : L);
          for (var a = 0; a < 16; a++) {
            var ang = a / 16 * Math.PI * 2, x = nx + 12 * Math.cos(ang), y = st.y + 12 * Math.sin(ang);
            ctx.beginPath(); ctx.moveTo(x, y);
            for (var s = 0; s < 400; s++) { var b = B(x, y), m = Math.hypot(b[0], b[1]); if (!m) break; x += b[0] / m * 5; y += b[1] / m * 5; ctx.lineTo(x, y); if (x < -50 || y < -50 || x > w + 50 || y > h + 50) break; var sxp = st.x - (st.flip ? -L : L); if (Math.hypot(x - sxp, y - st.y) < 10) break; }
            ctx.stroke();
          }
        }
        for (var gx = 22; gx < w; gx += 44) for (var gy = 22; gy < h; gy += 44) {
          if (Math.abs(gx - st.x) < 75 && Math.abs(gy - st.y) < 22) continue;
          var bb = B(gx, gy), mag = Math.hypot(bb[0], bb[1]), an = Math.atan2(bb[1], bb[0]), al = Math.max(0.15, Math.min(1, Math.log10(1 + mag) / 1.2));
          ctx.save(); ctx.translate(gx, gy); ctx.rotate(an); ctx.globalAlpha = al;
          ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(0, -4); ctx.lineTo(0, 4); ctx.fill();
          ctx.fillStyle = '#9aa4c8'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(0, -4); ctx.lineTo(0, 4); ctx.fill();
          ctx.restore(); ctx.globalAlpha = 1;
        }
        var Lm = 60;
        ctx.fillStyle = st.flip ? '#2f8ff0' : '#e5484d'; ctx.fillRect(st.x, st.y - 18, Lm, 36);
        ctx.fillStyle = st.flip ? '#e5484d' : '#2f8ff0'; ctx.fillRect(st.x - Lm, st.y - 18, Lm, 36);
        txt(ctx, st.flip ? 'S' : 'N', st.x + Lm / 2, st.y + 6, '#fff', 18, 'center'); txt(ctx, st.flip ? 'N' : 'S', st.x - Lm / 2, st.y + 6, '#fff', 18, 'center');
        if (mouse) { var bm = B(mouse.x, mouse.y); R('b', fmt(Math.hypot(bm[0], bm[1]), 2) + ' (tương đối)'); var dg = Math.round(-Math.atan2(bm[1], bm[0]) * 180 / Math.PI); R('d', dg + '°'); }
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= 11. Định luật Ôm ================= */
  SIMS.push({ id: 'ohm', sub: 'phys', name: 'Định luật Ôm', desc: 'Kéo U và R — chữ trong công thức to/nhỏ theo độ lớn, dòng điện chạy nhanh/chậm.',
    thumb: '<text x="60" y="38" text-anchor="middle" font-size="22" font-weight="800" fill="#4f6bff" font-family="serif">U = I·R</text><path d="M15 55h90v18H15z" fill="none" stroke="#1d2747" stroke-width="2"/><rect x="50" y="50" width="20" height="10" fill="#f5a623"/>',
    run: function(host){
      var S = layout(host, 400), U = slider(S.side, { label: 'Hiệu điện thế U', min: 0.1, max: 9, step: 0.1, val: 4.5, unit: 'V' }), Rr = slider(S.side, { label: 'Điện trở R', min: 10, max: 1000, step: 10, val: 500, unit: 'Ω', fmt: function(v){ return v; } });
      var R = readouts(S.side, [['i', 'Cường độ I'], ['p', 'Công suất P']]);
      note(S.side, 'I = U / R. Tăng U → I tăng; tăng R → I giảm. Kích thước chữ cho thấy độ lớn tương đối của mỗi đại lượng.');
      var t = 0;
      var stop = loop(function(dt){
        t += dt;
        var ctx = S.ctx, w = S.w, h = S.h, u = U.get(), r = Rr.get(), I = u / r * 1000;
        ctx.clearRect(0, 0, w, h);
        var y = h * 0.3, base = Math.min(w / 10, 46);
        ctx.textBaseline = 'middle';
        var sU = base * (0.5 + u / 9 * 1.3), sI = base * (0.4 + I / 900 * 1.6), sR = base * (0.5 + r / 1000 * 1.3);
        ctx.font = '800 ' + sU + 'px serif'; var wU = ctx.measureText('U').width; ctx.font = '800 ' + base + 'px serif'; var wEq = ctx.measureText(' = ').width, wDot = ctx.measureText(' · ').width;
        ctx.font = '800 ' + sI + 'px serif'; var wI = ctx.measureText('I').width; ctx.font = '800 ' + sR + 'px serif'; var wR = ctx.measureText('R').width;
        var x = (w - (wU + wEq + wI + wDot + wR)) / 2;
        ctx.fillStyle = '#4f6bff'; ctx.font = '800 ' + sU + 'px serif'; ctx.fillText('U', x, y); x += wU;
        ctx.fillStyle = C.text; ctx.font = '800 ' + base + 'px serif'; ctx.fillText(' = ', x, y); x += wEq;
        ctx.fillStyle = '#e5484d'; ctx.font = '800 ' + sI + 'px serif'; ctx.fillText('I', x, y); x += wI;
        ctx.fillStyle = C.text; ctx.font = '800 ' + base + 'px serif'; ctx.fillText(' · ', x, y); x += wDot;
        ctx.fillStyle = '#f2711c'; ctx.font = '800 ' + sR + 'px serif'; ctx.fillText('R', x, y);
        ctx.textBaseline = 'alphabetic';
        var x0 = w * 0.12, x1 = w * 0.88, y0 = h * 0.58, y1 = h * 0.88;
        ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
        var nb = Math.max(1, Math.ceil(u / 1.5)), bw = 34, bx = (x0 + x1) / 2 - nb * bw / 2;
        for (var i = 0; i < nb; i++) { ctx.fillStyle = '#f5d76e'; ctx.fillRect(bx + i * bw, y1 - 13, bw - 4, 26); ctx.fillStyle = '#3b3f55'; ctx.fillRect(bx + i * bw + bw - 8, y1 - 6, 4, 12); }
        var rx = (x0 + x1) / 2 - 60; ctx.fillStyle = '#f2b26b'; ctx.fillRect(rx, y0 - 15, 120, 30);
        ctx.fillStyle = '#5a3a06'; var dots = Math.round(r / 20); for (i = 0; i < dots; i++) ctx.fillRect(rx + 4 + (i * 37) % 112, y0 - 12 + (i * 13) % 24, 3, 3);
        var per = 2 * ((x1 - x0) + (y1 - y0)), sp = I * 0.6;
        ctx.fillStyle = '#4f6bff';
        for (var k = 0; k < 24; k++) { var s = ((k / 24) * per + t * sp) % per, px, py; if (s < x1 - x0) { px = x0 + s; py = y0; } else if (s < x1 - x0 + y1 - y0) { px = x1; py = y0 + s - (x1 - x0); } else if (s < 2 * (x1 - x0) + y1 - y0) { px = x1 - (s - (x1 - x0) - (y1 - y0)); py = y1; } else { px = x0; py = y1 - (s - 2 * (x1 - x0) - (y1 - y0)); } ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fill(); }
        R('i', fmt(I, 1) + ' mA'); R('p', fmt(u * u / r * 1000, 1) + ' mW');
      });
      return stop;
    } });

  /* ================= 12. Trạng thái của chất ================= */
  SIMS.push({ id: 'states', sub: 'chem', name: 'Trạng thái của chất', desc: 'Đun nóng hoặc làm lạnh nước: rắn → lỏng → khí ở cấp độ phân tử.',
    thumb: '<rect x="10" y="10" width="100" height="60" fill="none" stroke="#5d6984" stroke-width="2"/>' + [0, 1, 2, 3, 4].map(function(i){ return '<circle cx="' + (24 + i * 18) + '" cy="58" r="6" fill="#2f8ff0"/><circle cx="' + (33 + i * 18) + '" cy="44" r="6" fill="#2f8ff0"/>'; }).join('') + '<path d="M30 76c4-6 8 0 12-6" stroke="#e5484d" stroke-width="2" fill="none"/>',
    run: function(host){
      var S = layout(host, 400), N = 48, P = [], st = { T: -20 };
      for (var i = 0; i < N; i++) P.push({ x: 0, y: 0, vx: 0, vy: 0, i: i });
      var sT = slider(S.side, { label: 'Nhiệt độ', min: -60, max: 160, step: 1, val: -20, unit: '°C', fmt: function(v){ return v; }, on: function(v){ st.T = v; } });
      buttons(S.side, [['🔥 Đun', function(){ st.T = Math.min(160, st.T + 20); sT.set(st.T); }, 'btn-danger'], ['❄️ Làm lạnh', function(){ st.T = Math.max(-60, st.T - 20); sT.set(st.T); }]]);
      var R = readouts(S.side, [['s', 'Trạng thái'], ['t', 'Nhiệt độ']]);
      note(S.side, 'Nước nóng chảy ở 0 °C và sôi ở 100 °C (áp suất 1 atm). Nhiệt độ càng cao, phân tử chuyển động càng mạnh, lực liên kết giữa chúng càng yếu đi.');
      var placed = false;
      var stop = loop(function(dt){
        var ctx = S.ctx, w = S.w, h = S.h, x0 = w * 0.15, x1 = w * 0.85, y0 = 30, y1 = h - 50, T = st.T, cols = 8, gap = 22;
        var phase = T < 0 ? 'solid' : T < 100 ? 'liquid' : 'gas';
        if (!placed) { P.forEach(function(p, k){ p.x = (x0 + x1) / 2 + (k % cols - cols / 2 + 0.5) * gap; p.y = y1 - 14 - Math.floor(k / cols) * gap; }); placed = true; }
        var energy = (T + 80) / 240;
        P.forEach(function(p, k){
          if (phase === 'solid') {
            var tx = (x0 + x1) / 2 + (k % cols - cols / 2 + 0.5) * gap + ((Math.floor(k / cols)) % 2 ? gap / 2 : 0), ty = y1 - 14 - Math.floor(k / cols) * gap * 0.88;
            p.x += (tx - p.x) * 0.08 + (Math.random() - 0.5) * energy * 3; p.y += (ty - p.y) * 0.08 + (Math.random() - 0.5) * energy * 3; p.vx = p.vy = 0;
          } else {
            var sp = phase === 'gas' ? 160 + energy * 220 : 40 + energy * 90;
            p.vx += (Math.random() - 0.5) * sp * 0.6; p.vy += (Math.random() - 0.5) * sp * 0.6 + (phase === 'liquid' ? 260 * dt * 8 : 0);
            var m = Math.hypot(p.vx, p.vy); if (m > sp) { p.vx *= sp / m; p.vy *= sp / m; }
            p.x += p.vx * dt; p.y += p.vy * dt;
            if (p.x < x0 + 9) { p.x = x0 + 9; p.vx = Math.abs(p.vx); } if (p.x > x1 - 9) { p.x = x1 - 9; p.vx = -Math.abs(p.vx); }
            if (p.y < y0 + 9) { p.y = y0 + 9; p.vy = Math.abs(p.vy); } if (p.y > y1 - 9) { p.y = y1 - 9; p.vy = -Math.abs(p.vy) * 0.5; }
          }
        });
        if (phase !== 'gas') for (var a = 0; a < N; a++) for (var b = a + 1; b < N; b++) { var A = P[a], Bp = P[b], dx = Bp.x - A.x, dy = Bp.y - A.y, d = Math.hypot(dx, dy); if (d < 18 && d > 0.01) { var push = (18 - d) / 2; A.x -= dx / d * push; A.y -= dy / d * push; Bp.x += dx / d * push; Bp.y += dy / d * push; } }
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0 - 10); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1, y0 - 10); ctx.stroke();
        var heat = T > 20 ? Math.min(1, (T - 20) / 120) : 0, cold = T < 0 ? Math.min(1, -T / 60) : 0;
        ctx.fillStyle = heat ? 'rgba(255,90,40,' + heat + ')' : 'rgba(80,170,255,' + cold + ')'; ctx.fillRect(x0 + 10, y1 + 10, x1 - x0 - 20, 18);
        txt(ctx, heat ? '🔥 Bếp đang đun' : cold ? '❄️ Đang làm lạnh' : '', (x0 + x1) / 2, y1 + 44, C.text, 12, 'center');
        P.forEach(function(p){ ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x - 6, p.y - 5, 4, 0, 7); ctx.arc(p.x + 6, p.y - 5, 4, 0, 7); ctx.fill(); });
        R('s', phase === 'solid' ? 'Rắn (nước đá)' : phase === 'liquid' ? 'Lỏng (nước)' : 'Khí (hơi nước)'); R('t', T + ' °C');
      });
      return stop;
    } });

  /* ================= 13. Phân số ================= */
  SIMS.push({ id: 'fraction', sub: 'math', name: 'Phân số trực quan', desc: 'Tạo hai phân số bằng hình tròn & thanh — so sánh, rút gọn, cộng phân số.',
    thumb: '<circle cx="35" cy="40" r="26" fill="#eef1fb" stroke="#5d6984"/><path d="M35 40L35 14A26 26 0 0 1 61 40z" fill="#e33f8a"/><rect x="70" y="30" width="44" height="20" fill="#eef1fb" stroke="#5d6984"/><rect x="70" y="30" width="22" height="20" fill="#4f6bff"/>',
    run: function(host){
      var S = layout(host, 380), A = slider(S.side, { label: 'Tử số a', min: 0, max: 12, step: 1, val: 3, fmt: function(v){ return v; } }), B = slider(S.side, { label: 'Mẫu số b', min: 1, max: 12, step: 1, val: 4, fmt: function(v){ return v; } });
      var Cc = slider(S.side, { label: 'Tử số c', min: 0, max: 12, step: 1, val: 2, fmt: function(v){ return v; } }), D = slider(S.side, { label: 'Mẫu số d', min: 1, max: 12, step: 1, val: 3, fmt: function(v){ return v; } });
      var R = readouts(S.side, [['cmp', 'So sánh'], ['sum', 'a/b + c/d'], ['r1', 'a/b tối giản'], ['dec', 'Giá trị thập phân']]);
      function frac(n, d){ var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; }
      var stop = loop(function(){
        var ctx = S.ctx, w = S.w, h = S.h, a = A.get(), b = B.get(), c = Cc.get(), d = D.get();
        ctx.clearRect(0, 0, w, h);
        function pie(cx, cy, r, n, den, col){
          var whole = Math.ceil(Math.max(n, 1) / den);
          for (var k = 0; k < whole; k++) {
            var X = cx + (k - (whole - 1) / 2) * (r * 2 + 10);
            for (var i = 0; i < den; i++) { var a0 = -Math.PI / 2 + i / den * Math.PI * 2, a1 = a0 + Math.PI * 2 / den; ctx.fillStyle = k * den + i < n ? col : C.grid; ctx.beginPath(); ctx.moveTo(X, cy); ctx.arc(X, cy, r, a0, a1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.surf; ctx.lineWidth = 2; ctx.stroke(); }
          }
        }
        function bar(x, y, wd, n, den, col){ for (var i = 0; i < den; i++) { ctx.fillStyle = i < Math.min(n, den) ? col : C.grid; ctx.fillRect(x + i * wd / den, y, wd / den - 2, 26); } }
        var r = Math.min(52, w / 10);
        pie(w * 0.27, 110, r, a, b, '#e33f8a'); pie(w * 0.73, 110, r, c, d, '#4f6bff');
        txt(ctx, a + '/' + b, w * 0.27, 200, '#e33f8a', 22, 'center'); txt(ctx, c + '/' + d, w * 0.73, 200, '#4f6bff', 22, 'center');
        var v1 = a / b, v2 = c / d, sign = Math.abs(v1 - v2) < 1e-12 ? '=' : v1 < v2 ? '<' : '>';
        txt(ctx, sign, w / 2, 120, C.ink, 36, 'center');
        bar(w * 0.1, 240, w * 0.8, a, b, '#e33f8a'); bar(w * 0.1, 276, w * 0.8, c, d, '#4f6bff');
        txt(ctx, 'Thanh dài bằng 1 đơn vị — so sánh độ dài phần tô màu', w / 2, 330, C.axis, 12, 'center');
        R('cmp', a + '/' + b + ' ' + sign + ' ' + c + '/' + d); R('sum', frac(a * d + c * b, b * d)); R('r1', frac(a, b)); R('dec', fmt(v1, 3) + ' ; ' + fmt(v2, 3));
      });
      return stop;
    } });

  /* ================= 14. Đồ thị bậc hai ================= */
  SIMS.push({ id: 'quad', sub: 'math', name: 'Khám phá parabol y = ax² + bx + c', desc: 'Kéo a, b, c và xem đỉnh, trục đối xứng, nghiệm thay đổi tức thì.',
    thumb: '<path d="M10 40h100M60 5v70" stroke="#9aa4c8"/><path d="M20 10Q60 110 100 10" fill="none" stroke="#e33f8a" stroke-width="3"/><circle cx="60" cy="60" r="4" fill="#f5a623"/>',
    run: function(host){
      var S = layout(host, 420), a = slider(S.side, { label: 'a', min: -3, max: 3, step: 0.1, val: 1 }), b = slider(S.side, { label: 'b', min: -6, max: 6, step: 0.1, val: -2 }), c = slider(S.side, { label: 'c', min: -6, max: 6, step: 0.1, val: -3 });
      var R = readouts(S.side, [['eq', 'Phương trình'], ['v', 'Đỉnh I'], ['ax', 'Trục đối xứng'], ['r', 'Nghiệm']]);
      note(S.side, 'Dấu của a quyết định bề lõm; Δ = b² − 4ac quyết định số giao điểm với trục hoành.');
      var stop = loop(function(){
        var ctx = S.ctx, w = S.w, h = S.h, A = a.get(), Bv = b.get(), Cv = c.get(), sc = Math.min(w, h) / 20, cx = w / 2, cy = h / 2;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = C.grid; ctx.lineWidth = 1; for (var gx = -12; gx <= 12; gx++) { ctx.beginPath(); ctx.moveTo(cx + gx * sc, 0); ctx.lineTo(cx + gx * sc, h); ctx.stroke(); } for (var gy = -12; gy <= 12; gy++) { ctx.beginPath(); ctx.moveTo(0, cy + gy * sc); ctx.lineTo(w, cy + gy * sc); ctx.stroke(); }
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
        ctx.strokeStyle = C.math; ctx.lineWidth = 3; ctx.beginPath();
        for (var px = 0; px <= w; px += 2) { var x = (px - cx) / sc, y = A * x * x + Bv * x + Cv, py = cy - y * sc; if (px) ctx.lineTo(px, Math.max(-2000, Math.min(2000, py))); else ctx.moveTo(px, py); }
        ctx.stroke();
        var eqTxt = 'y = ' + fmt(A, 1) + 'x² ' + (Bv >= 0 ? '+ ' : '− ') + fmt(Math.abs(Bv), 1) + 'x ' + (Cv >= 0 ? '+ ' : '− ') + fmt(Math.abs(Cv), 1);
        if (Math.abs(A) > 1e-9) {
          var xv = -Bv / (2 * A), yv = A * xv * xv + Bv * xv + Cv, D = Bv * Bv - 4 * A * Cv;
          ctx.setLineDash([5, 5]); ctx.strokeStyle = C.circ; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx + xv * sc, 0); ctx.lineTo(cx + xv * sc, h); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = C.warn; ctx.beginPath(); ctx.arc(cx + xv * sc, cy - yv * sc, 6, 0, 7); ctx.fill();
          var roots = D > 1e-12 ? [(-Bv - Math.sqrt(D)) / (2 * A), (-Bv + Math.sqrt(D)) / (2 * A)].sort(function(p, q){ return p - q; }) : Math.abs(D) <= 1e-12 ? [xv] : [];
          roots.forEach(function(r){ ctx.fillStyle = C.ok; ctx.beginPath(); ctx.arc(cx + r * sc, cy, 6, 0, 7); ctx.fill(); });
          R('v', '(' + fmt(xv, 2) + '; ' + fmt(yv, 2) + ')'); R('ax', 'x = ' + fmt(xv, 2)); R('r', roots.length ? roots.map(function(r){ return fmt(r, 2); }).join(' ; ') + ' (Δ = ' + fmt(D, 2) + ')' : 'Vô nghiệm (Δ = ' + fmt(D, 2) + ')');
        } else { R('v', '— (đường thẳng)'); R('ax', '—'); R('r', Math.abs(Bv) > 1e-9 ? 'x = ' + fmt(-Cv / Bv, 2) : '—'); }
        R('eq', eqTxt); txt(ctx, eqTxt, 12, 22, C.math, 14);
      });
      return stop;
    } });

  /* ---------- Thư viện & trình xem ---------- */
  var SUBN = { all: 'Tất cả', phys: '⚛️ Vật lý', chem: '⚗️ Hóa học', math: '📐 Toán', geo: '🌏 Địa lý' }, filter = 'all', cleanup = null, curSim = null;
  function renderGallery(){
    $('sims-view').hidden = true; $('sims-home').hidden = false;
    if (cleanup) { cleanup(); cleanup = null; }
    var tried = LV.store.get('sims_tried', {});
    $('sims-filter').innerHTML = Object.keys(SUBN).map(function(k){ return '<button class="pill' + (k === filter ? ' active' : '') + '" data-f="' + k + '">' + SUBN[k] + '</button>'; }).join('');
    $('sims-filter').querySelectorAll('[data-f]').forEach(function(b){ b.onclick = function(){ filter = b.getAttribute('data-f'); renderGallery(); }; });
    $('sims-gallery').innerHTML = SIMS.filter(function(s){ return filter === 'all' || s.sub === filter; }).map(function(s){
      return '<button class="sim-card" data-s="' + s.id + '"><div class="sim-thumb sub-' + s.sub + '"><svg viewBox="0 0 120 80">' + s.thumb + '</svg></div><b>' + esc(s.name) + '</b><span>' + esc(s.desc) + '</span><em>' + SUBN[s.sub] + (tried[s.id] ? ' · ✓ đã thử' : '') + '</em></button>';
    }).join('');
    $('sims-gallery').querySelectorAll('.sim-card').forEach(function(c){ c.onclick = function(){ openSim(c.getAttribute('data-s')); }; });
  }
  function openSim(id){
    var s = SIMS.filter(function(x){ return x.id === id; })[0]; if (!s) return;
    if (cleanup) { cleanup(); cleanup = null; }
    curSim = s;
    $('sims-home').hidden = true; $('sims-view').hidden = false;
    $('sims-title').textContent = s.name; $('sims-desc').textContent = s.desc;
    var host = $('sim-host'); host.innerHTML = '';
    cleanup = s.run(host) || null;
    var tried = LV.store.get('sims_tried', {});
    if (!tried[id]) { tried[id] = 1; LV.store.set('sims_tried', tried); LV.addXP(5, 'mô phỏng mới'); }
    LV.track('sim_open', { sim: id }); LV.track('sim_run', { sim: id });
    try { history.replaceState(null, '', '#sims'); } catch(e){}
    window.scrollTo(0, 0);
  }
  $('sims-back').onclick = renderGallery;
  document.addEventListener('modshow', function(e){ if (e.detail === 'sims' && !curSim) renderGallery(); });
  document.addEventListener('lvresize', function(){ if (LV.currentMod() === 'sims' && curSim && !$('sims-view').hidden) { var c = $('sim-host').querySelector('canvas'); if (c) { var f = LV.fitCanvas(c, parseInt(c.style.height, 10) || 400); } openSim(curSim.id); } });
  window.LVSims = { open: function(id){ LV.show('sims'); openSim(id); }, list: SIMS,
    add: function(sim){ SIMS.push(sim); },
    H: { layout: layout, slider: slider, select: select, buttons: buttons, readouts: readouts, note: note, check: check, arrow: arrow, txt: txt, loop: loop, drag: drag, C: function(){ return C; } } };
})();
