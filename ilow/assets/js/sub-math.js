/* ================= TOÁN – nền tảng THCS (bài tập tự sinh) ================= */
function tq(q, ans, explain, ph){ return { type:"type", q, html:true, accept: Array.isArray(ans) ? ans : numAccept(ans), explain, placeholder: ph || "Nhập kết quả (số thập phân dùng dấu phẩy hoặc chấm)" }; }
function mq(q, right, wrongs, explain){ const o = shuffle([right, ...[...new Set(wrongs.map(String))].filter(w => w !== String(right)).slice(0, 3)]); return { q, html:true, options:o.map(String), answer:o.indexOf(right), explain }; }
function frac(n, d){ if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; }
function fracHTML(n, d){ return `<span class="frac"><sup>${n}</sup><sub>${d}</sub></span>`; }

Object.assign(SUBJ_GEN, {
  "math.order"(){ const a = rint(2, 20), b = rint(2, 9), c = rint(2, 9), k = rint(0, 2);
    if (k === 0) return tq(`Tính: <b>${a} + ${b} × ${c}</b>`, a + b * c, `Nhân trước, cộng sau: ${b}×${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.`);
    if (k === 1) return tq(`Tính: <b>(${a} + ${b}) × ${c}</b>`, (a + b) * c, `Trong ngoặc trước: ${a + b}; rồi × ${c} = ${(a + b) * c}.`);
    const d = b * c; return tq(`Tính: <b>${a} − ${d} : ${b}</b>`, a - c, `Chia trước: ${d}:${b} = ${c}; ${a} − ${c} = ${a - c}.`); },
  "math.int"(){ const a = rint(-15, 15), b = rint(-15, 15), k = rint(0, 2), p = x => x < 0 ? `(${x})` : x;
    if (k === 0) return tq(`Tính: <b>${a} + ${p(b)}</b>`, a + b, `${a} + ${p(b)} = ${a + b}.`);
    if (k === 1) return tq(`Tính: <b>${a} − ${p(b)}</b>`, a - b, `Trừ số âm = cộng số đối: ${a} − ${p(b)} = ${a - b}.`);
    return tq(`Tính: <b>${p(a)} × ${p(b)}</b>`, a * b, `Cùng dấu → dương, khác dấu → âm: ${a * b}.`); },
  "math.fracadd"(){ const b = rint(2, 9), d = rint(2, 9), a = rint(1, b - 1), c = rint(1, d - 1), plus = Math.random() < .6;
    const n = plus ? a * d + c * b : a * d - c * b, den = b * d;
    return tq(`Tính và rút gọn: ${fracHTML(a, b)} ${plus ? "+" : "−"} ${fracHTML(c, d)}<div class="muted" style="font-size:13px">Ghi dạng a/b, ví dụ 7/12</div>`, [frac(n, den)], `Quy đồng mẫu ${den}: (${a}×${d} ${plus ? "+" : "−"} ${c}×${b})/${den} = ${n}/${den} = ${frac(n, den)}.`, "Ví dụ: 7/12"); },
  "math.fracmul"(){ const a = rint(1, 9), b = rint(2, 9), c = rint(1, 9), d = rint(2, 9), mul = Math.random() < .5;
    const n = mul ? a * c : a * d, den = mul ? b * d : b * c;
    return tq(`Tính và rút gọn: ${fracHTML(a, b)} ${mul ? "×" : ":"} ${fracHTML(c, d)}`, [frac(n, den)], mul ? `Tử × tử, mẫu × mẫu: ${n}/${den} = ${frac(n, den)}.` : `Chia = nhân nghịch đảo: ${a}/${b} × ${d}/${c} = ${n}/${den} = ${frac(n, den)}.`, "Ví dụ: 3/4"); },
  "math.fracsimp"(){ const g = rint(2, 9), n = rint(1, 9), d = rint(n + 1, 12); if (gcd(n, d) !== 1) return SUBJ_GEN["math.fracsimp"]();
    return tq(`Rút gọn phân số ${fracHTML(n * g, d * g)}`, [frac(n, d)], `Chia cả tử và mẫu cho ƯCLN = ${g}: ${n}/${d}.`, "Ví dụ: 2/3"); },
  "math.percent"(){ const p = [5, 10, 15, 20, 25, 30, 40, 50, 75][rint(0, 8)], x = rint(2, 40) * 20, k = rint(0, 1);
    if (k === 0) return tq(`Tính <b>${p}%</b> của <b>${x}</b>`, x * p / 100, `${x} × ${p}/100 = ${fmtNum(x * p / 100)}.`);
    const price = x * 1000; return tq(`Áo giá <b>${price.toLocaleString("vi-VN")} đ</b>, giảm <b>${p}%</b>. Giá sau giảm là bao nhiêu đồng?`, price * (100 - p) / 100, `Còn lại ${100 - p}%: ${price} × ${100 - p}% = ${price * (100 - p) / 100}.`, "Nhập số, không cần dấu chấm"); },
  "math.dec"(){ const a = rint(10, 99) / 10, b = rint(10, 99) / 10, k = rint(0, 1);
    return k ? tq(`Tính: <b>${fmtNum(a)} + ${fmtNum(b)}</b>`, Math.round((a + b) * 10) / 10, `Đặt thẳng dấu phẩy rồi cộng: ${fmtNum(Math.round((a + b) * 10) / 10)}.`)
             : tq(`Tính: <b>${fmtNum(a)} × 10</b>`, Math.round(a * 100) / 10, `Nhân 10: dời dấu phẩy sang phải 1 chữ số.`); },
  "math.pow"(){ const b = rint(2, 9), e = b <= 3 ? rint(2, 5) : rint(2, 3);
    return tq(`Tính: <b>${b}<sup>${e}</sup></b>`, Math.pow(b, e), `${b}<sup>${e}</sup> = ${Array(e).fill(b).join(" × ")} = ${Math.pow(b, e)}.`); },
  "math.sqrt"(){ const r = rint(2, 20); return tq(`Tính: <b>√${r * r}</b>`, r, `${r}² = ${r * r} nên √${r * r} = ${r}.`); },
  "math.lin"(){ const x = rint(-9, 12), a = rint(2, 9) * (Math.random() < .2 ? -1 : 1), b = rint(-20, 20), c = a * x + b;
    return tq(`Giải phương trình: <b>${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${c}</b>. x = ?`, x, `${a}x = ${c} ${b < 0 ? "+" : "−"} ${Math.abs(b)} = ${c - b} → x = ${c - b}/${a} = ${x}.`); },
  "math.lin2"(){ const x = rint(-8, 10), a = rint(3, 9), c = rint(1, a - 1), b = rint(-15, 15), d = (a - c) * x + b;
    return tq(`Giải: <b>${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${c}x ${d < 0 ? "−" : "+"} ${Math.abs(d)}</b>. x = ?`, x, `Chuyển vế: ${a}x − ${c}x = ${d} − (${b}) → ${a - c}x = ${d - b} → x = ${x}.`); },
  "math.area"(){ const k = rint(0, 3), a = rint(3, 20), b = rint(3, 20);
    if (k === 0) return tq(`Hình chữ nhật dài <b>${a} cm</b>, rộng <b>${b} cm</b>. Diện tích (cm²)?`, a * b, `S = dài × rộng = ${a * b} cm².`);
    if (k === 1) return tq(`Hình chữ nhật dài <b>${a} cm</b>, rộng <b>${b} cm</b>. Chu vi (cm)?`, 2 * (a + b), `P = 2 × (dài + rộng) = ${2 * (a + b)} cm.`);
    if (k === 2) return tq(`Tam giác có đáy <b>${a * 2} cm</b>, chiều cao <b>${b} cm</b>. Diện tích (cm²)?`, a * b, `S = đáy × cao : 2 = ${a * 2} × ${b} : 2 = ${a * b} cm².`);
    const r = rint(1, 10); return mq(`Hình tròn bán kính <b>${r} cm</b>. Diện tích (lấy π ≈ 3,14)?`, fmtNum(+(3.14 * r * r).toFixed(2)), [fmtNum(+(2 * 3.14 * r).toFixed(2)), fmtNum(+(3.14 * r).toFixed(2)), fmtNum(+(3.14 * r * r * 2).toFixed(2))], `S = π r² = 3,14 × ${r}² = ${fmtNum(+(3.14 * r * r).toFixed(2))} cm².`); },
  "math.pyth"(){ const T = [[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]][rint(0, 5)], k = rint(1, 3), [a, b, c] = T.map(x => x * (k === 3 ? 1 : k));
    return Math.random() < .6 ? tq(`Tam giác vuông có hai cạnh góc vuông <b>${a}</b> và <b>${b}</b>. Cạnh huyền = ?`, c, `Pytago: c² = ${a}² + ${b}² = ${c * c} → c = ${c}.`)
      : tq(`Tam giác vuông có cạnh huyền <b>${c}</b>, một cạnh góc vuông <b>${a}</b>. Cạnh còn lại = ?`, b, `b² = ${c}² − ${a}² = ${b * b} → b = ${b}.`); },
  "math.quad"(){ const x1 = rint(-7, 7), x2 = rint(-7, 7), S = x1 + x2, P = x1 * x2, k = rint(0, 2);
    const eq = `x² ${S > 0 ? "−" : "+"} ${Math.abs(S)}x ${P < 0 ? "−" : "+"} ${Math.abs(P)} = 0`.replace("+ 0x ", "").replace("− 0x ", "");
    if (k === 0) return tq(`Phương trình <b>${eq}</b> có tổng hai nghiệm bằng?`, S, `Viète: x₁ + x₂ = −b/a = ${S}.`);
    if (k === 1) return tq(`Phương trình <b>${eq}</b> có tích hai nghiệm bằng?`, P, `Viète: x₁·x₂ = c/a = ${P}.`);
    return tq(`Nghiệm <b>lớn hơn</b> (hoặc nghiệm kép) của <b>${eq}</b> là?`, Math.max(x1, x2), `Δ = ${S * S - 4 * P}; nghiệm: ${Math.min(x1, x2)} và ${Math.max(x1, x2)}.`); },
  "math.linfn"(){ const a = rint(-5, 6) || 2, b = rint(-10, 10), x = rint(-5, 6), k = rint(0, 1);
    if (k === 0) return tq(`Cho hàm số <b>y = ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}</b>. Tính y khi x = ${x}.`, a * x + b, `y = ${a}·(${x}) ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${a * x + b}.`);
    const x1 = rint(-5, 0), x2 = x1 + rint(1, 5); return tq(`Đường thẳng y = ax + b đi qua A(${x1}; ${a * x1 + b}) và B(${x2}; ${a * x2 + b}). Hệ số góc a = ?`, a, `a = (y₂ − y₁)/(x₂ − x₁) = ${a * (x2 - x1)}/${x2 - x1} = ${a}.`); },
  "math.mean"(){ const n = rint(4, 6), arr = Array.from({ length: n }, () => rint(1, 10)), s = arr.reduce((p, q) => p + q, 0);
    if (s % n) arr[0] += n - s % n; const t = arr.reduce((p, q) => p + q, 0);
    return tq(`Điểm của một bạn: <b>${arr.join("; ")}</b>. Điểm trung bình là?`, t / n, `Tổng ${t} : ${n} = ${t / n}.`); },
  "math.prob"(){ const k = rint(0, 2);
    if (k === 0) { const f = rint(1, 6); return mq(`Gieo một con xúc xắc. Xác suất ra mặt <b>${f}</b> chấm?`, "1/6", ["1/2", "1/3", "5/6"], "Có 6 kết quả đồng khả năng, 1 thuận lợi → 1/6."); }
    if (k === 1) return mq(`Gieo một con xúc xắc. Xác suất ra mặt <b>chẵn</b>?`, "1/2", ["1/3", "1/6", "2/3"], "Mặt chẵn: 2, 4, 6 → 3/6 = 1/2.");
    const r = rint(1, 6), b = rint(1, 6); return mq(`Hộp có <b>${r}</b> bi đỏ và <b>${b}</b> bi xanh. Lấy ngẫu nhiên 1 bi. Xác suất được bi đỏ?`, frac(r, r + b), [frac(b, r + b), frac(1, r + b), frac(r, b + 2 * r)], `${r}/(${r}+${b}) = ${frac(r, r + b)}.`); }
});


