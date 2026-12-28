/* =========================================================
   Đọc đề bài hàm số → vẽ đồ thị, tìm đỉnh, nghiệm, giao điểm
   và trình bày lời giải từng bước.
   ========================================================= */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc, fmt = function(n){ return LV.fmt(n, 3); };
  var EX = [
    ['Parabol cắt đường thẳng', 'Cho parabol (P): y = x² và đường thẳng (d): y = 2x + 3. Tìm tọa độ giao điểm của (P) và (d).'],
    ['Đỉnh & nghiệm', 'Cho hàm số y = -x² + 4x - 3. Tìm tọa độ đỉnh và giao điểm của đồ thị với trục hoành.'],
    ['Có tham số m', 'Cho (P): y = 1/2x² và (d): y = x + m. Với m = 4, tìm giao điểm của (P) và (d).'],
    ['Hai đường thẳng', 'Cho hai đường thẳng (d1): y = 2x - 1 và (d2): y = -x + 5. Tìm giao điểm.'],
    ['Bậc ba', 'Vẽ đồ thị hàm số y = x³ - 3x và đường thẳng y = x. Tìm giao điểm.'],
    ['Điểm thuộc đồ thị', 'Cho (P): y = 2x². Điểm A(1; 2) và B(-2; 6) có thuộc (P) không?']
  ];
  function strip(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }
  function sup(s){ return s.replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '·'); }
  function poly(a, b, c){ // "ax² + bx + c"
    var t = [];
    function term(k, v){ if (Math.abs(k) < 1e-12) return; var s = k < 0 ? '−' : '+', ak = Math.abs(k), coef = (ak === 1 && v) ? '' : fmt(ak); t.push({ s: s, txt: coef + v }); }
    term(a, 'x²'); term(b, 'x'); term(c, '');
    if (!t.length) return '0';
    return t.map(function(x, i){ return i === 0 ? (x.s === '−' ? '−' : '') + x.txt : ' ' + x.s + ' ' + x.txt; }).join('');
  }

  function extract(text){
    var T = strip(text).replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[−–]/g, '-').replace(/(\d),(\d)/g, '$1.$2').replace(/×/g, '*')
      .replace(/\s(?:va|cat|tai|voi|co|biet|tim|hay|tren|la|thi|khi|nhu|sao|cua|and)\b/gi, ' ; ');
    var params = {}, m, reP = /\b([a-wz])\s*=\s*(-?\d+(?:\.\d+)?)(?!\s*x)/g;
    while ((m = reP.exec(T))) params[m[1]] = parseFloat(m[2]);
    var fns = [], re = /(?:\(\s*([A-Za-z]\w*)\s*\)\s*:?\s*)?(?:y|f\s*\(\s*x\s*\)|g\s*\(\s*x\s*\))\s*=\s*([-+*/^().\dx a-z]+)/g;
    while ((m = re.exec(T))) {
      var expr = m[2].replace(/\s+(va|cat|tai|voi|co|biet|tim|hay|tren|la|thi|khi|nhu|sao|cua)\b[\s\S]*$/i, '').replace(/[\s.]+$/, '').trim();
      if (!/x/.test(expr) && !/\d/.test(expr)) continue;
      var name = m[1] ? '(' + m[1] + ')' : null;
      fns.push({ name: name, raw: expr });
    }
    var pts = [], reA = /\b([A-Z])\s*\(\s*(-?\d+(?:\.\d+)?)\s*[;,]\s*(-?\d+(?:\.\d+)?)\s*\)/g;
    while ((m = reA.exec(T))) pts.push({ n: m[1], x: parseFloat(m[2]), y: parseFloat(m[3]) });
    return { fns: fns, params: params, pts: pts };
  }

  function analyze(text){
    var E = extract(text), notes = [], steps = [], marks = [];
    if (!E.fns.length) return { error: 'Không tìm thấy hàm số dạng “y = …” trong đề.' };
    var compiled = [];
    E.fns.forEach(function(f, i){
      var expr = f.raw, ids = (expr.match(/[a-wz]\w*/gi) || []).filter(function(id){ return !/^(x|sin|cos|tan|sqrt|abs|ln|log|exp|pi|e)$/i.test(id); });
      ids.forEach(function(id){
        var v = E.params[id];
        if (v == null) { v = 1; notes.push('Tham số ' + id + ' chưa cho giá trị — tạm lấy ' + id + ' = 1 để vẽ.'); E.params[id] = 1; }
        expr = expr.replace(new RegExp('\\b' + id + '\\b', 'g'), '(' + v + ')');
      });
      try { var fn = LV.compile(expr, ['x']); fn({ x: 0.3 }); compiled.push({ name: f.name || (E.fns.length > 1 ? 'y' + (i + 1) : 'y'), src: expr, raw: f.raw, f: function(x){ return fn({ x: x }); } }); }
      catch (e) { notes.push('Không đọc được “' + f.raw + '”: ' + e.message); }
    });
    if (!compiled.length) return { error: notes.join(' ') };
    Object.keys(E.params).forEach(function(k){ if (E.params[k] !== 1 || !notes.some(function(n){ return n.indexOf('Tham số ' + k) === 0; })) steps.push('Thay ' + k + ' = ' + fmt(E.params[k]) + '.'); });

    function kind(f){
      var v = [-2, -1, 0, 1, 2, 3].map(f);
      if (v.some(function(y){ return !isFinite(y); })) return { t: 'gen' };
      var d1 = [], d2 = [], d3 = [];
      for (var i = 0; i < 5; i++) d1.push(v[i + 1] - v[i]);
      for (i = 0; i < 4; i++) d2.push(d1[i + 1] - d1[i]);
      for (i = 0; i < 3; i++) d3.push(d2[i + 1] - d2[i]);
      var c = f(0), a = (f(1) + f(-1) - 2 * c) / 2, b = (f(1) - f(-1)) / 2;
      var tol = 1e-7 * (1 + Math.abs(a) + Math.abs(b) + Math.abs(c));
      if (d3.every(function(x){ return Math.abs(x) < tol; }) && [-7.3, 5.9, 12.1].every(function(x){ return Math.abs(f(x) - (a * x * x + b * x + c)) < 1e-6 * (1 + Math.abs(f(x))); })) return Math.abs(a) < tol ? { t: 'lin', a: b, b: c } : { t: 'quad', a: a, b: b, c: c };
      return { t: 'gen' };
    }
    function roots(g, lo, hi){
      var out = [], N = 4000, px = lo, py = g(lo);
      for (var i = 1; i <= N; i++) {
        var x = lo + (hi - lo) * i / N, y = g(x);
        if (isFinite(y) && isFinite(py)) {
          if (Math.abs(y) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); }
          else if (py * y < 0 && Math.abs(y - py) < 50) {
            var a = px, b = x, fa = py;
            for (var k = 0; k < 60; k++) { var mm = (a + b) / 2, fm = g(mm); if (fa * fm <= 0) b = mm; else { a = mm; fa = fm; } }
            out.push((a + b) / 2);
          }
        }
        px = x; py = y;
      }
      return out.map(function(r){ return Math.abs(r - Math.round(r)) < 1e-6 ? Math.round(r) : r; });
    }
    var letters = 'ABCDEFGHKMNPQ'.split(''), li = 0;
    function addMark(x, y, color, prefix){ var lab = prefix || letters[li++ % letters.length]; marks.push({ x: x, y: y, label: lab, color: color }); return lab; }

    compiled.forEach(function(F, i){
      var K = kind(F.f); F.k = K;
      var head = '<b>' + esc(F.name) + ': y = ' + esc(sup(F.raw)) + '</b>';
      if (K.t === 'lin') {
        var txt = head + ' là <b>đường thẳng</b> có hệ số góc a = ' + fmt(K.a) + (K.a > 0 ? ' > 0 (đồng biến)' : K.a < 0 ? ' < 0 (nghịch biến)' : ' (song song Ox)') + '; cắt Oy tại (0; ' + fmt(K.b) + ')';
        if (Math.abs(K.a) > 1e-12) txt += ', cắt Ox tại (' + fmt(-K.b / K.a) + '; 0)';
        steps.push(txt + '.');
        if (compiled.length === 1) { addMark(0, K.b, '--accent', 'Oy'); if (Math.abs(K.a) > 1e-12) addMark(-K.b / K.a, 0, '--accent', 'Ox'); }
      } else if (K.t === 'quad') {
        var xv = -K.b / (2 * K.a), yv = F.f(xv), D = K.b * K.b - 4 * K.a * K.c;
        var pl = poly(K.a, K.b, K.c), t2 = head + (pl.replace(/\s/g, '') === sup(F.raw).replace(/\s|·/g, '').replace(/-/g, '−') ? '' : ' = ' + pl) + ' là <b>parabol</b> ' + (K.a > 0 ? 'bề lõm hướng lên (a > 0)' : 'bề lõm hướng xuống (a < 0)') + '. Trục đối xứng x = −b/2a = ' + fmt(xv) + '; đỉnh I(' + fmt(xv) + '; ' + fmt(yv) + ').';
        if (Math.abs(K.b) < 1e-12 && Math.abs(K.c) < 1e-12) t2 += ' Đồ thị đi qua gốc O và nhận Oy làm trục đối xứng.';
        steps.push(t2);
        addMark(xv, yv, '--c-math', 'Đỉnh');
        if (compiled.length === 1) {
          if (D > 1e-12) { var r1 = (-K.b - Math.sqrt(D)) / (2 * K.a), r2 = (-K.b + Math.sqrt(D)) / (2 * K.a); steps.push('Giao với trục hoành: ' + poly(K.a, K.b, K.c) + ' = 0; Δ = b² − 4ac = ' + fmt(D) + ' > 0 ⇒ x₁ = ' + fmt(Math.min(r1, r2)) + ', x₂ = ' + fmt(Math.max(r1, r2)) + '.'); addMark(Math.min(r1, r2), 0, '--c-chem'); addMark(Math.max(r1, r2), 0, '--c-chem'); }
          else if (Math.abs(D) <= 1e-12) steps.push('Δ = 0 ⇒ đồ thị tiếp xúc trục hoành tại x = ' + fmt(xv) + '.');
          else steps.push('Δ = ' + fmt(D) + ' < 0 ⇒ đồ thị không cắt trục hoành.');
          addMark(0, K.c, '--accent', 'Oy');
        }
      } else {
        var rs = roots(F.f, -20, 20), ds = roots(function(x){ return (F.f(x + 1e-4) - F.f(x - 1e-4)) / 2e-4; }, -20, 20);
        steps.push(head + ': hàm số tổng quát. ' + (rs.length ? 'Nghiệm (giao với Ox): x ≈ ' + rs.slice(0, 6).map(fmt).join('; ') + '. ' : 'Không cắt Ox trong [−20; 20]. ') + (ds.length ? 'Điểm cực trị tại x ≈ ' + ds.slice(0, 4).map(fmt).join('; ') + '.' : ''));
        ds.slice(0, 4).forEach(function(x){ var y = F.f(x); if (isFinite(y)) addMark(x, y, '--c-math', 'CT'); });
        if (compiled.length === 1) rs.slice(0, 5).forEach(function(x){ addMark(x, 0, '--c-chem'); });
      }
    });

    for (var i = 0; i < compiled.length; i++) for (var j = i + 1; j < compiled.length; j++) {
      var F1 = compiled[i], F2 = compiled[j], diff = function(x){ return F1.f(x) - F2.f(x); };
      var head = 'Giao điểm của ' + esc(F1.name) + ' và ' + esc(F2.name) + ': phương trình hoành độ giao điểm ' + esc(sup(F1.raw)) + ' = ' + esc(sup(F2.raw));
      var xs;
      if (F1.k.t !== 'gen' && F2.k.t !== 'gen') {
        var a1 = (F1.k.t === 'quad' ? F1.k.a : 0) - (F2.k.t === 'quad' ? F2.k.a : 0);
        var b1 = (F1.k.t === 'quad' ? F1.k.b : F1.k.a) - (F2.k.t === 'quad' ? F2.k.b : F2.k.a);
        var c1 = (F1.k.t === 'quad' ? F1.k.c : F1.k.b) - (F2.k.t === 'quad' ? F2.k.c : F2.k.b);
        if (Math.abs(a1) < 1e-12) {
          if (Math.abs(b1) < 1e-12) { steps.push(head + ' ⇔ ' + fmt(c1) + ' = 0 ⇒ ' + (Math.abs(c1) < 1e-12 ? 'hai đường trùng nhau.' : 'vô nghiệm: hai đường thẳng <b>song song</b>.')); xs = []; }
          else { xs = [-c1 / b1]; steps.push(head + ' ⇔ ' + poly(0, b1, c1) + ' = 0 ⇔ x = ' + fmt(xs[0]) + '.'); }
        } else {
          var D2 = b1 * b1 - 4 * a1 * c1;
          var s = head + ' ⇔ ' + poly(a1, b1, c1) + ' = 0; Δ = ' + fmt(D2);
          if (D2 > 1e-12) { var q1 = (-b1 - Math.sqrt(D2)) / (2 * a1), q2 = (-b1 + Math.sqrt(D2)) / (2 * a1); xs = [Math.min(q1, q2), Math.max(q1, q2)]; s += ' > 0 ⇒ x₁ = ' + fmt(xs[0]) + ', x₂ = ' + fmt(xs[1]) + ' ⇒ <b>cắt nhau tại 2 điểm</b>.'; }
          else if (Math.abs(D2) <= 1e-12) { xs = [-b1 / (2 * a1)]; s += ' = 0 ⇒ nghiệm kép x = ' + fmt(xs[0]) + ' ⇒ <b>tiếp xúc nhau</b>.'; }
          else { xs = []; s += ' < 0 ⇒ vô nghiệm ⇒ <b>không có giao điểm</b>.'; }
          steps.push(s);
        }
      } else {
        xs = roots(diff, -20, 20);
        steps.push(head + ' ⇒ giải số được ' + xs.length + ' nghiệm' + (xs.length ? ': x ≈ ' + xs.map(fmt).join('; ') : '') + '.');
      }
      if (xs.length) {
        var labs = xs.map(function(x){ var y = F1.f(x); return addMark(x, y, '--c-circ') + '(' + fmt(x) + '; ' + fmt(y) + ')'; });
        steps.push('⇒ Tọa độ giao điểm: <b>' + labs.join(', ') + '</b>.');
      }
    }
    E.pts.forEach(function(p){
      compiled.forEach(function(F){
        var v = F.f(p.x), ok = Math.abs(v - p.y) < 1e-9 * (1 + Math.abs(v));
        steps.push('Điểm ' + p.n + '(' + fmt(p.x) + '; ' + fmt(p.y) + '): thay x = ' + fmt(p.x) + ' vào ' + esc(F.name) + ' được y = ' + fmt(v) + (ok ? ' = ' + fmt(p.y) + ' ⇒ <b>' + p.n + ' thuộc ' + esc(F.name) + '</b>.' : ' ≠ ' + fmt(p.y) + ' ⇒ <b>' + p.n + ' không thuộc ' + esc(F.name) + '</b>.'));
      });
      marks.push({ x: p.x, y: p.y, label: p.n, color: '--c-phys' });
    });
    return { fns: compiled, steps: steps, notes: notes, marks: marks };
  }

  function fitView(marks){
    if (!marks.length) return { cx: 0, cy: 0, scale: 10 };
    var xs = marks.map(function(m){ return m.x; }).concat([0]), ys = marks.map(function(m){ return m.y; }).concat([0]);
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var W = Math.max(200, $('fn-canvas').getBoundingClientRect().width), H = 420;
    var sx = Math.max(3, (x1 - x0) / 2 * 1.5), sy = Math.max(3, (y1 - y0) / 2 * 1.5) * W / H;
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, scale: Math.min(200, Math.max(sx, sy)) };
  }

  function run(award){
    var res = analyze($('mp-input').value), out = $('mp-out');
    if (res.error) { out.innerHTML = '<div class="q-explain bad">' + esc(res.error) + '</div>'; return; }
    window.LVMath.set(res.fns.map(function(f){ return f.src; }), res.marks, fitView(res.marks));
    out.innerHTML = (res.notes.length ? '<p class="note" style="margin-bottom:8px">ℹ️ ' + res.notes.map(esc).join(' ') + '</p>' : '') +
      '<ol class="steps-list" style="--c-circ:var(--c-math)">' + res.steps.map(function(s){ return '<li>' + s + '</li>'; }).join('') + '</ol>';
    if (award) { LV.addXP(5, 'phân tích đề'); LV.track('math_problem', { n: res.fns.length }); }
  }
  $('mp-go').addEventListener('click', function(){ run(true); });
  $('mp-input').addEventListener('keydown', function(e){ if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(true); });
  EX.forEach(function(ex){
    var b = document.createElement('button'); b.textContent = ex[0];
    b.onclick = function(){ $('mp-input').value = ex[1]; run(true); };
    $('mp-examples').appendChild(b);
  });
  window.LVMathProblem = { analyze: analyze };
})();
