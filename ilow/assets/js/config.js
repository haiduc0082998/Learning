// Cấu hình đăng nhập & đồng bộ (Supabase). Đây là khóa công khai (publishable) – an toàn để đặt trên web;
// dữ liệu được bảo vệ bằng quy tắc RLS trong supabase/schema.sql.
// Bật/tắt toàn bộ tính năng AI (gia sư, cố vấn AI, AI chấm/nhận xét, trò chuyện AI). false = tắt.
window.ILOW_AI_ENABLED = false;

window.ILOW_SUPABASE = {
  url: "https://rjazmtqtnsogqfbclgpu.supabase.co",
  anonKey: "sb_publishable_OFz9F7Tl8YWzKIQyB9KSfw_lITcD-lv"
};

// Chạy trong Sổ ôn tập (Learning): ILOW được tách thành nhiều trang của Learning (#il-ipa, #il-grammar, #il-sub-ja…).
// Mỗi trang có data-ilow="<mục ILOW>"; khung <div id="ilow-root"> được chuyển vào trang đang mở.
window.ILOW_EMBED = !!document.getElementById("ilow-root");
window.ILOW_ROOT = () => document.getElementById("ilow-root") || document.documentElement;
window.ILOW_HOST = () => document.getElementById("ilow-root") || document.body;
window.ILOW_HASH = () => { if (!window.ILOW_EMBED) return (location.hash || "").slice(1); const v = document.querySelector(".view.on[data-ilow]"); return v ? v.dataset.ilow : ""; };
window.ILOW_SETHASH = h => { if (window.ILOW_EMBED) return; try { if (location.hash.slice(1) !== h) history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch(e) {} };