// ---------- THPT ----------
var RAD = { 30:"π/6", 45:"π/4", 60:"π/3", 90:"π/2", 120:"2π/3", 135:"3π/4", 150:"5π/6", 180:"π", 270:"3π/2", 360:"2π" };
var TRIG = { 0:{ sin:"0", cos:"1", tan:"0" }, 30:{ sin:"1/2", cos:"√3/2", tan:"√3/3" }, 45:{ sin:"√2/2", cos:"√2/2", tan:"1" }, 60:{ sin:"√3/2", cos:"1/2", tan:"√3" }, 90:{ sin:"1", cos:"0", tan:"không xác định" } };
Object.assign(SUBJ_GEN, {
  "math.rad"(){ const ds = Object.keys(RAD).map(Number), d = pick(ds), wrong = shuffle(ds.filter(x => x !== d)).slice(0, 3);
    return Math.random() < .5 ? mq(`Đổi <b>${d}°</b> sang radian`, RAD[d], wrong.map(x => RAD[x]), `${d}° = ${d}·π/180 = ${RAD[d]}.`)
      : mq(`Đổi <b>${RAD[d]}</b> rad sang độ`, d + "°", wrong.map(x => x + "°"), `${RAD[d]} = ${RAD[d]}·180°/π = ${d}°.`); },
  "math.trig"(){ const a = pick([0, 30, 45, 60, 90]), f = pick(["sin", "cos", "tan"]), right = TRIG[a][f], pool = ["0","1","1/2","√2/2","√3/2","√3","√3/3","không xác định"];
    return mq(`Tính <b>${f} ${a}°</b>`, right, shuffle(pool.filter(x => x !== right)).slice(0, 3), `${f} ${a}° = ${right}. Nhớ bảng: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2; cos thì ngược lại.`); },
  "math.deriv"(){ const a = rint(-3, 4) || 1, b = rint(-5, 5), c = rint(-6, 6), d = rint(-9, 9), x = rint(-3, 3);
    const f = `${a}x³ ${b < 0 ? "−" : "+"} ${Math.abs(b)}x² ${c < 0 ? "−" : "+"} ${Math.abs(c)}x ${d < 0 ? "−" : "+"} ${Math.abs(d)}`, dv = 3 * a * x * x + 2 * b * x + c;
    return tq(`Cho f(x) = <b>${f}</b>. Tính <b>f'(${x})</b>`, dv, `f'(x) = ${3 * a}x² ${2 * b < 0 ? "−" : "+"} ${Math.abs(2 * b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} → f'(${x}) = ${dv}.`); },
  "math.seq"(){ const k = rint(0, 2), u1 = rint(-5, 10), n = rint(5, 12);
    if (k === 0) { const d = rint(-4, 6) || 3; return tq(`Cấp số cộng có u₁ = ${u1}, công sai d = ${d}. Tính <b>u${n}</b>.`.replace(`u${n}`, `u<sub>${n}</sub>`), u1 + (n - 1) * d, `uₙ = u₁ + (n − 1)d = ${u1} + ${n - 1}·${d} = ${u1 + (n - 1) * d}.`); }
    if (k === 1) { const d = rint(1, 5); return tq(`Cấp số cộng có u₁ = ${u1}, d = ${d}. Tính tổng <b>S<sub>${n}</sub></b> của ${n} số hạng đầu.`, n * (2 * u1 + (n - 1) * d) / 2, `Sₙ = n(2u₁ + (n − 1)d)/2 = ${n}(${2 * u1} + ${(n - 1) * d})/2 = ${n * (2 * u1 + (n - 1) * d) / 2}.`); }
    const a = rint(1, 5), q = pick([2, 3, -2]), m = rint(3, 6); return tq(`Cấp số nhân có u₁ = ${a}, công bội q = ${q}. Tính <b>u<sub>${m}</sub></b>.`, a * Math.pow(q, m - 1), `uₙ = u₁·qⁿ⁻¹ = ${a}·(${q})<sup>${m - 1}</sup> = ${a * Math.pow(q, m - 1)}.`); },
  "math.log"(){ const k = rint(0, 2), b = pick([2, 3, 5, 10]), e = rint(1, b === 2 ? 6 : 3);
    if (k === 0) return tq(`Tính <b>log<sub>${b}</sub> ${Math.pow(b, e)}</b>`, e, `${b}<sup>${e}</sup> = ${Math.pow(b, e)} nên log<sub>${b}</sub> ${Math.pow(b, e)} = ${e}.`);
    if (k === 1) { const x = rint(1, 4), y = rint(1, 4); return tq(`Rút gọn: <b>${b}<sup>${x}</sup> · ${b}<sup>${y}</sup> = ${b}<sup>?</sup></b>`, x + y, `Nhân cùng cơ số: cộng số mũ → ${x + y}.`); }
    return tq(`Tính <b>log<sub>${b}</sub> ${b} + log<sub>${b}</sub> 1</b>`, 1, `log<sub>a</sub> a = 1, log<sub>a</sub> 1 = 0 → 1.`); }
});

