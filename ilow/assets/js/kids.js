/* ================= GÓC TRẺ EM ================= */
// Chủ đề: "emoji|từ|IPA|nghĩa"
var KIDS = [
 { id:"animals", title:"Con vật", icon:"🐾", color:"#fb923c", items:`🐱|cat|kæt|con mèo
🐶|dog|dɒɡ|con chó
🐦|bird|bɜːd|con chim
🐟|fish|fɪʃ|con cá
🐘|elephant|ˈelɪfənt|con voi
🦁|lion|ˈlaɪən|sư tử
🐵|monkey|ˈmʌŋki|con khỉ
🐰|rabbit|ˈræbɪt|con thỏ
🐮|cow|kaʊ|con bò
🦆|duck|dʌk|con vịt
🐷|pig|pɪɡ|con lợn
🐴|horse|hɔːs|con ngựa` },
 { id:"colors", title:"Màu sắc", icon:"🎨", color:"#a855f7", items:`🔴|red|red|màu đỏ
🔵|blue|bluː|màu xanh dương
🟢|green|ɡriːn|màu xanh lá
🟡|yellow|ˈjeləʊ|màu vàng
🟠|orange|ˈɒrɪndʒ|màu cam
🟣|purple|ˈpɜːpl|màu tím
🌸|pink|pɪŋk|màu hồng
⚫|black|blæk|màu đen
⚪|white|waɪt|màu trắng
🟤|brown|braʊn|màu nâu` },
 { id:"numbers", title:"Số đếm", icon:"🔢", color:"#0ea5e9", items:`1️⃣|one|wʌn|số một
2️⃣|two|tuː|số hai
3️⃣|three|θriː|số ba
4️⃣|four|fɔː|số bốn
5️⃣|five|faɪv|số năm
6️⃣|six|sɪks|số sáu
7️⃣|seven|ˈsevn|số bảy
8️⃣|eight|eɪt|số tám
9️⃣|nine|naɪn|số chín
🔟|ten|ten|số mười` },
 { id:"fruits", title:"Trái cây", icon:"🍓", color:"#ef4444", items:`🍎|apple|ˈæpl|quả táo
🍌|banana|bəˈnɑːnə|quả chuối
🍊|orange|ˈɒrɪndʒ|quả cam
🍇|grapes|ɡreɪps|quả nho
🍉|watermelon|ˈwɔːtəmelən|dưa hấu
🍓|strawberry|ˈstrɔːbəri|dâu tây
🥭|mango|ˈmæŋɡəʊ|quả xoài
🍍|pineapple|ˈpaɪnæpl|quả dứa
🍒|cherry|ˈtʃeri|quả anh đào
🍋|lemon|ˈlemən|quả chanh` },
 { id:"body", title:"Cơ thể", icon:"🙋", color:"#ec4899", items:`👁️|eye|aɪ|con mắt
👂|ear|ɪə|cái tai
👃|nose|nəʊz|cái mũi
👄|mouth|maʊθ|cái miệng
✋|hand|hænd|bàn tay
🦶|foot|fʊt|bàn chân
🦷|tooth|tuːθ|cái răng
🦵|leg|leɡ|cái chân
💪|arm|ɑːm|cánh tay` },
 { id:"family", title:"Gia đình", icon:"👨‍👩‍👧", color:"#22c55e", items:`👩|mum|mʌm|mẹ
👨|dad|dæd|bố
👶|baby|ˈbeɪbi|em bé
👵|grandma|ˈɡrænmɑː|bà
👴|grandpa|ˈɡrænpɑː|ông
👧|sister|ˈsɪstə|chị / em gái
👦|brother|ˈbrʌðə|anh / em trai` },
 { id:"toys", title:"Đồ chơi", icon:"🧸", color:"#f59e0b", items:`⚽|ball|bɔːl|quả bóng
🚗|car|kɑː|ô tô
📖|book|bʊk|quyển sách
🪁|kite|kaɪt|con diều
🚲|bike|baɪk|xe đạp
🚂|train|treɪn|tàu hỏa
🧸|teddy bear|ˈtedi beə|gấu bông
🎈|balloon|bəˈluːn|bóng bay` },
 { id:"weather", title:"Thời tiết", icon:"🌈", color:"#14b8a6", items:`☀️|sun|sʌn|mặt trời
🌧️|rain|reɪn|mưa
❄️|snow|snəʊ|tuyết
☁️|cloud|klaʊd|đám mây
🌈|rainbow|ˈreɪnbəʊ|cầu vồng
⭐|star|stɑː|ngôi sao
🌙|moon|muːn|mặt trăng` }
];
KIDS.forEach(t => { t.list = t.items.trim().split("\n").map(l => { const [e, w, ipa, vi] = l.split("|"); return { e, w, ipa:"/" + ipa + "/", vi, topic:t.id }; }); });
var KIDS_ALL = KIDS.flatMap(t => t.list);
var ABC = "A🍎apple B⚽ball C🐱cat D🐶dog E🐘elephant F🐟fish G🍇grapes H🐴horse I🍦ice_cream J🧃juice K🪁kite L🦁lion M🐵monkey N👃nose O🍊orange P🐷pig Q👸queen R🐰rabbit S☀️sun T🚂train U☂️umbrella V🚐van W🍉watermelon X📦box Y🪀yo-yo Z🦓zebra"
  .split(" ").map(s => { const L = s[0]; const rest = s.slice(1); const m = rest.match(/^(\p{Extended_Pictographic}️?)(.*)$/u) || [null, "", rest]; return { L, e: m[1], w: m[2].replace(/_/g, " ") }; });
