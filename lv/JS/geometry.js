/* Vẽ hình học phẳng từ đề bài tiếng Việt */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); };
  var input = $('geo-input'), canvas = $('geo-canvas'), info = $('geo-info');
  var drawnSet = {};

  /* ---------- Hình học cơ bản ---------- */
  function P(x, y){ return { x: x, y: y }; }
  function add(a, b){ return P(a.x + b.x, a.y + b.y); }
  function sub(a, b){ return P(a.x - b.x, a.y - b.y); }
  function mul(a, k){ return P(a.x * k, a.y * k); }
  function len(a){ return Math.hypot(a.x, a.y); }
  function dist(a, b){ return len(sub(a, b)); }
  function mid(a, b){ return P((a.x + b.x) / 2, (a.y + b.y) / 2); }
  function foot(p, a, b){ var d = sub(b, a), t = ((p.x - a.x) * d.x + (p.y - a.y) * d.y) / (d.x * d.x + d.y * d.y); return add(a, mul(d, t)); }
  function lineInter(p1, p2, p3, p4){
    var d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
    if (Math.abs(d) < 1e-9) return null;
    var t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / d;
    return add(p1, mul(sub(p2, p1), t));
  }
  function circum(a, b, c){
    var d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
    var ux = ((a.x * a.x + a.y * a.y) * (b.y - c.y) + (b.x * b.x + b.y * b.y) * (c.y - a.y) + (c.x * c.x + c.y * c.y) * (a.y - b.y)) / d;
    var uy = ((a.x * a.x + a.y * a.y) * (c.x - b.x) + (b.x * b.x + b.y * b.y) * (a.x - c.x) + (c.x * c.x + c.y * c.y) * (b.x - a.x)) / d;
    var o = P(ux, uy); return { o: o, r: dist(o, a) };
  }
  function incircle(a, b, c){
    var la = dist(b, c), lb = dist(a, c), lc = dist(a, b), s = la + lb + lc;
    var i = P((la * a.x + lb * b.x + lc * c.x) / s, (la * a.y + lb * b.y + lc * c.y) / s);
    return { o: i, r: dist(i, foot(i, b, c)) };
  }
  function bisectorFoot(a, b, c){ var ab = dist(a, b), ac = dist(a, c); return add(b, mul(sub(c, b), ab / (ab + ac))); }

  function strip(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }

  /* ---------- AI giải tam giác từ số đo trong đề ---------- */
  var D2R = Math.PI / 180;
  function numv(x){ if (x == null) return null; x = String(x).replace(',', '.'); if (x.indexOf('/') > 0) { var a = x.split('/'); return parseFloat(a[0]) / parseFloat(a[1]); } return parseFloat(x); }
  function solveTri(tn, apex, others, U, tl){
    var side = {}, ang = {}, given = { sides: {}, angs: {} }, unit = '';
    function opp(v){ return tn.filter(function(x){ return x !== v; }).sort().join(''); }
    var re = /\b([A-Z])([A-Z])\s*=\s*(\d+(?:[.,]\d+)?(?:\/\d+)?)\s*(cm|dm|mm|m)?\b/g, m;
    while ((m = re.exec(U))) {
      if (tn.indexOf(m[1]) < 0 || tn.indexOf(m[2]) < 0 || m[1] === m[2]) continue;
      var after = U.slice(m.index + m[0].length, m.index + m[0].length + 3);
      if (/^\s*[A-Z]{2}/.test(after)) continue; // dạng BD = 2DC (tỉ lệ), không phải độ dài
      var k = [m[1], m[2]].sort().join('');
      side[k] = numv(m[3]); given.sides[k] = true; if (m[4]) unit = m[4];
    }
    var reA = /goc\s*(?:([A-Z])([A-Z])([A-Z])|([A-Z]))\s*(?:=|bang)\s*(\d+(?:[.,]\d+)?)\s*(?:°|do|º)?/gi;
    while ((m = reA.exec(U))) { var v = m[4] || m[2]; if (v && tn.indexOf(v.toUpperCase()) >= 0) { v = v.toUpperCase(); ang[v] = numv(m[5]); given.angs[v] = true; } }
    if (/vuong/.test(tl)) ang[apex] = 90;
    if (/deu/.test(tl)) { tn.forEach(function(v){ ang[v] = 60; }); }
    var isos = /can/.test(tl) || /deu/.test(tl);
    function S_(v){ return side[opp(v)]; }
    function setS(v, val){ if (side[opp(v)] == null && isFinite(val) && val > 0) { side[opp(v)] = val; return true; } return false; }
    function setA(v, val){ if (ang[v] == null && isFinite(val) && val > 0 && val < 180) { ang[v] = val; return true; } return false; }
    if (!Object.keys(given.sides).length && !Object.keys(given.angs).length) return null;
    for (var it = 0; it < 8; it++) {
      var ch = false;
      if (isos) {
        var a1 = [apex, others[0]].sort().join(''), a2 = [apex, others[1]].sort().join('');
        if (side[a1] != null && side[a2] == null) { side[a2] = side[a1]; ch = true; }
        if (side[a2] != null && side[a1] == null) { side[a1] = side[a2]; ch = true; }
        if (ang[others[0]] != null) ch = setA(others[1], ang[others[0]]) || ch;
        if (ang[others[1]] != null) ch = setA(others[0], ang[others[1]]) || ch;
        if (/deu/.test(tl)) { var any = tn.map(S_).filter(function(x){ return x != null; })[0]; if (any != null) tn.forEach(function(v){ ch = setS(v, any) || ch; }); }
      }
      var ka = tn.filter(function(v){ return ang[v] != null; });
      if (ka.length === 2) { var rest = tn.filter(function(v){ return ang[v] == null; })[0]; ch = setA(rest, 180 - ang[ka[0]] - ang[ka[1]]) || ch; }
      var ks = tn.filter(function(v){ return S_(v) != null; });
      if (ks.length === 3) tn.forEach(function(v){ var o = tn.filter(function(x){ return x !== v; }), b = S_(o[0]), c = S_(o[1]), a = S_(v); ch = setA(v, Math.acos(Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)))) / D2R) || ch; });
      tn.forEach(function(v){
        var o = tn.filter(function(x){ return x !== v; });
        if (ang[v] != null && S_(o[0]) != null && S_(o[1]) != null && S_(v) == null) { var b = S_(o[0]), c = S_(o[1]); ch = setS(v, Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(ang[v] * D2R))) || ch; }
      });
      var pair = tn.filter(function(v){ return ang[v] != null && S_(v) != null; })[0];
      if (pair) {
        var k2 = S_(pair) / Math.sin(ang[pair] * D2R);
        tn.forEach(function(v){
          if (ang[v] != null) ch = setS(v, k2 * Math.sin(ang[v] * D2R)) || ch;
          else if (S_(v) != null) { var sv = Math.min(1, S_(v) / k2); var A1 = Math.asin(sv) / D2R; if (A1 + ang[pair] >= 180) A1 = 180 - A1; ch = setA(v, A1) || ch; }
        });
      }
      if (!ch) break;
    }
    var res = { side: side, ang: ang, given: given, unit: unit };
    var base = side[opp(apex)], cB = side[[apex, others[0]].sort().join('')];
    if (base != null && cB != null && ang[others[0]] != null) {
      res.pos = {}; res.pos[others[0]] = P(0, 0); res.pos[others[1]] = P(base, 0);
      res.pos[apex] = P(cB * Math.cos(ang[others[0]] * D2R), cB * Math.sin(ang[others[0]] * D2R));
    }
    return res;
  }

  // Dựng thêm điểm theo câu chữ trong đề (dùng cho mọi loại hình)
  function constructions(S, U, setPt, seg, freeName){
    function has(n){ return !!S.pts[n]; }
    U = U.replace(/[Tt]ren (?:canh |doan |tia )?([A-Z])([A-Z]),? lay (?:mot )?(?:diem )?([A-Z])\b/g, '$3 thuoc $1$2');
    function lineReflect(p, a, b){ var f = foot(p, a, b); return P(2 * f.x - p.x, 2 * f.y - p.y); }
    for (var pass = 0; pass < 2; pass++) {
      var m, re;
      re = /\b([A-Z]) (?:la (?:mot )?diem )?(?:thuoc|nam tren|tren|chay tren) (?:canh |doan thang |doan |tia )?([A-Z])([A-Z])\b(?:[^.;]*?sao cho\s*([A-Z])([A-Z])\s*=\s*(\d+(?:[.,]\d+)?(?:\/\d+)?)?\s*([A-Z])?([A-Z])?\s*(cm|m)?)?/g;
      while ((m = re.exec(U))) {
        var X = m[1], a = m[2], b = m[3]; if (has(X) || !has(a) || !has(b)) continue;
        var t = 0.4, A = S.pts[a], B = S.pts[b], L = dist(A, B);
        if (m[4]) {
          var k = m[6] != null ? numv(m[6]) : 1, from = m[4] === X ? m[5] : m[4];
          var second = m[7] && m[8] ? [m[7], m[8]].sort().join('') : null;
          if (second && second === [a, b].sort().join('')) t = k;                 // BD = 1/3 BC
          else if (second && second.indexOf(X) >= 0) t = k / (1 + k);              // BD = 2DC
          else if (!second && m[6] != null) t = Math.min(0.95, k / L);             // BD = 2 cm
          if (from !== a) t = 1 - t;
        }
        setPt(X, add(A, mul(sub(B, A), t)));
        S.elems.push(X + ' thuộc ' + a + b + (m[4] ? ' (' + m[4] + m[5] + ' = ' + (m[6] || '') + (m[7] || '') + (m[8] || '') + (m[9] ? ' ' + m[9] : '') + ')' : ''));
      }
      re = /\b([A-Z]) (?:la diem )?doi xung (?:voi |cua )?([A-Z]) qua (?:duong thang )?([A-Z])([A-Z])?/g;
      while ((m = re.exec(U))) {
        if (has(m[1]) || !has(m[2]) || !has(m[3])) continue;
        if (m[4] && has(m[4])) { setPt(m[1], lineReflect(S.pts[m[2]], S.pts[m[3]], S.pts[m[4]])); seg(m[2], m[1], 'faint'); S.elems.push(m[1] + ' đối xứng với ' + m[2] + ' qua ' + m[3] + m[4]); }
        else { var C0 = S.pts[m[3]], Y0 = S.pts[m[2]]; setPt(m[1], P(2 * C0.x - Y0.x, 2 * C0.y - Y0.y)); seg(m[2], m[1], 'extra'); S.ticks.push([m[2], m[3], 3]); S.ticks.push([m[3], m[1], 3]); S.elems.push(m[1] + ' đối xứng với ' + m[2] + ' qua ' + m[3] + ' (' + m[3] + ' là trung điểm ' + m[2] + m[1] + ')'); }
      }
      re = /(?:[Kk]e|[Vv]e|[Hh]a)\s+([A-Z])([A-Z])\s*(?:vuong goc|⊥)\s*(?:voi\s+)?([A-Z])([A-Z])/g;
      while ((m = re.exec(U))) {
        if (!has(m[1]) || has(m[2]) || !has(m[3]) || !has(m[4])) continue;
        setPt(m[2], foot(S.pts[m[1]], S.pts[m[3]], S.pts[m[4]])); seg(m[1], m[2], 'alt');
        S.rightMarks.push([m[2], m[1], dist(S.pts[m[2]], S.pts[m[3]]) > dist(S.pts[m[2]], S.pts[m[4]]) ? m[3] : m[4]]);
        S.elems.push(m[1] + m[2] + ' ⊥ ' + m[3] + m[4]);
      }
      re = /[Qq]ua ([A-Z]),? (?:ke|ve) (?:duong thang |tia )?song song (?:voi )?([A-Z])([A-Z]),? cat (?:canh |duong thang )?([A-Z])([A-Z]) (?:o|tai) ([A-Z])/g;
      while ((m = re.exec(U))) {
        if (!has(m[1]) || !has(m[2]) || !has(m[3]) || !has(m[4]) || !has(m[5]) || has(m[6])) continue;
        var Pp = S.pts[m[1]], dir = sub(S.pts[m[3]], S.pts[m[2]]);
        var I = lineInter(Pp, add(Pp, dir), S.pts[m[4]], S.pts[m[5]]);
        if (I) { setPt(m[6], I); seg(m[1], m[6], 'bis'); S.elems.push(m[1] + m[6] + ' // ' + m[2] + m[3]); }
      }
      re = /\b([A-Z])([A-Z]) cat ([A-Z])([A-Z]) (?:o|tai) ([A-Z])\b/g;
      while ((m = re.exec(U))) {
        if (has(m[5]) || ![1, 2, 3, 4].every(function(i){ return has(m[i]); })) continue;
        var I2 = lineInter(S.pts[m[1]], S.pts[m[2]], S.pts[m[3]], S.pts[m[4]]);
        if (I2) { setPt(m[5], I2); seg(m[1], m[5], 'extra'); seg(m[3], m[5], 'extra'); S.elems.push(m[5] + ' là giao điểm của ' + m[1] + m[2] + ' và ' + m[3] + m[4]); }
      }
      re = /[Dd]uong tron (?:\(([A-Z])\) )?duong kinh ([A-Z])([A-Z])/g;
      while ((m = re.exec(U))) {
        if (!has(m[2]) || !has(m[3])) continue;
        var cen = mid(S.pts[m[2]], S.pts[m[3]]);
        var on = m[1] || (Object.keys(S.pts).filter(function(k){ return k[0] !== '_' && dist(S.pts[k], cen) < 1e-6; })[0]) || freeName(['O', 'I', 'K']);
        if (!S.circles.some(function(c){ return c.o === on; })) { setPt(on, cen); S.circles.push({ o: on, r: dist(cen, S.pts[m[2]]), style: 'circ' }); S.elems.push('Đường tròn (' + on + ') đường kính ' + m[2] + m[3]); }
      }
      re = /[Dd]uong tron tam ([A-Z]),? (?:ban kinh ([A-Z])([A-Z])|di qua ([A-Z]))/g;
      while ((m = re.exec(U))) {
        var through = m[4] || m[3];
        if (!has(m[1]) || !has(through) || S.circles.some(function(c){ return c.o === m[1]; })) continue;
        S.circles.push({ o: m[1], r: dist(S.pts[m[1]], S.pts[through]), style: 'circ' }); S.elems.push('Đường tròn tâm ' + m[1] + ' đi qua ' + through);
      }
      re = /\b([A-Z]) la trung diem (?:cua (?:canh |doan )?)?([A-Z])([A-Z])/g;
      while ((m = re.exec(U))) if (!has(m[1]) && has(m[2]) && has(m[3])) { setPt(m[1], mid(S.pts[m[2]], S.pts[m[3]])); S.ticks.push([m[2], m[1], 2]); S.ticks.push([m[1], m[3], 2]); S.elems.push(m[1] + ' là trung điểm ' + m[2] + m[3]); }
    }
  }

  /* ---------- Phân tích đề ---------- */
  function parse(text){
    var raw = text.replace(/\s+/g, ' ').trim();
    var t = strip(raw).toLowerCase();       // để dò từ khóa
    var U = strip(raw);                     // giữ chữ hoa cho tên điểm
    var S = { pts: {}, order: [], segs: [], circles: [], rightMarks: [], ticks: [], angles: [], facts: [], elems: [], kind: '', mainPoly: [], lens: [], angLabels: [], measure: [] };
    function setPt(name, p, main){ if (!S.pts[name]) S.order.push(name); S.pts[name] = p; if (main) S.mainPoly.push(name); }
    function seg(a, b, style, label){
      var k = [a, b].sort().join('');
      for (var i = 0; i < S.segs.length; i++) if (S.segs[i].k === k) { if (style && S.segs[i].style === 'side') {} return; }
      S.segs.push({ a: a, b: b, k: k, style: style || 'side', label: label });
    }
    function freeName(pref){
      var cands = pref.concat('HKMNPQIJEFDGLSTUVXYZ'.split(''));
      for (var i = 0; i < cands.length; i++) if (!S.pts[cands[i]]) return cands[i];
      return '?';
    }
    function sentenceAfter(re){ var m = re.exec(U); return m ? U.slice(m.index + m[0].length).split(/[.;]/)[0] : ''; }

    var m;
    /* ---- Tứ giác ---- */
    var quad = /hinh (vuong|chu nhat|binh hanh|thoi|thang(?: can| vuong)?) ?([A-Z]{4})?/i.exec(t.replace(/\s+/g, ' '));
    var tri = /[Tt]am giac (?:(deu|vuong can|vuong|can|nhon|tu) )?([A-Z]{3})/.exec(U);
    var circ = /[Dd]uong tron \(?([A-Z])\b\)?/.exec(U);

    if (quad && !tri) {
      var qn = (/([A-Z]{4})/.exec(U.slice(t.indexOf(quad[0]))) || [null, 'ABCD'])[1].split('');
      var kind = quad[1], pts;
      if (kind === 'vuong') pts = [P(0, 4), P(4, 4), P(4, 0), P(0, 0)];
      else if (kind === 'chu nhat') pts = [P(0, 3.4), P(6, 3.4), P(6, 0), P(0, 0)];
      else if (kind === 'binh hanh') pts = [P(1.6, 3.2), P(6.6, 3.2), P(5, 0), P(0, 0)];
      else if (kind === 'thoi') pts = [P(3, 4), P(6, 2), P(3, 0), P(0, 2)];
      else if (kind === 'thang vuong') pts = [P(0, 3.2), P(3.6, 3.2), P(6, 0), P(0, 0)];
      else if (kind === 'thang can') pts = [P(1.5, 3.2), P(4.5, 3.2), P(6, 0), P(0, 0)];
      else pts = [P(1.2, 3.2), P(4.4, 3.2), P(6.4, 0), P(0, 0)];
      qn.forEach(function(n, i){ setPt(n, pts[i], true); });
      for (var i = 0; i < 4; i++) seg(qn[i], qn[(i + 1) % 4]);
      var names = { 'vuong': 'Hình vuông', 'chu nhat': 'Hình chữ nhật', 'binh hanh': 'Hình bình hành', 'thoi': 'Hình thoi', 'thang': 'Hình thang', 'thang can': 'Hình thang cân', 'thang vuong': 'Hình thang vuông' };
      S.kind = names[kind] + ' ' + qn.join('');
      if (kind === 'vuong' || kind === 'chu nhat') for (var j = 0; j < 4; j++) S.rightMarks.push([qn[j], qn[(j + 3) % 4], qn[(j + 1) % 4]]);
      if (kind === 'thang vuong') { S.rightMarks.push([qn[0], qn[3], qn[1]]); S.rightMarks.push([qn[3], qn[2], qn[0]]); }
      if (kind === 'vuong' || kind === 'thoi') for (var k2 = 0; k2 < 4; k2++) S.ticks.push([qn[k2], qn[(k2 + 1) % 4], 1]);
      if (kind === 'binh hanh' || kind === 'chu nhat') { S.ticks.push([qn[0], qn[1], 1]); S.ticks.push([qn[2], qn[3], 1]); S.ticks.push([qn[1], qn[2], 2]); S.ticks.push([qn[3], qn[0], 2]); }
      if (kind === 'thang can') { S.ticks.push([qn[1], qn[2], 1]); S.ticks.push([qn[3], qn[0], 1]); }
      var facts = {
        'vuong': ['4 cạnh bằng nhau, 4 góc vuông', 'Hai đường chéo bằng nhau, vuông góc và cắt nhau tại trung điểm mỗi đường', 'Đường chéo = cạnh × √2'],
        'chu nhat': ['4 góc vuông', 'Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường'],
        'binh hanh': ['Các cạnh đối song song và bằng nhau', 'Hai đường chéo cắt nhau tại trung điểm mỗi đường'],
        'thoi': ['4 cạnh bằng nhau', 'Hai đường chéo vuông góc và là phân giác các góc'],
        'thang': [qn[0] + qn[1] + ' // ' + qn[3] + qn[2] + ' (hai đáy)', 'Diện tích S = ½(a + b)·h'],
        'thang can': ['Hai cạnh bên bằng nhau, hai đường chéo bằng nhau', 'Hai góc kề một đáy bằng nhau'],
        'thang vuong': ['Có một cạnh bên vuông góc với hai đáy']
      };
      S.facts = facts[kind] || [];
      if (/duong cheo|cheo/.test(t)) {
        seg(qn[0], qn[2], 'diag'); seg(qn[1], qn[3], 'diag');
        var on = (/cat nhau tai ([A-Z])/i.exec(U) || [null, 'O'])[1];
        var X = lineInter(S.pts[qn[0]], S.pts[qn[2]], S.pts[qn[1]], S.pts[qn[3]]);
        if (X) { setPt(on, X); S.elems.push('Giao điểm hai đường chéo: ' + on); }
        if (kind === 'vuong' || kind === 'thoi') S.rightMarks.push([on, qn[0], qn[1]]);
      }
      if (/ngoai tiep/.test(t) && (kind === 'vuong' || kind === 'chu nhat' || kind === 'thang can')) {
        var cc = circum(S.pts[qn[0]], S.pts[qn[1]], S.pts[qn[2]]);
        var cn = (/ngoai tiep[^.]*\(([A-Z])\)/.exec(U) || [null, S.pts.O ? (Math.abs(dist(S.pts.O, cc.o)) < 1e-6 ? 'O' : 'I') : 'O'])[1];
        setPt(cn, cc.o); S.circles.push({ o: cn, r: cc.r, style: 'circ' }); S.elems.push('Đường tròn ngoại tiếp (' + cn + ')');
      }
    } else if (tri) {
      /* ---- Tam giác ---- */
      var tn = tri[2].split('');
      var zEnd = tri.index + tri[0].length;
      var zoneU = U.slice(zEnd).split(/[,.;]/)[0];
      var tl = (tri[1] || '') + ' ' + zoneU.toLowerCase();
      var at = /tai ([A-Z])\b/.exec(zoneU);
      var apex = at && tn.indexOf(at[1]) >= 0 ? at[1] : tn[0];
      var others = tn.filter(function(x){ return x !== apex; });
      var A, B = P(0, 0), C, label;
      if (/vuong can/.test(tl)) { C = P(5, 0); A = P(2.5, 2.5); label = 'Tam giác vuông cân tại ' + apex; S.rightMarks.push([apex, others[0], others[1]]); S.ticks.push([apex, others[0], 1]); S.ticks.push([apex, others[1], 1]);
        S.facts = ['Hai góc nhọn bằng 45°', 'Cạnh huyền = cạnh góc vuông × √2']; }
      else if (/vuong/.test(tl)) { C = P(5, 0); A = P(1.8, 2.4); label = 'Tam giác vuông tại ' + apex; S.rightMarks.push([apex, others[0], others[1]]);
        S.facts = ['Định lý Pythagore: ' + others[0] + others[1] + '² = ' + apex + others[0] + '² + ' + apex + others[1] + '²', 'Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền']; }
      else if (/deu/.test(tl)) { C = P(5, 0); A = P(2.5, 5 * Math.sqrt(3) / 2); label = 'Tam giác đều'; S.ticks.push([tn[0], tn[1], 1]); S.ticks.push([tn[1], tn[2], 1]); S.ticks.push([tn[2], tn[0], 1]);
        S.facts = ['Ba cạnh bằng nhau, ba góc bằng 60°', 'Đường cao = cạnh × √3 / 2', 'Trọng tâm, trực tâm, tâm ngoại tiếp, tâm nội tiếp trùng nhau']; }
      else if (/can/.test(tl)) { C = P(5, 0); A = P(2.5, 3.9); label = 'Tam giác cân tại ' + apex; S.ticks.push([apex, others[0], 1]); S.ticks.push([apex, others[1], 1]);
        S.facts = ['Hai góc ở đáy bằng nhau', 'Đường cao từ đỉnh ' + apex + ' đồng thời là trung tuyến, phân giác, trung trực']; }
      else if (/(^|\s)tu(\s|$)/.test(tl)) { C = P(6, 0); A = P(1.5, 1.6); label = 'Tam giác tù tại ' + apex; S.facts = ['Có một góc lớn hơn 90°', 'Trực tâm nằm ngoài tam giác']; }
      else { C = P(5.2, 0); A = P(1.8, 3.6); label = /nhon/.test(tl) ? 'Tam giác nhọn' : 'Tam giác'; S.facts = ['Tổng ba góc bằng 180°']; }
      var meas = solveTri(tn, apex, others, U, tl);
      if (meas) {
        if (meas.pos) { A = meas.pos[apex]; B = meas.pos[others[0]]; C = meas.pos[others[1]]; }
        else { // chưa đủ dữ kiện: giữ dạng hình, co giãn theo cạnh đã biết
          var gk = Object.keys(meas.given.sides)[0];
          if (gk) { var tmp = {}; tmp[apex] = A; tmp[others[0]] = B; tmp[others[1]] = C; var cur = dist(tmp[gk[0]], tmp[gk[1]]), fct = meas.side[gk] / cur; A = mul(A, fct); B = mul(B, fct); C = mul(C, fct); }
        }
        var un = meas.unit ? ' ' + meas.unit : '';
        Object.keys(meas.given.sides).forEach(function(k){ S.lens.push([k[0], k[1], LV.fmt(meas.side[k], 2) + un]); });
        Object.keys(meas.given.angs).forEach(function(v){ S.angLabels.push([v, meas.ang[v]]); });
        var sidesTxt = [tn[0] + tn[1], tn[1] + tn[2], tn[0] + tn[2]].map(function(k){ var kk = k.split('').sort().join(''); return meas.side[kk] != null ? k + ' = ' + LV.fmt(meas.side[kk], 2) + un + (meas.given.sides[kk] ? ' (đề cho)' : ' (tính được)') : null; }).filter(Boolean);
        var angTxt = tn.map(function(v){ return meas.ang[v] != null ? 'Góc ' + v + ' = ' + LV.fmt(meas.ang[v], 1) + '°' + (meas.given.angs[v] ? ' (đề cho)' : '') : null; }).filter(Boolean);
        S.measure = sidesTxt.concat(angTxt);
        var sAB = meas.side[[tn[0], tn[1]].sort().join('')], sAC = meas.side[[tn[0], tn[2]].sort().join('')];
        if (sAB != null && sAC != null && meas.ang[tn[0]] != null) S.measure.push('Diện tích S = ½·' + tn[0] + tn[1] + '·' + tn[0] + tn[2] + '·sin ' + tn[0] + ' ≈ ' + LV.fmt(0.5 * sAB * sAC * Math.sin(meas.ang[tn[0]] * D2R), 2) + (meas.unit ? ' ' + meas.unit + '²' : ''));
      }
      setPt(apex, A, true); setPt(others[0], B, true); setPt(others[1], C, true);
      seg(tn[0], tn[1]); seg(tn[1], tn[2]); seg(tn[2], tn[0]);
      S.kind = label + ' ' + tn.join('');
      var opp = function(v){ return tn.filter(function(x){ return x !== v; }); };

      // Các đoạn được nêu tên sau từ khóa: "đường cao AH", "các đường cao AD, BE, CF", "AH là đường cao"
      function featurePairs(kw){
        var out = [], re = new RegExp(kw + '(?: ke)?(?: tu)?', 'g'), mm, src = strip(raw);
        var low = src.toLowerCase();
        while ((mm = re.exec(low))) {
          var after = src.slice(mm.index + mm[0].length).split(/[.;]| va | cua | cat | goi /i)[0];
          var pairs = after.match(/\b([A-Z])([A-Z])\b/g) || [];
          var single = /^\s*(?:goc |dinh )?([A-Z])\b(?![A-Z])/.exec(after);
          if (pairs.length) pairs.forEach(function(p){ if (tn.indexOf(p[0]) >= 0) out.push([p[0], p[1]]); });
          else if (single && tn.indexOf(single[1]) >= 0) out.push([single[1], null]);
          else out.push([null, null]);
          var before = src.slice(Math.max(0, mm.index - 14), mm.index);
          var pb = /\b([A-Z])([A-Z]) la (?:cac )?$/.exec(before);
          if (pb && tn.indexOf(pb[1]) >= 0) { out.pop(); out.push([pb[1], pb[2]]); }
        }
        return out;
      }

      featurePairs('duong cao').forEach(function(pr){
        var v = pr[0] || apex, o = opp(v);
        var nm = pr[1] && !S.pts[pr[1]] ? pr[1] : freeName(['H', 'K', 'D', 'E', 'F']);
        var F = foot(S.pts[v], S.pts[o[0]], S.pts[o[1]]);
        setPt(nm, F); seg(v, nm, 'alt');
        var tf = (F.x - S.pts[o[0]].x) / (S.pts[o[1]].x - S.pts[o[0]].x || 1e-9);
        if (Math.abs(S.pts[o[1]].x - S.pts[o[0]].x) < 1e-9) tf = (F.y - S.pts[o[0]].y) / (S.pts[o[1]].y - S.pts[o[0]].y);
        if (tf < 0 || tf > 1) seg(nm, tf < 0 ? o[0] : o[1], 'ext');
        if (dist(F, S.pts[o[0]]) > 1e-6 && dist(F, S.pts[o[1]]) > 1e-6) S.rightMarks.push([nm, v, dist(F, S.pts[o[0]]) > dist(F, S.pts[o[1]]) ? o[0] : o[1]]);
        S.elems.push('Đường cao ' + v + nm + ' ⊥ ' + o.join(''));
        if (/vuong/.test(tl) && !/can/.test(tl) && v === apex) {
          S.facts.push(apex + o[0] + '² = ' + o[0] + nm + ' · ' + o.join(''), apex + nm + '² = ' + o[0] + nm + ' · ' + nm + o[1], apex + nm + ' · ' + o.join('') + ' = ' + apex + o[0] + ' · ' + apex + o[1], '1/' + apex + nm + '² = 1/' + apex + o[0] + '² + 1/' + apex + o[1] + '²');
        }
      });
      featurePairs('trung tuyen').forEach(function(pr){
        var v = pr[0] || apex, o = opp(v);
        var nm = pr[1] && !S.pts[pr[1]] ? pr[1] : (pr[1] && S.pts[pr[1]] && dist(S.pts[pr[1]], mid(S.pts[o[0]], S.pts[o[1]])) < 1e-6 ? pr[1] : freeName(['M', 'N', 'P']));
        setPt(nm, mid(S.pts[o[0]], S.pts[o[1]])); seg(v, nm, 'med');
        S.ticks.push([o[0], nm, 2]); S.ticks.push([nm, o[1], 2]);
        S.elems.push('Trung tuyến ' + v + nm + ' (' + nm + ' là trung điểm ' + o.join('') + ')');
      });
      featurePairs('phan giac').forEach(function(pr){
        var v = pr[0] || apex, o = opp(v);
        var nm = pr[1] && !S.pts[pr[1]] ? pr[1] : freeName(['D', 'E', 'K']);
        setPt(nm, bisectorFoot(S.pts[v], S.pts[o[0]], S.pts[o[1]])); seg(v, nm, 'bis');
        S.angles.push([v, o[0], nm]); S.angles.push([v, nm, o[1]]);
        S.elems.push('Phân giác ' + v + nm + ': ' + o[0] + nm + '/' + nm + o[1] + ' = ' + v + o[0] + '/' + v + o[1]);
      });
      // Trung điểm: "M là trung điểm (của) BC", "M, N lần lượt là trung điểm AB, AC"
      var lr = /([A-Z])\s*,\s*([A-Z])(?:\s*,\s*([A-Z]))? lan luot la trung diem (?:cua (?:cac canh )?)?([A-Z]{2})\s*,\s*([A-Z]{2})(?:\s*,\s*([A-Z]{2}))?/.exec(U);
      if (lr) {
        [[lr[1], lr[4]], [lr[2], lr[5]], [lr[3], lr[6]]].forEach(function(x){
          if (x[0] && x[1] && S.pts[x[1][0]] && S.pts[x[1][1]]) { setPt(x[0], mid(S.pts[x[1][0]], S.pts[x[1][1]])); S.elems.push(x[0] + ' là trung điểm ' + x[1]); }
        });
      }
      var tdRe = /([A-Z]) la trung diem (?:cua (?:canh |doan )?)?([A-Z])([A-Z])/g, md;
      while ((md = tdRe.exec(U))) if (S.pts[md[2]] && S.pts[md[3]]) {
        setPt(md[1], mid(S.pts[md[2]], S.pts[md[3]]));
        S.ticks.push([md[2], md[1], 2]); S.ticks.push([md[1], md[3], 2]);
        S.elems.push(md[1] + ' là trung điểm ' + md[2] + md[3]);
        var isHyp = [md[2], md[3]].sort().join('') === others.slice().sort().join('');
        if (/vuong/.test(tl) && isHyp) { seg(apex, md[1], 'med'); S.facts.push(apex + md[1] + ' = ' + md[2] + md[1] + ' = ' + md[1] + md[3] + ' = ' + md[2] + md[3] + '/2'); }
      }
      if (/trong tam/.test(t)) {
        var gn = (/trong tam ([A-Z])\b/.exec(U) || /([A-Z]) la trong tam/.exec(U) || [null, 'G'])[1];
        var a = S.pts[tn[0]], b = S.pts[tn[1]], c = S.pts[tn[2]];
        setPt(gn, P((a.x + b.x + c.x) / 3, (a.y + b.y + c.y) / 3));
        tn.forEach(function(v){ var o = opp(v), M = mid(S.pts[o[0]], S.pts[o[1]]); var mn = '_m' + v; S.pts[mn] = M; seg(v, mn, 'faint'); });
        S.elems.push('Trọng tâm ' + gn + ': ' + gn + ' chia mỗi trung tuyến theo tỉ số 2 : 1 tính từ đỉnh');
      }
      if (/truc tam|cat nhau tai/.test(t) && /duong cao/.test(t) || /truc tam/.test(t)) {
        var hn = (/truc tam ([A-Z])\b/.exec(U) || /([A-Z]) la truc tam/.exec(U) || /cat nhau tai ([A-Z])/.exec(U) || [null, S.pts.H ? 'H\'' : 'H'])[1];
        var a2 = S.pts[tn[0]], b2 = S.pts[tn[1]], c2 = S.pts[tn[2]];
        var H = lineInter(a2, foot(a2, b2, c2), b2, foot(b2, a2, c2));
        if (H) { setPt(hn, H); S.elems.push('Trực tâm ' + hn + ' — giao điểm ba đường cao'); tn.forEach(function(v){ var k = '_h' + v; if (!S.segs.some(function(s){ return s.style === 'alt' && (s.a === v || s.b === v); })) { var o = opp(v); S.pts[k] = foot(S.pts[v], S.pts[o[0]], S.pts[o[1]]); seg(v, k, 'faint'); } }); }
      }
      if (/ngoai tiep/.test(t)) {
        var cc2 = circum(S.pts[tn[0]], S.pts[tn[1]], S.pts[tn[2]]);
        var on2 = (/ngoai tiep[^.]*\(([A-Z])\)/.exec(U) || [null, 'O'])[1];
        var existing = Object.keys(S.pts).filter(function(k){ return k[0] !== '_' && dist(S.pts[k], cc2.o) < 1e-6; })[0];
        if (existing) on2 = existing; else setPt(on2, cc2.o);
        S.circles.push({ o: on2, r: cc2.r, style: 'circ' });
        S.elems.push('Đường tròn ngoại tiếp (' + on2 + '), R = ' + on2 + tn[0] + ' = ' + on2 + tn[1] + ' = ' + on2 + tn[2]);
        if (/vuong/.test(tl)) S.facts.push('Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền');
      }
      if (/noi tiep/.test(t)) {
        var ic = incircle(S.pts[tn[0]], S.pts[tn[1]], S.pts[tn[2]]);
        var inm = (/noi tiep[^.]*\(([A-Z])\)/.exec(U) || [null, 'I'])[1];
        var ex2 = Object.keys(S.pts).filter(function(k){ return k[0] !== '_' && dist(S.pts[k], ic.o) < 1e-6; })[0];
        if (ex2) inm = ex2; else setPt(inm, ic.o);
        S.circles.push({ o: inm, r: ic.r, style: 'inc' });
        S.elems.push('Đường tròn nội tiếp (' + inm + ') — tâm là giao ba đường phân giác');
      }
    } else if (circ) {
      /* ---- Đường tròn ---- */
      var o = circ[1];
      setPt(o, P(0, 0), false);
      S.circles.push({ o: o, r: 3, style: 'circ' });
      S.kind = 'Đường tròn (' + o + ')';
      S.facts = ['Đường kính vuông góc với dây thì đi qua trung điểm của dây', 'Góc nội tiếp chắn nửa đường tròn là góc vuông'];
      var dk = /duong kinh ([A-Z])([A-Z])/.exec(U);
      if (dk) { setPt(dk[1], P(-3, 0)); setPt(dk[2], P(3, 0)); seg(dk[1], dk[2]); S.elems.push('Đường kính ' + dk[1] + dk[2]); }
      var day = /day ([A-Z])([A-Z])/.exec(U);
      if (day) {
        var a1 = -2.3, a3 = -0.6; if (dk) { a1 = 2.0; a3 = 0.6; }
        setPt(day[1], P(3 * Math.cos(Math.PI + 0.75), 3 * Math.sin(Math.PI + 0.75)));
        setPt(day[2], P(3 * Math.cos(-0.75), 3 * Math.sin(-0.75)));
        if (dk) { S.pts[day[1]] = P(3 * Math.cos(2.2), 3 * Math.sin(2.2)); S.pts[day[2]] = P(3 * Math.cos(0.5), 3 * Math.sin(0.5)); }
        seg(day[1], day[2]); S.elems.push('Dây ' + day[1] + day[2]);
      }
      var tdc = /([A-Z]) la trung diem (?:cua )?([A-Z])([A-Z])/.exec(U);
      if (tdc && S.pts[tdc[2]] && S.pts[tdc[3]]) {
        setPt(tdc[1], mid(S.pts[tdc[2]], S.pts[tdc[3]])); seg(o, tdc[1], 'alt');
        S.rightMarks.push([tdc[1], o, tdc[3]]); S.ticks.push([tdc[2], tdc[1], 1]); S.ticks.push([tdc[1], tdc[3], 1]);
        S.elems.push(o + tdc[1] + ' ⊥ ' + tdc[2] + tdc[3] + ' (đường kính đi qua trung điểm dây)');
      }
      var tt = /tiep tuyen (?:tai )?([A-Z])/.exec(U);
      if (tt) {
        if (!S.pts[tt[1]]) setPt(tt[1], P(3 * Math.cos(1.1), 3 * Math.sin(1.1)));
        var Pt = S.pts[tt[1]], dir = P(-Pt.y, Pt.x), u = mul(dir, 1 / len(dir));
        S.pts['_t1'] = add(Pt, mul(u, 2.6)); S.pts['_t2'] = add(Pt, mul(u, -2.6));
        seg('_t1', '_t2', 'bis'); seg(o, tt[1], 'faint'); S.rightMarks.push([tt[1], o, '_t1']);
        S.elems.push('Tiếp tuyến tại ' + tt[1] + ' ⊥ bán kính ' + o + tt[1]);
      }
    } else {
      S.kind = '';
    }

    // Nối các đoạn được nhắc tới trong đề, ví dụ "nối AM", "kẻ BD"
    if (Object.keys(S.pts).length) constructions(S, U, setPt, seg, freeName);
    var segRe = /\b([A-Z])([A-Z])\b/g, ms;
    while ((ms = segRe.exec(U))) {
      var a0 = ms[1], b0 = ms[2];
      if (S.pts[a0] && S.pts[b0] && a0 !== b0) {
        var k0 = [a0, b0].sort().join('');
        if (!S.segs.some(function(s){ return s.k === k0; })) S.segs.push({ a: a0, b: b0, k: k0, style: 'extra' });
      }
    }
    return S;
  }

  /* ---------- Vẽ ---------- */
  function render(S){
    var f = LV.fitCanvas(canvas, 420), ctx = f.ctx, w = f.w, h = f.h;
    ctx.clearRect(0, 0, w, h);
    var names = Object.keys(S.pts);
    if (!names.length) {
      ctx.fillStyle = LV.css('--cv-text'); ctx.font = '600 15px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Chưa nhận ra hình. Hãy thử: “Cho tam giác ABC vuông tại A, đường cao AH”.', w / 2, h / 2);
      ctx.textAlign = 'left';
      return;
    }
    var xs = [], ys = [];
    names.forEach(function(n){ xs.push(S.pts[n].x); ys.push(S.pts[n].y); });
    S.circles.forEach(function(c){ var o = S.pts[c.o]; xs.push(o.x - c.r, o.x + c.r); ys.push(o.y - c.r, o.y + c.r); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var pad = 44, sc = Math.min((w - 2 * pad) / Math.max(x1 - x0, 1e-6), (h - 2 * pad) / Math.max(y1 - y0, 1e-6));
    var offX = (w - (x1 - x0) * sc) / 2, offY = (h - (y1 - y0) * sc) / 2;
    function T(p){ return P(offX + (p.x - x0) * sc, h - (offY + (p.y - y0) * sc)); }
    var col = { ink: LV.css('--cv-ink'), alt: LV.css('--accent'), med: LV.css('--c-chem'), bis: LV.css('--c-circ'), circ: LV.css('--c-geo'), inc: LV.css('--c-phys'), faint: LV.css('--cv-axis'), mark: LV.css('--c-math'), text: LV.css('--cv-text') };

    // lưới chấm nhẹ
    ctx.fillStyle = LV.css('--cv-grid2');
    for (var gx = 12; gx < w; gx += 24) for (var gy = 12; gy < h; gy += 24) ctx.fillRect(gx, gy, 1.5, 1.5);

    S.circles.forEach(function(c){
      var o = T(S.pts[c.o]);
      ctx.strokeStyle = col[c.style]; ctx.lineWidth = 2; ctx.fillStyle = c.style === 'inc' ? 'rgba(139,92,246,.06)' : 'rgba(11,155,214,.05)';
      ctx.beginPath(); ctx.arc(o.x, o.y, c.r * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    if (S.mainPoly.length >= 3) {
      ctx.fillStyle = 'rgba(79,107,255,.06)'; ctx.beginPath();
      S.mainPoly.forEach(function(n, i){ var p = T(S.pts[n]); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
      ctx.closePath(); ctx.fill();
    }
    var STY = { side: [col.ink, 2.4, []], diag: [col.ink, 1.6, [6, 5]], alt: [col.alt, 2.2, []], med: [col.med, 2.2, []], bis: [col.bis, 2.2, []], extra: [col.ink, 1.6, []], faint: [col.faint, 1.2, [4, 4]], ext: [col.alt, 1.4, [5, 4]] };
    S.segs.forEach(function(s){
      var st = STY[s.style] || STY.side, a = T(S.pts[s.a]), b = T(S.pts[s.b]);
      ctx.strokeStyle = st[0]; ctx.lineWidth = st[1]; ctx.setLineDash(st[2]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    ctx.setLineDash([]);
    // dấu góc vuông
    S.rightMarks.forEach(function(r){
      if (!S.pts[r[0]] || !S.pts[r[1]] || !S.pts[r[2]]) return;
      var v = T(S.pts[r[0]]), a = T(S.pts[r[1]]), b = T(S.pts[r[2]]);
      var ua = mul(sub(a, v), 1 / len(sub(a, v))), ub = mul(sub(b, v), 1 / len(sub(b, v))), k = 12;
      ctx.strokeStyle = col.mark; ctx.lineWidth = 1.6; ctx.beginPath();
      ctx.moveTo(v.x + ua.x * k, v.y + ua.y * k); ctx.lineTo(v.x + ua.x * k + ub.x * k, v.y + ua.y * k + ub.y * k); ctx.lineTo(v.x + ub.x * k, v.y + ub.y * k); ctx.stroke();
    });
    // vạch đánh dấu cạnh bằng nhau
    S.ticks.forEach(function(tk){
      if (!S.pts[tk[0]] || !S.pts[tk[1]]) return;
      var a = T(S.pts[tk[0]]), b = T(S.pts[tk[1]]), m = mid(a, b), d = sub(b, a), L = len(d); if (!L) return;
      var u = mul(d, 1 / L), n = P(-u.y, u.x);
      ctx.strokeStyle = col.mark; ctx.lineWidth = 1.6;
      for (var i = 0; i < tk[2]; i++) {
        var c = add(m, mul(u, (i - (tk[2] - 1) / 2) * 5));
        ctx.beginPath(); ctx.moveTo(c.x - n.x * 6, c.y - n.y * 6); ctx.lineTo(c.x + n.x * 6, c.y + n.y * 6); ctx.stroke();
      }
    });
    // độ dài các cạnh đề cho
    var cenAll = P(0, 0), nAll = 0; (S.mainPoly.length ? S.mainPoly : Object.keys(S.pts)).forEach(function(k){ cenAll = add(cenAll, S.pts[k]); nAll++; }); cenAll = mul(cenAll, 1 / Math.max(1, nAll));
    var ctc = T(cenAll);
    (S.lens || []).forEach(function(l){
      if (!S.pts[l[0]] || !S.pts[l[1]]) return;
      var a = T(S.pts[l[0]]), b = T(S.pts[l[1]]), m = mid(a, b), d = sub(b, a), n = P(-d.y, d.x), L = len(n) || 1; n = mul(n, 1 / L);
      if ((m.x - ctc.x) * n.x + (m.y - ctc.y) * n.y < 0) n = mul(n, -1);
      ctx.font = '700 13px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var tx = m.x + n.x * 16, ty = m.y + n.y * 16, wtx = ctx.measureText(l[2]).width + 10;
      ctx.fillStyle = LV.css('--surface'); ctx.fillRect(tx - wtx / 2, ty - 9, wtx, 18);
      ctx.fillStyle = col.bis; ctx.fillText(l[2], tx, ty);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    });
    (S.angLabels || []).forEach(function(al){
      var v = S.pts[al[0]]; if (!v) return;
      var nb = (S.mainPoly || []).filter(function(k){ return k !== al[0]; });
      if (nb.length < 2) return;
      var V0 = T(v), A0 = T(S.pts[nb[0]]), B0 = T(S.pts[nb[1]]);
      var t1 = Math.atan2(A0.y - V0.y, A0.x - V0.x), t2 = Math.atan2(B0.y - V0.y, B0.x - V0.x), dl = t2 - t1;
      while (dl > Math.PI) dl -= 2 * Math.PI; while (dl < -Math.PI) dl += 2 * Math.PI;
      if (Math.abs(al[1] - 90) > 0.5) { ctx.strokeStyle = col.alt; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(V0.x, V0.y, 26, t1, t1 + dl, dl < 0); ctx.stroke(); }
      var mdir = t1 + dl / 2;
      ctx.fillStyle = col.alt; ctx.font = '700 12px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(LV.fmt(al[1], 1) + '°', V0.x + Math.cos(mdir) * 44, V0.y + Math.sin(mdir) * 44 + 4); ctx.textAlign = 'left';
    });
    // cung góc bằng nhau (phân giác)
    S.angles.forEach(function(an, i){
      var v = T(S.pts[an[0]]), a = T(S.pts[an[1]]), b = T(S.pts[an[2]]);
      var t1 = Math.atan2(a.y - v.y, a.x - v.x), t2 = Math.atan2(b.y - v.y, b.x - v.x);
      var dlt = t2 - t1; while (dlt > Math.PI) dlt -= 2 * Math.PI; while (dlt < -Math.PI) dlt += 2 * Math.PI;
      ctx.strokeStyle = col.bis; ctx.lineWidth = 1.6; ctx.beginPath();
      ctx.arc(v.x, v.y, 22 + (i % 2) * 4, t1, t1 + dlt, dlt < 0); ctx.stroke();
    });
    // điểm + nhãn
    var cen = P(0, 0), cnt = 0;
    (S.mainPoly.length ? S.mainPoly : names).forEach(function(n){ cen = add(cen, S.pts[n]); cnt++; });
    cen = mul(cen, 1 / cnt);
    ctx.font = '700 15px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    names.forEach(function(n){
      if (n[0] === '_') return;
      var p = T(S.pts[n]), d = sub(S.pts[n], cen), L = len(d), u = L > 1e-6 ? mul(d, 1 / L) : P(0.7, 0.7);
      ctx.fillStyle = col.ink; ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, 7); ctx.fill();
      ctx.fillStyle = col.text; ctx.fillText(n, p.x + u.x * 16, p.y - u.y * 16);
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  function renderInfo(S){
    if (!S.kind) { info.innerHTML = '<p class="note">Hỗ trợ: tam giác (thường, nhọn, tù, vuông, cân, đều, vuông cân), hình vuông, chữ nhật, bình hành, thoi, thang, đường tròn; đường cao, trung tuyến, phân giác, trung điểm, trọng tâm, trực tâm, đường tròn nội/ngoại tiếp, đường chéo, dây, đường kính, tiếp tuyến.</p>'; return; }
    var h = '<h4>Hình nhận diện</h4><ul><li><b>' + LV.esc(S.kind) + '</b></li></ul>';
    if (S.measure && S.measure.length) h += '<h4 style="margin-top:14px">🤖 AI tính từ số liệu đề</h4><ul>' + S.measure.map(function(e){ return '<li>📏 ' + LV.esc(e) + '</li>'; }).join('') + '</ul>';
    if (S.elems.length) h += '<h4 style="margin-top:14px">Yếu tố đã vẽ</h4><ul>' + S.elems.map(function(e){ return '<li>' + LV.esc(e) + '</li>'; }).join('') + '</ul>';
    if (S.facts.length) h += '<h4 style="margin-top:14px">Kiến thức cần nhớ</h4><ul>' + S.facts.map(function(e){ return '<li>💡 ' + LV.esc(e) + '</li>'; }).join('') + '</ul>';
    h += '<p class="note" style="margin-top:12px"><span style="color:var(--accent)">━</span> đường cao · <span style="color:var(--c-chem)">━</span> trung tuyến · <span style="color:var(--c-circ)">━</span> phân giác/tiếp tuyến · <span style="color:var(--c-math)">┘</span> góc vuông, cạnh bằng nhau</p>';
    info.innerHTML = h;
  }

  var last = null;
  function draw(award){
    var S;
    try { S = parse(input.value); } catch (e) { S = { pts: {}, kind: '', segs: [], circles: [], elems: [], facts: [] }; if (window.console) console.warn(e); }
    last = S;
    render(S); renderInfo(S);
    if (award && S.kind) {
      var key = input.value.trim();
      if (!drawnSet[key]) { drawnSet[key] = true; LV.addXP(3, 'vẽ hình'); }
      LV.track('geometry', { kind: S.kind });
    }
  }

  $('geo-draw').addEventListener('click', function(){ draw(true); });
  input.addEventListener('keydown', function(e){ if (e.key === 'Enter') draw(true); });
  document.querySelectorAll('#geo-presets button').forEach(function(b){
    b.addEventListener('click', function(){ input.value = b.getAttribute('data-geo'); draw(true); });
  });
  document.addEventListener('modshow', function(e){ if (e.detail === 'geometry') draw(false); });
  document.addEventListener('lvresize', function(){ if (LV.currentMod() === 'geometry' && last) render(last); });
  document.addEventListener('lvtheme', function(){ if (LV.currentMod() === 'geometry' && last) render(last); });
  // Phân tích sâu bằng Claude (khi người dùng đã kết nối API trong Cài đặt AI)
  function aiCfg(){ try { return JSON.parse(localStorage.getItem('lv_ai_cfg') || '{}'); } catch(e){ return {}; } }
  var aiBtn = $('geo-ai');
  if (aiBtn) aiBtn.addEventListener('click', function(){
    var c = aiCfg();
    if (!c.key) { LV.toast('Hãy kết nối Claude trong Trợ lý AI → ⚙️ Cài đặt AI. Bộ phân tích ngoại tuyến vẫn hoạt động.'); return; }
    aiBtn.disabled = true; aiBtn.textContent = '⏳ AI đang phân tích…';
    var prompt = 'Đề hình học phẳng: "' + input.value + '"\nHãy dựng hình chính xác và trả về DUY NHẤT JSON: {"kind":"tên hình","points":{"A":[x,y],...},"segments":[["A","B","side|alt|med|bis|extra|faint"],...],"circles":[{"center":"O","r":số}],"right":[["H","A","B"]],"elems":["các yếu tố đã dựng"],"facts":["kiến thức/gợi ý chứng minh ngắn gọn"]}. Tọa độ dương, khung khoảng 0..10. "right": [đỉnh góc vuông, điểm trên cạnh 1, điểm trên cạnh 2].';
    fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': c.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: c.model || 'claude-haiku-5-5', max_tokens: 1500, messages: [{ role: 'user', content: prompt }] }) })
    .then(function(r){ return r.json(); }).then(function(j){
      var txt = (j.content || []).map(function(x){ return x.text || ''; }).join(''), m = /\{[\s\S]*\}/.exec(txt);
      if (!m) throw new Error((j.error && j.error.message) || 'AI không trả về JSON');
      var d = JSON.parse(m[0]), S = { pts: {}, order: [], segs: [], circles: [], rightMarks: [], ticks: [], angles: [], facts: d.facts || [], elems: d.elems || [], kind: (d.kind || 'Hình') + ' (AI dựng)', mainPoly: [], lens: [], angLabels: [], measure: [] };
      Object.keys(d.points || {}).forEach(function(k){ var v = d.points[k]; if (v && isFinite(v[0]) && isFinite(v[1])) S.pts[k] = P(+v[0], +v[1]); });
      (d.segments || []).forEach(function(sg){ if (S.pts[sg[0]] && S.pts[sg[1]]) S.segs.push({ a: sg[0], b: sg[1], k: [sg[0], sg[1]].sort().join(''), style: sg[2] || 'side' }); });
      (d.circles || []).forEach(function(cc){ if (S.pts[cc.center] && cc.r > 0) S.circles.push({ o: cc.center, r: +cc.r, style: 'circ' }); });
      (d.right || []).forEach(function(r){ if (r.every(function(k){ return S.pts[k]; })) S.rightMarks.push(r); });
      if (!Object.keys(S.pts).length) throw new Error('Không có điểm nào');
      last = S; render(S); renderInfo(S); LV.track('geometry_ai');
    }).catch(function(e){ LV.toast('⚠️ AI chưa dựng được: ' + e.message); })
    .then(function(){ aiBtn.disabled = false; aiBtn.textContent = '🤖 AI phân tích sâu'; });
  });
  window.LVGeo = { parse: parse };
})();