SUBJECT_COURSES.math = {
 note:"Mỗi bài luyện là <b>đề tự sinh</b>: làm lại là có số mới, luyện bao nhiêu cũng được. Đạt 70% để hoàn thành bài. Gõ đáp án là số; phân số ghi dạng <b>a/b</b>.",
 units:[
 { id:"arith", title:"Số học & số nguyên", icon:"➕", lessons:[
  { id:"ar-read", t:"read", title:"Thứ tự thực hiện phép tính", html:`<ol><li>Trong <b>ngoặc</b> trước: ( ) → [ ] → { }</li><li>Rồi <b>lũy thừa</b></li><li>Rồi <b>nhân, chia</b> (từ trái sang phải)</li><li>Cuối cùng <b>cộng, trừ</b> (từ trái sang phải)</li></ol>
   <p>Ví dụ: 5 + 3 × 4 = 5 + 12 = <b>17</b> (không phải 32).</p>
   <p><b>Số nguyên</b>: cộng hai số âm → âm; trừ một số âm = cộng số đối: 5 − (−3) = 8. Nhân/chia: <b>cùng dấu → dương, khác dấu → âm</b>.</p>` },
  { id:"ar-q1", t:"quiz", title:"Luyện thứ tự phép tính", gen:"math.order", n:10 },
  { id:"ar-q2", t:"quiz", title:"Luyện số nguyên", gen:"math.int", n:10 }]},
 { id:"frac", title:"Phân số", icon:"½", lessons:[
  { id:"fr-read", t:"read", title:"Phân số: rút gọn, cộng trừ, nhân chia", html:`<p><b>Rút gọn</b>: chia cả tử và mẫu cho ƯCLN: 12/18 = 2/3.</p>
   <p><b>Cộng/trừ</b>: quy đồng mẫu rồi cộng tử: 1/2 + 1/3 = 3/6 + 2/6 = <b>5/6</b>.</p>
   <p><b>Nhân</b>: tử × tử, mẫu × mẫu: 2/3 × 3/5 = 6/15 = 2/5. <b>Chia</b>: nhân với phân số nghịch đảo: 2/3 : 4/5 = 2/3 × 5/4 = 10/12 = 5/6.</p>` },
  { id:"fr-q1", t:"quiz", title:"Luyện rút gọn phân số", gen:"math.fracsimp", n:8 },
  { id:"fr-q2", t:"quiz", title:"Luyện cộng trừ nhân chia phân số", gen:"math.fracadd,math.fracmul", n:10 }]},
 { id:"pct", title:"Số thập phân & phần trăm", icon:"%", lessons:[
  { id:"pc-read", t:"read", title:"Phần trăm trong đời sống", html:`<p><b>p%</b> của một số x = x × p / 100. Ví dụ 20% của 150 = 30.</p>
   <p><b>Giảm giá p%</b>: giá mới = giá cũ × (100 − p)%. Tăng p%: × (100 + p)%.</p>
   <p>Nhân với 10, 100, 1000: dời dấu phẩy sang phải 1, 2, 3 chữ số; chia thì dời sang trái.</p>` },
  { id:"pc-q", t:"quiz", title:"Luyện phần trăm & số thập phân", gen:"math.percent,math.dec", n:10 }]},
 { id:"powr", title:"Lũy thừa & căn bậc hai", icon:"x²", lessons:[
  { id:"pw-read", t:"read", title:"Lũy thừa & căn", html:`<p>aⁿ = a × a × … × a (n lần). 2⁵ = 32. Quy ước a¹ = a, a⁰ = 1 (a ≠ 0).</p>
   <p>Nhân cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ. Chia: aᵐ : aⁿ = aᵐ⁻ⁿ.</p>
   <p><b>Căn bậc hai số học</b> của a ≥ 0 là số không âm x sao cho x² = a: √49 = 7.</p>` },
  { id:"pw-q", t:"quiz", title:"Luyện lũy thừa & căn", gen:"math.pow,math.sqrt", n:10 }]},
 { id:"lin", title:"Phương trình bậc nhất", icon:"x", lessons:[
  { id:"ln-read", t:"read", title:"Giải ax + b = c", html:`<p><b>Chuyển vế đổi dấu</b>: đưa hạng tử chứa x về một vế, số về vế kia.</p>
   <p>3x + 5 = 17 → 3x = 12 → <b>x = 4</b>. Kiểm tra: 3·4 + 5 = 17 ✓</p>
   <p>5x − 2 = 2x + 10 → 5x − 2x = 10 + 2 → 3x = 12 → x = 4.</p>` },
  { id:"ln-q", t:"quiz", title:"Luyện giải phương trình", gen:"math.lin,math.lin2", n:10 }]},
 { id:"geo", title:"Hình học phẳng", icon:"📐", lessons:[
  { id:"ge-read", t:"read", title:"Chu vi, diện tích, định lý Pytago", html:`<ul><li>Hình chữ nhật: P = 2(a + b), S = a × b</li><li>Hình vuông: P = 4a, S = a²</li><li>Tam giác: S = đáy × cao : 2</li><li>Hình tròn: C = 2πr, S = πr² (π ≈ 3,14)</li></ul>
   <p><b>Pytago</b>: tam giác vuông có cạnh góc vuông a, b và cạnh huyền c thì <b>c² = a² + b²</b>. Bộ số quen thuộc: (3, 4, 5), (5, 12, 13), (8, 15, 17).</p>` },
  { id:"ge-q", t:"quiz", title:"Luyện hình học", gen:"math.area,math.pyth", n:10 }]},
 { id:"func", title:"Hàm số bậc nhất", icon:"📈", lessons:[
  { id:"fn-read", t:"read", title:"y = ax + b", html:`<p>Đồ thị là một <b>đường thẳng</b>. <b>a</b> là hệ số góc: a > 0 hàm đồng biến (đi lên), a < 0 nghịch biến. <b>b</b> là tung độ gốc (cắt trục Oy tại (0; b)).</p>
   <p>Hệ số góc qua hai điểm A(x₁; y₁), B(x₂; y₂): <b>a = (y₂ − y₁)/(x₂ − x₁)</b>.</p>` },
  { id:"fn-q", t:"quiz", title:"Luyện hàm số bậc nhất", gen:"math.linfn", n:10 }]},
 { id:"quad", title:"Phương trình bậc hai", icon:"x²", lessons:[
  { id:"qd-read", t:"read", title:"ax² + bx + c = 0 và hệ thức Viète", html:`<p><b>Δ = b² − 4ac</b>. Δ > 0: 2 nghiệm phân biệt x = (−b ± √Δ)/(2a); Δ = 0: nghiệm kép x = −b/(2a); Δ < 0: vô nghiệm.</p>
   <p><b>Viète</b>: x₁ + x₂ = −b/a; x₁ · x₂ = c/a. Ví dụ x² − 5x + 6 = 0: tổng 5, tích 6 → nghiệm 2 và 3.</p>` },
  { id:"qd-q", t:"quiz", title:"Luyện phương trình bậc hai", gen:"math.quad", n:10 }]},
 { id:"stat", title:"Thống kê & xác suất", icon:"🎲", lessons:[
  { id:"st-read", t:"read", title:"Trung bình cộng & xác suất", html:`<p><b>Trung bình cộng</b> = tổng các giá trị : số giá trị.</p>
   <p><b>Xác suất</b> của một biến cố (các kết quả đồng khả năng) = số kết quả thuận lợi : tổng số kết quả. Ví dụ: xúc xắc ra mặt 6 → 1/6.</p>` },
  { id:"st-q", t:"quiz", title:"Luyện thống kê & xác suất", gen:"math.mean,math.prob", n:10 }]}
,
 { id:"trig", title:"THPT · Lượng giác cơ bản", icon:"📐", lessons:[
  { id:"tr-read", t:"read", title:"Radian & giá trị lượng giác đặc biệt", html:`<p><b>Đổi đơn vị</b>: 180° = π rad → x° = x·π/180 rad. Ví dụ 60° = π/3.</p>
   <table class="kt"><tr><th>Góc</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr>
   <tr><th>sin</th><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr><tr><th>cos</th><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr>
   <tr><th>tan</th><td>0</td><td>√3/3</td><td>1</td><td>√3</td><td>—</td></tr></table>
   <p>Hằng đẳng thức cơ bản: <b>sin²x + cos²x = 1</b>; tan x = sin x / cos x.</p>` },
  { id:"tr-q", t:"quiz", title:"Luyện lượng giác", gen:"math.rad,math.trig", n:10 }]},
 { id:"explog", title:"THPT · Mũ & logarit", icon:"🧮", lessons:[
  { id:"el-read", t:"read", title:"Lũy thừa & logarit", html:`<p>aᵐ·aⁿ = aᵐ⁺ⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ.</p>
   <p><b>log<sub>a</sub> b = c ⇔ a<sup>c</sup> = b</b> (a > 0, a ≠ 1, b > 0). Ví dụ log<sub>2</sub> 8 = 3 vì 2³ = 8.</p>
   <p>log<sub>a</sub> 1 = 0; log<sub>a</sub> a = 1; log<sub>a</sub>(bc) = log<sub>a</sub> b + log<sub>a</sub> c.</p>` },
  { id:"el-q", t:"quiz", title:"Luyện mũ & logarit", gen:"math.log", n:10 }]},
 { id:"seq", title:"THPT · Cấp số cộng & cấp số nhân", icon:"🔢", lessons:[
  { id:"sq-read", t:"read", title:"Công thức cấp số", html:`<p><b>Cấp số cộng</b> (công sai d): uₙ = u₁ + (n − 1)d; tổng Sₙ = n(u₁ + uₙ)/2 = n[2u₁ + (n − 1)d]/2.</p>
   <p><b>Cấp số nhân</b> (công bội q): uₙ = u₁·qⁿ⁻¹; tổng Sₙ = u₁(1 − qⁿ)/(1 − q) với q ≠ 1.</p>` },
  { id:"sq-q", t:"quiz", title:"Luyện cấp số", gen:"math.seq", n:10 }]},
 { id:"deriv", title:"THPT · Đạo hàm", icon:"📉", lessons:[
  { id:"dv-read", t:"read", title:"Quy tắc tính đạo hàm", html:`<ul><li>(c)' = 0; (x)' = 1; <b>(xⁿ)' = n·xⁿ⁻¹</b></li><li>(u ± v)' = u' ± v'; (k·u)' = k·u'</li><li>(u·v)' = u'v + uv'; (u/v)' = (u'v − uv')/v²</li></ul>
   <p>Ví dụ f(x) = 2x³ − 5x² + x − 7 → f'(x) = 6x² − 10x + 1.</p><p>f'(x₀) là hệ số góc tiếp tuyến của đồ thị tại điểm có hoành độ x₀.</p>` },
  { id:"dv-q", t:"quiz", title:"Luyện đạo hàm", gen:"math.deriv", n:10 }]}
]};
