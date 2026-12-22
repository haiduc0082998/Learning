> **Tách nhỏ vào Sổ ôn tập (22/12/2026):** mỗi phần ILOW là một trang của Learning trong đúng môn (Tiếng Anh: `#il-ipa`, `#il-grammar`…; Toán `#il-sub-math`; KHTN `#il-sub-phys/chem/bio`; Ngữ văn `#il-sub-van`; khóa Nhật/Hàn/Trung/Soroban/Piano). Không dùng Netlify. Trình tải `ui/ilow-embed.js`, CSS `python3 tools/ilow_embed.py`. Mở riêng vẫn được: `ilow/index.html`.

# ILOW – Learn English Online (bản IPA)

Website học tiếng Anh, có 44 khóa phát âm IPA giọng Anh (BBC), mỗi âm là một khóa.

## Cấu trúc thư mục

```
ILOW/
├── index.html            Trang chính
├── manifest.webmanifest  Thông tin app (cài lên điện thoại)
├── sw.js                 Service worker: học offline
├── supabase/schema.sql   Bảng dữ liệu + quy tắc bảo mật (đã chạy sẵn trên Supabase)
├── assets/
│   ├── css/style.css     Giao diện
│   └── js/
│       ├── data.js       Dữ liệu: 44 âm IPA, mẫu câu, câu xã giao, video BBC, khóa học cũ
│       ├── grammar.js    Dữ liệu 15 chủ điểm ngữ pháp
│       ├── fast.js       Dữ liệu 38 câu nói nhanh (connected speech)
│       ├── vocab.js      96 từ vựng, 8 chủ đề
│       ├── dialogs.js    8 hội thoại tình huống
│       ├── stress.js     Trọng âm từ, trọng âm câu, ngữ điệu
│       ├── features.js   Từ vựng (thẻ + ôn ngắt quãng), hội thoại, trọng âm, XP & chuỗi ngày
│       ├── phonics.js    Ghép vần: 6 bước, 159 từ, họ vần
│       ├── upgrade.js    Chế độ tối, PWA, xếp trình độ, lộ trình, chứng nhận, tài khoản
│       ├── kids.js       Góc trẻ em: 73 từ bằng hình, chữ cái, trò chơi, sticker
│       ├── config.js     Địa chỉ + khóa công khai Supabase
│       └── app.js        Logic: bài học, micro, chấm điểm, quiz, tiến độ
├── data/ipa_bbc.json     Dữ liệu 44 âm IPA dạng JSON (dùng cho app khác nếu cần)
├── data/social_phrases.json  37 câu xã giao dạng JSON
├── data/grammar.json   15 chủ điểm ngữ pháp dạng JSON
├── data/fast_speech.json  38 câu nói nhanh dạng JSON
├── data/vocabulary.json · dialogues.json · stress_intonation.json · phonics.json
└── README.md
```

## Mỗi khóa IPA có 6 bài

1. **Cách phát âm**: ký hiệu, cách đặt miệng (tiếng Việt), 5 từ mẫu có tô vàng âm đang học.
2. **Video mẫu BBC**: video BBC Learning English của đúng âm đó.
3. **Luyện nói**: bấm 🎙 rồi đọc, trang chấm điểm. Đạt ≥ 70 điểm ở 3/5 từ là qua bài.
4. **Cặp từ dễ nhầm** (ship/sheep, light/right…): nghe rồi chọn, sau đó tự đọc.
5. **Mẫu câu**: 2 câu chứa nhiều từ có âm đang học (có dịch tiếng Việt). Đọc cả câu, trang tô
   xanh/đỏ từng từ máy nghe được; từ có âm đang học tính điểm cao hơn. Đạt ≥ 70 ở cả 2 câu.
6. **Kiểm tra**: 5 câu, đạt ≥ 80% là hoàn thành khóa.

## Góc trẻ em (🧸)

Nút **🧸** ở góc trên bật **chế độ trẻ em** cho cả trang: nhiều màu, chữ to tròn (font Baloo 2),
nút bấm kiểu kẹo, pháo giấy 🎉 khi trả lời đúng. Mục **🧸 Trẻ em** gồm:
- **Học từ bằng hình**: 8 chủ đề (con vật, màu sắc, số đếm, trái cây, cơ thể, gia đình, đồ chơi,
  thời tiết), 73 từ, bấm hình để nghe, bấm 🎤 để nói theo.
- **Bảng chữ cái**: 26 chữ “A is for apple 🍎” + trò chơi bắn bóng bay tìm chữ cái.
- **Nghe & chọn hình**, **Lật thẻ tìm cặp** (hình ↔ chữ).
- **Sao & sticker**: mỗi lần đúng được ⭐, cứ 5 ⭐ mở 1 sticker mới (30 sticker), bạn cú **Cú Lô** 🦉 cổ vũ.

## Bản nâng cấp

**📲 Cài như app:** trên Sổ ôn tập (GitHub Pages), Chrome/Android hiện nút “📲 Cài app”; iPhone: Safari → Chia sẻ →
Thêm vào MH chính. Mở toàn màn hình, có biểu tượng riêng, học được khi mất mạng (trừ video và chấm điểm).

