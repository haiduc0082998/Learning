/* ================= VẬT LÝ – nền tảng (bài tập tự sinh) ================= */
Object.assign(SUBJ_GEN, {
  "phys.unit"(){ const T = [["Đơn vị của lực","N (newton)",["J (jun)","W (oát)","Pa (pascal)"]],["Đơn vị của công / năng lượng","J (jun)",["N (newton)","W (oát)","V (vôn)"]],["Đơn vị của công suất","W (oát)",["J (jun)","N (newton)","A (ampe)"]],["Đơn vị của áp suất","Pa (pascal)",["N (newton)","kg/m³","J (jun)"]],["Đơn vị của hiệu điện thế","V (vôn)",["A (ampe)","Ω (ôm)","W (oát)"]],["Đơn vị của cường độ dòng điện","A (ampe)",["V (vôn)","Ω (ôm)","J (jun)"]],["Đơn vị của điện trở","Ω (ôm)",["V (vôn)","A (ampe)","W (oát)"]],["Đơn vị của khối lượng riêng","kg/m³",["N/m³","kg","Pa"]],["1 km/h bằng bao nhiêu m/s?","1/3,6 m/s",["3,6 m/s","10 m/s","1000 m/s"]]];
    const [q, r, w] = T[rint(0, T.length - 1)]; return mq(q + "?", r, w, `${q}: ${r}.`); },
  "phys.speed"(){ const k = rint(0, 2), v = rint(2, 30), t = rint(2, 12), s = v * t;
    if (k === 0) return tq(`Một xe đi được <b>${s} m</b> trong <b>${t} s</b>. Tốc độ trung bình (m/s)?`, v, `v = s/t = ${s}/${t} = ${v} m/s.`);
    if (k === 1) return tq(`Xe chạy với tốc độ <b>${v} m/s</b> trong <b>${t} s</b>. Quãng đường (m)?`, s, `s = v·t = ${v}·${t} = ${s} m.`);
    const kmh = rint(2, 12) * 18; return tq(`Đổi <b>${kmh} km/h</b> sang m/s.`, kmh / 3.6, `Chia cho 3,6: ${kmh} : 3,6 = ${fmtNum(kmh / 3.6)} m/s.`); },
  "phys.newton"(){ const k = rint(0, 2), m = rint(2, 50), a = rint(1, 10), F = m * a;
    if (k === 0) return tq(`Vật khối lượng <b>${m} kg</b> chuyển động với gia tốc <b>${a} m/s²</b>. Hợp lực tác dụng (N)?`, F, `F = m·a = ${m}·${a} = ${F} N.`);
    if (k === 1) return tq(`Lực <b>${F} N</b> tác dụng lên vật <b>${m} kg</b>. Gia tốc (m/s²)?`, a, `a = F/m = ${F}/${m} = ${a} m/s².`);
    return tq(`Trọng lượng của vật khối lượng <b>${m} kg</b> (g = 10 m/s²) là bao nhiêu N?`, m * 10, `P = m·g = ${m}·10 = ${m * 10} N.`); },
  "phys.density"(){ const k = rint(0, 2), D = [1000, 800, 2700, 7800, 11300][rint(0, 4)], V = rint(1, 9) / 10, m = D * V;
    if (k === 0) return tq(`Vật có khối lượng <b>${fmtNum(m)} kg</b>, thể tích <b>${fmtNum(V)} m³</b>. Khối lượng riêng (kg/m³)?`, D, `D = m/V = ${fmtNum(m)}/${fmtNum(V)} = ${D} kg/m³.`);
    const F = rint(2, 40) * 10, S = [0.01, 0.02, 0.05, 0.1, 0.5][rint(0, 4)];
    if (k === 1) return tq(`Áp lực <b>${F} N</b> tác dụng lên diện tích <b>${fmtNum(S)} m²</b>. Áp suất (Pa)?`, F / S, `p = F/S = ${F}/${fmtNum(S)} = ${fmtNum(F / S)} Pa.`);
    const h = rint(1, 20); return tq(`Áp suất nước ở độ sâu <b>${h} m</b> (d = 10 000 N/m³) là bao nhiêu Pa?`, 10000 * h, `p = d·h = 10 000·${h} = ${10000 * h} Pa.`); },
  "phys.work"(){ const k = rint(0, 3), F = rint(5, 50) * 10, s = rint(2, 20), t = rint(2, 20), m = rint(1, 20), v = rint(1, 10), h = rint(1, 15);
    if (k === 0) return tq(`Kéo vật bằng lực <b>${F} N</b> đi <b>${s} m</b> theo hướng của lực. Công (J)?`, F * s, `A = F·s = ${F}·${s} = ${F * s} J.`);
    if (k === 1) return tq(`Máy thực hiện công <b>${F * t} J</b> trong <b>${t} s</b>. Công suất (W)?`, F, `P = A/t = ${F * t}/${t} = ${F} W.`);
    if (k === 2) return tq(`Vật <b>${m} kg</b> chuyển động với vận tốc <b>${v} m/s</b>. Động năng (J)?`, m * v * v / 2, `Wđ = ½·m·v² = ½·${m}·${v}² = ${fmtNum(m * v * v / 2)} J.`);
    return tq(`Vật <b>${m} kg</b> ở độ cao <b>${h} m</b> (g = 10 m/s², gốc thế năng ở mặt đất). Thế năng (J)?`, m * 10 * h, `Wt = m·g·h = ${m}·10·${h} = ${m * 10 * h} J.`); },
  "phys.elec"(){ const k = rint(0, 3), R = rint(2, 50), I = rint(1, 5) / (Math.random() < .5 ? 1 : 2), U = R * I;
    if (k === 0) return tq(`Điện trở <b>${R} Ω</b>, dòng điện <b>${fmtNum(I)} A</b>. Hiệu điện thế (V)?`, U, `Định luật Ôm: U = I·R = ${fmtNum(I)}·${R} = ${fmtNum(U)} V.`);
    if (k === 1) return tq(`Hiệu điện thế <b>${fmtNum(U)} V</b> đặt vào điện trở <b>${R} Ω</b>. Cường độ dòng điện (A)?`, I, `I = U/R = ${fmtNum(U)}/${R} = ${fmtNum(I)} A.`);
    if (k === 2) { const R1 = rint(2, 30), R2 = rint(2, 30), par = Math.random() < .5; return par ? tq(`Hai điện trở <b>${R1} Ω</b> và <b>${R2} Ω</b> mắc <b>song song</b>. Điện trở tương đương (Ω, làm tròn 2 chữ số thập phân)?`, +((R1 * R2) / (R1 + R2)).toFixed(2), `R = R₁R₂/(R₁+R₂) = ${R1 * R2}/${R1 + R2} ≈ ${fmtNum(+((R1 * R2) / (R1 + R2)).toFixed(2))} Ω.`)
      : tq(`Hai điện trở <b>${R1} Ω</b> và <b>${R2} Ω</b> mắc <b>nối tiếp</b>. Điện trở tương đương (Ω)?`, R1 + R2, `Nối tiếp: R = R₁ + R₂ = ${R1 + R2} Ω.`); }
    return tq(`Bóng đèn dùng hiệu điện thế <b>${fmtNum(U)} V</b>, dòng điện <b>${fmtNum(I)} A</b>. Công suất (W)?`, U * I, `P = U·I = ${fmtNum(U)}·${fmtNum(I)} = ${fmtNum(U * I)} W.`); },
  "phys.light"(){ const i = rint(10, 80), k = rint(0, 1);
    if (k === 0) return tq(`Tia sáng tới gương phẳng với góc tới <b>${i}°</b>. Góc phản xạ bằng bao nhiêu độ?`, i, `Định luật phản xạ: góc phản xạ = góc tới = ${i}°.`);
    const d = rint(1, 9) * 10; return tq(`Người đứng cách gương phẳng <b>${d} cm</b>. Ảnh cách người bao nhiêu cm?`, 2 * d, `Ảnh cách gương ${d} cm (đối xứng), nên cách người ${2 * d} cm.`); }
});
SUBJECT_COURSES.phys = {
 note:"Mỗi chương có lý thuyết ngắn gọn và <b>bài tập tính toán tự sinh</b>. Lấy g = 10 m/s² nếu đề không nói khác. Gõ đáp án là số (dùng dấu phẩy hoặc chấm cho số thập phân).",
 units:[
 { id:"si", title:"Đại lượng & đơn vị", icon:"📏", lessons:[
  { id:"si-read", t:"read", title:"Hệ đơn vị SI", html:`<table class="kt"><tr><th>Đại lượng</th><th>Kí hiệu</th><th>Đơn vị</th></tr>
   <tr><td>Chiều dài</td><td>l, s</td><td>m (mét)</td></tr><tr><td>Khối lượng</td><td>m</td><td>kg</td></tr><tr><td>Thời gian</td><td>t</td><td>s (giây)</td></tr>
   <tr><td>Lực</td><td>F</td><td>N (newton)</td></tr><tr><td>Công, năng lượng</td><td>A, W</td><td>J (jun)</td></tr><tr><td>Công suất</td><td>P</td><td>W (oát)</td></tr>
   <tr><td>Áp suất</td><td>p</td><td>Pa = N/m²</td></tr><tr><td>Hiệu điện thế</td><td>U</td><td>V (vôn)</td></tr><tr><td>Cường độ dòng điện</td><td>I</td><td>A (ampe)</td></tr><tr><td>Điện trở</td><td>R</td><td>Ω (ôm)</td></tr></table>
   <p>Đổi tốc độ: <b>1 m/s = 3,6 km/h</b> (km/h → m/s: chia 3,6).</p>` },
  { id:"si-q", t:"quiz", title:"Luyện đơn vị", gen:"phys.unit", n:8 }]},
 { id:"motion", title:"Chuyển động", icon:"🚗", lessons:[
  { id:"mo-read", t:"read", title:"Tốc độ, quãng đường, thời gian", html:`<p><b>v = s / t</b> → s = v·t, t = s/v.</p><p>Tốc độ trung bình trên cả quãng đường = tổng quãng đường / tổng thời gian (không phải trung bình cộng các tốc độ).</p>` },
  { id:"mo-q", t:"quiz", title:"Luyện chuyển động", gen:"phys.speed", n:10 }]},
 { id:"force", title:"Lực & định luật Newton", icon:"🍎", lessons:[
  { id:"fo-read", t:"read", title:"Ba định luật Newton", html:`<ol><li><b>Quán tính</b>: không có lực (hoặc hợp lực bằng 0) thì vật đứng yên hoặc chuyển động thẳng đều.</li>
   <li><b>F = m·a</b>: gia tốc tỉ lệ thuận với hợp lực, tỉ lệ nghịch với khối lượng.</li><li><b>Tác dụng – phản tác dụng</b>: hai vật tác dụng lên nhau những lực bằng nhau, ngược chiều.</li></ol>
   <p><b>Trọng lượng</b>: P = m·g (g ≈ 10 m/s²).</p>` },
  { id:"fo-q", t:"quiz", title:"Luyện lực & Newton", gen:"phys.newton", n:10 }]},
 { id:"press", title:"Khối lượng riêng & áp suất", icon:"💧", lessons:[
  { id:"pr-read", t:"read", title:"D = m/V, p = F/S, p = d·h", html:`<p><b>Khối lượng riêng</b> D = m/V (kg/m³). Nước ≈ 1000, nhôm ≈ 2700, sắt ≈ 7800 kg/m³.</p>
   <p><b>Áp suất</b> p = F/S: cùng lực, diện tích càng nhỏ thì áp suất càng lớn (vì vậy dao sắc dễ cắt).</p>
   <p><b>Áp suất chất lỏng</b> p = d·h (d: trọng lượng riêng, nước d = 10 000 N/m³; h: độ sâu).</p>` },
  { id:"pr-q", t:"quiz", title:"Luyện khối lượng riêng & áp suất", gen:"phys.density", n:10 }]},
 { id:"energy", title:"Công, công suất, năng lượng", icon:"⚡", lessons:[
  { id:"en-read", t:"read", title:"A = F·s, P = A/t, Wđ, Wt", html:`${realPhoto("Newtons Cradle.jpg", "Con lắc Newton: động năng và thế năng chuyển hóa qua lại, cơ năng được bảo toàn", "The Dean of Physics")}<ul><li>Công: <b>A = F·s</b> (lực cùng hướng chuyển động)</li><li>Công suất: <b>P = A/t</b></li><li>Động năng: <b>Wđ = ½mv²</b></li><li>Thế năng trọng trường: <b>Wt = mgh</b></li></ul>
   <p><b>Bảo toàn cơ năng</b> (bỏ qua ma sát): Wđ + Wt = hằng số.</p>` },
  { id:"en-q", t:"quiz", title:"Luyện công & năng lượng", gen:"phys.work", n:10 }]},
 { id:"elec", title:"Điện học", icon:"🔌", lessons:[
  { id:"el-read", t:"read", title:"Định luật Ôm & mạch điện", html:`<p><b>Định luật Ôm</b>: I = U/R.</p><p><b>Nối tiếp</b>: R = R₁ + R₂; I như nhau; U = U₁ + U₂.</p>
   <p><b>Song song</b>: 1/R = 1/R₁ + 1/R₂ (hai điện trở: R = R₁R₂/(R₁+R₂)); U như nhau; I = I₁ + I₂.</p><p><b>Công suất điện</b>: P = U·I. Điện năng: A = P·t.</p>
   <p>⚠️ An toàn: không chạm tay vào ổ điện, không dùng thiết bị điện khi tay ướt.</p>` },
  { id:"el-q", t:"quiz", title:"Luyện điện học", gen:"phys.elec", n:10 }]},
 { id:"optic", title:"Quang học", icon:"🔦", lessons:[
  { id:"op-read", t:"read", title:"Phản xạ ánh sáng & gương phẳng", html:`${realPhoto("Prisms.jpg", "Lăng kính tách ánh sáng trắng thành dải màu (tán sắc ánh sáng)", "Sobolishko")}<p><b>Định luật phản xạ</b>: tia phản xạ nằm trong mặt phẳng tới; <b>góc phản xạ = góc tới</b>.</p>
   <p><b>Ảnh qua gương phẳng</b>: ảnh ảo, lớn bằng vật, đối xứng với vật qua gương (khoảng cách từ ảnh đến gương = từ vật đến gương).</p>` },
  { id:"op-q", t:"quiz", title:"Luyện quang học", gen:"phys.light", n:8 }]}
]};

