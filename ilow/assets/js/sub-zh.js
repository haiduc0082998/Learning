/* ================= TIẾNG TRUNG – nền tảng (hướng tới HSK 1) ================= */
SUBJECT_COURSES.zh = { lang:"zh-CN",
 note:"Tiếng Trung (phổ thông) dùng <b>chữ Hán</b> và phiên âm <b>Pinyin</b> với <b>4 thanh điệu</b>. Thanh điệu đổi nghĩa của từ, nên hãy luôn học từ kèm thanh. Bấm 🔊 để nghe (cần máy có giọng đọc tiếng Trung).",
 units:[
 { id:"pinyin", title:"Pinyin & thanh điệu", icon:"ā", lessons:[
  { id:"py-intro", t:"read", title:"4 thanh điệu", html:`
   <table class="kt"><tr><th>Thanh</th><th>Dấu</th><th>Cách đọc</th><th>Ví dụ</th></tr>
   <tr><td>1</td><td>ā</td><td>cao, đều, kéo dài (gần “a” không dấu, cao)</td><td><span class="say">妈</span> mā – mẹ</td></tr>
   <tr><td>2</td><td>á</td><td>đi lên (gần dấu sắc)</td><td><span class="say">麻</span> má – cây gai</td></tr>
   <tr><td>3</td><td>ǎ</td><td>xuống thấp rồi lên (gần dấu hỏi)</td><td><span class="say">马</span> mǎ – con ngựa</td></tr>
   <tr><td>4</td><td>à</td><td>rơi mạnh từ cao xuống (gần dấu huyền mạnh)</td><td><span class="say">骂</span> mà – mắng</td></tr></table>
   <p>Thanh nhẹ (không dấu): đọc ngắn, nhẹ: <span class="say">吗</span> ma (trợ từ hỏi).</p>
   <p><b>Biến điệu</b>: hai thanh 3 liền nhau thì thanh đầu đọc thành thanh 2: <span class="say">你好</span> nǐ hǎo → ní hǎo.</p>` },
  { id:"py-sound", t:"read", title:"Âm khó với người Việt", html:`
   <ul><li><b>zh, ch, sh, r</b>: uốn lưỡi: <span class="say">中</span> zhōng, <span class="say">吃</span> chī, <span class="say">是</span> shì, <span class="say">人</span> rén.</li>
   <li><b>z, c, s</b>: đầu lưỡi thẳng; <b>c</b> đọc như “ts” bật hơi: <span class="say">菜</span> cài.</li>
   <li><b>j, q, x</b>: mặt lưỡi; <b>q</b> ≈ “ch” bật hơi, <b>x</b> ≈ “x” mềm: <span class="say">去</span> qù, <span class="say">谢</span> xiè.</li>
   <li><b>ü</b>: tròn môi đọc “i”: <span class="say">女</span> nǚ, <span class="say">绿</span> lǜ.</li></ul>` },
  { id:"py-q", t:"quiz", title:"Kiểm tra thanh điệu", qs:[
   ["mā mang thanh mấy?",["Thanh 1","Thanh 2","Thanh 3","Thanh 4"],0,"Dấu ngang ¯ = thanh 1."],
   ["mǎ mang thanh mấy?",["Thanh 3","Thanh 2","Thanh 4","Thanh 1"],0,"Dấu ˇ = thanh 3."],
   ["Thanh 4 đọc thế nào?",["Rơi mạnh từ cao xuống","Đi lên","Cao đều","Xuống rồi lên"],0,"Thanh 4 = rơi mạnh."],
   ["你好 nǐ hǎo thực tế đọc là:",["ní hǎo","nǐ hāo","nì hào"],0,"3 + 3 → 2 + 3."],
   ["Chữ nào nghĩa là “mẹ”?",["妈 mā","马 mǎ","骂 mà"],0,"妈 mā = mẹ."],
   ["Âm uốn lưỡi là nhóm nào?",["zh ch sh r","z c s","j q x"],0,"zh ch sh r là âm uốn lưỡi."],
   ["“q” trong 去 qù gần với:",["ch bật hơi","k","g"],0,"q ≈ “ch” bật hơi."],
   ["吗 ma mang thanh gì?",["Thanh nhẹ","Thanh 1","Thanh 3"],0,"Không dấu = thanh nhẹ."]], n:8 }
 ]},
 { id:"zgreet", title:"Chào hỏi & số đếm", icon:"👋", lessons:[
  { id:"zg-1", t:"cards", title:"Câu chào hỏi", cards:`
你好|Xin chào|nǐ hǎo
您好|Xin chào (kính trọng)|nín hǎo
谢谢|Cảm ơn|xièxie
不客气|Không có gì|bú kèqi
对不起|Xin lỗi|duìbuqǐ
没关系|Không sao|méi guānxi
再见|Tạm biệt|zàijiàn
早上好|Chào buổi sáng|zǎoshang hǎo
请问|Xin hỏi|qǐngwèn
你叫什么名字？|Bạn tên là gì?|nǐ jiào shénme míngzi
我叫…|Tôi tên là…|wǒ jiào…
很高兴认识你|Rất vui được biết bạn|hěn gāoxìng rènshi nǐ` },
  { id:"zn-1", t:"cards", title:"Số đếm", cards:`
一|1|yī
二|2|èr
三|3|sān
四|4|sì
五|5|wǔ
六|6|liù
七|7|qī
八|8|bā
九|9|jiǔ
十|10|shí
百|100|bǎi
千|1000|qiān
两|2 (khi đếm vật: 两个)|liǎng` },
  { id:"zn-read", t:"read", title:"Ghép số & hỏi giá", html:`
   <p>Ghép số như tiếng Việt: <b>11</b> 十一 shíyī · <b>20</b> 二十 èrshí · <b>35</b> 三十五 sānshíwǔ · <b>100</b> 一百 yìbǎi.</p>
   <p>Đếm đồ vật dùng <b>lượng từ</b>, phổ biến nhất là <b>个</b> gè: <span class="say">两个人</span> liǎng ge rén – hai người.</p>
   <p>Hỏi giá: <span class="say">多少钱？</span> duōshao qián? – Bao nhiêu tiền? · <span class="say">太贵了！</span> tài guì le – Đắt quá!</p>` },
  { id:"zg-q", t:"quiz", title:"Kiểm tra chào hỏi & số", from:["zg-1","zn-1"], n:12 }
 ]},
 { id:"zgram", title:"Ngữ pháp HSK 1", icon:"📘", lessons:[
  { id:"zgr-1", t:"read", title:"是, 吗, 不 – là, câu hỏi, phủ định", html:`
   <p><b>是</b> shì = là: <span class="say">我是学生。</span> Wǒ shì xuéshēng. – Tôi là học sinh.</p>
   <p><b>吗</b> ma cuối câu tạo câu hỏi có/không: <span class="say">你是老师吗？</span> – Bạn là giáo viên à?</p>
   <p><b>不</b> bù = không (phủ định hiện tại/tương lai): <span class="say">我不是老师。</span> Trước thanh 4, 不 đọc <b>bú</b>: 不是 bú shì.</p>
   <p><b>没</b> méi phủ định “có” và quá khứ: <span class="say">我没有钱。</span> – Tôi không có tiền.</p>` },
  { id:"zgr-2", t:"read", title:"Tính từ với 很, sở hữu 的", html:`
   <p>Tính từ làm vị ngữ thường có <b>很</b> hěn (rất) đi kèm, không dùng 是: <span class="say">她很漂亮。</span> – Cô ấy (rất) đẹp. ❌ 她是漂亮.</p>
   <p><b>的</b> de = của: <span class="say">我的书</span> – sách của tôi. Với người thân có thể bỏ 的: <span class="say">我妈妈</span>.</p>
   <p>Trật tự câu: <b>Chủ ngữ + Thời gian + Nơi chốn + Động từ + Tân ngữ</b>: <span class="say">我明天在家看书。</span> – Ngày mai tôi đọc sách ở nhà.</p>` },
  { id:"zgr-q", t:"quiz", title:"Kiểm tra ngữ pháp", qs:[
   ["“Tôi là học sinh”:",["我是学生。","我很学生。","我学生是。"],0,"Chủ ngữ + 是 + danh từ."],
   ["Thêm gì để tạo câu hỏi có/không?",["吗","的","很"],0,"吗 ở cuối câu."],
   ["“Tôi không phải giáo viên”:",["我不是老师。","我没是老师。","我是不老师。"],0,"不 + 是."],
   ["不是 đọc là:",["bú shì","bù shì","bū shì"],0,"不 trước thanh 4 → bú."],
   ["“Cô ấy rất đẹp”:",["她很漂亮。","她是漂亮。","她漂亮是。"],0,"Tính từ dùng 很, không dùng 是."],
   ["“Sách của tôi”:",["我的书","书的我","我书的"],0,"的 = của."],
   ["“Tôi không có tiền”:",["我没有钱。","我不有钱。","我有没钱。"],0,"有 phủ định bằng 没."],
   ["Trật tự đúng:",["我明天在家看书。","我看书明天在家。","明天看书我在家。"],0,"Chủ ngữ + thời gian + nơi chốn + động từ + tân ngữ."]], n:8 }
 ]},
 { id:"hsk1", title:"Từ vựng HSK 1", icon:"🃏", lessons:[
  { id:"h1-1", t:"cards", title:"Người & gia đình", cards:`
我|tôi|wǒ
你|bạn|nǐ
他|anh ấy|tā
她|cô ấy|tā
我们|chúng tôi|wǒmen
爸爸|bố|bàba
妈妈|mẹ|māma
儿子|con trai|érzi
女儿|con gái|nǚ'ér
朋友|bạn bè|péngyou
老师|giáo viên|lǎoshī
学生|học sinh|xuéshēng
医生|bác sĩ|yīshēng` },
  { id:"h1-2", t:"cards", title:"Động từ thường dùng", cards:`
吃|ăn|chī
喝|uống|hē
去|đi|qù
来|đến|lái
看|xem, nhìn|kàn
听|nghe|tīng
说|nói|shuō
读|đọc|dú
写|viết|xiě
买|mua|mǎi
做|làm|zuò
住|ở, sống|zhù
喜欢|thích|xǐhuan
认识|quen biết|rènshi` },
  { id:"h1-3", t:"cards", title:"Đồ vật, nơi chốn, thời gian", cards:`
书|sách|shū
水|nước|shuǐ
米饭|cơm|mǐfàn
茶|trà|chá
家|nhà|jiā
学校|trường học|xuéxiào
商店|cửa hàng|shāngdiàn
医院|bệnh viện|yīyuàn
今天|hôm nay|jīntiān
明天|ngày mai|míngtiān
昨天|hôm qua|zuótiān
现在|bây giờ|xiànzài
大|to|dà
小|nhỏ|xiǎo
好|tốt|hǎo` },
  { id:"h1-q", t:"quiz", title:"Kiểm tra từ vựng HSK 1", from:["h1-1","h1-2","h1-3"], n:15 }
 ]}
]};

