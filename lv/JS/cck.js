/* =========================================================
   Bộ lắp mạch điện kéo thả (kiểu PhET Circuit Construction Kit)
   - Kéo linh kiện từ hộp đồ nghề vào bảng mạch
   - Kéo đầu nối để nối các linh kiện (tự hút khi lại gần)
   - Giải mạch bằng phương pháp điện thế nút (MNA) — đúng cả mạch phức tạp
   - Đèn sáng theo công suất, dòng điện chạy trong dây, đoản mạch bốc cháy
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, fmt = LV.fmt, esc = LV.esc;
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

  var KINDS = {
    wire:    { n: 'Dây nối', len: 100 },
    battery: { n: 'Pin', len: 100, V: 9 },
    bulb:    { n: 'Đèn tròn', len: 90, R: 10 },
    resistor:{ n: 'Điện trở', len: 100, R: 10 },
    switch:  { n: 'Công tắc', len: 100 },
    ammeter: { n: 'Ampe kế', len: 90 },
    voltmeter:{ n: 'Vôn kế', len: 90 }
  };
  var ORDER = ['wire', 'battery', 'bulb', 'resistor', 'switch', 'ammeter', 'voltmeter'];

  /* ---------- Biểu tượng hộp đồ nghề (SVG giống thật) ---------- */
  var ICON = {
    wire: '<svg viewBox="0 0 90 30"><defs><linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b183"/><stop offset=".5" stop-color="#c8743f"/><stop offset="1" stop-color="#8a4a22"/></linearGradient></defs><rect x="6" y="11" width="78" height="9" rx="4.5" fill="url(#cu)"/></svg>',
    battery: '<svg viewBox="0 0 90 34"><defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset=".45" stop-color="#111"/><stop offset="1" stop-color="#2b2b2b"/></linearGradient><linearGradient id="bo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#f39c12"/><stop offset="1" stop-color="#b86e00"/></linearGradient></defs><rect x="6" y="7" width="52" height="20" rx="3" fill="url(#bk)"/><rect x="56" y="7" width="24" height="20" rx="3" fill="url(#bo)"/><rect x="80" y="12" width="5" height="10" rx="1.5" fill="#c9c9c9"/></svg>',
    bulb: '<svg viewBox="0 0 60 60"><path d="M30 6a15 15 0 0 0-9 27c2 2 3 4 3 7h12c0-3 1-5 3-7A15 15 0 0 0 30 6z" fill="#fff" stroke="#9aa3b5" stroke-width="2"/><path d="M25 32c1-6 2-10 5-10s4 4 5 10" fill="none" stroke="#e5484d" stroke-width="1.8"/><rect x="23" y="40" width="14" height="4" fill="#b8bec9"/><rect x="23" y="44" width="14" height="4" fill="#8f97a6"/><rect x="25" y="48" width="10" height="4" rx="2" fill="#5d6576"/></svg>',
    resistor: '<svg viewBox="0 0 90 30"><path d="M2 15h16M72 15h16" stroke="#9aa3b5" stroke-width="3"/><rect x="16" y="6" width="58" height="18" rx="9" fill="#e9c98f" stroke="#c9a46a"/><rect x="26" y="6" width="5" height="18" fill="#6b3d1f"/><rect x="36" y="6" width="5" height="18" fill="#111"/><rect x="46" y="6" width="5" height="18" fill="#111"/><rect x="60" y="6" width="5" height="18" fill="#c9a227"/></svg>',
    switch: '<svg viewBox="0 0 90 40"><rect x="6" y="26" width="78" height="8" rx="4" fill="#d9c7a4"/><circle cx="20" cy="26" r="7" fill="#c8743f" stroke="#7a3f1a" stroke-width="2"/><circle cx="70" cy="26" r="7" fill="#c8743f" stroke="#7a3f1a" stroke-width="2"/><path d="M20 26L60 8" stroke="#c8743f" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="8" r="3" fill="#7a3f1a"/></svg>',
    ammeter: '<svg viewBox="0 0 60 50"><circle cx="30" cy="25" r="20" fill="#fff6d6" stroke="#2f3a55" stroke-width="3"/><text x="30" y="32" font-size="20" font-weight="800" text-anchor="middle" fill="#2f3a55" font-family="sans-serif">A</text></svg>',
    voltmeter: '<svg viewBox="0 0 60 50"><circle cx="30" cy="25" r="20" fill="#e6f4ff" stroke="#2f3a55" stroke-width="3"/><text x="30" y="32" font-size="20" font-weight="800" text-anchor="middle" fill="#2f3a55" font-family="sans-serif">V</text></svg>'
  };

  /* ---------- Trạng thái ---------- */
  var VS = 1, V = [], E = [], nid = 1, sel = null, selV = null, drag = null, cv, ctx, W = 800, H = 520, sol = null, t0 = performance.now(), showCur = true, showVals = true, fires = [];
  function vtx(x, y){ var v = { id: nid++, x: x, y: y }; V.push(v); return v; }
  function vById(id){ for (var i = 0; i < V.length; i++) if (V[i].id === id) return V[i]; return null; }
  function addComp(kind, x, y, ang){
    var k = KINDS[kind], L = k.len, a = ang || 0;
    var v1 = vtx(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2), v2 = vtx(x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2);
    var e = { id: nid++, kind: kind, a: v1.id, b: v2.id, R: k.R, V: k.V, closed: false, burnt: false };
    if (kind === 'switch') e.closed = false;
    E.push(e); return e;
  }
  function deg(id){ return E.filter(function(e){ return e.a === id || e.b === id; }).length; }
  function cleanup(){ V = V.filter(function(v){ return deg(v.id) > 0; }); }

  /* ---------- Giải mạch (điện thế nút) ---------- */
  var RW = 0.001, RIN = 0.05;
  function solve(){
    var idx = {}, n = 0;
    V.forEach(function(v){ idx[v.id] = n++; });
    if (!n) { sol = null; return; }
    var A = [], b = [];
    for (var i = 0; i < n; i++) { A.push(new Array(n).fill(0)); b.push(0); A[i][i] = 1e-9; }
    function addG(p, q, g){ A[p][p] += g; A[q][q] += g; A[p][q] -= g; A[q][p] -= g; }
    E.forEach(function(e){
      var p = idx[e.a], q = idx[e.b];
      if (e.kind === 'battery') { var g = 1 / RIN; addG(p, q, g); b[q] += e.V * g; b[p] -= e.V * g; return; }
      addG(p, q, 1 / resOf(e));
    });
    var x = gauss(A, b);
    var out = { v: {}, I: {} };
    V.forEach(function(v){ out.v[v.id] = x ? x[idx[v.id]] : 0; });
    E.forEach(function(e){
      var va = out.v[e.a], vb = out.v[e.b];
      if (e.kind === 'battery') out.I[e.id] = (e.V - (vb - va)) / RIN; // dòng chạy bên trong pin từ (−) sang (+)
      else out.I[e.id] = (va - vb) / resOf(e);
    });
    sol = out;
    // hiệu ứng: đoản mạch, đèn cháy
    E.forEach(function(e){
      var I = Math.abs(out.I[e.id]);
      if (e.kind === 'battery' && I > 12) { if (!e.hot) { e.hot = true; LV.toast('🔥 Đoản mạch! Pin nóng lên rất nhanh — trong thực tế có thể cháy nổ.', 'bad'); LV.track('cck_short'); } }
      else if (e.kind === 'battery') e.hot = false;
      if (e.kind === 'bulb' && !e.burnt && I * I * e.R > 150) { e.burnt = true; LV.toast('💥 Bóng đèn bị cháy vì dòng điện quá lớn!', 'bad'); setTimeout(solve, 0); }
    });
  }
  function resOf(e){
    if (e.kind === 'wire') return RW;
    if (e.kind === 'switch') return e.closed ? RW : 1e9;
    if (e.kind === 'ammeter') return RW;
    if (e.kind === 'voltmeter') return 1e7;
    if (e.kind === 'bulb') return e.burnt ? 1e9 : e.R;
    return e.R;
  }
  function gauss(A, b){
    var n = b.length, M = A.map(function(r, i){ return r.concat([b[i]]); });
    for (var c = 0; c < n; c++) {
      var p = c; for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-14) continue;
      var t = M[c]; M[c] = M[p]; M[p] = t;
      for (var r2 = 0; r2 < n; r2++) { if (r2 === c) continue; var f = M[r2][c] / M[c][c]; if (!f) continue; for (var k = c; k <= n; k++) M[r2][k] -= f * M[c][k]; }
    }
    return M.map(function(r, i){ return Math.abs(r[i]) < 1e-14 ? 0 : r[n] / r[i]; });
  }

  /* ---------- Vẽ ---------- */
  function seg(e){ var a = vById(e.a), b = vById(e.b); return { a: a, b: b, ang: Math.atan2(b.y - a.y, b.x - a.x), L: Math.hypot(b.x - a.x, b.y - a.y) }; }
  function copperLine(x1, y1, x2, y2, w){
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#7a3f1a'; ctx.lineWidth = w + 2.5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = '#c8743f'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,214,170,.75)'; ctx.lineWidth = w * 0.3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  var BANDS = ['#111', '#7a3f1a', '#e5484d', '#f2711c', '#f5d90a', '#22a861', '#2f6bff', '#8b5cf6', '#8f97a6', '#fff'];
  function bandsOf(R){ var e = 0, v = R; if (v < 10) { return [BANDS[Math.floor(v) % 10], BANDS[Math.round((v % 1) * 10) % 10], '#c9a227']; } while (v >= 100) { v /= 10; e++; } v = Math.round(v); if (v >= 100) { v = 10; e++; } return [BANDS[Math.floor(v / 10)], BANDS[v % 10], BANDS[Math.min(9, e)]]; }
  function body(e, s){
    // khung vẽ cục bộ: gốc ở trung điểm, trục x dọc theo linh kiện
    var nat = KINDS[e.kind].len, L = s.L, half = Math.min(nat, Math.max(30, L)) / 2;
    ctx.save(); ctx.translate((s.a.x + s.b.x) / 2, (s.a.y + s.b.y) / 2); ctx.rotate(s.ang);
    if (L / 2 > half) { copperLine(-L / 2, 0, -half, 0, 6); copperLine(half, 0, L / 2, 0, 6); }
    var sc = half * 2 / nat; ctx.scale(sc, sc);
    var I = sol ? Math.abs(sol.I[e.id] || 0) : 0;
    if (e.kind === 'wire') copperLine(-nat / 2, 0, nat / 2, 0, 9);
    else if (e.kind === 'battery') {
      var g = ctx.createLinearGradient(0, -16, 0, 16); g.addColorStop(0, '#555'); g.addColorStop(0.45, '#111'); g.addColorStop(1, '#2b2b2b');
      ctx.fillStyle = g; rr(-50, -16, 64, 32, 4); ctx.fill();
      var g2 = ctx.createLinearGradient(0, -16, 0, 16); g2.addColorStop(0, '#ffd27a'); g2.addColorStop(0.5, '#f39c12'); g2.addColorStop(1, '#b86e00');
      ctx.fillStyle = g2; rr(12, -16, 32, 32, 4); ctx.fill();
      ctx.fillStyle = '#c9c9c9'; rr(44, -7, 6, 14, 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center'; ctx.fillText(fmt(e.V, 1) + ' V', -18, 5);
      ctx.fillStyle = '#5a3500'; ctx.fillText('+', 28, 5); ctx.textAlign = 'left';
      if (e.hot) { var tt = (performance.now() - t0) / 1000; for (var f = 0; f < 6; f++) { var fy = -20 - ((tt * 60 + f * 13) % 40), fx = -30 + f * 12 + Math.sin(tt * 6 + f) * 4; ctx.fillStyle = 'rgba(255,' + (120 + f * 15) + ',0,' + (0.9 - ((tt * 60 + f * 13) % 40) / 50) + ')'; ctx.beginPath(); ctx.arc(fx, fy, 7 - f * 0.5, 0, 7); ctx.fill(); } }
    } else if (e.kind === 'bulb') {
      var P = e.burnt ? 0 : I * I * e.R, br = clamp(P / 10, 0, 1.4);
      ctx.save(); ctx.rotate(-s.ang); var up = { x: 0, y: -1 }; ctx.rotate(s.ang); ctx.restore();
      // chân đèn nằm trên đoạn, bóng thủy tinh nhô lên phía trên
      ctx.fillStyle = '#9aa3b5'; rr(-14, -6, 28, 12, 3); ctx.fill();
      ctx.fillStyle = '#7d8596'; ctx.fillRect(-14, -2, 28, 3);
      ctx.strokeStyle = '#9aa3b5'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-45, 0); ctx.lineTo(-14, 0); ctx.moveTo(14, 0); ctx.lineTo(45, 0); ctx.stroke();
      if (br > 0.02) { var gl = ctx.createRadialGradient(0, -34, 2, 0, -34, 30 + br * 60); gl.addColorStop(0, 'rgba(255,240,150,' + Math.min(0.95, br) + ')'); gl.addColorStop(1, 'rgba(255,220,80,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, -34, 30 + br * 60, 0, 7); ctx.fill(); }
      ctx.fillStyle = br > 0.02 ? 'rgba(255,250,210,' + (0.55 + br * 0.3) + ')' : 'rgba(255,255,255,.85)'; ctx.strokeStyle = '#9aa3b5'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-10, -6); ctx.bezierCurveTo(-12, -16, -22, -22, -22, -36); ctx.arc(0, -36, 22, Math.PI, 0); ctx.bezierCurveTo(22, -22, 12, -16, 10, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = e.burnt ? '#555' : br > 0.02 ? '#ff8a00' : '#c0392b'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(-5, -26); if (!e.burnt) { ctx.quadraticCurveTo(0, -36, 5, -26); } else { ctx.lineTo(-2, -30); ctx.moveTo(2, -30); } ctx.lineTo(6, -6); ctx.stroke();
      if (e.burnt) { ctx.fillStyle = 'rgba(60,60,60,.35)'; ctx.beginPath(); ctx.arc(0, -40, 14, 0, 7); ctx.fill(); }
    } else if (e.kind === 'resistor') {
      ctx.strokeStyle = '#9aa3b5'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.stroke();
      var gr = ctx.createLinearGradient(0, -11, 0, 11); gr.addColorStop(0, '#f6dfb0'); gr.addColorStop(0.5, '#e3bf80'); gr.addColorStop(1, '#c9a46a');
      ctx.fillStyle = gr; rr(-32, -11, 64, 22, 11); ctx.fill();
      var bd = bandsOf(e.R);
      [[-22, bd[0]], [-12, bd[1]], [-2, bd[2]], [16, '#c9a227']].forEach(function(q){ ctx.fillStyle = q[1]; ctx.fillRect(q[0], -11, 5, 22); });
      if (I * I * e.R > 25) { ctx.fillStyle = 'rgba(255,80,0,' + clamp((I * I * e.R - 25) / 100, 0, 0.5) + ')'; rr(-32, -11, 64, 22, 11); ctx.fill(); }
    } else if (e.kind === 'switch') {
      ctx.fillStyle = '#d9c7a4'; rr(-48, 4, 96, 10, 5); ctx.fill();
      [[-34, 0], [34, 0]].forEach(function(p){ ctx.fillStyle = '#c8743f'; ctx.strokeStyle = '#7a3f1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, 7); ctx.fill(); ctx.stroke(); });
      ctx.save(); ctx.translate(-34, 0); ctx.rotate(e.closed ? 0 : -0.5); copperLine(0, 0, 66, 0, 7); ctx.fillStyle = '#4a2a10'; ctx.beginPath(); ctx.arc(60, -8, 5, 0, 7); ctx.fill(); ctx.restore();
      copperLine(-50, 0, -34, 0, 6); copperLine(34, 0, 50, 0, 6);
    } else if (e.kind === 'ammeter' || e.kind === 'voltmeter') {
      ctx.strokeStyle = '#2f3a55'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-45, 0); ctx.lineTo(-22, 0); ctx.moveTo(22, 0); ctx.lineTo(45, 0); ctx.stroke();
      ctx.fillStyle = e.kind === 'ammeter' ? '#fff6d6' : '#e6f4ff'; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.rotate(-s.ang); ctx.fillStyle = '#2f3a55'; ctx.font = '800 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(e.kind === 'ammeter' ? 'A' : 'V', 0, 6); ctx.restore();
    }
    ctx.restore();
    // số đo nổi
    if (sol && (e.kind === 'ammeter' || e.kind === 'voltmeter' || (showVals && e.kind !== 'wire'))) {
      var mx = (s.a.x + s.b.x) / 2, my = (s.a.y + s.b.y) / 2, nx = -Math.sin(s.ang), ny = Math.cos(s.ang), off = e.kind === 'bulb' ? 0 : 30;
      var txt = e.kind === 'ammeter' ? fmt(Math.abs(sol.I[e.id]), 2) + ' A' : e.kind === 'voltmeter' ? fmt(Math.abs(sol.v[e.a] - sol.v[e.b]), 2) + ' V' : e.kind === 'battery' ? '' : e.kind === 'switch' ? (e.closed ? 'đóng' : 'mở') : fmt(e.R, 1) + ' Ω';
      if (txt) {
        var tx = mx + nx * off, ty = my + ny * off + (e.kind === 'bulb' ? 22 : 4);
        ctx.font = (e.kind === 'ammeter' || e.kind === 'voltmeter' ? '800 13px' : '700 12px') + ' "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center';
        var w = ctx.measureText(txt).width + 12;
        ctx.fillStyle = e.kind === 'ammeter' || e.kind === 'voltmeter' ? '#1d2747' : 'rgba(255,255,255,.88)'; rr(tx - w / 2, ty - 13, w, 19, 6); ctx.fill();
        ctx.fillStyle = e.kind === 'ammeter' || e.kind === 'voltmeter' ? '#7CFFB2' : '#1d2747'; ctx.fillText(txt, tx, ty + 1); ctx.textAlign = 'left';
      }
    }
  }
  function rr(x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function current(e, s, tt){
    if (!sol || !showCur) return;
    var I = sol.I[e.id] || 0; if (Math.abs(I) < 1e-4) return;
    var dir = e.kind === 'battery' ? 1 : 1, spd = clamp(Math.abs(I) * 70, 15, 260) * (I > 0 ? 1 : -1) * dir;
    var step = 22, off = ((tt * spd) % step + step) % step;
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.strokeStyle = 'rgba(30,60,160,.8)'; ctx.lineWidth = 1.2;
    for (var d = off; d < s.L; d += step) {
      var x = s.a.x + Math.cos(s.ang) * d, y = s.a.y + Math.sin(s.ang) * d;
      ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); ctx.stroke();
    }
  }
  function draw(){
    if (!ctx) return;
    var tt = (performance.now() - t0) / 1000;
    var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1f4e8c'); bg.addColorStop(1, '#173a6b');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; for (var gx = 20; gx < W; gx += 24) for (var gy = 20; gy < H; gy += 24) ctx.fillRect(gx, gy, 2, 2);
    // thùng rác
    ctx.fillStyle = drag && drag.overTrash ? 'rgba(229,72,77,.9)' : 'rgba(255,255,255,.12)'; rr(W - 70, H - 70, 56, 56, 14); ctx.fill();
    ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🗑️', W - 42, H - 32); ctx.textAlign = 'left';
    E.forEach(function(e){ var s = seg(e); if (e.kind === 'wire') { body(e, s); } });
    E.forEach(function(e){ var s = seg(e); if (e.kind !== 'wire') body(e, s); });
    E.forEach(function(e){ current(e, seg(e), tt); });
    // đầu nối
    V.forEach(function(v){
      var d = deg(v.id), hl = selV === v.id || (drag && drag.snap === v.id);
      ctx.fillStyle = d > 1 ? '#f0c08f' : 'rgba(255,255,255,.25)'; ctx.strokeStyle = hl ? '#ffd60a' : d > 1 ? '#7a3f1a' : 'rgba(255,255,255,.85)'; ctx.lineWidth = hl ? 3 : 2;
      if (d === 1) ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.arc(v.x, v.y, hl ? 10 : 7, 0, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    });
    if (sel) { var s2 = seg(sel); ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); var mx = (s2.a.x + s2.b.x) / 2, my = (s2.a.y + s2.b.y) / 2; ctx.arc(mx, my, Math.max(30, s2.L / 2 + 8), 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    if (!E.length) { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '600 16px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center'; ctx.fillText('👈 Kéo linh kiện từ hộp đồ nghề vào đây', W / 2, H / 2 - 10); ctx.font = '13px "Be Vietnam Pro",sans-serif'; ctx.fillText('Kéo đầu nối (vòng tròn) lại gần nhau để nối mạch', W / 2, H / 2 + 16); ctx.textAlign = 'left'; }
  }

  /* ---------- Tương tác ---------- */
  function pos(e){ var r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height }; }
  function hitV(p){ var best = null, bd = 13 / Math.min(1, VS); V.forEach(function(v){ var d = Math.hypot(v.x - p.x, v.y - p.y); if (d < bd) { bd = d; best = v; } }); return best; }
  function hitE(p){
    var best = null, bd = 16 / Math.min(1, VS);
    E.forEach(function(e){ var s = seg(e), dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, l2 = dx * dx + dy * dy || 1, t = clamp(((p.x - s.a.x) * dx + (p.y - s.a.y) * dy) / l2, 0, 1), d = Math.hypot(p.x - (s.a.x + t * dx), p.y - (s.a.y + t * dy)); if (e.kind === 'bulb') { var mx = (s.a.x + s.b.x) / 2, my = (s.a.y + s.b.y) / 2; d = Math.min(d, Math.hypot(p.x - (mx + Math.sin(s.ang) * 36), p.y - (my - Math.cos(s.ang) * 36)) - 14); } if (d < bd) { bd = d; best = e; } });
    return best;
  }
  function inTrash(p){ return p.x > W - 74 && p.y > H - 74; }
  function down(ev){
    var p = pos(ev), v = hitV(p);
    if (v) { drag = { type: 'v', v: v, sx: p.x, sy: p.y, moved: false }; selV = v.id; sel = null; }
    else { var e = hitE(p); if (e) { drag = { type: 'e', e: e, sx: p.x, sy: p.y, lx: p.x, ly: p.y, moved: false }; sel = e; selV = null; } else { sel = null; selV = null; } }
    panel(); ev.preventDefault();
  }
  function move(ev){
    if (!drag) return;
    var p = pos(ev);
    if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 4) drag.moved = true;
    if (drag.type === 'v') {
      drag.v.x = clamp(p.x, 8, W - 8); drag.v.y = clamp(p.y, 8, H - 8);
      var tgt = null, bd = 18; V.forEach(function(o){ if (o === drag.v) return; var d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd && !E.some(function(e){ return (e.a === o.id && e.b === drag.v.id) || (e.b === o.id && e.a === drag.v.id); })) { bd = d; tgt = o; } });
      drag.snap = tgt ? tgt.id : null;
    } else {
      var dx = p.x - drag.lx, dy = p.y - drag.ly; drag.lx = p.x; drag.ly = p.y;
      var a = vById(drag.e.a), b = vById(drag.e.b);
      [a, b].forEach(function(v){ v.x += dx; v.y += dy; });
      // nếu đầu nối đang nối với linh kiện khác thì tách ra khi kéo cả thân (giống PhET)
      drag.overTrash = inTrash(p);
    }
    solve(); ev.preventDefault();
  }
  function up(ev){
    if (!drag) return;
    var d = drag; drag = null;
    if (d.type === 'v' && d.snap) {
      var keep = vById(d.snap), gone = d.v;
      E.forEach(function(e){ if (e.a === gone.id) e.a = keep.id; if (e.b === gone.id) e.b = keep.id; });
      V = V.filter(function(v){ return v !== gone; }); selV = keep.id;
      LV.track('cck_connect');
    }
    if (d.type === 'e') {
      var ca = vById(d.e.a), cb = vById(d.e.b), mcx = ca && cb ? (ca.x + cb.x) / 2 : 0, mcy = ca && cb ? (ca.y + cb.y) / 2 : 0;
      if (d.overTrash || mcx < -10 || mcx > W + 10 || mcy < -10 || mcy > H + 10) { removeE(d.e); }
      else if (!d.moved && d.e.kind === 'switch') { d.e.closed = !d.e.closed; LV.toast(d.e.closed ? '🔌 Đóng công tắc' : '⭕ Mở công tắc'); }
      else if (d.moved) {
        // tự hút đầu nối của linh kiện vừa kéo vào đầu nối gần đó
        [d.e.a, d.e.b].forEach(function(id){ var v = vById(id); if (!v || deg(id) > 1) return; var t = null, bd = 18; V.forEach(function(o){ if (o.id === d.e.a || o.id === d.e.b) return; var dd = Math.hypot(o.x - v.x, o.y - v.y); if (dd < bd) { bd = dd; t = o; } }); if (t) { E.forEach(function(e){ if (e.a === id) e.a = t.id; if (e.b === id) e.b = t.id; }); V = V.filter(function(x){ return x !== v; }); } });
      }
    }
    solve(); panel(); save(); checkGoals();
  }
  function removeE(e){ E = E.filter(function(x){ return x !== e; }); if (sel === e) sel = null; cleanup(); solve(); panel(); save(); }
  function splitV(id){
    var es = E.filter(function(e){ return e.a === id || e.b === id; }); if (es.length < 2) return;
    var v = vById(id);
    es.slice(1).forEach(function(e, i){ var ang = (i + 1) * 0.9, nv = vtx(v.x + Math.cos(ang) * 22, v.y + Math.sin(ang) * 22); if (e.a === id) e.a = nv.id; else e.b = nv.id; });
    solve(); panel(); save();
  }

  /* ---------- Bảng thuộc tính ---------- */
  function panel(){
    var box = $('cck-prop'); if (!box) return;
    if (sel && E.indexOf(sel) >= 0) {
      var e = sel, I = sol ? Math.abs(sol.I[e.id] || 0) : 0, U = sol ? Math.abs(sol.v[e.a] - sol.v[e.b]) : 0, P = e.kind === 'battery' ? I * e.V : U * I;
      var h = '<div class="cp-head"><span class="cp-ico">' + ICON[e.kind] + '</span><b>' + KINDS[e.kind].n + '</b></div>';
      if (e.kind === 'battery') h += '<div class="ctl"><label>Hiệu điện thế <span class="val">' + fmt(e.V, 1) + ' V</span></label><input type="range" id="cp-v" min="0" max="24" step="0.5" value="' + e.V + '"></div>';
      if (e.kind === 'resistor' || e.kind === 'bulb') h += '<div class="ctl"><label>Điện trở <span class="val">' + fmt(e.R, 1) + ' Ω</span></label><input type="range" id="cp-r" min="1" max="100" step="1" value="' + e.R + '"></div>';
      if (e.kind === 'switch') h += '<button class="btn btn-soft small" id="cp-sw">' + (e.closed ? '⭕ Mở công tắc' : '🔌 Đóng công tắc') + '</button>';
      if (e.kind === 'bulb' && e.burnt) h += '<button class="btn btn-soft small" id="cp-fix">💡 Thay bóng mới</button>';
      if (e.kind === 'resistor') { var bd = bandsOf(e.R); h += '<p class="note">Vạch màu: <span class="bands">' + bd.map(function(c){ return '<i style="background:' + c + '"></i>'; }).join('') + '<i style="background:#c9a227"></i></span> (vạch cuối: sai số ±5%)</p>'; }
      h += '<div class="readouts"><div>Cường độ I<b>' + fmt(I, 3) + ' A</b></div><div>Hiệu điện thế U<b>' + fmt(e.kind === 'battery' ? Math.abs(sol ? sol.v[e.b] - sol.v[e.a] : 0) : U, 2) + ' V</b></div><div>Công suất P<b>' + fmt(P, 2) + ' W</b></div><div>' + (e.kind === 'battery' ? 'Nguồn' : 'R') + '<b>' + (e.kind === 'battery' ? 'r trong ≈ ' + RIN + ' Ω' : e.kind === 'wire' || e.kind === 'ammeter' ? '≈ 0 Ω' : e.kind === 'voltmeter' ? 'rất lớn' : e.kind === 'switch' ? (e.closed ? '≈ 0 Ω' : '∞') : fmt(e.R, 1) + ' Ω') + '</b></div></div>';
      h += '<div class="row" style="gap:6px"><button class="btn btn-ghost small" id="cp-rot">⟳ Xoay</button><button class="btn btn-danger small" id="cp-del">🗑 Xóa</button></div>';
      box.innerHTML = h;
      var bind = function(id, fn){ var el = $(id); if (el) el.oninput = el.onclick = fn; };
      if ($('cp-v')) $('cp-v').oninput = function(){ e.V = +this.value; this.previousElementSibling.querySelector('.val').textContent = fmt(e.V, 1) + ' V'; solve(); quick(); };
      if ($('cp-r')) $('cp-r').oninput = function(){ e.R = +this.value; this.previousElementSibling.querySelector('.val').textContent = fmt(e.R, 1) + ' Ω'; solve(); quick(); };
      bind('cp-sw', function(){ e.closed = !e.closed; solve(); panel(); save(); checkGoals(); });
      bind('cp-fix', function(){ e.burnt = false; solve(); panel(); });
      bind('cp-del', function(){ removeE(e); });
      bind('cp-rot', function(){ var s = seg(e), mx = (s.a.x + s.b.x) / 2, my = (s.a.y + s.b.y) / 2, ang = s.ang + Math.PI / 2, L = s.L / 2; [[s.a, -1], [s.b, 1]].forEach(function(q){ if (deg(q[0].id) > 1) splitV(q[0].id); }); var a = vById(e.a), b = vById(e.b); a.x = mx - Math.cos(ang) * L; a.y = my - Math.sin(ang) * L; b.x = mx + Math.cos(ang) * L; b.y = my + Math.sin(ang) * L; solve(); save(); });
    } else if (selV && vById(selV)) {
      var d = deg(selV);
      box.innerHTML = '<div class="cp-head"><span class="cp-ico">🔘</span><b>Điểm nối</b></div><p class="note">Có ' + d + ' linh kiện nối tại đây.' + (sol ? ' Điện thế: <b>' + fmt(sol.v[selV], 2) + ' V</b>' : '') + '</p>' + (d > 1 ? '<button class="btn btn-soft small" id="cp-split">✂️ Tách các linh kiện tại điểm này</button>' : '<p class="note">Kéo điểm này lại gần một điểm nối khác để nối mạch.</p>');
      if ($('cp-split')) $('cp-split').onclick = function(){ splitV(selV); };
    } else {
      box.innerHTML = '<p class="note">👆 Bấm vào một linh kiện để chỉnh số liệu. Bấm vào <b>công tắc</b> để đóng/mở. Kéo linh kiện vào 🗑️ để xóa.</p>';
    }
    quick();
  }
  function quick(){
    var q = $('cck-sum'); if (!q) return;
    var bulbs = E.filter(function(e){ return e.kind === 'bulb'; }), lit = bulbs.filter(function(e){ var I = sol ? Math.abs(sol.I[e.id] || 0) : 0; return !e.burnt && I * I * e.R > 0.2; }).length;
    var bat = E.filter(function(e){ return e.kind === 'battery'; }), Itot = bat.reduce(function(s, e){ return s + Math.abs(sol ? sol.I[e.id] || 0 : 0); }, 0);
    q.innerHTML = '<div>🔋 Nguồn<b>' + bat.length + '</b></div><div>💡 Đèn sáng<b>' + lit + '/' + bulbs.length + '</b></div><div>⚡ Dòng qua pin<b>' + fmt(Itot, 2) + ' A</b></div><div>🧩 Linh kiện<b>' + E.length + '</b></div>';
  }

  /* ---------- Thử thách ---------- */
  var GOALS = [
    { id: 'g1', t: 'Thắp sáng 1 bóng đèn', ok: function(){ return litCount() >= 1; } },
    { id: 'g2', t: 'Hai đèn mắc nối tiếp cùng sáng', ok: function(){ return seriesBulbs(); } },
    { id: 'g3', t: 'Hai đèn mắc song song cùng sáng', ok: function(){ return parallelBulbs(); } },
    { id: 'g4', t: 'Dùng công tắc để tắt / bật đèn', ok: function(){ return E.some(function(e){ return e.kind === 'switch'; }) && litCount() >= 1 && E.some(function(e){ return e.kind === 'switch' && e.closed; }); } },
    { id: 'g5', t: 'Đo cường độ dòng điện bằng ampe kế', ok: function(){ return E.some(function(e){ return e.kind === 'ammeter' && sol && Math.abs(sol.I[e.id]) > 0.01; }); } },
    { id: 'g6', t: 'Đo hiệu điện thế hai đầu đèn bằng vôn kế', ok: function(){ return E.some(function(e){ return e.kind === 'voltmeter' && sol && Math.abs(sol.v[e.a] - sol.v[e.b]) > 0.05; }); } }
  ];
  function litCount(){ return E.filter(function(e){ var I = sol ? Math.abs(sol.I[e.id] || 0) : 0; return e.kind === 'bulb' && !e.burnt && I * I * e.R > 0.2; }).length; }
  function seriesBulbs(){ var b = E.filter(function(e){ return e.kind === 'bulb' && sol && !e.burnt && Math.abs(sol.I[e.id]) > 0.05; }); for (var i = 0; i < b.length; i++) for (var j = i + 1; j < b.length; j++) { var I1 = sol.I[b[i].id], I2 = sol.I[b[j].id]; if (Math.abs(Math.abs(I1) - Math.abs(I2)) < 1e-3 && !share(b[i], b[j], true)) return true; } return false; }
  function parallelBulbs(){ var b = E.filter(function(e){ return e.kind === 'bulb' && sol && !e.burnt && Math.abs(sol.I[e.id]) > 0.05; }); for (var i = 0; i < b.length; i++) for (var j = i + 1; j < b.length; j++) { var U1 = Math.abs(sol.v[b[i].a] - sol.v[b[i].b]), U2 = Math.abs(sol.v[b[j].a] - sol.v[b[j].b]); if (Math.abs(U1 - U2) < 0.02 && share(b[i], b[j], false)) return true; } return false; }
  function share(e1, e2){ var V1 = sol.v; return (Math.abs(V1[e1.a] - V1[e2.a]) < 0.01 && Math.abs(V1[e1.b] - V1[e2.b]) < 0.01) || (Math.abs(V1[e1.a] - V1[e2.b]) < 0.01 && Math.abs(V1[e1.b] - V1[e2.a]) < 0.01); }
  var done = LV.store.get('cck_goals', {});
  function checkGoals(){
    var changed = false;
    GOALS.forEach(function(g){ if (!done[g.id] && g.ok()) { done[g.id] = 1; changed = true; LV.addXP(8, 'Thử thách mạch: ' + g.t); } });
    if (changed) LV.store.set('cck_goals', done);
    var box = $('cck-goals'); if (box) box.innerHTML = GOALS.map(function(g){ return '<li class="' + (done[g.id] ? 'ok' : '') + '">' + (done[g.id] ? '✅' : '⬜') + ' ' + esc(g.t) + '</li>'; }).join('');
  }

  /* ---------- Mạch mẫu ---------- */
  function preset(k){
    V = []; E = []; sel = null; selV = null;
    function link(e1, end1, e2, end2){ var id1 = e1[end1], id2 = e2[end2]; E.forEach(function(e){ if (e.a === id2) e.a = id1; if (e.b === id2) e.b = id1; }); V = V.filter(function(v){ return v.id !== id2; }); }
    var cx = W / 2, cy = H / 2;
    if (k === 'series') {
      var b = addComp('battery', cx, cy + 120), w1 = addComp('wire', cx - 150, cy + 60, Math.PI / 2), l1 = addComp('bulb', cx - 80, cy - 60), l2 = addComp('bulb', cx + 80, cy - 60), w2 = addComp('wire', cx + 150, cy + 60, Math.PI / 2), w3 = addComp('wire', cx, cy - 60);
      setEnds(b, cx - 50, cy + 120, cx + 50, cy + 120); setEnds(w1, cx - 150, cy + 120, cx - 150, cy - 60); setEnds(l1, cx - 150, cy - 60, cx - 40, cy - 60); setEnds(w3, cx - 40, cy - 60, cx + 40, cy - 60); setEnds(l2, cx + 40, cy - 60, cx + 150, cy - 60); setEnds(w2, cx + 150, cy - 60, cx + 150, cy + 120);
      var w4 = addComp('wire', 0, 0), w5 = addComp('wire', 0, 0); setEnds(w4, cx - 150, cy + 120, cx - 50, cy + 120); setEnds(w5, cx + 50, cy + 120, cx + 150, cy + 120);
    } else if (k === 'parallel') {
      var bb = addComp('battery', 0, 0); setEnds(bb, cx - 50, cy + 140, cx + 50, cy + 140);
      var pts = [[cx - 160, cy + 140, cx - 50, cy + 140], [cx + 50, cy + 140, cx + 160, cy + 140], [cx - 160, cy + 140, cx - 160, cy + 20], [cx + 160, cy + 140, cx + 160, cy + 20], [cx - 160, cy + 20, cx - 160, cy - 100], [cx + 160, cy + 20, cx + 160, cy - 100]];
      pts.forEach(function(p){ var w = addComp('wire', 0, 0); setEnds(w, p[0], p[1], p[2], p[3]); });
      var la = addComp('bulb', 0, 0); setEnds(la, cx - 160, cy + 20, cx + 160, cy + 20); KINDS.bulb && null;
      var lb = addComp('bulb', 0, 0); setEnds(lb, cx - 160, cy - 100, cx + 160, cy - 100);
    } else if (k === 'switch') {
      var b3 = addComp('battery', 0, 0); setEnds(b3, cx - 50, cy + 120, cx + 50, cy + 120);
      var s3 = addComp('switch', 0, 0); setEnds(s3, cx - 160, cy - 60, cx - 40, cy - 60);
      var l3 = addComp('bulb', 0, 0); setEnds(l3, cx + 40, cy - 60, cx + 160, cy - 60);
      var a3 = addComp('ammeter', 0, 0); setEnds(a3, cx - 40, cy - 60, cx + 40, cy - 60);
      [[cx - 160, cy + 120, cx - 50, cy + 120], [cx + 50, cy + 120, cx + 160, cy + 120], [cx - 160, cy + 120, cx - 160, cy - 60], [cx + 160, cy + 120, cx + 160, cy - 60]].forEach(function(p){ var w = addComp('wire', 0, 0); setEnds(w, p[0], p[1], p[2], p[3]); });
      var vm = addComp('voltmeter', 0, 0); setEnds(vm, cx + 40, cy - 150, cx + 160, cy - 150); var w6 = addComp('wire', 0, 0); setEnds(w6, cx + 40, cy - 150, cx + 40, cy - 60); var w7 = addComp('wire', 0, 0); setEnds(w7, cx + 160, cy - 150, cx + 160, cy - 60);
    }
    mergeAll(); solve(); panel(); save(); checkGoals();
  }
  function setEnds(e, x1, y1, x2, y2){ var a = vById(e.a), b = vById(e.b); a.x = x1; a.y = y1; b.x = x2; b.y = y2; }
  function mergeAll(){
    for (var i = 0; i < V.length; i++) for (var j = i + 1; j < V.length; j++) {
      var a = V[i], b = V[j];
      if (a && b && Math.hypot(a.x - b.x, a.y - b.y) < 2) { E.forEach(function(e){ if (e.a === b.id) e.a = a.id; if (e.b === b.id) e.b = a.id; }); V.splice(j, 1); j--; }
    }
  }

  /* ---------- Lưu ---------- */
  var st = null;
  function save(){ clearTimeout(st); st = setTimeout(function(){ LV.store.set('cck', { V: V, E: E.map(function(e){ return { id: e.id, kind: e.kind, a: e.a, b: e.b, R: e.R, V: e.V, closed: e.closed }; }), nid: nid }); }, 300); }
  function load(){ var d = LV.store.get('cck', null); if (d && d.E && d.E.length) { V = d.V; E = d.E; nid = d.nid || 1000; return true; } return false; }

  /* ---------- Khung giao diện ---------- */
  function fit(){
    var wrap = cv.parentElement, w = Math.max(320, wrap.getBoundingClientRect().width);
    // bảng mạch có kích thước logic cố định, chỉ thu phóng khi hiển thị → mạch không bị cắt trên điện thoại
    W = w < 640 ? 560 : 820; H = 520;
    var sc = w / W; VS = sc; var cssH = Math.round(H * sc);
    var dpr = window.devicePixelRatio || 1; cv.width = Math.round(w * dpr); cv.height = Math.round(cssH * dpr); cv.style.width = w + 'px'; cv.style.height = cssH + 'px';
    ctx = cv.getContext('2d'); ctx.setTransform(dpr * sc, 0, 0, dpr * sc, 0, 0);
    V.forEach(function(v){ v.x = clamp(v.x, 8, W - 8); v.y = clamp(v.y, 8, H - 8); });
  }
  function init(){
    var root = $('cck-root'); if (!root) return;
    root.innerHTML = '<div class="cck-wrap"><div class="cck-box" id="cck-box">' + ORDER.map(function(k){ return '<button class="cck-item" data-k="' + k + '" title="Kéo vào bảng mạch">' + ICON[k] + '<span>' + KINDS[k].n + '</span></button>'; }).join('') + '</div>' +
      '<div class="cck-board"><canvas id="cck-cv"></canvas><div class="cck-bar"><label><input type="checkbox" id="cck-cur" checked> Hiện dòng điện</label><label><input type="checkbox" id="cck-val" checked> Hiện số liệu</label><span class="spacer"></span><select id="cck-pre"><option value="">📂 Mạch mẫu…</option><option value="series">Hai đèn nối tiếp</option><option value="parallel">Hai đèn song song</option><option value="switch">Công tắc + ampe kế + vôn kế</option></select><button class="btn btn-ghost small" id="cck-clear">🧹 Xóa hết</button></div></div>' +
      '<div class="cck-side"><div class="panel-title" style="margin:0">🔍 Thuộc tính</div><div id="cck-prop"></div><div class="readouts cck-sum" id="cck-sum"></div><div class="panel-title" style="margin:6px 0 0">🏆 Thử thách</div><ul class="cck-goals" id="cck-goals"></ul><p class="note">💡 Dòng điện (chấm trắng) chạy từ cực <b>+</b> qua mạch ngoài về cực <b>−</b> của pin. Đèn sáng càng mạnh khi công suất P = I²R càng lớn.</p></div></div>';
    cv = $('cck-cv'); fit();
    if (!load()) preset('switch');
    solve();
    cv.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    cv.style.touchAction = 'none';
    // kéo từ hộp đồ nghề
    root.querySelectorAll('.cck-item').forEach(function(b){
      b.addEventListener('pointerdown', function(ev){
        ev.preventDefault();
        var k = b.getAttribute('data-k'), r = cv.getBoundingClientRect();
        var e = addComp(k, W * 0.5, H * 0.5);
        sel = e; selV = null;
        drag = { type: 'e', e: e, sx: -99, sy: -99, lx: W * 0.5, ly: H * 0.5, moved: true, fromBox: true };
        var p = { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
        if (p.x < 0 || p.x > W) { p.x = 90; p.y = clamp(p.y, 40, H - 40); }
        move({ clientX: r.left + p.x * r.width / W, clientY: r.top + p.y * r.height / H, preventDefault: function(){} });
        LV.track('cck_add', { k: k });
      });
    });
    $('cck-cur').onchange = function(){ showCur = this.checked; };
    $('cck-val').onchange = function(){ showVals = this.checked; };
    $('cck-pre').onchange = function(){ if (this.value) preset(this.value); this.value = ''; };
    $('cck-clear').onclick = function(){ if (!E.length || confirm('Xóa toàn bộ mạch?')) { V = []; E = []; sel = null; selV = null; solve(); panel(); save(); } };
    panel(); checkGoals();
    (function tick(){ if (LV.currentMod() === 'circuit' && !$('cck-root').hidden) draw(); requestAnimationFrame(tick); })();
    document.addEventListener('lvresize', function(){ if (!$('cck-root').hidden) fit(); });
    document.addEventListener('modshow', function(e){ if (e.detail === 'circuit') setTimeout(fit, 30); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.LVCCK = { fit: function(){ if (cv) fit(); }, preset: preset, _E: function(){ return E; }, _sol: function(){ return sol; }, _solve: solve };
})();
