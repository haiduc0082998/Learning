/* ================= HÓA HỌC – nền tảng (bài tập tự sinh) ================= */
var ELEMENTS = [ // [Z, kí hiệu, tên, số khối đồng vị phổ biến, nguyên tử khối dùng tính toán]
 [1,"H","Hiđro",1,1],[2,"He","Heli",4,4],[3,"Li","Liti",7,7],[4,"Be","Beri",9,9],[5,"B","Bo",11,11],[6,"C","Cacbon",12,12],[7,"N","Nitơ",14,14],[8,"O","Oxi",16,16],
 [9,"F","Flo",19,19],[10,"Ne","Neon",20,20],[11,"Na","Natri",23,23],[12,"Mg","Magie",24,24],[13,"Al","Nhôm",27,27],[14,"Si","Silic",28,28],[15,"P","Photpho",31,31],
 [16,"S","Lưu huỳnh",32,32],[17,"Cl","Clo",35,35.5],[18,"Ar","Agon",40,40],[19,"K","Kali",39,39],[20,"Ca","Canxi",40,40]];
var COMPOUNDS = [["H₂O",18,"nước"],["CO₂",44,"cacbon đioxit"],["NaCl",58.5,"natri clorua (muối ăn)"],["H₂SO₄",98,"axit sunfuric"],["CaCO₃",100,"canxi cacbonat (đá vôi)"],["NaOH",40,"natri hiđroxit"],
 ["HCl",36.5,"axit clohiđric"],["O₂",32,"khí oxi"],["NH₃",17,"amoniac"],["CH₄",16,"metan"],["Fe₂O₃",160,"sắt(III) oxit"],["CuSO₄",160,"đồng(II) sunfat"],["Al₂O₃",102,"nhôm oxit"],["MgO",40,"magie oxit"],["KOH",56,"kali hiđroxit"]];