**🌗 Giao diện mới:** chế độ tối (nút 🌙/☀️, tự theo cài đặt máy), thanh tab dưới cho điện thoại.

**🧭 Kiểm tra trình độ:** 24 câu (6 câu mỗi mức A1, A2, B1, B2: ngữ pháp, từ vựng, nghe). Đạt ≥ 4/6 ở
một mức (và các mức dưới) thì đạt mức đó. Kết quả kèm điểm theo kỹ năng, **lộ trình học** (5 mục mỗi
mức, tự đánh dấu khi bạn học xong) và **giấy chứng nhận** (ảnh PNG có tên bạn). Hoàn thành lộ trình
một mức cũng nhận được chứng nhận.

**👤 Tài khoản & đồng bộ:**
- Trên website: đăng nhập bằng email + mật khẩu qua **Supabase** (dự án `ilow`, máy chủ Singapore).
  Tiến độ lưu trên mạng, học trên nhiều máy (tự gộp tiến độ), và có **bảng xếp hạng XP tuần**.
  Bảo mật bằng RLS: mỗi người chỉ đọc/ghi tiến độ của mình; bảng xếp hạng chỉ hiện tên, XP tuần, chuỗi ngày.
- Trong Claude: tự đồng bộ qua tài khoản Claude, không cần đăng nhập thêm.

**Cài đặt Supabase cần làm 1 lần** (Dashboard → Authentication):
- *URL Configuration* → **Site URL** = `https://haiduc0082998.github.io/Learning/#ilow` (để link xác nhận email mở đúng trang).
- Hoặc *Sign In / Providers → Email* → tắt **Confirm email** nếu muốn đăng ký xong dùng ngay.

## Ghép vần – Phonics (mục 🗣️ Phát âm ▸ Ghép vần)

Giống đánh vần tiếng Việt, đi theo 6 bước:
1. **Âm của 26 chữ cái** (âm, không phải tên chữ: c → /k/).
2. **Ghép từ 3 chữ (CVC)**: c‑a‑t → cat, theo 5 nguyên âm ngắn.
3. **Chữ ghép**: sh, ch, th (/θ/ và /ð/), ph, wh, ck, ng.
4. **Chữ e câm (magic e)**: cap → cape, kit → kite, hop → hope, cub → cube.
5. **Nguyên âm ghép & vần có r**: ee, ea, ai, ay, oa, igh, oo, ow, ou, oi/oy, ar, or, er/ir/ur.
6. **Họ vần – tự ghép từ**: chọn vần (-at, -ight, -ing…) + âm đầu, trang báo từ có thật không.

Mỗi từ chia thành các phần (n·igh·t), phần đang học được tô hồng. Bấm 🧩 để xem hiệu ứng ghép
âm, 🔊 để nghe, 🎙 để tự đọc. Mỗi bước có quiz và bài **nghe & viết từ**; nút 📖 mở khóa IPA
của âm đó (có video BBC). Giọng máy không đọc được âm lẻ của từng chữ, nên trang đọc cả từ (chậm
rồi bình thường).

## Trang chủ: mục tiêu ngày & chuỗi ngày học

Mỗi hoạt động được cộng **XP**: hoàn thành bài +10, đọc đạt ≥ 70 điểm +5, trả lời đúng +2,
ôn 1 thẻ từ +1, xong một lượt đóng vai +10. Chọn mục tiêu 10 / 20 / 30 / 50 XP mỗi ngày.
Đạt mục tiêu nhiều ngày liền sẽ tăng **🔥 chuỗi ngày**. Trang chủ có vòng tiến độ hôm nay,
biểu đồ 7 ngày và gợi ý nên học gì (từ đến hạn ôn, âm IPA tiếp theo…).

## Từ vựng (mục 🃏 Từ vựng)

96 từ, 8 chủ đề (gia đình, đồ ăn, nhà cửa, công việc, du lịch, mua sắm, sức khỏe, cảm xúc).
Mỗi từ có IPA, loại từ, nghĩa, câu ví dụ. Học bằng **thẻ ghi nhớ**: lật thẻ, chọn “Nhớ rồi” /
“Chưa nhớ”. Từ nhớ được hẹn ôn lại sau 1 → 2 → 4 → 7 → 15 ngày (hộp Leitner); “Ôn tập hôm
nay” gom các từ đến hạn. Có quiz nghĩa / nghe và nút 🎙 đọc từ.

## Hội thoại tình huống (mục 🎭 Hội thoại)

8 tình huống: nhà hàng, sân bay, mua quần áo, hỏi đường, khách sạn, khám bệnh, phỏng vấn
xin việc, làm quen ở bữa tiệc. **Nghe cả bài** (2 giọng khác nhau) hoặc **đóng vai**: máy
đọc lời nhân vật kia, đến lượt bạn thì bấm 🎙 nói, trang chấm từng câu và tính điểm trung bình.

## Trọng âm & ngữ điệu (mục 〽️)

