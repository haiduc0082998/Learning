/* =========================================================
   Vật lý: (1) Giải đề — đọc đề, nhận dạng bài, tính và VẼ HÌNH
           (2) Máy giải công thức — nhập công thức bất kỳ, điền số, tìm ẩn
   ========================================================= */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, fmt = function(n, d){ return LV.fmt(n, d == null ? 3 : d); };
  function strip(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }

  var EX = [
    ['Ném ngang', 'Từ độ cao h = 20 m, một vật được ném ngang với vận tốc ban đầu v0 = 15 m/s. Lấy g = 10 m/s². Tính thời gian rơi, tầm xa và vận tốc khi chạm đất.'],
    ['Ném xiên', 'Một vật được ném xiên từ mặt đất với vận tốc 20 m/s, góc ném 30° so với phương ngang. Lấy g = 10 m/s². Tính độ cao cực đại và tầm xa.'],
    ['Rơi tự do', 'Thả rơi tự do một vật từ độ cao 45 m. Lấy g = 10 m/s². Tính thời gian rơi và vận tốc khi chạm đất.'],
    ['Nhanh dần đều', 'Một ô tô đang chạy với vận tốc 36 km/h thì tăng tốc chuyển động nhanh dần đều với gia tốc 0,5 m/s². Tính vận tốc và quãng đường đi được sau 20 s.'],
    ['Phanh xe', 'Một xe đang chạy với vận tốc 72 km/h thì hãm phanh, chuyển động chậm dần đều với gia tốc 2 m/s². Tính thời gian và quãng đường đến khi dừng.'],
    ['Con lắc lò xo', 'Con lắc lò xo gồm vật khối lượng 250 g, lò xo có độ cứng 100 N/m, dao động với biên độ 4 cm. Tính chu kì, tần số và cơ năng.'],
    ['Con lắc đơn', 'Con lắc đơn có chiều dài 1 m dao động tại nơi có g = 9,8 m/s². Tính chu kì và tần số.'],
    ['Sóng', 'Một sóng cơ có tần số 50 Hz truyền với tốc độ 2 m/s. Tính bước sóng và chu kì.'],
    ['Định luật II Newton', 'Một vật khối lượng 2 kg chịu tác dụng của lực kéo 10 N theo phương ngang. Bỏ qua ma sát. Tính gia tốc và quãng đường đi được sau 4 s từ trạng thái nghỉ.']
  ];

  /* ---------- Đọc số liệu ---------- */
  function readQ(text){
    var T = strip(text).replace(/(\d),(\d)/g, '$1.$2').replace(/²/g, '2').replace(/[−–]/g, '-');
    var L = T.toLowerCase(), Q = {}, src = {};
    var re = /(-?\d+(?:\.\d+)?)\s*(km\/h|km\/gio|m\/s2|m\/s\^2|m\/s|n\/m|kg|km|cm|mm|hz|m|g|n|s|giay|phut|gio|h|°|do|rad|j)(?![a-z])/gi, m;
    function put(k, v, why){ if (Q[k] == null) { Q[k] = v; src[k] = why; } }
    while ((m = re.exec(L))) {
      var v = parseFloat(m[1]), u = m[2], ctx = L.slice(Math.max(0, m.index - 34), m.index);
      var near = ctx.slice(-18);
      if (u === 'km/h' || u === 'km/gio') { v = v / 3.6; u = 'm/s'; }
      if (u === 'cm') { v = v / 100; u = 'm'; } if (u === 'mm') { v = v / 1000; u = 'm'; } if (u === 'km') { v = v * 1000; u = 'm'; }
      if (u === 'phut') { v *= 60; u = 's'; } if (u === 'gio' || u === 'h') { v *= 3600; u = 's'; } if (u === 'giay') u = 's';
      if (u === 'g' && !/g\s*=\s*$/.test(near) && !/gia toc/.test(near)) { v /= 1000; u = 'kg'; }
      if (u === 'm/s^2') u = 'm/s2';
      if (u === 'g' && /g\s*=\s*$/.test(near)) { put('g', v, 'g'); continue; }
      if (u === 'm/s') { if (/ban dau|v0|vo\s*=|ném|nem|xuat phat|dang chay|dang chuyen dong/.test(ctx) && Q.v0 == null) put('v0', v, 'v0'); else if (/van toc|toc do|v\s*=/.test(near) && Q.v0 != null) put('v', v, 'v'); else if (Q.v0 == null) put('v0', v, 'v0'); else put('v', v, 'v'); }
      else if (u === 'm/s2') { if (/trong truong|g\s*=/.test(near)) put('g', v, 'g'); else put('a', v, 'a'); }
      else if (u === 'n/m') put('k', v, 'k');
      else if (u === 'kg') put('m', v, 'm');
      else if (u === 'hz') put('f', v, 'f');
      else if (u === 'n') put('F', v, 'F');
      else if (u === 'j') put('W', v, 'W');
      else if (u === '°' || u === 'do' || u === 'rad') { if (u === 'rad') v = v * 180 / Math.PI; put('alpha', v, 'α'); }
      else if (u === 's') { if (/chu ki|chu ky|t\s*=\s*$/.test(near) && /chu k/.test(near)) put('T', v, 'T'); else put('t', v, 't'); }
      else if (u === 'm') {
        if (/do cao|cao|h\s*=/.test(near)) put('h', v, 'h');
        else if (/bien do|a\s*=/.test(near) && !/gia toc/.test(near)) put('A', v, 'A');
        else if (/buoc song|λ|lambda/.test(near)) put('lam', v, 'λ');
        else if (/chieu dai|dai|day|l\s*=|ℓ/.test(near)) put('l', v, 'ℓ');
        else if (/quang duong|di duoc|s\s*=|doan duong|duong dai/.test(near)) put('s', v, 's');
        else if (Q.h == null && /roi|tha|nem/.test(L)) put('h', v, 'h');
        else put('s', v, 's');
      }
    }
    if (Q.g == null) { var gm = /g\s*=\s*(\d+(?:\.\d+)?)/.exec(L); if (gm) Q.g = parseFloat(gm[1]); }
    return { Q: Q, L: L };
  }

  /* ---------- Nhận dạng & giải ---------- */
  function solve(text){
    var R = readQ(text), Q = R.Q, L = R.L, st = [], notes = [], fig = null, res = [];
    var g = Q.g || 10;
    function line(s){ st.push(s); }
    var type =
      /nem ngang/.test(L) ? 'hthrow' :
      (/nem xien/.test(L) || (/nem/.test(L) && Q.alpha != null)) ? 'oblique' :
      /nem thang dung|nem len|ban len/.test(L) ? 'vthrow' :
      /roi tu do|tha roi|roi tu|tha mot vat/.test(L) ? 'fall' :
      (/con lac lo xo/.test(L) || (Q.k != null && Q.m != null)) ? 'spring' :
      /con lac don/.test(L) ? 'pend' :
      (/song/.test(L) && (Q.f != null || Q.lam != null)) ? 'wave' :
      (Q.F != null && Q.m != null) ? 'newton' :
      (/nhanh dan deu|cham dan deu|bien doi deu|ham phanh|phanh|tang toc/.test(L) || Q.a != null) ? 'accel' :
      (Q.v0 != null && (Q.t != null || Q.s != null)) ? 'uniform' : null;
    if (Q.g == null && ['hthrow', 'oblique', 'vthrow', 'fall', 'pend'].indexOf(type) >= 0) notes.push('Đề không cho g — lấy g = 10 m/s².');
    if (!type) return { error: 'Chưa nhận dạng được bài. Hãy thử các dạng: ném ngang, ném xiên, rơi tự do, nhanh/chậm dần đều, con lắc lò xo, con lắc đơn, sóng, định luật II Newton — hoặc dùng “Máy giải công thức”.' };
    var known = Object.keys(Q).map(function(k){ var u = { v0: 'm/s', v: 'm/s', a: 'm/s²', g: 'm/s²', k: 'N/m', m: 'kg', f: 'Hz', F: 'N', W: 'J', alpha: '°', t: 's', T: 's', h: 'm', A: 'm', lam: 'm', l: 'm', s: 'm' }[k]; var nm = { v0: 'v₀', alpha: 'α', lam: 'λ', l: 'ℓ' }[k] || k; return nm + ' = ' + fmt(Q[k]) + ' ' + u; });
    line('<b>Tóm tắt:</b> ' + known.join('; ') + '.');

    if (type === 'hthrow') {
      var h = Q.h, v0 = Q.v0; if (h == null || v0 == null) return { error: 'Bài ném ngang cần độ cao h và vận tốc ban đầu v₀.' };
      var t = Math.sqrt(2 * h / g), Lx = v0 * t, vy = g * t, v = Math.sqrt(v0 * v0 + vy * vy), ang = Math.atan2(vy, v0) * 180 / Math.PI;
      line('<b>Dạng bài: Ném ngang.</b> Chọn gốc tại chân điểm ném, Ox nằm ngang, Oy thẳng đứng. Phương trình quỹ đạo: y = g·x² / (2v₀²) (parabol).');
      line('Thời gian rơi: t = √(2h/g) = √(2·' + fmt(h) + '/' + fmt(g) + ') = <b>' + fmt(t) + ' s</b>.');
      line('Tầm xa: L = v₀·t = ' + fmt(v0) + '·' + fmt(t) + ' = <b>' + fmt(Lx) + ' m</b>.');
      line('Vận tốc khi chạm đất: v = √(v₀² + (gt)²) = √(' + fmt(v0) + '² + ' + fmt(vy) + '²) = <b>' + fmt(v) + ' m/s</b>, hợp với phương ngang góc ' + fmt(ang, 1) + '°.');
      res = [['Thời gian rơi', fmt(t) + ' s'], ['Tầm xa', fmt(Lx) + ' m'], ['Vận tốc chạm đất', fmt(v) + ' m/s']];
      fig = { kind: 'traj', pts: path(function(tt){ return [v0 * tt, h - 0.5 * g * tt * tt]; }, t), h0: h, labels: [['h = ' + fmt(h) + ' m', 'h'], ['L = ' + fmt(Lx) + ' m', 'L']], end: [Lx, 0], v0: [v0, 0] };
    } else if (type === 'oblique') {
      var v0o = Q.v0, a = Q.alpha, h0 = Q.h || 0; if (v0o == null || a == null) return { error: 'Bài ném xiên cần v₀ và góc ném α.' };
      var ar = a * Math.PI / 180, vx = v0o * Math.cos(ar), vy0 = v0o * Math.sin(ar);
      var H = h0 + vy0 * vy0 / (2 * g), tf = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * h0)) / g, Lo = vx * tf;
      line('<b>Dạng bài: Ném xiên.</b> Phân tích vận tốc: vₓ = v₀cosα = ' + fmt(vx) + ' m/s (không đổi), v_y0 = v₀sinα = ' + fmt(vy0) + ' m/s.');
      line('Độ cao cực đại: H = ' + (h0 ? 'h₀ + ' : '') + 'v_y0²/(2g) = ' + (h0 ? fmt(h0) + ' + ' : '') + fmt(vy0) + '²/(2·' + fmt(g) + ') = <b>' + fmt(H) + ' m</b>.');
      line('Thời gian bay: t = ' + (h0 ? '(v_y0 + √(v_y0² + 2gh₀))/g' : '2v₀sinα/g') + ' = <b>' + fmt(tf) + ' s</b>.');
      line('Tầm xa: L = vₓ·t = ' + fmt(vx) + '·' + fmt(tf) + ' = <b>' + fmt(Lo) + ' m</b>' + (h0 ? '' : ' (= v₀²sin2α/g)') + '.');
      res = [['Độ cao cực đại', fmt(H) + ' m'], ['Thời gian bay', fmt(tf) + ' s'], ['Tầm xa', fmt(Lo) + ' m']];
      fig = { kind: 'traj', pts: path(function(tt){ return [vx * tt, h0 + vy0 * tt - 0.5 * g * tt * tt]; }, tf), h0: h0, labels: [['H = ' + fmt(H) + ' m', 'H'], ['L = ' + fmt(Lo) + ' m', 'L']], end: [Lo, 0], top: [vx * vy0 / g, H], v0: [vx, vy0], alpha: a };
    } else if (type === 'vthrow') {
      var v0v = Q.v0; if (v0v == null) return { error: 'Cần vận tốc ném v₀.' };
      var Hv = v0v * v0v / (2 * g) + (Q.h || 0), tu = v0v / g;
      line('<b>Dạng bài: Ném thẳng đứng lên.</b> Chuyển động chậm dần đều với gia tốc −g.');
      line('Thời gian lên tới điểm cao nhất: t = v₀/g = ' + fmt(v0v) + '/' + fmt(g) + ' = <b>' + fmt(tu) + ' s</b>.');
      line('Độ cao cực đại: H = v₀²/(2g)' + (Q.h ? ' + h₀' : '') + ' = <b>' + fmt(Hv) + ' m</b>.');
      res = [['Thời gian đi lên', fmt(tu) + ' s'], ['Độ cao cực đại', fmt(Hv) + ' m']];
      fig = { kind: 'vt', v0: v0v, a: -g, T: 2 * tu, title: 'Đồ thị v(t) — ném thẳng đứng' };
    } else if (type === 'fall') {
      var hf = Q.h, tF = Q.t;
      line('<b>Dạng bài: Rơi tự do.</b> Chuyển động nhanh dần đều, v₀ = 0, a = g.');
      if (hf != null) { tF = Math.sqrt(2 * hf / g); line('Thời gian rơi: t = √(2h/g) = √(2·' + fmt(hf) + '/' + fmt(g) + ') = <b>' + fmt(tF) + ' s</b>.'); }
      else if (tF != null) { hf = 0.5 * g * tF * tF; line('Độ cao: h = ½gt² = ½·' + fmt(g) + '·' + fmt(tF) + '² = <b>' + fmt(hf) + ' m</b>.'); }
      else return { error: 'Cần độ cao h hoặc thời gian rơi t.' };
      var vf = g * tF;
      line('Vận tốc khi chạm đất: v = g·t = <b>' + fmt(vf) + ' m/s</b> (= √(2gh)).');
      line('Quãng đường rơi trong giây cuối: Δs = h − ½g(t−1)² = <b>' + fmt(hf - 0.5 * g * Math.pow(Math.max(0, tF - 1), 2)) + ' m</b>.');
      res = [['Thời gian rơi', fmt(tF) + ' s'], ['Vận tốc chạm đất', fmt(vf) + ' m/s']];
      fig = { kind: 'traj', pts: path(function(tt){ return [0, hf - 0.5 * g * tt * tt]; }, tF), h0: hf, labels: [['h = ' + fmt(hf) + ' m', 'h']], end: [0, 0], fall: true };
    } else if (type === 'accel' || type === 'uniform') {
      var v0a = Q.v0 || 0, aa = Q.a || 0, braking = /cham dan|ham phanh|phanh/.test(L);
      if (braking && aa > 0) aa = -aa;
      if (type === 'uniform') aa = 0;
      line('<b>Dạng bài: Chuyển động thẳng ' + (aa === 0 ? 'đều' : aa > 0 ? 'nhanh dần đều' : 'chậm dần đều') + '.</b> Chọn chiều dương là chiều chuyển động, gốc thời gian lúc bắt đầu xét.' + (/km\/h/.test(L) ? ' Đổi đơn vị: km/h ÷ 3,6 = m/s.' : ''));
      var tA = Q.t, sA = Q.s, vA;
      if (aa < 0 && tA == null && sA == null) { tA = -v0a / aa; line('Xe dừng khi v = 0: t = (0 − v₀)/a = (0 − ' + fmt(v0a) + ')/(' + fmt(aa) + ') = <b>' + fmt(tA) + ' s</b>.'); }
      if (tA != null) {
        vA = v0a + aa * tA; sA = v0a * tA + 0.5 * aa * tA * tA;
        if (aa !== 0) line('Vận tốc: v = v₀ + at = ' + fmt(v0a) + ' + ' + fmt(aa) + '·' + fmt(tA) + ' = <b>' + fmt(vA) + ' m/s</b> (= ' + fmt(vA * 3.6) + ' km/h).');
        line('Quãng đường: s = v₀t + ½at² = ' + fmt(v0a) + '·' + fmt(tA) + (aa ? ' + ½·' + fmt(aa) + '·' + fmt(tA) + '²' : '') + ' = <b>' + fmt(sA) + ' m</b>.');
      } else if (sA != null) {
        if (aa === 0) { tA = sA / v0a; vA = v0a; line('Thời gian: t = s/v = <b>' + fmt(tA) + ' s</b>.'); }
        else { vA = Math.sqrt(Math.max(0, v0a * v0a + 2 * aa * sA)); tA = (vA - v0a) / aa; line('Công thức độc lập thời gian: v² − v₀² = 2as ⇒ v = <b>' + fmt(vA) + ' m/s</b>; t = (v − v₀)/a = <b>' + fmt(tA) + ' s</b>.'); }
      } else return { error: 'Cần thêm thời gian t hoặc quãng đường s.' };
      res = [['Vận tốc cuối', fmt(vA) + ' m/s'], ['Quãng đường', fmt(sA) + ' m'], ['Thời gian', fmt(tA) + ' s']];
      fig = { kind: 'vt', v0: v0a, a: aa, T: tA, title: 'Đồ thị vận tốc – thời gian (diện tích dưới đồ thị = quãng đường)' };
    } else if (type === 'spring') {
      var mS = Q.m, kS = Q.k, A = Q.A; if (mS == null || kS == null) return { error: 'Con lắc lò xo cần m và k.' };
      var w = Math.sqrt(kS / mS), T = 2 * Math.PI / w;
      line('<b>Dạng bài: Con lắc lò xo.</b> Tần số góc ω = √(k/m) = √(' + fmt(kS) + '/' + fmt(mS) + ') = <b>' + fmt(w) + ' rad/s</b>.');
      line('Chu kì T = 2π/ω = 2π√(m/k) = <b>' + fmt(T) + ' s</b>; tần số f = 1/T = <b>' + fmt(1 / T) + ' Hz</b>.');
      res = [['ω', fmt(w) + ' rad/s'], ['Chu kì T', fmt(T) + ' s'], ['Tần số f', fmt(1 / T) + ' Hz']];
      if (A != null) { var W = 0.5 * kS * A * A; line('Cơ năng: W = ½kA² = ½·' + fmt(kS) + '·' + fmt(A) + '² = <b>' + fmt(W, 4) + ' J</b>; vận tốc cực đại v_max = ωA = <b>' + fmt(w * A) + ' m/s</b>.'); res.push(['Cơ năng', fmt(W, 4) + ' J'], ['v max', fmt(w * A) + ' m/s']); }
      fig = { kind: 'osc', A: A || 0.05, T: T, label: 'x = ' + fmt((A || 0.05) * 100, 2) + 'cos(' + fmt(w, 2) + 't) cm' };
    } else if (type === 'pend') {
      var l = Q.l; if (l == null) return { error: 'Con lắc đơn cần chiều dài dây ℓ.' };
      var Tp = 2 * Math.PI * Math.sqrt(l / g);
      line('<b>Dạng bài: Con lắc đơn</b> (dao động nhỏ). Chu kì T = 2π√(ℓ/g) = 2π√(' + fmt(l) + '/' + fmt(g) + ') = <b>' + fmt(Tp) + ' s</b>.');
      line('Tần số f = 1/T = <b>' + fmt(1 / Tp) + ' Hz</b>; tần số góc ω = √(g/ℓ) = <b>' + fmt(Math.sqrt(g / l)) + ' rad/s</b>. Chu kì không phụ thuộc khối lượng vật.');
      res = [['Chu kì T', fmt(Tp) + ' s'], ['Tần số f', fmt(1 / Tp) + ' Hz']];
      fig = { kind: 'pend', l: l, T: Tp };
    } else if (type === 'wave') {
      var f = Q.f, v = Q.v0 != null ? Q.v0 : Q.v, lam = Q.lam;
      line('<b>Dạng bài: Sóng cơ.</b> Liên hệ: λ = v·T = v/f.');
      if (f != null && v != null) { lam = v / f; line('Bước sóng λ = v/f = ' + fmt(v) + '/' + fmt(f) + ' = <b>' + fmt(lam) + ' m</b> (= ' + fmt(lam * 100) + ' cm).'); }
      else if (f != null && lam != null) { v = lam * f; line('Tốc độ truyền v = λf = <b>' + fmt(v) + ' m/s</b>.'); }
      else if (v != null && lam != null) { f = v / lam; line('Tần số f = v/λ = <b>' + fmt(f) + ' Hz</b>.'); }
      else return { error: 'Cần hai trong ba đại lượng v, f, λ.' };
      line('Chu kì T = 1/f = <b>' + fmt(1 / f, 4) + ' s</b>.');
      res = [['Bước sóng λ', fmt(lam) + ' m'], ['Chu kì T', fmt(1 / f, 4) + ' s']];
      fig = { kind: 'wave', lam: lam };
    } else if (type === 'newton') {
      var F = Q.F, mN = Q.m, aN = F / mN;
      line('<b>Dạng bài: Định luật II Newton.</b> a = F/m = ' + fmt(F) + '/' + fmt(mN) + ' = <b>' + fmt(aN) + ' m/s²</b>.');
      res = [['Gia tốc', fmt(aN) + ' m/s²']];
      if (Q.t != null) { var sN = (Q.v0 || 0) * Q.t + 0.5 * aN * Q.t * Q.t, vN = (Q.v0 || 0) + aN * Q.t; line('Sau t = ' + fmt(Q.t) + ' s: v = v₀ + at = <b>' + fmt(vN) + ' m/s</b>; s = v₀t + ½at² = <b>' + fmt(sN) + ' m</b>.'); res.push(['Vận tốc', fmt(vN) + ' m/s'], ['Quãng đường', fmt(sN) + ' m']); }
      fig = { kind: 'force', F: F, m: mN };
    }
    return { steps: st, notes: notes, fig: fig, res: res, type: type };
  }
  function path(fn, T){ var out = []; for (var i = 0; i <= 80; i++) out.push(fn(T * i / 80)); return out; }

  /* ---------- Vẽ hình ---------- */
  var animT = 0, animId = null, lastFig = null;
  function drawSkin(ctx, x, y, ang, skin, col){
    ctx.save(); ctx.translate(x, y);
    if (skin === 'tank') {
      ctx.fillStyle = '#5f7a3a'; ctx.fillRect(-26, -12, 46, 12); ctx.fillStyle = '#3b4a2a'; ctx.beginPath(); ctx.arc(-18, 2, 6, 0, 7); ctx.arc(-2, 2, 6, 0, 7); ctx.arc(14, 2, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#7a9a4a'; ctx.beginPath(); ctx.arc(-4, -12, 11, Math.PI, 0); ctx.fill();
      ctx.rotate(-ang); ctx.fillStyle = '#4e6430'; ctx.fillRect(0, -16, 30, 5); ctx.restore(); return;
    }
    if (skin === 'rocket') { ctx.rotate(-ang); ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(0, -16); ctx.lineTo(6, 10); ctx.fill(); ctx.fillStyle = '#ffb84d'; ctx.fillRect(-3, 10, 6, 6); ctx.restore(); return; }
    if (skin === 'car') { ctx.fillStyle = '#e5484d'; ctx.fillRect(-18, -14, 36, 10); ctx.fillRect(-10, -22, 18, 8); ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.arc(-10, -3, 5, 0, 7); ctx.arc(10, -3, 5, 0, 7); ctx.fill(); ctx.restore(); return; }
    if (skin === 'plane') { ctx.fillStyle = '#4f6bff'; ctx.fillRect(-20, -26, 40, 7); ctx.fillRect(-4, -34, 8, 22); ctx.restore(); return; }
    ctx.restore();
  }
  function drawFig(fig){
    var cv = $('ps-canvas'), f = LV.fitCanvas(cv, 340), ctx = f.ctx, w = f.w, h = f.h, t0 = animT;
    var C = { grid: LV.css('--cv-grid'), axis: LV.css('--cv-axis'), text: LV.css('--cv-text'), ink: LV.css('--cv-ink'), main: LV.css('--c-phys'), acc: LV.css('--c-circ'), ok: LV.css('--c-chem'), pink: LV.css('--c-math') };
    ctx.clearRect(0, 0, w, h);
    ctx.font = '600 12px "Be Vietnam Pro", sans-serif';
    var skin = window.LVTheme ? window.LVTheme.skin() : null;
    if (!fig) { ctx.fillStyle = C.text; ctx.textAlign = 'center'; ctx.fillText('Nhập đề hoặc chọn ví dụ để xem hình vẽ', w / 2, h / 2); ctx.textAlign = 'left'; return; }
    if (fig.kind === 'traj') {
      var xs = fig.pts.map(function(p){ return p[0]; }), ys = fig.pts.map(function(p){ return p[1]; });
      var X1 = Math.max.apply(null, xs), Y1 = Math.max.apply(null, ys.concat([fig.h0]));
      var padL = 60, padB = 40, sc = Math.min((w - padL - 40) / Math.max(X1, 1e-6), (h - padB - 30) / Math.max(Y1, 1e-6));
      if (fig.fall) sc = (h - padB - 30) / Y1;
      var ox = fig.fall ? w / 2 : padL, oy = h - padB;
      var T = function(p){ return [ox + p[0] * sc, oy - p[1] * sc]; };
      ctx.fillStyle = 'rgba(18,168,116,.12)'; ctx.fillRect(0, oy, w, padB);
      ctx.strokeStyle = C.axis; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
      if (fig.h0 > 0) { ctx.fillStyle = C.axis; ctx.fillRect(ox - 18, oy - fig.h0 * sc, 18, fig.h0 * sc); }
      ctx.setLineDash([6, 5]); ctx.strokeStyle = C.main; ctx.lineWidth = 2.5; ctx.beginPath();
      fig.pts.forEach(function(p, i){ var q = T(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.setLineDash([]);
      var k = Math.min(fig.pts.length - 1, Math.floor(t0 % 3.2 / 2.6 * (fig.pts.length - 1))), cur = T(fig.pts[k]);
      if (fig.v0 && !fig.fall) { var s0 = T(fig.pts[0]); var vl = Math.hypot(fig.v0[0], fig.v0[1]); ctx.strokeStyle = C.acc; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(s0[0] + fig.v0[0] / vl * 55, s0[1] - fig.v0[1] / vl * 55); ctx.stroke(); ctx.fillStyle = C.acc; ctx.fillText('v₀', s0[0] + fig.v0[0] / vl * 60, s0[1] - fig.v0[1] / vl * 60);
        if (skin === 'tank' || skin === 'car' || skin === 'plane') drawSkin(ctx, s0[0] - (skin === 'tank' ? 4 : 0), s0[1], Math.atan2(fig.v0[1], fig.v0[0]), skin); }
      if (fig.alpha) { var s1 = T(fig.pts[0]); ctx.strokeStyle = C.pink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(s1[0], s1[1], 30, -fig.alpha * Math.PI / 180, 0); ctx.stroke(); ctx.fillStyle = C.pink; ctx.fillText('α = ' + fmt(fig.alpha, 1) + '°', s1[0] + 34, s1[1] - 6); }
      if (fig.top) { var tp = T(fig.top); ctx.setLineDash([3, 4]); ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(tp[0], tp[1]); ctx.lineTo(tp[0], oy); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = C.text; ctx.fillText(fig.labels[0][0], tp[0] + 6, (tp[1] + oy) / 2); }
      if (fig.labels.some(function(l){ return l[1] === 'h'; })) { var hl = fig.labels.filter(function(l){ return l[1] === 'h'; })[0]; ctx.fillStyle = C.text; ctx.fillText(hl[0], fig.fall ? ox + 22 : 6, oy - fig.h0 * sc / 2); }
      var Lab = fig.labels.filter(function(l){ return l[1] === 'L'; })[0];
      if (Lab) { var e = T(fig.end); ctx.strokeStyle = C.ok; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox, oy + 16); ctx.lineTo(e[0], oy + 16); ctx.stroke(); ctx.fillStyle = C.ok; ctx.textAlign = 'center'; ctx.fillText(Lab[0], (ox + e[0]) / 2, oy + 32); ctx.textAlign = 'left'; }
      if (skin === 'rocket') drawSkin(ctx, cur[0], cur[1], Math.PI / 2, 'rocket');
      else { ctx.fillStyle = skin === 'tank' ? '#3b4a2a' : C.pink; ctx.beginPath(); ctx.arc(cur[0], cur[1], skin === 'tank' ? 5 : 8, 0, 7); ctx.fill();
        if (skin === 'ball') { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cur[0], cur[1], 4, 0, 7); ctx.stroke(); } }
    } else if (fig.kind === 'vt') {
      var Tm = Math.max(fig.T, 1e-6), vs = [fig.v0, fig.v0 + fig.a * Tm], vmax = Math.max.apply(null, vs.concat([0])), vmin = Math.min.apply(null, vs.concat([0]));
      var pl = 56, pb = 40, sx = (w - pl - 30) / Tm, sy = (h - pb - 30) / Math.max(vmax - vmin, 1e-6);
      var tx = function(t){ return pl + t * sx; }, ty = function(v){ return h - pb - (v - vmin) * sy; };
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1; for (var i = 0; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(tx(Tm * i / 5), 20); ctx.lineTo(tx(Tm * i / 5), h - pb); ctx.stroke(); }
      ctx.fillStyle = 'rgba(139,92,246,.15)'; ctx.beginPath(); ctx.moveTo(tx(0), ty(0)); ctx.lineTo(tx(0), ty(fig.v0)); ctx.lineTo(tx(Tm), ty(vs[1])); ctx.lineTo(tx(Tm), ty(0)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(pl, 16); ctx.lineTo(pl, h - pb); ctx.moveTo(pl, ty(0)); ctx.lineTo(w - 14, ty(0)); ctx.stroke();
      ctx.strokeStyle = C.main; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx(0), ty(fig.v0)); ctx.lineTo(tx(Tm), ty(vs[1])); ctx.stroke();
      ctx.fillStyle = C.text; ctx.fillText('v (m/s)', 8, 16); ctx.fillText('t (s)', w - 40, ty(0) - 8);
      for (i = 0; i <= 5; i++) ctx.fillText(fmt(Tm * i / 5, 1), tx(Tm * i / 5) - 8, h - pb + 16);
      ctx.fillText(fmt(fig.v0, 2), 8, ty(fig.v0) + 4); ctx.fillText(fmt(vs[1], 2), 8, ty(vs[1]) + 4);
      var tt = (t0 % 3) / 3 * Tm, vv = fig.v0 + fig.a * tt; ctx.fillStyle = C.pink; ctx.beginPath(); ctx.arc(tx(tt), ty(vv), 6, 0, 7); ctx.fill();
      ctx.fillStyle = C.text; ctx.fillText(fig.title, pl + 10, 30);
      if (skin && skin !== 'ball') drawSkin(ctx, tx(tt), h - 6, 0, skin);
    } else if (fig.kind === 'osc') {
      var cy = h * 0.42, wallX = 40, eq = w * 0.55, amp = Math.min(w * 0.28, 160), ph = 2 * Math.PI * t0 / Math.max(0.6, Math.min(3, fig.T * 1.5));
      var x = eq + amp * Math.cos(ph);
      ctx.fillStyle = C.axis; ctx.fillRect(wallX - 12, cy - 50, 12, 80); ctx.fillRect(wallX, cy + 30, w - 60, 3);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wallX, cy + 6);
      var seg = (x - 24 - wallX) / 14; for (var j = 0; j < 14; j++) ctx.lineTo(wallX + seg * (j + .5), cy + 6 + (j % 2 ? 10 : -10)); ctx.lineTo(x - 24, cy + 6); ctx.stroke();
      ctx.fillStyle = C.main; ctx.fillRect(x - 24, cy - 18, 48, 48);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = C.axis; [eq - amp, eq, eq + amp].forEach(function(xx){ ctx.beginPath(); ctx.moveTo(xx, cy - 40); ctx.lineTo(xx, cy + 40); ctx.stroke(); }); ctx.setLineDash([]);
      ctx.fillStyle = C.text; ctx.fillText('−A', eq - amp - 8, cy + 54); ctx.fillText('O', eq - 4, cy + 54); ctx.fillText('+A', eq + amp - 8, cy + 54);
      ctx.strokeStyle = C.acc; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var px2 = 0; px2 <= w - 80; px2 += 2) { var yy = h - 50 - 30 * Math.cos(ph - px2 / 40); if (px2) ctx.lineTo(40 + px2, yy); else ctx.moveTo(40, yy); } ctx.stroke();
      ctx.fillStyle = C.acc; ctx.fillText(fig.label, 44, h - 92);
    } else if (fig.kind === 'pend') {
      var px = w / 2, py = 30, Lp = h - 90, th = 0.35 * Math.cos(2 * Math.PI * t0 / Math.max(0.8, Math.min(3, fig.T)));
      ctx.fillStyle = C.axis; ctx.fillRect(px - 60, py - 8, 120, 6);
      var bx = px + Lp * Math.sin(th), by = py + Lp * Math.cos(th);
      ctx.setLineDash([4, 5]); ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + Lp + 20); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
      ctx.fillStyle = C.main; ctx.beginPath(); ctx.arc(bx, by, 16, 0, 7); ctx.fill();
      ctx.fillStyle = C.text; ctx.fillText('ℓ = ' + fmt(fig.l) + ' m', px + 12, py + Lp / 2); ctx.fillText('T = ' + fmt(fig.T) + ' s', 14, h - 16);
    } else if (fig.kind === 'wave') {
      var mid = h / 2, lamPx = Math.min(w / 2.5, 220);
      ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
      ctx.strokeStyle = C.main; ctx.lineWidth = 3; ctx.beginPath();
      for (var xw = 0; xw <= w; xw += 2) { var yw = mid - 60 * Math.cos(2 * Math.PI * (t0 * 0.8 - xw / lamPx)); if (xw) ctx.lineTo(xw, yw); else ctx.moveTo(xw, yw); } ctx.stroke();
      ctx.strokeStyle = C.acc; ctx.lineWidth = 2; var x0 = 30; ctx.beginPath(); ctx.moveTo(x0, mid + 90); ctx.lineTo(x0 + lamPx, mid + 90); ctx.stroke();
      ctx.fillStyle = C.acc; ctx.fillText('λ = ' + fmt(fig.lam) + ' m', x0 + lamPx / 2 - 30, mid + 108);
    } else if (fig.kind === 'force') {
      var gy = h * 0.62, bxx = w * 0.35 + ((t0 % 3) / 3) * w * 0.3;
      ctx.fillStyle = C.axis; ctx.fillRect(0, gy, w, 4);
      ctx.fillStyle = C.main; ctx.fillRect(bxx - 40, gy - 60, 80, 60);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('m = ' + fmt(fig.m) + ' kg', bxx, gy - 26); ctx.textAlign = 'left';
      ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bxx + 40, gy - 30); ctx.lineTo(bxx + 130, gy - 30); ctx.stroke();
      ctx.fillStyle = C.acc; ctx.beginPath(); ctx.moveTo(bxx + 140, gy - 30); ctx.lineTo(bxx + 126, gy - 38); ctx.lineTo(bxx + 126, gy - 22); ctx.fill();
      ctx.fillText('F = ' + fmt(fig.F) + ' N', bxx + 70, gy - 40);
      ctx.strokeStyle = C.ok; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bxx, gy - 60); ctx.lineTo(bxx, gy - 110); ctx.moveTo(bxx, gy); ctx.lineTo(bxx, gy + 40); ctx.stroke();
      ctx.fillStyle = C.ok; ctx.fillText('N', bxx + 6, gy - 100); ctx.fillText('P', bxx + 6, gy + 36);
    }
  }
  function loop(){
    if (LV.currentMod() === 'physics' && !$('sim-solve').hidden && lastFig) { animT += 1 / 60; drawFig(lastFig); }
    animId = requestAnimationFrame(loop);
  }

  function runSolve(award){
    var r = solve($('ps-input').value), out = $('ps-out');
    if (r.error) { out.innerHTML = '<div class="q-explain bad">' + esc(r.error) + '</div>'; lastFig = null; drawFig(null); return; }
    lastFig = r.fig; animT = 0; drawFig(r.fig);
    out.innerHTML = '<div class="kv">' + r.res.map(function(x){ return '<div>' + esc(x[0]) + '<b>' + esc(x[1]) + '</b></div>'; }).join('') + '</div>' +
      (r.notes.length ? '<p class="note">ℹ️ ' + r.notes.map(esc).join(' ') + '</p>' : '') +
      '<ol class="steps-list" style="--c-circ:var(--c-phys)">' + r.steps.map(function(s){ return '<li>' + s + '</li>'; }).join('') + '</ol>';
    if (award) { var k = 'ps:' + $('ps-input').value.trim(), d = LV.store.get('ps_done', {}); if (!d[k]) { d[k] = 1; LV.store.set('ps_done', d); LV.addXP(6, 'giải bài vật lý'); } LV.track('phys_solve', { type: r.type }); }
  }
  $('ps-go').addEventListener('click', function(){ runSolve(true); });
  EX.forEach(function(ex){ var b = document.createElement('button'); b.textContent = ex[0]; b.onclick = function(){ $('ps-input').value = ex[1]; runSolve(true); }; $('ps-examples').appendChild(b); });
  function themedExample(){
    var box = $('ps-examples'), old = box.querySelector('.themed'); if (old) old.remove();
    var p = window.LVTheme && window.LVTheme.active(); if (!p) return;
    var b = document.createElement('button'); b.className = 'themed'; b.textContent = p.emoji + ' Theo chủ đề: ' + p.name;
    b.onclick = function(){ $('ps-input').value = p.n.shooter + ' bắn/ném ' + p.n.obj + ' xiên lên với vận tốc 25 m/s, góc ném 45° so với phương ngang. Lấy g = 10 m/s². Tính độ cao cực đại và tầm xa.'; runSolve(true); };
    box.insertBefore(b, box.firstChild);
  }
  document.addEventListener('lvthemechange', themedExample);

  /* ================= Máy giải công thức ================= */
  var LIB = [
    ['Chuyển động', [['v = v0 + a*t', 'Vận tốc chuyển động biến đổi đều'], ['s = v0*t + 0.5*a*t^2', 'Quãng đường biến đổi đều'], ['v^2 - v0^2 = 2*a*s', 'Công thức độc lập thời gian'], ['s = v*t', 'Chuyển động thẳng đều'], ['h = 0.5*g*t^2', 'Rơi tự do'], ['L = v0^2*sin(2*α)/g', 'Tầm xa ném xiên (α tính bằng rad)']]],
    ['Lực & năng lượng', [['F = m*a', 'Định luật II Newton'], ['P = m*g', 'Trọng lượng'], ['p = F/S', 'Áp suất'], ['p = d*h', 'Áp suất chất lỏng'], ['Wd = 0.5*m*v^2', 'Động năng'], ['Wt = m*g*h', 'Thế năng trọng trường'], ['A = F*s', 'Công cơ học'], ['P = A/t', 'Công suất'], ['FA = d*V', 'Lực đẩy Archimedes']]],
    ['Điện', [['I = U/R', 'Định luật Ôm'], ['P = U*I', 'Công suất điện'], ['R = ρ*l/S', 'Điện trở dây dẫn'], ['Q = I^2*R*t', 'Định luật Jun – Len-xơ'], ['R = R1 + R2', 'Điện trở nối tiếp'], ['1/R = 1/R1 + 1/R2', 'Điện trở song song'], ['I = E/(R + r)', 'Định luật Ôm toàn mạch']]],
    ['Nhiệt & khí', [['Q = m*c*Δt', 'Nhiệt lượng'], ['p1*V1 = p2*V2', 'Định luật Boyle'], ['V1/T1 = V2/T2', 'Định luật Charles'], ['p*V = n*R*T', 'Phương trình Clapeyron']]],
    ['Dao động & sóng', [['T = 2*π*sqrt(l/g)', 'Chu kì con lắc đơn'], ['T = 2*π*sqrt(m/k)', 'Chu kì con lắc lò xo'], ['v = λ*f', 'Tốc độ truyền sóng'], ['W = 0.5*k*A^2', 'Cơ năng con lắc lò xo']]],
    ['Quang & hạt nhân', [['1/f = 1/d + 1/d1', 'Thấu kính (d1 là d′)'], ['n1*sin(i) = n2*sin(r)', 'Định luật khúc xạ (rad)'], ['m = m0/2^(t/T)', 'Phân rã phóng xạ']]],
    ['Toán & Hóa', [['c^2 = a^2 + b^2', 'Định lý Pythagore'], ['S = π*r^2', 'Diện tích hình tròn'], ['n = m/M', 'Số mol'], ['CM = n/V', 'Nồng độ mol'], ['V = 24.79*n', 'Thể tích khí ở đkc (L)']]]
  ];
  var DESC = { v: 'vận tốc (m/s)', v0: 'vận tốc đầu (m/s)', a: 'gia tốc (m/s²)', t: 'thời gian (s)', s: 'quãng đường (m)', h: 'độ cao (m)', g: 'gia tốc trọng trường (m/s²)', F: 'lực (N)', m: 'khối lượng (kg)', P: 'công suất (W) / trọng lượng (N)', p: 'áp suất (Pa)', S: 'diện tích (m²)', d: 'trọng lượng riêng (N/m³)', Wd: 'động năng (J)', Wt: 'thế năng (J)', A: 'công (J) / biên độ (m)', I: 'cường độ (A)', U: 'hiệu điện thế (V)', R: 'điện trở (Ω)', ρ: 'điện trở suất (Ω·m)', l: 'chiều dài (m)', Q: 'nhiệt lượng (J)', c: 'nhiệt dung riêng (J/kg·K)', Δt: 'độ tăng nhiệt độ (°C)', T: 'chu kì (s) / nhiệt độ (K)', k: 'độ cứng (N/m)', λ: 'bước sóng (m)', f: 'tần số (Hz) / tiêu cự (cm)', E: 'suất điện động (V)', r: 'điện trở trong (Ω)', n: 'số mol', M: 'khối lượng mol (g/mol)', V: 'thể tích', CM: 'nồng độ mol (M)', α: 'góc (rad)', L: 'tầm xa (m)', W: 'cơ năng (J)', FA: 'lực đẩy Archimedes (N)' };
  var FNAMES = ['sin', 'cos', 'tan', 'cot', 'asin', 'acos', 'atan', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh', 'abs', 'sqrt', 'cbrt', 'exp', 'ln', 'log', 'log10', 'log2', 'ceil', 'floor', 'round', 'sign', 'min', 'max', 'pow', 'pi', 'PI', 'π'];
  function vars(src){ var out = []; (src.match(/[A-Za-z_Ͱ-Ͽ][A-Za-z0-9_Ͱ-Ͽ]*/g) || []).forEach(function(v){ if (FNAMES.indexOf(v) < 0 && out.indexOf(v) < 0) out.push(v); }); return out; }
  var curF = null, vals = {};
  function setFormula(src){
    src = src.replace(/×/g, '*').trim();
    var parts = src.split('=');
    var box = $('fs-fields'), out = $('fs-out');
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) { box.innerHTML = ''; out.innerHTML = '<div class="q-explain bad">Công thức cần đúng một dấu “=”, ví dụ: s = v0*t + 0.5*a*t^2</div>'; curF = null; return; }
    var vs = vars(src);
    try { var fl = LV.compile(parts[0], vs), fr = LV.compile(parts[1], vs); } catch (e) { box.innerHTML = ''; out.innerHTML = '<div class="q-explain bad">Lỗi công thức: ' + esc(e.message) + '</div>'; curF = null; return; }
    curF = { src: src, l: fl, r: fr, vs: vs };
    $('fs-input').value = src;
    box.innerHTML = vs.map(function(v){ return '<label class="fs-field"><b>' + esc(v) + '</b><input data-v="' + esc(v) + '" type="text" inputmode="decimal" placeholder="?" value="' + (vals[v] != null ? esc(String(vals[v])) : '') + '"><small>' + esc(DESC[v] || '') + '</small></label>'; }).join('');
    out.innerHTML = '<p class="note">Điền tất cả các đại lượng đã biết, để trống <b>một</b> ô cần tìm rồi bấm “Giải”.</p>';
    box.querySelectorAll('input').forEach(function(inp){ inp.addEventListener('keydown', function(e){ if (e.key === 'Enter') solveF(); }); });
  }
  function solveF(){
    if (!curF) return;
    var env = {}, unknown = [], out = $('fs-out');
    $('fs-fields').querySelectorAll('input').forEach(function(inp){
      var v = inp.getAttribute('data-v'), raw = inp.value.trim().replace(',', '.');
      if (raw === '' || raw === '?') unknown.push(v);
      else { var num; try { num = LV.compile(raw, [])({}); } catch (e) { num = NaN; } env[v] = num; vals[v] = raw; }
    });
    if (unknown.length !== 1) { out.innerHTML = '<div class="q-explain bad">Cần để trống đúng <b>1</b> ô (hiện có ' + unknown.length + ' ô trống).</div>'; return; }
    var u = unknown[0];
    if (Object.keys(env).some(function(k){ return !isFinite(env[k]); })) { out.innerHTML = '<div class="q-explain bad">Có ô chứa giá trị không hợp lệ.</div>'; return; }
    function F(x){ var e = Object.assign({}, env); e[u] = x; return curF.l(e) - curF.r(e); }
    var roots = [], grid = [0];
    for (var p = -9; p <= 9; p += 0.05) { grid.push(Math.pow(10, p)); grid.push(-Math.pow(10, p)); }
    grid.sort(function(a, b){ return a - b; });
    var px = grid[0], py = F(px);
    for (var i = 1; i < grid.length; i++) {
      var x = grid[i], y = F(x);
      if (isFinite(y) && Math.abs(y) < 1e-12) roots.push(x);
      else if (isFinite(y) && isFinite(py) && py * y < 0) {
        var a = px, b = x, fa = py;
        for (var k = 0; k < 100; k++) { var m = (a + b) / 2, fm = F(m); if (!isFinite(fm)) break; if (fa * fm <= 0) b = m; else { a = m; fa = fm; } }
        var r = (a + b) / 2, chk = F(r);
        if (isFinite(chk) && Math.abs(chk) < 1e-6 * (1 + Math.abs(curF.l(Object.assign({}, env, (function(){ var o = {}; o[u] = r; return o; })())))) ) roots.push(r);
      }
      px = x; py = y;
    }
    var uniq = []; roots.forEach(function(r){ if (!uniq.some(function(q){ return Math.abs(q - r) < 1e-7 * (1 + Math.abs(r)); })) uniq.push(r); });
    if (!uniq.length) { out.innerHTML = '<div class="q-explain bad">Không tìm được nghiệm với các số đã cho. Kiểm tra lại số liệu/đơn vị.</div>'; return; }
    var pos = uniq.filter(function(r){ return r > 0; }), best = pos.length ? pos[0] : uniq[0];
    var subst = curF.src.replace(/[A-Za-z_Ͱ-Ͽ][A-Za-z0-9_Ͱ-Ͽ]*/g, function(v){ return env[v] != null && FNAMES.indexOf(v) < 0 ? '(' + LV.fmt(env[v], 4) + ')' : v; });
    out.innerHTML = '<div class="kv" style="grid-template-columns:1fr"><div>Kết quả<b>' + esc(u) + ' = ' + LV.fmt(best, 5) + (DESC[u] ? ' <small class="muted" style="font-size:13px;font-weight:500">' + esc(DESC[u]) + '</small>' : '') + '</b></div></div>' +
      '<ol class="steps-list" style="--c-circ:var(--c-phys)"><li>Công thức: <b>' + esc(curF.src.replace(/\*/g, '·')) + '</b></li><li>Thay số: ' + esc(subst.replace(/\*/g, '·')) + '</li><li>Giải ra: <b>' + esc(u) + ' ≈ ' + LV.fmt(best, 5) + '</b>' + (uniq.length > 1 ? ' <span class="muted">(các nghiệm khác: ' + uniq.filter(function(r){ return r !== best; }).map(function(r){ return LV.fmt(r, 4); }).join('; ') + ')</span>' : '') + '</li></ol>';
    LV.track('formula', { f: curF.src }); LV.addXP(2);
  }
  var libBox = $('fs-lib');
  libBox.innerHTML = LIB.map(function(gr, gi){ return '<div class="fs-group"><b>' + esc(gr[0]) + '</b><div class="preset-row" style="margin:6px 0 0">' + gr[1].map(function(f, fi){ return '<button data-g="' + gi + '" data-f="' + fi + '" title="' + esc(f[1]) + '">' + esc(f[0].replace(/\*/g, '·')) + '</button>'; }).join('') + '</div></div>'; }).join('');
  libBox.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ var f = LIB[+b.getAttribute('data-g')][1][+b.getAttribute('data-f')]; vals = {}; setFormula(f[0]); $('fs-name').textContent = f[1]; }); });
  $('fs-set').addEventListener('click', function(){ vals = {}; $('fs-name').textContent = 'Công thức của bạn'; setFormula($('fs-input').value); });
  $('fs-input').addEventListener('keydown', function(e){ if (e.key === 'Enter') { vals = {}; $('fs-name').textContent = 'Công thức của bạn'; setFormula(this.value); } });
  $('fs-solve').addEventListener('click', solveF);

  var inited = false;
  document.addEventListener('physplot-show', function(){});
  document.addEventListener('modshow', function(e){
    if (e.detail !== 'physics' || inited) return;
    inited = true; themedExample();
    $('ps-input').value = EX[0][1]; runSolve(false);
    setFormula('s = v0*t + 0.5*a*t^2'); $('fs-name').textContent = 'Quãng đường biến đổi đều';
    requestAnimationFrame(loop);
  });
  document.addEventListener('lvresize', function(){ if (lastFig) drawFig(lastFig); });
  window.LVPhysSolve = { solve: solve };
})();
