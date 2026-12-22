/* ================= SOROBAN – bàn tính Nhật & tính nhẩm ================= */
// Một cột: 1 hạt trời (= 5) + 4 hạt đất (= 1 mỗi hạt). Hạt sát thanh xà là hạt đang được tính.
function sorobanHTML(value, cols, id){
  cols = cols || 3; const digits = String(Math.max(0, Math.floor(value || 0))).padStart(cols, "0").slice(-cols).split("").map(Number);
  return `<div class="soroban" ${id ? `id="${id}"` : ""}>${digits.map((d, ci) => { const h = d >= 5, e = d % 5;
    return `<div class="sb-col" data-c="${ci}"><div class="sb-top">${`<i class="bead h ${h ? "on" : ""}" data-k="h"></i>`}</div><div class="sb-beam"><span>${ci === cols - 1 ? "•" : ""}</span></div>
      <div class="sb-bot">${[1, 2, 3, 4].map(k => `<i class="bead e ${k <= e ? "on" : ""}" data-k="${k}"></i>`).join("")}</div><div class="sb-lbl">${d}</div></div>`; }).join("")}</div>`;
}
function sorobanRead(el){ return +[...el.querySelectorAll(".sb-col")].map(c => (c.querySelector(".bead.h.on") ? 5 : 0) + c.querySelectorAll(".bead.e.on").length).join(""); }
function sorobanWire(el, onChange){
  el.querySelectorAll(".sb-col").forEach(col => col.querySelectorAll(".bead").forEach(b => b.onclick = () => {
    if (b.dataset.k === "h") b.classList.toggle("on");
    else { const k = +b.dataset.k, e = col.querySelectorAll(".bead.e.on").length, ne = k <= e ? k - 1 : k; col.querySelectorAll(".bead.e").forEach(x => x.classList.toggle("on", +x.dataset.k <= ne)); }
    const d = (col.querySelector(".bead.h.on") ? 5 : 0) + col.querySelectorAll(".bead.e.on").length; col.querySelector(".sb-lbl").textContent = d;
    if (onChange) onChange(sorobanRead(el));
  }));
}
Object.assign(SUBJ_GEN, {
  "soro.read"(){ const v = rint(1, 999); return tq(`Bàn tính đang biểu diễn số nào?${sorobanHTML(v, 3).replace(/<div class="sb-lbl">\d<\/div>/g, '<div class="sb-lbl">?</div>')}`, v, `Đọc từng cột: hạt trời = 5, mỗi hạt đất = 1 → ${v}.`, "Nhập số"); },
  "soro.f5"(){ const n = rint(1, 4), base = rint(5 - n, 4); // cộng n mà cột đang có base hạt đất, không đủ chỗ → dùng bạn nhỏ
    return mq(`Cột đang là <b>${base}</b>. Muốn <b>+${n}</b> nhưng không đủ hạt đất. Dùng công thức bạn nhỏ: <b>+${n} = +5 − ?</b>`, String(5 - n), [String(n), String(6 - n), String(4 - n)], `Bạn nhỏ của ${n} là ${5 - n} (vì ${n} + ${5 - n} = 5): +${n} = +5 − ${5 - n}. ${base} + ${n} = ${base + n}.`); },
  "soro.f5m"(){ const n = rint(1, 4); return mq(`Công thức bạn nhỏ khi trừ: <b>−${n} = −5 + ?</b>`, String(5 - n), [String(n), String(6 - n), String(4 - n)], `−${n} = −5 + ${5 - n} (vì ${n} + ${5 - n} = 5).`); },
  "soro.f10"(){ const n = rint(1, 9); return mq(`Công thức bạn lớn: <b>+${n} = +10 − ?</b>`, String(10 - n), [String(n), String(Math.min(9, 11 - n)), String(Math.max(0, 9 - n))], `Bạn lớn của ${n} là ${10 - n} (vì ${n} + ${10 - n} = 10): +${n} = −${10 - n} ở cột này, +1 ở cột chục.`); },
  "soro.f10m"(){ const n = rint(1, 9); return mq(`Khi trừ: <b>−${n} = −10 + ?</b>`, String(10 - n), [String(n), String(Math.min(9, 11 - n)), String(Math.max(0, 9 - n))], `−${n} = −1 ở cột chục, +${10 - n} ở cột này.`); },
  "soro.add1"(){ const a = rint(1, 9), b = rint(1, 9), sub = Math.random() < .4 && a >= b; return tq(`Tính nhẩm: <b style="font-size:26px">${a} ${sub ? "−" : "+"} ${b}</b>`, sub ? a - b : a + b, `${a} ${sub ? "−" : "+"} ${b} = ${sub ? a - b : a + b}.`); },
  "soro.add2"(){ const n = rint(3, 5), arr = Array.from({ length: n }, () => rint(10, 99)); return tq(`Tính nhẩm (tưởng tượng bàn tính):<div class="anzan-seq">${arr.join(" + ")}</div>`, arr.reduce((p, q) => p + q, 0), `${arr.join(" + ")} = ${arr.reduce((p, q) => p + q, 0)}.`); },
  "soro.mul"(){ const a = rint(11, 99), b = rint(2, 9); return tq(`Tính nhẩm: <b style="font-size:24px">${a} × ${b}</b>`, a * b, `Tách: ${Math.floor(a / 10) * 10}×${b} = ${Math.floor(a / 10) * 10 * b}, ${a % 10}×${b} = ${(a % 10) * b} → cộng lại ${a * b}.`); },
  "soro.mul2"(){ const a = rint(11, 30), b = rint(11, 19); return tq(`Tính nhẩm: <b style="font-size:24px">${a} × ${b}</b>`, a * b, `${a}×${b} = ${a}×10 + ${a}×${b - 10} = ${a * 10} + ${a * (b - 10)} = ${a * b}.`); },
  "soro.div"(){ const b = rint(2, 9), q = rint(11, 99); return tq(`Tính nhẩm: <b style="font-size:24px">${b * q} : ${b}</b>`, q, `${b} × ${q} = ${b * q} nên ${b * q} : ${b} = ${q}.`); },
  "soro.mixed"(){ const n = rint(3, 5); let s = rint(20, 90); const parts = [String(s)]; for (let i = 1; i < n; i++) { const x = rint(5, 60), sub = Math.random() < .4 && s - x >= 0; s += sub ? -x : x; parts.push((sub ? "− " : "+ ") + x); }
    return tq(`Tính nhẩm:<div class="anzan-seq">${parts.join(" ")}</div>`, s, `Kết quả: ${s}.`); }
});
var SOROBAN_METHODS = {
  sorobanPlay(L){
    const box = document.getElementById("soro-play"); if (!box) return;
    const cols = L.cols || 4; let target = null, ok = 0;
    box.innerHTML = `<div id="soro-wrap"></div><div class="sb-value">Giá trị: <b id="soro-val">0</b> <button class="btn outline small" id="soro-clear">Xóa bàn tính</button></div>
      ${L.task ? `<div class="sb-task"><span id="soro-task"></span> <button class="btn small" id="soro-new">Số khác</button></div>` : ""}`;
    const newTask = () => { target = rint(1, Math.pow(10, Math.min(cols, 3)) - 1); document.getElementById("soro-task").innerHTML = `🎯 Hãy gạt bàn tính thành số <b>${target}</b>`; };
    const reset = () => { const w = document.getElementById("soro-wrap"); w.innerHTML = sorobanHTML(0, cols, "soro-main"); document.getElementById("soro-val").textContent = 0;
      sorobanWire(document.getElementById("soro-main"), v => { document.getElementById("soro-val").textContent = v;
        if (target != null && v === target) { ok++; toast(`✅ Đúng rồi! (${ok})`); this.addXP(1); target = null; setTimeout(() => { reset(); newTask(); }, 700); } }); };
    reset(); document.getElementById("soro-clear").onclick = reset;
    if (L.task) { newTask(); document.getElementById("soro-new").onclick = newTask; }
  },
  anzanPlay(L){
    const box = document.getElementById("anzan"); if (!box) return;
    const st = this.anz = this.anz || { digits: 1, count: 5, speed: 1, best: 0 };
    const ui = () => { box.innerHTML = `<div class="anzan-set">
        <label>Số chữ số <select id="az-d"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>
        <label>Số lượng <select id="az-c">${[3, 4, 5, 6, 8, 10, 15].map(n => `<option>${n}</option>`).join("")}</select></label>
        <label>Tốc độ <select id="az-s"><option value="2">Chậm (2 giây)</option><option value="1.2">Vừa (1,2 giây)</option><option value="0.8">Nhanh (0,8 giây)</option><option value="0.5">Rất nhanh (0,5 giây)</option></select></label>
        <label><input type="checkbox" id="az-neg"> Có phép trừ</label></div>
        <div class="anzan-screen" id="az-screen">Sẵn sàng?</div>
        <div style="text-align:center"><button class="btn" id="az-go">▶ Bắt đầu</button></div><div id="az-ans"></div>
        <div class="muted" style="font-size:13px;margin-top:6px;text-align:center">Đúng liên tiếp: <b id="az-streak">${st.streak || 0}</b></div>`;
      document.getElementById("az-d").value = st.digits; document.getElementById("az-c").value = st.count; document.getElementById("az-s").value = st.speed; document.getElementById("az-neg").checked = !!st.neg;
      document.getElementById("az-go").onclick = run; };
    const run = () => {
      st.digits = +document.getElementById("az-d").value; st.count = +document.getElementById("az-c").value; st.speed = +document.getElementById("az-s").value; st.neg = document.getElementById("az-neg").checked;
      const lo = st.digits === 1 ? 1 : Math.pow(10, st.digits - 1), hi = Math.pow(10, st.digits) - 1, nums = []; let sum = 0;
      for (let i = 0; i < st.count; i++) { let x = rint(lo, hi); if (st.neg && i > 0 && sum - x >= 0 && Math.random() < .4) x = -x; nums.push(x); sum += x; }
      const scr = document.getElementById("az-screen"), ans = document.getElementById("az-ans"); ans.innerHTML = ""; document.getElementById("az-go").disabled = true;
      let i = 0; const tick = () => {
        if (i >= nums.length) { scr.textContent = "= ?"; document.getElementById("az-go").disabled = false;
          ans.innerHTML = `<div class="type-answer"><input id="az-in" inputmode="numeric" placeholder="Tổng là…"><button class="btn" id="az-ok">Kiểm tra</button></div>`;
          const check = () => { const v = +document.getElementById("az-in").value.trim().replace(/\s/g, ""); const good = v === sum;
            st.streak = good ? (st.streak || 0) + 1 : 0; if (good) this.addXP(st.count >= 8 ? 4 : 2);
            ans.innerHTML = `<div class="quiz-feedback ${good ? "correct" : "wrong"}">${good ? "✅ Chính xác!" : "❌ Chưa đúng."} ${nums.map((x, k) => k && x >= 0 ? "+ " + x : x < 0 ? "− " + (-x) : x).join(" ")} = <b>${sum}</b></div>`;
            document.getElementById("az-streak").textContent = st.streak; };
          document.getElementById("az-ok").onclick = check; document.getElementById("az-in").onkeydown = e => { if (e.key === "Enter") check(); }; setTimeout(() => document.getElementById("az-in").focus(), 50); return; }
        const x = nums[i]; scr.textContent = ""; setTimeout(() => { scr.textContent = (x < 0 ? "− " + (-x) : (i ? "+ " : "") + x); }, 120); i++;
        setTimeout(tick, st.speed * 1000);
      };
      scr.textContent = "3…"; setTimeout(() => { scr.textContent = "2…"; }, 500); setTimeout(() => { scr.textContent = "1…"; }, 1000); setTimeout(tick, 1500);
    };
    ui();
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, SOROBAN_METHODS);

SUBJECT_COURSES.soroban = {
 note:"Soroban là bàn tính của Nhật: luyện tính nhanh và <b>tính nhẩm bằng hình ảnh bàn tính trong đầu</b> (Anzan). Bàn tính trên màn hình bấm được: chạm vào hạt để gạt hạt về phía thanh xà.",
 units:[
 { id:"sb1", title:"Làm quen bàn tính", icon:"🧮", lessons:[
  { id:"sb-intro", t:"read", title:"Cấu tạo & cách gạt hạt", html:`${realPhoto("Soroban (Abacus).JPG", "Bàn tính Soroban thật của Nhật: mỗi cột có 1 hạt trời và 4 hạt đất", "Fisle")}<ul><li>Mỗi <b>cột</b> là một hàng số: cột phải cùng là hàng đơn vị (có dấu chấm trên thanh xà), rồi hàng chục, hàng trăm…</li>
    <li><b>Hạt trời</b> (1 hạt phía trên) = <b>5</b>. <b>Hạt đất</b> (4 hạt phía dưới) = <b>1</b> mỗi hạt.</li><li>Hạt <b>chạm thanh xà</b> mới được tính. Ví dụ số 7 = hạt trời (5) + 2 hạt đất.</li>
    <li>Cách gạt: ngón cái đẩy hạt đất lên; ngón trỏ kéo hạt đất xuống và gạt hạt trời.</li></ul>
    <p>Thử ngay: chạm vào các hạt bên dưới.</p><div id="soro-play"></div>`, after:"sorobanPlay", cols:4 },
  { id:"sb-set", t:"read", title:"Luyện đặt số", html:`<p>Gạt bàn tính để biểu diễn số được yêu cầu. Đúng là tự sang số mới. Làm khoảng 10 số rồi bấm “Đã học xong”.</p><div id="soro-play"></div>`, after:"sorobanPlay", cols:3, task:true },
  { id:"sb-read-q", t:"quiz", title:"Đọc số trên bàn tính", gen:"soro.read", n:10 }]},
 { id:"sb2", title:"Cộng trừ trực tiếp", icon:"➕", lessons:[
  { id:"sb-direct", t:"read", title:"Cộng trừ không cần công thức", html:`<p>Khi cột còn đủ hạt, chỉ việc gạt thêm hoặc bớt: 2 + 2 → gạt thêm 2 hạt đất; 6 + 3 → gạt thêm 3 hạt đất (đang có 1 hạt đất, còn 3 hạt trống).</p>
    <p>Thứ tự: cộng/trừ <b>từ trái sang phải</b> (hàng lớn trước): 23 + 41 → cột chục +4, cột đơn vị +1 = 64.</p><div id="soro-play"></div>`, after:"sorobanPlay", cols:3 },
  { id:"sb-q1", t:"quiz", title:"Luyện cộng trừ 1 chữ số", gen:"soro.add1", n:12 }]},
 { id:"sb3", title:"Công thức bạn nhỏ (bù 5)", icon:"5️⃣", lessons:[
  { id:"sb-f5", t:"read", title:"Bạn nhỏ: hai số cộng lại bằng 5", html:`<p>Các cặp <b>bạn nhỏ</b>: 1–4, 2–3, 3–2, 4–1.</p>
    <p>Khi cần <b>cộng</b> mà không đủ hạt đất: <b>+n = +5 − (bạn nhỏ của n)</b>. Ví dụ 3 + 4: không đủ 4 hạt đất → gạt hạt trời xuống (+5), bớt 1 hạt đất (−1) → 7.</p>
    <p>Khi cần <b>trừ</b> mà không đủ hạt đất: <b>−n = −5 + (bạn nhỏ của n)</b>. Ví dụ 6 − 3 → bỏ hạt trời (−5), thêm 2 hạt đất (+2) → 3.</p>
    <table class="kt"><tr><th>Cộng</th><th>= </th><th>Trừ</th><th>=</th></tr><tr><td>+1</td><td>+5 −4</td><td>−1</td><td>−5 +4</td></tr><tr><td>+2</td><td>+5 −3</td><td>−2</td><td>−5 +3</td></tr><tr><td>+3</td><td>+5 −2</td><td>−3</td><td>−5 +2</td></tr><tr><td>+4</td><td>+5 −1</td><td>−4</td><td>−5 +1</td></tr></table><div id="soro-play"></div>`, after:"sorobanPlay", cols:2 },
  { id:"sb-q5", t:"quiz", title:"Luyện công thức bạn nhỏ", gen:"soro.f5,soro.f5m", n:10 }]},
 { id:"sb4", title:"Công thức bạn lớn (bù 10)", icon:"🔟", lessons:[
  { id:"sb-f10", t:"read", title:"Bạn lớn: hai số cộng lại bằng 10", html:`<p>Các cặp <b>bạn lớn</b>: 1–9, 2–8, 3–7, 4–6, 5–5.</p>
    <p>Khi cộng làm cột vượt quá 9: <b>+n = −(bạn lớn của n) ở cột này, +1 ở cột bên trái</b>. Ví dụ 8 + 7: cột đơn vị −3, cột chục +1 → 15.</p>
    <p>Khi trừ mà cột không đủ: <b>−n = −1 ở cột bên trái, +(bạn lớn của n) ở cột này</b>. Ví dụ 12 − 5: cột chục −1, cột đơn vị +5 → 7.</p>
    <p>Có lúc phải dùng cả hai công thức (bạn lớn + bạn nhỏ), ví dụ 5 + 6 = 11. Cứ luyện chậm, đúng trước, nhanh sau.</p><div id="soro-play"></div>`, after:"sorobanPlay", cols:3 },
  { id:"sb-q10", t:"quiz", title:"Luyện công thức bạn lớn", gen:"soro.f10,soro.f10m", n:10 }]},
 { id:"sb6", title:"Nhân & chia", icon:"✖️", lessons:[
  { id:"sb-mul", t:"read", title:"Nhân chia trên bàn tính", html:`<p><b>Nhân</b>: đặt số bị nhân ở bên trái, số nhân ở giữa, rồi nhân từng chữ số và <b>cộng dồn tích từng phần</b> vào cột bên phải. Ví dụ 34 × 6: 30×6 = 180, 4×6 = 24 → 180 + 24 = <b>204</b>.</p>
    <p>Nhân số 2 chữ số: tách số nhân. 23 × 14 = 23 × 10 + 23 × 4 = 230 + 92 = <b>322</b>.</p>
    <p><b>Chia</b>: ước lượng thương từng chữ số từ trái sang phải, trừ dần tích. 156 : 4 → 15:4 được 3 dư 3 → 36:4 = 9 → <b>39</b>.</p>
    <p>Cần thuộc lòng <b>bảng cửu chương</b> trước khi luyện phần này.</p><div id="soro-play"></div>`, after:"sorobanPlay", cols:4 },
  { id:"sb-qmul", t:"quiz", title:"Luyện nhân nhẩm", gen:"soro.mul,soro.mul2", n:10 },
  { id:"sb-qdiv", t:"quiz", title:"Luyện chia nhẩm", gen:"soro.div", n:10 }]},
 { id:"sb5", title:"Tính nhẩm Anzan", icon:"🧠", lessons:[
  { id:"sb-anzan-read", t:"read", title:"Tính nhẩm bằng bàn tính tưởng tượng", html:`<p><b>Anzan</b>: nhắm mắt tưởng tượng bàn tính và “gạt” trong đầu. Bắt đầu với số 1 chữ số, 3–5 số, tốc độ chậm; tăng dần khi đúng liên tiếp 5 lần.</p>
    <p><b>Flash Anzan</b>: các số hiện lần lượt thật nhanh trên màn hình, bạn cộng dồn trong đầu rồi nhập tổng.</p><div id="anzan"></div>`, after:"anzanPlay" },
  { id:"sb-qm1", t:"quiz", title:"Nhẩm dãy số 2 chữ số", gen:"soro.add2", n:8 },
  { id:"sb-qm2", t:"quiz", title:"Nhẩm cộng trừ hỗn hợp", gen:"soro.mixed", n:8 }]}
]};