- **Trọng âm từ**: 6 quy tắc + 28 từ hay đọc sai (PHO·to·graph / pho·TOG·ra·pher,
  REC·ord (n) / re·CORD (v)…), quiz bấm vào âm tiết được nhấn.
- **Trọng âm câu**: từ mang nghĩa được nhấn, từ nhỏ đọc lướt.
- **Ngữ điệu**: lên ↗ / xuống ↘ cuối câu, quiz nghe và chọn. (Máy chỉ nhận ra chữ, không đo
  được độ cao giọng, nên ngữ điệu luyện bằng nghe.)

## Nói nhanh (mục ⚡ Nói nhanh)

Cách người bản xứ nói thật: *Where did he go?* → “Where'd he go?” /ˈweədi ˈɡəʊ/,
*I've got to go* → “I gotta go”. 38 câu chia 6 hiện tượng: rút gọn (gonna, wanna, gotta…),
biến âm với “you” (didja, meetcha), âm yếu & bỏ /h/, nối âm, nuốt âm, câu nói nhanh thực tế.
Mỗi câu có dạng đầy đủ và dạng nói nhanh, IPA chậm và nhanh, giải thích, nút nghe 🐢 chậm và
⚡ nhanh, và luyện nói. Khi chấm, nói kiểu đầy đủ hay kiểu nhanh (“gotta”, “gonna”) đều được tính
đúng. Có **Quiz nghe** (nghe nhanh, chọn câu đầy đủ) và **Chép chính tả** (nghe tốc độ thật, gõ lại).

## Ngữ pháp (mục 📘 Ngữ pháp)

