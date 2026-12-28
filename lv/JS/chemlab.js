/* =========================================================
   Phòng pha chế hóa chất — kéo lọ hóa chất rót vào cốc thủy tinh
   - Mô hình ion đơn giản (mmol): trung hòa, kết tủa, khí, kim loại đẩy kim loại
   - Màu dung dịch, chất chỉ thị, kết tủa lắng, bọt khí, nhiệt độ, pH
   - Sổ tay khám phá 18 phản ứng + cảnh báo an toàn
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, fmt = LV.fmt, esc = LV.esc;
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

  /* ---------- Hóa chất trên kệ ---------- */
  // per: mmol mỗi mL; col: màu chất lỏng trong lọ
  var CHEM = [
    { id: 'hcl', n: 'HCl 1M', f: 'HCl', per: { H: 1, Cl: 1 }, col: '#e8f3ff', cap: '#e5484d', haz: 'Ăn mòn' },
    { id: 'h2so4', n: 'H₂SO₄ loãng', f: 'H₂SO₄ 0,5M', per: { H: 1, SO4: 0.5 }, col: '#eef6ff', cap: '#e5484d', haz: 'Ăn mòn' },
    { id: 'conc', n: 'H₂SO₄ đặc', f: '98%', per: { conc: 1 }, col: '#fbf7e6', cap: '#7a1d1d', haz: 'Rất nguy hiểm' },
    { id: 'naoh', n: 'NaOH 1M', f: 'NaOH', per: { Na: 1, OH: 1 }, col: '#f4f4ff', cap: '#2f6bff', haz: 'Ăn mòn' },
    { id: 'cuso4', n: 'CuSO₄', f: '0,5M', per: { Cu: 0.5, SO4: 0.5 }, col: '#3d8fe0', cap: '#1d5fa8' },
    { id: 'fecl3', n: 'FeCl₃', f: '0,5M', per: { Fe3: 0.5, Cl: 1.5 }, col: '#c9802a', cap: '#8a4a12' },
    { id: 'bacl2', n: 'BaCl₂', f: '0,5M', per: { Ba: 0.5, Cl: 1 }, col: '#f2f6fb', cap: '#8b5cf6', haz: 'Độc' },
    { id: 'agno3', n: 'AgNO₃', f: '0,1M', per: { Ag: 0.1, NO3: 0.1 }, col: '#f6f6f6', cap: '#3b3b3b' },
    { id: 'nacl', n: 'NaCl', f: '1M', per: { Na: 1, Cl: 1 }, col: '#f4f9ff', cap: '#9aa4c8' },
    { id: 'na2co3', n: 'Na₂CO₃', f: '0,5M', per: { Na: 1, CO3: 0.5 }, col: '#f4f9ff', cap: '#10a874' },
    { id: 'pp', n: 'Phenolph.', full: 'Phenolphtalein', f: 'chỉ thị', per: { pp: 1 }, col: '#ffffff', cap: '#e33f8a', drop: true },
    { id: 'ui', n: 'Chỉ thị', full: 'Chỉ thị vạn năng', f: 'đổi màu theo pH', per: { ui: 1 }, col: '#4caf50', cap: '#22a861', drop: true },
    { id: 'h2o', n: 'Nước cất', f: 'H₂O', per: {}, col: '#e6f4ff', cap: '#4cb3f0' }
  ];
  var SOLID = [
    { id: 'Fe', n: 'Đinh sắt', f: 'Fe', mmol: 50, col: '#8a8f99' },
    { id: 'Zn', n: 'Viên kẽm', f: 'Zn', mmol: 30, col: '#b9c2cc' },
    { id: 'Mg', n: 'Băng magie', f: 'Mg', mmol: 20, col: '#d9dde3' },
    { id: 'CaCO3', n: 'Đá vôi', f: 'CaCO₃', mmol: 30, col: '#ece6d6' },
    { id: 'Cu', n: 'Dây đồng', f: 'Cu', mmol: 30, col: '#c8743f' },
    { id: 'sugar', n: 'Đường', f: 'C₁₂H₂₂O₁₁', mmol: 30, col: '#ffffff' }
  ];
  var PPT = {
    CuOH2: { n: 'Cu(OH)₂', col: '#3b8fd9' }, FeOH3: { n: 'Fe(OH)₃', col: '#8b3a1a' }, FeOH2: { n: 'Fe(OH)₂', col: '#a9cfa6' },
    ZnOH2: { n: 'Zn(OH)₂', col: '#f4f4f4' }, MgOH2: { n: 'Mg(OH)₂', col: '#f4f4f4' }, BaSO4: { n: 'BaSO₄', col: '#ffffff' },
    AgCl: { n: 'AgCl', col: '#ececec' }, BaCO3: { n: 'BaCO₃', col: '#fafafa' }, CaCO3p: { n: 'CaCO₃', col: '#f7f4ea' },
    CuCO3: { n: 'CuCO₃', col: '#4fb3a0' }, Ag2O: { n: 'Ag₂O', col: '#3a2a1a' }, CuO: { n: 'CuO', col: '#151515' }
  };
  var ION_N = { H: 'H⁺', OH: 'OH⁻', Na: 'Na⁺', Cl: 'Cl⁻', SO4: 'SO₄²⁻', Cu: 'Cu²⁺', Ba: 'Ba²⁺', Ag: 'Ag⁺', NO3: 'NO₃⁻', CO3: 'CO₃²⁻', Fe3: 'Fe³⁺', Fe2: 'Fe²⁺', Zn2: 'Zn²⁺', Mg2: 'Mg²⁺', Ca2: 'Ca²⁺' };

  var RX = [
    ['neu', 'Trung hòa axit – bazơ', 'HCl + NaOH → NaCl + H₂O', 'Dung dịch ấm lên. Có phenolphtalein: màu hồng biến mất khi axit dư.'],
    ['cuoh', 'Tạo kết tủa đồng(II) hiđroxit', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'Kết tủa xanh lam.'],
    ['feoh3', 'Tạo kết tủa sắt(III) hiđroxit', 'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl', 'Kết tủa nâu đỏ.'],
    ['baso4', 'Nhận biết gốc sunfat', 'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl', 'Kết tủa trắng, không tan trong axit.'],
    ['agcl', 'Nhận biết gốc clorua', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃', 'Kết tủa trắng.'],
    ['co2', 'Muối cacbonat + axit', 'Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O', 'Sủi bọt khí CO₂.'],
    ['caco3', 'Đá vôi tan trong axit', 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O', 'Đá vôi tan dần, sủi bọt.'],
    ['mg', 'Magie + axit', 'Mg + 2HCl → MgCl₂ + H₂↑', 'Sủi bọt mạnh, cốc nóng lên.'],
    ['zn', 'Kẽm + axit', 'Zn + 2HCl → ZnCl₂ + H₂↑', 'Sủi bọt khí hiđro.'],
    ['fe', 'Sắt + axit', 'Fe + 2HCl → FeCl₂ + H₂↑', 'Bọt khí chậm, dung dịch lục nhạt.'],
    ['fecu', 'Sắt đẩy đồng', 'Fe + CuSO₄ → FeSO₄ + Cu', 'Lớp đồng đỏ bám lên đinh sắt, màu xanh nhạt dần.'],
    ['cuag', 'Đồng đẩy bạc', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag', 'Bạc trắng xám bám lên dây đồng, dung dịch hóa xanh.'],
    ['cuo', 'Nhiệt phân Cu(OH)₂', 'Cu(OH)₂ —t°→ CuO + H₂O', 'Kết tủa xanh lam hóa đen khi đun nóng.'],
    ['dis', 'Hòa tan kết tủa bằng axit', 'Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O', 'Kết tủa tan, dung dịch trong trở lại.'],
    ['sugar', 'Than hóa đường bằng H₂SO₄ đặc', 'C₁₂H₂₂O₁₁ —H₂SO₄ đặc→ 12C + 11H₂O', 'Đường hóa đen, cột than xốp dâng lên, bốc hơi nóng.'],
    ['dilute', 'Pha loãng axit đặc đúng cách', 'Rót từ từ H₂SO₄ đặc vào nước', 'Dung dịch nóng lên rất mạnh nhưng an toàn.'],
    ['baco3', 'Bari cacbonat', 'BaCl₂ + Na₂CO₃ → BaCO₃↓ + 2NaCl', 'Kết tủa trắng.'],
    ['cuno', 'Đồng không tác dụng với HCl', 'Cu + HCl ✗', 'Đồng đứng sau H trong dãy hoạt động hóa học.']
  ];
  var found = LV.store.get('chem_found', {});
  function discover(id){
    if (found[id]) return;
    found[id] = Date.now(); LV.store.set('chem_found', found);
    var r = RX.filter(function(x){ return x[0] === id; })[0];
    LV.addXP(6, 'Phản ứng mới');
    LV.toast('🔬 Khám phá: ' + r[1], 'ok');
    LV.track('chem_rx', { rx: id });
    book();
  }

  /* ---------- Cốc thủy tinh ---------- */
  function newBeaker(i){ return { i: i, vol: 0, sp: {}, sol: {}, ppt: {}, cuDep: 0, agDep: 0, carbon: 0, T: 25, heat: false, gas: 0, gasN: '', cloud: 0, conc: 0, steam: 0, splash: 0, parts: [], bub: [] }; }
  var B = [newBeaker(0), newBeaker(1), newBeaker(2)], selB = 0;
  var cv, ctx, W = 900, H = 560, carry = null, hoverB = -1, t0 = performance.now(), lastT = performance.now();

  function g(b, k){ return b.sp[k] || 0; }
  function add(b, k, v){ b.sp[k] = Math.max(0, (b.sp[k] || 0) + v); }
  function waterVol(b){ return Math.max(1, b.vol); }
  function heatUp(b, joule){ b.T += joule / (waterVol(b) * 4.18); }

  function pourLiquid(b, c, mL){
    if (b.vol + mL > 250) { mL = Math.max(0, 250 - b.vol); if (!b.full) { b.full = true; LV.toast('⚠️ Cốc đã đầy (250 mL)!'); } }
    if (mL <= 0) return;
    if (c.id === 'conc') {
      var aq = b.vol - b.conc;
      b.conc += mL; b.vol += mL;
      if (aq > 5 && aq > b.conc * 2) { dilute(b, b.conc); discover('dilute'); }
      return;
    }
    if (b.conc > 0 && c.id !== 'pp' && c.id !== 'ui') {
      // đổ nước/dung dịch VÀO axit đặc → bắn tung tóe
      if (b.conc > (b.vol - b.conc)) { b.splash = 1.5; danger(); }
    }
    b.vol += mL;
    for (var k in c.per) add(b, k, c.per[k] * mL);
    if (b.conc > 0 && b.vol - b.conc > b.conc * 0.5) dilute(b, b.conc);
  }
  function dilute(b, mL){ add(b, 'H', mL * 36.8); add(b, 'SO4', mL * 18.4); heatUp(b, mL * 18.4 * 95); b.conc = 0; }
  var dangerShown = 0;
  function danger(){
    if (Date.now() - dangerShown < 8000) return; dangerShown = Date.now();
    LV.toast('🚨 NGUY HIỂM: không đổ nước vào axit đặc!', 'bad');
    var bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal"><div style="font-size:44px">🥽⚠️</div><h3>Bạn vừa đổ nước vào axit sunfuric đặc!</h3><p>Axit đặc tỏa nhiệt cực mạnh khi gặp nước. Nước nhẹ hơn nổi lên trên, sôi tức thì và làm <b>axit bắn tung tóe</b> — có thể gây bỏng nặng, mù mắt.</p><p>✅ Quy tắc an toàn: <b>“Rót từ từ AXIT vào NƯỚC, không làm ngược lại”</b>, vừa rót vừa khuấy, luôn đeo kính và găng tay.</p><div class="row" style="justify-content:flex-end"><button class="btn btn-primary">Đã hiểu</button></div></div>';
    LV_HOST().appendChild(bg); bg.querySelector('button').onclick = function(){ bg.remove(); };
  }
  function dropSolid(b, s){
    if (s.id === 'sugar') b.sol.sugar = (b.sol.sugar || 0) + s.mmol;
    else b.sol[s.id] = (b.sol[s.id] || 0) + s.mmol;
    b.parts.push({ x: (Math.random() - 0.5) * 30, y: -90, vy: 0, k: s.id, done: false });
    if (s.id === 'Cu' && g(b, 'H') > 1 && !g(b, 'Ag') && !g(b, 'NO3')) setTimeout(function(){ if (b.sol.Cu > 0 && g(b, 'H') > 1) discover('cuno'); }, 1500);
  }
  function pourBeaker(from, to, mL){
    if (from.vol <= 0.01) return;
    mL = Math.min(mL, from.vol, 250 - to.vol); if (mL <= 0) return;
    var f = mL / from.vol;
    for (var k in from.sp) { var d = from.sp[k] * f; from.sp[k] -= d; add(to, k, d); }
    for (var p in from.ppt) { var d2 = from.ppt[p] * f; from.ppt[p] -= d2; to.ppt[p] = (to.ppt[p] || 0) + d2; }
    var cd = from.conc * f; from.conc -= cd;
    to.T = (to.T * to.vol + from.T * mL) / (to.vol + mL);
    if (cd > 0) { var aq = to.vol - to.conc; to.conc += cd; to.vol += mL; from.vol -= mL; if (aq > to.conc * 2) { dilute(to, to.conc); discover('dilute'); } return; }
    if (to.conc > 0 && to.conc > to.vol - to.conc) { to.splash = 1.5; danger(); }
    to.vol += mL; from.vol -= mL;
  }

  /* ---------- Phản ứng ---------- */
  function react(b, dt){
    if (b.vol <= 0.01) { b.gas = Math.max(0, b.gas - dt); return; }
    var n;
    // trung hòa
    n = Math.min(g(b, 'H'), g(b, 'OH')); if (n > 1e-6) { add(b, 'H', -n); add(b, 'OH', -n); heatUp(b, n * 57); if (n > 0.5) discover('neu'); }
    // hòa tan kết tủa bằng axit
    [['CuOH2', 'Cu', 2], ['FeOH3', 'Fe3', 3], ['FeOH2', 'Fe2', 2], ['ZnOH2', 'Zn2', 2], ['MgOH2', 'Mg2', 2], ['CuO', 'Cu', 2]].forEach(function(r){
      var p = b.ppt[r[0]] || 0; if (p > 1e-6 && g(b, 'H') > 1e-6) { var m = Math.min(p, g(b, 'H') / r[2], (0.5 + p) * dt * 2); b.ppt[r[0]] -= m; add(b, r[1], m); add(b, 'H', -m * r[2]); if (r[0] === 'CuOH2' && m > 0.2) discover('dis'); }
    });
    [['BaCO3', 'Ba'], ['CaCO3p', 'Ca2'], ['CuCO3', 'Cu']].forEach(function(r){ var p = b.ppt[r[0]] || 0; if (p > 1e-6 && g(b, 'H') > 1e-6) { var m = Math.min(p, g(b, 'H') / 2, (0.5 + p) * dt * 2); b.ppt[r[0]] -= m; add(b, r[1], m); add(b, 'H', -2 * m); gas(b, m, 'CO₂'); } });
    // kết tủa (gần như tức thời)
    function ppt(ion, k, other, ratio, name, rx){ var m = Math.min(g(b, ion), g(b, other) / ratio); if (m > 1e-6) { add(b, ion, -m); add(b, other, -m * ratio); b.ppt[name] = (b.ppt[name] || 0) + m; b.cloud = Math.min(1, b.cloud + m / 5); spawnPpt(b, name, m); if (rx && m > 0.05) discover(rx); } }
    ppt('Cu', 0, 'OH', 2, 'CuOH2', 'cuoh'); ppt('Fe3', 0, 'OH', 3, 'FeOH3', 'feoh3'); ppt('Fe2', 0, 'OH', 2, 'FeOH2'); ppt('Zn2', 0, 'OH', 2, 'ZnOH2'); ppt('Mg2', 0, 'OH', 2, 'MgOH2'); ppt('Ag', 0, 'OH', 1, 'Ag2O');
    ppt('Ba', 0, 'SO4', 1, 'BaSO4', 'baso4'); ppt('Ag', 0, 'Cl', 1, 'AgCl', 'agcl');
    if (g(b, 'H') < 1e-6) { ppt('Ba', 0, 'CO3', 1, 'BaCO3', 'baco3'); ppt('Ca2', 0, 'CO3', 1, 'CaCO3p'); ppt('Cu', 0, 'CO3', 1, 'CuCO3'); }
    // cacbonat + axit
    n = Math.min(g(b, 'CO3'), g(b, 'H') / 2); if (n > 1e-6) { add(b, 'CO3', -n); add(b, 'H', -2 * n); gas(b, n, 'CO₂'); if (n > 0.1) discover('co2'); }
    // kim loại & đá vôi trong axit
    var hc = g(b, 'H') / waterVol(b);
    [['Mg', 'Mg2', 3.5, 'mg', 'H₂', 467], ['Zn', 'Zn2', 1.4, 'zn', 'H₂', 150], ['Fe', 'Fe2', 0.5, 'fe', 'H₂', 90], ['CaCO3', 'Ca2', 1.8, 'caco3', 'CO₂', 15]].forEach(function(r){
      var s = b.sol[r[0]] || 0; if (s <= 0 || g(b, 'H') < 1e-6) return;
      var m = Math.min(s, g(b, 'H') / 2, r[2] * dt * clamp(hc * 2, 0.05, 2) * (b.T > 50 ? 2 : 1));
      b.sol[r[0]] -= m; add(b, r[1], m); add(b, 'H', -2 * m); gas(b, m, r[4]); heatUp(b, m * r[5]); if (m > 0) b['acc' + r[0]] = (b['acc' + r[0]] || 0) + m; if ((b['acc' + r[0]] || 0) > 1) discover(r[3]);
    });
    // kim loại đẩy kim loại
    [['Mg', 'Mg2', 2], ['Zn', 'Zn2', 1.2], ['Fe', 'Fe2', 0.7]].forEach(function(r){
      var s = b.sol[r[0]] || 0; if (s <= 0 || g(b, 'Cu') < 1e-6) return;
      var m = Math.min(s, g(b, 'Cu'), r[2] * dt);
      b.sol[r[0]] -= m; add(b, r[1], m); add(b, 'Cu', -m); b.cuDep += m; if (r[0] === 'Fe' && b.cuDep > 0.6) discover('fecu');
    });
    if ((b.sol.Cu || 0) > 0 && g(b, 'Ag') > 1e-6) { var m2 = Math.min(b.sol.Cu, g(b, 'Ag') / 2, 0.25 * dt); b.sol.Cu -= m2; add(b, 'Cu', m2); add(b, 'Ag', -2 * m2); b.agDep += 2 * m2; if (b.agDep > 0.3) discover('cuag'); }
    // đường + axit đặc
    if ((b.sol.sugar || 0) > 0 && b.conc > 3) { var m3 = Math.min(b.sol.sugar, 4 * dt); b.sol.sugar -= m3; b.carbon += m3; b.steam = 1.5; heatUp(b, m3 * 900); if (b.carbon > 3) discover('sugar'); }
    // đun nóng / nguội
    if (b.heat) { b.T += 6 * dt * (60 / Math.max(20, b.vol)); if (b.T >= 100) { b.T = 100; b.vol = Math.max(0, b.vol - 0.6 * dt); b.steam = 1; } }
    else b.T += (25 - b.T) * dt * 0.03;
    if (b.T > 75 && (b.ppt.CuOH2 || 0) > 1e-6) { var m4 = Math.min(b.ppt.CuOH2, 0.5 * dt); b.ppt.CuOH2 -= m4; b.ppt.CuO = (b.ppt.CuO || 0) + m4; if (b.ppt.CuO > 0.3) discover('cuo'); }
    b.gas = Math.max(0, b.gas - dt * 0.6); b.cloud = Math.max(0, b.cloud - dt * 0.25); b.steam = Math.max(0, b.steam - dt * 0.5); b.splash = Math.max(0, b.splash - dt);
  }
  function gas(b, m, name){ b.gas = Math.min(3, b.gas + m * 2 + 0.3); b.gasN = name; }
  function spawnPpt(b, name, m){ var k = Math.min(25, Math.ceil(m * 3)); for (var i = 0; i < k; i++) b.bub.push({ x: (Math.random() - 0.5) * 90, y: -Math.random() * Math.max(20, b.vol * 0.5), vy: 5 + Math.random() * 15, ppt: name, life: 6 }); }
  function pH(b){
    if (b.vol <= 0.01) return null;
    if (b.conc > 0 && b.conc >= b.vol - b.conc) return 0;
    var V = b.vol, h = g(b, 'H') / V, oh = g(b, 'OH') / V;
    if (h > 1e-7) return clamp(-Math.log10(h), 0, 14);
    if (oh > 1e-7) return clamp(14 + Math.log10(oh), 0, 14);
    if (g(b, 'CO3') > 1e-6) return clamp(14 + Math.log10(Math.sqrt(2.1e-4 * g(b, 'CO3') / V)), 7, 14);
    if (g(b, 'Fe3') > 1e-6) return 2.2;
    if (g(b, 'Cu') > 1e-6) return 4.5;
    return 7;
  }
  var UI_COL = [[0, [220, 30, 40]], [3, [240, 120, 30]], [5, [235, 210, 40]], [7, [60, 170, 70]], [9, [30, 140, 160]], [11, [40, 70, 200]], [14, [110, 40, 150]]];
  function uiColor(p){ for (var i = 0; i < UI_COL.length - 1; i++) { var a = UI_COL[i], c = UI_COL[i + 1]; if (p <= c[0]) { var t = (p - a[0]) / (c[0] - a[0]); return a[1].map(function(v, k){ return Math.round(v + (c[1][k] - v) * t); }); } } return UI_COL[UI_COL.length - 1][1]; }
  function liquidColor(b){
    var c = [215, 235, 255], a = 0.28, V = Math.max(1, b.vol), p = pH(b);
    function mix(rgb, w){ w = clamp(w, 0, 1); c = c.map(function(v, k){ return v + (rgb[k] - v) * w; }); a = Math.max(a, 0.3 + w * 0.55); }
    if (b.conc > 0) mix([250, 245, 220], 0.3);
    if (g(b, 'Cu') > 0) mix([40, 130, 225], g(b, 'Cu') / V / 0.25);
    if (g(b, 'Fe3') > 0) mix([200, 120, 30], g(b, 'Fe3') / V / 0.2);
    if (g(b, 'Fe2') > 0) mix([170, 220, 160], g(b, 'Fe2') / V / 0.3);
    if (g(b, 'ui') > 0 && p != null) mix(uiColor(p), 0.85);
    if (g(b, 'pp') > 0 && p != null && p > 8.2) mix([235, 40, 150], (p - 8.2) / 2);
    if (b.cloud > 0) { var cp = mainPpt(b); if (cp) mix(hex(PPT[cp].col), b.cloud * 0.8); }
    return 'rgba(' + c.map(Math.round).join(',') + ',' + a.toFixed(2) + ')';
  }
  function mainPpt(b){ var best = null, bv = 0.02; for (var k in b.ppt) if (b.ppt[k] > bv) { bv = b.ppt[k]; best = k; } return best; }
  function hex(h){ return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }

  /* ---------- Vẽ ---------- */
  function rr(x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function shelfItems(){
    var items = CHEM.map(function(c){ return { t: 'l', c: c }; }).concat(SOLID.map(function(s){ return { t: 's', c: s }; }));
    var perRow = Math.ceil(items.length / 2), gap = (W - 40) / perRow;
    items.forEach(function(it, i){ var row = i < perRow ? 0 : 1, col = row ? i - perRow : i; it.x = 20 + gap * (col + 0.5); it.y = row ? 192 : 92; it.w = Math.min(44, gap - 10); });
    return items;
  }
  var ITEMS = [];
  function bottle(it, x, y, tilt, scale){
    var c = it.c, w = it.w * (scale || 1), h = w * 1.45;
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0);
    if (it.t === 'l') {
      if (c.drop) { // lọ nhỏ giọt
        ctx.fillStyle = 'rgba(255,255,255,.75)'; rr(-w * 0.3, -h * 0.7, w * 0.6, h * 0.7, 6); ctx.fill(); ctx.strokeStyle = '#9aa4c8'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = c.col; rr(-w * 0.26, -h * 0.4, w * 0.52, h * 0.36, 4); ctx.fill();
        ctx.fillStyle = c.cap; ctx.beginPath(); ctx.ellipse(0, -h * 0.85, w * 0.18, h * 0.16, 0, 0, 7); ctx.fill(); ctx.fillRect(-w * 0.1, -h * 0.75, w * 0.2, h * 0.08);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.7)'; rr(-w / 2, -h * 0.78, w, h * 0.78, 8); ctx.fill(); ctx.strokeStyle = '#9aa4c8'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = c.col; rr(-w / 2 + 3, -h * 0.5, w - 6, h * 0.47, 6); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(-w / 2 + 3, -h * 0.62, w - 6, h * 0.2);
        ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-w * 0.18, -h * 0.94, w * 0.36, h * 0.17); ctx.strokeRect(-w * 0.18, -h * 0.94, w * 0.36, h * 0.17);
        ctx.fillStyle = c.cap; rr(-w * 0.22, -h * 1.02, w * 0.44, h * 0.1, 3); ctx.fill();
        if (c.haz) { ctx.fillStyle = '#f5b301'; ctx.beginPath(); ctx.moveTo(w * 0.32, -h * 0.74); ctx.lineTo(w * 0.46, -h * 0.5); ctx.lineTo(w * 0.18, -h * 0.5); ctx.fill(); ctx.fillStyle = '#000'; ctx.font = 'bold 9px sans-serif'; ctx.fillText('!', w * 0.3, -h * 0.53); }
      }
    } else { // lọ rắn miệng rộng
      ctx.fillStyle = 'rgba(255,255,255,.7)'; rr(-w / 2, -h * 0.6, w, h * 0.6, 6); ctx.fill(); ctx.strokeStyle = '#9aa4c8'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#6b5638'; rr(-w / 2 - 2, -h * 0.7, w + 4, h * 0.12, 3); ctx.fill();
      solidShape(c.id, 0, -h * 0.18, w * 0.5);
    }
    ctx.restore();
  }
  function solidShape(k, x, y, s, coat, ag){
    ctx.save(); ctx.translate(x, y);
    if (k === 'Fe') { ctx.fillStyle = coat ? 'rgb(' + Math.round(140 + 60 * coat) + ',' + Math.round(140 - 60 * coat) + ',' + Math.round(150 - 100 * coat) + ')' : '#8a8f99'; ctx.fillRect(-s, -s * 0.12, s * 2, s * 0.24); ctx.fillRect(-s * 1.1, -s * 0.3, s * 0.2, s * 0.6); ctx.beginPath(); ctx.moveTo(s, -s * 0.12); ctx.lineTo(s * 1.3, 0); ctx.lineTo(s, s * 0.12); ctx.fill(); }
    else if (k === 'Zn') { ctx.fillStyle = '#b9c2cc'; [[-0.4, 0], [0.3, -0.1], [0, 0.3]].forEach(function(p){ ctx.beginPath(); ctx.arc(p[0] * s, p[1] * s, s * 0.35, 0, 7); ctx.fill(); }); }
    else if (k === 'Mg') { ctx.fillStyle = '#d9dde3'; ctx.fillRect(-s, -s * 0.08, s * 2, s * 0.16); }
    else if (k === 'CaCO3') { ctx.fillStyle = '#ece6d6'; ctx.strokeStyle = '#c8bfa6'; ctx.beginPath(); ctx.moveTo(-s * 0.6, s * 0.3); ctx.lineTo(-s * 0.4, -s * 0.4); ctx.lineTo(s * 0.4, -s * 0.3); ctx.lineTo(s * 0.6, s * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (k === 'Cu') { ctx.strokeStyle = '#c8743f'; ctx.lineWidth = s * 0.16; ctx.beginPath(); for (var i = 0; i <= 20; i++) { var px = -s + i * s / 10, py = Math.sin(i * 1.2) * s * 0.25; if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); if (ag) { ctx.fillStyle = '#d8dde4'; for (var j = 0; j < Math.min(14, ag * 6); j++) { ctx.beginPath(); ctx.arc(-s + (j * 37 % 20) * s / 10, Math.sin(j) * s * 0.3, s * 0.12, 0, 7); ctx.fill(); } } }
    else if (k === 'sugar') { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#ccc'; for (var q = 0; q < 6; q++) { ctx.fillRect(-s * 0.6 + (q % 3) * s * 0.4, -s * 0.3 + Math.floor(q / 3) * s * 0.35, s * 0.3, s * 0.3); } }
    ctx.restore();
  }
  function beakerGeom(i){ var bw = Math.min(130, W * 0.16), bh = Math.min(bw * 1.25, H - 70 - 290), cx = W * (0.22 + i * 0.28), bottom = H - 70; return { cx: cx, bottom: bottom, w: bw, h: bh, left: cx - bw / 2, top: bottom - bh }; }
  function drawBeaker(b, gm, tt){
    var dx = 0, dy = 0;
    if (carry && carry.t === 'b' && carry.b === b) { dx = carry.x - gm.cx; dy = carry.y - (gm.bottom - gm.h / 2); }
    ctx.save(); ctx.translate(dx, dy);
    if (carry && carry.t === 'b' && carry.b === b && hoverB >= 0) { ctx.translate(gm.cx, gm.top); ctx.rotate(1.1); ctx.translate(-gm.cx, -gm.top); }
    var L = gm.left, T = gm.top, w = gm.w, h = gm.h, bot = gm.bottom;
    var lvl = h * 0.92 * clamp(b.vol / 250, 0, 1);
    // chất lỏng
    if (b.vol > 0.05) {
      var wob = Math.sin(tt * 3 + b.i) * (b.gas > 0.2 ? 2 : 0.6);
      ctx.fillStyle = liquidColor(b); ctx.beginPath(); ctx.moveTo(L + 3, bot - lvl + wob); ctx.quadraticCurveTo(gm.cx, bot - lvl - wob, L + w - 3, bot - lvl + wob); ctx.lineTo(L + w - 3, bot - 6); ctx.quadraticCurveTo(L + w - 3, bot - 2, L + w - 8, bot - 2); ctx.lineTo(L + 8, bot - 2); ctx.quadraticCurveTo(L + 3, bot - 2, L + 3, bot - 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(L + 3, bot - lvl - 1, w - 6, 2);
    }
    // kết tủa lắng
    var y = bot - 3;
    Object.keys(b.ppt).forEach(function(k){ var amt = b.ppt[k]; if (amt < 0.02) return; var hh = clamp(amt * 0.9, 1.5, 30); ctx.fillStyle = PPT[k].col; ctx.globalAlpha = 0.95; rr(L + 5, y - hh, w - 10, hh, 3); ctx.fill(); ctx.globalAlpha = 1; y -= hh; });
    // hạt kết tủa đang lắng
    b.bub = b.bub.filter(function(p){ return p.life > 0; });
    b.bub.forEach(function(p){ ctx.fillStyle = PPT[p.ppt].col; ctx.beginPath(); ctx.arc(gm.cx + p.x, Math.min(y - 2, bot - 4 + p.y), 2.2, 0, 7); ctx.fill(); });
    // chất rắn
    b.parts.forEach(function(p, j){
      var amt = b.sol[p.k] || 0, base = SOLID.filter(function(s){ return s.id === p.k; })[0];
      if (amt <= 0.05 && p.k !== 'Fe' && p.k !== 'Cu') return;
      var s = 16 * (p.k === 'Mg' || p.k === 'CaCO3' || p.k === 'Zn' ? clamp(Math.sqrt(amt / base.mmol), 0.2, 1) : 1);
      var px = gm.cx + p.x, py = Math.min(bot - 8 - j * 3, bot - lvl * 0 + p.y);
      if (p.k === 'sugar' && b.carbon > 0) return;
      solidShape(p.k, px, py, s, p.k === 'Fe' ? clamp(b.cuDep / 6, 0, 1) : 0, p.k === 'Cu' ? b.agDep : 0);
    });
    // cột than
    if (b.carbon > 0) { var ch = clamp(b.carbon * 6, 0, h * 1.3); ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.moveTo(gm.cx - w * 0.3, bot - 4); ctx.quadraticCurveTo(gm.cx - w * 0.36, bot - ch * 0.6, gm.cx - w * 0.22, bot - ch); ctx.quadraticCurveTo(gm.cx, bot - ch - 12, gm.cx + w * 0.22, bot - ch); ctx.quadraticCurveTo(gm.cx + w * 0.36, bot - ch * 0.6, gm.cx + w * 0.3, bot - 4); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (var q = 0; q < 20; q++) { ctx.beginPath(); ctx.arc(gm.cx + Math.sin(q * 7) * w * 0.2, bot - (q * 13 % ch), 2, 0, 7); ctx.fill(); } }
    // bọt khí
    if (b.gas > 0.05 && b.vol > 1) { var n = Math.round(b.gas * 12); for (var k2 = 0; k2 < n; k2++) { var bx = L + 10 + ((k2 * 53 + b.i * 17) % (w - 20)), by = bot - ((tt * 60 + k2 * 37) % Math.max(10, lvl)); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, by, 2 + (k2 % 3), 0, 7); ctx.stroke(); } if (b.gasN) { ctx.fillStyle = 'rgba(29,39,71,.75)'; ctx.font = '700 12px "Be Vietnam Pro",sans-serif'; ctx.fillText(b.gasN + ' ↑', gm.cx - 12, T - 8 - (tt * 20 % 20)); } }
    // hơi nước
    if (b.steam > 0) { for (var s2 = 0; s2 < 6; s2++) { var sy = T - ((tt * 30 + s2 * 15) % 60); ctx.fillStyle = 'rgba(255,255,255,' + (0.5 * b.steam * (1 - (T - sy) / 60)) + ')'; ctx.beginPath(); ctx.arc(gm.cx - 20 + s2 * 8 + Math.sin(tt * 2 + s2) * 6, sy, 8, 0, 7); ctx.fill(); } }
    // giọt axit bắn
    if (b.splash > 0) { ctx.fillStyle = 'rgba(255,240,180,.9)'; for (var d = 0; d < 14; d++) { var ang = -Math.PI / 2 + (d - 7) * 0.18, rad = (1.5 - b.splash) * 160; ctx.beginPath(); ctx.arc(gm.cx + Math.cos(ang) * rad, T + Math.sin(ang) * rad + (1.5 - b.splash) * (1.5 - b.splash) * 120, 3.5, 0, 7); ctx.fill(); } }
    // thủy tinh
    ctx.strokeStyle = 'rgba(160,190,220,.95)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(L - 6, T); ctx.lineTo(L, T + 6); ctx.lineTo(L, bot - 6); ctx.quadraticCurveTo(L, bot, L + 6, bot); ctx.lineTo(L + w - 6, bot); ctx.quadraticCurveTo(L + w, bot, L + w, bot - 6); ctx.lineTo(L + w, T); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(L + 6, T + 8, 6, h - 20);
    ctx.fillStyle = 'rgba(80,100,130,.7)'; ctx.font = '10px sans-serif';
    for (var m = 50; m <= 250; m += 50) { var my = bot - h * 0.92 * m / 250; ctx.fillRect(L + w - 14, my, 10, 1); ctx.fillText(m, L + w - 34, my + 3); }
    // nhiệt kế
    var tx = L + w - 22, ty = T - 24;
    ctx.fillStyle = '#fff'; rr(tx - 3, ty, 6, h * 0.8, 3); ctx.fill(); ctx.strokeStyle = '#9aa4c8'; ctx.lineWidth = 1; ctx.stroke();
    var th = clamp((b.T - 0) / 110, 0, 1) * (h * 0.8 - 8); ctx.fillStyle = '#e5484d'; ctx.fillRect(tx - 1.5, ty + h * 0.8 - 4 - th, 3, th); ctx.beginPath(); ctx.arc(tx, ty + h * 0.8, 5, 0, 7); ctx.fill();
    ctx.restore();
    // nhãn & đèn cồn
    var sel = selB === b.i;
    ctx.fillStyle = sel ? '#ffd60a' : 'rgba(255,255,255,.85)'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Cốc ' + 'ABC'[b.i] + ' · ' + Math.round(b.vol) + ' mL · ' + Math.round(b.T) + '°C', gm.cx, bot + 22); ctx.textAlign = 'left';
    if (b.heat) { var fx = gm.cx, fy = bot + 10; ctx.fillStyle = 'rgba(70,140,255,.9)'; ctx.beginPath(); ctx.moveTo(fx - 8, fy); ctx.quadraticCurveTo(fx, fy - 26 - Math.sin(tt * 20) * 4, fx + 8, fy); ctx.fill(); ctx.fillStyle = 'rgba(255,200,60,.9)'; ctx.beginPath(); ctx.moveTo(fx - 4, fy); ctx.quadraticCurveTo(fx, fy - 14, fx + 4, fy); ctx.fill(); }
    if (sel) { ctx.strokeStyle = 'rgba(255,214,10,.8)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 2; ctx.strokeRect(gm.left - 12, gm.top - 34, gm.w + 24, gm.h + 66); ctx.setLineDash([]); }
  }
  function draw(){
    if (!ctx) return;
    var now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    var tt = (now - t0) / 1000;
    // phản ứng + rót
    if (carry && hoverB >= 0) {
      var tb = B[hoverB];
      if (carry.t === 'l') { var rate = carry.c.drop ? 1.5 : 12; pourLiquid(tb, carry.c, rate * dt); carry.poured = (carry.poured || 0) + rate * dt; }
      if (carry.t === 'b' && carry.b !== tb) pourBeaker(carry.b, tb, 15 * dt);
    }
    B.forEach(function(b){ react(b, dt); b.bub.forEach(function(p){ p.y += p.vy * dt; p.life -= dt; }); b.parts.forEach(function(p){ if (p.y < 0) { p.vy += 400 * dt; p.y = Math.min(0, p.y + p.vy * dt); } }); });
    // phông nền phòng thí nghiệm
    var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#dfe9f3'); bg.addColorStop(1, '#c9d6e6');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; for (var tx = 0; tx < W; tx += 60) ctx.fillRect(tx, 0, 1, H - 90); for (var ty = 0; ty < H - 90; ty += 60) ctx.fillRect(0, ty, W, 1);
    // kệ
    [100, 200].forEach(function(y){ var g1 = ctx.createLinearGradient(0, y, 0, y + 12); g1.addColorStop(0, '#b07a4a'); g1.addColorStop(1, '#7a4f2a'); ctx.fillStyle = g1; ctx.fillRect(10, y, W - 20, 12); });
    // bàn
    var gb = ctx.createLinearGradient(0, H - 90, 0, H); gb.addColorStop(0, '#3d4a63'); gb.addColorStop(0.08, '#2c374d'); gb.addColorStop(1, '#1d2536'); ctx.fillStyle = gb; ctx.fillRect(0, H - 76, W, 76);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, H - 76, W, 3);
    ITEMS.forEach(function(it){
      if (carry && carry.it === it) return;
      bottle(it, it.x, it.y, 0, 1);
      ctx.fillStyle = '#1d2747'; ctx.font = '700 ' + (W < 600 ? 8.5 : 10.5) + 'px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center'; ctx.fillText(it.c.n, it.x, it.y + 22); ctx.textAlign = 'left';
    });
    B.forEach(function(b){ drawBeaker(b, beakerGeom(b.i), tt); });
    // vật đang cầm
    if (carry && carry.t !== 'b') {
      var tilt = 0, x = carry.x, y = carry.y;
      if (hoverB >= 0 && carry.t === 'l') { var gm = beakerGeom(hoverB); tilt = -1.9; x = gm.cx + 46; y = gm.top - 20; var c = carry.c; ctx.strokeStyle = c.drop ? 'rgba(255,255,255,.9)' : c.col === '#ffffff' || c.col.indexOf('#f') === 0 || c.col.indexOf('#e') === 0 ? 'rgba(180,215,255,.9)' : c.col; ctx.lineWidth = c.drop ? 2 : 5; ctx.setLineDash(c.drop ? [3, 6] : []); ctx.beginPath(); ctx.moveTo(x - 24, y + 4); ctx.quadraticCurveTo(gm.cx + 4, y + 20, gm.cx + 4, gm.bottom - gm.h * 0.92 * clamp(B[hoverB].vol / 250, 0, 1)); ctx.stroke(); ctx.setLineDash([]); }
      bottle(carry.it, x, y, tilt, 1.15);
      if (hoverB >= 0) { ctx.fillStyle = '#1d2747'; ctx.font = '700 12px "Be Vietnam Pro",sans-serif'; ctx.fillText(carry.t === 'l' ? '🫗 Đang rót… ' + fmt(carry.poured || 0, 1) + ' mL' : '⬇ Thả vào cốc', x - 60, y - 70); }
    }
    if (carry && carry.t === 'b' && hoverB >= 0) { ctx.fillStyle = '#1d2747'; ctx.font = '700 12px "Be Vietnam Pro",sans-serif'; ctx.fillText('🫗 Rót sang cốc ' + 'ABC'[hoverB], carry.x - 40, carry.y - 110); }
    // cập nhật bảng bên ~5 lần/giây
    if (now - (draw.lp || 0) > 220) { draw.lp = now; side(); }
  }

  /* ---------- Tương tác ---------- */
  function pos(e){ var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  function overBeaker(p, except){
    for (var i = 0; i < 3; i++) { if (except === i) continue; var gm = beakerGeom(i); if (p.x > gm.left - 30 && p.x < gm.left + gm.w + 30 && p.y > gm.top - 120 && p.y < gm.bottom) return i; }
    return -1;
  }
  function down(e){
    var p = pos(e);
    for (var i = 0; i < ITEMS.length; i++) { var it = ITEMS[i]; if (Math.abs(p.x - it.x) < it.w / 2 + 6 && p.y < it.y + 8 && p.y > it.y - it.w * 1.6) { carry = { t: it.t, c: it.c, it: it, x: p.x, y: p.y }; e.preventDefault(); return; } }
    for (var j = 0; j < 3; j++) { var gm = beakerGeom(j); if (p.x > gm.left && p.x < gm.left + gm.w && p.y > gm.top && p.y < gm.bottom + 26) { selB = j; carry = { t: 'b', b: B[j], x: p.x, y: p.y, sx: p.x, sy: p.y }; side(true); e.preventDefault(); return; } }
  }
  function move(e){
    if (!carry) return;
    var p = pos(e); carry.x = p.x; carry.y = p.y;
    if (carry.t === 'b' && Math.hypot(p.x - carry.sx, p.y - carry.sy) < 8) { hoverB = -1; return; }
    hoverB = overBeaker(p, carry.t === 'b' ? carry.b.i : -1);
    e.preventDefault();
  }
  function up(){
    if (!carry) return;
    if (carry.t === 's' && hoverB >= 0) { dropSolid(B[hoverB], carry.c); selB = hoverB; LV.track('chem_add', { c: carry.c.id }); }
    if (carry.t === 'l' && hoverB >= 0) { selB = hoverB; LV.track('chem_add', { c: carry.c.id, ml: Math.round(carry.poured || 0) }); }
    B.forEach(function(b){ b.full = false; });
    carry = null; hoverB = -1; side(true);
  }

  /* ---------- Bảng thông tin ---------- */
  function side(force){
    var box = $('cl-info'); if (!box) return;
    var b = B[selB], p = pH(b);
    var ions = Object.keys(ION_N).filter(function(k){ return g(b, k) > 0.01; }).map(function(k){ return '<span class="ion">' + ION_N[k] + ' <b>' + fmt(g(b, k), 2) + '</b></span>'; }).join('') || '<span class="note">—</span>';
    var ppts = Object.keys(b.ppt).filter(function(k){ return b.ppt[k] > 0.02; }).map(function(k){ return '<span class="ion"><i style="background:' + PPT[k].col + '"></i>' + PPT[k].n + '↓ <b>' + fmt(b.ppt[k], 2) + '</b></span>'; }).join('') || '<span class="note">Không có</span>';
    var sols = Object.keys(b.sol).filter(function(k){ return b.sol[k] > 0.05; }).map(function(k){ var s = SOLID.filter(function(x){ return x.id === k; })[0]; return s.n + ' (' + fmt(b.sol[k], 1) + ' mmol)'; }).join(', ');
    var strip = p == null ? '#ddd' : 'rgb(' + uiColor(p).join(',') + ')';
    var h = '<div class="cl-tabs">' + B.map(function(x){ return '<button class="pill' + (x.i === selB ? ' active' : '') + '" data-b="' + x.i + '">Cốc ' + 'ABC'[x.i] + '</button>'; }).join('') + '</div>' +
      '<div class="readouts"><div>Thể tích<b>' + fmt(b.vol, 1) + ' mL</b></div><div>Nhiệt độ<b>' + fmt(b.T, 1) + ' °C</b></div><div>pH<b>' + (p == null ? '—' : fmt(p, 1)) + ' <i class="ph-strip" style="background:' + strip + '"></i></b></div><div>Môi trường<b>' + (p == null ? '—' : p < 6.5 ? 'Axit' : p > 7.5 ? 'Bazơ' : 'Trung tính') + '</b></div></div>' +
      '<div class="cl-sec"><small>ION TRONG DUNG DỊCH (mmol)</small><div class="ions">' + ions + '</div></div>' +
      '<div class="cl-sec"><small>KẾT TỦA</small><div class="ions">' + ppts + '</div></div>' +
      (sols ? '<div class="cl-sec"><small>CHẤT RẮN</small><p class="note">' + esc(sols) + '</p></div>' : '') +
      (b.conc > 0 ? '<div class="cl-warn">⚠️ Có ' + fmt(b.conc, 1) + ' mL H₂SO₄ đặc — rất háo nước, gây bỏng!</div>' : '') +
      '<div class="row" style="gap:6px"><button class="btn ' + (b.heat ? 'btn-primary' : 'btn-soft') + ' small" id="cl-heat">🔥 ' + (b.heat ? 'Tắt đèn cồn' : 'Đun nóng') + '</button><button class="btn btn-ghost small" id="cl-empty">🧽 Đổ bỏ & rửa cốc</button></div>';
    if (!force && box.dataset.k === h.length + ':' + selB) return;
    box.dataset.k = h.length + ':' + selB;
    box.innerHTML = h;
    box.querySelectorAll('[data-b]').forEach(function(x){ x.onclick = function(){ selB = +x.getAttribute('data-b'); side(true); }; });
    $('cl-heat').onclick = function(){ b.heat = !b.heat; side(true); };
    $('cl-empty').onclick = function(){ B[selB] = newBeaker(selB); side(true); };
  }
  function book(){
    var box = $('cl-book'); if (!box) return;
    var n = Object.keys(found).length;
    box.innerHTML = '<div class="panel-title" style="margin:0 0 8px">📒 Sổ tay thí nghiệm <small>' + n + '/' + RX.length + ' phản ứng</small></div><div class="cl-prog"><i style="width:' + (n / RX.length * 100) + '%"></i></div>' +
      RX.map(function(r){ var f = found[r[0]]; return '<details class="rx' + (f ? ' ok' : '') + '"><summary>' + (f ? '✅ ' : '❔ ') + esc(r[1]) + '</summary>' + (f ? '<p class="eq">' + esc(r[2]) + '</p><p class="note">👀 ' + esc(r[3]) + '</p>' : '<p class="note">Chưa khám phá. Gợi ý: ' + esc(hint(r[0])) + '</p>') + '</details>'; }).join('');
  }
  function hint(id){ return { neu: 'nhỏ phenolphtalein vào NaOH rồi rót HCl', cuoh: 'trộn dung dịch màu xanh với một bazơ', feoh3: 'dung dịch màu vàng nâu + bazơ', baso4: 'BaCl₂ gặp gốc sunfat', agcl: 'AgNO₃ gặp gốc clorua', co2: 'muối cacbonat gặp axit', caco3: 'thả đá vôi vào axit', mg: 'thả băng magie vào axit', zn: 'thả viên kẽm vào axit', fe: 'thả đinh sắt vào axit và chờ', fecu: 'thả đinh sắt vào dung dịch xanh lam', cuag: 'thả dây đồng vào AgNO₃', cuo: 'tạo kết tủa xanh lam rồi đun nóng', dis: 'tạo kết tủa xanh lam rồi thêm axit', sugar: 'đường + axit đặc', dilute: 'rót axit đặc vào cốc nhiều nước', baco3: 'BaCl₂ + Na₂CO₃', cuno: 'thả dây đồng vào HCl' }[id] || ''; }

  function fit(){
    var wrap = cv.parentElement, w = Math.max(340, wrap.getBoundingClientRect().width);
    W = Math.round(w); H = Math.round(clamp(w * 0.78, 560, 660));
    var dpr = window.devicePixelRatio || 1; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ITEMS = shelfItems();
  }
  function init(){
    var root = $('chemlab-root'); if (!root) return;
    root.innerHTML = '<div class="cl-wrap"><div class="cl-stage"><canvas id="cl-cv"></canvas><div class="cl-hint">👆 Kéo lọ hóa chất trên kệ và giữ trên miệng cốc để <b>rót</b>. Kéo lọ chất rắn rồi thả vào cốc. Kéo cả cốc sang cốc khác để rót chuyển.</div></div>' +
      '<div class="cl-side"><div class="panel cl-panel"><div class="panel-title" style="margin:0 0 8px">🧪 Cốc đang chọn</div><div id="cl-info"></div></div><div class="panel cl-panel" id="cl-book"></div>' +
      '<div class="panel cl-panel cl-safe"><b>🥽 An toàn phòng thí nghiệm</b><ul><li>Luôn đeo kính, găng tay, áo blouse.</li><li>Rót <b>axit vào nước</b>, không làm ngược lại.</li><li>Không nếm, ngửi trực tiếp hóa chất.</li><li>Đổ hóa chất thải vào nơi quy định.</li></ul></div></div></div>';
    cv = $('cl-cv'); fit();
    cv.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    cv.style.touchAction = 'none';
    side(true); book();
    (function tick(){ if (LV.currentMod() === 'chemistry' && !root.hidden) draw(); else lastT = performance.now(); requestAnimationFrame(tick); })();
    document.addEventListener('lvresize', function(){ if (!root.hidden) fit(); });
    document.addEventListener('modshow', function(e){ if (e.detail === 'chemistry') setTimeout(fit, 30); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.LVChemLab = { fit: function(){ if (cv) fit(); }, B: B, pour: pourLiquid, drop: dropSolid, CHEM: CHEM, SOLID: SOLID, pH: pH, found: function(){ return found; }, react: react };
})();
