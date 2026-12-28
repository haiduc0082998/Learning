/* =========================================================
   Mô phỏng bổ sung: Địa lý (phong hóa, sạt lở, khí tượng, khí áp & gió)
   và Toán (đường tròn lượng giác, xác suất, vectơ, tiếp tuyến,
   tích phân, tam giác, dãy số, hệ phương trình, biến đổi đồ thị)
   ========================================================= */
(function(){
  if (!window.LV || !window.LVSims || !LVSims.H) return;
  var H = LVSims.H, fmt = LV.fmt, layout = H.layout, slider = H.slider, select = H.select, buttons = H.buttons, readouts = H.readouts, note = H.note, check = H.check, arrow = H.arrow, txt = H.txt, loop = H.loop, drag = H.drag;
  function C(){ return H.C(); }
  var add = LVSims.add;
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function rnd(a, b){ return a + Math.random() * (b - a); }

  /* ================= ĐỊA 1. Phong hóa ================= */
  add({ id: 'weathering', sub: 'geo', name: 'Phong hóa đá', desc: 'Đổi khí hậu, loại đá, thực vật — xem đá nứt vỡ thành đất qua hàng nghìn năm (phong hóa lí học, hóa học, sinh học).',
    thumb: '<rect x="0" y="58" width="120" height="22" fill="#c8a37a"/><path d="M20 58l10-34 22-12 30 6 18 22 4 18z" fill="#8f97a8"/><path d="M40 30l6 12-4 10M70 22l-4 14 8 8" stroke="#3b4256" stroke-width="2" fill="none"/><circle cx="100" cy="14" r="8" fill="#f5b301"/>',
    run: function(host){
      var S = layout(host, 420), GW = 30, GH = 16, cells = [], soil = [], parts = [], years = 0, playing = true, speed = 1;
      var P = { dT: 8, rain: 1800, veg: 70, T: 25, rock: 0 };
      var ROCK = [['Granit (đá hoa cương)', 1, 1, '#9aa1b2'], ['Đá vôi', 3.2, 0.8, '#d8d2bf'], ['Bazan', 1.4, 0.9, '#5c6272']];
      function reset(){
        cells = []; soil = []; parts = []; years = 0;
        for (var y = 0; y < GH; y++) { var row = []; for (var x = 0; x < GW; x++) { var cx = (x - GW / 2) / (GW / 2), top = GH - Math.round(GH * (1 - cx * cx * 0.85)) ; row.push(y >= top ? 1 : 0); } cells.push(row); }
        for (var i = 0; i < GW; i++) soil.push(0);
      }
      reset();
      var preset = select(S.side, 'Kiểu khí hậu', [['Nhiệt đới ẩm gió mùa (Việt Nam)', 8, 1800, 70, 25], ['Hoang mạc nóng (Sahara)', 35, 40, 0, 28], ['Núi cao / cận cực (băng giá)', 12, 500, 10, -1], ['Ôn đới ẩm (châu Âu)', 10, 800, 50, 10]], function(o){ sT.set(o[1]); sR.set(o[2]); sV.set(o[3]); sM.set(o[4]); });
      var sT = slider(S.side, { label: 'Biên độ nhiệt ngày – đêm', min: 0, max: 40, step: 1, val: 8, unit: '°C', fmt: function(v){ return v; } });
      var sM = slider(S.side, { label: 'Nhiệt độ trung bình', min: -10, max: 35, step: 1, val: 25, unit: '°C', fmt: function(v){ return v; } });
      var sR = slider(S.side, { label: 'Lượng mưa', min: 0, max: 3000, step: 50, val: 1800, unit: 'mm/năm', fmt: function(v){ return v; } });
      var sV = slider(S.side, { label: 'Thực vật che phủ', min: 0, max: 100, step: 5, val: 70, unit: '%', fmt: function(v){ return v; } });
      select(S.side, 'Loại đá', ROCK.map(function(r){ return [r[0]]; }), function(o, i){ P.rock = i; reset(); });
      var bt = buttons(S.side, [['⏸ Tạm dừng', function(){ playing = !playing; bt.firstChild.textContent = playing ? '⏸ Tạm dừng' : '▶ Tiếp tục'; }], ['⏩ Nhanh ×4', function(){ speed = speed === 1 ? 4 : 1; bt.children[1].textContent = speed === 1 ? '⏩ Nhanh ×4' : '🐢 Bình thường'; }], ['↺ Đá mới', reset]]);
      var R = readouts(S.side, [['y', 'Thời gian'], ['main', 'Phong hóa chủ yếu'], ['pct', 'Đá đã phong hóa'], ['soil', 'Lớp đất (vỏ phong hóa)']]);
      note(S.side, '🇻🇳 Việt Nam nóng ẩm, mưa nhiều → <b>phong hóa hóa học</b> rất mạnh, tạo lớp vỏ phong hóa dày và đất <b>feralit</b> đỏ vàng. Nước mưa hòa tan đá vôi tạo <b>địa hình các-xtơ</b> (Phong Nha – Kẻ Bàng, vịnh Hạ Long).');
      var total0 = 0; cells.forEach(function(r){ r.forEach(function(v){ total0 += v ? 1 : 0; }); });
      function exposed(x, y){ if (!cells[y][x]) return false; return y === 0 || !cells[y - 1][x] || x === 0 || x === GW - 1 || !cells[y][x - 1] || !cells[y][x + 1]; }
      var t = 0;
      var stop = loop(function(dt){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, cs = Math.min((w - 40) / GW, 300 / GH), ox = (w - cs * GW) / 2, groundY = 60 + cs * GH;
        var dT = sT.get(), Tm = sM.get(), rain = sR.get(), veg = sV.get(), rk = ROCK[P.rock];
        var phys = dT / 40 * 0.7 * rk[2];
        var frost = Math.exp(-Tm * Tm / 30) * (rain > 150 ? 1 : 0.4) * 1.3;
        var chem = (rain / 2000) * clamp((Tm + 5) / 30, 0, 1.3) * rk[1] * 0.6;
        var bio = veg / 100 * 0.45 * (rain > 300 ? 1 : 0.3);
        var tot = phys + frost + chem + bio;
        t += dt;
        if (playing) {
          years += dt * 400 * speed;
          var steps = Math.round(6 * speed * dt * 60);
          for (var k = 0; k < steps; k++) {
            var x = Math.floor(Math.random() * GW), y = Math.floor(Math.random() * GH);
            if (!exposed(x, y)) continue;
            cells[y][x] -= tot * 0.05;
            if (cells[y][x] <= 0) { cells[y][x] = 0; parts.push({ x: ox + x * cs + cs / 2, y: 60 + y * cs + cs / 2, vx: rnd(-20, 20), vy: 0, gx: x }); }
          }
        }
        parts = parts.filter(function(p){ p.vy += 300 * dt; p.x += p.vx * dt; p.y += p.vy * dt; var col = clamp(Math.round((p.x - ox) / cs - 0.5), 0, GW - 1); var floor = groundY - soil[col] * 3; if (p.y >= floor) { soil[col] = Math.min(30, soil[col] + 1); return false; } return true; });
        // vẽ
        var night = (Math.sin(t * 1.2) < 0);
        var sky = ctx.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, night ? '#1d2747' : '#9fd3ff'); sky.addColorStop(1, night ? '#3a4a7a' : '#e6f4ff');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, groundY);
        ctx.fillStyle = night ? '#e8ecff' : '#f5b301'; ctx.beginPath(); ctx.arc(w - 50, 36, 16, 0, 7); ctx.fill();
        txt(ctx, night ? '🌙 Đêm: ' + Math.round(Tm - dT / 2) + '°C — đá co lại' : '☀️ Ngày: ' + Math.round(Tm + dT / 2) + '°C — đá nở ra', 12, 24, night ? '#fff' : '#1d2747', 13);
        if (rain > 200) { ctx.strokeStyle = 'rgba(80,140,255,.6)'; ctx.lineWidth = 1.5; var n = Math.round(rain / 60); for (var r = 0; r < n; r++) { var rx = (r * 97 + t * 260) % w, ry = (r * 53 + t * 420) % groundY; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 2, ry + 9); ctx.stroke(); } }
        if (Tm < 3 && rain > 150) { for (var f = 0; f < 18; f++) txt(ctx, '❄', (f * 71 + t * 30) % w, (f * 37 + t * 50) % groundY, '#fff', 12); }
        ctx.fillStyle = '#7a5a3a'; ctx.fillRect(0, groundY, w, h - groundY);
        for (var gx = 0; gx < GW; gx++) { ctx.fillStyle = Tm > 15 && rain > 1000 ? '#c0603a' : '#b48a5a'; ctx.fillRect(ox + gx * cs, groundY - soil[gx] * 3, cs + 0.5, soil[gx] * 3); }
        for (var yy = 0; yy < GH; yy++) for (var xx = 0; xx < GW; xx++) {
          var v = cells[yy][xx]; if (!v) continue;
          var px = ox + xx * cs, py = 60 + yy * cs;
          ctx.fillStyle = rk[3]; ctx.globalAlpha = 0.45 + v * 0.55; ctx.fillRect(px, py, cs + 0.5, cs + 0.5); ctx.globalAlpha = 1;
          if (v < 0.7) { ctx.strokeStyle = 'rgba(30,35,50,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + cs * 0.2, py + cs * 0.1); ctx.lineTo(px + cs * 0.55, py + cs * 0.5); ctx.lineTo(px + cs * 0.4, py + cs * 0.9); ctx.stroke(); }
          if (v < 0.4) { ctx.beginPath(); ctx.moveTo(px + cs * 0.8, py + cs * 0.2); ctx.lineTo(px + cs * 0.5, py + cs * 0.6); ctx.stroke(); }
        }
        // cây trên đá
        var nTree = Math.round(veg / 14);
        for (var tr = 0; tr < nTree; tr++) {
          var tx = Math.floor(GW * (tr + 0.5) / Math.max(1, nTree)), ty = 0; while (ty < GH && !cells[ty][tx]) ty++;
          var bx = ox + tx * cs + cs / 2, by = ty < GH ? 60 + ty * cs : groundY;
          ctx.strokeStyle = '#6b4a2b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 18); ctx.stroke();
          ctx.strokeStyle = 'rgba(107,74,43,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 6, by + 12); ctx.moveTo(bx, by); ctx.lineTo(bx + 5, by + 14); ctx.stroke();
          ctx.fillStyle = '#22a861'; ctx.beginPath(); ctx.arc(bx, by - 22, 9, 0, 7); ctx.fill();
        }
        parts.forEach(function(p){ ctx.fillStyle = '#a07850'; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); });
        // thanh tỉ lệ các kiểu phong hóa
        var bars = [['Lí học (nhiệt)', phys, '#f2711c'], ['Băng giá', frost, '#4cc3f5'], ['Hóa học (nước)', chem, '#4f6bff'], ['Sinh học (rễ cây)', bio, '#22a861']];
        var by0 = h - 22, bw = (w - 40) / 4;
        bars.forEach(function(b, i){ var bx2 = 20 + i * bw; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(bx2, by0 - 14, bw - 8, 30); ctx.fillStyle = b[2]; ctx.fillRect(bx2 + 4, by0 + 6, (bw - 16) * clamp(b[1] / 1.5, 0, 1), 6); txt(ctx, b[0], bx2 + 4, by0 + 1, '#1d2747', 11); });
        var left = 0; cells.forEach(function(r){ r.forEach(function(v){ left += v > 0 ? 1 : 0; }); });
        var main = bars.slice().sort(function(a, b){ return b[1] - a[1]; })[0];
        var sTot = soil.reduce(function(a, b){ return a + b; }, 0);
        R('y', Math.round(years).toLocaleString('vi-VN') + ' năm'); R('main', main[0]); R('pct', Math.round((1 - left / total0) * 100) + '%'); R('soil', fmt(sTot / GW * 0.12, 2) + ' m');
      });
      return stop;
    } });

  /* ================= ĐỊA 2. Sạt lở đất ================= */
  add({ id: 'landslide', sub: 'geo', name: 'Sạt lở đất', desc: 'Chỉnh độ dốc, mưa, rừng che phủ, loại đất, mở đường cắt chân dốc — tính hệ số an toàn và xem khi nào sườn núi trượt.',
    thumb: '<path d="M0 80V30l70 50z" fill="#b48a5a"/><path d="M30 44l26 20-8 6-22-16z" fill="#7a5a3a"/><path d="M80 80h40" stroke="#5d6984" stroke-width="3"/><rect x="92" y="62" width="14" height="12" fill="#e5484d"/><path d="M90 62l9-8 9 8z" fill="#8a2a2d"/><path d="M60 8l-4 10M74 6l-4 10M88 10l-4 10" stroke="#4f6bff" stroke-width="2"/>',
    run: function(host){
      var S = layout(host, 420), sat = 0.15, slide = 0, sliding = false, slid = false, playing = true, hours = 0, drops = [];
      var SOIL = [['Đất sét', 12, 20, '#a8744a'], ['Đất cát pha', 2, 32, '#d1b07a'], ['Đất đỏ bazan phong hóa', 6, 28, '#b5512f']];
      var soilI = 0;
      var sA = slider(S.side, { label: 'Độ dốc sườn', min: 10, max: 50, step: 1, val: 32, unit: '°', fmt: function(v){ return v; } });
      var sR = slider(S.side, { label: 'Cường độ mưa', min: 0, max: 100, step: 5, val: 40, unit: 'mm/giờ', fmt: function(v){ return v; } });
      var sV = slider(S.side, { label: 'Rừng che phủ', min: 0, max: 100, step: 5, val: 60, unit: '%', fmt: function(v){ return v; } });
      select(S.side, 'Loại đất', SOIL.map(function(s){ return [s[0]]; }), function(o, i){ soilI = i; });
      var cut = false; check(S.side, 'Mở đường, <b>cắt chân taluy</b>', false, function(v){ cut = v; });
      var bt = buttons(S.side, [['⏸ Dừng mưa', function(){ playing = !playing; bt.firstChild.textContent = playing ? '⏸ Dừng thời gian' : '▶ Tiếp tục'; }], ['↺ Làm lại', function(){ sat = 0.15; slide = 0; sliding = slid = false; hours = 0; }]]);
      var R = readouts(S.side, [['fs', 'Hệ số an toàn FS'], ['sat', 'Đất ngậm nước'], ['h', 'Thời gian mưa'], ['st', 'Trạng thái']]);
      note(S.side, '<b>FS = lực giữ / lực gây trượt.</b> FS &lt; 1 → sườn trượt. Mưa lâu làm đất ngậm nước, giảm ma sát; rễ cây giữ đất; cắt chân dốc làm mất “điểm tựa”.<br>⚠️ Dấu hiệu cảnh báo: vết nứt trên sườn, cây cột nghiêng, nước đục chảy ra từ chân dốc, tiếng động lạ → <b>sơ tán ngay</b>.');
      function FS(){
        var th = sA.get() * Math.PI / 180, so = SOIL[soilI], z = 3, g = 19, gw = 9.81;
        var cRoot = 8 * sV.get() / 100, num = so[1] + cRoot + (g - sat * gw) * z * Math.cos(th) * Math.cos(th) * Math.tan(so[2] * Math.PI / 180);
        var den = g * z * Math.sin(th) * Math.cos(th);
        return num / den * (cut ? 0.78 : 1);
      }
      var stop = loop(function(dt){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, rain = sR.get(), veg = sV.get(), th = sA.get() * Math.PI / 180, so = SOIL[soilI];
        if (playing && !slid) {
          hours += dt * 2;
          var inf = rain / 100 * (1 - veg / 250) * 0.09, drain = 0.02 + (soilI === 1 ? 0.03 : 0);
          sat = clamp(sat + (inf - drain * sat) * dt, 0, 1);
        }
        var fs = FS();
        if (fs < 1 && !sliding && !slid) { sliding = true; LV.toast('⚠️ Sạt lở! FS = ' + fmt(fs, 2), 'bad'); }
        if (sliding) { slide += dt * 0.6; if (slide >= 1) { slide = 1; sliding = false; slid = true; } }
        // nền trời
        ctx.fillStyle = rain > 0 && playing ? '#a9b8cf' : '#cfe8ff'; ctx.fillRect(0, 0, w, h);
        var baseY = h - 50, x0 = 30, topY = 70, run = (baseY - topY) / Math.tan(th), x1 = Math.min(w * 0.75, x0 + run), topX = x0, toeX = x1;
        if (cut) toeX = x1 - 30;
        // sườn đồi
        ctx.fillStyle = '#7a5a3a'; ctx.beginPath(); ctx.moveTo(0, topY); ctx.lineTo(topX, topY); ctx.lineTo(x1, baseY); if (cut) { ctx.lineTo(toeX + 10, baseY); } ctx.lineTo(w, baseY); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
        // lớp đất mặt (khối trượt)
        var d = 26, ox = slide * (x1 - topX) * 0.5, oy = slide * (baseY - topY) * 0.5;
        ctx.save(); ctx.translate(ox, oy);
        ctx.fillStyle = so[3]; ctx.beginPath(); ctx.moveTo(topX + 40, topY); ctx.lineTo(x1 - (cut ? 30 : 0), baseY - (cut ? 18 : 0)); ctx.lineTo(x1 - d / Math.sin(th) - 20, baseY); ctx.lineTo(topX + 40 - d / Math.sin(th), topY); ctx.closePath(); ctx.fill();
        // mực nước ngầm
        ctx.strokeStyle = 'rgba(60,120,255,.85)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
        var wl = d * (1 - sat);
        ctx.beginPath(); ctx.moveTo(topX + 40 - wl / Math.sin(th) * 0.3, topY + wl * 0.6); ctx.lineTo(x1 - 20 - wl / Math.sin(th) * 0.3, baseY - 6); ctx.stroke(); ctx.setLineDash([]);
        // cây
        var nT = Math.round(veg / 10);
        for (var i = 0; i < nT; i++) { var f = (i + 0.5) / nT, tx = topX + 40 + f * (x1 - topX - 60), ty = topY + f * (baseY - topY - 10) * ((x1 - topX - 60) / (x1 - topX)) + 2; ty = topY + (tx - topX) * Math.tan(th) - 2; ctx.save(); ctx.translate(tx, ty); ctx.rotate(sliding || slid ? slide * 0.6 : 0); ctx.fillStyle = '#5b3d22'; ctx.fillRect(-1.5, -16, 3, 16); ctx.fillStyle = '#1f8f4e'; ctx.beginPath(); ctx.arc(0, -20, 8, 0, 7); ctx.fill(); ctx.restore(); }
        ctx.restore();
        // nhà dưới chân dốc
        var hx = x1 + 40; ctx.fillStyle = '#fff'; ctx.fillRect(hx, baseY - 26, 34, 26); ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(hx - 4, baseY - 26); ctx.lineTo(hx + 17, baseY - 42); ctx.lineTo(hx + 38, baseY - 26); ctx.fill(); ctx.fillStyle = '#4f6bff'; ctx.fillRect(hx + 12, baseY - 16, 10, 16);
        ctx.strokeStyle = '#5d6984'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx + 50, baseY); ctx.lineTo(w, baseY); ctx.stroke();
        // mưa
        if (rain > 0 && playing) { ctx.strokeStyle = 'rgba(40,90,220,.55)'; ctx.lineWidth = 1.4; var n = Math.round(rain * 1.2); for (var r = 0; r < n; r++) { var rx = (r * 89 + performance.now() * 0.25) % w, ry = (r * 41 + performance.now() * 0.5) % (h - 60); ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 10); ctx.stroke(); } }
        // đồng hồ FS
        var gx = w - 150, gy = 26;
        ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(gx - 10, gy - 16, 150, 46);
        var col = fs >= 1.3 ? '#12a874' : fs >= 1 ? '#e8930c' : '#e5484d';
        txt(ctx, 'FS = ' + fmt(fs, 2), gx, gy + 2, col, 18);
        ctx.fillStyle = '#e1e7f2'; ctx.fillRect(gx, gy + 12, 120, 8); ctx.fillStyle = col; ctx.fillRect(gx, gy + 12, 120 * clamp(fs / 2, 0, 1), 8); ctx.fillStyle = '#1d2747'; ctx.fillRect(gx + 60, gy + 9, 2, 14);
        if (slid) txt(ctx, '💥 SẠT LỞ ĐẤT!', w / 2, 40, '#e5484d', 24, 'center');
        R('fs', fmt(fs, 2)); R('sat', Math.round(sat * 100) + '%'); R('h', fmt(hours, 1) + ' giờ'); R('st', slid || sliding ? '🔴 Đã sạt lở' : fs < 1.15 ? '🟠 Nguy cơ cao' : fs < 1.3 ? '🟡 Cần theo dõi' : '🟢 Ổn định');
      });
      return stop;
    } });

  /* ================= ĐỊA 3. Khí tượng: hiệu ứng phơn (gió Lào) ================= */
  add({ id: 'foehn', sub: 'geo', name: 'Khí tượng: gió vượt núi (gió phơn, gió Lào)', desc: 'Khối khí ẩm vượt dãy Trường Sơn: lên cao lạnh đi, ngưng tụ gây mưa, xuống sườn bên kia khô nóng.',
    thumb: '<path d="M0 80l50-60 50 60z" fill="#7aa36b"/><ellipse cx="34" cy="34" rx="16" ry="8" fill="#fff" stroke="#9aa4c8"/><path d="M26 44l-2 8M34 44l-2 8M42 44l-2 8" stroke="#4f6bff" stroke-width="2"/><path d="M4 70q20-10 40-40M60 30q20 20 50 44" fill="none" stroke="#e5484d" stroke-width="2" stroke-dasharray="4 3"/><text x="96" y="20" font-size="14">🔥</text>',
    run: function(host){
      var S = layout(host, 420), u = 0;
      var sT = slider(S.side, { label: 'Nhiệt độ ban đầu (chân sườn đón gió)', min: 15, max: 35, step: 1, val: 25, unit: '°C', fmt: function(v){ return v; } });
      var sH = slider(S.side, { label: 'Độ ẩm tương đối', min: 30, max: 100, step: 1, val: 85, unit: '%', fmt: function(v){ return v; } });
      var sM = slider(S.side, { label: 'Độ cao dãy núi', min: 400, max: 3000, step: 100, val: 2000, unit: 'm', fmt: function(v){ return v; } });
      var R = readouts(S.side, [['lcl', 'Mực ngưng tụ'], ['top', 'Nhiệt độ ở đỉnh'], ['lee', 'Chân sườn khuất gió'], ['d', 'Nóng hơn ban đầu']]);
      note(S.side, '• Không khí chưa bão hòa: lên 100 m giảm <b>1 °C</b> (đoạn nhiệt khô).<br>• Đã ngưng tụ thành mây: lên 100 m chỉ giảm <b>0,6 °C</b> (đoạn nhiệt ẩm).<br>• Xuống sườn khuất gió: xuống 100 m tăng 1 °C → <b>khô nóng</b>.<br>🇻🇳 Đầu mùa hạ, gió Tây Nam vượt Trường Sơn gây <b>gió Lào</b> khô nóng ở Bắc Trung Bộ.');
      function calc(){
        var T0 = sT.get(), RH = sH.get(), Hm = sM.get(), Td = T0 - (100 - RH) / 5, lcl = Math.max(0, (T0 - Td) * 125);
        var top, rainy = lcl < Hm;
        if (rainy) top = T0 - lcl / 100 - (Hm - lcl) * 0.6 / 100; else top = T0 - Hm / 100;
        return { T0: T0, lcl: lcl, top: top, lee: top + Hm / 100, rainy: rainy, Hm: Hm };
      }
      var stop = loop(function(dt){
        var ctx = S.ctx, w = S.w, h = S.h, k = calc();
        u = (u + dt * 0.12) % 1;
        var base = h - 40, sc = (h - 120) / 3000, peakY = base - k.Hm * sc, px = w / 2;
        var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe0ff'); g.addColorStop(1, '#eef7ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // biển bên trái
        ctx.fillStyle = '#4cb3f0'; ctx.fillRect(0, base, w * 0.12, 40);
        // núi
        ctx.fillStyle = '#6d9c5c'; ctx.beginPath(); ctx.moveTo(w * 0.12, base); ctx.lineTo(px, peakY); ctx.lineTo(w * 0.88, base); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#c9a86a'; ctx.beginPath(); ctx.moveTo(px, peakY); ctx.lineTo(w * 0.88, base); ctx.lineTo(px + (w * 0.38) * 0.35, base); ctx.closePath(); ctx.globalAlpha = 0.6; ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = '#a07850'; ctx.fillRect(0, base, w, 40); ctx.fillStyle = '#4cb3f0'; ctx.fillRect(0, base, w * 0.12, 40);
        // mực ngưng tụ & mây
        if (k.rainy) {
          var ly = base - k.lcl * sc;
          ctx.setLineDash([6, 6]); ctx.strokeStyle = '#4f6bff'; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke(); ctx.setLineDash([]);
          txt(ctx, 'Mực ngưng tụ ≈ ' + Math.round(k.lcl) + ' m', 8, ly - 6, '#4f6bff', 12);
          for (var cI = 0; cI < 5; cI++) { var cy2 = ly - 10 - cI * (ly - peakY) / 6, cx2 = w * 0.12 + (base - cy2) / (base - peakY) * (px - w * 0.12) - 30; ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(cx2, cy2, 18, 0, 7); ctx.arc(cx2 + 18, cy2 - 6, 16, 0, 7); ctx.arc(cx2 + 34, cy2, 14, 0, 7); ctx.fill();
            ctx.strokeStyle = 'rgba(60,110,240,.7)'; for (var d = 0; d < 4; d++) { var ry = cy2 + 16 + ((performance.now() / 6 + d * 13) % 26); ctx.beginPath(); ctx.moveTo(cx2 + d * 9, ry); ctx.lineTo(cx2 + d * 9 - 2, ry + 6); ctx.stroke(); } }
          txt(ctx, '🌧️ Mưa nhiều', w * 0.2, base - 10, '#1d2747', 13);
        }
        txt(ctx, '☀️ Khô nóng', w * 0.72, base - 10, '#c2255c', 13);
        // khối khí di chuyển
        var path = function(s){ return s < 0.5 ? { x: w * 0.05 + s * 2 * (px - w * 0.05), y: base - 12 - s * 2 * (base - peakY - 12) } : { x: px + (s - 0.5) * 2 * (w * 0.95 - px), y: peakY + (s - 0.5) * 2 * (base - peakY - 12) }; };
        ctx.strokeStyle = 'rgba(229,72,77,.6)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 2; ctx.beginPath(); for (var s = 0; s <= 1.001; s += 0.02) { var q = path(s); if (s === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y); } ctx.stroke(); ctx.setLineDash([]);
        var p = path(u), alt = u < 0.5 ? u * 2 * k.Hm : (1 - u) * 2 * k.Hm, T;
        if (u < 0.5) T = (k.rainy && alt > k.lcl) ? k.T0 - k.lcl / 100 - (alt - k.lcl) * 0.006 : k.T0 - alt / 100;
        else T = k.top + (k.Hm - alt) / 100;
        var hot = clamp((T - 5) / 35, 0, 1);
        ctx.fillStyle = 'rgb(' + Math.round(80 + 175 * hot) + ',' + Math.round(140 - 60 * hot) + ',' + Math.round(255 - 200 * hot) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y - 10, 16, 0, 7); ctx.fill();
        txt(ctx, fmt(T, 1) + '°C', p.x, p.y - 6, '#fff', 11, 'center');
        txt(ctx, Math.round(alt) + ' m', p.x, p.y - 32, '#1d2747', 11, 'center');
        arrow(ctx, 20, 40, 90, 40, '#1d2747', 2); txt(ctx, 'Gió Tây Nam', 20, 30, '#1d2747', 12);
        txt(ctx, k.T0 + '°C', w * 0.06, base + 22, '#fff', 13); txt(ctx, fmt(k.lee, 1) + '°C', w * 0.86, base + 22, '#fff', 13);
        R('lcl', k.rainy ? Math.round(k.lcl) + ' m' : 'Không ngưng tụ'); R('top', fmt(k.top, 1) + ' °C'); R('lee', fmt(k.lee, 1) + ' °C'); R('d', '+' + fmt(k.lee - k.T0, 1) + ' °C');
      });
      return stop;
    } });

  /* ================= ĐỊA 4. Khí áp & gió ================= */
  add({ id: 'wind', sub: 'geo', name: 'Khí áp, gió & bão', desc: 'Kéo áp cao (C) và áp thấp (T): gió thổi từ C về T, bị lệch hướng do Trái Đất tự quay; áp thấp sâu tạo xoáy bão.',
    thumb: '<circle cx="34" cy="40" r="22" fill="#ffd5d6"/><circle cx="86" cy="40" r="22" fill="#d5e3ff"/><text x="28" y="46" font-size="16" font-weight="800" fill="#e5484d">C</text><text x="80" y="46" font-size="16" font-weight="800" fill="#4f6bff">T</text><path d="M50 30l20 6M50 48l20 2" stroke="#1d2747" stroke-width="2"/>',
    run: function(host){
      var S = layout(host, 420), hemi = 1;
      var P = [{ x: 0.28, y: 0.5, a: 18, k: 'C' }, { x: 0.72, y: 0.5, a: -18, k: 'T' }], dragI = -1;
      var sL = slider(S.side, { label: 'Độ sâu áp thấp', min: 5, max: 60, step: 1, val: 18, unit: 'hPa', fmt: function(v){ return '−' + v; }, on: function(v){ P[1].a = -v; } });
      var sF = slider(S.side, { label: 'Góc lệch do Trái Đất quay', min: 0, max: 80, step: 5, val: 35, unit: '°', fmt: function(v){ return v; } });
      select(S.side, 'Bán cầu', [['Bán cầu Bắc (lệch phải)'], ['Bán cầu Nam (lệch trái)']], function(o, i){ hemi = i ? -1 : 1; });
      var R = readouts(S.side, [['p', 'Khí áp tại chuột'], ['v', 'Gió mạnh nhất'], ['cap', 'Cấp gió (Beaufort)'], ['kind', 'Hiện tượng']]);
      note(S.side, 'Gió luôn thổi từ nơi <b>áp cao</b> về nơi <b>áp thấp</b>; chênh lệch áp càng lớn gió càng mạnh. Ở bán cầu Bắc gió lệch về bên phải → quanh áp thấp gió xoáy <b>ngược chiều kim đồng hồ</b> — đó là cấu trúc của <b>bão</b>. Bão cấp 12 trở lên là siêu bão / bão rất mạnh.');
      var mouse = { x: -1, y: -1 };
      function pres(x, y, w, h){ var p = 1013; P.forEach(function(c){ var dx = (x - c.x * w) / (w * 0.22), dy = (y - c.y * h) / (h * 0.32); p += c.a * Math.exp(-(dx * dx + dy * dy)); }); return p; }
      var undrag = drag(S, function(m){ dragI = -1; P.forEach(function(c, i){ if (Math.hypot(m.x - c.x * S.w, m.y - c.y * S.h) < 30) dragI = i; }); return dragI >= 0; }, function(m){ P[dragI].x = clamp(m.x / S.w, 0.05, 0.95); P[dragI].y = clamp(m.y / S.h, 0.08, 0.92); });
      S.cv.addEventListener('mousemove', function(e){ mouse = S.pos(e); });
      var t = 0;
      var stop = loop(function(dt){
        var ctx = S.ctx, w = S.w, h = S.h, ang = sF.get() * Math.PI / 180 * hemi;
        t += dt;
        var img = 16;
        for (var y = 0; y < h; y += img) for (var x = 0; x < w; x += img) { var p = pres(x + img / 2, y + img / 2, w, h) - 1013, k = clamp(p / 30, -1, 1); ctx.fillStyle = k > 0 ? 'rgba(229,72,77,' + (k * 0.45) + ')' : 'rgba(79,107,255,' + (-k * 0.5) + ')'; ctx.fillRect(x, y, img, img); }
        ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, 0, w, h); ctx.globalCompositeOperation = 'source-over';
        var vmax = 0;
        for (var gy = 22; gy < h; gy += 34) for (var gx = 22; gx < w; gx += 34) {
          var e = 2, gxv = (pres(gx + e, gy, w, h) - pres(gx - e, gy, w, h)) / (2 * e), gyv = (pres(gx, gy + e, w, h) - pres(gx, gy - e, w, h)) / (2 * e);
          var fx = -gxv, fy = -gyv, mag = Math.hypot(fx, fy); if (mag < 1e-4) continue;
          var rx = fx * Math.cos(ang) - fy * Math.sin(ang), ry = fx * Math.sin(ang) + fy * Math.cos(ang);
          var L = clamp(mag * 160, 4, 26); vmax = Math.max(vmax, mag);
          arrow(ctx, gx, gy, gx + rx / mag * L, gy + ry / mag * L, 'rgba(29,39,71,.75)', 1.6);
        }
        P.forEach(function(c){ ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(c.x * w, c.y * h, 20, 0, 7); ctx.fill(); ctx.strokeStyle = c.k === 'C' ? '#e5484d' : '#4f6bff'; ctx.lineWidth = 3; ctx.stroke(); txt(ctx, c.k, c.x * w, c.y * h + 7, ctx.strokeStyle, 20, 'center'); txt(ctx, Math.round(1013 + c.a) + ' hPa', c.x * w, c.y * h + 36, '#1d2747', 11, 'center'); });
        var v = vmax * 80, BF = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7, 37, 41.5, 46.2, 51, 56.1], bf = 0; while (bf < BF.length && v >= BF[bf]) bf++;
        R('p', mouse.x >= 0 ? Math.round(pres(mouse.x, mouse.y, w, h)) + ' hPa' : '—'); R('v', fmt(v, 1) + ' m/s'); R('cap', 'Cấp ' + bf); R('kind', bf >= 16 ? '🌀 Siêu bão' : bf >= 12 ? '🌀 Bão rất mạnh' : bf >= 8 ? '🌀 Bão' : bf >= 6 ? 'Áp thấp nhiệt đới' : 'Gió thường');
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= TOÁN 1. Đường tròn lượng giác ================= */
  add({ id: 'unitcircle', sub: 'math', name: 'Đường tròn lượng giác', desc: 'Kéo điểm M trên đường tròn: sin, cos, tan hiện ra cùng đồ thị y = sin x chạy song song.',
    thumb: '<circle cx="38" cy="40" r="28" fill="none" stroke="#9aa4c8" stroke-width="2"/><path d="M38 40l20-20" stroke="#e33f8a" stroke-width="3"/><path d="M58 20v20" stroke="#4f6bff" stroke-width="2"/><path d="M70 40q12-30 24 0t24 0" fill="none" stroke="#4f6bff" stroke-width="2"/>',
    run: function(host){
      var S = layout(host, 400), th = Math.PI / 6, dragging = false;
      var R = readouts(S.side, [['a', 'Góc α'], ['s', 'sin α'], ['c', 'cos α'], ['t', 'tan α']]);
      buttons(S.side, [['30°', function(){ th = Math.PI / 6; }], ['45°', function(){ th = Math.PI / 4; }], ['60°', function(){ th = Math.PI / 3; }], ['120°', function(){ th = 2 * Math.PI / 3; }], ['210°', function(){ th = 7 * Math.PI / 6; }]]);
      note(S.side, 'sin α là <b>tung độ</b>, cos α là <b>hoành độ</b> của điểm M. Vì vậy sin²α + cos²α = 1. Khi M chạy một vòng, sin α vẽ nên đường hình sin chu kì 2π.');
      var undrag = drag(S, function(m){ var r = Math.min(S.h * 0.36, S.w * 0.2), cx = r + 30, cy = S.h / 2; if (Math.hypot(m.x - cx, m.y - cy) < r + 30) { dragging = true; th = Math.atan2(cy - m.y, m.x - cx); if (th < 0) th += 2 * Math.PI; return true; } return false; }, function(m){ var r = Math.min(S.h * 0.36, S.w * 0.2), cx = r + 30, cy = S.h / 2; th = Math.atan2(cy - m.y, m.x - cx); if (th < 0) th += 2 * Math.PI; });
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, r = Math.min(h * 0.36, w * 0.2), cx = r + 30, cy = h / 2;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = c.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke();
        ctx.strokeStyle = c.grid2; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
        var mx = cx + r * Math.cos(th), my = cy - r * Math.sin(th);
        ctx.fillStyle = 'rgba(227,63,138,.15)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 30, 0, -th, true); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = c.math; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(mx, my); ctx.stroke();
        ctx.strokeStyle = '#4f6bff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx, cy); ctx.lineTo(mx, my); ctx.stroke();
        ctx.strokeStyle = '#10a874'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(mx, cy); ctx.stroke();
        if (Math.abs(Math.cos(th)) > 0.05) { var ty = cy - r * Math.tan(th); ctx.strokeStyle = '#f2711c'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(cx + r, cy); ctx.lineTo(cx + r, clamp(ty, -50, h + 50)); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, clamp(ty, -50, h + 50)); ctx.stroke(); ctx.setLineDash([]); }
        ctx.fillStyle = c.math; ctx.beginPath(); ctx.arc(mx, my, 9, 0, 7); ctx.fill(); txt(ctx, 'M', mx + 10, my - 10, c.math, 14);
        txt(ctx, 'sin', mx + 6, (my + cy) / 2, '#4f6bff', 12); txt(ctx, 'cos', (mx + cx) / 2 - 10, cy + 16, '#10a874', 12);
        // đồ thị sin
        var gx0 = cx + r + 40, gw = w - gx0 - 20, per = gw / (2 * Math.PI);
        if (gw > 80) {
          ctx.strokeStyle = c.grid2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx0, cy - r); ctx.lineTo(gx0 + gw, cy - r); ctx.moveTo(gx0, cy + r); ctx.lineTo(gx0 + gw, cy + r); ctx.stroke();
          ctx.strokeStyle = 'rgba(79,107,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); for (var x = 0; x <= gw; x += 2) { var v = Math.sin(x / per); if (!x) ctx.moveTo(gx0 + x, cy - v * r); else ctx.lineTo(gx0 + x, cy - v * r); } ctx.stroke();
          ctx.strokeStyle = '#4f6bff'; ctx.lineWidth = 3; ctx.beginPath(); for (var x2 = 0; x2 <= th * per; x2 += 2) { var v2 = Math.sin(x2 / per); if (!x2) ctx.moveTo(gx0 + x2, cy - v2 * r); else ctx.lineTo(gx0 + x2, cy - v2 * r); } ctx.stroke();
          ctx.setLineDash([3, 4]); ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(gx0 + th * per, my); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#4f6bff'; ctx.beginPath(); ctx.arc(gx0 + th * per, my, 6, 0, 7); ctx.fill();
          ['π/2', 'π', '3π/2', '2π'].forEach(function(l, i){ txt(ctx, l, gx0 + (i + 1) * Math.PI / 2 * per, cy + 16, c.axis, 11, 'center'); });
          txt(ctx, 'y = sin x', gx0, cy - r - 8, '#4f6bff', 13);
        }
        var deg = th * 180 / Math.PI, t = Math.tan(th);
        R('a', fmt(deg, 1) + '° = ' + fmt(th, 3) + ' rad'); R('s', fmt(Math.sin(th), 3)); R('c', fmt(Math.cos(th), 3)); R('t', Math.abs(Math.cos(th)) < 1e-3 ? 'không xác định' : fmt(t, 3));
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= TOÁN 2. Xác suất thực nghiệm ================= */
  add({ id: 'prob', sub: 'math', name: 'Xác suất: tung đồng xu & xúc xắc', desc: 'Tung 1, 10, 1000 lần — tần suất thực nghiệm tiến dần về xác suất lí thuyết (luật số lớn).',
    thumb: '<rect x="10" y="40" width="14" height="30" fill="#4f6bff"/><rect x="30" y="34" width="14" height="36" fill="#4f6bff"/><rect x="50" y="42" width="14" height="28" fill="#4f6bff"/><rect x="74" y="12" width="34" height="34" rx="6" fill="#fff" stroke="#1d2747" stroke-width="2"/><circle cx="84" cy="22" r="3"/><circle cx="98" cy="36" r="3"/><circle cx="91" cy="29" r="3"/>',
    run: function(host){
      var S = layout(host, 420), mode = 0, cnt = [], hist = [], n = 0, last = null, auto = false;
      var MODES = [['Đồng xu', ['Sấp', 'Ngửa'], function(){ return Math.random() < 0.5 ? 0 : 1; }, [0.5, 0.5]], ['Xúc xắc 1 con', ['1', '2', '3', '4', '5', '6'], function(){ return Math.floor(Math.random() * 6); }, [1, 1, 1, 1, 1, 1].map(function(){ return 1 / 6; })], ['Tổng 2 xúc xắc', ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], function(){ return Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6); }, [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map(function(k){ return k / 36; })]];
      function reset(){ var m = MODES[mode]; cnt = m[1].map(function(){ return 0; }); hist = []; n = 0; last = null; }
      reset();
      select(S.side, 'Thí nghiệm', MODES.map(function(m){ return [m[0]]; }), function(o, i){ mode = i; reset(); });
      function toss(k){ var m = MODES[mode]; for (var i = 0; i < k; i++) { var r = m[2](); cnt[r]++; n++; last = r; if (n % Math.max(1, Math.floor(n / 200)) === 0) hist.push(cnt[mode === 2 ? 5 : 0] / n); } if (hist.length > 400) hist = hist.filter(function(_, i){ return i % 2 === 0; }); }
      var bt = buttons(S.side, [['×1', function(){ toss(1); }], ['×10', function(){ toss(10); }], ['×100', function(){ toss(100); }], ['×1000', function(){ toss(1000); }], ['▶ Tự động', function(){ auto = !auto; bt.children[4].textContent = auto ? '⏸ Dừng' : '▶ Tự động'; }, 'btn-soft'], ['↺', reset]]);
      var R = readouts(S.side, [['n', 'Số lần thử'], ['last', 'Kết quả vừa ra'], ['f', 'Tần suất (theo dõi)'], ['p', 'Xác suất lí thuyết']]);
      note(S.side, 'Số lần thử càng lớn, <b>tần suất thực nghiệm</b> (cột xanh) càng sát <b>xác suất lí thuyết</b> (vạch cam). Tổng 2 xúc xắc bằng 7 có xác suất lớn nhất: 6/36 = 1/6.');
      var stop = loop(function(){
        if (auto) toss(25);
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, m = MODES[mode], k = cnt.length, top = 30, bh = h * 0.5, bw = (w - 60) / k;
        ctx.clearRect(0, 0, w, h);
        var maxP = Math.max.apply(null, m[3].concat(cnt.map(function(v){ return n ? v / n : 0; }))) * 1.2;
        for (var i = 0; i < k; i++) {
          var f = n ? cnt[i] / n : 0, x = 40 + i * bw, y0 = top + bh;
          ctx.fillStyle = '#4f6bff'; ctx.fillRect(x + 4, y0 - f / maxP * bh, bw - 8, f / maxP * bh);
          ctx.strokeStyle = '#f2711c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 2, y0 - m[3][i] / maxP * bh); ctx.lineTo(x + bw - 2, y0 - m[3][i] / maxP * bh); ctx.stroke();
          txt(ctx, m[1][i], x + bw / 2, y0 + 16, c.text, 12, 'center');
          if (bw > 34) txt(ctx, fmt(f * 100, 1) + '%', x + bw / 2, y0 - f / maxP * bh - 6, c.axis, 10, 'center');
        }
        // biểu đồ hội tụ
        var gy = top + bh + 40, gh = h - gy - 14, tgt = m[3][mode === 2 ? 5 : 0];
        ctx.strokeStyle = c.grid2; ctx.strokeRect(40, gy, w - 60, gh);
        ctx.strokeStyle = '#f2711c'; ctx.setLineDash([5, 4]); var ty = gy + gh - tgt * gh / Math.max(0.6, tgt * 2); ctx.beginPath(); ctx.moveTo(40, ty); ctx.lineTo(w - 20, ty); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = '#4f6bff'; ctx.lineWidth = 2; ctx.beginPath(); hist.forEach(function(v, i){ var x = 40 + i / Math.max(1, hist.length - 1) * (w - 60), y = gy + gh - v * gh / Math.max(0.6, tgt * 2); if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke();
        txt(ctx, 'Tần suất “' + m[1][mode === 2 ? 5 : 0] + '” theo số lần thử', 44, gy + 14, c.axis, 11);
        var key = mode === 2 ? 5 : 0;
        R('n', n.toLocaleString('vi-VN')); R('last', last == null ? '—' : m[1][last]); R('f', '“' + m[1][key] + '”: ' + (n ? fmt(cnt[key] / n * 100, 2) + '%' : '—')); R('p', fmt(m[3][key] * 100, 2) + '%');
      });
      return stop;
    } });

  /* ================= TOÁN 3. Vectơ ================= */
  add({ id: 'vector', sub: 'math', name: 'Vectơ: cộng, trừ, tích vô hướng', desc: 'Kéo đầu hai vectơ a, b — quy tắc hình bình hành, độ dài, góc và tích vô hướng.',
    thumb: '<path d="M14 66l40-20" stroke="#e33f8a" stroke-width="3"/><path d="M14 66l20-46" stroke="#4f6bff" stroke-width="3"/><path d="M54 46l-20-26M34 20l40 0" stroke="#9aa4c8" stroke-dasharray="3 3"/><path d="M14 66l60-46" stroke="#10a874" stroke-width="3"/>',
    run: function(host){
      var S = layout(host, 420), A = { x: 4, y: 1 }, B = { x: 1, y: 3 }, dragK = null, show = 0;
      select(S.side, 'Hiển thị', [['a + b (hình bình hành)'], ['a − b'], ['Hình chiếu của a lên b']], function(o, i){ show = i; });
      var R = readouts(S.side, [['a', 'Vectơ a'], ['b', 'Vectơ b'], ['s', 'Kết quả'], ['d', 'Tích vô hướng a·b'], ['ang', 'Góc (a, b)'], ['len', 'Độ dài |a| ; |b|']]);
      note(S.side, 'a·b = x₁x₂ + y₁y₂ = |a|·|b|·cos(a, b). Tích vô hướng bằng 0 ⇔ hai vectơ <b>vuông góc</b>.');
      function sc(){ return Math.min(S.w, S.h) / 14; }
      function toS(p){ return { x: S.w / 2 + p.x * sc(), y: S.h / 2 - p.y * sc() }; }
      var undrag = drag(S, function(m){ var a = toS(A), b = toS(B); if (Math.hypot(m.x - a.x, m.y - a.y) < 18) dragK = A; else if (Math.hypot(m.x - b.x, m.y - b.y) < 18) dragK = B; else return false; }, function(m){ dragK.x = Math.round((m.x - S.w / 2) / sc() * 2) / 2; dragK.y = Math.round((S.h / 2 - m.y) / sc() * 2) / 2; });
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, s = sc(), O = toS({ x: 0, y: 0 });
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = c.grid; ctx.lineWidth = 1; for (var gx = -10; gx <= 10; gx++) { ctx.beginPath(); ctx.moveTo(O.x + gx * s, 0); ctx.lineTo(O.x + gx * s, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, O.y + gx * s); ctx.lineTo(w, O.y + gx * s); ctx.stroke(); }
        ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(0, O.y); ctx.lineTo(w, O.y); ctx.moveTo(O.x, 0); ctx.lineTo(O.x, h); ctx.stroke();
        var a = toS(A), b = toS(B), res;
        if (show === 0) { res = { x: A.x + B.x, y: A.y + B.y }; var r = toS(res); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(r.x, r.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]); arrow(ctx, O.x, O.y, r.x, r.y, '#10a874', 3); txt(ctx, 'a + b', r.x + 8, r.y, '#10a874', 14); }
        else if (show === 1) { res = { x: A.x - B.x, y: A.y - B.y }; arrow(ctx, b.x, b.y, a.x, a.y, '#10a874', 3); txt(ctx, 'a − b', (a.x + b.x) / 2 + 8, (a.y + b.y) / 2, '#10a874', 14); }
        else { var bb = B.x * B.x + B.y * B.y || 1, k = (A.x * B.x + A.y * B.y) / bb; res = { x: k * B.x, y: k * B.y }; var pr = toS(res); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pr.x, pr.y); ctx.stroke(); ctx.setLineDash([]); arrow(ctx, O.x, O.y, pr.x, pr.y, '#10a874', 3); txt(ctx, 'hình chiếu', pr.x + 8, pr.y + 14, '#10a874', 12); }
        arrow(ctx, O.x, O.y, a.x, a.y, c.math, 3.5); arrow(ctx, O.x, O.y, b.x, b.y, '#4f6bff', 3.5);
        [[a, c.math, 'a'], [b, '#4f6bff', 'b']].forEach(function(q){ ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(q[0].x, q[0].y, 7, 0, 7); ctx.fill(); txt(ctx, q[2], q[0].x + 10, q[0].y - 8, q[1], 15); });
        var la = Math.hypot(A.x, A.y), lb = Math.hypot(B.x, B.y), dot = A.x * B.x + A.y * B.y, ang = la && lb ? Math.acos(clamp(dot / la / lb, -1, 1)) * 180 / Math.PI : 0;
        R('a', '(' + fmt(A.x, 1) + '; ' + fmt(A.y, 1) + ')'); R('b', '(' + fmt(B.x, 1) + '; ' + fmt(B.y, 1) + ')'); R('s', '(' + fmt(res.x, 2) + '; ' + fmt(res.y, 2) + ')'); R('d', fmt(dot, 2) + (Math.abs(dot) < 1e-9 ? ' ⟂' : '')); R('ang', fmt(ang, 1) + '°'); R('len', fmt(la, 2) + ' ; ' + fmt(lb, 2));
      });
      return function(){ stop(); undrag(); };
    } });

  /* ---------- hàm dùng chung cho tiếp tuyến & tích phân ---------- */
  var FNS = [
    ['y = x²', function(x){ return x * x; }, function(x){ return 2 * x; }, function(x){ return x * x * x / 3; }],
    ['y = x³ − 3x', function(x){ return x * x * x - 3 * x; }, function(x){ return 3 * x * x - 3; }, function(x){ return x * x * x * x / 4 - 1.5 * x * x; }],
    ['y = sin x', Math.sin, Math.cos, function(x){ return -Math.cos(x); }],
    ['y = eˣ', Math.exp, Math.exp, Math.exp],
    ['y = √x', function(x){ return x < 0 ? NaN : Math.sqrt(x); }, function(x){ return x <= 0 ? NaN : 0.5 / Math.sqrt(x); }, function(x){ return x < 0 ? NaN : 2 / 3 * Math.pow(x, 1.5); }]
  ];
  function axes(ctx, c, w, h, cx, cy, s){
    ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
    for (var gx = Math.floor(-cx / s); gx <= (w - cx) / s; gx++) { ctx.beginPath(); ctx.moveTo(cx + gx * s, 0); ctx.lineTo(cx + gx * s, h); ctx.stroke(); }
    for (var gy = Math.floor(-cy / s); gy <= (h - cy) / s; gy++) { ctx.beginPath(); ctx.moveTo(0, cy + gy * s); ctx.lineTo(w, cy + gy * s); ctx.stroke(); }
    ctx.strokeStyle = c.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
  }
  function plot(ctx, f, w, cx, cy, s, col, lw){ ctx.strokeStyle = col; ctx.lineWidth = lw || 3; ctx.beginPath(); var pen = false; for (var px = 0; px <= w; px += 2) { var y = f((px - cx) / s); if (!isFinite(y)) { pen = false; continue; } var py = cy - y * s; if (py < -3000 || py > 3000) { pen = false; continue; } if (pen) ctx.lineTo(px, py); else { ctx.moveTo(px, py); pen = true; } } ctx.stroke(); }

  /* ================= TOÁN 4. Tiếp tuyến & đạo hàm ================= */
  add({ id: 'tangent', sub: 'math', name: 'Đạo hàm: cát tuyến → tiếp tuyến', desc: 'Kéo điểm trên đồ thị, giảm h → cát tuyến tiến tới tiếp tuyến; hệ số góc chính là đạo hàm.',
    thumb: '<path d="M8 70q50-90 104-20" fill="none" stroke="#e33f8a" stroke-width="3"/><path d="M10 54l100-36" stroke="#4f6bff" stroke-width="2"/><circle cx="46" cy="40" r="4" fill="#f5a623"/>',
    run: function(host){
      var S = layout(host, 420), fi = 0, x0 = 1;
      select(S.side, 'Hàm số', FNS.map(function(f){ return [f[0]]; }), function(o, i){ fi = i; if (i === 4 && x0 <= 0) x0 = 1; });
      var sh = slider(S.side, { label: 'Khoảng h (cát tuyến)', min: 0, max: 3, step: 0.01, val: 1.5 });
      var R = readouts(S.side, [['x', 'x₀'], ['y', 'f(x₀)'], ['sec', 'Hệ số góc cát tuyến'], ['d', "f'(x₀)"], ['eq', 'Tiếp tuyến']]);
      note(S.side, "f'(x₀) = lim (h→0) [f(x₀+h) − f(x₀)] / h. Kéo h về 0: đường xanh (cát tuyến) trùng với đường cam (tiếp tuyến). f'(x₀) = 0 tại điểm cực trị.");
      var undrag = drag(S, function(m){ return true; }, function(m){ var s = Math.min(S.w, S.h) / 12; x0 = Math.round((m.x - S.w / 2) / s * 20) / 20; });
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, s = Math.min(w, h) / 12, cx = w / 2, cy = h / 2 + (fi === 3 ? s * 3 : 0), F = FNS[fi], hv = sh.get();
        ctx.clearRect(0, 0, w, h); axes(ctx, c, w, h, cx, cy, s); plot(ctx, F[1], w, cx, cy, s, c.math);
        var y0 = F[1](x0), d = F[2](x0);
        if (!isFinite(y0)) { R('x', fmt(x0, 2)); R('y', 'không xác định'); return; }
        var P = { x: cx + x0 * s, y: cy - y0 * s };
        if (isFinite(d)) { ctx.strokeStyle = '#f2711c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, P.y + (P.x) * d); ctx.lineTo(w, P.y - (w - P.x) * d); ctx.stroke(); }
        var sec = NaN;
        if (hv > 0.005) { var y1 = F[1](x0 + hv); if (isFinite(y1)) { sec = (y1 - y0) / hv; var Q = { x: cx + (x0 + hv) * s, y: cy - y1 * s }; ctx.strokeStyle = '#4f6bff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, P.y + P.x * sec); ctx.lineTo(w, P.y - (w - P.x) * sec); ctx.stroke(); ctx.fillStyle = '#4f6bff'; ctx.beginPath(); ctx.arc(Q.x, Q.y, 6, 0, 7); ctx.fill(); ctx.setLineDash([3, 3]); ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.stroke(); ctx.setLineDash([]); txt(ctx, 'h', (P.x + Q.x) / 2, P.y + 14, c.axis, 12, 'center'); } }
        ctx.fillStyle = '#f5a623'; ctx.beginPath(); ctx.arc(P.x, P.y, 8, 0, 7); ctx.fill();
        txt(ctx, F[0] + '   (kéo ngang trên hình để di chuyển điểm)', 10, 20, c.math, 13);
        R('x', fmt(x0, 2)); R('y', fmt(y0, 3)); R('sec', isFinite(sec) ? fmt(sec, 3) : '—'); R('d', fmt(d, 3)); R('eq', 'y = ' + fmt(d, 2) + '(x − ' + fmt(x0, 2) + ') + ' + fmt(y0, 2));
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= TOÁN 5. Tích phân – tổng Riemann ================= */
  add({ id: 'integral', sub: 'math', name: 'Tích phân: diện tích dưới đồ thị', desc: 'Chia miền thành n hình chữ nhật/hình thang; tăng n để tổng tiến tới giá trị tích phân đúng.',
    thumb: '<path d="M10 70h100" stroke="#9aa4c8"/><rect x="20" y="50" width="14" height="20" fill="#d5e3ff" stroke="#4f6bff"/><rect x="34" y="38" width="14" height="32" fill="#d5e3ff" stroke="#4f6bff"/><rect x="48" y="28" width="14" height="42" fill="#d5e3ff" stroke="#4f6bff"/><rect x="62" y="22" width="14" height="48" fill="#d5e3ff" stroke="#4f6bff"/><path d="M14 60q40-50 80-44" fill="none" stroke="#e33f8a" stroke-width="3"/>',
    run: function(host){
      var S = layout(host, 420), fi = 0, meth = 0;
      select(S.side, 'Hàm số', FNS.map(function(f){ return [f[0]]; }), function(o, i){ fi = i; });
      select(S.side, 'Cách tính', [['Hình chữ nhật (mút trái)'], ['Hình chữ nhật (mút phải)'], ['Hình chữ nhật (điểm giữa)'], ['Hình thang']], function(o, i){ meth = i; });
      var sa = slider(S.side, { label: 'Cận dưới a', min: -3, max: 3, step: 0.1, val: 0 }), sb = slider(S.side, { label: 'Cận trên b', min: -3, max: 4, step: 0.1, val: 2 }), sn = slider(S.side, { label: 'Số phần n', min: 1, max: 100, step: 1, val: 6, fmt: function(v){ return v; } });
      var R = readouts(S.side, [['s', 'Tổng xấp xỉ'], ['e', 'Giá trị đúng'], ['err', 'Sai số']]);
      note(S.side, '∫ₐᵇ f(x)dx = F(b) − F(a). Phần nằm <b>dưới</b> trục hoành được tính là âm.');
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, s = Math.min(w, h) / 10, cx = w * 0.35, cy = h * 0.7, F = FNS[fi], a = sa.get(), b = sb.get(), n = sn.get();
        if (fi === 4 && a < 0) a = 0;
        ctx.clearRect(0, 0, w, h); axes(ctx, c, w, h, cx, cy, s);
        var dx = (b - a) / n, sum = 0;
        for (var i = 0; i < n; i++) {
          var xl = a + i * dx, xr = xl + dx, yl = F[1](xl), yr = F[1](xr), ym = F[1](xl + dx / 2), area, X1 = cx + xl * s, X2 = cx + xr * s;
          ctx.fillStyle = 'rgba(79,107,255,.18)'; ctx.strokeStyle = '#4f6bff'; ctx.lineWidth = 1;
          if (meth === 3) { area = (yl + yr) / 2 * dx; ctx.beginPath(); ctx.moveTo(X1, cy); ctx.lineTo(X1, cy - yl * s); ctx.lineTo(X2, cy - yr * s); ctx.lineTo(X2, cy); ctx.closePath(); ctx.fill(); ctx.stroke(); }
          else { var hy = meth === 0 ? yl : meth === 1 ? yr : ym; area = hy * dx; ctx.fillRect(X1, Math.min(cy, cy - hy * s), X2 - X1, Math.abs(hy * s)); ctx.strokeRect(X1, Math.min(cy, cy - hy * s), X2 - X1, Math.abs(hy * s)); }
          if (isFinite(area)) sum += area;
        }
        plot(ctx, F[1], w, cx, cy, s, c.math);
        txt(ctx, 'a', cx + a * s, cy + 16, c.text, 13, 'center'); txt(ctx, 'b', cx + b * s, cy + 16, c.text, 13, 'center');
        var exact = F[3](b) - F[3](a);
        R('s', fmt(sum, 4)); R('e', isFinite(exact) ? fmt(exact, 4) : '—'); R('err', isFinite(exact) ? fmt(Math.abs(sum - exact), 4) : '—');
      });
      return stop;
    } });

  /* ================= TOÁN 6. Tam giác & các đường đặc biệt ================= */
  add({ id: 'triangle', sub: 'math', name: 'Tam giác: các đường & tâm đặc biệt', desc: 'Kéo 3 đỉnh: đường cao, trung tuyến, phân giác, trung trực, trọng tâm, trực tâm, tâm đường tròn ngoại/nội tiếp.',
    thumb: '<path d="M20 70L60 10l44 60z" fill="#fde7f0" stroke="#e33f8a" stroke-width="2"/><circle cx="62" cy="50" r="24" fill="none" stroke="#4f6bff" stroke-dasharray="3 3"/><circle cx="61" cy="50" r="3" fill="#10a874"/>',
    run: function(host){
      var S = layout(host, 420), P = [{ x: 0.25, y: 0.8 }, { x: 0.45, y: 0.18 }, { x: 0.82, y: 0.8 }], di = -1;
      var on = { med: true, alt: false, bis: false, perp: false, circ: false, inc: false };
      [['med', 'Trung tuyến & trọng tâm G'], ['alt', 'Đường cao & trực tâm H'], ['bis', 'Phân giác & tâm nội tiếp I'], ['perp', 'Trung trực & tâm ngoại tiếp O'], ['circ', 'Đường tròn ngoại tiếp'], ['inc', 'Đường tròn nội tiếp']].forEach(function(k){ check(S.side, k[1], on[k[0]], function(v){ on[k[0]] = v; }); });
      var R = readouts(S.side, [['abc', 'Ba cạnh a, b, c'], ['ang', 'Góc A, B, C'], ['sum', 'Tổng ba góc'], ['S', 'Diện tích'], ['type', 'Loại tam giác']]);
      var undrag = drag(S, function(m){ di = -1; P.forEach(function(p, i){ if (Math.hypot(m.x - p.x * S.w, m.y - p.y * S.h) < 20) di = i; }); return di >= 0; }, function(m){ P[di].x = clamp(m.x / S.w, 0.03, 0.97); P[di].y = clamp(m.y / S.h, 0.05, 0.95); });
      function L(p, q){ return Math.hypot(p.x - q.x, p.y - q.y); }
      function line(ctx, p, q, col, dash){ ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash(dash ? [5, 4] : []); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.setLineDash([]); }
      function dot(ctx, p, col, lab){ ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fill(); txt(ctx, lab, p.x + 7, p.y - 6, col, 13); }
      function foot(p, a, b){ var dx = b.x - a.x, dy = b.y - a.y, t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy); return { x: a.x + t * dx, y: a.y + t * dy }; }
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, A = { x: P[0].x * w, y: P[0].y * h }, B = { x: P[1].x * w, y: P[1].y * h }, Cc = { x: P[2].x * w, y: P[2].y * h };
        ctx.clearRect(0, 0, w, h);
        var a = L(B, Cc), b = L(A, Cc), cc = L(A, B), unit = Math.min(w, h) / 10;
        ctx.fillStyle = 'rgba(227,63,138,.08)'; ctx.strokeStyle = c.math; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(Cc.x, Cc.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        var D = 2 * (A.x * (B.y - Cc.y) + B.x * (Cc.y - A.y) + Cc.x * (A.y - B.y));
        var O = { x: ((A.x * A.x + A.y * A.y) * (B.y - Cc.y) + (B.x * B.x + B.y * B.y) * (Cc.y - A.y) + (Cc.x * Cc.x + Cc.y * Cc.y) * (A.y - B.y)) / D, y: ((A.x * A.x + A.y * A.y) * (Cc.x - B.x) + (B.x * B.x + B.y * B.y) * (A.x - Cc.x) + (Cc.x * Cc.x + Cc.y * Cc.y) * (B.x - A.x)) / D };
        var G = { x: (A.x + B.x + Cc.x) / 3, y: (A.y + B.y + Cc.y) / 3 }, Hh = { x: A.x + B.x + Cc.x - 2 * O.x, y: A.y + B.y + Cc.y - 2 * O.y };
        var I = { x: (a * A.x + b * B.x + cc * Cc.x) / (a + b + cc), y: (a * A.y + b * B.y + cc * Cc.y) / (a + b + cc) };
        var area = Math.abs(D) / 4, r = 2 * area / (a + b + cc), Rr = L(O, A);
        var mid = function(p, q){ return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; };
        if (on.med) { line(ctx, A, mid(B, Cc), '#10a874'); line(ctx, B, mid(A, Cc), '#10a874'); line(ctx, Cc, mid(A, B), '#10a874'); dot(ctx, G, '#10a874', 'G'); }
        if (on.alt) { [[A, B, Cc], [B, A, Cc], [Cc, A, B]].forEach(function(t){ var f = foot(t[0], t[1], t[2]); line(ctx, t[0], f, '#f2711c'); line(ctx, t[1], f, '#f2711c', true); }); dot(ctx, Hh, '#f2711c', 'H'); }
        if (on.bis) { [[A, B, Cc, a, b, cc], [B, A, Cc, b, a, cc], [Cc, A, B, cc, a, b]].forEach(function(t){ var p = t[0], q = t[1], s2 = t[2], lq = L(p, s2), ls = L(p, q), d = { x: (q.x * lq + s2.x * ls) / (lq + ls), y: (q.y * lq + s2.y * ls) / (lq + ls) }; line(ctx, p, d, '#8b5cf6'); }); dot(ctx, I, '#8b5cf6', 'I'); }
        if (on.perp) { [[A, B], [B, Cc], [A, Cc]].forEach(function(t){ var m2 = mid(t[0], t[1]); line(ctx, m2, O, '#4f6bff', true); }); dot(ctx, O, '#4f6bff', 'O'); }
        if (on.circ) { ctx.strokeStyle = '#4f6bff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(O.x, O.y, Rr, 0, 7); ctx.stroke(); }
        if (on.inc) { ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(I.x, I.y, r, 0, 7); ctx.stroke(); }
        if (on.med && on.alt && on.perp) { line(ctx, O, Hh, '#e5484d', true); txt(ctx, 'đường thẳng Euler', (O.x + Hh.x) / 2, (O.y + Hh.y) / 2 - 8, '#e5484d', 11); }
        [[A, 'A'], [B, 'B'], [Cc, 'C']].forEach(function(t){ ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(t[0].x, t[0].y, 8, 0, 7); ctx.fill(); txt(ctx, t[1], t[0].x - 4, t[0].y - 14, c.ink, 15); });
        var angA = Math.acos(clamp((b * b + cc * cc - a * a) / (2 * b * cc), -1, 1)) * 180 / Math.PI, angB = Math.acos(clamp((a * a + cc * cc - b * b) / (2 * a * cc), -1, 1)) * 180 / Math.PI, angC = 180 - angA - angB;
        var mx = Math.max(angA, angB, angC), type = Math.abs(mx - 90) < 1 ? 'vuông' : mx > 90 ? 'tù' : 'nhọn';
        if (Math.abs(a - b) < 3 && Math.abs(b - cc) < 3) type = 'đều'; else if (Math.abs(a - b) < 3 || Math.abs(b - cc) < 3 || Math.abs(a - cc) < 3) type += ' cân';
        R('abc', [a, b, cc].map(function(v){ return fmt(v / unit, 2); }).join(' ; ')); R('ang', [angA, angB, angC].map(function(v){ return fmt(v, 1) + '°'; }).join(' ; ')); R('sum', fmt(angA + angB + angC, 1) + '°'); R('S', fmt(area / unit / unit, 2)); R('type', 'Tam giác ' + type);
      });
      return function(){ stop(); undrag(); };
    } });

  /* ================= TOÁN 7. Cấp số cộng – cấp số nhân ================= */
  add({ id: 'sequence', sub: 'math', name: 'Cấp số cộng & cấp số nhân', desc: 'Chỉnh u₁, công sai d hoặc công bội q — xem dãy số lớn lên tuyến tính hay bùng nổ; ứng dụng lãi kép.',
    thumb: '<rect x="10" y="62" width="10" height="8" fill="#4f6bff"/><rect x="24" y="54" width="10" height="16" fill="#4f6bff"/><rect x="38" y="46" width="10" height="24" fill="#4f6bff"/><rect x="62" y="64" width="10" height="6" fill="#e33f8a"/><rect x="76" y="58" width="10" height="12" fill="#e33f8a"/><rect x="90" y="44" width="10" height="26" fill="#e33f8a"/><rect x="104" y="14" width="10" height="56" fill="#e33f8a"/>',
    run: function(host){
      var S = layout(host, 420), kind = 0;
      select(S.side, 'Loại dãy', [['Cấp số cộng: uₙ = u₁ + (n−1)d'], ['Cấp số nhân: uₙ = u₁·qⁿ⁻¹'], ['Lãi kép: A = A₀(1 + r)ⁿ']], function(o, i){ kind = i; });
      var su = slider(S.side, { label: 'u₁ (hoặc tiền gốc, triệu)', min: -10, max: 100, step: 1, val: 2, fmt: function(v){ return v; } });
      var sd = slider(S.side, { label: 'd / q / lãi suất r (%)', min: -5, max: 10, step: 0.1, val: 2 });
      var sn = slider(S.side, { label: 'Số số hạng n', min: 2, max: 30, step: 1, val: 10, fmt: function(v){ return v; } });
      var R = readouts(S.side, [['f', 'Công thức'], ['un', 'Số hạng thứ n'], ['sn', 'Tổng n số hạng Sₙ']]);
      note(S.side, 'Cấp số cộng: Sₙ = n(u₁ + uₙ)/2. Cấp số nhân (q ≠ 1): Sₙ = u₁(qⁿ − 1)/(q − 1). Lãi kép là một cấp số nhân với q = 1 + r.');
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, u1 = su.get(), d = sd.get(), n = sn.get(), vals = [];
        for (var i = 0; i < n; i++) vals.push(kind === 0 ? u1 + i * d : kind === 1 ? u1 * Math.pow(d, i) : u1 * Math.pow(1 + d / 100, i + 1));
        ctx.clearRect(0, 0, w, h);
        var mx = Math.max.apply(null, vals.map(Math.abs).concat([1e-9])), base = h / 2 + (vals.every(function(v){ return v >= 0; }) ? h * 0.38 : 0), sc = (vals.every(function(v){ return v >= 0; }) ? h * 0.78 : h * 0.4) / mx, bw = (w - 40) / n;
        ctx.strokeStyle = c.axis; ctx.beginPath(); ctx.moveTo(20, base); ctx.lineTo(w - 20, base); ctx.stroke();
        vals.forEach(function(v, i){ var x = 20 + i * bw; ctx.fillStyle = kind === 0 ? '#4f6bff' : kind === 1 ? '#e33f8a' : '#10a874'; ctx.fillRect(x + 3, v >= 0 ? base - v * sc : base, bw - 6, Math.abs(v * sc)); if (bw > 26) txt(ctx, fmt(v, Math.abs(v) < 100 ? 2 : 0), x + bw / 2, v >= 0 ? base - v * sc - 5 : base - v * sc + 14, c.text, 10, 'center'); });
        var sum = vals.reduce(function(a, b){ return a + b; }, 0);
        R('f', kind === 0 ? 'uₙ = ' + u1 + ' + (n−1)·' + fmt(d, 1) : kind === 1 ? 'uₙ = ' + u1 + '·' + fmt(d, 1) + 'ⁿ⁻¹' : 'A = ' + u1 + '·(1 + ' + fmt(d / 100, 3) + ')ⁿ');
        R('un', fmt(vals[n - 1], 3) + (kind === 2 ? ' triệu' : '')); R('sn', kind === 2 ? 'Lãi: ' + fmt(vals[n - 1] - u1, 2) + ' triệu' : fmt(sum, 3));
      });
      return stop;
    } });

  /* ================= TOÁN 8. Hệ hai phương trình bậc nhất ================= */
  add({ id: 'linsys', sub: 'math', name: 'Hệ hai phương trình bậc nhất', desc: 'Mỗi phương trình là một đường thẳng; nghiệm là giao điểm — cắt nhau, song song hay trùng nhau.',
    thumb: '<path d="M10 70L110 10" stroke="#e33f8a" stroke-width="3"/><path d="M10 20L110 64" stroke="#4f6bff" stroke-width="3"/><circle cx="58" cy="41" r="5" fill="#f5a623"/>',
    run: function(host){
      var S = layout(host, 420);
      var v = [['a₁', 1], ['b₁', 1], ['c₁', 5], ['a₂', 2], ['b₂', -1], ['c₂', 1]].map(function(o){ return slider(S.side, { label: o[0], min: -6, max: 6, step: 0.5, val: o[1] }); });
      var R = readouts(S.side, [['e1', '(d₁)'], ['e2', '(d₂)'], ['D', 'Định thức D'], ['sol', 'Nghiệm']]);
      note(S.side, 'D = a₁b₂ − a₂b₁. D ≠ 0 → nghiệm duy nhất x = Dₓ/D, y = Dᵧ/D (quy tắc Cramer).');
      function eq(a, b, cc){ return fmt(a, 1) + 'x ' + (b >= 0 ? '+ ' : '− ') + fmt(Math.abs(b), 1) + 'y = ' + fmt(cc, 1); }
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, s = Math.min(w, h) / 16, cx = w / 2, cy = h / 2;
        var a1 = v[0].get(), b1 = v[1].get(), c1 = v[2].get(), a2 = v[3].get(), b2 = v[4].get(), c2 = v[5].get();
        ctx.clearRect(0, 0, w, h); axes(ctx, c, w, h, cx, cy, s);
        function draw(a, b, cc, col){ ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); if (Math.abs(b) > 1e-9) { var x1 = -cx / s, x2 = (w - cx) / s; ctx.moveTo(0, cy - (cc - a * x1) / b * s); ctx.lineTo(w, cy - (cc - a * x2) / b * s); } else if (Math.abs(a) > 1e-9) { var X = cc / a; ctx.moveTo(cx + X * s, 0); ctx.lineTo(cx + X * s, h); } ctx.stroke(); }
        draw(a1, b1, c1, c.math); draw(a2, b2, c2, '#4f6bff');
        var D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1, sol;
        if (Math.abs(D) > 1e-9) { var X = Dx / D, Y = Dy / D; ctx.fillStyle = '#f5a623'; ctx.beginPath(); ctx.arc(cx + X * s, cy - Y * s, 8, 0, 7); ctx.fill(); sol = '(' + fmt(X, 3) + '; ' + fmt(Y, 3) + ')'; }
        else sol = Math.abs(Dx) < 1e-9 && Math.abs(Dy) < 1e-9 ? 'Vô số nghiệm (trùng nhau)' : 'Vô nghiệm (song song)';
        R('e1', eq(a1, b1, c1)); R('e2', eq(a2, b2, c2)); R('D', fmt(D, 2)); R('sol', sol);
      });
      return stop;
    } });

  /* ================= TOÁN 9. Biến đổi đồ thị ================= */
  add({ id: 'transform', sub: 'math', name: 'Biến đổi đồ thị: tịnh tiến & co giãn', desc: 'y = a·f(b(x − h)) + k: kéo a, b, h, k để thấy đồ thị dịch chuyển, co giãn, lật.',
    thumb: '<path d="M10 60q20-50 40 0" fill="none" stroke="#9aa4c8" stroke-width="2" stroke-dasharray="3 3"/><path d="M50 40q20-50 40 0" fill="none" stroke="#e33f8a" stroke-width="3"/><path d="M34 30l24 0" stroke="#1d2747" stroke-width="2"/>',
    run: function(host){
      var S = layout(host, 420), fi = 0;
      var BASE = [['x²', function(x){ return x * x; }], ['|x|', Math.abs], ['√x', function(x){ return x < 0 ? NaN : Math.sqrt(x); }], ['sin x', Math.sin], ['1/x', function(x){ return 1 / x; }], ['2ˣ', function(x){ return Math.pow(2, x); }]];
      select(S.side, 'Hàm gốc f(x)', BASE.map(function(b){ return ['f(x) = ' + b[0]]; }), function(o, i){ fi = i; });
      var sa = slider(S.side, { label: 'a (co giãn dọc, lật)', min: -3, max: 3, step: 0.1, val: 1 }), sb = slider(S.side, { label: 'b (co giãn ngang)', min: -3, max: 3, step: 0.1, val: 1 }), shh = slider(S.side, { label: 'h (tịnh tiến ngang)', min: -5, max: 5, step: 0.5, val: 0 }), sk = slider(S.side, { label: 'k (tịnh tiến dọc)', min: -5, max: 5, step: 0.5, val: 0 });
      var R = readouts(S.side, [['f', 'Hàm mới'], ['m', 'Ý nghĩa']]);
      note(S.side, 'h > 0: dịch sang <b>phải</b> h đơn vị; k > 0: dịch <b>lên</b>. a < 0: lật qua trục hoành; |a| > 1: kéo giãn theo chiều dọc.');
      var stop = loop(function(){
        var c = C(), ctx = S.ctx, w = S.w, h = S.h, s = Math.min(w, h) / 14, cx = w / 2, cy = h / 2, f = BASE[fi][1], a = sa.get(), b = sb.get(), hh = shh.get(), k = sk.get();
        ctx.clearRect(0, 0, w, h); axes(ctx, c, w, h, cx, cy, s);
        ctx.setLineDash([5, 5]); plot(ctx, f, w, cx, cy, s, c.axis, 2); ctx.setLineDash([]);
        plot(ctx, function(x){ var y = a * f(b * (x - hh)) + k; return Math.abs(y) > 1e4 ? NaN : y; }, w, cx, cy, s, c.math, 3);
        var parts = [];
        if (hh) parts.push('dịch ' + (hh > 0 ? 'phải ' : 'trái ') + fmt(Math.abs(hh), 1));
        if (k) parts.push('dịch ' + (k > 0 ? 'lên ' : 'xuống ') + fmt(Math.abs(k), 1));
        if (a < 0) parts.push('lật qua Ox'); if (Math.abs(Math.abs(a) - 1) > 0.05) parts.push((Math.abs(a) > 1 ? 'giãn dọc ×' : 'co dọc ×') + fmt(Math.abs(a), 1));
        if (b < 0) parts.push('lật qua Oy'); if (Math.abs(Math.abs(b) - 1) > 0.05) parts.push((Math.abs(b) > 1 ? 'co ngang ÷' : 'giãn ngang ÷') + fmt(Math.abs(b), 1));
        R('f', 'y = ' + fmt(a, 1) + '·f(' + fmt(b, 1) + '(x ' + (hh >= 0 ? '− ' : '+ ') + fmt(Math.abs(hh), 1) + ')) ' + (k >= 0 ? '+ ' : '− ') + fmt(Math.abs(k), 1)); R('m', parts.join(', ') || 'giữ nguyên');
        txt(ctx, 'nét đứt: f(x) = ' + BASE[fi][0], 10, 20, c.axis, 12);
      });
      return stop;
    } });
})();