15 chủ điểm A1–B1: to be, hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, hiện tại hoàn thành,
will / be going to, mạo từ, danh từ đếm được – không đếm được, giới từ thời gian, so sánh,
động từ khuyết thiếu, câu hỏi Wh-, there is / are, câu điều kiện loại 1 & 2, câu bị động.
Mỗi chủ điểm có 4 bài:
1. **Lý thuyết**: công thức và quy tắc cần nhớ, giải thích bằng tiếng Việt.
2. **Ví dụ & lỗi hay sai**: câu ví dụ có giọng đọc; lỗi người Việt hay mắc (❌ → ✅).
3. **Bài tập**: 6 câu (chọn đáp án, điền từ, sửa lỗi, sắp xếp câu), chấm ngay, chấp nhận cả
   dạng viết tắt (doesn't = does not). Đúng ≥ 80% là qua bài.
4. **Viết câu – AI sửa**: viết theo đề, AI (khi mở trong Claude) chấm điểm, chỉ lỗi và sửa lại.
   Có thể nói bằng micro thay vì gõ.

Thêm chủ điểm mới: thêm một mục vào mảng `GRAMMAR` trong `assets/js/grammar.js`.

## Giao tiếp xã giao (mục 💬 Xã giao)

37 câu nói hằng ngày chia 5 chủ đề: Chào hỏi, Bắt chuyện, Đáp lại & phản ứng, Cảm ơn & xin lỗi,
Tạm biệt. Mỗi câu có phiên âm IPA (đọc tự nhiên, giọng Anh), nghĩa tiếng Việt, nhãn Thân mật /
Trung tính / Lịch sự, các cách đáp lại và mẹo dùng. Có thể nghe, đọc để chấm từng từ, làm quiz
“chọn câu đáp”. Khi mở trong Claude có thêm **Trò chuyện với AI** (một người bạn ở London trả lời
và gợi ý cách nói tự nhiên hơn). Dữ liệu nằm trong `SOCIAL` ở `assets/js/data.js` và
`data/social_phrases.json`.

Ngoài ra còn có bảng IPA tổng hợp, quiz theo nhóm âm, mục ôn lại từ chưa đạt, nút đọc chậm, và sao lưu/khôi phục tiến độ.

## Chạy ở đâu thì có gì

| Tính năng | Trong Claude (artifact) | Trên website của bạn |
|---|---|---|
| Video BBC | Mở tab mới | Phát ngay trong trang |
| Micro | Dictation của Claude | Nhận dạng giọng nói của trình duyệt (Chrome / Edge) |
| Chấm điểm | AI (Claude) nhận xét chi tiết bằng tiếng Việt | Chấm nhanh theo nhận dạng giọng nói và độ tự tin |
| Giọng đọc mẫu | Giọng Claude | Giọng en-GB của trình duyệt |

## Đưa lên website

- Tải cả thư mục `ILOW/` lên hosting (GitHub Pages, hosting thường…).
- **Bắt buộc dùng HTTPS**, trình duyệt chỉ cho dùng micro trên trang HTTPS (hoặc `localhost`).
- Thử trên máy: trong thư mục ILOW chạy `python -m http.server 8000` rồi mở `http://localhost:8000`.
  Mở trực tiếp bằng file (`file://`) thì micro có thể không chạy.

## Nếu micro hoặc giọng đọc không chạy

Bấm vào ô trạng thái **Micro · AI chấm · Giọng đọc** ở góc trên để mở **Kiểm tra thiết bị**.
Nguyên nhân thường gặp:

| Tình huống | Cách xử lý |
|---|---|
| Mở link từ Zalo / Facebook / Messenger | Bấm ⋯ → **Mở bằng trình duyệt** (Chrome hoặc Safari) |
| Cốc Cốc, Brave, Opera | Có nút micro nhưng không có dịch vụ nhận dạng giọng nói → dùng Chrome hoặc Edge |
| Firefox | Không hỗ trợ nhận dạng giọng nói → dùng Chrome hoặc Edge |
| Chrome trên iPhone/iPad | Không hỗ trợ → dùng Safari, bật Siri & Đọc chính tả |
| Chưa cho phép micro | Bấm 🔒 cạnh thanh địa chỉ → Micro → Cho phép → tải lại trang |
| Không nghe được giọng mẫu | Cài giọng đọc tiếng Anh cho máy, kiểm tra âm lượng và chế độ im lặng |

Trang tự nhận ra các trường hợp trên và hiện hướng dẫn.

## Lưu ý về chấm điểm

Trang không nghe trực tiếp âm thanh. Máy chuyển giọng đọc thành chữ, rồi so sánh với từ cần đọc
(và với từ dễ nhầm). Cách này bắt tốt lỗi đọc nhầm sang từ khác (sheep → ship), nhưng có thể
bỏ sót lỗi nhỏ khi máy vẫn đoán ra đúng từ.

## Sửa nội dung

Mỗi âm là một dòng trong mảng `RAW` ở `assets/js/data.js`:

```
[ký hiệu, nhóm, cách đọc, [3 từ mẫu BBC], "từ|ipa,từ|ipa,...", âm dễ nhầm, "từ/từ-dễ-nhầm,..."]
```

Video của từng âm nằm trong `BBC_VIDEO` (mã video YouTube).
Tiến độ học lưu trong `localStorage` của trình duyệt với khóa `ilow_english_progress_v2`.

Video: BBC Learning English – English Pronunciation Tips (YouTube).

## Cập nhật: Lộ trình A1 → C2 + Luyện nghe
- **🗺️ Lộ trình** (`assets/js/curriculum.js`, `data/curriculum.json`): 6 cấp × 3 lộ trình = 18 lộ trình. Mỗi lộ trình 5–6 bài + bài kiểm tra cuối (≥ 75%). Xong lộ trình 1 mới mở lộ trình 2; xong 3 lộ trình là lên cấp và nhận chứng nhận. Bài xếp trình độ (30 câu, A1–C2) miễn các cấp dưới.
- **🎧 Luyện nghe** (`assets/js/listening.js`, `data/listening.json`): 18 bài (3 bài/cấp): câu hỏi, chép chính tả, nhại lại (shadowing), từ vựng, lời thoại ẩn/hiện; chỉnh tốc độ 0.75×/1×/1.15×.
- **📘 Ngữ pháp B2–C2** (`assets/js/grammar2.js`): thêm 9 chủ điểm (câu điều kiện loại 3, câu tường thuật, mệnh đề quan hệ, đảo ngữ, câu chẻ, mệnh đề phân từ, giả định cách, tỉnh lược, collocations) → tổng 24 chủ điểm.

## Cập nhật: Từ vựng theo lộ trình + Buổi học mỗi ngày
- **Kho từ vựng A1 → C2** (`assets/js/wordbank.js`, `data/vocabulary.json`): ~500 từ, 6 chủ đề mỗi cấp; mỗi lộ trình học 2 chủ đề (bài "🃏 Từ vựng" trong lộ trình + 2 câu trong bài kiểm tra cuối).
- **📅 Buổi học hôm nay** (`assets/js/daily.js`): 1) Ôn tập từ đến hạn (lặp lại ngắt quãng) → 2) Từ mới 5–50 từ/ngày (tự chọn) theo lộ trình đang học → 3) Ngữ pháp của lộ trình (tóm tắt + bài luyện) → 4) Bài tập tổng hợp (nghĩa, nghe, điền từ vào câu, ngữ pháp). Hiện ở Trang chủ và trang Từ vựng.

## Cập nhật: Rà soát & hoàn thiện
- Bài tập **gõ từ** (nghe rồi gõ lại, gõ từ theo nghĩa) trong buổi học mỗi ngày.
- **Tra từ** nhanh trên trang Từ vựng (tiếng Anh hoặc tiếng Việt), bấm “Học” để thêm vào thẻ ôn.
- Trang **Tiến độ**: cấp & lộ trình đang học, số lộ trình/bài nghe/từ đã học, số buổi học trọn vẹn, lịch 14 ngày, sơ đồ 18 lộ trình.
- Máy **không có micro** (iPhone, Zalo, Cốc Cốc…): các bài nói trong lộ trình có nút “✓ Đã tự luyện” để không bị kẹt.