/* ---------- HSK 2 ---------- */
SUBJECT_COURSES.zh.units.push(
 { id:"hsk2g", title:"Ngữ pháp HSK 2", icon:"🧩", lessons:[
  { id:"h2-gr", t:"read", title:"了, 过, 比, 得, 正在", html:`<ul>
   <li><b>了 le</b>: hành động đã xong. <span class="say">我吃了饭。</span> Wǒ chī le fàn. Tôi đã ăn cơm.</li>
   <li><b>过 guo</b>: đã từng. <span class="say">我去过北京。</span> Wǒ qù guo Běijīng. Tôi từng đến Bắc Kinh.</li>
   <li><b>比 bǐ</b> (so sánh): A 比 B + tính từ. <span class="say">他比我高。</span> Tā bǐ wǒ gāo. Anh ấy cao hơn tôi.</li>
   <li><b>得 de</b> (bổ ngữ mức độ): động từ + 得 + đánh giá. <span class="say">她说得很好。</span> Tā shuō de hěn hǎo. Cô ấy nói rất giỏi.</li>
   <li><b>正在…呢</b>: đang làm. <span class="say">我正在看书呢。</span> Wǒ zhèngzài kàn shū ne. Tôi đang đọc sách.</li>
   <li><b>要…了</b>: sắp. <span class="say">要下雨了。</span> Yào xià yǔ le. Sắp mưa rồi.</li>
   <li><b>因为…所以…</b>: vì… nên… <span class="say">因为下雨，所以我不去。</span></li></ul>` },
  { id:"h2-gq", t:"quiz", title:"Kiểm tra ngữ pháp HSK 2", qs:[
   ["“Tôi từng đến Bắc Kinh” là:",["我去过北京。","我去了北京过。","我过去北京。"],0,"过 đứng sau động từ: 去过."],
   ["“Anh ấy cao hơn tôi”:",["他比我高。","他高比我。","我比他高。"],0,"A 比 B + tính từ."],
   ["Điền: 她跑___很快。",["得","的","地"],0,"Động từ + 得 + bổ ngữ mức độ."],
   ["“Tôi đang đọc sách”:",["我正在看书呢。","我看书了。","我看过书。"],0,"正在…呢 = đang."],
   ["要下雨了 nghĩa là:",["Sắp mưa rồi","Đã mưa rồi","Từng mưa"],0,"要…了 = sắp."],
   ["Phủ định của 我吃了饭 là:",["我没吃饭。","我不吃了饭。","我没吃了饭。"],0,"Phủ định quá khứ dùng 没, bỏ 了."],
   ["因为…所以… nghĩa là:",["Vì… nên…","Tuy… nhưng…","Nếu… thì…"],0,"因为 = vì, 所以 = nên."],
   ["“Hôm nay lạnh hơn hôm qua”:",["今天比昨天冷。","昨天比今天冷。","今天冷比昨天。"],0,"今天 比 昨天 冷."]], n:8 }]},
 { id:"hsk2", title:"Từ vựng HSK 2", icon:"🃏", lessons:[
  { id:"h2-1", t:"cards", title:"Thời gian & hoạt động", cards:`
早上|buổi sáng|zǎoshang
晚上|buổi tối|wǎnshang
时间|thời gian|shíjiān
已经|đã|yǐjīng
起床|thức dậy|qǐchuáng
睡觉|ngủ|shuìjiào
上班|đi làm|shàngbān
旅游|du lịch|lǚyóu
跑步|chạy bộ|pǎobù
游泳|bơi|yóuyǒng
唱歌|hát|chànggē
跳舞|nhảy múa|tiàowǔ
准备|chuẩn bị|zhǔnbèi
开始|bắt đầu|kāishǐ` },
  { id:"h2-2", t:"cards", title:"Tính từ & mô tả", cards:`
高|cao|gāo
快|nhanh|kuài
慢|chậm|màn
新|mới|xīn
贵|đắt|guì
便宜|rẻ|piányi
远|xa|yuǎn
近|gần|jìn
忙|bận|máng
累|mệt|lèi
快乐|vui vẻ|kuàilè
漂亮|đẹp|piàoliang
冷|lạnh|lěng
热|nóng|rè` },
  { id:"h2-3", t:"cards", title:"Đồ vật & nơi chốn", cards:`
手机|điện thoại|shǒujī
电脑|máy tính|diànnǎo
咖啡|cà phê|kāfēi
牛奶|sữa|niúnǎi
鸡蛋|trứng gà|jīdàn
衣服|quần áo|yīfu
公司|công ty|gōngsī
机场|sân bay|jīchǎng
宾馆|khách sạn|bīnguǎn
教室|phòng học|jiàoshì
房间|phòng|fángjiān
公共汽车|xe buýt|gōnggòng qìchē
报纸|báo|bàozhǐ
生日|sinh nhật|shēngrì` },
  { id:"h2-q", t:"quiz", title:"Kiểm tra từ vựng HSK 2", from:["h2-1","h2-2","h2-3"], n:15 }]}
);