Object.assign(SUBJ_GEN, {
  "chem.atom"(){ const [Z, sym, name, A] = ELEMENTS[rint(0, 19)], k = rint(0, 2);
    if (k === 0) return tq(`Nguyên tử <b>${name} (${sym})</b> có số hiệu nguyên tử Z = ${Z}. Có bao nhiêu <b>electron</b>?`, Z, `Nguyên tử trung hòa: số e = số p = Z = ${Z}.`);
    if (k === 1) return tq(`Nguyên tử <b>${sym}</b> có Z = ${Z}, số khối A = ${A}. Số <b>nơtron</b>?`, A - Z, `n = A − Z = ${A} − ${Z} = ${A - Z}.`);
    return tq(`Nguyên tố <b>${name}</b> có bao nhiêu <b>proton</b>? (Z = ${Z})`, Z, `Số p = Z = ${Z}.`); },
  "chem.symbol"(){ const e = ELEMENTS[rint(0, 19)], others = shuffle(ELEMENTS.filter(x => x !== e)).slice(0, 3);
    return Math.random() < .5 ? mq(`Kí hiệu hóa học của <b>${e[2]}</b>?`, e[1], others.map(x => x[1]), `${e[2]} = ${e[1]} (Z = ${e[0]}).`)
      : mq(`<b>${e[1]}</b> là kí hiệu của nguyên tố nào?`, e[2], others.map(x => x[2]), `${e[1]} = ${e[2]}.`); },
  "chem.molar"(){ const [f, M, name] = COMPOUNDS[rint(0, COMPOUNDS.length - 1)];
    return tq(`Tính khối lượng mol (phân tử khối) của <b>${f}</b> (${name}) (g/mol)<div class="muted" style="font-size:13px">H=1, C=12, N=14, O=16, Na=23, Mg=24, Al=27, S=32, Cl=35,5, K=39, Ca=40, Fe=56, Cu=64</div>`, M, `M(${f}) = ${fmtNum(M)} g/mol.`); },
  "chem.mol"(){ const [f, M] = COMPOUNDS[rint(0, COMPOUNDS.length - 1)], n = [0.1, 0.2, 0.25, 0.5, 1, 2, 3][rint(0, 6)], m = +(n * M).toFixed(2), k = rint(0, 1);
    return k ? tq(`Có <b>${fmtNum(m)} g ${f}</b> (M = ${fmtNum(M)} g/mol). Số mol là?`, n, `n = m/M = ${fmtNum(m)}/${fmtNum(M)} = ${fmtNum(n)} mol.`)
             : tq(`Khối lượng của <b>${fmtNum(n)} mol ${f}</b> (M = ${fmtNum(M)} g/mol) là bao nhiêu gam?`, m, `m = n·M = ${fmtNum(n)}·${fmtNum(M)} = ${fmtNum(m)} g.`); },
  "chem.balance"(){ const E = [["H₂ + O₂ → H₂O","2, 1, 2",["1, 1, 1","1, 2, 2","2, 2, 1"]],["Fe + O₂ → Fe₃O₄","3, 2, 1",["3, 1, 1","2, 3, 1","1, 2, 1"]],["Al + O₂ → Al₂O₃","4, 3, 2",["2, 3, 1","4, 2, 3","2, 1, 1"]],
      ["Na + H₂O → NaOH + H₂","2, 2, 2, 1",["1, 1, 1, 1","2, 1, 2, 1","1, 2, 1, 2"]],["CH₄ + O₂ → CO₂ + H₂O","1, 2, 1, 2",["1, 1, 1, 1","2, 3, 2, 2","1, 3, 1, 2"]],["Zn + HCl → ZnCl₂ + H₂","1, 2, 1, 1",["1, 1, 1, 1","2, 2, 1, 1","1, 2, 2, 1"]],
      ["N₂ + H₂ → NH₃","1, 3, 2",["1, 1, 2","2, 3, 1","1, 2, 3"]],["P + O₂ → P₂O₅","4, 5, 2",["2, 5, 1","4, 2, 2","2, 3, 1"]],["CaCO₃ → CaO + CO₂","1, 1, 1",["2, 1, 1","1, 2, 1","1, 1, 2"]]];
    const [eq, r, w] = E[rint(0, E.length - 1)]; return mq(`Hệ số cân bằng đúng của phương trình:<div class="exam-def">${eq}</div>`, r, w, `Số nguyên tử mỗi nguyên tố ở hai vế phải bằng nhau → ${r}.`); },
  "chem.classify"(){ const L = [["HCl","Axit"],["H₂SO₄","Axit"],["HNO₃","Axit"],["NaOH","Bazơ"],["Ca(OH)₂","Bazơ"],["KOH","Bazơ"],["NaCl","Muối"],["CuSO₄","Muối"],["CaCO₃","Muối"],["CO₂","Oxit"],["Fe₂O₃","Oxit"],["MgO","Oxit"]];
    const [f, c] = L[rint(0, L.length - 1)], o = ["Axit","Bazơ","Muối","Oxit"];
    return { q:`<b style="font-size:24px">${f}</b> thuộc loại hợp chất nào?`, html:true, options:o, answer:o.indexOf(c), explain:{ Axit:"Axit: H + gốc axit.", Bazơ:"Bazơ: kim loại + nhóm OH.", Muối:"Muối: kim loại + gốc axit.", Oxit:"Oxit: nguyên tố + oxi." }[c] }; },
  "chem.valence"(){ const L = [["Al","III","O","II","Al₂O₃",["AlO","Al₃O₂","AlO₂"]],["Na","I","O","II","Na₂O",["NaO","NaO₂","Na₂O₃"]],["Ca","II","Cl","I","CaCl₂",["CaCl","Ca₂Cl","CaCl₃"]],["Fe","III","Cl","I","FeCl₃",["FeCl","FeCl₂","Fe₃Cl"]],["Mg","II","O","II","MgO",["Mg₂O","MgO₂","Mg₂O₃"]],["C","IV","O","II","CO₂",["CO","C₂O","CO₄"]],["Al","III","SO₄","II","Al₂(SO₄)₃",["AlSO₄","Al₃(SO₄)₂","Al(SO₄)₂"]]];
    const [a, va, b, vb, r, w] = L[rint(0, L.length - 1)]; return mq(`Lập công thức hợp chất của <b>${a}</b> (hóa trị ${va}) và <b>${b}</b> (hóa trị ${vb}).`, r, w, `Quy tắc hóa trị: tích chỉ số × hóa trị của hai nguyên tố bằng nhau → ${r}.`); }
});
SUBJECT_COURSES.chem = {
 note:"Lý thuyết ngắn gọn kèm <b>bài tập tự sinh</b> (nguyên tử, mol, cân bằng phương trình…). Nguyên tử khối được cho sẵn trong đề khi cần.",
 units:[
 { id:"atom", title:"Nguyên tử & nguyên tố", icon:"⚛️", lessons:[
  { id:"at-read", t:"read", title:"Cấu tạo nguyên tử", html:`<p>Nguyên tử gồm <b>hạt nhân</b> (proton p mang điện +, nơtron n không mang điện) và <b>vỏ electron</b> (e mang điện −).</p>
   <ul><li>Số hiệu nguyên tử <b>Z = số p = số e</b> (nguyên tử trung hòa).</li><li>Số khối <b>A = p + n</b> → n = A − Z.</li><li>Kí hiệu: <sup>A</sup><sub>Z</sub>X, ví dụ <sup>23</sup><sub>11</sub>Na có 11p, 11e, 12n.</li></ul>
   <p>Nguyên tố hóa học là tập hợp các nguyên tử có cùng số proton.</p>` },
  { id:"at-cards", t:"cards", title:"20 nguyên tố đầu tiên", cards:ELEMENTS.map(e => `${e[1]}|${e[2]}|Z = ${e[0]}, nguyên tử khối ≈ ${String(e[4]).replace(".", ",")}`).join("\n") },
  { id:"at-q1", t:"quiz", title:"Luyện kí hiệu nguyên tố", gen:"chem.symbol", n:10 },
  { id:"at-q2", t:"quiz", title:"Luyện p, n, e", gen:"chem.atom", n:10 }]},
 { id:"formula", title:"Hóa trị & công thức hóa học", icon:"🧩", lessons:[
  { id:"fm-read", t:"read", title:"Quy tắc hóa trị", html:`<p>Với hợp chất A<sub>x</sub>B<sub>y</sub>, hóa trị a của A và b của B: <b>x · a = y · b</b>.</p>
   <p>Ví dụ Al (III) và O (II): x·3 = y·2 → x = 2, y = 3 → <b>Al₂O₃</b>.</p>
   <p>Hóa trị hay gặp: H, Na, K, Cl (I) · O, Mg, Ca, Zn, Cu (II) · Al, Fe (III, hoặc II) · C (IV) · nhóm SO₄, CO₃ (II), NO₃, OH (I).</p>` },
  { id:"fm-q", t:"quiz", title:"Luyện lập công thức", gen:"chem.valence", n:8 },
  { id:"fm-read2", t:"read", title:"Phân loại hợp chất vô cơ", html:`<ul><li><b>Oxit</b>: nguyên tố + oxi (CO₂, Fe₂O₃).</li><li><b>Axit</b>: nguyên tử H + gốc axit (HCl, H₂SO₄); làm quỳ tím hóa <b>đỏ</b>.</li>
   <li><b>Bazơ</b>: kim loại + nhóm OH (NaOH); bazơ tan làm quỳ tím hóa <b>xanh</b>.</li><li><b>Muối</b>: kim loại + gốc axit (NaCl, CuSO₄).</li></ul>` },
  { id:"fm-q2", t:"quiz", title:"Luyện phân loại hợp chất", gen:"chem.classify", n:10 }]},
 { id:"mol", title:"Mol & tính theo công thức", icon:"⚖️", lessons:[
  { id:"ml-read", t:"read", title:"Mol, khối lượng mol", html:`${realPhoto("Copper Sulfate Crystals.jpg", "Tinh thể đồng(II) sunfat ngậm nước CuSO₄·5H₂O màu xanh lam", "Crystal Titan")}<p><b>1 mol</b> chứa 6,022·10²³ hạt (số Avogadro).</p><p><b>Khối lượng mol M</b> (g/mol) = tổng nguyên tử khối: M(H₂O) = 2·1 + 16 = 18.</p>
   <p><b>n = m / M</b> → m = n·M.</p>` },
  { id:"ml-q1", t:"quiz", title:"Luyện tính khối lượng mol", gen:"chem.molar", n:8 },
  { id:"ml-q2", t:"quiz", title:"Luyện tính số mol & khối lượng", gen:"chem.mol", n:10 }]},
 { id:"react", title:"Phản ứng & phương trình hóa học", icon:"🔥", lessons:[
  { id:"rx-read", t:"read", title:"Cân bằng phương trình", html:`${realPhoto("Magnesium ribbon burning.jpg", "Dây magie cháy sáng chói trong không khí: 2Mg + O₂ → 2MgO", "Capt. John Yossarian")}<p><b>Định luật bảo toàn khối lượng</b>: tổng khối lượng chất tham gia = tổng khối lượng sản phẩm, nên số nguyên tử mỗi nguyên tố ở hai vế phải bằng nhau.</p>
   <p>Các bước: (1) viết sơ đồ; (2) đặt hệ số cân bằng từng nguyên tố, thường bắt đầu với nguyên tố xuất hiện ít nhất; (3) kiểm tra lại.</p>
   <p>Ví dụ: H₂ + O₂ → H₂O. Vế phải có 1 O, vế trái 2 O → thêm 2 trước H₂O → cần 2H₂: <b>2H₂ + O₂ → 2H₂O</b>.</p>` },
  { id:"rx-q", t:"quiz", title:"Luyện cân bằng phương trình", gen:"chem.balance", n:8 }]}
]};