## Cập nhật: Từ điển & Cambridge
- `assets/js/dict.js`: tra **mọi từ tiếng Anh** bằng Free Dictionary API (miễn phí): định nghĩa, phiên âm + audio UK/US, từ đồng nghĩa; lưu đệm 300 từ trong máy.
- Nút **Cambridge Anh–Việt / Anh–Anh ↗** cho từng từ (mở trang dictionary.cambridge.org). Cambridge không có API miễn phí nên chỉ mở liên kết.
- **⭐ Từ của tôi**: thêm từ tra được (tự ghi nghĩa tiếng Việt) vào ôn tập lặp lại ngắt quãng.
- Nút 📖 ở thẻ học, danh sách từ, kết quả tra từ, từ vựng bài nghe; bấm vào từ bất kỳ trong lời thoại bài nghe để tra.
- Lưu ý: trong bản xem trên Claude, kết nối ra ngoài có thể bị chặn → chỉ còn nút Cambridge; trên Sổ ôn tập (GitHub Pages) tra được bình thường.

## Cập nhật: 📚 Kho từ điển (`assets/js/wordhub.js`, `data/dictionary.json`)
- Duyệt ~1.700 từ (kho ILOW + từ bài nghe + Từ của tôi): tìm kiếm Anh/Việt, lọc theo cấp, từ loại, chủ đề, chữ cái A–Z, trạng thái (chưa học / đang học / đã thuộc).
- Trang chi tiết mỗi từ: phát âm Anh/Mỹ (giọng máy + audio thật nếu từ điển có), đọc chậm, **tách từng âm IPA** (bấm để mở khóa học âm), nghĩa Việt + ví dụ, định nghĩa Anh, đồng nghĩa/trái nghĩa, **video người bản xứ dùng từ (YouGlish, UK/US)**, câu có từ đó trong bài học ILOW, luyện nói được chấm điểm, ghi chú cá nhân, Cambridge Anh–Việt/Anh–Anh, cùng chủ đề.
- Gõ bất kỳ từ tiếng Anh nào (kể cả ngoài kho) → mở trang từ đó. Link trực tiếp: `#word-resilient`.

## Cập nhật: Mở rộng kho từ (`assets/js/wordbank2.js`, `wordbank3.js`)
- Thêm ~560 từ: mỗi cấp 4 chủ đề mới (A1: màu sắc & tính từ, con vật, nơi chốn, động từ; A2: thể thao, giao thông, nghề nghiệp, động từ; B1: nấu ăn, cơ thể, giao tiếp, cụm động từ; B2: năng lượng & thiên nhiên, mạng xã hội, trải nghiệm, cụm động từ; C1: y học, công nghệ & AI, lãnh đạo, collocation; C2: văn chương, động từ nâng cao, danh từ trừu tượng, thành ngữ).
- Tổng ~1.064 từ trong kho (10 chủ đề/cấp) + từ bài nghe ≈ 1.150 từ. Lộ trình vẫn bắt buộc 2 chủ đề cốt lõi mỗi lộ trình; chủ đề mở rộng được đưa vào buổi học mỗi ngày.

## Cập nhật: 🔗 Cụm động từ (`assets/js/wordbank4.js`)
- Thêm 150 cụm động từ (A2 → C2, gồm cả nhóm công việc) → tổng ~228 cụm động từ.
- Trang **🔗 Cụm động từ** (menu Từ vựng ▾, hoặc `#phrasal`): nhóm theo tiểu từ up / down / out / off / on / in / over / away / back / through / into, giải thích nghĩa của tiểu từ, màu theo trạng thái học, học thẻ theo nhóm, quiz **điền tiểu từ** vào câu.
- Tab **🧱 Cụm 3 từ** (vd: cut down on, put up with, look forward to): giải thích cấu tạo động từ + tiểu từ + giới từ và 4 quy tắc, bảng tô màu từng phần, quiz **điền giới từ cuối** và quiz **chọn câu đúng trật tự**. Thêm 25 cụm 3 từ mới (≈55 cụm 3 từ). Trang chi tiết mỗi cụm có thẻ “Cấu tạo cụm động từ”.

## Cập nhật: 🎓 Luyện thi Cambridge (`assets/js/exams-data.js`, `exams.js`, `data/cambridge_exams.json`)
- 5 kỳ thi: **Pre A1 Starters, A1 Movers, A2 Flyers** (thiếu nhi, có hình emoji) và **A2 Key (KET), B1 Preliminary (PET)** (có định nghĩa tiếng Anh). ~340 từ, danh sách do ILOW biên soạn theo chủ đề/độ khó (tham khảo, không phải danh sách chính thức).
- Mỗi kỳ thi: cấu trúc bài thi (thời gian, số phần, số câu), học thẻ 15 từ mới, danh sách từ có trạng thái học.
- Bài luyện thiếu nhi: nhìn hình chọn từ, nghe chọn hình, xếp chữ, đúng/sai, điền chữ thiếu, đề luyện 15 câu (ước lượng khiên 🛡️).
- Bài luyện KET/PET: đọc định nghĩa chọn từ, điền từ vào câu, viết chính tả theo định nghĩa, nghe chọn từ, chọn nghĩa, đề luyện 20 câu.
- Từ thi được đưa vào Kho từ điển, ôn tập lặp lại ngắt quãng và buổi học mỗi ngày. Góc trẻ em có nút mở nhanh Starters/Movers/Flyers.
- Mở rộng (`exams-data2.js`): ~590 từ thi (Starters 120, Movers 122, Flyers 120, KET 118, PET 108) + 30 câu hỏi thi Nói Phần 1 có câu mẫu (KET/PET).
- **🗣️ Luyện Nói theo đề**: thiếu nhi trả lời “What's this?” theo hình; KET/PET nghe câu hỏi giám khảo, xem câu mẫu, nói và được chấm điểm.

