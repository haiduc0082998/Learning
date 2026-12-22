# ILOW – Kiến trúc backend

```
 Người học (trình duyệt / điện thoại, cài như ứng dụng PWA)
        │  HTML + JS tĩnh (GitHub Pages – Sổ ôn tập: haiduc0082998.github.io/Learning/#ilow)
        ▼
 ┌──────────────────────── Supabase (dự án "ilow", ref rjazmtqtnsogqfbclgpu) ────────────────────────┐
 │  Auth (email + mật khẩu)                                                                          │
 │  Postgres:                                                                                        │
 │    progress       – tiến độ học của từng tài khoản (RLS: chỉ chủ tài khoản đọc/ghi)               │
 │    leaderboard    – XP tuần, chuỗi ngày (RLS: người đã đăng nhập xem, chỉ ghi của mình)            │
 │    ai_usage       – nhật ký mỗi lần gọi AI (chỉ Edge Function ghi/đọc)                            │
 │    client_errors  – lỗi trình duyệt gửi về (chỉ Edge Function ghi/đọc)                            │
 │    ai_usage_daily – view thống kê AI theo ngày                                                    │
 │  Edge Function "ai-tutor"  (https://rjazmtqtnsogqfbclgpu.supabase.co/functions/v1/ai-tutor)        │
 │    GET  → { ok, configured, limits }                                                              │
 │    POST { task, prompt, tier, json } → gọi Claude (Anthropic API) bằng khóa bí mật, trả { text }   │
 │    POST { task:"log", message, … }   → ghi lỗi vào client_errors                                  │
 └───────────────────────────────────────────────────────────────────────────────────────────────────┘
        │  GEMINI_API_KEY hoặc ANTHROPIC_API_KEY (bí mật, chỉ nằm trên máy chủ)
        ▼
   Google Gemini API (gemini-3.5-flash-lite / gemini-3.8-flash, tự chuyển model dự phòng nếu model bị ngừng)
   hoặc Claude API (claude-haiku-5-5 / claude-sonnet-5-5)
```

## Mã nguồn
| Phần | File |
|---|---|
| Cấu hình kết nối (khóa công khai) | `assets/js/config.js` |
| Đăng nhập, đồng bộ, bảng xếp hạng | `assets/js/upgrade.js` (initCloud, cloudPull/Push) |
| Kết nối AI + báo lỗi tự động | `assets/js/ai-backend.js` |
| Edge Function AI | `supabase/functions/ai-tutor/index.ts` |
| Cơ sở dữ liệu | `supabase/migrations/*.sql` (`schema.sql` = bản gốc) |

## Bật AI 24/7 (làm một lần) – chọn MỘT trong hai
**Cách A – Google Gemini (có gói miễn phí):**
1. Vào https://aistudio.google.com → **Get API key / API Keys** → tạo khóa (dạng `AQ.…`).
2. Supabase → dự án **ilow** → **Edge Functions → Secrets** → **Add new secret**: Name `GEMINI_API_KEY`, Value: khóa vừa tạo.

**Cách B – Claude (Anthropic):**
1. https://console.anthropic.com → **API Keys** (cần nạp tiền tài khoản API).
2. Thêm secret `ANTHROPIC_API_KEY`.

Có cả hai khóa thì mặc định dùng Gemini; muốn dùng Claude thì thêm secret `AI_PROVIDER` = `anthropic`.
3. Kiểm tra: mở https://rjazmtqtnsogqfbclgpu.supabase.co/functions/v1/ai-tutor → thấy `"configured": true` là xong.
   Website tự nhận, chấm xanh “AI chấm” sáng lên, mọi tính năng AI chạy trên Sổ ôn tập (GitHub Pages).

## Tùy chỉnh (thêm secret cùng chỗ trên, không bắt buộc)
| Secret | Mặc định | Ý nghĩa |
|---|---|---|
| `AI_LIMIT_ANON` | 20 | lượt AI/ngày cho khách chưa đăng nhập (tính theo IP đã băm) |
| `AI_LIMIT_USER` | 150 | lượt AI/ngày cho tài khoản đã đăng nhập |
| `AI_DAILY_CAP` | 5000 | trần lượt AI toàn hệ thống/ngày (giữ chi phí trong tầm kiểm soát) |
| `AI_PROVIDER` | tự chọn | `gemini` hoặc `anthropic` |
| `AI_MODEL_QUICK` | gemini-3.5-flash-lite (Claude: claude-haiku-5-5) | model cho nhận xét nhanh, hội thoại, cố vấn |
| `AI_MODEL_DEFAULT` | gemini-3.8-flash (Claude: claude-sonnet-5-5) | model cho chấm bài viết, ngữ pháp chi tiết |

## Theo dõi (Supabase → SQL Editor)
```sql
select * from ai_usage_daily limit 14;                                 -- số lượt, người dùng, token theo ngày
select created_at, message, source, page from client_errors order by created_at desc limit 50;  -- lỗi mới nhất
```

## Bảo mật
- Khóa AI (Gemini/Anthropic) chỉ nằm trong secret của Supabase, không bao giờ xuất hiện trong mã web. Đừng gửi khóa qua chat hay chụp màn hình; nếu lỡ lộ, xóa khóa và tạo khóa mới.
- `config.js` chỉ chứa khóa **publishable** (công khai, an toàn); dữ liệu được bảo vệ bằng RLS.
- Edge Function: system prompt cố định (chỉ phục vụ học tập), giới hạn 8000 ký tự đầu vào, giới hạn lượt theo người/IP, trần lượt toàn hệ thống, chống spam bảng lỗi.
