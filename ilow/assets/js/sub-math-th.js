/* ================= TOÁN TIỂU HỌC (LỚP 1 – 5) – bám chương trình GDPT 2018 =================
 Bài tập tự sinh. Lớp 1–2: câu hỏi tự đọc to (giọng tiếng Việt của máy), đáp án to, nhiều hình.
 Các chương được chèn vào ĐẦU khóa Toán (trước phần THCS), mỗi chương có u.grades = [lớp, lớp].
*/
var VN_D = ["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín"];
function vnTriple(n, full){
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, w = [];
  if (h > 0 || full) w.push(VN_D[h] + " trăm");
  if (t === 0) { if (u > 0) { if (h > 0 || full) w.push("linh"); w.push(VN_D[u]); } }
  else if (t === 1) { w.push("mười"); if (u === 5) w.push("lăm"); else if (u > 0) w.push(VN_D[u]); }
  else { w.push(VN_D[t] + " mươi"); if (u === 1) w.push("mốt"); else if (u === 5) w.push("lăm"); else if (u > 0) w.push(VN_D[u]); }
  return w.join(" ");
}
function vnRead(n){ // đọc số tự nhiên < 1 000 000 bằng chữ
  if (n === 0) return "không";
  const th = Math.floor(n / 1000), r = n % 1000, parts = [];
  if (th) parts.push(vnTriple(th, false) + " nghìn");
  if (r) parts.push(vnTriple(r, th > 0));
  return parts.join(" ");
}
function fmtVN(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function nAcc(n){ const s = String(n); return [...new Set([s, fmtVN(n), s.replace(/\B(?=(\d{3})+(?!\d))/g, " ")])]; }
function numOpts(ans, spread, min){ const set = new Set([ans]); let g = 0; while (set.size < 4 && g++ < 80) { const v = ans + rint(1, spread || 3) * (Math.random() < .5 ? -1 : 1); if (v >= (min == null ? 0 : min)) set.add(v); } return [...set].filter(x => x !== ans).map(String); }
function sayVN(s){ return String(s).replace(/<[^>]+>/g, " ").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, " ").replace(/×/g, " nhân ").replace(/\s:\s/g, " chia ").replace(/\+/g, " cộng ").replace(/[−-]/g, " trừ ").replace(/=/g, " bằng ").replace(/\?|☐/g, " mấy ").replace(/\s+/g, " ").trim(); }
// Câu chọn đáp án cho bé: đáp án to + đọc to (auto: tự đọc khi hiện câu)
function kq(q, right, wrongs, explain, say, auto){ const o = mq(q, String(right), wrongs.map(String), explain); o.big = true; o.sayLang = [say || sayVN(q), "vi-VN"]; o.autoSay = !!auto; return o; }
function ktq(q, ans, explain, say, ph){ const o = tq(q, Array.isArray(ans) ? ans : (Number.isInteger(ans) && Math.abs(ans) >= 1000 ? nAcc(ans) : numAccept(ans)), explain, ph || "Nhập kết quả"); o.sayLang = [say || sayVN(q), "vi-VN"]; o.autoSay = false; return o; }
var TH_EMO = ["🍎","🐟","⭐","🌸","🚗","🎈","🐤","🍌","🍓","🐞"];
function emoRow(e, n){ return `<div class="count-box">${Array.from({ length: n }, () => `<span>${e}</span>`).join("")}</div>`; }
function clockSVG(h, m){
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6, P = (a, r) => [50 + r * Math.sin(a * Math.PI / 180), 50 - r * Math.cos(a * Math.PI / 180)];
  const nums = Array.from({ length: 12 }, (_, i) => { const [x, y] = P((i + 1) * 30, 36); return `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">${i + 1}</text>`; }).join("");
  const ticks = Array.from({ length: 60 }, (_, i) => { const [x1, y1] = P(i * 6, 45), [x2, y2] = P(i * 6, i % 5 ? 43 : 41); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="${i % 5 ? .6 : 1.2}"/>`; }).join("");
  const [hx, hy] = P(ha, 22), [mx, my] = P(ma, 34);
  return `<svg class="clock" viewBox="0 0 100 100" width="150" height="150" role="img" aria-label="Đồng hồ"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#334155" stroke-width="3"/>${ticks}${nums}
    <line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="50" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#0f172a"/></svg>`;
}
var TH_SHAPES = {
  "Hình vuông": `<rect x="20" y="20" width="60" height="60" fill="#fde68a" stroke="#b45309" stroke-width="3"/>`,
  "Hình tròn": `<circle cx="50" cy="50" r="32" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>`,
  "Hình tam giác": `<polygon points="50,15 88,82 12,82" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>`,
  "Hình chữ nhật": `<rect x="10" y="30" width="80" height="42" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/>`
};
function shapeSVG(name){ return `<svg viewBox="0 0 100 100" width="120" height="120" class="th-shape">${TH_SHAPES[name]}</svg>`; }
function thPick(a){ return a[rint(0, a.length - 1)]; }
var TH_NAMES = ["Lan","Nam","Mai","Minh","Hoa","Bình","An","Hà"];

Object.assign(SUBJ_GEN, {
  /* ---------- LỚP 1 ---------- */
  "th1.count"(){ const n = rint(1, 10), e = thPick(TH_EMO); return kq(`Có bao nhiêu hình?${emoRow(e, n)}`, n, numOpts(n, 2, 1), `Đếm lần lượt từng hình: có <b>${n}</b>.`, "Có bao nhiêu hình?", true); },
  "th1.cmp"(){ const a = rint(0, 10), b = rint(0, 10), r = a > b ? ">" : a < b ? "<" : "=";
    return kq(`Điền dấu thích hợp: <b style="font-size:30px">${a} ☐ ${b}</b>`, r, [">", "<", "="], `${a} ${r} ${b}. ${r === ">" ? "Miệng cá sấu há về phía số lớn hơn." : r === "<" ? "Đầu nhọn chỉ vào số bé hơn." : "Hai số bằng nhau."}`, `${a} so với ${b}. Điền dấu gì?`, true); },
  "th1.add10"(){ const k = rint(0, 3), a = rint(0, 10), b = rint(0, 10 - a), e = thPick(TH_EMO);
    if (k === 0) return kq(`<b style="font-size:30px">${a} + ${b} = ?</b>`, a + b, numOpts(a + b, 2), `${a} + ${b} = ${a + b}.`, null, true);
    if (k === 1) { const s = a + b; return kq(`<b style="font-size:30px">${s} − ${a} = ?</b>`, b, numOpts(b, 2), `${s} − ${a} = ${b}.`, null, true); }
    if (k === 2) return kq(`Có ${a} ${e}, thêm ${b} ${e}. Có tất cả mấy ${e}?${emoRow(e, a)}<div style="text-align:center">➕</div>${emoRow(e, b)}`, a + b, numOpts(a + b, 2), `${a} + ${b} = ${a + b}.`, `Có ${a}, thêm ${b}. Có tất cả mấy?`, true);
    const s = a + b; return kq(`<b style="font-size:30px">${a} + ? = ${s}</b>`, b, numOpts(b, 2), `${s} − ${a} = ${b}, nên ${a} + ${b} = ${s}.`, `${a} cộng mấy bằng ${s}?`, true); },
  "th1.num100"(){ const k = rint(0, 3), n = rint(11, 99), t = Math.floor(n / 10), u = n % 10;
    if (k === 0) return kq(`Số gồm <b>${t} chục</b> và <b>${u} đơn vị</b> là:`, n, [u * 10 + t, t + u, n + 10].filter(x => x !== n && x > 0), `${t} chục và ${u} đơn vị là ${n}.`, null, true);
    if (k === 1) return kq(`Số liền sau của <b>${n}</b> là:`, n + 1, [n - 1, n + 10, n + 2], `Số liền sau thì thêm 1: ${n} + 1 = ${n + 1}.`, null, true);
    if (k === 2) return kq(`Số <b>“${vnRead(n)}”</b> viết là:`, n, [u * 10 + t, n + 1, n - 10].filter(x => x !== n && x > 0), `“${vnRead(n)}” viết là ${n}.`, `Số ${vnRead(n)} viết là số nào?`, true);
    const m = rint(11, 99); if (m === n) return SUBJ_GEN["th1.num100"](); const r = n > m ? ">" : "<";
    return kq(`Điền dấu: <b style="font-size:30px">${n} ☐ ${m}</b>`, r, [">", "<", "="], `So sánh hàng chục trước, rồi đến hàng đơn vị: ${n} ${r} ${m}.`, `${n} so với ${m}. Điền dấu gì?`, true); },
  "th1.add100"(){ const k = rint(0, 1), at = rint(1, 8), au = rint(0, 9), bt = rint(0, 9 - at), bu = rint(0, 9 - au), a = at * 10 + au, b = bt * 10 + bu;
    if (k === 0) return kq(`<b style="font-size:30px">${a} + ${b} = ?</b>`, a + b, numOpts(a + b, 10, 0).concat(numOpts(a + b, 3)), `Cộng đơn vị: ${au} + ${bu} = ${au + bu}; cộng chục: ${at} + ${bt} = ${at + bt}. Kết quả ${a + b}.`, null, true);
    const s = a + b; return kq(`<b style="font-size:30px">${s} − ${b} = ?</b>`, a, numOpts(a, 10, 0).concat(numOpts(a, 3)), `Trừ đơn vị rồi trừ chục: ${s} − ${b} = ${a}.`, null, true); },
  "th1.shape"(){ const names = Object.keys(TH_SHAPES), n = thPick(names);
    return kq(`Đây là hình gì?<div style="text-align:center">${shapeSVG(n)}</div>`, n, names, `Đó là <b>${n.toLowerCase()}</b>.`, "Đây là hình gì?", true); },
  "th1.clock"(){ const h = rint(1, 12); return kq(`Đồng hồ chỉ mấy giờ?<div style="text-align:center">${clockSVG(h, 0)}</div>`, `${h} giờ`, numOpts(h, 3, 1).filter(x => x <= 12).map(x => `${x} giờ`).concat([`${h % 12 + 1} giờ`]), `Kim ngắn (đỏ) chỉ số ${h}, kim dài (xanh) chỉ số 12: <b>${h} giờ</b>.`, "Đồng hồ chỉ mấy giờ?", true); },
  /* ---------- LỚP 2 ---------- */
  "th2.add"(){ const k = rint(0, 2);
    if (k === 0) { let a, b; do { a = rint(11, 89); b = rint(2, 99 - a); } while ((a % 10) + (b % 10) < 10); return ktq(`Tính: <b>${a} + ${b}</b>`, a + b, `Cộng đơn vị: ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}, viết ${(a + b) % 10} nhớ 1. Kết quả ${a + b}.`); }
    if (k === 1) { let a, b; do { a = rint(21, 99); b = rint(5, a - 1); } while ((a % 10) >= (b % 10)); return ktq(`Tính: <b>${a} − ${b}</b>`, a - b, `${a % 10} không trừ được ${b % 10}, mượn 1 chục: ${(a % 10) + 10} − ${b % 10} = ${(a % 10) + 10 - (b % 10)}. Kết quả ${a - b}.`); }
    const n = thPick(TH_NAMES), a = rint(15, 60), b = rint(8, 35), more = Math.random() < .5;
    return more ? ktq(`${n} có <b>${a}</b> quyển vở, mẹ mua thêm <b>${b}</b> quyển. ${n} có tất cả bao nhiêu quyển vở?`, a + b, `“Thêm” là phép cộng: ${a} + ${b} = ${a + b} (quyển).`)
      : ktq(`Lớp em có <b>${a + b}</b> bạn, trong đó <b>${a}</b> bạn nữ. Lớp có bao nhiêu bạn nam?`, b, `Lấy tổng trừ số bạn nữ: ${a + b} − ${a} = ${b} (bạn).`); },
  "th2.mul"(){ const t = thPick([2, 5]), b = rint(1, 10), k = rint(0, 2);
    if (k === 0) return kq(`<b style="font-size:30px">${t} × ${b} = ?</b>`, t * b, numOpts(t * b, t, 0), `Bảng nhân ${t}: ${t} × ${b} = ${t * b}.`);
    if (k === 1) return kq(`<b style="font-size:30px">${t * b} : ${t} = ?</b>`, b, numOpts(b, 2, 1), `Vì ${t} × ${b} = ${t * b} nên ${t * b} : ${t} = ${b}.`);
    const e = thPick(TH_EMO); return kq(`Có ${b} nhóm, mỗi nhóm ${t} ${e}. Có tất cả bao nhiêu ${e}?<div class="count-groups">${Array.from({ length: b }, () => emoRow(e, t)).join("")}</div>`, t * b, numOpts(t * b, t, 1), `${t} được lấy ${b} lần: ${t} × ${b} = ${t * b}.`, `Có ${b} nhóm, mỗi nhóm ${t}. Có tất cả bao nhiêu?`); },
  "th2.num1000"(){ const k = rint(0, 3), n = rint(101, 999), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10;
    if (k === 0) return kq(`Số gồm <b>${h} trăm, ${t} chục, ${u} đơn vị</b> là:`, n, [h * 100 + u * 10 + t, u * 100 + t * 10 + h, h * 10 + t + u].filter(x => x !== n), `${h} trăm ${t} chục ${u} đơn vị: ${n}.`);
    if (k === 1) return kq(`Số <b>“${vnRead(n)}”</b> viết là:`, n, [h * 100 + u * 10 + t, n + 10, n - 100].filter(x => x !== n && x > 0), `Viết lần lượt hàng trăm, chục, đơn vị: ${n}.`, `Số ${vnRead(n)} viết là số nào?`);
    if (k === 2) return kq(`Số <b>${n}</b> đọc là:`, vnRead(n), [vnRead(h * 100 + u * 10 + t), vnRead(n + 10), vnRead(Math.max(101, n - 100))].filter(x => x !== vnRead(n)), `${n} đọc là “${vnRead(n)}”.`, `Số ${n} đọc là gì?`);
    const m = rint(101, 999); if (m === n) return SUBJ_GEN["th2.num1000"](); const r = n > m ? ">" : "<";
    return kq(`Điền dấu: <b style="font-size:28px">${n} ☐ ${m}</b>`, r, [">", "<", "="], `So sánh từ hàng trăm: ${n} ${r} ${m}.`); },
  "th2.measure"(){ const k = rint(0, 4);
    if (k === 0) { const m = rint(1, 9); return ktq(`<b>${m} m</b> = ? cm`, m * 100, `1 m = 100 cm, nên ${m} m = ${m * 100} cm.`); }
    if (k === 1) { const d = rint(1, 9); return ktq(`<b>${d} dm</b> = ? cm`, d * 10, `1 dm = 10 cm, nên ${d} dm = ${d * 10} cm.`); }
    if (k === 2) { const h = rint(1, 11), m = thPick([15, 30, 45]); const ans = m === 30 ? `${h} giờ rưỡi` : `${h} giờ ${m} phút`;
      const alts = m === 30 ? [`${h} giờ 30 phút`] : []; const o = kq(`Đồng hồ chỉ mấy giờ?<div style="text-align:center">${clockSVG(h, m)}</div>`, ans, [`${h + 1} giờ ${m} phút`, `${h} giờ ${m === 15 ? 45 : 15} phút`, `${(m / 5)} giờ ${h * 5} phút`].filter(x => !alts.includes(x)), `Kim ngắn ở giữa số ${h} và ${h + 1}, kim dài chỉ số ${m / 5} (${m} phút): <b>${ans}</b>${m === 30 ? " (hay " + h + " giờ 30 phút)" : ""}.`, "Đồng hồ chỉ mấy giờ?"); return o; }
    if (k === 3) { const D = ["Chủ nhật","thứ Hai","thứ Ba","thứ Tư","thứ Năm","thứ Sáu","thứ Bảy"], i = rint(0, 6), n = rint(1, 6), r = D[(i + n) % 7];
      return kq(`Hôm nay là <b>${D[i]}</b>. ${n} ngày nữa là thứ mấy?`, r, D.filter(x => x !== r).sort(() => Math.random() - .5).slice(0, 3), `Đếm thêm ${n} ngày từ ${D[i]}: ${r}.`); }
    const a = rint(10, 40), b = rint(5, 30), u = thPick([["kg","Bao gạo nặng","bao đường nặng"], ["l","Can thứ nhất có","can thứ hai có"]]);
    return ktq(`${u[1]} <b>${a} ${u[0]}</b>, ${u[2]} <b>${b} ${u[0]}</b>. Cả hai có bao nhiêu ${u[0]}?`, a + b, `${a} + ${b} = ${a + b} (${u[0]}).`); },
  "th2.money"(){ const N = [1000, 2000, 5000, 10000, 20000, 50000], a = thPick(N), b = thPick(N), k = rint(0, 1);
    if (k === 0) return ktq(`Em có một tờ <b>${fmtVN(a)} đồng</b> và một tờ <b>${fmtVN(b)} đồng</b>. Em có tất cả bao nhiêu đồng?`, a + b, `${fmtVN(a)} + ${fmtVN(b)} = ${fmtVN(a + b)} đồng.`);
    const price = rint(2, 9) * 1000, pay = thPick([10000, 20000]); return ktq(`Một quyển truyện giá <b>${fmtVN(price)} đồng</b>. Em đưa <b>${fmtVN(pay)} đồng</b>. Cô bán hàng trả lại bao nhiêu đồng?`, pay - price, `${fmtVN(pay)} − ${fmtVN(price)} = ${fmtVN(pay - price)} đồng.`); },
  /* ---------- LỚP 3 ---------- */
  "th3.table"(){ const a = rint(2, 9), b = rint(2, 10), k = rint(0, 2);
    if (k === 0) return kq(`<b style="font-size:28px">${a} × ${b} = ?</b>`, a * b, numOpts(a * b, a, 1), `Bảng nhân ${a}: ${a} × ${b} = ${a * b}.`);
    if (k === 1) return kq(`<b style="font-size:28px">${a * b} : ${a} = ?</b>`, b, numOpts(b, 2, 1), `${a} × ${b} = ${a * b}, nên ${a * b} : ${a} = ${b}.`);
    return kq(`<b style="font-size:28px">? × ${a} = ${a * b}</b>`, b, numOpts(b, 2, 1), `Thừa số chưa biết = tích : thừa số đã biết = ${a * b} : ${a} = ${b}.`, `Số nào nhân ${a} bằng ${a * b}?`); },
  "th3.muldiv"(){ const k = rint(0, 2);
    if (k === 0) { const a = rint(12, 999), b = rint(2, 9); return ktq(`Tính: <b>${a} × ${b}</b>`, a * b, `Nhân lần lượt từ hàng đơn vị, nhớ sang hàng tiếp theo: ${a} × ${b} = ${a * b}.`); }
    if (k === 1) { const b = rint(2, 9), q = rint(11, 199); return ktq(`Tính: <b>${b * q} : ${b}</b>`, q, `Chia lần lượt từ hàng cao nhất: ${b * q} : ${b} = ${q}.`); }
    const b = rint(3, 9), q = rint(3, 19), r = rint(1, b - 1), a = b * q + r;
    return ktq(`Tính: <b>${a} : ${b}</b> = ? dư ?`, [`${q} dư ${r}`, `${q} du ${r}`, `${q}dư${r}`, `${q} dư${r}`, `${q}, dư ${r}`], `${b} × ${q} = ${b * q}; ${a} − ${b * q} = ${r}. Vậy ${a} : ${b} = ${q} dư ${r} (số dư ${r} bé hơn số chia ${b}).`, null, `Ví dụ: 9 dư 2`); },
  "th3.num"(){ const k = rint(0, 3), n = rint(10000, 99999);
    if (k === 0) { const s = String(n), i = rint(0, 4), H = ["chục nghìn","nghìn","trăm","chục","đơn vị"]; return kq(`Trong số <b>${fmtVN(n)}</b>, chữ số <b>${s[i]}</b> (vị trí thứ ${i + 1} từ trái sang) thuộc hàng nào?`, H[i], H, `Từ trái sang: chục nghìn, nghìn, trăm, chục, đơn vị → hàng ${H[i]}.`); }
    if (k === 1) return kq(`Số <b>${fmtVN(n)}</b> đọc là:`, vnRead(n), [vnRead(n + 1000), vnRead(n - (n % 100) + ((n % 10) * 10) + Math.floor((n % 100) / 10)), vnRead(Math.floor(n / 10) * 10)].filter(x => x !== vnRead(n)), `${fmtVN(n)}: “${vnRead(n)}”.`, `Số ${vnRead(n)}. Đọc là gì?`);
    if (k === 2) { const t = thPick([10, 100, 1000]), r = Math.round(n / t) * t; return ktq(`Làm tròn số <b>${fmtVN(n)}</b> đến hàng <b>${t === 10 ? "chục" : t === 100 ? "trăm" : "nghìn"}</b>.`, r, `Nhìn chữ số ngay bên phải hàng cần làm tròn: bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên → ${fmtVN(r)}.`); }
    const m = rint(10000, 99999); if (m === n) return SUBJ_GEN["th3.num"](); const r = n > m ? ">" : "<";
    return kq(`Điền dấu: <b style="font-size:24px">${fmtVN(n)} ☐ ${fmtVN(m)}</b>`, r, [">", "<", "="], `So sánh từ hàng chục nghìn: ${fmtVN(n)} ${r} ${fmtVN(m)}.`); },
  "th3.area"(){ const k = rint(0, 3), a = rint(3, 20), b = rint(2, a - 1);
    if (k === 0) return ktq(`Hình chữ nhật có chiều dài <b>${a} cm</b>, chiều rộng <b>${b} cm</b>. Chu vi là bao nhiêu xăng-ti-mét?`, (a + b) * 2, `Chu vi = (dài + rộng) × 2 = (${a} + ${b}) × 2 = ${(a + b) * 2} cm.`);
    if (k === 1) return ktq(`Hình chữ nhật có chiều dài <b>${a} cm</b>, chiều rộng <b>${b} cm</b>. Diện tích là bao nhiêu xăng-ti-mét vuông?`, a * b, `Diện tích = dài × rộng = ${a} × ${b} = ${a * b} cm².`);
    if (k === 2) return ktq(`Hình vuông có cạnh <b>${b} cm</b>. Chu vi là bao nhiêu xăng-ti-mét?`, b * 4, `Chu vi hình vuông = cạnh × 4 = ${b} × 4 = ${b * 4} cm.`);
    return ktq(`Hình vuông có cạnh <b>${b} cm</b>. Diện tích là bao nhiêu xăng-ti-mét vuông?`, b * b, `Diện tích hình vuông = cạnh × cạnh = ${b} × ${b} = ${b * b} cm².`); },
  "th3.expr"(){ const k = rint(0, 3), a = rint(10, 90), b = rint(2, 9), c = rint(2, 9);
    if (k === 0) return ktq(`Tính giá trị biểu thức: <b>${a} + ${b} × ${c}</b>`, a + b * c, `Nhân, chia trước; cộng, trừ sau: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.`);
    if (k === 1) return ktq(`Tính giá trị biểu thức: <b>(${a} + ${b}) × ${c}</b>`, (a + b) * c, `Trong ngoặc trước: ${a} + ${b} = ${a + b}; rồi ${a + b} × ${c} = ${(a + b) * c}.`);
    if (k === 2) { const x = rint(10, 500); return ktq(`Tìm số thích hợp: <b>? + ${a} = ${x + a}</b>`, x, `Số hạng chưa biết = tổng − số hạng đã biết = ${x + a} − ${a} = ${x}.`, `Số nào cộng ${a} bằng ${x + a}?`); }
    const x = rint(3, 99); return ktq(`Tìm số thích hợp: <b>? : ${b} = ${x}</b>`, x * b, `Số bị chia = thương × số chia = ${x} × ${b} = ${x * b}.`, `Số nào chia ${b} được ${x}?`); },
  /* ---------- LỚP 4 ---------- */
  "th4.big"(){ const k = rint(0, 2);
    if (k === 0) { const n = rint(100000, 999999); return kq(`Số <b>${fmtVN(n)}</b> đọc là:`, vnRead(n), [vnRead(Math.floor(n / 10) * 10 + ((n % 10 + 1) % 10)), vnRead(n - (n % 1000) + Math.floor((n % 1000) / 10)), vnRead((n + 100000) % 1000000 || 100000)].filter(x => x !== vnRead(n)), `${fmtVN(n)}: “${vnRead(n)}”.`, `Số ${fmtVN(n)} đọc là gì?`); }
    if (k === 1) { const n = rint(1000000, 99999999), s = String(n), L = s.length, i = rint(0, L - 1), H = ["đơn vị","chục","trăm","nghìn","chục nghìn","trăm nghìn","triệu","chục triệu"], h = H[L - 1 - i];
      return kq(`Trong số <b>${fmtVN(n)}</b>, chữ số thứ ${i + 1} từ trái sang (là <b>${s[i]}</b>) thuộc hàng nào?`, h, H.filter(x => x !== h).sort(() => Math.random() - .5).slice(0, 3), `Đếm từ phải sang: đơn vị, chục, trăm, nghìn, chục nghìn, trăm nghìn, triệu, chục triệu → hàng ${h}.`); }
    const n = rint(1000000, 9999999), t = thPick([1000, 10000, 100000]), r = Math.round(n / t) * t;
    return ktq(`Làm tròn số <b>${fmtVN(n)}</b> đến hàng <b>${t === 1000 ? "nghìn" : t === 10000 ? "chục nghìn" : "trăm nghìn"}</b>.`, r, `Xét chữ số ngay bên phải hàng cần làm tròn: < 5 làm tròn xuống, ≥ 5 làm tròn lên → ${fmtVN(r)}.`); },
  "th4.ops"(){ const k = rint(0, 2);
    if (k === 0) { const a = rint(102, 999), b = rint(12, 99); return ktq(`Tính: <b>${a} × ${b}</b>`, a * b, `Nhân ${a} với từng chữ số của ${b} (tích riêng thứ hai lùi sang trái một cột), rồi cộng: ${fmtVN(a * b)}.`); }
    if (k === 1) { const b = rint(12, 99), q = rint(12, 499); return ktq(`Tính: <b>${fmtVN(b * q)} : ${b}</b>`, q, `Ước lượng thương từng bước (chia, nhân, trừ, hạ): ${fmtVN(b * q)} : ${b} = ${q}.`); }
    const a = rint(10000, 89999), b = rint(1000, 99999 - a); return Math.random() < .5 ? ktq(`Tính: <b>${fmtVN(a)} + ${fmtVN(b)}</b>`, a + b, `Đặt tính thẳng cột, cộng từ phải sang trái: ${fmtVN(a + b)}.`) : ktq(`Tính: <b>${fmtVN(a + b)} − ${fmtVN(b)}</b>`, a, `Đặt tính thẳng cột, trừ từ phải sang trái: ${fmtVN(a)}.`); },
  "th4.frac"(){ const k = rint(0, 4);
    if (k === 0) { const n = rint(1, 9), d = rint(n + 1, 12), m = rint(2, 6); return ktq(`Rút gọn phân số ${fracHTML(n * m, d * m)} thành phân số tối giản.`, [frac(n * m, d * m)], `Chia cả tử và mẫu cho ${gcd(n * m, d * m)}: ${frac(n * m, d * m)}.`, `Rút gọn phân số ${n * m} phần ${d * m}`, "Ví dụ: 3/4"); }
    if (k === 1) { const d = rint(3, 12), a = rint(1, d - 1), b = rint(1, d - 1); if (a === b) return SUBJ_GEN["th4.frac"](); const r = a > b ? ">" : "<";
      return kq(`So sánh: ${fracHTML(a, d)} ☐ ${fracHTML(b, d)}`, r, [">", "<", "="], `Cùng mẫu số: tử số lớn hơn thì phân số lớn hơn → ${a}/${d} ${r} ${b}/${d}.`, `So sánh ${a} phần ${d} và ${b} phần ${d}`); }
    const d1 = rint(2, 9), d2 = rint(2, 9), a = rint(1, d1), b = rint(1, d2);
    if (k === 2) return ktq(`Tính rồi rút gọn: ${fracHTML(a, d1)} + ${fracHTML(b, d2)}`, [frac(a * d2 + b * d1, d1 * d2)], `Quy đồng mẫu: ${a * d2}/${d1 * d2} + ${b * d1}/${d1 * d2} = ${a * d2 + b * d1}/${d1 * d2} = ${frac(a * d2 + b * d1, d1 * d2)}.`, `${a} phần ${d1} cộng ${b} phần ${d2}`, "Ví dụ: 7/6");
    if (k === 3) return ktq(`Tính rồi rút gọn: ${fracHTML(a, d1)} × ${fracHTML(b, d2)}`, [frac(a * b, d1 * d2)], `Tử nhân tử, mẫu nhân mẫu: ${a * b}/${d1 * d2} = ${frac(a * b, d1 * d2)}.`, `${a} phần ${d1} nhân ${b} phần ${d2}`, "Ví dụ: 2/5");
    return ktq(`Tính rồi rút gọn: ${fracHTML(a, d1)} : ${fracHTML(b, d2)}`, [frac(a * d2, d1 * b)], `Nhân với phân số đảo ngược: ${a}/${d1} × ${d2}/${b} = ${a * d2}/${d1 * b} = ${frac(a * d2, d1 * b)}.`, `${a} phần ${d1} chia ${b} phần ${d2}`, "Ví dụ: 5/3"); },
  "th4.avg"(){ const k = rint(0, 1);
    if (k === 0) { const n = rint(2, 4), avg = rint(10, 90), xs = Array.from({ length: n - 1 }, () => avg + rint(-9, 9)); xs.push(avg * n - xs.reduce((s, x) => s + x, 0));
      return ktq(`Tìm số trung bình cộng của: <b>${xs.join("; ")}</b>`, avg, `Cộng các số: ${xs.join(" + ")} = ${avg * n}; chia cho ${n}: ${avg * n} : ${n} = ${avg}.`); }
    const small = rint(10, 200), diff = rint(2, 80), big = small + diff, S = small + big, askBig = Math.random() < .5;
    return ktq(`Tổng hai số là <b>${S}</b>, hiệu là <b>${diff}</b>. Tìm số <b>${askBig ? "lớn" : "bé"}</b>.`, askBig ? big : small, `Số lớn = (tổng + hiệu) : 2 = (${S} + ${diff}) : 2 = ${big}. Số bé = (tổng − hiệu) : 2 = ${small}.`); },
  "th4.units"(){ const k = rint(0, 4);
    if (k === 0) { const U = [["tấn", 1000], ["tạ", 100], ["yến", 10]], [u, f] = thPick(U), n = rint(2, 9); return ktq(`<b>${n} ${u}</b> = ? kg`, n * f, `1 ${u} = ${f} kg, nên ${n} ${u} = ${n * f} kg.`); }
    if (k === 1) { const y = rint(1001, 2100), c = Math.floor((y - 1) / 100) + 1; return ktq(`Năm <b>${y}</b> thuộc thế kỉ thứ mấy? (viết số)`, c, `Thế kỉ thứ ${c} gồm các năm từ ${(c - 1) * 100 + 1} đến ${c * 100}.`); }
    if (k === 2) { const m = rint(2, 9), s = rint(0, 59); return ktq(`<b>${m} phút ${s} giây</b> = ? giây`, m * 60 + s, `1 phút = 60 giây: ${m} × 60 + ${s} = ${m * 60 + s} giây.`); }
    if (k === 3) { const n = rint(2, 9), U = thPick([["m²","dm²",100], ["dm²","cm²",100], ["m²","cm²",10000]]); return ktq(`<b>${n} ${U[0]}</b> = ? ${U[1]}`, n * U[2], `1 ${U[0]} = ${fmtVN(U[2])} ${U[1]}, nên ${n} ${U[0]} = ${fmtVN(n * U[2])} ${U[1]}.`); }
    const g = thPick([[rint(10, 85), "Góc nhọn"], [90, "Góc vuông"], [rint(95, 175), "Góc tù"], [180, "Góc bẹt"]]);
    return kq(`Góc có số đo <b>${g[0]}°</b> là:`, g[1], ["Góc nhọn","Góc vuông","Góc tù","Góc bẹt"], `Nhọn < 90° · vuông = 90° · tù từ 90° đến 180° · bẹt = 180°. Vậy ${g[0]}° là ${g[1].toLowerCase()}.`); },
  /* ---------- LỚP 5 ---------- */
  "th5.dec"(){ const k = rint(0, 4);
    if (k === 0) { const d = thPick([10, 100, 1000]), n = rint(1, d - 1); return ktq(`Viết phân số thập phân ${fracHTML(n, d)} thành số thập phân.`, n / d, `Mẫu ${d} có ${String(d).length - 1} chữ số 0 nên phần thập phân có ${String(d).length - 1} chữ số: ${fmtNum(n / d)}.`, `${n} phần ${d} viết thành số thập phân`); }
    if (k === 1) { const a = rint(10, 999) / 100, b = rint(10, 999) / 100; if (a === b) return SUBJ_GEN["th5.dec"](); const r = a > b ? ">" : "<";
      return kq(`So sánh: <b style="font-size:24px">${fmtNum(a)} ☐ ${fmtNum(b)}</b>`, r, [">", "<", "="], `So sánh phần nguyên trước, rồi lần lượt hàng phần mười, phần trăm: ${fmtNum(a)} ${r} ${fmtNum(b)}.`); }
    const a = rint(11, 999) / 10, b = rint(11, 99) / 10;
    if (k === 2) return ktq(`Tính: <b>${fmtNum(a)} + ${fmtNum(b)}</b>`, +(a + b).toFixed(2), `Đặt tính thẳng dấu phẩy rồi cộng: ${fmtNum(+(a + b).toFixed(2))}.`);
    if (k === 3) return ktq(`Tính: <b>${fmtNum(a)} × ${fmtNum(b)}</b>`, +(a * b).toFixed(2), `Nhân như số tự nhiên rồi đếm chữ số phần thập phân của hai thừa số (1 + 1 = 2) để đặt dấu phẩy: ${fmtNum(+(a * b).toFixed(2))}.`);
    const q = rint(11, 999) / 10, dv = rint(2, 9); return ktq(`Tính: <b>${fmtNum(+(q * dv).toFixed(2))} : ${dv}</b>`, q, `Chia như số tự nhiên; khi chia đến phần thập phân thì đánh dấu phẩy ở thương: ${fmtNum(q)}.`); },
  "th5.pct"(){ const k = rint(0, 2);
    if (k === 0) { const b = thPick([20, 25, 40, 50, 80, 200]), p = thPick([5, 10, 20, 25, 40, 50, 60, 75]), a = b * p / 100; if (!Number.isInteger(a)) return SUBJ_GEN["th5.pct"]();
      return ktq(`Lớp có <b>${b}</b> học sinh, trong đó <b>${a}</b> học sinh giỏi. Số học sinh giỏi chiếm bao nhiêu phần trăm? (chỉ ghi số)`, p, `${a} : ${b} = ${fmtNum(a / b)} = ${p}%.`); }
    if (k === 1) { const n = rint(2, 40) * 10, p = thPick([10, 15, 20, 25, 30, 50, 75]); return ktq(`Tìm <b>${p}%</b> của <b>${n}</b>.`, +(n * p / 100).toFixed(2), `${n} × ${p} : 100 = ${fmtNum(+(n * p / 100).toFixed(2))}.`); }
    const p = thPick([10, 20, 25, 40, 50]), x = rint(2, 40) * 10, part = x * p / 100; return ktq(`<b>${p}%</b> của một số là <b>${fmtNum(part)}</b>. Tìm số đó.`, x, `Số đó = ${fmtNum(part)} × 100 : ${p} = ${x}.`); },
  "th5.units"(){ const k = rint(0, 4);
    if (k === 0) { const km = rint(1, 9), m = rint(1, 999); return ktq(`<b>${km} km ${m} m</b> = ? km (viết số thập phân)`, +(km + m / 1000).toFixed(3), `1 m = 0,001 km: ${km} km ${m} m = ${fmtNum(+(km + m / 1000).toFixed(3))} km.`); }
    if (k === 1) { const t = rint(1, 9), kg = rint(1, 999); return ktq(`<b>${t} tấn ${kg} kg</b> = ? tấn (viết số thập phân)`, +(t + kg / 1000).toFixed(3), `1 kg = 0,001 tấn: ${fmtNum(+(t + kg / 1000).toFixed(3))} tấn.`); }
    if (k === 2) { const h = rint(1, 9); return ktq(`<b>${h} ha</b> = ? m²`, h * 10000, `1 ha = 10 000 m², nên ${h} ha = ${fmtVN(h * 10000)} m².`); }
    if (k === 3) { const n = rint(1, 9); return ktq(`<b>${n} m³</b> = ? dm³`, n * 1000, `1 m³ = 1000 dm³ (= 1000 lít), nên ${n} m³ = ${fmtVN(n * 1000)} dm³.`); }
    const m = rint(1, 9), cm = rint(1, 99); return ktq(`<b>${m} m ${cm} cm</b> = ? m (viết số thập phân)`, +(m + cm / 100).toFixed(2), `1 cm = 0,01 m: ${fmtNum(+(m + cm / 100).toFixed(2))} m.`); },
  "th5.geo"(){ const k = rint(0, 3);
    if (k === 0) { const a = rint(3, 30), h = rint(2, 20); return ktq(`Tam giác có đáy <b>${a} cm</b>, chiều cao <b>${h} cm</b>. Diện tích (cm²)?`, a * h / 2, `S = đáy × chiều cao : 2 = ${a} × ${h} : 2 = ${fmtNum(a * h / 2)} cm².`); }
    if (k === 1) { const a = rint(5, 30), b = rint(2, a - 1), h = rint(2, 20); return ktq(`Hình thang có hai đáy <b>${a} cm</b> và <b>${b} cm</b>, chiều cao <b>${h} cm</b>. Diện tích (cm²)?`, (a + b) * h / 2, `S = (đáy lớn + đáy bé) × chiều cao : 2 = (${a} + ${b}) × ${h} : 2 = ${fmtNum((a + b) * h / 2)} cm².`); }
    const r = rint(1, 15);
    if (k === 2) return ktq(`Hình tròn bán kính <b>${r} cm</b>. Chu vi (cm)? (lấy π = 3,14)`, +(r * 2 * 3.14).toFixed(2), `C = r × 2 × 3,14 = ${r} × 2 × 3,14 = ${fmtNum(+(r * 2 * 3.14).toFixed(2))} cm.`);
    return ktq(`Hình tròn bán kính <b>${r} cm</b>. Diện tích (cm²)? (lấy π = 3,14)`, +(r * r * 3.14).toFixed(2), `S = r × r × 3,14 = ${r} × ${r} × 3,14 = ${fmtNum(+(r * r * 3.14).toFixed(2))} cm².`); },
  "th5.vol"(){ const k = rint(0, 3), a = rint(3, 15), b = rint(2, 12), c = rint(2, 10);
    if (k === 0) return ktq(`Hình hộp chữ nhật dài <b>${a} cm</b>, rộng <b>${b} cm</b>, cao <b>${c} cm</b>. Thể tích (cm³)?`, a * b * c, `V = dài × rộng × cao = ${a} × ${b} × ${c} = ${a * b * c} cm³.`);
    if (k === 1) return ktq(`Hình lập phương cạnh <b>${b} cm</b>. Thể tích (cm³)?`, b * b * b, `V = cạnh × cạnh × cạnh = ${b} × ${b} × ${b} = ${b * b * b} cm³.`);
    if (k === 2) return ktq(`Hình hộp chữ nhật dài <b>${a} cm</b>, rộng <b>${b} cm</b>, cao <b>${c} cm</b>. Diện tích xung quanh (cm²)?`, (a + b) * 2 * c, `S xung quanh = chu vi đáy × chiều cao = (${a} + ${b}) × 2 × ${c} = ${(a + b) * 2 * c} cm².`);
    return ktq(`Hình lập phương cạnh <b>${b} cm</b>. Diện tích toàn phần (cm²)?`, b * b * 6, `S toàn phần = cạnh × cạnh × 6 = ${b} × ${b} × 6 = ${b * b * 6} cm².`); },
  "th5.move"(){ const k = rint(0, 3), v = rint(3, 12) * 5, t = thPick([1, 2, 3, 4, 1.5, 2.5]), s = v * t;
    if (k === 0) return ktq(`Một ô tô đi <b>${fmtNum(s)} km</b> trong <b>${fmtNum(t)} giờ</b>. Vận tốc (km/giờ)?`, v, `v = s : t = ${fmtNum(s)} : ${fmtNum(t)} = ${v} km/giờ.`);
    if (k === 1) return ktq(`Một xe máy đi với vận tốc <b>${v} km/giờ</b> trong <b>${fmtNum(t)} giờ</b>. Quãng đường (km)?`, s, `s = v × t = ${v} × ${fmtNum(t)} = ${fmtNum(s)} km.`);
    if (k === 2) return ktq(`Quãng đường dài <b>${fmtNum(s)} km</b>, xe đi với vận tốc <b>${v} km/giờ</b>. Thời gian đi (giờ)?`, t, `t = s : v = ${fmtNum(s)} : ${v} = ${fmtNum(t)} giờ.`);
    const v1 = rint(6, 12) * 5, v2 = rint(4, 10) * 5, tt = thPick([1, 2, 3, 1.5]), S = (v1 + v2) * tt;
    return ktq(`Hai xe đi ngược chiều từ hai đầu quãng đường dài <b>${fmtNum(S)} km</b>, vận tốc <b>${v1}</b> km/giờ và <b>${v2}</b> km/giờ. Sau mấy giờ hai xe gặp nhau?`, tt, `Mỗi giờ hai xe gần nhau ${v1} + ${v2} = ${v1 + v2} km. Thời gian gặp nhau = ${fmtNum(S)} : ${v1 + v2} = ${fmtNum(tt)} giờ.`); }
});

/* ---------- Các chương (chèn vào đầu khóa Toán) ---------- */
function thU(id, g, title, icon, html, quizzes){ return { id, grades:[g, g], title, icon, lessons:[
  { id:id + "-read", t:"read", title:"Bài học: " + title, html },
  ...quizzes.map(([gen, qt, n], i) => ({ id:`${id}-q${i + 1}`, t:"quiz", title:qt, gen, n: n || 10 })) ] }; }
var MATH_TH_UNITS = [
  thU("t1a", 1, "Các số đến 10", "🔢", `<p>Đếm từ 0 đến 10: <b>0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10</b>.</p>${emoRow("🍎", 3)}<p style="text-align:center">Có <b>3</b> quả táo.</p>
    <p><b>So sánh:</b> dấu <b>&gt;</b> (lớn hơn), <b>&lt;</b> (bé hơn), <b>=</b> (bằng). Mẹo: đầu nhọn của dấu luôn chỉ vào số <b>bé hơn</b>. Ví dụ 5 &gt; 3; 2 &lt; 7; 4 = 4.</p>`,
    [["th1.count","Đếm hình", 8], ["th1.cmp","So sánh các số", 8]]),
  thU("t1b", 1, "Cộng, trừ trong phạm vi 10", "➕", `<p><b>Phép cộng</b> là gộp lại, thêm vào: 3 + 2 = 5.</p>${emoRow("🎈", 3)}<p style="text-align:center">➕</p>${emoRow("🎈", 2)}
    <p><b>Phép trừ</b> là bớt đi: 5 − 2 = 3.</p><p>Mẹo: thuộc các cặp số cộng lại bằng 10: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.</p>`,
    [["th1.add10","Luyện cộng trừ phạm vi 10", 10]]),
  thU("t1c", 1, "Các số đến 100", "💯", `<p>Số có hai chữ số gồm <b>chục</b> và <b>đơn vị</b>. Ví dụ <b>47</b> gồm 4 chục và 7 đơn vị, đọc là “bốn mươi bảy”.</p>
    <p>Chú ý cách đọc: 21 “hai mươi <b>mốt</b>”, 25 “hai mươi <b>lăm</b>”, 15 “mười <b>lăm</b>”.</p><p><b>Số liền sau</b> thì thêm 1, <b>số liền trước</b> thì bớt 1.</p>`,
    [["th1.num100","Luyện các số đến 100", 10]]),
  thU("t1d", 1, "Cộng, trừ trong phạm vi 100 (không nhớ)", "🧮", `<p>Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục. Tính từ <b>phải sang trái</b>.</p>
    <p>Ví dụ: 34 + 25: đơn vị 4 + 5 = 9, chục 3 + 2 = 5 → <b>59</b>.</p>`, [["th1.add100","Luyện cộng trừ phạm vi 100", 10]]),
  thU("t1e", 1, "Hình phẳng & xem đồng hồ", "🕐", `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${Object.keys(TH_SHAPES).map(n => `<div style="text-align:center">${shapeSVG(n)}<div>${n}</div></div>`).join("")}</div>
    <p><b>Xem giờ đúng:</b> kim dài (xanh) chỉ số 12, kim ngắn (đỏ) chỉ số mấy thì là mấy giờ.</p><div style="text-align:center">${clockSVG(3, 0)}<div>3 giờ</div></div>`,
    [["th1.shape","Nhận biết hình", 6], ["th1.clock","Xem giờ đúng", 6]]),
  thU("t2a", 2, "Cộng, trừ có nhớ trong phạm vi 100", "➕", `<p><b>Cộng có nhớ:</b> 38 + 25: 8 + 5 = 13, viết 3 nhớ 1; 3 + 2 = 5, thêm 1 là 6 → <b>63</b>.</p>
    <p><b>Trừ có nhớ:</b> 52 − 17: 2 không trừ được 7, lấy 12 − 7 = 5, viết 5 nhớ 1; 1 thêm 1 là 2, 5 − 2 = 3 → <b>35</b>.</p><p>Bài toán có lời: “thêm, tất cả” → cộng; “bớt, còn lại, ít hơn” → trừ.</p>`,
    [["th2.add","Luyện cộng trừ có nhớ & bài toán", 10]]),
  thU("t2b", 2, "Phép nhân & phép chia (bảng 2, bảng 5)", "✖️", `<p><b>Phép nhân</b> là cộng các số hạng bằng nhau: 2 + 2 + 2 = 2 × 3 = 6.</p>
    <p><b>Phép chia</b> là chia đều: 6 : 2 = 3 (6 chia thành các nhóm 2, được 3 nhóm).</p><p>Bảng 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50 – luôn tận cùng bằng 0 hoặc 5.</p>`,
    [["th2.mul","Luyện bảng nhân, chia 2 và 5", 10]]),
  thU("t2c", 2, "Các số đến 1000", "🔢", `<p>Số có ba chữ số gồm <b>trăm, chục, đơn vị</b>. 305 đọc là “ba trăm <b>linh</b> năm”; 250 là “hai trăm năm mươi”.</p><p>So sánh: xét hàng trăm trước, bằng nhau thì xét hàng chục, rồi hàng đơn vị.</p>`,
    [["th2.num1000","Luyện các số đến 1000", 10]]),
  thU("t2d", 2, "Đo lường, thời gian & tiền Việt Nam", "📏", `<ul><li>1 m = 10 dm = 100 cm; 1 dm = 10 cm.</li><li>Ki-lô-gam (kg) đo cân nặng, lít (l) đo dung tích.</li>
    <li>Xem giờ: kim dài chỉ số 3 là 15 phút, số 6 là 30 phút (“rưỡi”), số 9 là 45 phút.</li><li>Một tuần có 7 ngày: thứ Hai → Chủ nhật.</li>
    <li>Tiền Việt Nam: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000 đồng…</li></ul>`,
    [["th2.measure","Luyện đo lường & thời gian", 10], ["th2.money","Luyện tính tiền", 6]]),
  thU("t3a", 3, "Bảng nhân, bảng chia 2 – 9", "✖️", `<p>Thuộc các bảng nhân từ 2 đến 9 là chìa khóa của toán lớp 3. Mẹo: <b>a × b = b × a</b> nên chỉ cần nhớ một nửa bảng.</p>
    <p>Phép chia là phép ngược của phép nhân: 7 × 8 = 56 → 56 : 7 = 8 và 56 : 8 = 7.</p>`, [["th3.table","Luyện bảng nhân, chia", 12]]),
  thU("t3b", 3, "Nhân, chia số có nhiều chữ số với số có một chữ số", "🧮", `<p><b>Nhân:</b> nhân từ hàng đơn vị, có nhớ thì cộng sang hàng tiếp theo. 124 × 3 = 372.</p>
    <p><b>Chia:</b> chia từ hàng cao nhất. <b>Phép chia có dư:</b> 47 : 5 = 9 dư 2 (vì 5 × 9 = 45, 47 − 45 = 2). Số dư luôn <b>bé hơn số chia</b>.</p>`, [["th3.muldiv","Luyện nhân, chia", 10]]),
  thU("t3c", 3, "Các số đến 100 000", "🔢", `<p>Các hàng: <b>chục nghìn – nghìn – trăm – chục – đơn vị</b>. Ví dụ 47 265 đọc là “bốn mươi bảy nghìn hai trăm sáu mươi lăm”.</p>
    <p><b>Làm tròn</b> đến hàng chục/trăm/nghìn: nhìn chữ số ngay bên phải; bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên. 4 368 làm tròn đến hàng trăm là 4 400.</p>`,
    [["th3.num","Luyện các số đến 100 000", 10]]),
  thU("t3d", 3, "Chu vi & diện tích hình chữ nhật, hình vuông", "⬛", `<ul><li>Chu vi hình chữ nhật = (dài + rộng) × 2</li><li>Diện tích hình chữ nhật = dài × rộng</li>
    <li>Chu vi hình vuông = cạnh × 4</li><li>Diện tích hình vuông = cạnh × cạnh</li></ul><p>Đơn vị diện tích: xăng-ti-mét vuông (cm²).</p>`, [["th3.area","Luyện chu vi, diện tích", 10]]),
  thU("t3e", 3, "Biểu thức & tìm thành phần chưa biết", "🧩", `<p><b>Thứ tự thực hiện:</b> trong ngoặc trước; nhân, chia trước; cộng, trừ sau; cùng loại thì từ trái sang phải.</p>
    <p><b>Tìm số chưa biết:</b> số hạng = tổng − số hạng kia; thừa số = tích : thừa số kia; số bị chia = thương × số chia.</p>`, [["th3.expr","Luyện biểu thức", 10]]),
  thU("t4a", 4, "Số có nhiều chữ số", "🔢", `<p>Các lớp: <b>lớp đơn vị</b> (đơn vị, chục, trăm), <b>lớp nghìn</b> (nghìn, chục nghìn, trăm nghìn), <b>lớp triệu</b> (triệu, chục triệu, trăm triệu).</p>
    <p>Viết số nhiều chữ số nên tách từng lớp: 12 345 678. Làm tròn số đến hàng nghìn, chục nghìn, trăm nghìn theo quy tắc “từ 5 trở lên thì làm tròn lên”.</p>`,
    [["th4.big","Luyện số có nhiều chữ số", 10]]),
  thU("t4b", 4, "Cộng, trừ, nhân, chia số lớn", "🧮", `<p><b>Nhân với số có hai chữ số:</b> 123 × 45 = 123 × 5 + 123 × 40 (tích riêng thứ hai viết lùi sang trái một cột).</p>
    <p><b>Chia cho số có hai chữ số:</b> ước lượng thương từng bước (chia – nhân – trừ – hạ).</p>`, [["th4.ops","Luyện tính với số lớn", 10]]),
  thU("t4c", 4, "Phân số", "🍕", `<p>Phân số ${fracHTML(3, 4)}: mẫu số 4 (chia làm 4 phần bằng nhau), tử số 3 (lấy 3 phần).</p>
    <ul><li><b>Rút gọn:</b> chia cả tử và mẫu cho cùng một số.</li><li><b>Quy đồng mẫu</b> rồi mới cộng, trừ khi khác mẫu.</li>
    <li><b>Nhân:</b> tử × tử, mẫu × mẫu. <b>Chia:</b> nhân với phân số đảo ngược.</li></ul>`, [["th4.frac","Luyện phân số", 10]]),
  thU("t4d", 4, "Trung bình cộng, tổng – hiệu", "⚖️", `<p><b>Trung bình cộng</b> = tổng các số : số các số hạng.</p><p><b>Tìm hai số khi biết tổng và hiệu:</b> số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2.</p>`,
    [["th4.avg","Luyện trung bình cộng, tổng – hiệu", 10]]),
  thU("t4e", 4, "Đơn vị đo, thời gian & góc", "📐", `<ul><li>1 yến = 10 kg; 1 tạ = 100 kg; 1 tấn = 1000 kg.</li><li>1 phút = 60 giây; 1 thế kỉ = 100 năm (năm 2025 thuộc thế kỉ XXI).</li>
    <li>1 m² = 100 dm²; 1 dm² = 100 cm².</li><li>Góc nhọn &lt; 90°; góc vuông = 90°; góc tù lớn hơn 90° và bé hơn 180°; góc bẹt = 180°.</li></ul>`,
    [["th4.units","Luyện đơn vị đo & góc", 10]]),
  thU("t5a", 5, "Số thập phân", "🔟", `<p>${fracHTML(7, 10)} = 0,7 · ${fracHTML(25, 100)} = 0,25. Phần nguyên đứng trước dấu phẩy, phần thập phân đứng sau.</p>
    <ul><li>Cộng, trừ: đặt tính thẳng dấu phẩy.</li><li>Nhân: nhân như số tự nhiên rồi đếm số chữ số ở phần thập phân để đặt dấu phẩy.</li><li>Nhân với 10, 100… dời dấu phẩy sang phải 1, 2… chữ số.</li></ul>`,
    [["th5.dec","Luyện số thập phân", 10]]),
  thU("t5b", 5, "Tỉ số phần trăm", "💯", `<ul><li>Tỉ số phần trăm của a và b: a : b × 100%.</li><li>Tìm p% của n: n × p : 100.</li><li>Tìm một số biết p% của nó là x: x × 100 : p.</li></ul><p>Ví dụ: 15 : 60 = 0,25 = 25%.</p>`,
    [["th5.pct","Luyện tỉ số phần trăm", 10]]),
  thU("t5c", 5, "Đơn vị đo độ dài, khối lượng, diện tích, thể tích", "📏", `<ul><li>1 km = 1000 m; 1 tấn = 1000 kg → 3 km 250 m = 3,25 km.</li><li>1 ha = 10 000 m².</li><li>1 m³ = 1000 dm³; 1 dm³ = 1000 cm³ = 1 lít.</li></ul>`,
    [["th5.units","Luyện đổi đơn vị", 10]]),
  thU("t5d", 5, "Tam giác, hình thang, hình tròn", "⭕", `<ul><li>Diện tích tam giác = đáy × chiều cao : 2</li><li>Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2</li>
    <li>Chu vi hình tròn = đường kính × 3,14 = bán kính × 2 × 3,14</li><li>Diện tích hình tròn = bán kính × bán kính × 3,14</li></ul>`, [["th5.geo","Luyện diện tích & hình tròn", 10]]),
  thU("t5e", 5, "Thể tích hình hộp chữ nhật, hình lập phương", "🧊", `<ul><li>Thể tích hình hộp chữ nhật = dài × rộng × cao</li><li>Thể tích hình lập phương = cạnh × cạnh × cạnh</li>
    <li>Diện tích xung quanh hình hộp = chu vi đáy × chiều cao</li><li>Diện tích toàn phần hình lập phương = cạnh × cạnh × 6</li></ul>`, [["th5.vol","Luyện thể tích & diện tích", 10]]),
  thU("t5f", 5, "Toán chuyển động đều", "🚗", `<ul><li>Vận tốc v = quãng đường s : thời gian t</li><li>Quãng đường s = v × t</li><li>Thời gian t = s : v</li>
    <li>Hai xe đi ngược chiều gặp nhau: thời gian = quãng đường : (tổng hai vận tốc).</li></ul><p>Nhớ đổi đơn vị cho khớp (km và giờ, m và phút).</p>`, [["th5.move","Luyện chuyển động đều", 10]])
];
if (SUBJECT_COURSES.math) {
  SUBJECT_COURSES.math.units.unshift(...MATH_TH_UNITS);
  SUBJECT_COURSES.math.note = "Toán từ <b>lớp 1 đến lớp 12</b>, bám chương trình GDPT 2018. Mỗi chương có bài học ngắn và <b>bài tập tự sinh</b> (mỗi lần một đề mới). Dùng “Lọc theo lớp” để xem đúng lớp của bạn. Lớp 1–2: bấm 🔊 để nghe đọc đề.";
}