## Cập nhật: 🏅 Huy hiệu (`assets/js/badges.js`)
- 22 huy hiệu (học từ, thuộc từ, chuỗi ngày, buổi học, lộ trình, cấp độ, bài nghe, phát âm, ngữ pháp, cụm động từ, đề thi, XP…), hiện ở trang Tiến độ, có thanh tiến độ và thông báo khi mở khóa.


## ILOW = Internet Learning Online Web (nền tảng nhiều môn)
- **Cổng ILOW** (`assets/js/subjects.js`, trang mặc định): 8 khung môn học — 🇬🇧 Tiếng Anh (đang chạy), 🇯🇵 Nhật, 🇰🇷 Hàn, 🇨🇳 Trung, 📐 Toán, ⚛️ Lý, 🧪 Hóa, 🧬 Sinh (sắp ra mắt, có lộ trình & tính năng dự kiến, nút “Báo tôi khi ra mắt”).
- Thêm môn mới: khai báo trong `SUBJECTS` (id, nhóm, biểu tượng, màu, `status:"live"`, `section`) và viết module nội dung riêng; dùng lại lõi chung (tài khoản/đồng bộ, XP, chuỗi ngày, huy hiệu, thẻ ôn tập lặp lại, quiz, lộ trình mở khóa, buổi học mỗi ngày).
- **🤖 Cố vấn học tập** (ở cổng ILOW và trang Tiếng Anh): phân tích tiến độ (lộ trình, từ đến hạn ôn, buổi học hôm nay, ngữ pháp yếu, phát âm chưa đạt, chuỗi ngày) và đề xuất 3–4 việc kèm nút “Làm ›”. Khi chạy trong Claude: nút “✨ Lập kế hoạch bằng AI” để AI viết kế hoạch riêng (bước đầu của AI quản lý & định hướng người học).

## Cập nhật: 7 môn mới (`assets/js/subject-engine.js`, `sub-*.js`, `data/subjects.json`)
- **Bộ máy khóa học dùng chung**: chương → bài (lý thuyết / thẻ ghi nhớ / bài kiểm tra), mở khóa theo chương, thẻ ôn tập lặp lại ngắt quãng riêng từng môn (`srs:<môn>:…`), bài kiểm tra đạt ≥ 70% để hoàn thành, đề **tự sinh** (mỗi lần một đề mới), đọc mẫu theo ngôn ngữ (ja-JP, ko-KR, zh-CN).
- 🇯🇵 **Tiếng Nhật** (5 chương): Hiragana, Katakana, chào hỏi & số, ngữ pháp N5 đầu tiên, từ vựng N5.
- 🇰🇷 **Tiếng Hàn** (5 chương): nguyên âm, phụ âm & batchim, chào hỏi & 2 hệ số, ngữ pháp sơ cấp, từ vựng.
- 🇨🇳 **Tiếng Trung** (4 chương): Pinyin & thanh điệu, chào hỏi & số, ngữ pháp HSK 1, từ vựng HSK 1.
- 📐 **Toán** (9 chương): số học, phân số, phần trăm, lũy thừa & căn, phương trình bậc nhất, hình học, hàm số bậc nhất, phương trình bậc hai, thống kê & xác suất.
- ⚛️ **Vật lý** (7 chương): đơn vị SI, chuyển động, lực & Newton, áp suất, công & năng lượng, điện học, quang học.
- 🧪 **Hóa học** (4 chương): nguyên tử & 20 nguyên tố, hóa trị & công thức, mol, cân bằng phương trình.
- 🧬 **Sinh học** (6 chương): tế bào, cơ thể người, quang hợp & hô hấp, di truyền Mendel, ADN & ARN, sinh thái.
- Link trực tiếp: `#sub-ja`, `#sub-ko`, `#sub-zh`, `#sub-math`, `#sub-phys`, `#sub-chem`, `#sub-bio`.

## Cập nhật: 📚 Ngữ văn & 🧮 Soroban (`sub-van.js`, `sub-soroban.js`)
- **Ngữ văn** (7 chương): từ đơn/ghép/láy, từ loại, biện pháp tu từ (so sánh, nhân hóa, ẩn dụ, hoán dụ, điệp ngữ, nói quá, nói giảm nói tránh, liệt kê), chính tả (s/x, ch/tr, d/gi/r, hỏi/ngã), câu & dấu câu, văn học dân gian (thể loại, tục ngữ, ca dao), tác giả – tác phẩm, làm văn (kiểu văn bản, bố cục) + **luyện viết đoạn văn** (lưu bài, tự kiểm tra; trong Claude có AI chấm điểm & nhận xét).
- **Soroban** (5 chương): **bàn tính bấm được trên màn hình**, luyện đặt số, đọc số trên bàn tính, cộng trừ trực tiếp, công thức bạn nhỏ (bù 5), bạn lớn (bù 10), tính nhẩm dãy số và **Flash Anzan** (chọn số chữ số, số lượng, tốc độ, có phép trừ).
- Cổng ILOW có nhóm mới **📚 Ngữ văn & Kỹ năng**. Tổng 10 môn. Link: `#sub-van`, `#sub-soroban`.