/* ---------- Vật lý THPT: dao động, sóng, điện xoay chiều ---------- */
Object.assign(SUBJ_GEN, {
  "phys.osc"(){ const k = rint(0, 4);
    if (k === 0) { const m = [0.1, 0.2, 0.25, 0.4, 0.5, 1][rint(0, 5)], w = [5, 10, 20][rint(0, 2)], K = +(m * w * w).toFixed(2);
      return tq(`Con lắc lò xo: vật <b>${fmtNum(m)} kg</b>, lò xo độ cứng <b>${fmtNum(K)} N/m</b>. Tần số góc ω (rad/s)?`, w, `ω = √(k/m) = √(${fmtNum(K)}/${fmtNum(m)}) = ${w} rad/s.`); }
    if (k === 1) { const T = [0.2, 0.25, 0.5, 1, 2, 4][rint(0, 5)];
      return tq(`Một vật dao động với chu kì <b>T = ${fmtNum(T)} s</b>. Tần số f (Hz)?`, 1 / T, `f = 1/T = 1/${fmtNum(T)} = ${fmtNum(1 / T)} Hz.`); }
    if (k === 2) { const l = [0.25, 0.36, 0.49, 0.64, 0.81, 1, 1.44][rint(0, 6)], T = +(2 * Math.sqrt(l)).toFixed(2);
      return tq(`Con lắc đơn dài <b>${fmtNum(l)} m</b>, lấy g = π² m/s². Chu kì T (s)?`, T, `T = 2π√(l/g) = 2π√(${fmtNum(l)}/π²) = 2√${fmtNum(l)} = ${fmtNum(T)} s.`); }
    const A = rint(2, 12), n = [1, 2, 4, 5, 10][rint(0, 4)], ph = ["π/3", "π/6", "−π/2", "π/4"][rint(0, 3)];
    if (k === 3) { const ask = rint(0, 1);
      return ask ? tq(`Phương trình dao động: <b>x = ${A}cos(${n * 2}πt + ${ph}) cm</b>. Biên độ A (cm)?`, A, `x = A·cos(ωt + φ) → A = ${A} cm.`)
                 : tq(`Phương trình dao động: <b>x = ${A}cos(${n * 2}πt + ${ph}) cm</b>. Tần số f (Hz)?`, n, `ω = ${n * 2}π rad/s → f = ω/2π = ${n} Hz.`); }
    const w = [2, 4, 5, 10][rint(0, 3)];
    return tq(`Vật dao động điều hòa với biên độ <b>${A} cm</b>, tần số góc <b>${w} rad/s</b>. Tốc độ cực đại (cm/s)?`, A * w, `v_max = ωA = ${w}·${A} = ${A * w} cm/s (ở vị trí cân bằng).`); },
  "phys.wave"(){ const k = rint(0, 3);
    if (k === 0) { const f = rint(2, 50), lam = [0.5, 1, 1.5, 2, 4][rint(0, 4)];
      return tq(`Sóng có tần số <b>${f} Hz</b>, tốc độ truyền <b>${fmtNum(f * lam)} m/s</b>. Bước sóng λ (m)?`, lam, `λ = v/f = ${fmtNum(f * lam)}/${f} = ${fmtNum(lam)} m.`); }
    if (k === 1) { const f = rint(5, 100), lam = rint(2, 40);
      return tq(`Sóng có bước sóng <b>${lam} cm</b>, tần số <b>${f} Hz</b>. Tốc độ truyền sóng (cm/s)?`, lam * f, `v = λ·f = ${lam}·${f} = ${lam * f} cm/s.`); }
    if (k === 2) { const n = rint(3, 9), lam = rint(1, 10);
      return tq(`Khoảng cách giữa <b>${n} gợn lồi liên tiếp</b> là <b>${(n - 1) * lam} cm</b>. Bước sóng (cm)?`, lam, `${n} gợn lồi liên tiếp → ${n - 1} khoảng λ: λ = ${(n - 1) * lam}/${n - 1} = ${lam} cm.`); }
    const b = rint(1, 6), lam = rint(2, 20) * 2, L = b * lam / 2;
    return tq(`Sợi dây dài <b>${L} cm</b>, hai đầu cố định, có sóng dừng với <b>${b} bụng sóng</b>. Bước sóng (cm)?`, lam, `Hai đầu cố định: l = k·λ/2 với k = số bụng = ${b} → λ = 2l/k = ${2 * L}/${b} = ${lam} cm.`); },
  "phys.ac"(){ const k = rint(0, 4);
    if (k === 0) { const U = [110, 120, 200, 220, 100][rint(0, 4)];
      return tq(`Điện áp <b>u = ${U}√2·cos(100πt) V</b>. Điện áp hiệu dụng U (V)?`, U, `U = U₀/√2 = ${U}√2/√2 = ${U} V.`); }
    if (k === 1) { const f = [50, 60, 25, 100][rint(0, 3)];
      return tq(`Dòng điện <b>i = 2cos(${2 * f}πt) A</b>. Tần số f (Hz)?`, f, `ω = ${2 * f}π → f = ω/2π = ${f} Hz.`); }
    if (k === 2) { const N1 = rint(2, 20) * 100, r = [2, 4, 5, 10, 0.5][rint(0, 4)], N2 = N1 / r, U1 = [220, 110, 200][rint(0, 2)];
      return tq(`Máy biến áp lí tưởng: cuộn sơ cấp <b>${N1} vòng</b>, thứ cấp <b>${fmtNum(N2)} vòng</b>, U₁ = <b>${U1} V</b>. U₂ (V)?`, U1 / r, `U₂/U₁ = N₂/N₁ → U₂ = ${U1}·${fmtNum(N2)}/${N1} = ${fmtNum(U1 / r)} V.`); }
    if (k === 3) { const U = [100, 200, 220][rint(0, 2)], I = rint(1, 5), c = [1, 0.8, 0.5, 0.6][rint(0, 3)];
      return tq(`Mạch xoay chiều có U = <b>${U} V</b>, I = <b>${I} A</b>, hệ số công suất cosφ = <b>${fmtNum(c)}</b>. Công suất tiêu thụ (W)?`, +(U * I * c).toFixed(2), `P = U·I·cosφ = ${U}·${I}·${fmtNum(c)} = ${fmtNum(+(U * I * c).toFixed(2))} W.`); }
    const a = [0.5, 1, 2, 3][rint(0, 3)];
    return tq(`Cuộn cảm thuần <b>L = ${fmtNum(a)}/π H</b> trong mạch có tần số 50 Hz (ω = 100π). Cảm kháng Z<sub>L</sub> (Ω)?`, 100 * a, `Z_L = ωL = 100π·${fmtNum(a)}/π = ${fmtNum(100 * a)} Ω.`); }
});
SUBJECT_COURSES.phys.units.push(
 { id:"osc", title:"THPT · Dao động điều hòa", icon:"〰️", lessons:[
  { id:"os-read", t:"read", title:"x = A·cos(ωt + φ)", html:`<ul><li><b>Phương trình</b>: x = A·cos(ωt + φ). A là biên độ, ω là tần số góc (rad/s), φ là pha ban đầu.</li>
   <li><b>Chu kì, tần số</b>: T = 2π/ω; f = 1/T = ω/2π.</li>
   <li><b>Vận tốc, gia tốc cực đại</b>: v<sub>max</sub> = ωA (ở vị trí cân bằng); a<sub>max</sub> = ω²A (ở biên).</li>
   <li><b>Con lắc lò xo</b>: ω = √(k/m), T = 2π√(m/k).</li>
   <li><b>Con lắc đơn</b> (góc nhỏ): T = 2π√(l/g). Nếu lấy g = π² thì T = 2√l.</li>
   <li><b>Cơ năng</b>: W = ½kA² = ½mω²A², không đổi khi bỏ qua ma sát.</li></ul>` },
  { id:"os-q", t:"quiz", title:"Luyện dao động", gen:"phys.osc", n:10 }]},
 { id:"wave", title:"THPT · Sóng cơ & sóng dừng", icon:"🌊", lessons:[
  { id:"wv-read", t:"read", title:"λ = v·T = v/f", html:`<ul><li><b>Bước sóng λ</b>: quãng đường sóng truyền trong một chu kì; cũng là khoảng cách giữa hai đỉnh sóng (gợn lồi) liên tiếp.</li>
   <li><b>Công thức</b>: λ = v·T = v/f.</li>
   <li>n gợn lồi liên tiếp cách nhau (n − 1)·λ.</li>
   <li><b>Sóng dừng, hai đầu cố định</b>: l = k·λ/2 (k = số bụng = số bó sóng). Một đầu cố định, một đầu tự do: l = (2k + 1)·λ/4.</li>
   <li>Khoảng cách giữa hai nút (hoặc hai bụng) liên tiếp là λ/2.</li></ul>` },
  { id:"wv-q", t:"quiz", title:"Luyện sóng", gen:"phys.wave", n:10 }]},
 { id:"ac", title:"THPT · Điện xoay chiều", icon:"🔋", lessons:[
  { id:"ac-read", t:"read", title:"Giá trị hiệu dụng, công suất, máy biến áp", html:`<ul><li>u = U₀cos(ωt + φ). <b>Giá trị hiệu dụng</b>: U = U₀/√2, I = I₀/√2.</li>
   <li><b>Cảm kháng</b> Z<sub>L</sub> = ωL; <b>dung kháng</b> Z<sub>C</sub> = 1/(ωC).</li>
   <li><b>Tổng trở RLC</b>: Z = √(R² + (Z<sub>L</sub> − Z<sub>C</sub>)²); I = U/Z.</li>
   <li><b>Công suất</b>: P = U·I·cosφ, với cosφ = R/Z.</li>
   <li><b>Máy biến áp lí tưởng</b>: U₂/U₁ = N₂/N₁ = I₁/I₂.</li>
   <li>Điện lưới Việt Nam: <b>220 V – 50 Hz</b>.</li></ul>` },
  { id:"ac-q", t:"quiz", title:"Luyện điện xoay chiều", gen:"phys.ac", n:10 }]}
);
