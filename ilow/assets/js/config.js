// Cấu hình đăng nhập & đồng bộ (Supabase). Đây là khóa công khai (publishable) – an toàn để đặt trên web;
// dữ liệu được bảo vệ bằng quy tắc RLS trong supabase/schema.sql.
// Bật/tắt toàn bộ tính năng AI (gia sư, cố vấn AI, AI chấm/nhận xét, trò chuyện AI). false = tắt.
window.ILOW_AI_ENABLED = false;

window.ILOW_SUPABASE = {
  url: "https://rjazmtqtnsogqfbclgpu.supabase.co",
  anonKey: "sb_publishable_OFz9F7Tl8YWzKIQyB9KSfw_lITcD-lv"
};

// Chạy trong Sổ ôn tập (Learning): ILOW gắn vào <div id="ilow-root"> của trang Learning, địa chỉ dạng #ilow/<mục>.
window.ILOW_EMBED = !!document.getElementById("ilow-root");
window.ILOW_ROOT = () => document.getElementById("ilow-root") || document.documentElement;
window.ILOW_HOST = () => document.getElementById("ilow-root") || document.body;
window.ILOW_HASH = () => { const h = (location.hash || "").slice(1); if (!window.ILOW_EMBED) return h; return h.indexOf("ilow/") === 0 ? h.slice(5) : ""; };
window.ILOW_SETHASH = h => { try { const want = window.ILOW_EMBED ? "ilow" + (h ? "/" + h : "") : h; if (location.hash.slice(1) !== want) history.replaceState(null, "", want ? "#" + want : location.pathname + location.search); } catch(e) {} };