## Cập nhật: Backend rõ ràng & AI 24/7 — xem `BACKEND.md`
- **Supabase Edge Function `ai-tutor`** (đã triển khai): cổng AI phía máy chủ dùng khóa bí mật, giới hạn lượt/ngày (khách 20, tài khoản 150, trần hệ thống 5000), nhật ký `ai_usage`, thống kê `ai_usage_daily`.
- **`assets/js/ai-backend.js`**: trên website, mọi tính năng AI (nhận xét phát âm, chấm câu/ngữ pháp, hội thoại xã giao, cố vấn học tập, chấm văn) tự chuyển sang dùng backend; trong Claude vẫn dùng AI của Claude.
- **Báo lỗi tự động**: lỗi JavaScript trên máy người dùng được gửi về bảng `client_errors` để sửa kịp thời.
- Bật AI: thêm secret `GEMINI_API_KEY` (Google Gemini) hoặc `ANTHROPIC_API_KEY` (Claude) trong Supabase (hướng dẫn chi tiết trong `BACKEND.md`).

## Cập nhật 24/11: Gia sư AI & nội dung mới
- **🤖 Gia sư AI** (`assets/js/tutor.js`): nút “Hỏi AI” ở mọi trang; tự biết đang ở môn/bài nào; gợi ý câu hỏi nhanh (giải thích lại, 3 câu luyện tập, kiểm tra, mẹo nhớ); lưu 30 tin gần nhất; Toán/Lý/Hóa dùng model mạnh hơn. Chạy bằng AI của Claude hoặc backend `ai-tutor` (cần khóa trong Supabase).
- **Tiếng Nhật**: chương **Kanji N5** (65 chữ: số, thời gian, con người, thiên nhiên, hành động + âm Hán Việt, âm On/Kun, từ ghép).
- **Toán THPT**: lượng giác cơ bản, mũ & logarit, cấp số cộng/nhân, đạo hàm (bài tập tự sinh).
- **Soroban**: chương nhân & chia nhẩm.
- **Luyện thi KET/PET**: dạng bài **đọc biển báo, tin nhắn, thông báo** (18 bài tự soạn).

## Cập nhật: Lý / Hóa / Sinh THPT, HSK 2 và 🎹 Piano (`sub-piano.js`)
- **Vật lý 12**: dao động điều hòa, sóng cơ & sóng dừng, điện xoay chiều.
- **Hóa 11–12**: dung dịch, pH & chất khí (24,79 L ở điều kiện chuẩn), hóa hữu cơ.
- **Sinh 12**: nguyên phân & giảm phân, di truyền quần thể (Hardy – Weinberg).
- **Tiếng Trung HSK 2**: ngữ pháp và 42 từ vựng.
- **Piano** (6 chương):
  - bàn phím bấm ra tiếng (Web Audio, không cần file âm thanh);
  - khuông nhạc SVG khóa Sol và khóa Fa;
  - đọc nốt có bài kiểm tra tự sinh và chế độ “đọc nốt nhanh – bấm phím”;
  - trường độ & nhịp, luyện tai;
  - tập đàn theo bản nhạc với 6 bài đã hết bản quyền.
  - Câu hỏi quiz có thể có `play()` để phát âm thanh (nút 🔊).

## Cập nhật: ảnh thật trong bài học
- `realPhoto(file, chú thích, tác giả)` trong `subject-engine.js` nhúng ảnh từ Wikimedia Commons, có ghi tác giả và link về trang ảnh.
  - Ảnh lấy từ bản thu nhỏ 960px trên upload.wikimedia.org.
  - Nếu lỗi thì thử qua `Special:FilePath`.
  - Nếu vẫn lỗi (ví dụ trong khung xem chặn ảnh ngoài) thì hiện nút “Bấm để xem ảnh thật”.
  - Service worker lưu ảnh vào bộ nhớ đệm để xem lại khi mất mạng.
- Có 12 ảnh, phân bố như sau:
  - Piano: đàn đại và đàn đứng, phím đàn, bàn tay chơi đàn;
  - Soroban: ảnh bàn tính;
  - Sinh: tế bào Elodea, tế bào máu (SEM), lục lạp, nguyên phân chóp rễ hành;
  - Lý: con lắc Newton, lăng kính tán sắc;
  - Hóa: tinh thể CuSO₄, magie cháy.
- Thêm ảnh mới: gọi `${realPhoto("Tên file trên Commons.jpg", "chú thích", "tác giả")}` trong `html` của bài, rồi thêm đường dẫn md5 (2 ký tự đầu) vào `PHOTO_PATHS`.

