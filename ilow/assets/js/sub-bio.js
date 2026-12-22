/* ================= SINH HỌC – nền tảng (bài tập tự sinh) ================= */
Object.assign(SUBJ_GEN, {
  "bio.dna"(){ const B = "ATGC", len = rint(6, 9), s = Array.from({ length: len }, () => B[rint(0, 3)]).join(""), comp = { A:"T", T:"A", G:"C", C:"G" }, rna = { A:"U", T:"A", G:"C", C:"G" }, k = rint(0, 2);
    if (k === 0) return tq(`Mạch ADN: <b class="scramble">${s}</b><br>Viết mạch bổ sung.`, [s.split("").map(c => comp[c]).join("")], `Nguyên tắc bổ sung: A–T, G–C → ${s.split("").map(c => comp[c]).join("")}.`, "Ví dụ: TACG…");
    if (k === 1) return tq(`Mạch khuôn ADN: <b class="scramble">${s}</b><br>Viết mạch mARN được phiên mã.`, [s.split("").map(c => rna[c]).join("")], `Phiên mã: A→U, T→A, G→C, C→G → ${s.split("").map(c => rna[c]).join("")}.`, "Ví dụ: UACG…");
    const N = rint(10, 60) * 100, A = rint(1, 4) * N / 10, G = N / 2 - A;
    return tq(`Một gen có <b>${N}</b> nuclêôtit, trong đó A = <b>${A}</b>. Số nuclêôtit loại G = ?`, G, `A = T, G = X và A + G = N/2 = ${N / 2} → G = ${N / 2} − ${A} = ${G}.`); },
  "bio.punnett"(){ const C = [
      ["Aa × Aa","3 trội : 1 lặn",["1 trội : 1 lặn","100% trội","1 trội : 2 lặn"],"Aa × Aa → 1AA : 2Aa : 1aa → kiểu hình 3 trội : 1 lặn."],
      ["Aa × aa","1 trội : 1 lặn",["3 trội : 1 lặn","100% trội","100% lặn"],"Aa × aa → 1Aa : 1aa → 1 trội : 1 lặn (phép lai phân tích)."],
      ["AA × aa","100% trội",["3 trội : 1 lặn","1 trội : 1 lặn","100% lặn"],"AA × aa → 100% Aa → toàn trội (F1 đồng tính)."],
      ["AA × Aa","100% trội",["3 trội : 1 lặn","1 trội : 1 lặn","1 trội : 2 lặn"],"AA × Aa → 1AA : 1Aa → toàn trội."],
      ["aa × aa","100% lặn",["100% trội","1 trội : 1 lặn","3 trội : 1 lặn"],"aa × aa → 100% aa."]];
    const [cross, r, w, why] = C[rint(0, C.length - 1)], trait = pick([["A: hạt vàng","a: hạt xanh"],["A: hoa đỏ","a: hoa trắng"],["A: thân cao","a: thân thấp"]]);
    if (Math.random() < .3) return mq(`Phép lai <b>Aa × Aa</b> cho tỉ lệ <b>kiểu gen</b> ở đời con là?`, "1AA : 2Aa : 1aa", ["1AA : 1aa","3AA : 1aa","1Aa : 1aa"], "Mỗi bên cho giao tử A và a với tỉ lệ 1:1 → 1AA : 2Aa : 1aa.");
    return mq(`Cho ${trait[0]} trội hoàn toàn so với ${trait[1]}. Phép lai <b>${cross}</b> cho tỉ lệ kiểu hình ở đời con là?`, r, w, why); },
  "bio.cell"(){ const L = [["Nhân tế bào","Chứa vật chất di truyền (ADN), điều khiển mọi hoạt động sống"],["Ti thể","Nơi hô hấp tế bào, tạo năng lượng (ATP)"],["Lục lạp","Nơi quang hợp (chỉ có ở tế bào thực vật)"],["Màng tế bào","Bao bọc, kiểm soát chất ra vào tế bào"],["Ribôxôm","Nơi tổng hợp prôtêin"],["Thành tế bào","Lớp vỏ cứng bảo vệ, chỉ có ở thực vật, nấm, vi khuẩn"],["Không bào","Chứa nước, chất dự trữ (lớn ở tế bào thực vật)"]];
    const it = L[rint(0, L.length - 1)], others = shuffle(L.filter(x => x !== it)).slice(0, 3);
    return Math.random() < .5 ? mq(`Bào quan nào có chức năng: <b>${it[1]}</b>?`, it[0], others.map(x => x[0]), `${it[0]}: ${it[1]}.`)
      : mq(`Chức năng của <b>${it[0]}</b> là?`, it[1], others.map(x => x[1]), `${it[0]}: ${it[1]}.`); }
});
SUBJECT_COURSES.bio = {
 note:"Lý thuyết cô đọng, thẻ ghi nhớ thuật ngữ và <b>bài tập tự sinh</b> (ADN, lai Mendel…).",
 units:[
 { id:"cell", title:"Tế bào", icon:"🦠", lessons:[
  { id:"ce-read", t:"read", title:"Tế bào – đơn vị của sự sống", html:`${realPhoto("Chloroplasts - Microscopic view of Elodea canadensis.jpg", "Tế bào lá rong Elodea dưới kính hiển vi: thấy rõ thành tế bào và các hạt lục lạp màu xanh", "Juan Carlos Fonseca Mata")}<p>Mọi sinh vật đều cấu tạo từ <b>tế bào</b>. Có 2 loại:</p>
   <ul><li><b>Tế bào nhân sơ</b> (vi khuẩn): chưa có màng nhân, kích thước nhỏ.</li><li><b>Tế bào nhân thực</b> (thực vật, động vật, nấm): có màng nhân và nhiều bào quan.</li></ul>
   <p>Tế bào <b>thực vật</b> có thêm <b>thành xenlulôzơ, lục lạp, không bào lớn</b>; tế bào động vật không có.</p>` },
  { id:"ce-cards", t:"cards", title:"Các bào quan", cards:`
Nhân tế bào|chứa ADN, điều khiển hoạt động sống
Ti thể|hô hấp tế bào, tạo năng lượng ATP
Lục lạp|quang hợp (tế bào thực vật)
Màng tế bào|kiểm soát chất ra vào
Ribôxôm|tổng hợp prôtêin
Thành tế bào|bảo vệ, tạo hình (thực vật, nấm, vi khuẩn)
Không bào|chứa nước, chất dự trữ
Tế bào chất|nơi diễn ra phần lớn hoạt động sống` },
  { id:"ce-q", t:"quiz", title:"Luyện tế bào", gen:"bio.cell", n:10 }]},
 { id:"body", title:"Cơ thể người", icon:"🫀", lessons:[
  { id:"bd-read", t:"read", title:"Các hệ cơ quan", html:`${realPhoto("SEM blood cells.jpg", "Tế bào máu người dưới kính hiển vi điện tử: hồng cầu hình đĩa lõm, bạch cầu và tiểu cầu", "Bruce Wetzel & Harry Schaefer (NCI)")}<p>Cơ thể người gồm nhiều <b>hệ cơ quan</b> phối hợp với nhau, dưới sự điều khiển của <b>hệ thần kinh</b> và <b>hệ nội tiết</b>.</p>
   <p>Ví dụ khi chạy: hệ vận động hoạt động mạnh → hệ hô hấp thở nhanh hơn để lấy O₂ → hệ tuần hoàn tim đập nhanh để vận chuyển O₂ và chất dinh dưỡng.</p>` },
  { id:"bd-cards", t:"cards", title:"Hệ cơ quan & chức năng", cards:`
Hệ vận động|xương, cơ: nâng đỡ, giúp cơ thể di chuyển
Hệ tuần hoàn|tim, mạch máu: vận chuyển máu, O₂, chất dinh dưỡng
Hệ hô hấp|mũi, khí quản, phổi: trao đổi khí O₂ và CO₂
Hệ tiêu hóa|miệng, dạ dày, ruột: biến đổi và hấp thụ thức ăn
Hệ bài tiết|thận, bóng đái: lọc máu, thải nước tiểu
Hệ thần kinh|não, tủy sống, dây thần kinh: điều khiển, điều hòa
Hệ nội tiết|tuyến nội tiết: tiết hoocmôn điều hòa cơ thể
Hệ sinh dục|duy trì nòi giống` },
  { id:"bd-q", t:"quiz", title:"Kiểm tra hệ cơ quan", from:["bd-cards"], n:8 }]},
 { id:"energy", title:"Quang hợp & hô hấp", icon:"🌿", lessons:[
  { id:"qh-read", t:"read", title:"Quang hợp và hô hấp tế bào", html:`${realPhoto("Canadian Pond Weed Leaf Tip.jpg", "Đầu lá rong Elodea: mỗi ô là một tế bào chứa đầy lục lạp, nơi diễn ra quang hợp", "KarlGaff")}<p><b>Quang hợp</b> (ở lục lạp, cần ánh sáng):</p><div class="code-block formula"><div>6CO₂ + 6H₂O —(ánh sáng, diệp lục)→ C₆H₁₂O₆ + 6O₂</div></div>
   <p><b>Hô hấp tế bào</b> (ở ti thể, diễn ra cả ngày lẫn đêm):</p><div class="code-block formula"><div>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + năng lượng (ATP)</div></div>
   <p>Quang hợp <b>tích lũy</b> năng lượng và thải O₂; hô hấp <b>giải phóng</b> năng lượng và thải CO₂.</p>` },
  { id:"qh-q", t:"quiz", title:"Kiểm tra quang hợp & hô hấp", qs:[
   ["Quang hợp diễn ra ở bào quan nào?",["Lục lạp","Ti thể","Nhân"],0,"Lục lạp chứa diệp lục."],
   ["Sản phẩm của quang hợp gồm:",["Glucôzơ và O₂","CO₂ và nước","ATP và CO₂"],0,"6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂."],
   ["Hô hấp tế bào diễn ra chủ yếu ở:",["Ti thể","Lục lạp","Không bào"],0,"Ti thể là “nhà máy năng lượng”."],
   ["Hô hấp tế bào thải ra khí nào?",["CO₂","O₂","N₂"],0,"Hô hấp dùng O₂, thải CO₂."],
   ["Điều kiện bắt buộc của quang hợp:",["Ánh sáng","Bóng tối","Nhiệt độ âm"],0,"Cần ánh sáng và diệp lục."],
   ["Cây hô hấp vào lúc nào?",["Cả ngày lẫn đêm","Chỉ ban ngày","Chỉ ban đêm"],0,"Hô hấp diễn ra liên tục."],
   ["Nguyên liệu của quang hợp:",["CO₂ và nước","O₂ và glucôzơ","Đất và phân bón"],0,"Lấy CO₂ từ không khí, nước từ rễ."],
   ["Năng lượng ATP được tạo ra chủ yếu nhờ:",["Hô hấp tế bào","Quang hợp ở rễ","Thoát hơi nước"],0,"Hô hấp giải phóng năng lượng."]], n:8 }]},
 { id:"gen", title:"Di truyền Mendel", icon:"🫛", lessons:[
  { id:"gn-read", t:"read", title:"Lai một cặp tính trạng", html:`<p><b>Gen trội</b> (chữ hoa, A) lấn át <b>gen lặn</b> (chữ thường, a). Kiểu gen AA, Aa → biểu hiện tính trạng trội; aa → lặn.</p>
   <table class="kt"><tr><th></th><th>A</th><th>a</th></tr><tr><th>A</th><td>AA</td><td>Aa</td></tr><tr><th>a</th><td>Aa</td><td>aa</td></tr></table>
   <p>Aa × Aa → kiểu gen <b>1AA : 2Aa : 1aa</b>, kiểu hình <b>3 trội : 1 lặn</b>.</p>
   <p><b>Lai phân tích</b>: lai với cá thể lặn aa để biết cá thể trội là AA (đời con 100% trội) hay Aa (1 trội : 1 lặn).</p>` },
  { id:"gn-q", t:"quiz", title:"Luyện lai Mendel", gen:"bio.punnett", n:10 }]},
 { id:"dna", title:"ADN & ARN", icon:"🧬", lessons:[
  { id:"dn-read", t:"read", title:"Nguyên tắc bổ sung", html:`<p>ADN gồm 2 mạch xoắn kép, 4 loại nuclêôtit <b>A, T, G, X (C)</b>. Liên kết theo <b>nguyên tắc bổ sung</b>: <b>A – T, G – X</b>.</p>
   <p>Hệ quả: A = T, G = X; tổng số nuclêôtit N = 2A + 2G → A + G = N/2.</p>
   <p><b>Phiên mã</b> tạo mARN từ mạch khuôn: A → <b>U</b>, T → A, G → X, X → G (ARN dùng U thay T).</p>` },
  { id:"dn-q", t:"quiz", title:"Luyện ADN & ARN", gen:"bio.dna", n:10 }]},
 { id:"eco", title:"Sinh thái", icon:"🌍", lessons:[
  { id:"ec-read", t:"read", title:"Chuỗi & lưới thức ăn", html:`<p><b>Chuỗi thức ăn</b>: Cỏ → Châu chấu → Ếch → Rắn → Đại bàng.</p>
   <ul><li><b>Sinh vật sản xuất</b>: cây xanh (tự tạo chất hữu cơ nhờ quang hợp).</li><li><b>Sinh vật tiêu thụ</b>: bậc 1 (ăn thực vật), bậc 2, bậc 3…</li><li><b>Sinh vật phân giải</b>: vi khuẩn, nấm (phân hủy xác thành chất vô cơ).</li></ul>
   <p>Năng lượng giảm dần qua mỗi bậc dinh dưỡng (chỉ khoảng 10% được chuyển lên bậc sau).</p>` },
  { id:"ec-q", t:"quiz", title:"Kiểm tra sinh thái", qs:[
   ["Trong chuỗi Cỏ → Châu chấu → Ếch, sinh vật sản xuất là:",["Cỏ","Châu chấu","Ếch"],0,"Cây xanh là sinh vật sản xuất."],
   ["Châu chấu ăn cỏ là sinh vật tiêu thụ bậc mấy?",["Bậc 1","Bậc 2","Bậc 3"],0,"Ăn thực vật → bậc 1."],
   ["Vi khuẩn và nấm trong hệ sinh thái là:",["Sinh vật phân giải","Sinh vật sản xuất","Tiêu thụ bậc 3"],0,"Chúng phân hủy xác hữu cơ."],
   ["Năng lượng chuyển lên bậc dinh dưỡng sau khoảng:",["10%","50%","100%"],0,"Phần lớn mất qua hô hấp, nhiệt."],
   ["Tập hợp nhiều chuỗi thức ăn có chung mắt xích gọi là:",["Lưới thức ăn","Quần thể","Hệ cơ quan"],0,"Lưới thức ăn."],
   ["Quần thể là:",["Các cá thể cùng loài sống cùng nơi","Nhiều loài khác nhau","Một cá thể"],0,"Quần thể = cùng loài, cùng khu vực, cùng thời điểm."],
   ["Hành động bảo vệ môi trường:",["Trồng cây, giảm rác nhựa","Đốt rừng làm nương","Săn bắt động vật hoang dã"],0,"Bảo vệ đa dạng sinh học."]], n:7 }]}
]};

