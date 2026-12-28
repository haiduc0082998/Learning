/* =========================================================
   Hóa chất & cơ thể — điều gì xảy ra khi hóa chất tiếp xúc với cơ thể
   Mục tiêu: hiểu tác hại, cơ chế ở mức sách giáo khoa và SƠ CỨU ĐÚNG.
   Người học đóng vai người sơ cứu: chọn đúng → tổn thương dừng lại.
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, fmt = LV.fmt, esc = LV.esc;
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

  /* ---------- Hành động sơ cứu dùng chung ---------- */
  var ACT = {
    rinse: ['🚿 Rửa ngay dưới vòi nước sạch chảy liên tục 15–20 phút', true, 'Nước pha loãng và cuốn trôi hóa chất — đây là việc QUAN TRỌNG NHẤT và phải làm ngay.'],
    strip: ['👕 Cởi bỏ quần áo, đồng hồ, nhẫn dính hóa chất', true, 'Vải thấm hóa chất sẽ tiếp tục gây bỏng nếu còn áp vào da.'],
    neutral: ['⚗️ Đổ chất bazơ / axit lên để trung hòa', false, 'SAI! Phản ứng trung hòa TỎA NHIỆT làm bỏng nặng thêm, lại dễ dùng sai lượng. Chỉ dùng nước sạch.'],
    rub: ['🧽 Chà xát mạnh bằng khăn', false, 'SAI! Chà xát làm hóa chất thấm sâu và làm rách da đã tổn thương.'],
    paste: ['🦷 Bôi kem đánh răng, mỡ, nước mắm', false, 'SAI! Mẹo dân gian này giữ hóa chất lại trên da và gây nhiễm trùng.'],
    doctor: ['🏥 Che vết bỏng bằng gạc sạch, đưa đến cơ sở y tế', true, 'Bỏng hóa chất cần được bác sĩ đánh giá độ sâu và điều trị.'],
    eyerinse: ['👁️ Rửa mắt dưới nước sạch ít nhất 15 phút, banh rộng mi mắt', true, 'Rửa càng sớm càng giữ được giác mạc. Nghiêng đầu để nước chảy từ khóe trong ra ngoài, không chảy sang mắt lành.'],
    eyerub: ['✋ Dụi mắt cho đỡ cay', false, 'SAI! Dụi mắt làm hóa chất lan rộng và trầy xước giác mạc.'],
    eyedrop: ['💧 Tự nhỏ thuốc nhỏ mắt hoặc sữa', false, 'SAI! Chỉ rửa bằng nước sạch rồi đến bệnh viện mắt ngay.'],
    eyedoc: ['🏥 Đến ngay bệnh viện / khoa mắt', true, 'Hóa chất vào mắt luôn là cấp cứu, kể cả khi đã đỡ cay.'],
    leave: ['🏃 Rời khỏi khu vực, ra nơi thoáng khí ngay', true, 'Ngừng hít thêm khí độc là ưu tiên số một.'],
    high: ['⛰️ Di chuyển lên chỗ cao, ngược chiều gió', true, 'Khí clo NẶNG hơn không khí (M = 71 > 29) nên đọng ở chỗ thấp.'],
    low: ['⬇️ Cúi thấp sát mặt đất cho an toàn', false, 'SAI với khí clo! Clo nặng hơn không khí, tích tụ ở chỗ trũng, tầng hầm.'],
    cloth: ['😷 Che mũi miệng bằng khăn ướt khi thoát ra', true, 'Khăn ướt giữ lại một phần khí tan trong nước và bụi, giúp thở bớt rát trong lúc thoát ra.'],
    stay: ['🔍 Ở lại tìm chỗ rò rỉ để khóa', false, 'SAI! Người không có đồ bảo hộ tuyệt đối không ở lại. Hãy báo 114/115 và người có chuyên môn.'],
    er: ['🚑 Gọi 115 / đến viện kể cả khi thấy đã đỡ', true, 'Phù phổi do khí độc có thể xuất hiện MUỘN sau vài giờ, nên phải được theo dõi.'],
    call: ['📞 Gọi cấp cứu 115 ngay', true, 'Ngộ độc qua đường tiêu hóa cần xử trí tại bệnh viện càng sớm càng tốt.'],
    mouth: ['🥛 Súc miệng bằng nước sạch (nếu tỉnh táo), nhổ ra', true, 'Giúp loại bỏ hóa chất còn trong miệng. Không cố uống nhiều.'],
    vomit: ['🤮 Móc họng gây nôn', false, 'SAI! Với chất ăn mòn, nôn ra sẽ đốt cháy thực quản lần thứ hai và dễ sặc vào phổi.'],
    antidote: ['🍋 Cho uống giấm / chất ngược tính để trung hòa', false, 'SAI! Phản ứng tỏa nhiệt, sinh khí làm tổn thương dạ dày nặng hơn.'],
    bottle: ['🧴 Mang theo vỏ chai / nhãn hóa chất đến viện', true, 'Bác sĩ biết đúng chất gì thì điều trị nhanh và chính xác hơn.'],
    wait: ['⏳ Nằm nghỉ chờ xem có đỡ không', false, 'SAI! Chờ đợi làm mất “thời gian vàng” để cấp cứu.'],
    open: ['🪟 Mở toang cửa, tắt nguồn phát khí (bếp than, máy nổ)', true, 'Đưa không khí sạch vào, ngăn khí độc sinh thêm.'],
    carry: ['🧍 Đưa nạn nhân ra ngoài nơi thoáng, nới lỏng quần áo', true, 'Thở khí sạch giúp CO dần tách khỏi hồng cầu.'],
    sleep: ['😴 Để nạn nhân ngủ tiếp cho khỏe', false, 'SAI! Buồn ngủ, lơ mơ chính là dấu hiệu ngộ độc CO đang nặng lên.'],
    cpr: ['❤️ Nếu ngừng thở: hô hấp nhân tạo, ép tim (người đã được tập huấn)', true, 'Duy trì oxy lên não trong lúc chờ xe cấp cứu.'],
    evac: ['🪟 Mở cửa sổ, cho mọi người (nhất là trẻ nhỏ) ra khỏi phòng', true, 'Giảm nồng độ hơi thủy ngân trong phòng.'],
    sulfur: ['🟡 Rắc bột lưu huỳnh lên chỗ thủy ngân rơi vãi', true, 'Hg + S → HgS: thủy ngân chuyển thành chất rắn ít bay hơi, dễ thu gom.'],
    vacuum: ['🧹 Dùng máy hút bụi hoặc chổi quét', false, 'SAI! Máy hút bụi làm thủy ngân bay hơi và phát tán khắp phòng; chổi làm giọt vỡ nhỏ, lan rộng.'],
    card: ['📄 Gom bằng giấy cứng, cho vào lọ kín có nước, đem đến nơi thu gom', true, 'Không đổ thủy ngân vào bồn rửa hay thùng rác thường.'],
    bottle2: ['🍶 Mang theo chai rượu đã uống, kể rõ cho bác sĩ', true, 'Giúp xác định ngộ độc methanol để điều trị đặc hiệu sớm.']
  };

  /* ---------- Hóa chất ---------- */
  var CH = [
    { id: 'hcl', n: 'Axit clohiđric HCl', ico: '🧪', haz: ['corr'], routes: ['skin', 'eye', 'inhale', 'ingest'], color: '#cfe6ff',
      fact: 'Axit mạnh. Dung dịch đặc (~37%) bốc “khói” trắng do khí HCl gặp hơi ẩm. Dạ dày người cũng tiết HCl loãng (pH ~1,5–3,5) nhưng được lớp chất nhầy bảo vệ.',
      mech: { skin: 'H⁺ làm <b>biến tính, đông tụ prôtêin</b> của tế bào da → tế bào chết (hoại tử đông). Lớp mô chết tạo vảy cứng phần nào cản axit thấm sâu.', eye: 'Axit làm đông tụ prôtêin giác mạc → giác mạc mờ đục, đau rát dữ dội.', inhale: 'Hơi HCl tan vào lớp nước trên niêm mạc mũi, họng, khí quản → bỏng niêm mạc, ho, co thắt phế quản.', ingest: 'Bỏng miệng, thực quản, dạ dày; có thể gây thủng thực quản/dạ dày.' },
      eq: 'H⁺ + prôtêin → prôtêin đông tụ (biến tính)', speed: 1, deep: 0.6 },
    { id: 'naoh', n: 'Xút NaOH (bazơ mạnh)', ico: '🧴', haz: ['corr'], routes: ['skin', 'eye', 'ingest'], color: '#f1f1ff',
      fact: 'Có trong chất thông cống, nước tẩy dầu mỡ. Bazơ mạnh thường còn <b>nguy hiểm hơn axit</b> với da và mắt vì thấm sâu.',
      mech: { skin: 'OH⁻ <b>xà phòng hóa chất béo</b> và phân hủy prôtêin của tế bào → mô bị <b>hóa lỏng</b> (hoại tử hóa lỏng), bazơ tiếp tục thấm sâu. Ban đầu chỉ thấy <b>trơn nhờn</b>, ít đau nên dễ chủ quan.', eye: 'Bazơ thấm rất nhanh qua giác mạc vào trong mắt → có thể gây <b>mù vĩnh viễn</b>. Đây là một trong những cấp cứu mắt nặng nhất.', ingest: 'Bỏng thực quản rất nặng, về sau có thể gây hẹp thực quản.' },
      eq: 'Chất béo + NaOH → xà phòng + glixerol (phá màng tế bào)', speed: 0.8, deep: 1 },
    { id: 'h2so4', n: 'Axit sunfuric đặc H₂SO₄', ico: '⚗️', haz: ['corr'], routes: ['skin', 'eye', 'ingest'], color: '#fbf7e6',
      fact: 'Rất <b>háo nước</b> và tỏa nhiệt mạnh khi gặp nước. Từng bị kẻ xấu dùng tạt vào người gây thương tật suốt đời — hành vi phạm tội nghiêm trọng.',
      mech: { skin: 'H₂SO₄ đặc <b>hút nước</b> khỏi mô (than hóa, vết bỏng màu đen) đồng thời tỏa nhiệt → vừa bỏng hóa chất vừa bỏng nhiệt, rất sâu.', eye: 'Phá hủy giác mạc nhanh, nguy cơ mù rất cao.', ingest: 'Than hóa và thủng ống tiêu hóa.' },
      eq: '(C₆H₁₀O₅)ₙ —H₂SO₄ đặc→ C + H₂O  (mô bị than hóa)', speed: 1.4, deep: 1 },
    { id: 'cl2', n: 'Khí clo Cl₂', ico: '☁️', haz: ['tox', 'oxid'], routes: ['inhale', 'eye'], color: '#cfe86a',
      fact: 'Khí màu vàng lục, mùi hắc, <b>nặng hơn không khí</b>. Dùng để khử trùng nước. Có thể sinh ra khi <b>trộn nước Javel (chất tẩy) với chất tẩy rửa có axit</b> — tuyệt đối không trộn các chất tẩy rửa với nhau. Trong Thế chiến I, clo từng bị dùng làm vũ khí hóa học (Ypres, 1915) — nay bị cấm theo Công ước Cấm vũ khí hóa học.',
      mech: { inhale: 'Trên niêm mạc ẩm, clo phản ứng với nước tạo <b>HCl</b> và <b>HClO</b> (chất ôxi hóa mạnh) → phá hủy tế bào lót đường thở và phế nang. Nồng độ thấp: chảy nước mắt, rát họng, ho. Nồng độ cao: co thắt phế quản, <b>phù phổi</b> (dịch tràn vào phế nang) — có thể xuất hiện <b>muộn sau nhiều giờ</b> và đe dọa tính mạng.', eye: 'HCl và HClO sinh ra trên bề mặt mắt gây cay, chảy nước mắt, viêm kết mạc.' },
      eq: 'Cl₂ + H₂O ⇌ HCl + HClO', speed: 1, deep: 0.8 },
    { id: 'nh3', n: 'Khí amoniac NH₃', ico: '💨', haz: ['tox', 'corr'], routes: ['inhale', 'eye'], color: '#e6f4ff',
      fact: 'Khí không màu, <b>mùi khai</b> rất mạnh, nhẹ hơn không khí, tan rất nhiều trong nước. Dùng trong hệ thống làm lạnh, sản xuất phân đạm.',
      mech: { inhale: 'NH₃ tan vào niêm mạc ẩm tạo dung dịch bazơ → <b>bỏng kiềm</b> mũi, họng, khí quản; nồng độ cao gây phù thanh quản, phù phổi.', eye: 'Tạo bazơ trên giác mạc → bỏng kiềm, nguy cơ tổn thương sâu.' },
      eq: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', speed: 1, deep: 0.8 },
    { id: 'co', n: 'Khí CO (cacbon monoxit)', ico: '🔥', haz: ['tox', 'flam'], routes: ['inhale'], color: '#eeeeee',
      fact: '<b>Không màu, không mùi</b> — “sát thủ thầm lặng”. Sinh ra khi đốt cháy thiếu oxi: bếp than tổ ong trong phòng kín, nổ máy ô tô trong gara đóng cửa, máy phát điện trong nhà.',
      mech: { inhale: 'CO gắn với <b>hemoglobin</b> trong hồng cầu mạnh hơn O₂ khoảng <b>200–250 lần</b> → tạo HbCO, hồng cầu không chở được oxi → não và tim thiếu oxi: đau đầu, chóng mặt, buồn nôn, lơ mơ, hôn mê, tử vong.' },
      eq: 'Hb + CO → HbCO (bền hơn HbO₂ rất nhiều)', speed: 0.7, deep: 0 },
    { id: 'meoh', n: 'Methanol trong rượu giả', ico: '🍶', haz: ['tox', 'flam'], routes: ['ingest'], color: '#f8f9fa',
      fact: 'Rượu pha từ cồn công nghiệp có thể chứa <b>methanol</b> (CH₃OH) — trông, mùi giống hệt rượu thường. Ở Việt Nam đã có nhiều vụ ngộ độc tập thể gây mù và tử vong.',
      mech: { ingest: 'Gan chuyển methanol thành <b>fomanđehit</b> rồi <b>axit fomic</b> — chất độc phá hủy <b>dây thần kinh thị giác</b> (mờ mắt, mù) và gây toan máu. Triệu chứng thường xuất hiện <b>muộn 12–24 giờ</b> sau khi uống nên dễ bị bỏ qua.' },
      eq: 'CH₃OH → HCHO → HCOOH (axit fomic)', speed: 0.6, deep: 0 },
    { id: 'hg', n: 'Thủy ngân (nhiệt kế vỡ)', ico: '🌡️', haz: ['tox'], routes: ['inhale'], color: '#c0c6cf',
      fact: 'Kim loại lỏng duy nhất ở nhiệt độ thường, <b>bay hơi</b> chậm. Hơi thủy ngân không màu, không mùi.',
      mech: { inhale: 'Hơi Hg vào phổi → hấp thụ vào máu → tích lũy ở <b>não và thận</b>, gây run tay, mất ngủ, suy giảm trí nhớ, tổn thương thận. Trẻ em và phụ nữ mang thai đặc biệt nhạy cảm.' },
      eq: 'Hg (lỏng) → Hg (hơi) → máu → não, thận', speed: 0.5, deep: 0 }
  ];
  var ROUTE = { skin: ['✋ Dính vào da', 'skin'], eye: ['👁️ Bắn vào mắt', 'eye'], inhale: ['🫁 Hít vào phổi', 'lung'], ingest: ['👄 Nuốt phải', 'stomach'] };
  function actionsFor(c, r){
    if (c.id === 'co') return ['open', 'carry', 'call', 'sleep', 'cpr', 'wait'];
    if (c.id === 'hg') return ['evac', 'sulfur', 'vacuum', 'card'];
    if (c.id === 'meoh') return ['call', 'bottle2', 'vomit', 'wait'];
    if (r === 'skin') return ['rinse', 'strip', 'neutral', 'rub', 'paste', 'doctor'];
    if (r === 'eye') return ['eyerinse', 'eyerub', 'eyedrop', 'eyedoc'];
    if (r === 'inhale') return c.id === 'cl2' ? ['leave', 'high', 'low', 'cloth', 'stay', 'er'] : ['leave', 'cloth', 'stay', 'er'];
    return ['call', 'mouth', 'vomit', 'antidote', 'bottle'];
  }
  function keyAct(c, r){ return c.id === 'co' ? 'open' : c.id === 'hg' ? 'evac' : c.id === 'meoh' ? 'call' : r === 'skin' ? 'rinse' : r === 'eye' ? 'eyerinse' : r === 'inhale' ? 'leave' : 'call'; }

  /* ---------- Trạng thái ---------- */
  var st = { c: 'hcl', r: 'skin', conc: 1, t: 0, dmg: 0, run: false, stopped: false, done: {}, wrong: 0, msgs: [], parts: [] };
  var cv, ctx, W = 800, H = 440, T0 = performance.now(), lastT = performance.now();
  var BEST = LV.store.get('chembody', {});
  function C(){ return CH.filter(function(x){ return x.id === st.c; })[0]; }
  function reset(){ st.t = 0; st.dmg = 0; st.run = false; st.stopped = false; st.done = {}; st.wrong = 0; st.msgs = []; st.parts = []; side(); }

  /* ---------- Vẽ ---------- */
  function rr(x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function body(x0, y0, s){
    var c = C(), r = st.r, k = clamp(st.dmg, 0, 1);
    ctx.save(); ctx.translate(x0, y0); ctx.scale(s, s);
    ctx.fillStyle = '#ffd8be'; ctx.strokeStyle = '#d9a383'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -150, 30, 0, 7); ctx.fill(); ctx.stroke();
    rr(-42, -115, 84, 120, 26); ctx.fill(); ctx.stroke();
    rr(-70, -110, 24, 100, 12); ctx.fill(); ctx.stroke(); rr(46, -110, 24, 100, 12); ctx.fill(); ctx.stroke();
    rr(-36, 0, 30, 120, 14); ctx.fill(); ctx.stroke(); rr(6, 0, 30, 120, 14); ctx.fill(); ctx.stroke();
    // cơ quan
    var hi = function(on){ return on ? 'rgba(229,72,77,' + (0.35 + k * 0.6) + ')' : 'rgba(0,0,0,0)'; };
    ctx.fillStyle = '#f7a8b8'; ctx.beginPath(); ctx.ellipse(-16, -70, 14, 26, 0, 0, 7); ctx.ellipse(16, -70, 14, 26, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#e88aa0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -122); ctx.lineTo(0, -92); ctx.moveTo(0, -92); ctx.lineTo(-12, -80); ctx.moveTo(0, -92); ctx.lineTo(12, -80); ctx.stroke();
    ctx.fillStyle = '#f4b183'; ctx.beginPath(); ctx.ellipse(10, -28, 16, 11, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#b5523b'; ctx.beginPath(); ctx.ellipse(-12, -36, 18, 9, -0.2, 0, 7); ctx.fill();
    // vùng bị ảnh hưởng
    ctx.fillStyle = hi(true);
    if (r === 'skin') { ctx.beginPath(); ctx.arc(58, -14, 14, 0, 7); ctx.fill(); }
    if (r === 'eye') { ctx.beginPath(); ctx.arc(-10, -155, 6, 0, 7); ctx.arc(10, -155, 6, 0, 7); ctx.fill(); }
    if (r === 'inhale') { ctx.beginPath(); ctx.ellipse(-16, -70, 14, 26, 0, 0, 7); ctx.ellipse(16, -70, 14, 26, 0, 0, 7); ctx.fill(); if (c.id === 'co' || c.id === 'hg') { ctx.strokeStyle = hi(true); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-55, -30); ctx.moveTo(0, -60); ctx.lineTo(0, -150); ctx.stroke(); } }
    if (r === 'ingest') { ctx.beginPath(); ctx.ellipse(10, -28, 16, 11, 0.3, 0, 7); ctx.fill(); ctx.fillRect(-3, -125, 6, 90); if (c.id === 'meoh') { ctx.beginPath(); ctx.ellipse(-12, -36, 18, 9, -0.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(-10, -155, 6, 0, 7); ctx.arc(10, -155, 6, 0, 7); ctx.fill(); } }
    ctx.restore();
    // nhãn
    ctx.fillStyle = '#1d2747'; ctx.font = '700 12px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(ROUTE[r][0], x0, y0 + 135 * s); ctx.textAlign = 'left';
  }
  function zoom(x, y, w, h, tt){
    var c = C(), r = st.r, k = clamp(st.dmg, 0, 1);
    ctx.save(); rr(x, y, w, h, 16); ctx.clip();
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y, w, h);
    var view = c.id === 'co' ? 'blood' : c.id === 'meoh' ? 'liver' : c.id === 'hg' && r === 'inhale' ? 'lung' : ROUTE[r][1];
    if (view === 'skin') {
      var top = y + h * 0.3, L1 = h * 0.12, L2 = h * 0.3;
      ctx.fillStyle = '#e8f3ff'; ctx.fillRect(x, y, w, top - y);
      ctx.fillStyle = '#f2c9a8'; ctx.fillRect(x, top, w, L1); ctx.fillStyle = '#eaa98b'; ctx.fillRect(x, top + L1, w, L2); ctx.fillStyle = '#fbe7a6'; ctx.fillRect(x, top + L1 + L2, w, h);
      ctx.fillStyle = 'rgba(214,40,57,.6)'; for (var v = 0; v < 6; v++) { ctx.fillRect(x + 20 + v * w / 6, top + L1 + L2 * 0.6, w / 10, 4); }
      ctx.fillStyle = '#1d2747'; ctx.font = '600 11px sans-serif'; ctx.fillText('Biểu bì', x + 6, top + 14); ctx.fillText('Lớp bì (mạch máu, dây thần kinh)', x + 6, top + L1 + 16); ctx.fillText('Mô mỡ dưới da', x + 6, top + L1 + L2 + 16);
      // hóa chất trên da
      if (!st.stopped || st.t < 0.2) { ctx.fillStyle = c.id === 'h2so4' ? 'rgba(240,230,190,.9)' : 'rgba(180,215,255,.85)'; ctx.beginPath(); ctx.ellipse(x + w / 2, top - 4, w * 0.25, 12, 0, Math.PI, 0); ctx.fill(); }
      if (st.done.rinse) { ctx.strokeStyle = 'rgba(70,150,255,.7)'; ctx.lineWidth = 3; for (var d = 0; d < 10; d++) { var dx = x + w * 0.3 + d * w * 0.04, dy = y + ((tt * 200 + d * 23) % (top - y)); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx, dy + 10); ctx.stroke(); } }
      // vùng tổn thương
      var depth = (L1 + L2 + 40) * k * c.deep * (st.conc === 2 ? 1 : st.conc === 1 ? 0.7 : 0.4) + k * 10;
      var g = ctx.createLinearGradient(0, top, 0, top + depth);
      var dark = c.id === 'h2so4' ? '#1b1b1b' : c.id === 'naoh' ? '#c9b48a' : '#7a1f1f';
      g.addColorStop(0, k > 0.55 ? dark : 'rgba(229,72,77,.8)'); g.addColorStop(1, 'rgba(229,72,77,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x + w / 2, top, w * 0.22 + k * 20, depth, 0, 0, Math.PI); ctx.fill();
      if (k > 0.3 && k < 0.8 && c.id !== 'naoh') { ctx.fillStyle = 'rgba(255,250,220,.85)'; ctx.strokeStyle = 'rgba(200,150,120,.8)'; [[-30, 0], [10, -2], [40, 1]].forEach(function(b){ ctx.beginPath(); ctx.arc(x + w / 2 + b[0], top - 6 + b[1], 9, Math.PI, 0); ctx.fill(); ctx.stroke(); }); }
      ctx.fillStyle = '#1d2747'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif';
      ctx.fillText(k < 0.15 ? 'Kích ứng nhẹ, đỏ da' : k < 0.4 ? 'Bỏng độ I – II: đỏ, rát, phồng rộp' : k < 0.75 ? 'Bỏng sâu: lớp bì bị phá hủy' : 'Bỏng rất sâu: hoại tử mô, tổn thương thần kinh', x + 10, y + 22);
    } else if (view === 'eye') {
      var cx = x + w * 0.45, cy = y + h * 0.55, R = Math.min(w, h) * 0.32;
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#c9b7a6'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6b8e5a'; ctx.beginPath(); ctx.arc(cx + R * 0.55, cy, R * 0.42, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(cx + R * 0.62, cy, R * 0.18, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,' + (k * 0.85) + ')'; ctx.beginPath(); ctx.arc(cx + R * 0.55, cy, R * 0.45, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(214,40,57,' + (0.2 + k * 0.7) + ')'; ctx.lineWidth = 1.5; for (var v2 = 0; v2 < 12; v2++) { var a = v2 * 0.5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.quadraticCurveTo(cx + Math.cos(a + 0.2) * R * 0.75, cy + Math.sin(a + 0.2) * R * 0.75, cx + Math.cos(a) * R * 0.6, cy + Math.sin(a) * R * 0.6); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(80,150,255,.8)'; ctx.lineWidth = 2; if (st.done.eyerinse) for (var d2 = 0; d2 < 8; d2++) { var yy = y + ((tt * 160 + d2 * 30) % h); ctx.beginPath(); ctx.moveTo(cx + R * 1.05, yy); ctx.lineTo(cx + R * 1.05, yy + 12); ctx.stroke(); }
      ctx.fillStyle = '#1d2747'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif'; ctx.fillText(k < 0.2 ? 'Cay, chảy nước mắt' : k < 0.5 ? 'Viêm, trầy giác mạc' : k < 0.8 ? 'Giác mạc mờ đục' : 'Nguy cơ mất thị lực vĩnh viễn', x + 10, y + 22);
      ctx.font = '600 11px sans-serif'; ctx.fillText('Giác mạc', cx + R * 0.5, cy - R * 0.55);
    } else if (view === 'lung') {
      // cây phế quản và phế nang
      var bx = x + w * 0.5, by = y + 40;
      ctx.strokeStyle = '#e88aa0'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 60); ctx.stroke();
      var tips = [];
      (function br(px, py, ang, len, d){ var nx = px + Math.cos(ang) * len, ny = py + Math.sin(ang) * len; ctx.lineWidth = Math.max(2, 8 - d * 2); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke(); if (d < 3) { br(nx, ny, ang - 0.5, len * 0.72, d + 1); br(nx, ny, ang + 0.5, len * 0.72, d + 1); } else tips.push([nx, ny]); })(bx, by + 60, Math.PI / 2, 70, 0);
      tips.forEach(function(p, i){ var fluid = clamp((k - 0.4) / 0.5, 0, 1); ctx.fillStyle = '#ffd3dc'; ctx.strokeStyle = 'rgba(214,40,57,' + (0.3 + k * 0.7) + ')'; ctx.lineWidth = 2 + k * 3; ctx.beginPath(); ctx.arc(p[0], p[1] + 10, 13, 0, 7); ctx.fill(); ctx.stroke(); if (fluid > 0 && c.id !== 'co' && c.id !== 'hg') { ctx.fillStyle = 'rgba(120,170,255,.7)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 10, 12, Math.PI * (1 - fluid * 0.9), Math.PI * fluid * 0.9 + 0.01 + 0); ctx.fill(); } });
      // hạt khí
      if (st.run && !st.done.leave && !st.done.evac && Math.random() < 0.5) st.parts.push({ x: bx + (Math.random() - 0.5) * 10, y: by - 20, t: 0, tip: tips[Math.floor(Math.random() * tips.length)] });
      st.parts = st.parts.filter(function(p){ p.t += 0.012; if (p.t > 1) return false; var px = bx + (p.tip[0] - bx) * p.t, py = by - 20 + (p.tip[1] + 10 - by + 20) * p.t; ctx.fillStyle = c.id === 'cl2' ? '#a6c21f' : c.id === 'hg' ? '#8a929c' : c.id === 'nh3' ? '#74c0fc' : '#999'; ctx.beginPath(); ctx.arc(px, py, 3.5, 0, 7); ctx.fill(); return true; });
      ctx.fillStyle = '#1d2747'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif';
      ctx.fillText(c.id === 'hg' ? (k < 0.4 ? 'Hơi Hg vào phế nang → thấm vào máu' : 'Hg tích lũy trong não, thận') : k < 0.2 ? 'Rát mũi họng, ho, chảy nước mắt' : k < 0.5 ? 'Viêm, co thắt phế quản, khó thở' : k < 0.8 ? 'Phù phổi: dịch tràn vào phế nang' : 'Suy hô hấp — nguy hiểm tính mạng', x + 10, y + 22);
      ctx.font = '600 11px sans-serif'; ctx.fillText('Khí quản', bx + 10, by + 30); ctx.fillText('Phế nang', tips[0][0] - 20, tips[0][1] + 36);
    } else if (view === 'blood') {
      ctx.fillStyle = '#ffe3e3'; ctx.fillRect(x, y + h * 0.25, w, h * 0.5);
      var n = 14, hbco = clamp(k, 0, 0.9);
      for (var i = 0; i < n; i++) {
        var px = x + ((i * w / n + tt * 40) % w), py = y + h * 0.5 + Math.sin(i * 1.7) * h * 0.12, co = i / n < hbco;
        ctx.fillStyle = co ? '#ff4d6d' : '#c92a2a'; ctx.beginPath(); ctx.ellipse(px, py, 16, 10, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(px, py, 7, 4, 0, 0, 7); ctx.fill();
        ctx.fillStyle = co ? '#555' : '#4dabf7'; ctx.font = '700 9px sans-serif'; ctx.fillText(co ? 'CO' : 'O₂', px - 6, py - 12);
      }
      ctx.fillStyle = '#1d2747'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif'; ctx.fillText('Hồng cầu bị CO chiếm chỗ: ' + Math.round(hbco * 100) + '% (HbCO)', x + 10, y + 22);
      ctx.font = '600 12px "Be Vietnam Pro",sans-serif'; ctx.fillText(hbco < 0.15 ? 'Đau đầu nhẹ' : hbco < 0.35 ? 'Đau đầu, chóng mặt, buồn nôn' : hbco < 0.55 ? 'Lơ mơ, yếu cơ, ngất' : 'Hôn mê, tổn thương não và tim', x + 10, y + h - 14);
    } else if (view === 'liver') {
      var steps = [['CH₃OH', 'methanol'], ['HCHO', 'fomanđehit'], ['HCOOH', 'axit fomic']], prog = clamp(k * 3, 0, 3);
      steps.forEach(function(s2, i){ var sx = x + 30 + i * (w - 60) / 2.4, sy = y + h * 0.45, on = prog > i; ctx.fillStyle = on ? (i === 2 ? '#e5484d' : '#f5b301') : '#e9ecef'; rr(sx, sy - 24, 110, 48, 12); ctx.fill(); ctx.fillStyle = '#1d2747'; ctx.font = '800 14px sans-serif'; ctx.fillText(s2[0], sx + 12, sy); ctx.font = '600 11px sans-serif'; ctx.fillText(s2[1], sx + 12, sy + 16); if (i < 2) { ctx.fillStyle = '#868e96'; ctx.fillText('→ gan →', sx + 116, sy + 4); } });
      ctx.fillStyle = '#1d2747'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif'; ctx.fillText(k < 0.3 ? 'Giai đoạn đầu: say giống rượu thường (dễ chủ quan)' : k < 0.6 ? '12–24 giờ sau: đau bụng, nôn, khó thở' : 'Axit fomic phá hủy thần kinh thị giác: mờ mắt, mù, nguy hiểm tính mạng', x + 10, y + 22);
    } else { // dạ dày
      var sx2 = x + w * 0.5, sy2 = y + h * 0.55;
      ctx.fillStyle = '#f4b183'; ctx.beginPath(); ctx.ellipse(sx2, sy2, w * 0.3, h * 0.28, 0.2, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(214,40,57,' + (0.2 + k * 0.8) + ')'; ctx.lineWidth = 6 + k * 10; ctx.stroke();
      ctx.fillStyle = '#e88aa0'; ctx.fillRect(sx2 - w * 0.25, y, 18, sy2 - y - h * 0.2);
      if (k > 0.75) { ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(sx2 + 20, sy2 - 10, 10, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#1d2747'; ctx.font = '800 13px "Be Vietnam Pro",sans-serif'; ctx.fillText(k < 0.25 ? 'Bỏng miệng, đau rát họng' : k < 0.55 ? 'Bỏng thực quản, nôn ra máu' : k < 0.8 ? 'Loét sâu niêm mạc dạ dày' : 'Nguy cơ thủng dạ dày — cấp cứu ngoại khoa', x + 10, y + 22);
    }
    ctx.restore();
    ctx.strokeStyle = '#cfd6e4'; ctx.lineWidth = 2; rr(x, y, w, h, 16); ctx.stroke();
  }
  function draw(){
    if (!ctx) return;
    var now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    var tt = (now - T0) / 1000, c = C();
    if (st.run) {
      st.t += dt;
      var rate = 0.04 * c.speed * [0.45, 1, 1.8][st.conc];
      if (st.stopped) rate *= 0.04; else if (st.slow) rate *= 0.4;
      st.dmg = clamp(st.dmg + rate * dt * 3, 0, 1);
      if (st.dmg >= 1 && !st.ended) { st.ended = true; st.run = false; msg('⛔ Tổn thương đã rất nặng. Trong thực tế mỗi giây đều quý — hãy thử lại và sơ cứu NGAY từ đầu!', 'bad'); finish(); }
    }
    ctx.fillStyle = '#f4f8fc'; ctx.fillRect(0, 0, W, H);
    var bw = Math.min(220, W * 0.28);
    body(bw / 2 + 10, H * 0.55, Math.min(1.2, H / 380));
    // đường nối
    ctx.strokeStyle = '#adb5bd'; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(bw - 10, H * 0.45); ctx.lineTo(bw + 20, H * 0.45); ctx.stroke(); ctx.setLineDash([]);
    zoom(bw + 20, 14, W - bw - 34, H - 64, tt);
    // thanh mức độ
    var k = st.dmg, gx = bw + 20, gy = H - 38, gw = W - bw - 34;
    ctx.fillStyle = '#e9ecef'; rr(gx, gy, gw, 14, 7); ctx.fill();
    var grad = ctx.createLinearGradient(gx, 0, gx + gw, 0); grad.addColorStop(0, '#22c55e'); grad.addColorStop(0.5, '#f5b301'); grad.addColorStop(1, '#e5484d');
    ctx.fillStyle = grad; rr(gx, gy, Math.max(14, gw * k), 14, 7); ctx.fill();
    ctx.fillStyle = '#1d2747'; ctx.font = '700 12px "Be Vietnam Pro",sans-serif'; ctx.fillText('Mức độ tổn thương: ' + Math.round(k * 100) + '%' + (st.stopped ? '  ✅ đã được sơ cứu đúng' : st.run ? '  ⏱ ' + fmt(st.t, 1) + ' s' : ''), gx, gy - 6);
  }

  /* ---------- Sơ cứu ---------- */
  function msg(t, cls){ st.msgs.unshift({ t: t, c: cls || '' }); if (st.msgs.length > 8) st.msgs.pop(); sideMsgs(); }
  function act(id){
    var c = C(), a = ACT[id];
    if (!st.run && !st.ended) { st.run = true; }
    if (st.done[id]) return;
    st.done[id] = true;
    if (a[1]) {
      msg('✅ ' + a[0].replace(/^\S+\s/, '') + ' — ' + a[2], 'ok');
      if (id === keyAct(c, st.r)) { st.stopped = true; st.stopT = st.t; }
      else st.slow = true;
      var acts = actionsFor(c, st.r); if (acts.filter(function(i){ return ACT[i][1]; }).every(function(i){ return st.done[i]; }) && !st.ended) { st.ended = true; st.run = false; finish(); return; }
    } else {
      st.wrong++; st.dmg = clamp(st.dmg + 0.12, 0, 1); msg('❌ ' + a[2], 'bad');
    }
    side();
  }
  function finish(){
    var c = C(), acts = actionsFor(c, st.r), good = acts.filter(function(i){ return ACT[i][1]; }), got = good.filter(function(i){ return st.done[i]; }).length;
    var kd = st.done[keyAct(c, st.r)] ? 1 : 0, others = good.filter(function(i){ return i !== keyAct(c, st.r); }), og = others.filter(function(i){ return st.done[i]; }).length;
    var score = Math.round(clamp(kd * 40 + (others.length ? og / others.length : 1) * 35 + (1 - st.dmg) * 25 - st.wrong * 15, 0, 100));
    var key = c.id + ':' + st.r, prev = BEST[key] || 0;
    if (score > prev) { BEST[key] = score; LV.store.set('chembody', BEST); if (!prev) LV.addXP(6, 'Sơ cứu ' + c.n); }
    LV.recordAnswer('chem', 'An toàn hóa chất', score >= 60);
    msg('🏁 Kết quả sơ cứu: ' + score + '/100 điểm. ' + (score >= 80 ? 'Xuất sắc — bạn xử lý như người có kinh nghiệm!' : score >= 50 ? 'Khá tốt, xem lại các bước còn thiếu.' : 'Cần luyện thêm — nhớ việc quan trọng nhất phải làm NGAY.'), score >= 60 ? 'ok' : 'bad');
    side();
  }

  /* ---------- Bảng bên ---------- */
  var HAZ = { corr: ['Ăn mòn', '#e5484d'], tox: ['Độc', '#1d2747'], oxid: ['Ôxi hóa', '#f2711c'], flam: ['Dễ cháy', '#f5b301'] };
  function side(){
    var c = C(), box = $('cb-side'); if (!box) return;
    if (c.routes.indexOf(st.r) < 0) st.r = c.routes[0];
    var acts = actionsFor(c, st.r);
    var h = '<div class="cb-head"><span class="cb-ico">' + c.ico + '</span><div><b>' + esc(c.n) + '</b><div class="cb-haz">' + c.haz.map(function(z){ return '<span style="--hz:' + HAZ[z][1] + '"><i>◆</i>' + HAZ[z][0] + '</span>'; }).join('') + '</div></div></div>' +
      '<p class="note">' + c.fact + '</p>' +
      '<div class="cb-routes">' + c.routes.map(function(r){ return '<button class="pill' + (r === st.r ? ' active' : '') + '" data-r="' + r + '">' + ROUTE[r][0] + '</button>'; }).join('') + '</div>' +
      (c.id === 'co' || c.id === 'meoh' || c.id === 'hg' ? '' : '<div class="ctl"><label>Nồng độ / lượng</label><select id="cb-conc"><option value="0"' + (st.conc === 0 ? ' selected' : '') + '>Loãng / ít</option><option value="1"' + (st.conc === 1 ? ' selected' : '') + '>Trung bình</option><option value="2"' + (st.conc === 2 ? ' selected' : '') + '>Đặc / nhiều</option></select></div>') +
      '<div class="cb-mech"><small>VÌ SAO GÂY HẠI?</small><p>' + (c.mech[st.r] || '') + '</p><div class="cb-eq">' + c.eq + '</div></div>' +
      '<div class="row" style="gap:8px"><button class="btn btn-primary small" id="cb-go">' + (st.run ? '⏸ Tạm dừng' : st.ended ? '↺ Thử lại' : '▶ Bắt đầu tình huống') + '</button>' + (st.run || st.ended ? '<button class="btn btn-ghost small" id="cb-reset">↺ Làm lại</button>' : '') + '</div>' +
      '<div class="cb-acts"><small>🩹 BẠN LÀ NGƯỜI SƠ CỨU — chọn việc cần làm (có cả lựa chọn sai!)</small>' + acts.map(function(i){ var d = st.done[i]; return '<button class="cb-act' + (d ? (ACT[i][1] ? ' ok' : ' bad') : '') + '" data-a="' + i + '"' + (d ? ' disabled' : '') + '>' + ACT[i][0] + '</button>'; }).join('') + '</div>' +
      (st.stopped && !st.ended ? '<button class="btn btn-soft small" id="cb-fin">✅ Hoàn tất sơ cứu & chấm điểm</button>' : '') + '<div class="cb-msgs" id="cb-msgs"></div>' +
      (BEST[c.id + ':' + st.r] ? '<p class="note">🏅 Điểm cao nhất tình huống này: <b>' + BEST[c.id + ':' + st.r] + '/100</b></p>' : '');
    box.innerHTML = h;
    box.querySelectorAll('[data-r]').forEach(function(b){ b.onclick = function(){ st.r = b.getAttribute('data-r'); reset(); }; });
    if ($('cb-conc')) $('cb-conc').onchange = function(){ st.conc = +this.value; reset(); };
    $('cb-go').onclick = function(){ if (st.ended) { reset(); st.run = true; } else st.run = !st.run; side(); };
    if ($('cb-reset')) $('cb-reset').onclick = reset;
    if ($('cb-fin')) $('cb-fin').onclick = function(){ st.ended = true; st.run = false; finish(); };
    box.querySelectorAll('[data-a]').forEach(function(b){ b.onclick = function(){ act(b.getAttribute('data-a')); }; });
    sideMsgs();
  }
  function sideMsgs(){ var m = $('cb-msgs'); if (m) m.innerHTML = st.msgs.map(function(x){ return '<div class="' + x.c + '">' + x.t + '</div>'; }).join(''); }
  function picker(){
    var p = $('cb-pick'); if (!p) return;
    p.innerHTML = CH.map(function(c){ return '<button class="cb-chem' + (c.id === st.c ? ' on' : '') + '" data-c="' + c.id + '"><i>' + c.ico + '</i><span>' + esc(c.n) + '</span>' + (BEST[c.id + ':' + c.routes[0]] ? '<em>✓</em>' : '') + '</button>'; }).join('');
    p.querySelectorAll('[data-c]').forEach(function(b){ b.onclick = function(){ st.c = b.getAttribute('data-c'); st.r = C().routes[0]; st.slow = false; st.ended = false; reset(); picker(); }; });
  }
  function fit(){
    var wrap = cv.parentElement, w = Math.max(320, wrap.getBoundingClientRect().width);
    W = Math.round(w); H = Math.round(clamp(w * 0.58, 360, 470));
    var dpr = window.devicePixelRatio || 1; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  var _reset = reset;
  reset = function(){ st.slow = false; st.ended = false; st.stopT = 0; _reset(); };
  function init(){
    var root = $('chembody-root'); if (!root) return;
    root.innerHTML = '<div class="cb-warn">⚠️ Nội dung nhằm giúp bạn <b>hiểu tác hại và biết sơ cứu đúng</b>. Không bao giờ tự làm thí nghiệm với hóa chất độc. Khẩn cấp: gọi <b>115</b> (cấp cứu) · <b>114</b> (cứu hỏa, cứu nạn).</div>' +
      '<div class="cb-pick" id="cb-pick"></div><div class="cb-wrap"><div class="cb-stage"><canvas id="cb-cv"></canvas></div><div class="cb-side" id="cb-side"></div></div>';
    cv = $('cb-cv'); fit(); picker(); side();
    (function tick(){ if (LV.currentMod() === 'chemistry' && !root.hidden) draw(); else lastT = performance.now(); requestAnimationFrame(tick); })();
    document.addEventListener('lvresize', function(){ if (!root.hidden) fit(); });
    var obs = new MutationObserver(function(){ if (!root.hidden) setTimeout(fit, 20); }); obs.observe(root, { attributes: true, attributeFilter: ['hidden'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.LVChemBody = { st: st, act: act, CH: CH, open: function(c, r){ LV.show('chemistry'); var t = document.querySelector('#chem-mode [data-chm="body"]'); if (t) t.click(); if (c) { st.c = c; st.r = r || C().routes[0]; reset(); picker(); } } };
})();
