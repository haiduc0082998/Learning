/* ================= PIANO – bàn phím, đọc nốt, tập đàn ================= */
// Nốt viết dạng "C4", "F#3", "Bb4" (C4 = Đô giữa). Thêm ":2" sau nốt để chỉ trường độ (phách).
var PIANO_VN = ["Đô", "Rê", "Mi", "Fa", "Sol", "La", "Si"], PIANO_EN = "CDEFGAB", PIANO_STEP = [0, 2, 4, 5, 7, 9, 11];
function pnParse(s){ const m = /^([A-G])([#b]?)(-?\d)$/.exec(String(s).split(":")[0]); if (!m) return null;
  const l = PIANO_EN.indexOf(m[1]), acc = m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0, o = +m[3];
  return { l, acc, o, d: o * 7 + l, midi: (o + 1) * 12 + PIANO_STEP[l] + acc, dur: +(String(s).split(":")[1] || 1) }; }
function pnName(s, withEn){ const n = typeof s === "string" ? pnParse(s) : s; const acc = n.acc > 0 ? " thăng" : n.acc < 0 ? " giáng" : "";
  return PIANO_VN[n.l] + acc + (withEn === false ? "" : ` (${PIANO_EN[n.l]}${n.acc > 0 ? "♯" : n.acc < 0 ? "♭" : ""})`); }
function pnFromMidi(m){ const o = Math.floor(m / 12) - 1, pc = m % 12, w = PIANO_STEP.indexOf(pc);
  return w >= 0 ? PIANO_EN[w] + o : PIANO_EN[PIANO_STEP.indexOf(pc - 1)] + "#" + o; }

/* ---------- Âm thanh (Web Audio, không cần file) ---------- */
var PIANO_AC = null;
function pianoTone(midi, dur, when){
  try {
    PIANO_AC = PIANO_AC || new (window.AudioContext || window.webkitAudioContext)();
    if (PIANO_AC.state === "suspended") PIANO_AC.resume();
    const t = PIANO_AC.currentTime + (when || 0), f = 440 * Math.pow(2, (midi - 69) / 12), len = Math.max(0.4, dur || 0.8) + 0.6;
    const g = PIANO_AC.createGain(); g.connect(PIANO_AC.destination);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.008); g.gain.exponentialRampToValueAtTime(0.12, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    [[1, "triangle", 1], [2, "sine", 0.35], [3, "sine", 0.12]].forEach(([h, type, amp]) => {
      const o = PIANO_AC.createOscillator(), og = PIANO_AC.createGain(); o.type = type; o.frequency.value = f * h; og.gain.value = amp;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + len + 0.05); });
  } catch (e) { /* trình duyệt không hỗ trợ âm thanh */ }
}
function pianoSeq(notes, bpm){ const beat = 60 / (bpm || 100); let t = 0;
  notes.forEach(s => { const n = pnParse(s); if (n) pianoTone(n.midi, n.dur * beat, t); t += (n ? n.dur : 1) * beat; }); return t; }

/* ---------- Khuông nhạc (SVG) ---------- */
var CLEF_REF = { treble: 30, bass: 18 }; // nốt nằm trên dòng kẻ dưới cùng: khóa Sol = E4, khóa Fa = G2
function staffSVG(notes, clef, opt){
  opt = opt || {}; clef = clef || "treble"; notes = (notes || []).map(x => typeof x === "string" ? pnParse(x) : x);
  const ref = CLEF_REF[clef], gap = 12, bot = 96, sp = opt.space || 40, x0 = 62, W = Math.max(opt.minW || 150, x0 + notes.length * sp + 20), H = 140;
  const y = d => bot - (d - ref) * gap / 2;
  let s = `<svg class="staff" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Khuông nhạc ${clef === "treble" ? "khóa Sol" : "khóa Fa"}">`;
  for (let i = 0; i < 5; i++) s += `<line x1="6" x2="${W - 6}" y1="${bot - i * gap}" y2="${bot - i * gap}" class="st-line"/>`;
  s += `<line x1="6" x2="6" y1="${bot - 4 * gap}" y2="${bot}" class="st-line"/>`;
  s += clef === "treble"
    ? `<text x="10" y="${bot + 8}" class="st-clef" font-size="74">𝄞</text>`
    : `<text x="10" y="${bot - 13}" class="st-clef" font-size="50">𝄢</text>`;
  if (opt.time) s += `<text x="48" y="${bot - 26}" class="st-time">${opt.time[0]}</text><text x="48" y="${bot - 2}" class="st-time">${opt.time[1]}</text>`;
  notes.forEach((n, i) => { if (!n) return; const cx = x0 + 18 + i * sp, cy = y(n.d), cls = opt.hi === i ? "st-note hi" : (opt.done != null && i < opt.done) ? "st-note done" : opt.bad === i ? "st-note bad" : "st-note";
    for (let k = ref - 2; k >= n.d; k -= 2) s += `<line x1="${cx - 11}" x2="${cx + 11}" y1="${y(k)}" y2="${y(k)}" class="st-line"/>`;
    for (let k = ref + 10; k <= n.d; k += 2) s += `<line x1="${cx - 11}" x2="${cx + 11}" y1="${y(k)}" y2="${y(k)}" class="st-line"/>`;
    const up = n.d < ref + 4;
    s += `<g class="${cls}"><ellipse cx="${cx}" cy="${cy}" rx="7" ry="5.2" transform="rotate(-20 ${cx} ${cy})"/>`;
    s += up ? `<line x1="${cx + 6.4}" x2="${cx + 6.4}" y1="${cy - 1}" y2="${cy - 34}"/>` : `<line x1="${cx - 6.4}" x2="${cx - 6.4}" y1="${cy + 1}" y2="${cy + 34}"/>`;
    if (n.acc) s += `<text x="${cx - 22}" y="${cy + 6}" class="st-acc">${n.acc > 0 ? "♯" : "♭"}</text>`;
    if (opt.labels) s += `<text x="${cx}" y="${H - 4}" class="st-lbl" text-anchor="middle">${PIANO_VN[n.l]}</text>`;
    s += `</g>`; });
  return s + `</svg>`;
}

/* ---------- Bàn phím ---------- */
function pianoKeysHTML(from, to, opt){
  opt = opt || {}; const a = pnParse(from).midi, b = pnParse(to).midi, whites = [], blacks = [];
  for (let m = a; m <= b; m++) { const pc = m % 12; if (PIANO_STEP.includes(pc)) whites.push(m); else blacks.push(m); }
  const W = whites.length, ww = 100 / W;
  return `<div class="piano ${opt.labels ? "labels" : ""}" data-from="${from}" data-to="${to}">${whites.map(m => { const n = pnParse(pnFromMidi(m));
      return `<button class="pk w" data-m="${m}" style="width:${ww}%" aria-label="${PIANO_VN[n.l]} ${n.o}"><span class="pk-l">${PIANO_VN[n.l]}</span>${n.l === 0 ? `<small class="pk-c">C${n.o}</small>` : ""}</button>`; }).join("")}
    ${blacks.map(m => { const left = whites.indexOf(m - 1) + 1; return `<button class="pk b" data-m="${m}" style="left:calc(${left * ww}% - ${ww * 0.3}%);width:${ww * 0.6}%" aria-label="phím đen"></button>`; }).join("")}</div>`;
}
function pianoWire(el, onKey){
  if (!el) return; el.querySelectorAll(".pk").forEach(k => {
    const press = e => { e.preventDefault(); const m = +k.dataset.m; pianoTone(m, 0.7); k.classList.add("down"); setTimeout(() => k.classList.remove("down"), 180); if (onKey) onKey(m, k); };
    k.addEventListener("pointerdown", press); });
}
function pianoMark(el, midi, cls, ms){ const k = el && el.querySelector(`.pk[data-m="${midi}"]`); if (!k) return; k.classList.add(cls); if (ms) setTimeout(() => k.classList.remove(cls), ms); }

/* ---------- Bài hát (giai điệu dân gian / cổ điển, đã hết bản quyền) ---------- */
var PIANO_SONGS = [
  { id:"twinkle", name:"Twinkle Twinkle Little Star (Ngôi sao nhỏ)", bpm:100, notes:"C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2" },
  { id:"mary", name:"Mary Had a Little Lamb", bpm:110, notes:"E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4" },
  { id:"ode", name:"Ode to Joy (Beethoven – Khúc hoan ca)", bpm:110, notes:"E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2" },
  { id:"jingle", name:"Jingle Bells (điệp khúc)", bpm:130, notes:"E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:0.5 E4:4 F4 F4 F4:1.5 F4:0.5 F4 E4 E4 E4:0.5 E4:0.5 E4 D4 D4 E4 D4:2 G4:2" },
  { id:"frere", name:"Frère Jacques (Kìa con bướm vàng)", bpm:110, notes:"C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2" },
  { id:"scale", name:"Gam Đô trưởng (lên & xuống)", bpm:100, notes:"C4 D4 E4 F4 G4 A4 B4 C5 C5 B4 A4 G4 F4 E4 D4 C4:2" }
];

/* ---------- Bộ sinh câu hỏi ---------- */
function pnRand(clef){ const r = clef === "bass" ? [16, 30] : [28, 42]; const d = rint(r[0], r[1]); return PIANO_EN[d % 7] + Math.floor(d / 7); }
function pnOpts(n){ const right = pnName(n), w = shuffle(PIANO_VN.map((_, i) => i).filter(i => i !== pnParse(n).l)).slice(0, 3).map(i => `${PIANO_VN[i]} (${PIANO_EN[i]})`); return [right, w]; }
Object.assign(SUBJ_GEN, {
  "piano.treble"(){ const n = pnRand("treble"), [r, w] = pnOpts(n); const q = mq(`Nốt này tên là gì? <span class="muted">(khóa Sol)</span><div class="staff-q">${staffSVG([n], "treble")}</div>`, r, w, `Đó là nốt <b>${pnName(n)}</b>, quãng tám ${pnParse(n).o}. Mẹo khóa Sol: các dòng kẻ từ dưới lên là Mi – Sol – Si – Rê – Fa; các khe là Fa – La – Đô – Mi.`); q.play = () => pianoTone(pnParse(n).midi, 1); q.autoSay = false; return q; },
  "piano.bass"(){ const n = pnRand("bass"), [r, w] = pnOpts(n); const q = mq(`Nốt này tên là gì? <span class="muted">(khóa Fa)</span><div class="staff-q">${staffSVG([n], "bass")}</div>`, r, w, `Đó là nốt <b>${pnName(n)}</b>, quãng tám ${pnParse(n).o}. Mẹo khóa Fa: các dòng kẻ từ dưới lên là Sol – Si – Rê – Fa – La; các khe là La – Đô – Mi – Sol.`); q.play = () => pianoTone(pnParse(n).midi, 1); q.autoSay = false; return q; },
  "piano.mixed"(){ return SUBJ_GEN[Math.random() < .5 ? "piano.treble" : "piano.bass"](); },
  "piano.rhythm"(){ const V = [["nốt tròn", 4], ["nốt trắng", 2], ["nốt đen", 1], ["nốt móc đơn", 0.5], ["nốt trắng chấm dôi", 3], ["nốt đen chấm dôi", 1.5]];
    const k = rint(0, 2);
    if (k === 0) { const [nm, v] = V[rint(0, V.length - 1)]; return tq(`Trong nhịp 4/4 (nốt đen = 1 phách), <b>${nm}</b> dài bao nhiêu phách?`, v, `${nm[0].toUpperCase() + nm.slice(1)} = ${fmtNum(v)} phách.`); }
    if (k === 1) { const pick = Array.from({ length: rint(2, 4) }, () => V[rint(1, 3)]), sum = pick.reduce((a, b) => a + b[1], 0);
      return tq(`Tổng số phách: <b>${pick.map(p => p[0]).join(" + ")}</b> (nốt đen = 1 phách)?`, sum, pick.map(p => fmtNum(p[1])).join(" + ") + ` = ${fmtNum(sum)} phách.`); }
    const T = [["4/4", 4], ["3/4", 3], ["2/4", 2]][rint(0, 2)];
    return tq(`Nhịp <b>${T[0]}</b>: mỗi ô nhịp có bao nhiêu phách (nốt đen)?`, T[1], `Số trên = số phách trong ô nhịp (${T[1]}), số dưới 4 = nốt đen làm đơn vị phách.`); },
  "piano.theory"(){ const L = [
      ["Phím đen ngay bên phải Đô là:", "Đô thăng (= Rê giáng)", ["Rê thăng", "Si giáng", "Mi thăng"], "Thăng (♯) = cao lên nửa cung = phím sát bên phải."],
      ["Phím đen ngay bên trái Si là:", "Si giáng (= La thăng)", ["Đô giáng", "Sol thăng", "Mi giáng"], "Giáng (♭) = thấp xuống nửa cung = phím sát bên trái."],
      ["Từ Mi lên Fa cách nhau:", "Nửa cung", ["Một cung", "Hai cung", "Một cung rưỡi"], "Giữa Mi–Fa (và Si–Đô) không có phím đen nên chỉ cách nửa cung."],
      ["Từ Đô lên Rê cách nhau:", "Một cung", ["Nửa cung", "Hai cung", "Một cung rưỡi"], "Có một phím đen ở giữa → 1 cung = 2 nửa cung."],
      ["Nốt Đô nằm ở đâu trên bàn phím?", "Phím trắng ngay bên trái nhóm 2 phím đen", ["Phím trắng ngay bên trái nhóm 3 phím đen", "Phím đen đầu tiên", "Phím trắng giữa 2 phím đen"], "Tìm nhóm 2 phím đen; phím trắng bên trái nhóm đó là Đô."],
      ["Nốt Fa nằm ở đâu trên bàn phím?", "Phím trắng ngay bên trái nhóm 3 phím đen", ["Phím trắng ngay bên trái nhóm 2 phím đen", "Phím trắng bên phải nhóm 3 phím đen", "Phím đen giữa nhóm 3"], "Fa ở bên trái nhóm 3 phím đen."],
      ["Một quãng tám (ví dụ Đô → Đô) gồm bao nhiêu phím?", "12 phím (7 trắng, 5 đen)", ["7 phím", "8 phím", "10 phím"], "12 nửa cung: 7 phím trắng + 5 phím đen."],
      ["Dấu ♮ có tác dụng gì?", "Dấu bình: bỏ thăng/giáng, về nốt tự nhiên", ["Làm nốt cao lên nửa cung", "Làm nốt thấp xuống nửa cung", "Ngân dài gấp đôi"], "♮ (dấu bình) hủy tác dụng của ♯ hoặc ♭."],
      ["Gam Đô trưởng gồm những nốt nào?", "Chỉ các phím trắng từ Đô đến Đô", ["Chỉ các phím đen", "Đô – Mi – Sol", "Đô – Rê – Mi – Fa thăng – Sol"], "Đô trưởng: Đô Rê Mi Fa Sol La Si Đô, không có dấu hóa."],
      ["Hợp âm Đô trưởng (C) gồm các nốt:", "Đô – Mi – Sol", ["Đô – Fa – La", "Rê – Fa – La", "Đô – Rê – Mi"], "Hợp âm trưởng: nốt gốc + quãng 3 trưởng + quãng 5 đúng."],
      ["Ngón cái của bàn tay được đánh số mấy?", "1", ["5", "0", "2"], "Ngón cái = 1, trỏ = 2, giữa = 3, áp út = 4, út = 5 (cả hai tay)."],
      ["Khi đánh gam Đô trưởng tay phải, sau Mi (ngón 3) thì:", "Luồn ngón cái (1) xuống đánh Fa", ["Dùng ngón 4 đánh Fa", "Nhấc cả bàn tay lên", "Dùng ngón 5 đánh Fa"], "Ngón 1-2-3 đánh Đô Rê Mi, luồn ngón 1 đánh Fa, rồi 1-2-3-4-5 cho Fa đến Đô."]];
    const [q, r, w, e] = L[rint(0, L.length - 1)]; return mq(q, r, w, e); },
  "piano.ear"(){ const k = rint(0, 1);
    if (k === 0) { const a = rint(60, 72), b = a + (rint(1, 7) * (Math.random() < .5 ? -1 : 1)), hi = b > a;
      const o = ["Nốt sau cao hơn", "Nốt sau thấp hơn"], q = { q:"🎧 Nghe 2 nốt. Nốt thứ hai cao hơn hay thấp hơn?", html:true, options:o, answer: hi ? 0 : 1, explain:`${pnName(pnFromMidi(a))} → ${pnName(pnFromMidi(b))}: ${hi ? "cao hơn" : "thấp hơn"}.` };
      q.play = () => { pianoTone(a, 0.7, 0); pianoTone(b, 0.9, 0.8); }; return q; }
    const n = "CDEFGAB"[rint(1, 6)] + "4", [r, w] = pnOpts(n);
    const q = mq(`🎧 Nghe nốt <b>Đô</b> mẫu, rồi một nốt khác. Nốt thứ hai là nốt nào?`, r, w, `Đô → ${pnName(n)}. Mẹo: hát thầm “Đô Rê Mi…” từ nốt mẫu để đếm.`);
    q.play = () => { pianoTone(60, 0.7, 0); pianoTone(pnParse(n).midi, 1, 0.9); }; return q; }
});

/* ---------- Công cụ tương tác trong bài học ---------- */
var PIANO_METHODS = {
  pianoFree(L){ // Đàn tự do + nhiệm vụ tìm phím
    const box = document.getElementById("piano-play"); if (!box) return;
    let target = null, ok = 0, labels = !!L.labels;
    const draw = () => { box.innerHTML = `${L.task ? `<div class="sb-task"><span id="pn-task"></span> <button class="btn small" id="pn-new">Nốt khác</button></div>` : ""}
      <div class="piano-wrap">${pianoKeysHTML(L.from || "C4", L.to || "B5", { labels })}</div>
      <label class="muted" style="font-size:13px"><input type="checkbox" id="pn-lbl" ${labels ? "checked" : ""}> Hiện tên nốt trên phím</label>`;
      pianoWire(box.querySelector(".piano"), m => { if (target == null) return; const n = pnParse(pnFromMidi(m));
        if (n.l === target && !n.acc) { ok++; toast(`✅ Đúng: ${PIANO_VN[target]}! (${ok})`); this.addXP(1); newTask(); }
        else toast(`Đó là ${pnName(n, false)}. Thử lại!`); });
      document.getElementById("pn-lbl").onchange = e => { labels = e.target.checked; box.querySelector(".piano").classList.toggle("labels", labels); };
      if (L.task) { document.getElementById("pn-new").onclick = newTask; newTask(); } };
    const newTask = () => { let t; do t = rint(0, 6); while (t === target); target = t; const el = document.getElementById("pn-task"); if (el) el.innerHTML = `🎯 Bấm một phím <b>${PIANO_VN[t]}</b> bất kì`; };
    draw();
  },
  pianoSight(L){ // Đọc nốt nhanh: thấy nốt trên khuông → bấm đúng phím
    const box = document.getElementById("piano-sight"); if (!box) return;
    const st = this.pns = this.pns || { clef: L.clef || "treble", ok: 0, n: 0, streak: 0, best: 0, labels: false };
    if (L.clef && L.clef !== "both") st.clef = L.clef;
    let cur = null, t0 = 0;
    const range = () => st.clef === "bass" ? ["C2", "E4"] : ["C4", "C6"];
    const draw = () => { const [a, b] = range();
      box.innerHTML = `<div class="sight-top">${L.clef === "both" ? `<select id="pn-clef"><option value="treble">Khóa Sol</option><option value="bass">Khóa Fa</option></select>` : ""}
        <span>Đúng <b id="pn-ok">${st.ok}</b>/<b id="pn-n">${st.n}</b> · Liên tiếp <b id="pn-st">${st.streak}</b> · Kỷ lục <b>${st.best}</b></span>
        <label class="muted" style="font-size:13px"><input type="checkbox" id="pn-lbl" ${st.labels ? "checked" : ""}> Gợi ý tên phím</label></div>
        <div class="staff-q" id="pn-staff"></div><div class="muted" id="pn-msg" style="text-align:center;min-height:22px"></div>
        <div class="piano-wrap">${pianoKeysHTML(a, b, { labels: st.labels })}</div>`;
      const sel = document.getElementById("pn-clef"); if (sel) { sel.value = st.clef; sel.onchange = () => { st.clef = sel.value; draw(); }; }
      document.getElementById("pn-lbl").onchange = e => { st.labels = e.target.checked; box.querySelector(".piano").classList.toggle("labels", st.labels); };
      const kb = box.querySelector(".piano");
      pianoWire(kb, m => { if (!cur) return; st.n++; const good = m === cur.midi, msg = document.getElementById("pn-msg");
        if (good) { st.ok++; st.streak++; st.best = Math.max(st.best, st.streak); this.addXP(1); const sec = ((Date.now() - t0) / 1000).toFixed(1);
          msg.innerHTML = `✅ ${pnName(cur)} · ${sec} giây`; document.getElementById("pn-staff").innerHTML = staffSVG([cur], st.clef, { hi: 0 }); }
        else { st.streak = 0; const got = pnParse(pnFromMidi(m)), sameName = got.l === cur.l && !got.acc;
          msg.innerHTML = `❌ Bạn bấm ${pnName(got, false)}${sameName ? " (đúng tên nhưng sai quãng tám)" : ""}. Nốt đúng: <b>${pnName(cur)}</b>`;
          pianoMark(kb, cur.midi, "hint", 900); document.getElementById("pn-staff").innerHTML = staffSVG([cur], st.clef, { bad: 0 }); }
        ["ok", "n"].forEach(k => document.getElementById("pn-" + k).textContent = st[k]); document.getElementById("pn-st").textContent = st.streak;
        const prev = cur; cur = null; setTimeout(() => next(prev), good ? 450 : 1300); });
      next(); };
    const next = prev => { let n; do n = pnParse(pnRand(st.clef)); while (prev && n.midi === prev.midi);
      cur = st.cur = n; t0 = Date.now(); const s = document.getElementById("pn-staff"); if (s) s.innerHTML = staffSVG([n], st.clef); };
    draw();
  },
  pianoSong(L){ // Tập đàn theo bản nhạc: nốt đang đến được tô màu, bấm đúng mới đi tiếp
    const box = document.getElementById("piano-song"); if (!box) return;
    const st = this.psg = this.psg || { song: PIANO_SONGS[0].id, hint: true };
    let notes = [], i = 0, miss = 0;
    const song = () => PIANO_SONGS.find(s => s.id === st.song) || PIANO_SONGS[0];
    const view = () => { const W = 8, s0 = Math.max(0, Math.min(i - 2, notes.length - W)), slice = notes.slice(s0, s0 + W);
      document.getElementById("ps-staff").innerHTML = staffSVG(slice, "treble", { hi: i - s0, done: i - s0, labels: st.hint, space: 42, time: s0 === 0 ? [4, 4] : null });
      document.getElementById("ps-prog").textContent = `${Math.min(i, notes.length)}/${notes.length}`;
      const kb = box.querySelector(".piano"); kb.querySelectorAll(".pk.next").forEach(k => k.classList.remove("next")); if (st.hint && notes[i]) pianoMark(kb, notes[i].midi, "next"); };
    const draw = () => { notes = song().notes.split(/\s+/).map(pnParse); i = 0; miss = 0;
      box.innerHTML = `<div class="sight-top"><select id="ps-sel">${PIANO_SONGS.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>
        <button class="btn small" id="ps-listen">▶ Nghe mẫu</button><button class="btn outline small" id="ps-reset">↺ Tập lại</button>
        <label class="muted" style="font-size:13px"><input type="checkbox" id="ps-hint" ${st.hint ? "checked" : ""}> Gợi ý phím & tên nốt</label> <span class="muted">Tiến độ <b id="ps-prog"></b></span></div>
        <div class="staff-q" id="ps-staff"></div><div class="piano-wrap">${pianoKeysHTML("G3", "C6", { labels: st.hint })}</div>`;
      const sel = document.getElementById("ps-sel"); sel.value = st.song; sel.onchange = () => { st.song = sel.value; draw(); };
      document.getElementById("ps-listen").onclick = () => pianoSeq(song().notes.split(/\s+/), song().bpm);
      document.getElementById("ps-reset").onclick = draw;
      document.getElementById("ps-hint").onchange = e => { st.hint = e.target.checked; box.querySelector(".piano").classList.toggle("labels", st.hint); view(); };
      const kb = box.querySelector(".piano");
      pianoWire(kb, m => { if (i >= notes.length) return;
        if (m === notes[i].midi) { i++; if (i >= notes.length) { view(); const stars = miss === 0 ? "⭐⭐⭐" : miss <= 3 ? "⭐⭐" : "⭐"; toast(`🎉 Xong bài! ${stars} (sai ${miss} lần)`); this.addXP(miss === 0 ? 6 : 3); return; } view(); }
        else { miss++; pianoMark(kb, notes[i].midi, "hint", 700); } });
      view(); };
    draw();
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, PIANO_METHODS);

/* ---------- Khóa học ---------- */
SUBJECT_COURSES.piano = {
 note:"Bấm phím trên màn hình để nghe tiếng đàn (nhớ bật loa). Trên điện thoại nên xoay ngang để phím to hơn. Nếu có đàn thật, hãy tập song song: bấm trên màn hình để kiểm tra, đánh trên đàn để luyện ngón.",
 units:[
 { id:"keys", title:"Làm quen bàn phím", icon:"🎹", lessons:[
  { id:"pk-read", t:"read", title:"Phím trắng, phím đen & 7 nốt nhạc", html:`${realPhoto("Piano Keys.JPG", "Phím đàn thật: phím đen xếp thành nhóm 2 và nhóm 3", "Truls")}${realPhoto("Grand piano and upright piano.jpg", "Đàn piano cơ: đàn đại (grand, trái) và đàn đứng (upright, phải)", "Gryffindor & Megodenas")}
   <p>Có <b>7 nốt</b> cơ bản, lặp lại theo từng <b>quãng tám</b>:</p>
   <table class="kt"><tr><th>Đô</th><th>Rê</th><th>Mi</th><th>Fa</th><th>Sol</th><th>La</th><th>Si</th></tr><tr><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>A</td><td>B</td></tr></table>
   <ul><li>Phím đen xếp thành nhóm <b>2 phím</b> và nhóm <b>3 phím</b> xen kẽ nhau.</li>
   <li><b>Đô</b> = phím trắng ngay <b>bên trái nhóm 2 phím đen</b>. <b>Fa</b> = phím trắng ngay <b>bên trái nhóm 3 phím đen</b>.</li>
   <li>Đô ở giữa đàn gọi là <b>Đô giữa (C4)</b>. Đàn piano 88 phím có 7 quãng tám và vài phím lẻ.</li>
   <li><b>Số ngón tay</b> (cả hai tay): cái = 1, trỏ = 2, giữa = 3, áp út = 4, út = 5.</li></ul>
   <p>Thử bấm các phím bên dưới:</p><div id="piano-play"></div>`, after:"pianoFree", labels:true },
  { id:"pk-find", t:"read", title:"Luyện tìm phím", html:`<p>Bấm đúng phím được yêu cầu (quãng tám nào cũng được). Đúng là tự sang nốt khác. Tắt “Hiện tên nốt” để tự nhớ vị trí, làm khoảng 15 nốt rồi bấm “Đã học xong”.</p><div id="piano-play"></div>`, after:"pianoFree", task:true },
  { id:"pk-q", t:"quiz", title:"Kiểm tra bàn phím & nhạc lý", gen:"piano.theory", n:8 }]},
 { id:"treble", title:"Đọc nốt khóa Sol", icon:"𝄞", lessons:[
  { id:"tr-read", t:"read", title:"Khuông nhạc & khóa Sol", html:`
   <p><b>Khuông nhạc</b> có 5 dòng kẻ và 4 khe. Nốt càng cao thì nằm càng cao trên khuông. <b>Khóa Sol</b> (𝄞) dùng cho tay phải và các nốt cao; vòng xoắn của khóa ôm lấy dòng 2, đó là nốt <b>Sol (G4)</b>.</p>
   <div class="staff-q">${staffSVG(["E4", "G4", "B4", "D5", "F5"], "treble", { labels: true })}</div>
   <p><b>Nốt trên dòng kẻ</b> (từ dưới lên): Mi – Sol – Si – Rê – Fa.</p>
   <div class="staff-q">${staffSVG(["F4", "A4", "C5", "E5"], "treble", { labels: true })}</div>
   <p><b>Nốt trong khe</b> (từ dưới lên): Fa – La – Đô – Mi.</p>
   <div class="staff-q">${staffSVG(["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], "treble", { labels: true, space: 34 })}</div>
   <p><b>Đô giữa (C4)</b> nằm trên một <b>dòng kẻ phụ</b> ngay dưới khuông. Từ Đô lên, mỗi nốt đi lên nửa ô (dòng → khe → dòng…).</p>` },
  { id:"tr-q", t:"quiz", title:"Đọc nốt khóa Sol", gen:"piano.treble", n:12 },
  { id:"tr-sight", t:"read", title:"Đọc nốt nhanh – bấm phím", html:`<p>Nhìn nốt trên khuông rồi bấm <b>đúng phím, đúng quãng tám</b>. Cố gắng đạt 20 nốt liên tiếp và đọc dưới 2 giây mỗi nốt.</p><div id="piano-sight"></div>`, after:"pianoSight", clef:"treble" }]},
 { id:"bass", title:"Đọc nốt khóa Fa", icon:"𝄢", lessons:[
  { id:"bs-read", t:"read", title:"Khóa Fa (tay trái)", html:`
   <p><b>Khóa Fa</b> (𝄢) dùng cho tay trái và các nốt trầm. Hai chấm của khóa kẹp dòng 4, đó là nốt <b>Fa (F3)</b>.</p>
   <div class="staff-q">${staffSVG(["G2", "B2", "D3", "F3", "A3"], "bass", { labels: true })}</div>
   <p><b>Nốt trên dòng kẻ</b> (từ dưới lên): Sol – Si – Rê – Fa – La.</p>
   <div class="staff-q">${staffSVG(["A2", "C3", "E3", "G3"], "bass", { labels: true })}</div>
   <p><b>Nốt trong khe</b> (từ dưới lên): La – Đô – Mi – Sol.</p>
   <div class="staff-q">${staffSVG(["C3", "C4"], "bass", { labels: true, space: 60 })}</div>
   <p>Đô giữa (C4) nằm trên dòng kẻ phụ <b>ngay trên</b> khuông khóa Fa, và <b>ngay dưới</b> khuông khóa Sol. Hai khuông ghép lại gọi là <b>khuông đôi</b> của piano.</p>` },
  { id:"bs-q", t:"quiz", title:"Đọc nốt khóa Fa", gen:"piano.bass", n:12 },
  { id:"bs-sight", t:"read", title:"Đọc nốt nhanh – khóa Fa", html:`<p>Nhìn nốt khóa Fa rồi bấm đúng phím trên đàn.</p><div id="piano-sight"></div>`, after:"pianoSight", clef:"bass" },
  { id:"bs-mix", t:"quiz", title:"Trộn khóa Sol & khóa Fa", gen:"piano.mixed", n:14 }]},
 { id:"rhythm", title:"Trường độ & nhịp", icon:"🥁", lessons:[
  { id:"rh-read", t:"read", title:"Nốt tròn, trắng, đen, móc", html:`
   <table class="kt"><tr><th>Hình nốt</th><th>Đặc điểm</th><th>Số phách (nhịp 4/4)</th></tr>
   <tr><td>Nốt tròn</td><td>đầu rỗng, không đuôi</td><td>4</td></tr>
   <tr><td>Nốt trắng</td><td>đầu rỗng, có đuôi</td><td>2</td></tr>
   <tr><td>Nốt đen</td><td>đầu đặc, có đuôi</td><td>1</td></tr>
   <tr><td>Nốt móc đơn</td><td>đầu đặc, đuôi có 1 móc</td><td>½</td></tr>
   <tr><td>Nốt móc kép</td><td>đầu đặc, đuôi có 2 móc</td><td>¼</td></tr></table>
   <ul><li><b>Dấu chấm dôi</b> sau nốt: cộng thêm một nửa độ dài. Trắng chấm = 2 + 1 = 3 phách.</li>
   <li><b>Số chỉ nhịp</b> 4/4: mỗi ô nhịp có 4 phách, nốt đen = 1 phách. 3/4: 3 phách (điệu valse). 2/4: 2 phách (hành khúc).</li>
   <li>Mỗi hình nốt đều có <b>dấu lặng</b> tương ứng (im lặng cùng độ dài).</li>
   <li>Tập đếm to “1 – 2 – 3 – 4” đều tay; có thể dùng máy đếm nhịp (metronome).</li></ul>` },
  { id:"rh-q", t:"quiz", title:"Luyện trường độ & nhịp", gen:"piano.rhythm", n:10 }]},
 { id:"ear", title:"Luyện tai", icon:"🎧", lessons:[
  { id:"ea-read", t:"read", title:"Nghe cao – thấp, nhận nốt", html:`<p>Luyện tai giúp đánh đúng và chơi theo trí nhớ. Bắt đầu bằng phân biệt <b>cao/thấp</b>, rồi nhận nốt so với <b>Đô</b> mẫu.</p>
   <p>Mẹo: hát thầm “Đô – Rê – Mi…” từ nốt mẫu tới khi trùng nốt cần tìm. Đàn thử bên dưới để làm quen âm thanh:</p><div id="piano-play"></div>`, after:"pianoFree", from:"C4", to:"C5", labels:true },
  { id:"ea-q", t:"quiz", title:"Luyện tai", gen:"piano.ear", n:10 }]},
 { id:"songs", title:"Tập đàn bài hát", icon:"🎵", lessons:[
  { id:"sg-read", t:"read", title:"Tư thế & ngón tay", html:`${realPhoto("Pianist hands in black and white (Unsplash).jpg", "Bàn tay trên phím đàn: ngón cong, cổ tay thả lỏng", "Guang Yang")}<ul><li>Ngồi giữa đàn, ngang Đô giữa; khuỷu tay ngang phím, vai thả lỏng.</li>
   <li>Cong ngón như đang cầm quả bóng nhỏ, chạm phím bằng đầu ngón.</li>
   <li><b>Thế tay Đô</b>: tay phải đặt ngón 1-2-3-4-5 lên Đô-Rê-Mi-Fa-Sol; tay trái ngón 5-4-3-2-1 lên Đô-Rê-Mi-Fa-Sol (quãng tám dưới).</li>
   <li>Tập chậm và đúng trước, nhanh sau. Mỗi ngày 15 phút tốt hơn 2 tiếng một lần mỗi tuần.</li></ul>` },
  { id:"sg-play", t:"read", title:"Tập theo bản nhạc", html:`<p>Chọn bài, bấm “▶ Nghe mẫu”, rồi bấm lần lượt từng nốt được tô màu. Khi đã quen, tắt “Gợi ý” để <b>tự đọc nốt</b> trên khuông. Hoàn thành không sai lần nào được ⭐⭐⭐.</p><div id="piano-song"></div>`, after:"pianoSong" }]}
]};