/* ---------- Sinh THPT: phân bào & di truyền quần thể ---------- */
Object.assign(SUBJ_GEN, {
  "bio.division"(){ const sp = [["người",46],["ruồi giấm",8],["lúa",24],["ngô",20],["đậu Hà Lan",14],["cà chua",24]][rint(0, 5)], [name, n2] = sp, k = rint(0, 3), x = rint(1, 5), a = rint(2, 6);
    if (k === 0) return tq(`Tế bào sinh dưỡng của <b>${name}</b> có 2n = ${n2}. Giao tử (n) có bao nhiêu NST?`, n2 / 2, `Giao tử đơn bội: n = ${n2}/2 = ${n2 / 2}.`);
    if (k === 1) return tq(`<b>${a} tế bào</b> nguyên phân liên tiếp <b>${x} lần</b>. Số tế bào con tạo ra?`, a * Math.pow(2, x), `Mỗi tế bào tạo 2^x tế bào con: ${a}·2^${x} = ${a * Math.pow(2, x)}.`);
    if (k === 2) return tq(`<b>${a} tế bào sinh tinh</b> giảm phân bình thường. Số tinh trùng tạo ra?`, 4 * a, `Mỗi tế bào sinh tinh → 4 tinh trùng: 4·${a} = ${4 * a}. (Tế bào sinh trứng chỉ tạo 1 trứng.)`);
    return tq(`Ở <b>${name}</b> (2n = ${n2}), tế bào đang ở <b>kì sau nguyên phân</b> có bao nhiêu NST đơn?`, 2 * n2, `Kì sau nguyên phân: các NST kép tách thành NST đơn, tế bào có 4n = ${2 * n2} NST đơn.`); },
  "bio.hw"(){ const p = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9][rint(0, 8)], q = +(1 - p).toFixed(1), k = rint(0, 3), r2 = x => +x.toFixed(2);
    if (k === 0) return tq(`Quần thể cân bằng di truyền có tần số alen <b>A = ${fmtNum(p)}</b>. Tần số kiểu gen <b>AA</b>?`, r2(p * p), `AA = p² = ${fmtNum(p)}² = ${fmtNum(r2(p * p))}.`);
    if (k === 1) return tq(`Quần thể cân bằng có <b>A = ${fmtNum(p)}</b>, a = ${fmtNum(q)}. Tần số kiểu gen <b>Aa</b>?`, r2(2 * p * q), `Aa = 2pq = 2·${fmtNum(p)}·${fmtNum(q)} = ${fmtNum(r2(2 * p * q))}.`);
    if (k === 2) return tq(`Quần thể cân bằng có tỉ lệ kiểu hình lặn <b>aa = ${fmtNum(r2(q * q))}</b>. Tần số alen a?`, q, `aa = q² → q = √${fmtNum(r2(q * q))} = ${fmtNum(q)}.`);
    const AA = rint(1, 6) / 10, Aa = rint(0, Math.round((1 - AA) * 10)) / 10, P = +(AA + Aa / 2).toFixed(2);
    return tq(`Quần thể có cấu trúc: <b>${fmtNum(AA)} AA : ${fmtNum(Aa)} Aa : ${fmtNum(+(1 - AA - Aa).toFixed(1))} aa</b>. Tần số alen A?`, P, `p(A) = AA + Aa/2 = ${fmtNum(AA)} + ${fmtNum(Aa)}/2 = ${fmtNum(P)}.`); }
});
SUBJECT_COURSES.bio.units.push(
 { id:"div", title:"THPT · Nguyên phân & giảm phân", icon:"🔬", lessons:[
  { id:"dv-read", t:"read", title:"Phân bào", html:`${realPhoto("Onion root mitosis.jpg", "Tế bào chóp rễ hành đang nguyên phân: thấy đủ kì đầu, giữa, sau, cuối", "staticd")}<ul><li><b>Nguyên phân</b>: 1 tế bào (2n) → 2 tế bào con (2n) giống hệt mẹ. a tế bào nguyên phân x lần → a·2ˣ tế bào con.</li>
   <li>Các kì: <b>đầu</b> (NST co xoắn), <b>giữa</b> (NST kép xếp 1 hàng ở mặt phẳng xích đạo), <b>sau</b> (NST đơn phân li về 2 cực, tế bào có 4n NST đơn), <b>cuối</b>.</li>
   <li><b>Giảm phân</b>: 1 tế bào (2n) → 4 tế bào (n). Ở động vật: 1 tế bào sinh tinh → 4 tinh trùng; 1 tế bào sinh trứng → 1 trứng + 3 thể cực.</li>
   <li>Ví dụ 2n: người 46, ruồi giấm 8, lúa 24, ngô 20, đậu Hà Lan 14.</li></ul>` },
  { id:"dv-q", t:"quiz", title:"Luyện phân bào", gen:"bio.division", n:10 }]},
 { id:"pop", title:"THPT · Di truyền quần thể", icon:"👥", lessons:[
  { id:"pp-read", t:"read", title:"Định luật Hardy – Weinberg", html:`<ul><li>Gen có 2 alen A (tần số p) và a (tần số q): <b>p + q = 1</b>.</li>
   <li>Từ cấu trúc x AA : y Aa : z aa → <b>p = x + y/2</b>, q = z + y/2.</li>
   <li><b>Quần thể cân bằng</b> (ngẫu phối, không đột biến, không chọn lọc, không di nhập gen): <b>p²AA + 2pqAa + q²aa = 1</b>.</li>
   <li>Biết tỉ lệ kiểu hình lặn aa = q² → q = √aa.</li>
   <li>Quần thể tự thụ phấn qua các thế hệ: tỉ lệ dị hợp giảm một nửa mỗi thế hệ, đồng hợp tăng dần.</li></ul>` },
  { id:"pp-q", t:"quiz", title:"Luyện Hardy – Weinberg", gen:"bio.hw", n:10 }]}
);
