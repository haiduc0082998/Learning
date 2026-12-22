/* ================= TIẾNG NHẬT – nền tảng (hướng tới JLPT N5) ================= */
SUBJECT_COURSES.ja = { lang:"ja-JP",
 note:"Tiếng Nhật dùng 3 bộ chữ: <b>Hiragana</b> (chữ mềm, viết từ thuần Nhật & ngữ pháp), <b>Katakana</b> (chữ cứng, viết từ mượn nước ngoài) và <b>Kanji</b> (chữ Hán). Hãy học Hiragana trước. Bấm 🔊 để nghe (cần máy có giọng đọc tiếng Nhật).",
 units:[
 { id:"hira", title:"Hiragana", icon:"あ", lessons:[
  { id:"hira-intro", t:"read", title:"Giới thiệu Hiragana", html:`
   <p>Hiragana có <b>46 chữ cơ bản</b>, mỗi chữ là <b>một âm tiết</b> (không phải một chữ cái). Bảng xếp theo hàng: nguyên âm <b>a – i – u – e – o</b>, rồi ghép với phụ âm k, s, t, n, h, m, y, r, w.</p>
   <table class="kt"><tr><th></th><th>a</th><th>i</th><th>u</th><th>e</th><th>o</th></tr>
   <tr><th>–</th><td><span class="say">あ</span>a</td><td><span class="say">い</span>i</td><td><span class="say">う</span>u</td><td><span class="say">え</span>e</td><td><span class="say">お</span>o</td></tr>
   <tr><th>k</th><td><span class="say">か</span>ka</td><td><span class="say">き</span>ki</td><td><span class="say">く</span>ku</td><td><span class="say">け</span>ke</td><td><span class="say">こ</span>ko</td></tr></table>
   <ul><li>Âm <b>u</b> đọc tròn môi nhẹ, gần “ư”.</li><li>し = <b>shi</b>, ち = <b>chi</b>, つ = <b>tsu</b>, ふ = <b>fu</b> là các âm “bất quy tắc”.</li>
   <li>ん (n) là chữ duy nhất đứng một mình như phụ âm.</li></ul>
   <p>Mẹo: học theo hàng, mỗi ngày 2 hàng, và luôn đọc to.</p>` },
  { id:"hira-1", t:"cards", title:"Hàng あ – か – さ", cards:`
あ|a
い|i
う|u
え|e
お|o
か|ka
き|ki
く|ku
け|ke
こ|ko
さ|sa
し|shi|không đọc “si”
す|su
せ|se
そ|so` },
  { id:"hira-2", t:"cards", title:"Hàng た – な – は", cards:`
た|ta
ち|chi|không đọc “ti”
つ|tsu
て|te
と|to
な|na
に|ni
ぬ|nu
ね|ne
の|no
は|ha|làm trợ từ thì đọc “wa”
ひ|hi
ふ|fu
へ|he|làm trợ từ thì đọc “e”
ほ|ho` },
  { id:"hira-3", t:"cards", title:"Hàng ま – や – ら – わ – ん", cards:`
ま|ma
み|mi
む|mu
め|me
も|mo
や|ya
ゆ|yu
よ|yo
ら|ra
り|ri
る|ru
れ|re
ろ|ro
わ|wa
を|o|chỉ dùng làm trợ từ tân ngữ
ん|n` },
  { id:"hira-q", t:"quiz", title:"Kiểm tra Hiragana", from:["hira-1","hira-2","hira-3"], n:15 },
  { id:"hira-dk", t:"read", title:"Âm đục, âm ghép, âm ngắt", html:`
   <p><b>Dấu tenten ( ゛)</b> làm âm “đục”: か→<span class="say">が</span> ga, さ→<span class="say">ざ</span> za, た→<span class="say">だ</span> da, は→<span class="say">ば</span> ba.
   <b>Dấu maru ( ゜)</b>: は→<span class="say">ぱ</span> pa.</p>
   <p><b>Âm ghép (yōon)</b>: chữ cột i + ゃゅょ nhỏ: き+ゃ = <span class="say">きゃ</span> kya, し+ゅ = <span class="say">しゅ</span> shu, ち+ょ = <span class="say">ちょ</span> cho.</p>
   <p><b>Âm ngắt</b>: っ nhỏ làm nhân đôi phụ âm sau: <span class="say">きって</span> kitte (con tem).</p>
   <p><b>Trường âm</b>: kéo dài nguyên âm: <span class="say">おかあさん</span> okaasan (mẹ), <span class="say">がっこう</span> gakkou (trường học).</p>` },
  { id:"hira-4", t:"cards", title:"Âm đục & âm ghép thường gặp", cards:`
が|ga
ぎ|gi
ぐ|gu
ざ|za
じ|ji
だ|da
で|de
ど|do
ば|ba
ぶ|bu
ぱ|pa
ぽ|po
きゃ|kya
しゃ|sha
ちゅ|chu
りょ|ryo` },
  { id:"hira-q2", t:"quiz", title:"Kiểm tra âm đục & âm ghép", from:["hira-4"], n:10 }
 ]},
 { id:"kata", title:"Katakana", icon:"ア", lessons:[
  { id:"kata-intro", t:"read", title:"Giới thiệu Katakana", html:`
   <p>Katakana có cùng 46 âm như Hiragana nhưng nét <b>thẳng, góc cạnh</b>. Dùng để viết <b>từ mượn</b> (コーヒー koohii – cà phê), tên nước ngoài, tiếng kêu, nhấn mạnh.</p>
   <p>Trường âm trong Katakana viết bằng dấu gạch <b>ー</b>: <span class="say">コーヒー</span>, <span class="say">ケーキ</span> (bánh ngọt).</p>
   <p>Cặp dễ nhầm: <b>シ</b> shi / <b>ツ</b> tsu, <b>ソ</b> so / <b>ン</b> n. Mẹo: nét của シ, ン “bay lên” từ dưới; ツ, ソ “rơi xuống” từ trên.</p>` },
  { id:"kata-1", t:"cards", title:"Hàng ア – カ – サ – タ", cards:`
ア|a
イ|i
ウ|u
エ|e
オ|o
カ|ka
キ|ki
ク|ku
ケ|ke
コ|ko
サ|sa
シ|shi
ス|su
セ|se
ソ|so
タ|ta
チ|chi
ツ|tsu
テ|te
ト|to` },
  { id:"kata-2", t:"cards", title:"Hàng ナ – ハ – マ – ヤ – ラ – ワ – ン", cards:`
ナ|na
ニ|ni
ヌ|nu
ネ|ne
ノ|no
ハ|ha
ヒ|hi
フ|fu
ヘ|he
ホ|ho
マ|ma
ミ|mi
ム|mu
メ|me
モ|mo
ヤ|ya
ユ|yu
ヨ|yo
ラ|ra
リ|ri
ル|ru
レ|re
ロ|ro
ワ|wa
ン|n` },
  { id:"kata-3", t:"cards", title:"Từ mượn bằng Katakana", cards:`
コーヒー|cà phê|koohii
テレビ|tivi|terebi
パン|bánh mì|pan
バス|xe buýt|basu
ホテル|khách sạn|hoteru
カメラ|máy ảnh|kamera
アイスクリーム|kem|aisukuriimu
ベトナム|Việt Nam|betonamu` },
  { id:"kata-q", t:"quiz", title:"Kiểm tra Katakana", from:["kata-1","kata-2","kata-3"], n:15 }
 ]},
 { id:"greet", title:"Chào hỏi & số đếm", icon:"👋", lessons:[
  { id:"greet-1", t:"cards", title:"Câu chào hỏi", cards:`
おはようございます|Chào buổi sáng (lịch sự)|ohayou gozaimasu
こんにちは|Xin chào (ban ngày)|konnichiwa
こんばんは|Chào buổi tối|konbanwa
さようなら|Tạm biệt|sayounara
ありがとうございます|Cảm ơn (lịch sự)|arigatou gozaimasu
すみません|Xin lỗi / Làm phiền|sumimasen
はじめまして|Rất vui được gặp lần đầu|hajimemashite
よろしくおねがいします|Mong được giúp đỡ|yoroshiku onegaishimasu
おやすみなさい|Chúc ngủ ngon|oyasuminasai
いただきます|(nói trước khi ăn)|itadakimasu
ごちそうさまでした|(nói sau khi ăn)|gochisousama deshita
はい|Vâng|hai
いいえ|Không|iie` },
  { id:"num-1", t:"cards", title:"Số đếm 1 – 10, 100, 1000", cards:`
いち|1|ichi · 一
に|2|ni · 二
さん|3|san · 三
よん|4|yon (shi) · 四
ご|5|go · 五
ろく|6|roku · 六
なな|7|nana (shichi) · 七
はち|8|hachi · 八
きゅう|9|kyuu · 九
じゅう|10|juu · 十
ひゃく|100|hyaku · 百
せん|1000|sen · 千` },
  { id:"num-read", t:"read", title:"Ghép số lớn", html:`
   <p>Ghép như tiếng Việt: <b>11</b> = じゅういち (mười-một), <b>20</b> = にじゅう (hai-mươi), <b>35</b> = さんじゅうご.</p>
   <p>Một số biến âm: <b>300</b> さんびゃく, <b>600</b> ろっぴゃく, <b>800</b> はっぴゃく, <b>3000</b> さんぜん, <b>8000</b> はっせん. Từ 10.000 dùng <b>まん</b>: 10.000 = いちまん.</p>
   <p>Hỏi giá: <span class="say">いくらですか</span> (ikura desu ka) – Bao nhiêu tiền?</p>` },
  { id:"greet-q", t:"quiz", title:"Kiểm tra chào hỏi & số", from:["greet-1","num-1"], n:12 }
 ]},
 { id:"n5g", title:"Ngữ pháp N5 đầu tiên", icon:"📘", lessons:[
  { id:"n5-desu", t:"read", title:"A は B です – A là B", html:`
   <p><b>は</b> (đọc <b>wa</b>) đánh dấu chủ đề; <b>です</b> (desu) = “là”, lịch sự.</p>
   <p><span class="say">わたしは がくせいです。</span> Watashi wa gakusei desu. – Tôi là học sinh.</p>
   <p>Phủ định: <b>じゃありません</b>: <span class="say">わたしは せんせいじゃありません。</span> – Tôi không phải giáo viên.</p>
   <p>Câu hỏi: thêm <b>か</b> cuối câu: <span class="say">あなたは ベトナムじんですか。</span> – Bạn là người Việt à?</p>
   <p>Sở hữu: <b>の</b>: <span class="say">わたしの ほん</span> – sách của tôi. Cũng: <b>も</b> = “cũng”: <span class="say">わたしも がくせいです。</span></p>` },
  { id:"n5-kore", t:"read", title:"これ・それ・あれ – Cái này, cái đó", html:`
   <p><b>これ</b> (cái này, gần người nói) · <b>それ</b> (cái đó, gần người nghe) · <b>あれ</b> (cái kia, xa cả hai) · <b>どれ</b> (cái nào?).</p>
   <p><span class="say">これは なんですか。</span> – Đây là cái gì? <span class="say">それは ペンです。</span> – Đó là cái bút.</p>
   <p>Chỉ nơi chốn: <b>ここ / そこ / あそこ / どこ</b>: <span class="say">トイレは どこですか。</span> – Nhà vệ sinh ở đâu?</p>` },
  { id:"n5-masu", t:"read", title:"Động từ đuôi ます", html:`
   <p>Dạng lịch sự hiện tại/tương lai: <b>～ます</b>; phủ định <b>～ません</b>; quá khứ <b>～ました</b>.</p>
   <p><span class="say">たべます</span> ăn · <span class="say">のみます</span> uống · <span class="say">いきます</span> đi · <span class="say">みます</span> xem · <span class="say">します</span> làm</p>
   <p>Trợ từ: <b>を</b> (o) tân ngữ: <span class="say">パンを たべます。</span> · <b>に / へ</b> hướng đến: <span class="say">がっこうに いきます。</span> · <b>で</b> nơi diễn ra / phương tiện: <span class="say">バスで いきます。</span></p>` },
  { id:"n5-q", t:"quiz", title:"Kiểm tra ngữ pháp", qs:[
   ["“Tôi là học sinh” là câu nào?",["わたしは がくせいです。","わたしを がくせいです。","わたしの がくせいです。"],0,"は đánh dấu chủ đề, です = là."],
   ["Trợ từ は trong câu đọc là gì?",["ha","wa","o"],1,"Khi làm trợ từ, は đọc là “wa”."],
   ["Thêm gì để biến câu thành câu hỏi?",["か","の","も"],0,"か ở cuối câu = câu hỏi."],
   ["“Sách của tôi”:",["わたしの ほん","わたしは ほん","ほんの わたし"],0,"の = của (sở hữu)."],
   ["“Cái kia” (xa cả hai người):",["これ","それ","あれ"],2,"あれ = cái kia."],
   ["“Nhà vệ sinh ở đâu?”",["トイレは どこですか。","トイレは なんですか。","トイレは だれですか。"],0,"どこ = ở đâu."],
   ["Phủ định của たべます:",["たべません","たべました","たべましょう"],0,"～ません = không làm."],
   ["“Ăn bánh mì”: パン__ たべます",["を","に","で"],0,"を đánh dấu tân ngữ."],
   ["“Đi bằng xe buýt”: バス__ いきます",["で","を","は"],0,"で = bằng (phương tiện)."],
   ["Quá khứ của いきます:",["いきました","いきません","いきます"],0,"～ました = đã làm."]], n:10 }
 ]},
 { id:"kanji", title:"Kanji N5 đầu tiên", icon:"漢", lessons:[
  { id:"kj-read", t:"read", title:"Học Kanji thế nào?", html:`
   <p>Mỗi Kanji có <b>nghĩa</b> và thường có 2 kiểu đọc: <b>âm On</b> (gốc Hán, viết bằng katakana trong từ điển) và <b>âm Kun</b> (thuần Nhật, viết bằng hiragana).</p>
   <p>Ví dụ 山 (SƠN – núi): âm On <b>さん</b> trong <span class="say">ふじさん</span> (núi Phú Sĩ), âm Kun <b>やま</b> khi đứng một mình: <span class="say">やま</span>.</p>
   <p>Người Việt có lợi thế: nhiều Kanji có <b>âm Hán Việt</b> giúp đoán nghĩa (学 HỌC, 生 SINH → 学生 = học sinh).</p>
   <p>Mẹo: học Kanji qua từ vựng, mỗi ngày 5–10 chữ, luôn ôn lại bằng thẻ.</p>` },
  { id:"kj-1", t:"cards", title:"Số đếm & tiền", cards:`
一|NHẤT – một|いち · ひと(つ)
二|NHỊ – hai|に · ふた(つ)
三|TAM – ba|さん · みっ(つ)
四|TỨ – bốn|し · よん · よっ(つ)
五|NGŨ – năm|ご · いつ(つ)
六|LỤC – sáu|ろく · むっ(つ)
七|THẤT – bảy|しち · なな
八|BÁT – tám|はち · やっ(つ)
九|CỬU – chín|きゅう · く
十|THẬP – mười|じゅう · とお
百|BÁCH – trăm|ひゃく
千|THIÊN – nghìn|せん
万|VẠN – mười nghìn|まん
円|VIÊN – đồng yên|えん` },
  { id:"kj-2", t:"cards", title:"Ngày tháng & thời gian", cards:`
日|NHẬT – ngày, mặt trời|にち · ひ
月|NGUYỆT – tháng, mặt trăng|げつ · がつ · つき
火|HỎA – lửa (thứ Ba)|か · ひ
水|THỦY – nước (thứ Tư)|すい · みず
木|MỘC – cây (thứ Năm)|もく · き
金|KIM – vàng, tiền (thứ Sáu)|きん · かね
土|THỔ – đất (thứ Bảy)|ど · つち
年|NIÊN – năm|ねん · とし
時|THỜI – giờ|じ · とき
分|PHÂN – phút; chia|ふん · わ(かる)
今|KIM – bây giờ|こん · いま
週|CHU – tuần|しゅう
午|NGỌ – trưa|ご
前|TIỀN – trước|ぜん · まえ
後|HẬU – sau|ご · あと` },
  { id:"kj-3", t:"cards", title:"Con người & cơ thể", cards:`
人|NHÂN – người|じん · にん · ひと
子|TỬ – con|し · こ
女|NỮ – phụ nữ|じょ · おんな
男|NAM – đàn ông|だん · おとこ
父|PHỤ – bố|ふ · ちち
母|MẪU – mẹ|ぼ · はは
友|HỮU – bạn|ゆう · とも
名|DANH – tên|めい · な
口|KHẨU – miệng|こう · くち
目|MỤC – mắt|もく · め
耳|NHĨ – tai|じ · みみ
手|THỦ – tay|しゅ · て
足|TÚC – chân|そく · あし` },
  { id:"kj-4", t:"cards", title:"Thiên nhiên, trường lớp, hành động", cards:`
山|SƠN – núi|さん · やま
川|XUYÊN – sông|せん · かわ
天|THIÊN – trời|てん
気|KHÍ – khí, tinh thần|き
雨|VŨ – mưa|う · あめ
学|HỌC – học|がく · まな(ぶ)
校|HIỆU – trường|こう
先|TIÊN – trước|せん · さき
生|SINH – sống, sinh ra|せい · い(きる)
大|ĐẠI – to|だい · おお(きい)
小|TIỂU – nhỏ|しょう · ちい(さい)
上|THƯỢNG – trên|じょう · うえ
下|HẠ – dưới|か · した
中|TRUNG – giữa, trong|ちゅう · なか
本|BẢN – sách, gốc|ほん · もと
食|THỰC – ăn|しょく · た(べる)
飲|ẨM – uống|いん · の(む)
見|KIẾN – nhìn|けん · み(る)
行|HÀNH – đi|こう · い(く)
来|LAI – đến|らい · く(る)
語|NGỮ – ngôn ngữ|ご
話|THOẠI – nói chuyện|わ · はな(す)
何|HÀ – cái gì|なに · なん` },
  { id:"kj-words", t:"read", title:"Ghép Kanji thành từ", html:`
   <table class="kt"><tr><th>Từ</th><th>Đọc</th><th>Hán Việt</th><th>Nghĩa</th></tr>
   <tr><td>学生</td><td><span class="say">がくせい</span></td><td>HỌC SINH</td><td>học sinh</td></tr><tr><td>先生</td><td><span class="say">せんせい</span></td><td>TIÊN SINH</td><td>giáo viên</td></tr>
   <tr><td>日本</td><td><span class="say">にほん</span></td><td>NHẬT BẢN</td><td>Nhật Bản</td></tr><tr><td>日本語</td><td><span class="say">にほんご</span></td><td>NHẬT BẢN NGỮ</td><td>tiếng Nhật</td></tr>
   <tr><td>大学</td><td><span class="say">だいがく</span></td><td>ĐẠI HỌC</td><td>đại học</td></tr><tr><td>今日</td><td><span class="say">きょう</span></td><td>(đặc biệt)</td><td>hôm nay</td></tr>
   <tr><td>天気</td><td><span class="say">てんき</span></td><td>THIÊN KHÍ</td><td>thời tiết</td></tr><tr><td>午前</td><td><span class="say">ごぜん</span></td><td>NGỌ TIỀN</td><td>buổi sáng (AM)</td></tr>
   <tr><td>午後</td><td><span class="say">ごご</span></td><td>NGỌ HẬU</td><td>buổi chiều (PM)</td></tr><tr><td>何時</td><td><span class="say">なんじ</span></td><td>HÀ THỜI</td><td>mấy giờ?</td></tr></table>
   <p>Thứ trong tuần dùng Kanji ngũ hành: 月曜日 (thứ Hai), 火曜日, 水曜日, 木曜日, 金曜日, 土曜日, 日曜日 (Chủ nhật).</p>` },
  { id:"kj-q", t:"quiz", title:"Kiểm tra Kanji N5", from:["kj-1","kj-2","kj-3","kj-4"], n:15 }
 ]},
 { id:"n5v", title:"Từ vựng N5 cơ bản", icon:"🃏", lessons:[
  { id:"n5v-1", t:"cards", title:"Người & gia đình", cards:`
わたし|tôi|watashi
あなた|bạn|anata
せんせい|giáo viên|sensei · 先生
がくせい|học sinh|gakusei · 学生
ともだち|bạn bè|tomodachi
かぞく|gia đình|kazoku
ちち|bố (mình)|chichi
はは|mẹ (mình)|haha
あに|anh trai (mình)|ani
あね|chị gái (mình)|ane
ひと|người|hito · 人
なまえ|tên|namae` },
  { id:"n5v-2", t:"cards", title:"Đồ vật & nơi chốn", cards:`
ほん|sách|hon · 本
ペン|bút|pen
かばん|cặp, túi|kaban
みず|nước|mizu · 水
ごはん|cơm, bữa ăn|gohan
いえ|nhà|ie · 家
がっこう|trường học|gakkou · 学校
えき|nhà ga|eki · 駅
みせ|cửa hàng|mise · 店
くるま|xe ô tô|kuruma · 車
でんしゃ|tàu điện|densha
とけい|đồng hồ|tokei` },
  { id:"n5v-3", t:"cards", title:"Thời gian & tính từ", cards:`
きょう|hôm nay|kyou
あした|ngày mai|ashita
きのう|hôm qua|kinou
いま|bây giờ|ima
あさ|buổi sáng|asa
よる|buổi tối|yoru
おおきい|to, lớn|ookii
ちいさい|nhỏ|chiisai
たかい|cao, đắt|takai
やすい|rẻ|yasui
おいしい|ngon|oishii
たのしい|vui|tanoshii` },
  { id:"n5v-q", t:"quiz", title:"Kiểm tra từ vựng N5", from:["n5v-1","n5v-2","n5v-3"], n:15 }
 ]}
]};
