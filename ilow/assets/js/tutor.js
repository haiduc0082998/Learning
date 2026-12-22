/* ================= 🤖 GIA SƯ AI – hỏi đáp mọi môn, ở mọi trang =================
 Dùng AI của Claude (khi mở trong Claude) hoặc backend ai-tutor (trên website, khi đã cấu hình khóa).
 Tự nhận biết đang ở môn/bài nào để trả lời đúng ngữ cảnh. Lịch sử 30 tin gần nhất lưu trên máy.
*/
var TUTOR_KEY = "ilow_tutor_log";
var TUTOR_METHODS = {
  tutorContext(){
    const vis = [...document.querySelectorAll("section[id$='-section']")].find(s => !s.classList.contains("hidden"));
    const sec = vis ? vis.id.replace("-section", "") : "portal";
    let subject = "Tiếng Anh", lesson = "";
    if (sec === "portal") subject = "chung (cổng ILOW)";
    if (sec === "subject" && this.subj) { const m = SUBJECTS.find(x => x.id === this.subj.id); subject = m ? m.name : subject;
      if (this.subj.lesson) { const f = this.findLesson(this.subj.id, this.subj.lesson); if (f) lesson = f.L.title; } }
    if (!lesson && vis) { const h = vis.querySelector("h2, .wh-word, .eh-name"); if (h) lesson = h.textContent.trim().slice(0, 80); }
    const level = this.currentStage ? CURRICULUM[this.currentStage()].level : "";
    return { sec, subject, lesson, level };
  },
  tutorLog(){ try { return JSON.parse(localStorage.getItem(TUTOR_KEY) || "[]"); } catch (e) { return []; } },
  tutorSave(log){ try { localStorage.setItem(TUTOR_KEY, JSON.stringify(log.slice(-30))); } catch (e) {} },
  toggleTutor(open){
    const p = document.getElementById("tutor-panel"); if (!p) return;
    const show = open == null ? p.classList.contains("hidden") : open;
    p.classList.toggle("hidden", !show);
    if (show) { this.renderTutor(); setTimeout(() => { const i = document.getElementById("tutor-in"); if (i) i.focus(); }, 60); }
  },
  tutorFmt(t){
    return esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/^\s*[-•]\s+(.*)$/gm, "<li>$1</li>").replace(/(<li>.*<\/li>)(?!\s*<li>)/gs, m => `<ul>${m}</ul>`).replace(/\n/g, "<br>").replace(/<\/li><br>/g, "</li>");
  },
  renderTutor(){
    const box = document.getElementById("tutor-panel"); if (!box) return;
    const ctx = this.tutorContext(), log = this.tutorLog(), ai = !!caps.sample;
    const sugg = ctx.sec === "portal" ? ["Mình nên học môn nào trước?","Làm sao để học đều mỗi ngày?","Gợi ý kế hoạch học 30 phút"]
      : ["Giải thích lại bài này dễ hiểu hơn","Cho mình 3 câu luyện tập kèm đáp án","Kiểm tra mình 1 câu hỏi","Mẹo ghi nhớ phần này"];
    box.innerHTML = `<div class="tp-head"><span>🤖</span><div style="flex:1"><b>Gia sư AI</b><div class="muted" style="font-size:12px">${esc(ctx.subject)}${ctx.lesson ? " · " + esc(ctx.lesson) : ""}</div></div>
        <button class="mini" title="Xóa cuộc trò chuyện" onclick="app.tutorSave([]);app.renderTutor()">🗑</button><button class="mini" onclick="app.toggleTutor(false)">✕</button></div>
      <div class="tp-body" id="tutor-body">${log.length ? log.map(m => `<div class="tp-msg ${m.who}">${m.who === "ai" ? this.tutorFmt(m.text) : esc(m.text)}</div>`).join("")
        : `<div class="tp-msg ai">Chào bạn! Mình là gia sư AI của ILOW. Hỏi mình bất cứ điều gì về bài đang học: giải thích, ví dụ, bài tập, mẹo nhớ… 😊</div>`}
        ${this.tutorBusy ? `<div class="tp-msg ai typing">Đang suy nghĩ…</div>` : ""}</div>
      ${ai ? `<div class="tp-sugg">${sugg.map(s => `<button onclick="app.askTutor(${esc(JSON.stringify(s))})">${esc(s)}</button>`).join("")}</div>
        <form class="tp-form" onsubmit="event.preventDefault();app.askTutor(document.getElementById('tutor-in').value)">
          <input id="tutor-in" autocomplete="off" placeholder="Nhập câu hỏi…" maxlength="600"><button class="btn small" ${this.tutorBusy ? "disabled" : ""}>Gửi</button></form>`
        : `<div class="tp-off">🔌 AI chưa được bật trên website này. ${window.ILOW_AI && ILOW_AI.status === "off" ? "Chủ website cần thêm khóa AI (GEMINI_API_KEY) trong Supabase. Xem BACKEND.md." : "Đang kết nối máy chủ AI…"}</div>`}`;
    const b = document.getElementById("tutor-body"); if (b) b.scrollTop = b.scrollHeight;
  },
  async askTutor(q){
    q = String(q || "").trim(); if (!q || this.tutorBusy || !caps.sample) return;
    const ctx = this.tutorContext(), log = this.tutorLog(); log.push({ who:"me", text:q }); this.tutorSave(log);
    this.tutorBusy = true; this.renderTutor();
    const hist = log.slice(-8, -1).map(m => (m.who === "me" ? "Học sinh: " : "Gia sư: ") + m.text.slice(0, 500)).join("\n");
    const prompt = `Bạn là gia sư AI của ILOW. Học sinh đang học môn: ${ctx.subject}${ctx.lesson ? `, bài/trang: “${ctx.lesson}”` : ""}${ctx.subject === "Tiếng Anh" && ctx.level ? `, trình độ khoảng ${ctx.level}` : ""}.
Trả lời bằng tiếng Việt, ngắn gọn (tối đa khoảng 150 chữ), dễ hiểu, có ví dụ; với bài tập hãy gợi ý từng bước trước khi đưa đáp án. Dùng gạch đầu dòng khi liệt kê.
${hist ? "Trao đổi trước đó:\n" + hist + "\n" : ""}Câu hỏi mới của học sinh: ${q}`;
    try { const r = await caps.sample(prompt, { modelTier: /Toán|Vật lý|Hóa/.test(ctx.subject) ? "default" : "quick", cache:false, task:"chat" });
      log.push({ who:"ai", text: (r.text || "").trim() || "Mình chưa trả lời được, bạn hỏi lại nhé." }); this.addXP(1);
    } catch (e) { log.push({ who:"ai", text: e && (e.code === "limit" || e.code === "busy") ? e.message : "Xin lỗi, mình đang bị gián đoạn. Bạn thử lại sau chút nhé." }); }
    this.tutorSave(log); this.tutorBusy = false; this.renderTutor();
  },
  initTutor(){
    if (window.ILOW_AI_ENABLED === false || document.getElementById("tutor-fab")) return;
    document.body.insertAdjacentHTML("beforeend", `<button id="tutor-fab" class="tutor-fab" title="Gia sư AI" onclick="app.toggleTutor()">🤖<span>Hỏi AI</span></button><div id="tutor-panel" class="tutor-panel hidden"></div>`);
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, TUTOR_METHODS);
