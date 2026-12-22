/* ================= KẾT NỐI BACKEND AI (Supabase Edge Function "ai-tutor") =================
 Trên website (Sổ ôn tập trên GitHub Pages): mọi tính năng AI của ILOW (nhận xét phát âm, chấm câu, hội thoại, cố vấn học tập, chấm văn…)
 gọi về máy chủ ILOW → máy chủ gọi Claude bằng khóa bí mật. Khi mở trong Claude thì dùng AI của Claude như cũ.
 Kèm theo: tự động gửi lỗi trình duyệt về bảng client_errors để chủ website theo dõi.
*/
var ILOW_VERSION = "2026.11.24";
(function(){
  const cfg = window.ILOW_SUPABASE; if (!cfg || !cfg.url) return;
  const FN = cfg.url.replace(/\/$/, "") + "/functions/v1/ai-tutor";
  const inClaude = !!(window.claude && claude.use);
  let warned = false;

  async function authHeader(){
    try { if (app.sb) { const { data } = await app.sb.auth.getSession(); if (data && data.session) return "Bearer " + data.session.access_token; } } catch (e) {}
    return "Bearer " + cfg.anonKey;
  }
  async function call(prompt, opts, wantJSON){
    const r = await fetch(FN, { method:"POST", headers:{ "Content-Type":"application/json", apikey: cfg.anonKey, Authorization: await authHeader() },
      body: JSON.stringify({ task: (opts && opts.task) || "general", prompt: String(prompt).slice(0, 8000), tier: opts && opts.modelTier === "default" ? "default" : "quick", json: !!wantJSON }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const err = new Error(d.message || d.error || ("HTTP " + r.status)); err.code = d.error || r.status;
      if ((d.error === "limit" || d.error === "busy") && !warned) { warned = true; toast("🤖 " + (d.message || "Hết lượt AI hôm nay.")); }
      throw err;
    }
    if (typeof d.remaining === "number" && d.remaining <= 3 && d.remaining >= 0) toast(`🤖 Còn ${d.remaining} lượt AI hôm nay`);
    return d;
  }
  // Giả lập giao diện claude.use("sample") để code AI hiện có chạy y hệt trên website
  const shim = async (prompt, opts) => { const d = await call(prompt, opts, false); return { text: d.text || "" }; };
  shim.json = async (prompt, opts) => { const d = await call(prompt, opts, true); if (d.data) return d.data; const t = d.text || ""; return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); };
  shim.backend = true;

  window.ILOW_AI = { status: "checking", limits: null, call };
  if (window.ILOW_AI_ENABLED !== false && !inClaude && typeof CAN_EMBED !== "undefined" && CAN_EMBED) {
    fetch(FN).then(r => r.json()).then(s => {
      window.ILOW_AI.status = s.configured ? "on" : "off"; window.ILOW_AI.limits = s.limits;
      try { const tp = document.getElementById("tutor-panel"); if (!s.configured && tp && !tp.classList.contains("hidden")) app.renderTutor(); } catch (e) {}
      if (s.configured && !caps.sample) {
        caps.sample = shim; setDot("dot-ai", true);
        try { app.refreshLesson && app.refreshLesson(); app.renderChat && app.renderChat(); } catch (e) {}
        try { document.querySelectorAll(".advisor-box").forEach(b => b.innerHTML = app.advisorHTML()); } catch (e) {}
        try { const tp = document.getElementById("tutor-panel"); if (tp && !tp.classList.contains("hidden")) app.renderTutor(); } catch (e) {}
      }
    }).catch(() => { window.ILOW_AI.status = "offline"; });
  }

  // ---- Báo lỗi tự động (tối đa 5 lỗi khác nhau mỗi phiên) ----
  const sent = new Set();
  function report(message, source){
    if (!CAN_EMBED || !message || sent.size >= 5 || sent.has(message)) return;
    if (/ResizeObserver|Script error\.?$|extension:\/\//i.test(message + " " + (source || ""))) return;
    sent.add(message);
    authHeader().then(h => fetch(FN, { method:"POST", headers:{ "Content-Type":"application/json", apikey: cfg.anonKey, Authorization: h },
      body: JSON.stringify({ task:"log", message: String(message).slice(0, 1000), source: String(source || "").slice(0, 300), page: (location.hash || "#").slice(0, 100), version: ILOW_VERSION }) })).catch(() => {});
  }
  window.addEventListener("error", e => report(e.message, (e.filename || "") + ":" + (e.lineno || "")));
  window.addEventListener("unhandledrejection", e => { const r = e.reason; if (r && (r.code === "limit" || r.code === "busy" || r.name === "AbortError")) return; report("Promise: " + (r && (r.message || r)) , r && r.stack ? String(r.stack).split("\n")[1] : ""); });
})();