var STICKERS = "🦄🐼🦊🐸🐙🦋🐳🦖🐢🐧🦩🐨🐯🦒🐝🍩🍭🧁🍦🚀🛸🎠🎡🏰🌻🌵🍄💎👑🏆".match(/\p{Extended_Pictographic}/gu);
var CHEERS = ["Giỏi quá! 🎉","Tuyệt vời! ⭐","Siêu ghê! 🚀","Đúng rồi! 🥳","Xuất sắc! 🏆","Bé giỏi lắm! 💖"];
var TRY_AGAIN = ["Thử lại nhé! 💪","Gần đúng rồi! 🙂","Cố lên bé ơi! 🌟"];

/* ---------- Pháo giấy ---------- */
function confetti(n){
  if (document.querySelectorAll(".confetti").length >= 2) return;   // không chồng quá nhiều lớp
  const box = document.createElement("div"); box.className = "confetti";
  const bits = ["🎉","⭐","🎈","💖","✨","🌟","🍭","🎊"], cols = ["#f43f5e","#f59e0b","#22c55e","#3b82f6","#a855f7","#ec4899"];
  for (let i = 0; i < (n || 36); i++) {
    const s = document.createElement("span");
    if (i % 3) { s.textContent = bits[i % bits.length]; } else { s.className = "dot"; s.style.background = cols[i % cols.length]; }
    s.style.left = Math.random() * 100 + "vw"; s.style.animationDelay = Math.random() * 0.4 + "s"; s.style.animationDuration = 1.2 + Math.random() * 1 + "s";
    s.style.setProperty("--dx", (Math.random() * 160 - 80) + "px"); s.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
    box.appendChild(s);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

var KIDS_METHODS = {
  initKids(){
    const _aq = this.answerQuiz; this.answerQuiz = function(sel){ const q = this.quiz.questions[this.quizIndex]; _aq.call(this, sel); if (this.kidsOn() && sel === q.answer) confetti(24); };
    const _rs = recordScore; recordScore = (t, score) => { _rs(t, score); if (t.kind === "kids" && score >= 70) { confetti(30); this.addStar(1); } else if (this.kidsOn() && score >= 70) confetti(20); };
    const b = document.getElementById("kids-btn"); if (b) b.classList.toggle("on", this.kidsOn());
    if (this.kidsOn() && !(location.hash || "").slice(1)) this.show("kids");
  },
  /* ---------- Bật / tắt chế độ trẻ em ---------- */
  kidsOn(){ return document.documentElement.getAttribute("data-kids") === "1"; },
  toggleKids(on){
    on = on === undefined ? !this.kidsOn() : on;
    document.documentElement.setAttribute("data-kids", on ? "1" : "0");
    if (on) document.documentElement.setAttribute("data-theme", "light");
    else { let t = null; try { t = localStorage.getItem("ilow_theme"); } catch(e) {} document.documentElement.setAttribute("data-theme", t || "light"); }
    try { localStorage.setItem("ilow_kids", on ? "1" : "0"); } catch(e) {}
    this.renderThemeBtn && this.renderThemeBtn();
    const b = document.getElementById("kids-btn"); if (b) b.classList.toggle("on", on);
    if (on) { this.show("kids"); confetti(24); toast("🧸 Đã bật chế độ trẻ em!"); } else toast("Đã tắt chế độ trẻ em");
  },
  kidsStars(){ return this.progress.kidsStars || 0; },
  addStar(n){
    const before = this.kidsStars(); this.progress.kidsStars = before + (n || 1); saveProgress(this.progress);
    const unlocked = Math.floor(this.progress.kidsStars / 5);
    if (unlocked > Math.floor(before / 5) && STICKERS[unlocked - 1]) setTimeout(() => this.newSticker(STICKERS[unlocked - 1]), 700);
    this.addXP(1); this.renderStarBar();
  },
  newSticker(s){
    confetti(40);
    this.modal("🎁 Sticker mới!", `<div style="text-align:center"><div class="sticker-big">${s}</div><p style="font-size:20px">Bé nhận được sticker mới! 🎉</p>
      <button class="btn kid-btn" onclick="app.closeQuiz();app.kidsTab='stickers';app.show('kids')">Xem bộ sưu tập</button></div>`);
  },
  renderStarBar(){
    const el = document.getElementById("kids-stars"); if (!el) return;
    const s = this.kidsStars(), next = 5 - (s % 5);
    el.innerHTML = `<span class="star-count">⭐ ${s}</span><span class="muted">Còn ${next} ⭐ nữa là có sticker mới!</span><div class="star-track">${Array.from({length:5}, (_, i) => `<i class="${i < s % 5 ? "on" : ""}">⭐</i>`).join("")}</div>`;
  },
  owl(text){ return `<div class="owl"><div class="owl-face">🦉</div><div class="owl-bubble">${text}</div></div>`; },

  /* ---------- Trang Góc trẻ em ---------- */
  kidsTab: "home",
  render_kids(){
    const tab = this.kidsTab;
    const tabs = [["home","🏠","Bắt đầu"],["abc","🔤","Chữ cái"],["learn","🖼️","Học từ"],["listen","👂","Nghe & chọn"],["memory","🃏","Lật thẻ"],["stickers","🎁","Sticker"]];
    document.getElementById("kids-tabs").innerHTML = tabs.map(([k, i, t]) => `<button class="kid-tab ${tab === k ? "active" : ""}" onclick="app.kidsTab='${k}';app.render_kids()"><span>${i}</span>${t}</button>`).join("");
    this.renderStarBar();
    const body = document.getElementById("kids-body");
    if (tab === "home") {
      body.innerHTML = this.owl("Chào bé! Mình là <b>Cú Lô</b> 🦉. Hôm nay mình cùng học tiếng Anh nhé! Chọn một chủ đề bên dưới.") +
        `<div class="kid-topics">${KIDS.map(t => `<button class="kid-topic" style="--c:${t.color}" onclick="app.kidsTopic='${t.id}';app.kidsTab='learn';app.render_kids()">
          <span class="kt-ico">${t.icon}</span><b>${t.title}</b><small>${t.list.slice(0, 4).map(x => x.e).join(" ")}</small></button>`).join("")}</div>
        <div class="kid-games">
          <button class="kid-game" style="--c:#f43f5e" onclick="app.kidsTab='abc';app.render_kids()">🔤<b>Bảng chữ cái</b></button>
          <button class="kid-game" style="--c:#3b82f6" onclick="app.kidsTab='listen';app.render_kids()">👂<b>Nghe & chọn hình</b></button>
          <button class="kid-game" style="--c:#22c55e" onclick="app.kidsTab='memory';app.render_kids()">🃏<b>Lật thẻ tìm cặp</b></button>
        </div>`;
    } else if (tab === "abc") {
      body.innerHTML = this.owl("Bấm vào chữ cái để nghe nhé! <b>A</b> is for <b>apple</b> 🍎") +
        `<div class="abc-grid">${ABC.map((a, i) => `<button class="abc" style="--c:${["#f43f5e","#f59e0b","#22c55e","#3b82f6","#a855f7","#ec4899","#14b8a6"][i % 7]}" onclick="app.sayABC(${i}, this)">
          <span class="abc-L">${a.L}<small>${a.L.toLowerCase()}</small></span><span class="abc-e">${a.e}</span><span class="abc-w">${esc(a.w)}</span></button>`).join("")}</div>
        <div style="text-align:center;margin-top:16px"><button class="btn kid-btn" onclick="app.startLetterHunt()">🎈 Trò chơi: tìm chữ cái</button></div>`;
    } else if (tab === "learn") {
      const t = KIDS.find(x => x.id === (this.kidsTopic || "animals"));
      body.innerHTML = `<div class="kid-chips">${KIDS.map(x => `<button class="kid-chip ${x.id === t.id ? "active" : ""}" style="--c:${x.color}" onclick="app.kidsTopic='${x.id}';app.render_kids()">${x.icon} ${x.title}</button>`).join("")}</div>` +
        this.owl(`Bấm vào hình để nghe, rồi bấm 🎤 để nói theo nhé!`) +
        `<div class="kid-cards">${t.list.map((x, i) => `<div class="kid-card" style="--c:${t.color}">
          <button class="kc-pic" onclick="app.sayKid('${t.id}',${i}, this)"><span class="kc-emo">${x.e}</span>${["animals","fruits","toys","weather"].includes(t.id) ? `<span class="wimg wimg-kid" data-mini="1" data-w="${esc(x.w)}"></span>` : ""}</button>
          <div class="kc-word">${esc(x.w)}</div><div class="kc-ipa">${esc(x.ipa)}</div><div class="kc-vi">${esc(x.vi)}</div>
          <div><button class="kid-mini" onclick="app.sayKid('${t.id}',${i})">🔊</button><button class="kid-mini" id="mic-k${i}" onclick="app.kidSpeak('${t.id}',${i})">🎤</button></div>
          <div class="live" id="live-k${i}"></div><div class="result" id="res-k${i}"></div></div>`).join("")}</div>`;
    } else if (tab === "listen") {
      this.startListenGame();
    } else if (tab === "memory") {
      this.startMemory();
    } else if (tab === "stickers") {
      const n = Math.floor(this.kidsStars() / 5);
      body.innerHTML = this.owl(`Bé có <b>${this.kidsStars()} ⭐</b>. Cứ 5 ⭐ là mở được 1 sticker mới!`) +
        `<div class="sticker-book">${STICKERS.map((s, i) => `<div class="sticker ${i < n ? "got" : ""}">${i < n ? s : "❔"}</div>`).join("")}</div>`;
    }
  },
  sayABC(i, el){ const a = ABC[i]; speak(`${a.L}. ${a.L} is for ${a.w}.`, 0.8); if (el) { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); } },
  sayKid(tid, i, el){ const x = KIDS.find(t => t.id === tid).list[i]; speak(x.w, 0.8); if (el) { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); } },
  kidSpeak(tid, i){ const x = KIDS.find(t => t.id === tid).list[i]; startRecording({ id:"k" + i, word:x.w, ipa:x.ipa, keys:[], sym:null, course:"kids", kind:"kids", vocabWord:true, sentence:true, ms:3500 }); },

  /* ---------- Trò chơi: nghe & chọn hình ---------- */
  startListenGame(){
    const pool = this.kidsTopic ? KIDS.find(t => t.id === this.kidsTopic).list : KIDS_ALL;
    this.lg = { pool, round: 0, score: 0, total: 8 };
    this.nextListen();
  },
  nextListen(){
    const g = this.lg, body = document.getElementById("kids-body");
    if (g.round >= g.total) {
      confetti(50); this.addStar(2);
      body.innerHTML = this.owl(`Bé đúng <b>${g.score}/${g.total}</b> câu! ${g.score >= 6 ? "Giỏi quá! 🏆" : "Chơi lại để giỏi hơn nhé! 💪"} Bé được thêm 2 ⭐`) +
        `<div style="text-align:center"><button class="btn kid-btn" onclick="app.startListenGame()">🔁 Chơi lại</button></div>`;
      return;
    }
    const ans = pick(g.pool), opts = shuffle([ans, ...shuffle(KIDS_ALL.filter(x => x.w !== ans.w && x.e !== ans.e && (g.pool.length > 6 ? g.pool.includes(x) : true))).slice(0, 3)]);
    g.ans = ans; g.opts = opts; g.locked = false;
    body.innerHTML = `<div class="kid-chips">${KIDS.map(x => `<button class="kid-chip ${x.id === this.kidsTopic ? "active" : ""}" style="--c:${x.color}" onclick="app.kidsTopic='${x.id}';app.startListenGame()">${x.icon} ${x.title}</button>`).join("")}
        <button class="kid-chip ${!this.kidsTopic ? "active" : ""}" style="--c:#64748b" onclick="app.kidsTopic=null;app.startListenGame()">🎲 Trộn tất cả</button></div>` +
      this.owl(`Câu ${g.round + 1}/${g.total}: Bé nghe rồi chạm vào hình đúng nhé!`) +
      `<div style="text-align:center;margin-bottom:14px"><button class="btn kid-btn big" onclick="speak(app.lg.ans.w, 0.8)">🔊 Nghe lại</button></div>
      <div class="pick-grid">${opts.map((o, i) => `<button class="pick" id="pk${i}" onclick="app.pickListen(${i})">${o.e}<small>${o.vi}</small></button>`).join("")}</div>
      <div id="lg-fb" class="kid-fb"></div>`;
    setTimeout(() => speak(ans.w, 0.8), 300);
  },
  pickListen(i){
    const g = this.lg; if (g.locked) return;
    const o = g.opts[i], el = document.getElementById("pk" + i), fb = document.getElementById("lg-fb");
    if (o === g.ans) {
      g.locked = true; g.score++; el.classList.add("right"); confetti(30); this.addStar(1);
      fb.innerHTML = `${pick(CHEERS)} <b>${esc(g.ans.w)}</b> = ${esc(g.ans.vi)}`; speak(g.ans.w, 0.8);
      setTimeout(() => { g.round++; this.nextListen(); }, 1600);
    } else {
      el.classList.add("wrong"); fb.textContent = pick(TRY_AGAIN);
      if (!g.missed) { g.missed = true; }
      setTimeout(() => el.classList.remove("wrong"), 600);
    }
  },

  /* ---------- Trò chơi: lật thẻ tìm cặp ---------- */
  startMemory(){
    const pool = shuffle(this.kidsTopic ? KIDS.find(t => t.id === this.kidsTopic).list : KIDS_ALL).slice(0, 6);
    const cards = shuffle(pool.flatMap((x, k) => [{ k, face: x.e, kind:"pic", x }, { k, face: x.w, kind:"word", x }]));
    this.mg = { cards, open: [], done: new Set(), moves: 0, lock: false };
    this.renderMemory();
  },
  renderMemory(){
    const m = this.mg, body = document.getElementById("kids-body");
    const win = m.done.size === m.cards.length / 2;
    body.innerHTML = `<div class="kid-chips">${KIDS.map(x => `<button class="kid-chip ${x.id === this.kidsTopic ? "active" : ""}" style="--c:${x.color}" onclick="app.kidsTopic='${x.id}';app.startMemory()">${x.icon} ${x.title}</button>`).join("")}</div>` +
      this.owl(win ? `Bé tìm hết ${m.cards.length / 2} cặp sau ${m.moves} lượt! Siêu quá! 🎉` : "Lật 2 thẻ: tìm <b>hình</b> và <b>chữ</b> giống nhau nhé!") +
      `<div class="mem-grid">${m.cards.map((c, i) => { const up = m.open.includes(i) || m.done.has(c.k);
        return `<button class="mem ${up ? "up" : ""} ${m.done.has(c.k) ? "done" : ""} ${c.kind}" onclick="app.flipMem(${i})"><span class="back">❓</span><span class="front">${esc(c.face)}</span></button>`; }).join("")}</div>
      ${win ? `<div style="text-align:center;margin-top:14px"><button class="btn kid-btn" onclick="app.startMemory()">🔁 Chơi lại</button></div>` : ""}`;
  },
  flipMem(i){
    const m = this.mg; if (m.lock || m.open.includes(i) || m.done.has(m.cards[i].k)) return;
    m.open.push(i); const c = m.cards[i]; speak(c.x.w, 0.85);
    if (m.open.length === 2) {
      m.moves++; const [a, b] = m.open.map(j => m.cards[j]);
      if (a.k === b.k) { m.done.add(a.k); m.open = []; confetti(20); this.addStar(1); if (m.done.size === m.cards.length / 2) setTimeout(() => confetti(60), 300); }
      else { m.lock = true; setTimeout(() => { m.open = []; m.lock = false; this.renderMemory(); }, 900); }
    }
    this.renderMemory();
  },

  /* ---------- Trò chơi: tìm chữ cái ---------- */
  startLetterHunt(){ this.lh = { round: 0, score: 0 }; this.nextLetter(); },
  nextLetter(){
    const h = this.lh;
    if (h.round >= 8) { confetti(50); this.addStar(2); this.modal("🎈 Xong rồi!", this.owl(`Bé tìm đúng <b>${h.score}/8</b> chữ cái! Được thêm 2 ⭐`) + `<div style="text-align:center"><button class="btn kid-btn" onclick="app.startLetterHunt()">🔁 Chơi lại</button></div>`); return; }
    const ans = pick(ABC), opts = shuffle([ans, ...shuffle(ABC.filter(a => a !== ans)).slice(0, 5)]);
    h.ans = ans; h.opts = opts; h.locked = false;
    this.modal(`🎈 Tìm chữ cái – ${h.round + 1}/8`, `<p style="text-align:center;font-size:18px">Nghe rồi chạm vào quả bóng có chữ đúng!</p>
      <div style="text-align:center;margin:8px 0 14px"><button class="btn kid-btn" onclick="speak(app.lh.ans.L, 0.7)">🔊 Nghe</button></div>
      <div class="balloons">${opts.map((o, i) => `<button class="balloon" style="--c:${["#f43f5e","#f59e0b","#22c55e","#3b82f6","#a855f7","#ec4899"][i]}" id="bl${i}" onclick="app.pickLetter(${i})">${o.L}</button>`).join("")}</div><div id="lh-fb" class="kid-fb"></div>`);
    setTimeout(() => speak(ans.L, 0.7), 300);
  },
  pickLetter(i){
    const h = this.lh; if (h.locked) return; const o = h.opts[i], el = document.getElementById("bl" + i);
    if (o === h.ans) { h.locked = true; h.score++; el.classList.add("popped"); confetti(24); this.addStar(1); document.getElementById("lh-fb").textContent = `${pick(CHEERS)} ${o.L} is for ${o.w} ${o.e}`; speak(`${o.L} is for ${o.w}`, 0.8); setTimeout(() => { h.round++; this.nextLetter(); }, 1700); }
    else { el.classList.add("wobble"); document.getElementById("lh-fb").textContent = pick(TRY_AGAIN); setTimeout(() => el.classList.remove("wobble"), 600); }
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, KIDS_METHODS);
// Áp dụng chế độ trẻ em sớm (trước khi vẽ trang)
(function(){ let k = "0"; try { k = localStorage.getItem("ilow_kids") || "0"; } catch(e) {} document.documentElement.setAttribute("data-kids", k); if (k === "1") document.documentElement.setAttribute("data-theme", "light"); })();
