// Cấu hình đăng nhập & đồng bộ (Supabase). Đây là khóa công khai (publishable) – an toàn để đặt trên web;
// dữ liệu được bảo vệ bằng quy tắc RLS trong supabase/schema.sql.
// Bật/tắt toàn bộ tính năng AI (gia sư, cố vấn AI, AI chấm/nhận xét, trò chuyện AI). false = tắt.
window.ILOW_AI_ENABLED = false;

window.ILOW_SUPABASE = {
  url: "https://rjazmtqtnsogqfbclgpu.supabase.co",
  anonKey: "sb_publishable_OFz9F7Tl8YWzKIQyB9KSfw_lITcD-lv"
};