## Cập nhật: ảnh thật cho từ vựng tiếng Anh (`wordimg.js`)
- **Cách đặt ảnh:** chèn `<span class="wimg" data-w="từ" data-pos="n">` vào bất kỳ đâu. MutationObserver sẽ tự nạp ảnh qua Wikipedia REST API (`page/summary`, chỉ trả về ảnh có giấy phép tự do).
- **Nơi đã dùng:**
  - trang từ trong Kho từ điển;
  - thẻ ghi nhớ (kể cả buổi học hằng ngày);
  - danh sách từ theo chủ đề;
  - Góc trẻ em ở các chủ đề con vật, trái cây, đồ chơi, thời tiết.
- **Lọc ảnh:**
  - chỉ lấy ảnh cho danh từ;
  - có danh sách từ nhạy cảm bị chặn;
  - bỏ trang định hướng và các bài về bài hát, phim, công ty, nhân vật…;
  - bảng `WIMG_TITLE` chọn đúng nghĩa cho từ nhiều nghĩa (ví dụ orange → Orange (fruit)).
- **Lưu kết quả:** lưu trong `localStorage` (`ilow_wimg_v1`). Nút “ảnh không đúng?” ẩn ảnh của từ đó.

## Cập nhật: “Bạn là ai?” – hồ sơ người học theo cấp (`profile.js`)
- **Lần đầu vào:** chọn một trong 4 kiểu: 🧒 Tiểu học (lớp 1–5), 🧑‍🎓 THCS (6–9), 🎓 THPT (10–12), 💼 Người lớn. Sau đó chọn lớp và cỡ chữ (A / A+ / A++).
  - Lưu vào `progress.profile = { mode, grade, size }`, đồng bộ theo tài khoản.
  - Đổi lại bằng nút cấp học trên thanh đầu trang.
- **Gắn lớp cho chương:** `UNIT_GRADES` gắn `u.grades = [từ lớp, đến lớp]` cho các chương Toán, Lý, Hóa, Sinh, Văn, theo GDPT 2018 (KHTN 6–9 gồm Lý, Hóa, Sinh).
- **Mục “Dành cho bạn” ở cổng:** hiện các môn hợp với kiểu đã chọn (`MODE_SUBJECTS`), kèm số chương và tiến độ của đúng lớp. Phần chưa có thì báo “đang soạn” (`GRADE_SOON`).
- **Trang môn:** có bộ lọc “Lọc theo lớp” (lớp của mình có ⭐); mỗi chương có nhãn lớp.
- **Mở khóa chương:** chương của lớp mình và các lớp dưới mở sẵn; lớp trên mở dần; Người lớn mở hết.
- **Giao diện theo kiểu:**
  - Tiểu học: bật giao diện vui của Góc trẻ em, chữ to, nút to.
  - Người lớn: gọn hơn.
  - Cỡ chữ dùng CSS `zoom`.

## Cập nhật: Toán Tiểu học lớp 1 – 5 (`sub-math-th.js`)
- **26 chương** chèn vào đầu khóa Toán, mỗi chương gắn `grades:[lớp, lớp]`. Mỗi chương có bài học ngắn và 1–2 bài tập tự sinh.
- **Nội dung từng lớp:**
  - **Lớp 1:** số đến 10, so sánh; cộng trừ phạm vi 10; số đến 100; cộng trừ không nhớ; hình phẳng & xem giờ đúng.
  - **Lớp 2:** cộng trừ có nhớ & bài toán có lời; bảng nhân, chia 2 và 5; số đến 1000 (đọc số bằng chữ); đo lường, thời gian, tiền Việt Nam.
  - **Lớp 3:** bảng nhân, chia 2–9; nhân chia với số có một chữ số (có dư); số đến 100 000, làm tròn; chu vi, diện tích HCN và HV; biểu thức & tìm thành phần.
  - **Lớp 4:** số có nhiều chữ số (hàng, lớp, làm tròn); tính với số lớn; phân số; trung bình cộng, tổng – hiệu; yến tạ tấn, thế kỉ, m² và góc.
  - **Lớp 5:** số thập phân; tỉ số phần trăm; đổi đơn vị; tam giác, hình thang, hình tròn; thể tích; chuyển động đều.
- **Hàm hỗ trợ mới:**
  - `vnRead(n)` đọc số bằng chữ tiếng Việt (linh, mốt, lăm, không trăm…), dùng cho số dưới 1 000 000;
  - `clockSVG(h, m)` vẽ đồng hồ, `shapeSVG()` vẽ hình phẳng, `emoRow()` vẽ hàng hình để đếm;
  - `kq()` cho câu trắc nghiệm có đáp án to và tự đọc to (lớp 1–2); `ktq()` cho câu điền số.
- **Đáp án điền chấp nhận nhiều cách gõ:** 12345, 12.345 hoặc 12 345; “9 dư 2” hoặc “9 du 2”; dấu phẩy hoặc dấu chấm thập phân.
