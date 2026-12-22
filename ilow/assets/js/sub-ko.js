/* ================= TIẾNG HÀN – nền tảng (hướng tới TOPIK I) ================= */
SUBJECT_COURSES.ko = { lang:"ko-KR",
 note:"Chữ Hàn (<b>Hangul</b>) ghép từ phụ âm + nguyên âm thành từng <b>khối âm tiết</b>, rất dễ học: chỉ vài ngày là đọc được. Bấm 🔊 để nghe (cần máy có giọng đọc tiếng Hàn).",
 units:[
 { id:"vow", title:"Nguyên âm Hangul", icon:"ㅏ", lessons:[
  { id:"hg-intro", t:"read", title:"Hangul hoạt động thế nào?", html:`
   <p>Mỗi âm tiết là một khối gồm: <b>phụ âm đầu + nguyên âm (+ phụ âm cuối)</b>.</p>
   <p>ㄱ (g) + ㅏ (a) = <span class="say">가</span> ga · ㄴ (n) + ㅏ = <span class="say">나</span> na · ㅎ + ㅏ + ㄴ = <span class="say">한</span> han</p>
   <p>Nếu âm tiết bắt đầu bằng nguyên âm, viết phụ âm câm <b>ㅇ</b> phía trước: <span class="say">아</span> a, <span class="say">오</span> o.</p>
   <p>Nguyên âm dọc (ㅏ ㅓ ㅣ) đặt <b>bên phải</b> phụ âm; nguyên âm ngang (ㅗ ㅜ ㅡ) đặt <b>bên dưới</b>.</p>` },
  { id:"vow-1", t:"cards", title:"10 nguyên âm cơ bản", cards:`
아|a|ㅏ
야|ya|ㅑ
어|eo (ơ)|ㅓ
여|yeo (yơ)|ㅕ
오|o|ㅗ
요|yo|ㅛ
우|u|ㅜ
유|yu|ㅠ
으|eu (ư)|ㅡ
이|i|ㅣ` },
  { id:"vow-2", t:"cards", title:"Nguyên âm ghép", cards:`
애|ae (e)|ㅐ
에|e (ê)|ㅔ
와|wa|ㅘ
워|wo (uơ)|ㅝ
위|wi (uy)|ㅟ
의|ui (ưi)|ㅢ
외|oe (uê)|ㅚ
왜|wae (oe)|ㅙ` },
  { id:"vow-q", t:"quiz", title:"Kiểm tra nguyên âm", from:["vow-1","vow-2"], n:12 }
 ]},
 { id:"con", title:"Phụ âm Hangul", icon:"ㄱ", lessons:[
  { id:"con-1", t:"cards", title:"14 phụ âm cơ bản (ghép với ㅏ)", cards:`
가|ga|ㄱ (g/k)
나|na|ㄴ (n)
다|da|ㄷ (d/t)
라|ra|ㄹ (r/l)
마|ma|ㅁ (m)
바|ba|ㅂ (b/p)
사|sa|ㅅ (s)
아|a|ㅇ (câm ở đầu, “ng” ở cuối)
자|ja|ㅈ (j)
차|cha|ㅊ (ch bật hơi)
카|ka|ㅋ (k bật hơi)
타|ta|ㅌ (t bật hơi)
파|pa|ㅍ (p bật hơi)
하|ha|ㅎ (h)` },
  { id:"con-2", t:"cards", title:"5 phụ âm căng (đôi)", cards:`
까|kka|ㄲ (k căng)
따|tta|ㄸ (t căng)
빠|ppa|ㅃ (p căng)
싸|ssa|ㅆ (s căng)
짜|jja|ㅉ (ch căng)` },
  { id:"batchim", t:"read", title:"Phụ âm cuối (batchim)", html:`
   <p>Phụ âm đứng ở <b>đáy</b> khối gọi là <b>batchim</b>. Chỉ có 7 cách đọc:</p>
   <ul><li>ㄱ ㅋ ㄲ → <b>k</b>: <span class="say">한국</span> Hanguk (Hàn Quốc)</li><li>ㄴ → <b>n</b>: <span class="say">산</span> san (núi)</li>
   <li>ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ → <b>t</b>: <span class="say">옷</span> ot (quần áo)</li><li>ㄹ → <b>l</b>: <span class="say">물</span> mul (nước)</li>
   <li>ㅁ → <b>m</b>: <span class="say">밤</span> bam (đêm)</li><li>ㅂ ㅍ → <b>p</b>: <span class="say">밥</span> bap (cơm)</li><li>ㅇ → <b>ng</b>: <span class="say">방</span> bang (phòng)</li></ul>
   <p><b>Nối âm</b>: batchim + âm tiết bắt đầu bằng ㅇ thì đọc nối: <span class="say">한국어</span> = Han-gu-geo (tiếng Hàn).</p>` },
  { id:"con-q", t:"quiz", title:"Kiểm tra phụ âm", from:["con-1","con-2"], n:12 }
 ]},
 { id:"kgreet", title:"Chào hỏi & số đếm", icon:"👋", lessons:[
  { id:"kg-1", t:"cards", title:"Câu chào hỏi", cards:`
안녕하세요|Xin chào|annyeonghaseyo
안녕히 가세요|Tạm biệt (người ở lại nói)|annyeonghi gaseyo
안녕히 계세요|Tạm biệt (người đi nói)|annyeonghi gyeseyo
감사합니다|Cảm ơn (trang trọng)|gamsahamnida
고마워요|Cảm ơn (thân mật lịch sự)|gomawoyo
죄송합니다|Xin lỗi (trang trọng)|joesonghamnida
괜찮아요|Không sao|gwaenchanayo
네|Vâng|ne
아니요|Không|aniyo
처음 뵙겠습니다|Rất hân hạnh được gặp|cheoeum boepgetseumnida
잘 먹겠습니다|(nói trước khi ăn)|jal meokgetseumnida
사랑해요|Tôi yêu bạn|saranghaeyo` },
  { id:"kn-read", t:"read", title:"Hai hệ số đếm", html:`
   <p>Tiếng Hàn có <b>2 hệ số</b>:</p>
   <ul><li><b>Số Hán Hàn</b> (일, 이, 삼…) dùng cho: ngày tháng, tiền, số điện thoại, phút.</li>
   <li><b>Số thuần Hàn</b> (하나, 둘, 셋…) dùng cho: đếm đồ vật, tuổi, giờ.</li></ul>
   <p>Ví dụ: <span class="say">세 시 삼십 분</span> = 3 giờ 30 phút (giờ dùng thuần Hàn, phút dùng Hán Hàn).</p>` },
  { id:"kn-1", t:"cards", title:"Số Hán Hàn", cards:`
일|1|il
이|2|i
삼|3|sam
사|4|sa
오|5|o
육|6|yuk
칠|7|chil
팔|8|pal
구|9|gu
십|10|sip
백|100|baek
천|1000|cheon
만|10.000|man` },
  { id:"kn-2", t:"cards", title:"Số thuần Hàn", cards:`
하나|1|hana (한 khi đứng trước danh từ)
둘|2|dul (두)
셋|3|set (세)
넷|4|net (네)
다섯|5|daseot
여섯|6|yeoseot
일곱|7|ilgop
여덟|8|yeodeol
아홉|9|ahop
열|10|yeol` },
  { id:"kg-q", t:"quiz", title:"Kiểm tra chào hỏi & số", from:["kg-1","kn-1","kn-2"], n:12 }
 ]},
 { id:"kgram", title:"Ngữ pháp sơ cấp", icon:"📘", lessons:[
  { id:"kgr-1", t:"read", title:"N입니다 / N이에요·예요 – là N", html:`
   <p>Trang trọng: <b>N + 입니다</b>: <span class="say">저는 학생입니다.</span> – Tôi là học sinh.</p>
   <p>Thân mật lịch sự: danh từ có batchim + <b>이에요</b>, không batchim + <b>예요</b>: <span class="say">학생이에요</span> · <span class="say">의사예요</span> (là bác sĩ).</p>
   <p>Hỏi: <b>입니까?</b> / <b>이에요?</b>: <span class="say">한국 사람이에요?</span> – Bạn là người Hàn à?</p>` },
  { id:"kgr-2", t:"read", title:"Tiểu từ 은/는, 이/가, 을/를", html:`
   <ul><li><b>은/는</b> – chủ đề (có batchim dùng 은, không có dùng 는): <span class="say">저는 베트남 사람이에요.</span></li>
   <li><b>이/가</b> – chủ ngữ, nhấn mạnh/giới thiệu thông tin mới: <span class="say">비가 와요.</span> – Trời mưa.</li>
   <li><b>을/를</b> – tân ngữ: <span class="say">밥을 먹어요.</span> – Ăn cơm. <span class="say">커피를 마셔요.</span> – Uống cà phê.</li></ul>` },
  { id:"kgr-3", t:"read", title:"Đuôi động từ -아요/어요", html:`
   <p>Đuôi thân mật lịch sự hay dùng nhất: thân động từ có nguyên âm <b>ㅏ, ㅗ</b> + <b>아요</b>; còn lại + <b>어요</b>; 하다 → <b>해요</b>.</p>
   <p><span class="say">가요</span> (가다: đi) · <span class="say">먹어요</span> (먹다: ăn) · <span class="say">공부해요</span> (공부하다: học) · <span class="say">좋아요</span> (좋다: tốt, thích)</p>
   <p>Phủ định: <b>안</b> + động từ: <span class="say">안 가요</span> – không đi.</p>` },
  { id:"kgr-q", t:"quiz", title:"Kiểm tra ngữ pháp", qs:[
   ["“Tôi là học sinh” (trang trọng):",["저는 학생입니다.","저를 학생입니다.","저가 학생입니다."],0,"은/는 chủ đề + 입니다."],
   ["학생 + __ (là):",["이에요","예요","을요"],0,"학생 có batchim (ㅇ) → 이에요."],
   ["의사 + __ (là):",["예요","이에요","입니까요"],0,"의사 không batchim → 예요."],
   ["밥__ 먹어요 (ăn cơm):",["을","를","는"],0,"밥 có batchim → 을."],
   ["커피__ 마셔요:",["를","을","이"],0,"커피 không batchim → 를."],
   ["저__ 베트남 사람이에요 (chủ đề):",["는","은","를"],0,"저 không batchim → 는."],
   ["가다 → đuôi -아요/어요:",["가요","가어요","갑요"],0,"가 + 아요 → 가요 (rút gọn)."],
   ["공부하다 →",["공부해요","공부하어요","공부하아요"],0,"하다 → 해요."],
   ["“Không đi”:",["안 가요","가 안요","가요 안"],0,"안 đứng trước động từ."],
   ["Phụ âm cuối ㅂ trong 밥 đọc là:",["p","b","m"],0,"ㅂ ở cuối đọc thành p."]], n:10 }
 ]},
 { id:"kvoc", title:"Từ vựng sơ cấp", icon:"🃏", lessons:[
  { id:"kv-1", t:"cards", title:"Người, nơi chốn, đồ vật", cards:`
저|tôi (khiêm tốn)|jeo
친구|bạn bè|chingu
선생님|giáo viên|seonsaengnim
학생|học sinh|haksaeng
가족|gia đình|gajok
학교|trường học|hakgyo
집|nhà|jip
회사|công ty|hoesa
식당|nhà hàng|sikdang
물|nước|mul
밥|cơm|bap
책|sách|chaek` },
  { id:"kv-2", t:"cards", title:"Động từ & tính từ", cards:`
가다|đi|gada
오다|đến|oda
먹다|ăn|meokda
마시다|uống|masida
보다|xem, nhìn|boda
하다|làm|hada
공부하다|học|gongbuhada
좋다|tốt, thích|jota
크다|to|keuda
작다|nhỏ|jakda
맛있다|ngon|masitda
예쁘다|đẹp|yeppeuda` },
  { id:"kv-q", t:"quiz", title:"Kiểm tra từ vựng", from:["kv-1","kv-2"], n:15 }
 ]}
]};
