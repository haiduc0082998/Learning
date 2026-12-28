/* =========================================================
   Xưởng mạch điện: đọc đề → dựng cây nối tiếp/song song → vẽ sơ đồ SVG
   → mô phỏng dòng điện → lời giải từng bước. Có chế độ tự lắp mạch.
   ========================================================= */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); };
  var fmt = function(n, d){ return LV.fmt(n, d == null ? 3 : d); };
  var esc = LV.esc;

  var EXAMPLES = [
    ['Nối tiếp + song song', 'Cho mạch điện gồm R1 = 6Ω mắc nối tiếp với đoạn mạch gồm R2 = 12Ω song song với R3 = 4Ω. Hiệu điện thế giữa hai đầu đoạn mạch U = 18V. Tính điện trở tương đương và cường độ dòng điện qua mỗi điện trở.'],
    ['3 điện trở nối tiếp', 'Ba điện trở R1 = 2Ω, R2 = 4Ω, R3 = 6Ω mắc nối tiếp vào hiệu điện thế U = 24V. Ampe kế đo cường độ dòng điện mạch chính.'],
    ['(R1 nt R2) // R3', 'Mạch gồm (R1 nt R2) // R3 với R1 = 4Ω, R2 = 8Ω, R3 = 6Ω, U = 12V.'],
    ['Hai đèn nối tiếp', 'Hai bóng đèn Đ1 (6V - 3W) và Đ2 (6V - 6W) mắc nối tiếp vào nguồn U = 12V. Các đèn sáng như thế nào?'],
    ['Đèn + biến trở + khóa K', 'Đèn Đ (6V - 3W) nối tiếp với biến trở Rb = 6Ω và khóa K, mắc vào hiệu điện thế U = 9V. Đèn có sáng bình thường không?'],
    ['Nguồn có điện trở trong', 'Nguồn điện có suất điện động E = 12V, điện trở trong r = 1Ω. Mạch ngoài gồm R1 = 3Ω nối tiếp với (R2 = 6Ω // R3 = 3Ω). Tính cường độ dòng điện qua mạch chính.'],
    ['Có vôn kế', 'R1 = 10Ω song song R2 = 15Ω, cả cụm nối tiếp R3 = 4Ω, U = 20V. Vôn kế mắc song song với R3.']
  ];

  /* ---------- Mô hình ---------- */
  var uid = 1;
  function leaf(kind, name, props){
    var n = { t: 'leaf', kind: kind, name: name, id: uid++ };
    if (kind === 'R' || kind === 'Rb') n.R = props && props.R != null ? props.R : 10;
    if (kind === 'D') { n.Ud = props && props.Ud || 6; n.Pd = props && props.Pd || 3; }
    if (kind === 'K') n.closed = props && props.closed === false ? false : true;
    if (props && props.assumed) n.assumed = true;
    return n;
  }
  function group(t, ch){ return { t: t, ch: ch, id: uid++ }; }
  var KIND_VN = { R: 'Điện trở', Rb: 'Biến trở', D: 'Bóng đèn', K: 'Khóa K', A: 'Ampe kế', V: 'Vôn kế' };

  var circuit = { root: null, U: 12, r: 0 };
  var selected = null;

  function leafR(n){
    if (n.kind === 'R' || n.kind === 'Rb') return n.R;
    if (n.kind === 'D') return n.Ud * n.Ud / n.Pd;
    if (n.kind === 'K') return n.closed ? 0 : Infinity;
    if (n.kind === 'A') return 0;
    if (n.kind === 'V') return Infinity;
    return 0;
  }
  function Req(n){
    if (n.t === 'leaf') return (n.Req = leafR(n));
    var rs = n.ch.map(Req), r;
    if (n.t === 's') r = rs.reduce(function(a, b){ return a + b; }, 0);
    else {
      if (rs.some(function(x){ return x === 0; })) r = 0;
      else { var g = rs.reduce(function(a, b){ return a + (b === Infinity ? 0 : 1 / b); }, 0); r = g === 0 ? Infinity : 1 / g; }
    }
    return (n.Req = r);
  }
  function assign(n, V, I){
    n.V = V; n.I = I;
    if (n.t === 'leaf') { n.P = (isFinite(V) && isFinite(I)) ? V * I : 0; return; }
    if (n.t === 's') {
      var inf = n.ch.filter(function(c){ return c.Req === Infinity; });
      n.ch.forEach(function(c){
        if (inf.length) assign(c, c.Req === Infinity ? V / inf.length : 0, 0);
        else assign(c, I * c.Req, I);
      });
    } else {
      var zero = n.ch.filter(function(c){ return c.Req === 0; });
      n.ch.forEach(function(c){
        if (zero.length) assign(c, 0, c.Req === 0 ? I / zero.length : 0);
        else assign(c, V, c.Req === Infinity ? 0 : V / c.Req);
      });
    }
  }
  function solve(){
    var c = circuit;
    if (!c.root) return null;
    var R = Req(c.root), Rt = R + c.r, I, Uab, short = false, open = false;
    if (Rt === 0) { short = true; I = Infinity; Uab = 0; }
    else if (R === Infinity) { open = true; I = 0; Uab = c.U; }
    else { I = c.U / Rt; Uab = I * R; }
    assign(c.root, Uab, I);
    return { R: R, Rt: Rt, I: I, Uab: Uab, P: isFinite(I) ? Uab * I : Infinity, short: short, open: open };
  }

  function leaves(n, out){ out = out || []; if (!n) return out; if (n.t === 'leaf') out.push(n); else n.ch.forEach(function(c){ leaves(c, out); }); return out; }
  function parentOf(n, target, par){ if (!n) return null; if (n === target) return par || null; if (n.t === 'leaf') return undefined; for (var i = 0; i < n.ch.length; i++) { var r = parentOf(n.ch[i], target, n); if (r !== undefined) return r; } return undefined; }
  function normalize(n){
    if (!n || n.t === 'leaf') return n;
    n.ch = n.ch.map(normalize).filter(Boolean);
    var flat = [];
    n.ch.forEach(function(c){ if (c.t === n.t) flat = flat.concat(c.ch); else flat.push(c); });
    n.ch = flat;
    if (!n.ch.length) return null;
    if (n.ch.length === 1) return n.ch[0];
    return n;
  }

  /* ---------- Hiển thị tên ---------- */
  function sub(name){ // R12 -> R<sub>12</sub>
    var m = /^(R|Đ|K|A|V|Rb)(.*)$/.exec(name);
    if (!m || !m[2]) return esc(name);
    return esc(m[1]) + '<sub>' + esc(m[2]) + '</sub>';
  }
  function code(n){ return n.t === 'leaf' ? n.name.replace(/^R(?=\d)/, '') : (n.label || '').replace(/^R/, ''); }
  function labelGroups(n){
    if (n.t === 'leaf') return;
    n.ch.forEach(labelGroups);
    var parts = n.ch.filter(function(c){ return !(c.t === 'leaf' && (c.kind === 'A' || c.kind === 'K' && c.closed || c.kind === 'V')); }).map(code);
    n.label = 'R' + (parts.join('') || n.id);
  }
  function exprOf(n, top){
    if (!n) return '—';
    if (n.t === 'leaf') return n.name;
    var s = n.ch.map(function(c){ return exprOf(c); }).join(n.t === 's' ? ' nt ' : ' // ');
    return top ? s : '(' + s + ')';
  }
  function valueText(n){
    if (n.kind === 'R' || n.kind === 'Rb') return fmt(n.R) + ' Ω';
    if (n.kind === 'D') return fmt(n.Ud) + 'V – ' + fmt(n.Pd) + 'W';
    if (n.kind === 'K') return n.closed ? 'đóng' : 'mở';
    return '';
  }

  /* ---------- Đọc đề bài ---------- */
  function strip(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }
  function num(s){ return parseFloat(String(s).replace(',', '.')); }

  function parseProblem(text){
    var notes = [];
    var T = strip(text).replace(/Ω/g, 'Ω').replace(/[–—−]/g, '-');
    var vals = {}, bulbs = {}, res = { U: null, r: 0 };

    // Bóng đèn: Đ1 (6V - 3W)
    var bulbRe = /\b(D\d*)\s*(?:\(|:|co ghi|ghi|loai)?\s*\(?\s*([\d.,]+)\s*V\s*[-,;\/ ]\s*([\d.,]+)\s*W\s*\)?/g, m;
    while ((m = bulbRe.exec(T))) bulbs[m[1]] = { Ud: num(m[2]), Pd: num(m[3]) };
    T = T.replace(bulbRe, function(all, n){ return n + ' '; });
    // Điện trở: R1 = 6Ω
    var rRe = /\b(R(?:_?\d+|b|x)?)\s*=\s*([\d.,]+)\s*(?:Ω|ohm|om)?/g;
    while ((m = rRe.exec(T))) vals[m[1].replace('_', '')] = num(m[2]);
    // Nguồn
    var uM = /(?:\bU(?:_?[A-Z]{2})?|\bE\b|\bξ|suat dien dong|hieu dien the|nguon)[^=\d]{0,30}=?\s*([\d.,]+)\s*V\b/.exec(T);
    if (uM) res.U = num(uM[1]);
    var rM = /\br\s*=\s*([\d.,]+)/.exec(T);
    if (rM) res.r = num(rM[1]);
    var lower = T.toLowerCase();
    var hasAmmeter = /ampe ?ke/.test(lower);
    var kOpen = /(khoa\s*)?K\s*(dang\s*)?mo\b/.test(T) || /\bmo khoa K/.test(T);
    var vm = /von ?ke[^.;]*?(?:song song voi|giua hai dau|hai dau|do hieu dien the[^.;]*?)\s*(?:dien tro\s*|den\s*|bong den\s*)?\b(R(?:\d+|b|x)?|D\d*)\b/i.exec(T);
    var hasVolt = /von ?ke/.test(lower);

    // Bỏ phần giá trị, chuẩn hóa toán tử
    var S = T.replace(/=\s*[\d.,]+\s*(?:Ω|ohm|om|V|A|W)?/g, ' ')
      .replace(/\bR_(\d)/g, 'R$1')
      .replace(/(?:mac\s+)?noi\s+tiep(?:\s+voi)?/gi, ' NT ')
      .replace(/\bnt\b/gi, ' NT ')
      .replace(/(?:mac\s+)?song\s+song(?:\s+voi)?/gi, ' SS ')
      .replace(/\/\/|\|\||∥/g, ' SS ')
      .replace(/(?:doan mach|cum|mach) (?:gom|chua)(?: co)?/gi, ' ( ');
    var sentences = S.split(/[.;?!\n]+/).filter(function(s){ return !/von ?ke|ampe ?ke/i.test(s); });
    function tokens(s){
      var out = [], re = /\b(R(?:\d+|b|x)?|D\d*|K\d*)\b|(NT|SS)|([()])/g, mm;
      while ((mm = re.exec(s))) {
        if (mm[1]) out.push({ t: 'name', v: mm[1] });
        else if (mm[2]) out.push({ t: 'op', v: mm[2] });
        else out.push({ t: mm[3] });
      }
      return out;
    }
    var best = null, bestScore = -1;
    sentences.forEach(function(s){
      var tk = tokens(s), names = tk.filter(function(x){ return x.t === 'name'; }).length, ops = tk.filter(function(x){ return x.t === 'op'; }).length;
      var score = ops * 10 + names;
      if (names && score > bestScore) { bestScore = score; best = tk; }
    });
    if (!best) return { error: 'Không tìm thấy linh kiện nào (R1, R2, Đ1, K…) trong đề.' };

    // "R1, R2, R3 mắc nối tiếp" → mọi tên nối bằng một toán tử
    var opsOnly = best.filter(function(x){ return x.t === 'op'; });
    if (opsOnly.length === 1 && best[best.length - 1].t === 'op' && !best.some(function(x){ return x.t === '(' || x.t === ')'; })) {
      var op = opsOnly[0].v, nm = best.filter(function(x){ return x.t === 'name'; });
      best = [];
      nm.forEach(function(x, i){ if (i) best.push({ t: 'op', v: op }); best.push(x); });
    }
    // bỏ toán tử thừa ở đầu/cuối, tên trùng lặp liên tiếp
    var cleaned = [];
    best.forEach(function(x){
      var prev = cleaned[cleaned.length - 1];
      if (x.t === 'op' && (!prev || prev.t === 'op' || prev.t === '(')) return;
      if (x.t === 'name' && prev && prev.t === 'name' && prev.v === x.v) return;
      cleaned.push(x);
    });
    while (cleaned.length && cleaned[cleaned.length - 1].t === 'op') cleaned.pop();

    var seen = {};
    function makeLeaf(name){
      if (seen[name]) return null; // mỗi linh kiện chỉ xuất hiện một lần
      seen[name] = true;
      if (/^D/.test(name)) { var b = bulbs[name] || bulbs.D || bulbs[Object.keys(bulbs)[0]]; var disp = 'Đ' + name.slice(1); var lf = leaf('D', disp, b || { Ud: 6, Pd: 3, assumed: true }); if (!b) notes.push(disp + ' chưa có số ghi — tạm lấy 6V – 3W.'); return lf; }
      if (/^K/.test(name)) return leaf('K', name, { closed: !kOpen });
      var kind = name === 'Rb' ? 'Rb' : 'R';
      if (vals[name] == null) notes.push(name + ' chưa có giá trị — tạm lấy 10 Ω.');
      return leaf(kind, name, { R: vals[name] != null ? vals[name] : 10, assumed: vals[name] == null });
    }
    var p = 0;
    function parseExpr(){
      var items = [parseS()];
      for (;;) {
        var t = cleaned[p];
        if (t && t.t === 'op' && t.v === 'NT') { p++; items.push(parseS()); }
        else if (t && (t.t === 'name' || t.t === '(')) items.push(parseS()); // không có toán tử → coi là nối tiếp
        else break;
      }
      items = items.filter(Boolean);
      return items.length === 1 ? items[0] : group('s', items);
    }
    function parseS(){
      var items = [parseF()];
      while (cleaned[p] && cleaned[p].t === 'op' && cleaned[p].v === 'SS') { p++; items.push(parseF()); }
      items = items.filter(Boolean);
      if (!items.length) return null;
      return items.length === 1 ? items[0] : group('p', items);
    }
    function parseF(){
      var t = cleaned[p];
      if (!t) return null;
      if (t.t === '(') { p++; var e = parseExpr(); if (cleaned[p] && cleaned[p].t === ')') p++; return e; }
      if (t.t === ')') { p++; return null; }
      if (t.t === 'name') { p++; return makeLeaf(t.v); }
      p++; return null;
    }
    var root = parseExpr();
    while (p < cleaned.length) { var more = parseExpr(); if (more) root = group('s', [root, more]); else p++; }
    root = normalize(root);
    if (!root) return { error: 'Không dựng được mạch từ đề bài.' };

    // linh kiện có giá trị nhưng chưa nằm trong cấu trúc
    Object.keys(vals).forEach(function(n){ if (!seen[n]) notes.push('Đề có ' + n + ' nhưng không nói cách mắc — mình chưa đưa vào mạch.'); });
    if (/khoa\s*K|\bK\b/.test(T) && !leaves(root).some(function(l){ return l.kind === 'K'; })) root = normalize(group('s', [root, leaf('K', 'K', { closed: !kOpen })]));
    if (hasAmmeter) root = normalize(group('s', [leaf('A', 'A'), root]));
    if (hasVolt) {
      var vLeaf = leaf('V', 'V');
      var target = null;
      if (vm) { var tn = vm[1].replace(/^D/, 'Đ'); target = leaves(root).filter(function(l){ return l.name === tn; })[0]; }
      if (target) {
        var par = parentOf(root, target);
        if (par && par.t === 'p') par.ch.push(vLeaf);
        else if (par) par.ch[par.ch.indexOf(target)] = group('p', [target, vLeaf]);
        else root = group('p', [root, vLeaf]);
      } else {
        // vôn kế đo hai đầu cả mạch (không gồm ampe kế)
        var core = root.t === 's' ? group('s', root.ch.filter(function(c){ return !(c.t === 'leaf' && c.kind === 'A'); })) : root;
        var amm = root.t === 's' ? root.ch.filter(function(c){ return c.t === 'leaf' && c.kind === 'A'; }) : [];
        root = normalize(group('s', amm.concat([group('p', [normalize(core), vLeaf])])));
      }
    }
    if (res.U == null) { res.U = 12; notes.push('Đề chưa cho hiệu điện thế — tạm lấy U = 12 V.'); }
    return { root: normalize(root), U: res.U, r: res.r, notes: notes };
  }

  // Cấu trúc gõ tay: "R1 nt (R2 // R3)" — giữ giá trị cũ theo tên
  function parseStructure(src){
    var old = {};
    leaves(circuit.root).forEach(function(l){ old[l.name] = l; });
    var txt = src.replace(/Đ/g, 'D');
    var res = parseProblem(txt + ' U = ' + circuit.U + 'V');
    if (res.error) return res;
    leaves(res.root).forEach(function(l){
      var o = old[l.name];
      if (o && o.kind === l.kind) { ['R','Ud','Pd','closed'].forEach(function(k){ if (o[k] != null) l[k] = o[k]; }); delete l.assumed; }
    });
    res.U = circuit.U; res.r = circuit.r;
    res.notes = res.notes.filter(function(n){ return !/tạm lấy 10|U = 12/.test(n) || !old; });
    return res;
  }

  /* ---------- Bố cục & vẽ SVG ---------- */
  var LW = 84, LH = 64, BUS = 22, GAP = 14;
  function layout(n){
    if (n.t === 'leaf') { n.w = LW; n.h = LH; n.cy = LH / 2; return; }
    n.ch.forEach(layout);
    if (n.t === 's') {
      var up = 0, dn = 0, w = 0;
      n.ch.forEach(function(c){ up = Math.max(up, c.cy); dn = Math.max(dn, c.h - c.cy); w += c.w; });
      n.w = w; n.h = up + dn; n.cy = up;
    } else {
      var mw = 0, h = 0;
      n.ch.forEach(function(c, i){ mw = Math.max(mw, c.w); h += c.h + (i ? GAP : 0); });
      n.w = mw + 2 * BUS; n.h = h;
      var first = n.ch[0].cy, last = h - (n.ch[n.ch.length - 1].h - n.ch[n.ch.length - 1].cy);
      n.cy = (first + last) / 2;
    }
  }
  function flowDur(I){
    if (!showFlow || !isFinite(I) || I <= 1e-9 || !Imax) return 0;
    return Math.max(0.35, Math.min(6, 1.4 * Imax / I));
  }
  function wire(x1, y1, x2, y2, I, out){
    out.push('<path class="wire" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>');
    var d = flowDur(I);
    if (d) out.push('<path class="flow" style="animation-duration:' + d.toFixed(2) + 's" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>');
  }
  function place(n, x, y, out){ // y = mép trên của khối
    if (n.t === 'leaf') { drawLeaf(n, x, y, out); return; }
    var wy = y + n.cy;
    if (n.t === 's') {
      var cx = x;
      n.ch.forEach(function(c){ place(c, cx, wy - c.cy, out); cx += c.w; });
    } else {
      var cy = y, inner = n.w - 2 * BUS, ys = [];
      n.ch.forEach(function(c){
        var cwy = cy + c.cy;
        ys.push(cwy);
        wire(x, cwy, x + BUS, cwy, c.I, out);
        place(c, x + BUS, cy, out);
        if (c.w < inner) wire(x + BUS + c.w, cwy, x + BUS + inner, cwy, c.I, out);
        wire(x + BUS + inner, cwy, x + n.w, cwy, c.I, out);
        cy += c.h + GAP;
      });
      out.push('<path class="wire" d="M' + x + ' ' + ys[0] + 'L' + x + ' ' + ys[ys.length - 1] + 'M' + (x + n.w) + ' ' + ys[0] + 'L' + (x + n.w) + ' ' + ys[ys.length - 1] + '"/>');
      [x, x + n.w].forEach(function(bx){ ys.forEach(function(yy, i){ if (i > 0 && i < ys.length - 1 || ys.length > 1) out.push('<circle cx="' + bx + '" cy="' + yy + '" r="3.2" fill="var(--cv-ink)"/>'); }); });
      if (wy < ys[0] || wy > ys[ys.length - 1]) {}
    }
  }
  function drawLeaf(n, x, y, out){
    var cy = y + LH / 2, cx = x + LW / 2, half = 21;
    var sel = selected === n.id ? ' sel' : '';
    out.push('<g class="comp' + sel + '" data-id="' + n.id + '">');
    out.push('<rect class="hit" x="' + (x + 4) + '" y="' + (y + 2) + '" width="' + (LW - 8) + '" height="' + (LH - 4) + '" rx="10" fill="transparent"/>');
    var tip = KIND_VN[n.kind] + ' ' + n.name + '\nU = ' + fmt(n.V) + ' V\nI = ' + fmt(n.I) + ' A' + (n.kind === 'R' || n.kind === 'Rb' || n.kind === 'D' ? '\nP = ' + fmt(n.P) + ' W' : '');
    out.push('<title>' + esc(tip) + '</title>');
    wire(x, cy, cx - half, cy, n.I, out);
    wire(cx + half, cy, x + LW, cy, n.I, out);
    var ink = 'var(--cv-ink)';
    if (n.kind === 'R' || n.kind === 'Rb') {
      out.push('<rect x="' + (cx - half) + '" y="' + (cy - 8) + '" width="' + (2 * half) + '" height="16" rx="2" fill="var(--surface)" stroke="' + ink + '" stroke-width="2.2"/>');
      if (n.kind === 'Rb') out.push('<path d="M' + (cx - 16) + ' ' + (cy + 14) + 'L' + (cx + 16) + ' ' + (cy - 14) + '" stroke="var(--c-circ)" stroke-width="2"/><path d="M' + (cx + 16) + ' ' + (cy - 14) + 'l-8 1 m8 -1 l-1 8" stroke="var(--c-circ)" stroke-width="2" fill="none"/>');
    } else if (n.kind === 'D') {
      var ratio = n.Pd ? n.P / n.Pd : 0, op = Math.max(0, Math.min(1, ratio));
      if (ratio > 0.02) out.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (14 + 10 * op) + '" fill="#ffd34d" opacity="' + (0.25 + 0.45 * op).toFixed(2) + '"/>');
      out.push('<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + (ratio > 0.02 ? 'rgba(255,211,77,' + (0.4 + 0.6 * op).toFixed(2) + ')' : 'var(--surface)') + '" stroke="' + ink + '" stroke-width="2.2"/>');
      out.push('<path d="M' + (cx - 9) + ' ' + (cy - 9) + 'L' + (cx + 9) + ' ' + (cy + 9) + 'M' + (cx + 9) + ' ' + (cy - 9) + 'L' + (cx - 9) + ' ' + (cy + 9) + '" stroke="' + ink + '" stroke-width="2"/>');
      if (ratio > 1.05) out.push('<text x="' + cx + '" y="' + (y + 8) + '" text-anchor="middle" font-size="10" font-weight="800" fill="var(--bad)">QUÁ SÁNG</text>');
    } else if (n.kind === 'K') {
      out.push('<circle cx="' + (cx - half + 3) + '" cy="' + cy + '" r="3.5" fill="' + ink + '"/><circle cx="' + (cx + half - 3) + '" cy="' + cy + '" r="3.5" fill="none" stroke="' + ink + '" stroke-width="2"/>');
      var ex = n.closed ? cx + half - 3 : cx + half - 9, ey = n.closed ? cy : cy - 18;
      out.push('<path d="M' + (cx - half + 3) + ' ' + cy + 'L' + ex + ' ' + ey + '" stroke="' + (n.closed ? ink : 'var(--bad)') + '" stroke-width="2.6" stroke-linecap="round"/>');
    } else {
      out.push('<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="var(--surface)" stroke="' + (n.kind === 'A' ? 'var(--accent)' : 'var(--c-phys)') + '" stroke-width="2.2"/>');
      out.push('<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="' + (n.kind === 'A' ? 'var(--accent)' : 'var(--c-phys)') + '">' + n.kind + '</text>');
    }
    var top = n.kind === 'D' && n.Pd && n.P / n.Pd > 1.05 ? y + 20 : y + 12;
    out.push('<text x="' + cx + '" y="' + top + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cv-text)">' + esc(n.name) + '</text>');
    var below = valueText(n);
    if (n.kind === 'A') below = fmt(n.I) + ' A';
    if (n.kind === 'V') below = fmt(n.V) + ' V';
    if (below) out.push('<text x="' + cx + '" y="' + (y + LH - 4) + '" text-anchor="middle" font-size="11.5" fill="' + (n.kind === 'A' || n.kind === 'V' ? 'var(--c-circ)' : 'var(--cv-axis)') + '" font-weight="' + (n.kind === 'A' || n.kind === 'V' ? 700 : 500) + '">' + esc(below) + '</text>');
    out.push('</g>');
  }

  var showFlow = true, Imax = 0, lastSol = null;
  function render(){
    var stage = $('circ-stage');
    if (!circuit.root) { stage.innerHTML = '<div class="empty" style="padding:80px 20px">Chưa có mạch. Nhập đề hoặc chọn một ví dụ.</div>'; return; }
    var sol = lastSol = solve();
    labelGroups(circuit.root);
    Imax = 0; leaves(circuit.root).forEach(function(l){ if (isFinite(l.I)) Imax = Math.max(Imax, l.I); });
    if (isFinite(sol.I)) Imax = Math.max(Imax, sol.I);
    layout(circuit.root);
    var root = circuit.root, M = 34, SIDE = 30;
    var x0 = M + SIDE, y0 = M, W = root.w + 2 * (M + SIDE), wy = y0 + root.cy, by = y0 + root.h + 56, H = by + 46;
    var out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" font-family="Be Vietnam Pro, sans-serif">');
    place(root, x0, y0, out);
    var xl = M, xr = x0 + root.w + SIDE, I = sol.I, bx = (xl + xr) / 2;
    if (circuit.r > 0) {
      wire(xr, wy, xr, by, I, out); wire(xr, by, bx + 70, by, I, out);
      out.push('<rect x="' + (bx + 34) + '" y="' + (by - 7) + '" width="36" height="14" fill="var(--surface)" stroke="var(--cv-ink)" stroke-width="2"/><text x="' + (bx + 52) + '" y="' + (by + 26) + '" text-anchor="middle" font-size="12" fill="var(--cv-axis)">r = ' + fmt(circuit.r) + ' Ω</text>');
      wire(bx + 34, by, bx + 12, by, I, out);
    } else { wire(xr, wy, xr, by, I, out); wire(xr, by, bx + 12, by, I, out); }
    // nguồn: bản dài (+) bên trái, bản ngắn (−) bên phải → dòng điện đi ra từ cực + chạy ngược chiều kim đồng hồ trên hình
    out.push('<path d="M' + (bx - 6) + ' ' + (by - 18) + 'V' + (by + 18) + '" stroke="var(--cv-ink)" stroke-width="2.4"/><path d="M' + (bx + 6) + ' ' + (by - 10) + 'V' + (by + 10) + '" stroke="var(--cv-ink)" stroke-width="5"/>');
    out.push('<text x="' + (bx - 16) + '" y="' + (by - 20) + '" font-size="14" font-weight="800" fill="var(--bad)">+</text><text x="' + (bx + 12) + '" y="' + (by - 14) + '" font-size="15" font-weight="800" fill="var(--cv-axis)">−</text>');
    out.push('<text x="' + bx + '" y="' + (by + 34) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cv-text)">U = ' + fmt(circuit.U) + ' V</text>');
    wire(bx - 6, by, xl, by, I, out); wire(xl, by, xl, wy, I, out); wire(xl, wy, x0, wy, I, out);
    wire(x0 + root.w, wy, xr, wy, I, out);
    out.push('<text x="' + (x0 - 8) + '" y="' + (wy - 8) + '" font-size="12" font-weight="800" fill="var(--cv-axis)">A</text><text x="' + (x0 + root.w + 2) + '" y="' + (wy - 8) + '" font-size="12" font-weight="800" fill="var(--cv-axis)">B</text>');
    out.push('<circle cx="' + x0 + '" cy="' + wy + '" r="3.4" fill="var(--cv-ink)"/><circle cx="' + (x0 + root.w) + '" cy="' + wy + '" r="3.4" fill="var(--cv-ink)"/>');
    out.push('</svg>');
    stage.innerHTML = out.join('');
    stage.querySelectorAll('.comp').forEach(function(g){
      g.addEventListener('click', function(){
        var id = +g.getAttribute('data-id');
        var lf = leaves(circuit.root).filter(function(l){ return l.id === id; })[0];
        if (lf && lf.kind === 'K' && selected === id) { lf.closed = !lf.closed; LV.toast(lf.closed ? 'Đã đóng khóa K' : 'Đã mở khóa K'); }
        selected = id; refresh(false);
      });
    });
    renderResults(sol);
  }

  function renderResults(sol){
    var I = sol.I;
    $('circ-kv').innerHTML =
      '<div>Điện trở tương đương<b>' + (sol.R === Infinity ? '∞' : fmt(sol.R)) + ' Ω</b></div>' +
      '<div>Cường độ mạch chính<b>' + (isFinite(I) ? fmt(I) : '∞') + ' A</b></div>' +
      '<div>Hiệu điện thế U<sub>AB</sub><b>' + fmt(sol.Uab) + ' V</b></div>' +
      '<div>Công suất mạch ngoài<b>' + (isFinite(sol.P) ? fmt(sol.P) : '∞') + ' W</b></div>';
    var rows = '<tr><th>Linh kiện</th><th>R (Ω)</th><th>U (V)</th><th>I (A)</th><th>P (W)</th><th>Ghi chú</th></tr>';
    leaves(circuit.root).forEach(function(l){
      var note = '';
      if (l.kind === 'D') {
        var ratio = l.P / l.Pd;
        note = ratio < 0.02 ? 'Không sáng' : Math.abs(ratio - 1) < 0.03 ? '✅ Sáng bình thường' : ratio > 1 ? '⚠️ Sáng hơn bình thường' + (ratio > 1.4 ? ' (dễ cháy)' : '') : '🔅 Sáng yếu hơn bình thường';
      }
      if (l.kind === 'A') note = 'Số chỉ ampe kế: ' + fmt(l.I) + ' A';
      if (l.kind === 'V') note = 'Số chỉ vôn kế: ' + fmt(l.V) + ' V';
      if (l.kind === 'K') note = l.closed ? 'Đóng' : 'Mở → hở mạch';
      if (l.assumed) note += (note ? ' · ' : '') + 'giá trị giả định';
      rows += '<tr class="' + (selected === l.id ? 'hl' : '') + '"><td><b>' + sub(l.name) + '</b> <span class="muted">' + KIND_VN[l.kind] + '</span></td><td>' + fmt(l.Req) + '</td><td>' + fmt(l.V) + '</td><td>' + fmt(l.I) + '</td><td>' + (l.kind === 'A' || l.kind === 'V' || l.kind === 'K' ? '—' : fmt(l.P)) + '</td><td>' + note + '</td></tr>';
    });
    $('circ-table').innerHTML = rows;
    $('circ-steps').innerHTML = buildSteps(sol).map(function(s){ return '<li>' + s + '</li>'; }).join('');
    $('circ-expr').textContent = exprOf(circuit.root, true);
  }

  /* ---------- Lời giải ---------- */
  function buildSteps(sol){
    var st = [], c = circuit;
    var notes = c.notes || [];
    notes.forEach(function(n){ st.push('<span class="muted">ℹ️ ' + esc(n) + '</span>'); });
    st.push('<b>Phân tích mạch:</b> ' + esc(exprOf(c.root, true)) + (c.r ? ', nguồn có điện trở trong r = ' + fmt(c.r) + ' Ω' : '') + '.');
    var ls = leaves(c.root);
    ls.filter(function(l){ return l.kind === 'D'; }).forEach(function(l){
      st.push('Điện trở của đèn ' + sub(l.name) + ': R<sub>' + esc(l.name) + '</sub> = U<sub>đm</sub>² / P<sub>đm</sub> = ' + fmt(l.Ud) + '² / ' + fmt(l.Pd) + ' = <b>' + fmt(l.Req) + ' Ω</b>; I<sub>đm</sub> = P<sub>đm</sub>/U<sub>đm</sub> = ' + fmt(l.Pd / l.Ud) + ' A.');
    });
    if (ls.some(function(l){ return l.kind === 'A'; })) st.push('Ampe kế lý tưởng có R<sub>A</sub> ≈ 0, mắc nối tiếp nên không làm thay đổi mạch.');
    if (ls.some(function(l){ return l.kind === 'V'; })) st.push('Vôn kế lý tưởng có R<sub>V</sub> rất lớn, không có dòng điện đi qua.');
    var openK = ls.filter(function(l){ return l.kind === 'K' && !l.closed; });
    if (openK.length) { st.push('Khóa ' + openK.map(function(k){ return k.name; }).join(', ') + ' đang <b>mở</b> nên nhánh chứa khóa bị hở, không có dòng điện chạy qua nhánh đó.'); }
    function nm(n){ return n.t === 'leaf' ? sub(n.name) : sub(n.label); }
    function val(n){ return n.Req === Infinity ? '∞' : fmt(n.Req); }
    function post(n){
      if (n.t === 'leaf') return;
      n.ch.forEach(post);
      var act = n.ch.filter(function(x){ return !(x.t === 'leaf' && (x.kind === 'A' || (x.kind === 'K' && x.closed) || x.kind === 'V')); });
      if (act.length < 2) return;
      if (n.t === 's') {
        st.push(nm(n) + ' = ' + act.map(nm).join(' + ') + ' = ' + act.map(val).join(' + ') + ' = <b>' + val(n) + ' Ω</b> <span class="muted">(nối tiếp)</span>');
      } else if (act.some(function(x){ return x.Req === Infinity; })) {
        var fin = act.filter(function(x){ return x.Req !== Infinity; });
        st.push('Nhánh bị hở không có dòng điện, nên ' + nm(n) + ' = ' + (fin.length === 1 ? nm(fin[0]) + ' = ' : '') + '<b>' + val(n) + ' Ω</b>');
      } else if (act.length === 2) {
        st.push(nm(n) + ' = ' + nm(act[0]) + '·' + nm(act[1]) + ' / (' + nm(act[0]) + ' + ' + nm(act[1]) + ') = ' + val(act[0]) + '·' + val(act[1]) + ' / (' + val(act[0]) + ' + ' + val(act[1]) + ') = <b>' + val(n) + ' Ω</b> <span class="muted">(song song)</span>');
      } else {
        st.push('1/' + nm(n) + ' = ' + act.map(function(x){ return '1/' + nm(x); }).join(' + ') + ' = ' + act.map(function(x){ return '1/' + val(x); }).join(' + ') + ' ⇒ ' + nm(n) + ' = <b>' + val(n) + ' Ω</b> <span class="muted">(song song)</span>');
      }
    }
    post(c.root);
    var rootName = c.root.t === 'leaf' ? sub(c.root.name) : sub(c.root.label);
    st.push('Điện trở tương đương của mạch ngoài: R<sub>tđ</sub> = ' + rootName + ' = <b>' + (sol.R === Infinity ? '∞' : fmt(sol.R)) + ' Ω</b>');
    if (sol.short) { st.push('<b style="color:var(--bad)">⚠️ Đoản mạch!</b> Điện trở toàn mạch bằng 0, dòng điện rất lớn — rất nguy hiểm, có thể gây cháy nổ.'); return st; }
    if (sol.open) { st.push('Mạch hở nên <b>I = 0 A</b>, mọi đèn đều tắt. Hiệu điện thế giữa hai đầu chỗ hở bằng U = ' + fmt(c.U) + ' V.'); return st; }
    if (c.r) st.push('Định luật Ôm cho toàn mạch: I = E / (R<sub>tđ</sub> + r) = ' + fmt(c.U) + ' / (' + fmt(sol.R) + ' + ' + fmt(c.r) + ') = <b>' + fmt(sol.I) + ' A</b>; U<sub>AB</sub> = I·R<sub>tđ</sub> = ' + fmt(sol.Uab) + ' V.');
    else st.push('Cường độ dòng điện mạch chính: I = U / R<sub>tđ</sub> = ' + fmt(c.U) + ' / ' + fmt(sol.R) + ' = <b>' + fmt(sol.I) + ' A</b>');
    function down(n){
      if (n.t === 'leaf') return;
      var act = n.ch.filter(function(x){ return !(x.t === 'leaf' && (x.kind === 'A' || (x.kind === 'K' && x.closed) || x.kind === 'V')); });
      if (n.t === 's' && act.length > 1) {
        st.push('Vì nối tiếp nên I<sub>' + esc(code(n)) + '</sub> = ' + act.map(function(x){ return 'I<sub>' + esc(code(x)) + '</sub>'; }).join(' = ') + ' = ' + fmt(n.I) + ' A; ' +
          act.map(function(x){ return 'U<sub>' + esc(code(x)) + '</sub> = I·' + nm(x) + ' = ' + fmt(n.I) + '·' + val(x) + ' = <b>' + fmt(x.V) + ' V</b>'; }).join('; '));
      } else if (n.t === 'p' && act.length > 1) {
        st.push('Vì song song nên U<sub>' + esc(code(n)) + '</sub> = ' + act.map(function(x){ return 'U<sub>' + esc(code(x)) + '</sub>'; }).join(' = ') + ' = ' + fmt(n.V) + ' V; ' +
          act.map(function(x){ return 'I<sub>' + esc(code(x)) + '</sub> = U/' + nm(x) + ' = ' + fmt(n.V) + '/' + val(x) + ' = <b>' + fmt(x.I) + ' A</b>'; }).join('; '));
      }
      n.ch.forEach(down);
    }
    down(c.root);
    ls.forEach(function(l){
      if (l.kind === 'A') st.push('Số chỉ ampe kế ' + esc(l.name) + ': <b>' + fmt(l.I) + ' A</b>.');
      if (l.kind === 'V') st.push('Số chỉ vôn kế ' + esc(l.name) + ': <b>' + fmt(l.V) + ' V</b>.');
      if (l.kind === 'D') {
        var r = l.P / l.Pd;
        st.push('Đèn ' + sub(l.name) + ': U = ' + fmt(l.V) + ' V so với U<sub>đm</sub> = ' + fmt(l.Ud) + ' V ⇒ ' + (Math.abs(r - 1) < 0.03 ? '<b>sáng bình thường</b>' : r > 1 ? '<b style="color:var(--bad)">sáng mạnh hơn bình thường</b>' : '<b>sáng yếu hơn bình thường</b>') + ' (P = ' + fmt(l.P) + ' W).');
      }
    });
    st.push('Công suất tiêu thụ của mạch: P = U<sub>AB</sub>·I = ' + fmt(sol.Uab) + '·' + fmt(sol.I) + ' = <b>' + fmt(sol.P) + ' W</b>.');
    return st;
  }

  /* ---------- Điều khiển ---------- */
  function refresh(award){
    render();
    renderEditor();
    if (award && lastSol && isFinite(lastSol.I)) {
      var key = exprOf(circuit.root, true) + '|' + leaves(circuit.root).map(function(l){ return l.Req; }).join(',') + '|' + circuit.U;
      var done = LV.store.get('circ_done', {});
      if (!done[key]) { done[key] = 1; LV.store.set('circ_done', done); LV.addXP(8, 'giải mạch điện'); }
      LV.track('circuit', { expr: exprOf(circuit.root, true), n: leaves(circuit.root).length });
    }
    LV.store.set('circ_last', { text: $('circ-input').value, U: circuit.U, r: circuit.r });
  }
  function load(res, award){
    if (res.error) { LV.toast('⚠️ ' + res.error); $('circ-steps').innerHTML = '<li>' + esc(res.error) + '</li>'; return false; }
    circuit.root = res.root; circuit.U = res.U; circuit.r = res.r || 0; circuit.notes = res.notes || [];
    selected = null;
    $('circ-u').value = Math.min(60, circuit.U); $('circ-u-v').textContent = fmt(circuit.U) + ' V';
    $('circ-r').value = circuit.r;
    refresh(award);
    return true;
  }
  function analyze(){ load(parseProblem($('circ-input').value), true); }

  $('circ-parse').addEventListener('click', analyze);
  $('circ-input').addEventListener('keydown', function(e){ if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) analyze(); });
  var exBox = $('circ-examples');
  EXAMPLES.forEach(function(ex){
    var b = document.createElement('button'); b.textContent = ex[0];
    b.onclick = function(){ $('circ-input').value = ex[1]; analyze(); };
    exBox.appendChild(b);
  });
  function themedEx(){
    var old = exBox.querySelector('.themed'); if (old) old.remove();
    var p = window.LVTheme && window.LVTheme.active(), t = window.LVTheme && window.LVTheme.circuitExample();
    if (!p || !t) return;
    var b = document.createElement('button'); b.className = 'themed'; b.textContent = p.emoji + ' Theo chủ đề ' + p.name;
    b.onclick = function(){ $('circ-input').value = t; analyze(); };
    exBox.insertBefore(b, exBox.firstChild);
  }
  themedEx();
  document.addEventListener('lvthemechange', themedEx);
  $('circ-expr-in').addEventListener('keydown', function(e){
    if (e.key !== 'Enter') return;
    var v = this.value.trim(); if (!v) return;
    var res = parseStructure(v);
    if (load(res, true)) this.value = '';
  });
  $('circ-u').addEventListener('input', function(){ circuit.U = parseFloat(this.value); $('circ-u-v').textContent = fmt(circuit.U) + ' V'; circuit.notes = (circuit.notes || []).filter(function(n){ return !/U = 12/.test(n); }); refresh(false); });
  $('circ-r').addEventListener('input', function(){ var v = parseFloat(this.value); circuit.r = isFinite(v) && v >= 0 ? v : 0; refresh(false); });
  $('circ-flow').addEventListener('change', function(){ showFlow = this.checked; render(); });

  document.querySelectorAll('#circ-tabs .tab').forEach(function(t){
    t.addEventListener('click', function(){
      document.querySelectorAll('#circ-tabs .tab').forEach(function(x){ x.classList.toggle('active', x === t); });
      var mode = t.getAttribute('data-ct');
      $('circ-text').hidden = mode !== 'text';
      $('circ-build').hidden = mode !== 'build';
      if (mode === 'build') LV.track('circuit_build');
    });
  });

  /* ---------- Chế độ sáng tạo ---------- */
  function nextName(kind){
    var used = {}; leaves(circuit.root).forEach(function(l){ used[l.name] = 1; });
    var base = { R: 'R', Rb: 'Rb', D: 'Đ', K: 'K', A: 'A', V: 'V' }[kind];
    if (kind === 'Rb' && !used.Rb) return 'Rb';
    for (var i = 1; i < 50; i++) if (!used[base + i]) return base + i;
    return base + '?';
  }
  function selLeaf(){ return leaves(circuit.root).filter(function(l){ return l.id === selected; })[0] || null; }
  function addComp(mode){
    var kind = $('cb-type').value, n = leaf(kind, nextName(kind), kind === 'R' ? { R: 10 } : kind === 'Rb' ? { R: 20 } : null);
    if (!circuit.root) { circuit.root = n; selected = n.id; refresh(false); return; }
    var target = selLeaf() || circuit.root;
    var par = target === circuit.root ? null : parentOf(circuit.root, target);
    var want = mode === 'series' ? 's' : 'p';
    if (par && par.t === want) par.ch.splice(par.ch.indexOf(target) + 1, 0, n);
    else {
      var g = group(want, [target, n]);
      if (!par) circuit.root = g; else par.ch[par.ch.indexOf(target)] = g;
    }
    circuit.root = normalize(circuit.root);
    circuit.notes = [];
    selected = n.id;
    refresh(true);
  }
  $('cb-series').onclick = function(){ addComp('series'); };
  $('cb-parallel').onclick = function(){ addComp('parallel'); };
  $('cb-del').onclick = function(){
    var t = selLeaf(); if (!t) { LV.toast('Hãy chọn một linh kiện trên sơ đồ'); return; }
    if (t === circuit.root) circuit.root = null;
    else { var par = parentOf(circuit.root, t); par.ch.splice(par.ch.indexOf(t), 1); circuit.root = normalize(circuit.root); }
    selected = null; refresh(false);
  };
  $('cb-new').onclick = function(){ circuit.root = leaf('R', 'R1', { R: 10 }); circuit.notes = []; selected = circuit.root.id; refresh(false); };

  function renderEditor(){
    var box = $('cb-edit'), l = selLeaf();
    if (!l) { box.innerHTML = '<div class="edit-box muted">Chưa chọn linh kiện. Nhấn vào một linh kiện trên sơ đồ.</div>'; return; }
    var h = '<div class="edit-box"><b>' + esc(KIND_VN[l.kind]) + '</b> <input id="ce-name" value="' + esc(l.name) + '" style="width:70px">';
    if (l.kind === 'R' || l.kind === 'Rb') h += '<label>R = <input id="ce-R" type="number" min="0" step="0.5" value="' + l.R + '"> Ω</label>';
    if (l.kind === 'Rb') h += '<input id="ce-slide" type="range" min="0" max="100" step="0.5" value="' + l.R + '" style="flex:1;min-width:120px">';
    if (l.kind === 'D') h += '<label><input id="ce-Ud" type="number" min="0.5" step="0.5" value="' + l.Ud + '"> V</label><label><input id="ce-Pd" type="number" min="0.1" step="0.1" value="' + l.Pd + '"> W</label>';
    if (l.kind === 'K') h += '<button class="btn btn-soft small" id="ce-toggle">' + (l.closed ? 'Mở khóa' : 'Đóng khóa') + '</button>';
    h += '</div>';
    box.innerHTML = h;
    function bind(id, key){
      var el = $(id); if (!el) return;
      el.addEventListener('input', function(){ var v = parseFloat(el.value); if (isFinite(v) && v >= 0 && !(key !== 'R' && v === 0)) { l[key] = v; delete l.assumed; render(); if (key === 'R' && $('ce-slide') && id !== 'ce-slide') $('ce-slide').value = v; if (id === 'ce-slide') $('ce-R').value = v; } });
    }
    bind('ce-R', 'R'); bind('ce-slide', 'R'); bind('ce-Ud', 'Ud'); bind('ce-Pd', 'Pd');
    $('ce-name').addEventListener('change', function(){ var v = this.value.trim(); if (v) { l.name = v; render(); } });
    if ($('ce-toggle')) $('ce-toggle').onclick = function(){ l.closed = !l.closed; refresh(false); };
  }

  /* ---------- Khởi tạo ---------- */
  var inited = false;
  document.addEventListener('modshow', function(e){
    if (e.detail !== 'circuit' || inited) return;
    inited = true;
    var last = LV.store.get('circ_last', null);
    $('circ-input').value = last && last.text ? last.text : EXAMPLES[0][1];
    var res = parseProblem($('circ-input').value);
    if (!res.error && last) { if (last.U) res.U = last.U; }
    load(res, false);
  });
  window.LVCircuit = { parse: parseProblem, solve: function(){ return lastSol; }, circuit: circuit };
})();