/* ---------- Hóa THPT: dung dịch & pH, khí, hữu cơ ---------- */
Object.assign(SUBJ_GEN, {
  "chem.conc"(){ const k = rint(0, 3);
    if (k === 0) { const n = [0.05, 0.1, 0.2, 0.5, 1][rint(0, 4)], V = [0.1, 0.2, 0.25, 0.5, 1, 2][rint(0, 5)], C = +(n / V).toFixed(3);
      return tq(`Hòa tan <b>${fmtNum(n)} mol</b> chất tan thành <b>${fmtNum(V)} L</b> dung dịch. Nồng độ mol C<sub>M</sub> (M)?`, C, `C_M = n/V = ${fmtNum(n)}/${fmtNum(V)} = ${fmtNum(C)} M.`); }
    if (k === 1) { const C = [0.1, 0.2, 0.5, 1, 2][rint(0, 4)], V = [0.1, 0.2, 0.25, 0.5][rint(0, 3)], n = +(C * V).toFixed(3);
      return tq(`Số mol chất tan trong <b>${fmtNum(V * 1000)} mL</b> dung dịch <b>${fmtNum(C)} M</b>?`, n, `Đổi ${fmtNum(V * 1000)} mL = ${fmtNum(V)} L; n = C·V = ${fmtNum(C)}·${fmtNum(V)} = ${fmtNum(n)} mol.`); }
    const a = rint(1, 4);
    if (k === 2) return tq(`Dung dịch HCl <b>${fmtNum(Math.pow(10, -a))} M</b> (axit mạnh). pH = ?`, a, `[H⁺] = 10^−${a} M → pH = −lg[H⁺] = ${a}.`);
    return tq(`Dung dịch NaOH <b>${fmtNum(Math.pow(10, -a))} M</b> (bazơ mạnh), ở 25°C. pH = ?`, 14 - a, `[OH⁻] = 10^−${a} → pOH = ${a} → pH = 14 − ${a} = ${14 - a}.`); },
  "chem.gas"(){ const n = [0.1, 0.2, 0.25, 0.5, 1, 2][rint(0, 5)], V = +(n * 24.79).toFixed(3);
    return Math.random() < .5 ? tq(`Thể tích của <b>${fmtNum(n)} mol</b> khí ở điều kiện chuẩn (25°C, 1 bar) là bao nhiêu lít?`, V, `V = n·24,79 = ${fmtNum(n)}·24,79 = ${fmtNum(V)} L.`)
      : tq(`<b>${fmtNum(V)} L</b> khí ở điều kiện chuẩn (25°C, 1 bar) ứng với bao nhiêu mol?`, n, `n = V/24,79 = ${fmtNum(V)}/24,79 = ${fmtNum(n)} mol.`); },
  "chem.organic"(){ const L = [["CH₄","Metan","Ankan"],["C₂H₆","Etan","Ankan"],["C₃H₈","Propan","Ankan"],["C₄H₁₀","Butan","Ankan"],["C₂H₄","Etilen (eten)","Anken"],["C₃H₆","Propilen (propen)","Anken"],["C₂H₂","Axetilen (etin)","Ankin"],
      ["C₆H₆","Benzen","Hiđrocacbon thơm"],["CH₃OH","Metanol","Ancol"],["C₂H₅OH","Etanol","Ancol"],["CH₃COOH","Axit axetic","Axit cacboxylic"],["HCHO","Anđehit fomic (metanal)","Anđehit"],["CH₃COOC₂H₅","Etyl axetat","Este"],["C₆H₁₂O₆","Glucozơ","Cacbohiđrat"],["CH₃NH₂","Metylamin","Amin"]];
    const e = L[rint(0, L.length - 1)], others = shuffle(L.filter(x => x !== e)), k = rint(0, 1);
    if (k === 0) return mq(`Tên gọi của <b>${e[0]}</b>?`, e[1], others.slice(0, 3).map(x => x[1]), `${e[0]} là ${e[1]} (${e[2].toLowerCase()}).`);
    const types = [...new Set(others.map(x => x[2]).filter(t => t !== e[2]))].slice(0, 3);
    return mq(`<b>${e[0]}</b> (${e[1]}) thuộc loại hợp chất nào?`, e[2], types, `${e[1]} thuộc loại ${e[2].toLowerCase()}.`); }
});
SUBJECT_COURSES.chem.units.push(
 { id:"sol", title:"THPT · Dung dịch, pH & chất khí", icon:"🧫", lessons:[
  { id:"so-read", t:"read", title:"Nồng độ mol, pH, thể tích khí", html:`<ul><li><b>Nồng độ mol</b>: C<sub>M</sub> = n/V (mol/L, kí hiệu M). Nhớ đổi mL → L.</li>
   <li><b>Nồng độ phần trăm</b>: C% = m<sub>chất tan</sub>/m<sub>dung dịch</sub> · 100%.</li>
   <li><b>pH</b> = −lg[H⁺]. Ở 25°C: [H⁺]·[OH⁻] = 10⁻¹⁴, nên pH + pOH = 14. pH &lt; 7 là axit, = 7 trung tính, &gt; 7 là bazơ.</li>
   <li><b>Thể tích khí ở điều kiện chuẩn</b> (25°C, 1 bar, theo chương trình mới): V = n·24,79 L. Sách cũ dùng đktc (0°C, 1 atm): V = n·22,4 L.</li></ul>` },
  { id:"so-q1", t:"quiz", title:"Luyện nồng độ & pH", gen:"chem.conc", n:10 },
  { id:"so-q2", t:"quiz", title:"Luyện thể tích khí", gen:"chem.gas", n:8 }]},
 { id:"org", title:"THPT · Hóa hữu cơ", icon:"🧴", lessons:[
  { id:"og-read", t:"read", title:"Các loại hợp chất hữu cơ", html:`<table class="kt"><tr><th>Loại</th><th>Công thức chung</th><th>Ví dụ</th></tr>
   <tr><td>Ankan</td><td>CₙH₂ₙ₊₂ (chỉ liên kết đơn)</td><td>CH₄ metan, C₂H₆ etan, C₃H₈ propan</td></tr>
   <tr><td>Anken</td><td>CₙH₂ₙ (1 liên kết đôi C=C)</td><td>C₂H₄ etilen</td></tr>
   <tr><td>Ankin</td><td>CₙH₂ₙ₋₂ (1 liên kết ba)</td><td>C₂H₂ axetilen</td></tr>
   <tr><td>Ancol</td><td>R–OH</td><td>C₂H₅OH etanol</td></tr>
   <tr><td>Anđehit</td><td>R–CHO</td><td>HCHO metanal</td></tr>
   <tr><td>Axit cacboxylic</td><td>R–COOH</td><td>CH₃COOH axit axetic (giấm)</td></tr>
   <tr><td>Este</td><td>R–COO–R'</td><td>CH₃COOC₂H₅ etyl axetat</td></tr>
   <tr><td>Amin</td><td>R–NH₂</td><td>CH₃NH₂ metylamin</td></tr>
   <tr><td>Cacbohiđrat</td><td>Cₙ(H₂O)ₘ</td><td>C₆H₁₂O₆ glucozơ</td></tr></table>
   <p>Tiền tố số C: <b>met</b> (1), <b>et</b> (2), <b>prop</b> (3), <b>but</b> (4), <b>pent</b> (5), <b>hex</b> (6).</p>` },
  { id:"og-q", t:"quiz", title:"Luyện tên & loại hợp chất", gen:"chem.organic", n:10 }]}
);
