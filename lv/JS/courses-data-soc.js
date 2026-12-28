/* Khóa học Lịch sử, Địa lý, Ngữ văn */
window.LV_SC = window.LV_SC || [];
window.LV_SC.push(
/* ======================= LỊCH SỬ ======================= */
{
  id: 'hist-vn1', subj: 'hist', icon: '🥁', name: 'Lịch sử Việt Nam: dựng nước & giữ nước', lv: 'Lớp 6 – 8', diff: 2,
  desc: 'Từ Văn Lang – Âu Lạc, nghìn năm Bắc thuộc, các triều Ngô – Lý – Trần – Lê đến Tây Sơn và nhà Nguyễn.',
  lessons: [
    { n: 'Văn Lang – Âu Lạc', i: '🥁',
      th: [
        ['👑', 'Nhà nước Văn Lang', 'Nhà nước đầu tiên của người Việt (khoảng **thế kỉ VII TCN**), do các **vua Hùng** đứng đầu, kinh đô **Phong Châu** (Phú Thọ ngày nay).'],
        ['🏯', 'Nhà nước Âu Lạc', '**An Dương Vương** (Thục Phán) lập nước Âu Lạc, xây **thành Cổ Loa** (Đông Anh, Hà Nội) hình xoáy ốc, có nỏ bắn nhiều phát.'],
        ['🥁', 'Văn hóa Đông Sơn', 'Trống đồng Đông Sơn tiêu biểu cho trình độ đúc đồng; nghề trồng lúa nước; phong tục nhuộm răng, ăn trầu, bánh chưng bánh giầy.']
      ],
      q: [
        { q: 'Nhà nước đầu tiên của người Việt là', o: ['Văn Lang', 'Âu Lạc', 'Vạn Xuân', 'Đại Việt'], a: 0 },
        { q: 'Thành Cổ Loa do ai xây dựng?', o: ['An Dương Vương', 'Hùng Vương', 'Ngô Quyền', 'Lý Bí'], a: 0 },
        { q: 'Kinh đô của nước Văn Lang là Phong Châu.', tf: true }
      ] },
    { n: 'Thời Bắc thuộc & các cuộc khởi nghĩa', i: '⚔️', war: 'bachdang',
      th: [
        ['⚔️', 'Khởi nghĩa Hai Bà Trưng (năm 40)', 'Trưng Trắc, Trưng Nhị khởi nghĩa ở **Mê Linh** chống ách đô hộ nhà Hán, Trưng Trắc lên làm vua.'],
        ['🐘', 'Bà Triệu (248) & Lý Bí (542)', 'Bà Triệu khởi nghĩa chống quân Ngô. **Lý Bí** đánh đuổi nhà Lương, năm **544** lập nước **Vạn Xuân**.'],
        ['🌊', 'Chiến thắng Bạch Đằng 938', '**Ngô Quyền** dùng kế cắm cọc gỗ đầu bịt sắt dưới lòng sông Bạch Đằng, đánh tan quân Nam Hán, **chấm dứt hơn 1000 năm Bắc thuộc**. Năm 939 xưng vương, đóng đô ở Cổ Loa.']
      ],
      q: [
        { q: 'Khởi nghĩa Hai Bà Trưng nổ ra năm nào?', n: 40 },
        { q: 'Ai là người lập nước Vạn Xuân?', o: ['Lý Bí', 'Ngô Quyền', 'Mai Thúc Loan', 'Khúc Thừa Dụ'], a: 0 },
        { q: 'Chiến thắng Bạch Đằng của Ngô Quyền diễn ra năm nào?', n: 938 },
        { q: 'Ngô Quyền đánh bại quân xâm lược nào trên sông Bạch Đằng?', o: ['Nam Hán', 'Tống', 'Nguyên Mông', 'Minh'], a: 0 }
      ] },
    { n: 'Thời Lý – Trần', i: '🐉',
      th: [
        ['🐉', 'Dời đô về Thăng Long (1010)', '**Lý Công Uẩn** ban *Chiếu dời đô*, chuyển kinh đô từ Hoa Lư về Đại La, đổi tên **Thăng Long**. Năm 1054 đổi quốc hiệu **Đại Việt**.'],
        ['🛡️', 'Kháng chiến chống Tống (1075–1077)', '**Lý Thường Kiệt** chủ động tấn công trước, rồi chặn giặc ở phòng tuyến **sông Như Nguyệt**. Bài thơ *Nam quốc sơn hà* vang lên khẳng định chủ quyền.'],
        ['🏹', 'Ba lần chống Mông – Nguyên', 'Nhà Trần đánh thắng quân Mông – Nguyên các năm **1258, 1285, 1287–1288**. **Trần Hưng Đạo** viết *Hịch tướng sĩ*, chỉ huy trận **Bạch Đằng 1288**.'],
        ['📚', 'Văn hóa', 'Năm 1070 lập **Văn Miếu**, 1076 lập **Quốc Tử Giám** — trường đại học đầu tiên.']
      ],
      q: [
        { q: 'Lý Công Uẩn dời đô về Thăng Long năm nào?', n: 1010 },
        { q: 'Trận Bạch Đằng 1288 do ai chỉ huy?', o: ['Trần Hưng Đạo', 'Ngô Quyền', 'Lý Thường Kiệt', 'Lê Lợi'], a: 0 },
        { q: 'Phòng tuyến sông Như Nguyệt gắn với cuộc kháng chiến chống quân', o: ['Tống', 'Nguyên', 'Minh', 'Thanh'], a: 0 },
        { q: 'Nhà Trần ba lần đánh thắng quân Mông – Nguyên.', tf: true }
      ] },
    { n: 'Lê sơ, Tây Sơn & nhà Nguyễn', i: '🗡️', war: 'quangtrung',
      th: [
        ['🗡️', 'Khởi nghĩa Lam Sơn (1418–1427)', '**Lê Lợi** cùng **Nguyễn Trãi** lãnh đạo, đánh đuổi quân Minh. Năm 1428 Nguyễn Trãi viết *Bình Ngô đại cáo* — “bản tuyên ngôn độc lập” thứ hai.'],
        ['📜', 'Thời Lê sơ', 'Vua **Lê Thánh Tông** ban hành **Bộ luật Hồng Đức**, đất nước thịnh trị.'],
        ['🐎', 'Quang Trung đại phá quân Thanh (1789)', 'Tết Kỷ Dậu 1789, **Quang Trung – Nguyễn Huệ** hành quân thần tốc, thắng lớn ở **Ngọc Hồi – Đống Đa**, giải phóng Thăng Long.'],
        ['🏰', 'Nhà Nguyễn (1802)', '**Gia Long** lập nhà Nguyễn, đóng đô ở **Phú Xuân (Huế)**. Năm 1804 đặt quốc hiệu **Việt Nam**.']
      ],
      q: [
        { q: 'Tác giả của Bình Ngô đại cáo là', o: ['Nguyễn Trãi', 'Lê Lợi', 'Lý Thường Kiệt', 'Nguyễn Du'], a: 0 },
        { q: 'Quang Trung đại phá quân Thanh vào năm nào?', n: 1789 },
        { q: 'Kinh đô của nhà Nguyễn đặt ở', o: ['Phú Xuân (Huế)', 'Thăng Long', 'Hoa Lư', 'Gia Định'], a: 0 },
        { q: 'Bộ luật Hồng Đức được ban hành dưới thời vua Lê Thánh Tông.', tf: true }
      ] }
  ]
},
{
  id: 'hist-vn2', subj: 'hist', icon: '🇻🇳', name: 'Lịch sử Việt Nam cận – hiện đại', lv: 'Lớp 9 – 12 · THPT QG', diff: 3,
  desc: 'Phong trào yêu nước, Cách mạng tháng Tám, hai cuộc kháng chiến, thống nhất đất nước và Đổi mới.',
  lessons: [
    { n: 'Pháp xâm lược & phong trào yêu nước', i: '⛵',
      th: [
        ['⛵', 'Pháp nổ súng (1858)', 'Ngày 1/9/1858, liên quân Pháp – Tây Ban Nha tấn công **Đà Nẵng** (bán đảo Sơn Trà), mở đầu cuộc xâm lược.'],
        ['🛡️', 'Phong trào Cần Vương (1885)', '**Tôn Thất Thuyết** nhân danh vua **Hàm Nghi** ra chiếu Cần Vương, kêu gọi văn thân, sĩ phu chống Pháp.'],
        ['📖', 'Đầu thế kỉ XX', '**Phan Bội Châu**: phong trào Đông Du (sang Nhật học). **Phan Châu Trinh**: duy tân, “khai dân trí, chấn dân khí, hậu dân sinh”.'],
        ['🚢', 'Ra đi tìm đường cứu nước', 'Ngày **5/6/1911**, Nguyễn Tất Thành rời **bến Nhà Rồng** ra đi tìm đường cứu nước.']
      ],
      q: [
        { q: 'Pháp nổ súng xâm lược Việt Nam lần đầu tại', o: ['Đà Nẵng', 'Gia Định', 'Hà Nội', 'Huế'], a: 0 },
        { q: 'Người khởi xướng phong trào Đông Du là', o: ['Phan Bội Châu', 'Phan Châu Trinh', 'Tôn Thất Thuyết', 'Hoàng Hoa Thám'], a: 0 },
        { q: 'Nguyễn Tất Thành ra đi tìm đường cứu nước năm nào?', n: 1911 }
      ] },
    { n: 'Đảng ra đời & Cách mạng tháng Tám 1945', i: '⭐',
      th: [
        ['⭐', 'Thành lập Đảng (3/2/1930)', 'Nguyễn Ái Quốc chủ trì hội nghị hợp nhất các tổ chức cộng sản tại **Hồng Kông**, thành lập Đảng Cộng sản Việt Nam.'],
        ['🔥', 'Tổng khởi nghĩa tháng Tám', 'Giành chính quyền ở **Hà Nội (19/8)**, Huế (23/8), Sài Gòn (25/8) 1945 — thắng lợi trong cả nước trong khoảng hai tuần.'],
        ['📜', 'Tuyên ngôn độc lập (2/9/1945)', 'Tại **Quảng trường Ba Đình**, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn độc lập, khai sinh nước **Việt Nam Dân chủ Cộng hòa**.']
      ],
      q: [
        { q: 'Đảng Cộng sản Việt Nam được thành lập năm nào?', n: 1930 },
        { q: 'Tuyên ngôn độc lập được đọc ở đâu?', o: ['Quảng trường Ba Đình', 'Bến Nhà Rồng', 'Pác Bó', 'Tân Trào'], a: 0 },
        { q: 'Khởi nghĩa giành chính quyền ở Hà Nội thắng lợi ngày 19/8/1945.', tf: true }
      ] },
    { n: 'Kháng chiến chống Pháp (1945–1954)', i: '🏔️', war: 'dbp',
      th: [
        ['📣', 'Toàn quốc kháng chiến', 'Đêm **19/12/1946**, Chủ tịch Hồ Chí Minh ra *Lời kêu gọi toàn quốc kháng chiến*.'],
        ['🗺️', 'Các chiến dịch lớn', '- Việt Bắc thu – đông **1947**\n- Biên giới thu – đông **1950**\n- Đông – Xuân 1953–1954'],
        ['🏔️', 'Điện Biên Phủ (13/3 – 7/5/1954)', '“**Lừng lẫy năm châu, chấn động địa cầu**” — 56 ngày đêm, Đại tướng **Võ Nguyên Giáp** chỉ huy, tiêu diệt tập đoàn cứ điểm mạnh nhất của Pháp ở Đông Dương.'],
        ['✍️', 'Hiệp định Giơ-ne-vơ (21/7/1954)', 'Công nhận độc lập, chủ quyền của Việt Nam; tạm thời lấy **vĩ tuyến 17** làm giới tuyến quân sự.']
      ],
      q: [
        { q: 'Chiến dịch Điện Biên Phủ kết thúc thắng lợi ngày 7/5 năm nào?', n: 1954 },
        { q: 'Người chỉ huy chiến dịch Điện Biên Phủ là', o: ['Võ Nguyên Giáp', 'Văn Tiến Dũng', 'Hoàng Văn Thái', 'Nguyễn Chí Thanh'], a: 0 },
        { q: 'Hiệp định Giơ-ne-vơ lấy vĩ tuyến bao nhiêu làm giới tuyến quân sự tạm thời?', n: 17 },
        { q: 'Chiến dịch Điện Biên Phủ kéo dài bao nhiêu ngày đêm?', n: 56 }
      ] },
    { n: 'Kháng chiến chống Mỹ, thống nhất & Đổi mới', i: '🕊️',
      th: [
        ['🔥', 'Phong trào Đồng khởi (1959–1960)', 'Bùng nổ mạnh mẽ ở **Bến Tre**, chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang tiến công.'],
        ['✈️', 'Điện Biên Phủ trên không (12/1972)', 'Quân dân miền Bắc đánh bại cuộc tập kích bằng B-52 vào Hà Nội, Hải Phòng → Mỹ ký **Hiệp định Pa-ri (27/1/1973)**.'],
        ['🕊️', 'Giải phóng miền Nam (30/4/1975)', '**Chiến dịch Hồ Chí Minh** toàn thắng, giải phóng Sài Gòn, thống nhất đất nước.'],
        ['📈', 'Đổi mới & hội nhập', 'Đại hội VI (**12/1986**) mở đầu công cuộc **Đổi mới**. Việt Nam gia nhập **ASEAN (1995)**, **WTO (2007)**.']
      ],
      q: [
        { q: 'Hiệp định Pa-ri về Việt Nam được ký năm nào?', n: 1973 },
        { q: 'Đường lối Đổi mới được đề ra tại Đại hội Đảng lần thứ mấy?', n: 6 },
        { q: 'Việt Nam gia nhập ASEAN năm nào?', n: 1995 },
        { q: 'Phong trào Đồng khởi nổ ra mạnh mẽ nhất ở', o: ['Bến Tre', 'Hà Nội', 'Huế', 'Đà Nẵng'], a: 0 }
      ] }
  ]
},
{
  id: 'hist-world', subj: 'hist', icon: '🌍', name: 'Lịch sử thế giới', lv: 'Lớp 6 – 12', diff: 3,
  desc: 'Các nền văn minh cổ đại, cách mạng tư sản và công nghiệp, hai cuộc chiến tranh thế giới, thế giới sau 1945.',
  lessons: [
    { n: 'Các nền văn minh cổ đại', i: '🏺',
      th: [
        ['🏺', 'Ai Cập & Lưỡng Hà', 'Ai Cập bên sông **Nin**: kim tự tháp, chữ tượng hình. Lưỡng Hà (sông Ti-grơ, Ơ-phrát): **chữ hình nêm**, bộ luật Ham-mu-ra-bi.'],
        ['🪷', 'Ấn Độ & Trung Quốc', 'Ấn Độ: chữ số mà ta dùng ngày nay (qua người Ả Rập), đạo Phật. Trung Quốc: **giấy, la bàn, thuốc súng, kĩ thuật in**, Vạn Lý Trường Thành.'],
        ['🏛️', 'Hy Lạp & La Mã', 'Hy Lạp: nền **dân chủ A-ten**, Thế vận hội Olympic đầu tiên năm **776 TCN**, các nhà toán học Py-ta-go, Ơ-clít. La Mã: luật pháp, đấu trường Cô-li-dê.']
      ],
      q: [
        { q: 'Chữ hình nêm là sáng tạo của cư dân', o: ['Lưỡng Hà', 'Ai Cập', 'Hy Lạp', 'Ấn Độ'], a: 0 },
        { q: 'Kim tự tháp là công trình tiêu biểu của', o: ['Ai Cập', 'La Mã', 'Trung Quốc', 'Ấn Độ'], a: 0 },
        { q: 'Giấy và la bàn là phát minh của người Trung Quốc cổ đại.', tf: true }
      ] },
    { n: 'Cách mạng tư sản & cách mạng công nghiệp', i: '🏭', war: 'waterloo',
      th: [
        ['🗽', 'Cách mạng Mỹ', 'Ngày **4/7/1776**, *Tuyên ngôn độc lập* của Mỹ ra đời, khẳng định quyền sống, tự do, mưu cầu hạnh phúc.'],
        ['🇫🇷', 'Cách mạng Pháp (1789)', 'Ngày **14/7/1789** nhân dân Pa-ri phá ngục **Ba-xti**; *Tuyên ngôn Nhân quyền và Dân quyền* ra đời.'],
        ['🏭', 'Cách mạng công nghiệp', 'Bắt đầu ở **Anh** cuối thế kỉ XVIII. **Máy hơi nước** (James Watt cải tiến) thay sức người, ngựa, nước → nhà máy, đường sắt.']
      ],
      q: [
        { q: 'Cách mạng công nghiệp diễn ra đầu tiên ở nước nào?', o: ['Anh', 'Pháp', 'Mỹ', 'Đức'], a: 0 },
        { q: 'Nhân dân Pa-ri phá ngục Ba-xti năm nào?', n: 1789 },
        { q: 'Tuyên ngôn độc lập của Mỹ ra đời năm 1776.', tf: true }
      ] },
    { n: 'Hai cuộc chiến tranh thế giới', i: '🎖️', war: 'stalingrad',
      th: [
        ['💣', 'Chiến tranh thế giới thứ nhất (1914–1918)', 'Giữa phe Liên minh (Đức, Áo – Hung…) và phe Hiệp ước (Anh, Pháp, Nga…). Kết thúc với thất bại của phe Liên minh.'],
        ['🔥', 'Chiến tranh thế giới thứ hai (1939–1945)', 'Bắt đầu khi **Đức tấn công Ba Lan (1/9/1939)**. Phe Đồng minh (Liên Xô, Mỹ, Anh…) chiến thắng phe phát xít (Đức, Ý, Nhật).'],
        ['☢️', 'Kết thúc chiến tranh', 'Mỹ ném bom nguyên tử xuống **Hi-rô-si-ma (6/8)** và **Na-ga-xa-ki (9/8/1945)**; Nhật đầu hàng. **Liên Hợp Quốc** thành lập 24/10/1945.']
      ],
      q: [
        { q: 'Chiến tranh thế giới thứ nhất bắt đầu năm nào?', n: 1914 },
        { q: 'Sự kiện mở đầu Chiến tranh thế giới thứ hai là', o: ['Đức tấn công Ba Lan', 'Nhật tấn công Trân Châu Cảng', 'Đức tấn công Liên Xô', 'Ý tấn công Ê-ti-ô-pi-a'], a: 0 },
        { q: 'Liên Hợp Quốc được thành lập năm 1945.', tf: true }
      ] },
    { n: 'Thế giới sau năm 1945', i: '🌐',
      th: [
        ['🧊', 'Chiến tranh lạnh', 'Đối đầu giữa hai siêu cường **Mỹ** và **Liên Xô** (từ 1947). **Bức tường Béc-lin** sụp đổ ngày 9/11/1989; **Liên Xô tan rã** cuối năm 1991.'],
        ['🤝', 'ASEAN', 'Thành lập ngày **8/8/1967** tại Băng Cốc với 5 nước: In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan.'],
        ['🌐', 'Toàn cầu hóa', 'Sự gắn kết kinh tế, văn hóa, công nghệ giữa các nước ngày càng chặt chẽ — cơ hội và thách thức cho các nước đang phát triển.']
      ],
      q: [
        { q: 'ASEAN được thành lập năm nào?', n: 1967 },
        { q: 'Số nước sáng lập ASEAN là?', n: 5 },
        { q: 'Bức tường Béc-lin sụp đổ năm', o: ['1989', '1991', '1975', '1961'], a: 0 }
      ] }
  ]
},

/* ======================= ĐỊA LÝ ======================= */
{
  id: 'geo-earth', subj: 'geo', icon: '🧭', name: 'Trái Đất & bản đồ', lv: 'Lớp 6', diff: 1,
  desc: 'Kinh tuyến, vĩ tuyến, tọa độ, tỉ lệ bản đồ, chuyển động của Trái Đất, ngày đêm, mùa và giờ trên Trái Đất.',
  lessons: [
    { n: 'Kinh tuyến, vĩ tuyến & tọa độ', i: '🌐',
      th: [
        ['🌐', 'Kinh tuyến', 'Đường nối cực Bắc với cực Nam. **Kinh tuyến gốc 0°** đi qua đài thiên văn Grin-uých (Luân Đôn).'],
        ['➖', 'Vĩ tuyến', 'Vòng tròn vuông góc với kinh tuyến. **Xích đạo** là vĩ tuyến gốc 0°, dài nhất, chia Trái Đất thành bán cầu Bắc và Nam.'],
        ['📍', 'Tọa độ địa lí', 'Vị trí một điểm = (vĩ độ, kinh độ). Ví dụ Hà Nội ≈ **21°B, 105°Đ**.']
      ],
      q: [
        { q: 'Vĩ tuyến dài nhất là', o: ['Xích đạo', 'Chí tuyến Bắc', 'Vòng cực Bắc', 'Kinh tuyến gốc'], a: 0 },
        { q: 'Kinh tuyến gốc có số độ là bao nhiêu?', n: 0 },
        { q: 'Việt Nam nằm ở bán cầu Bắc.', tf: true }
      ] },
    { n: 'Tỉ lệ bản đồ', i: '🗺️',
      th: [
        ['🗺️', 'Tỉ lệ số', '1 : 100 000 nghĩa là **1 cm trên bản đồ = 100 000 cm = 1 km** ngoài thực tế.'],
        ['🧮', 'Công thức', '» Khoảng cách thực = khoảng cách trên bản đồ × mẫu số tỉ lệ\nNhớ đổi đơn vị: 1 km = 100 000 cm.'],
        ['🔍', 'Tỉ lệ lớn – nhỏ', 'Mẫu số càng **nhỏ** → tỉ lệ càng **lớn** → bản đồ càng **chi tiết**.']
      ],
      q: [
        { q: 'Bản đồ tỉ lệ 1 : 200 000, hai điểm cách nhau 5 cm. Khoảng cách thực là bao nhiêu km?', n: 10, u: 'km' },
        { q: 'Bản đồ tỉ lệ 1 : 50 000, đoạn 3 cm ứng với bao nhiêu mét ngoài thực tế?', n: 1500, u: 'm' },
        { q: 'Bản đồ tỉ lệ nào chi tiết hơn?', o: ['1 : 10 000', '1 : 1 000 000', '1 : 500 000', '1 : 100 000'], a: 0 }
      ] },
    { n: 'Chuyển động của Trái Đất & giờ', i: '🌓',
      th: [
        ['🌓', 'Tự quay quanh trục', 'Theo hướng **từ tây sang đông**, một vòng mất **24 giờ** → sinh ra ngày và đêm, Mặt Trời “mọc ở đông, lặn ở tây”.'],
        ['☀️', 'Quay quanh Mặt Trời', 'Một vòng mất **365 ngày 6 giờ**; trục nghiêng 66°33′ so với mặt phẳng quỹ đạo → sinh ra **các mùa**.'],
        ['🕐', 'Múi giờ', 'Trái Đất chia **24 múi giờ**, mỗi múi rộng 15° kinh tuyến. Việt Nam thuộc múi giờ số **7** (GMT+7).\nĐi về phía đông, giờ **sớm hơn** (cộng thêm).']
      ],
      q: [
        { q: 'Trái Đất tự quay một vòng quanh trục mất bao nhiêu giờ?', n: 24, u: 'giờ' },
        { q: 'Mỗi múi giờ rộng bao nhiêu độ kinh tuyến?', n: 15, u: '°' },
        { q: 'Khi ở Luân Đôn (GMT+0) là 5 giờ sáng thì ở Việt Nam (GMT+7) là mấy giờ?', n: 12, u: 'giờ' },
        { q: 'Trái Đất tự quay từ đông sang tây.', tf: false }
      ] }
  ]
},
{
  id: 'geo-vn', subj: 'geo', icon: '🇻🇳', name: 'Địa lý Việt Nam', lv: 'Lớp 8 – 12', diff: 2,
  desc: 'Vị trí, lãnh thổ, địa hình, khí hậu, sông ngòi, dân cư và kinh tế Việt Nam.',
  lessons: [
    { n: 'Vị trí & lãnh thổ', i: '🗺️',
      th: [
        ['🗺️', 'Vị trí', 'Nằm ở rìa phía đông bán đảo **Đông Dương**, trung tâm Đông Nam Á; giáp Trung Quốc, Lào, Cam-pu-chia và **Biển Đông**.'],
        ['📏', 'Lãnh thổ', 'Diện tích đất liền khoảng **331 nghìn km²**; đường bờ biển dài khoảng **3 260 km**. Từ 1/7/2025 cả nước có **34 tỉnh, thành phố**.'],
        ['🏝️', 'Biển đảo', 'Hai quần đảo **Hoàng Sa** (thành phố Đà Nẵng) và **Trường Sa** (tỉnh Khánh Hòa) là bộ phận lãnh thổ không thể tách rời của Việt Nam.'],
        ['🚩', 'Điểm cực', 'Cực Bắc: **Lũng Cú**; cực Nam: **Đất Mũi (Cà Mau)**; nằm hoàn toàn trong vùng **nhiệt đới** bán cầu Bắc.']
      ],
      q: [
        { q: 'Đường bờ biển Việt Nam dài khoảng bao nhiêu km?', o: ['3 260 km', '1 650 km', '5 000 km', '2 360 km'], a: 0 },
        { q: 'Quần đảo Trường Sa thuộc tỉnh nào?', o: ['Khánh Hòa', 'Đà Nẵng', 'Bình Thuận', 'Quảng Ngãi'], a: 0 },
        { q: 'Điểm cực Nam phần đất liền của Việt Nam ở', o: ['Đất Mũi (Cà Mau)', 'Hà Tiên', 'Côn Đảo', 'Vũng Tàu'], a: 0 }
      ] },
    { n: 'Địa hình', i: '⛰️',
      th: [
        ['⛰️', 'Đồi núi chiếm 3/4', 'Đồi núi chiếm khoảng **3/4 diện tích** nhưng chủ yếu là **đồi núi thấp**.\nĐỉnh cao nhất: **Phan-xi-păng 3 143 m** (dãy Hoàng Liên Sơn).'],
        ['🌾', 'Đồng bằng', 'Hai đồng bằng châu thổ lớn: **sông Hồng** (khoảng 15 nghìn km²) và **sông Cửu Long** (khoảng 40 nghìn km²). Dải đồng bằng ven biển miền Trung hẹp ngang.'],
        ['🧭', 'Hướng núi', 'Hai hướng chính: **tây bắc – đông nam** (Hoàng Liên Sơn, Trường Sơn Bắc) và **vòng cung** (các cánh cung vùng Đông Bắc).']
      ],
      q: [
        { q: 'Đỉnh núi cao nhất Việt Nam là', o: ['Phan-xi-păng', 'Ngọc Linh', 'Pu Si Lung', 'Bà Đen'], a: 0 },
        { q: 'Đồi núi chiếm khoảng bao nhiêu phần diện tích lãnh thổ? (số thập phân)', n: 0.75 },
        { q: 'Đồng bằng lớn nhất nước ta là đồng bằng sông Cửu Long.', tf: true }
      ] },
    { n: 'Khí hậu & sông ngòi', i: '🌦️',
      th: [
        ['🌦️', 'Nhiệt đới ẩm gió mùa', 'Nhiệt độ trung bình năm cao (> 20 °C), lượng mưa lớn (1 500–2 000 mm/năm), độ ẩm > 80%.'],
        ['🌬️', 'Gió mùa', '- **Mùa đông**: gió mùa Đông Bắc lạnh, khô → miền Bắc có mùa đông lạnh\n- **Mùa hạ**: gió mùa Tây Nam nóng ẩm, mưa nhiều'],
        ['🌊', 'Sông ngòi', 'Mạng lưới dày đặc, nhiều nước, giàu phù sa; chế độ nước theo **mùa** (mùa lũ – mùa cạn). Hai hệ thống lớn: **sông Hồng** và **sông Mê Công (Cửu Long)**.']
      ],
      q: [
        { q: 'Khí hậu Việt Nam là', o: ['nhiệt đới ẩm gió mùa', 'ôn đới lục địa', 'hoang mạc', 'cận cực'], a: 0 },
        { q: 'Gió mùa mang lại mùa đông lạnh cho miền Bắc là', o: ['gió mùa Đông Bắc', 'gió Tây Nam', 'gió Lào', 'gió Tín phong'], a: 0 },
        { q: 'Sông ngòi nước ta có chế độ nước theo mùa.', tf: true }
      ] },
    { n: 'Dân cư & kinh tế', i: '👨‍👩‍👧',
      th: [
        ['👨‍👩‍👧', 'Dân số', 'Khoảng **100 triệu người** (từ năm 2023), thuộc nhóm đông dân nhất thế giới. Có **54 dân tộc**, người Kinh chiếm khoảng 85%.'],
        ['🏙️', 'Phân bố', 'Đông đúc ở đồng bằng, ven biển và đô thị; thưa thớt ở miền núi. Hà Nội và TP. Hồ Chí Minh là hai đô thị lớn nhất.'],
        ['🏭', 'Kinh tế', 'Chuyển dịch theo hướng **công nghiệp hóa, hiện đại hóa**: tăng tỉ trọng công nghiệp – dịch vụ. Xuất khẩu chủ lực: điện thoại, điện tử, dệt may, gạo, cà phê, thủy sản.']
      ],
      q: [
        { q: 'Việt Nam có bao nhiêu dân tộc?', n: 54 },
        { q: 'Dân cư nước ta phân bố đông nhất ở', o: ['đồng bằng và đô thị', 'vùng núi cao', 'hải đảo xa', 'cao nguyên'], a: 0 },
        { q: 'Việt Nam là một trong những nước xuất khẩu gạo hàng đầu thế giới.', tf: true }
      ] }
  ]
},

/* ======================= NGỮ VĂN ======================= */
{
  id: 'lit-tutu', subj: 'lit', icon: '✒️', name: 'Biện pháp tu từ & tiếng Việt', lv: 'Lớp 6 – 9 · thi vào 10', diff: 2,
  desc: 'So sánh, nhân hóa, ẩn dụ, hoán dụ, điệp ngữ, nói quá, nói giảm nói tránh — nhận diện và nêu tác dụng.',
  lessons: [
    { n: 'So sánh & nhân hóa', i: '🌙',
      th: [
        ['🪞', 'So sánh', 'Đối chiếu sự vật này với sự vật khác có nét tương đồng, dùng từ **như, là, tựa, giống như, bao nhiêu… bấy nhiêu**.\nVí dụ: *Mặt trời đỏ rực như quả cầu lửa.*'],
        ['🐃', 'Nhân hóa', 'Gọi, tả con vật, đồ vật **bằng từ ngữ dùng cho người**, hoặc trò chuyện với vật như với người.\nCa dao: *Trâu ơi ta bảo trâu này…*'],
        ['🎯', 'Cách nêu tác dụng', 'Gợi hình ảnh **sinh động, cụ thể**; làm sự vật gần gũi với con người; thể hiện **cảm xúc** của người viết.']
      ],
      q: [
        { q: 'Câu “Hàng cau đứng nghiêm chào đón khách” dùng biện pháp nào?', o: ['Nhân hóa', 'So sánh', 'Hoán dụ', 'Nói quá'], a: 0 },
        { q: 'Câu “Sân trường rộng như một cánh đồng” dùng biện pháp nào?', o: ['So sánh', 'Nhân hóa', 'Ẩn dụ', 'Điệp ngữ'], a: 0 },
        { q: 'Từ “như” thường xuất hiện trong phép so sánh.', tf: true }
      ] },
    { n: 'Ẩn dụ & hoán dụ', i: '🔁',
      th: [
        ['🌫️', 'Ẩn dụ', 'Gọi tên sự vật này bằng tên sự vật khác **có nét tương đồng** (so sánh ngầm, không có từ so sánh).\nCa dao: *Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền* — thuyền: người con trai đi xa; bến: người con gái chờ đợi.'],
        ['🔗', 'Hoán dụ', 'Gọi tên sự vật bằng tên sự vật khác **có quan hệ gần gũi**:\n- Bộ phận – toàn thể: *Nhà có năm miệng ăn*\n- Vật chứa – vật bị chứa: *Cả lớp cười ồ*\n- Dấu hiệu – sự vật, cụ thể – trừu tượng'],
        ['🧠', 'Phân biệt nhanh', 'Ẩn dụ dựa trên **giống nhau**; hoán dụ dựa trên **gần nhau (liên quan)**.']
      ],
      q: [
        { q: '“Cả sân vận động reo hò khi đội nhà ghi bàn.” — “sân vận động” là biện pháp gì?', o: ['Hoán dụ', 'Ẩn dụ', 'Nhân hóa', 'So sánh'], a: 0, e: 'Lấy nơi chốn (vật chứa) để chỉ những người trong đó.' },
        { q: 'Ẩn dụ dựa trên mối quan hệ', o: ['tương đồng (giống nhau)', 'gần gũi (liên quan)', 'đối lập', 'nhân quả'], a: 0 },
        { q: '“Nhà có năm miệng ăn” là hoán dụ lấy bộ phận chỉ toàn thể.', tf: true }
      ] },
    { n: 'Điệp ngữ, nói quá, nói giảm nói tránh, liệt kê', i: '📣',
      th: [
        ['🔁', 'Điệp ngữ', 'Lặp lại từ ngữ hoặc cả câu để **nhấn mạnh**, tạo nhịp điệu.\nVí dụ: *Học, học nữa, học mãi.*'],
        ['🎈', 'Nói quá', 'Phóng đại mức độ để nhấn mạnh, gây ấn tượng: *Lo sốt vó*, *đẹp nghiêng nước nghiêng thành*.'],
        ['🕊️', 'Nói giảm nói tránh', 'Diễn đạt tế nhị để tránh đau buồn, thô tục, thiếu lịch sự: *Bác đã đi rồi* (thay cho “chết”).'],
        ['📋', 'Liệt kê', 'Sắp xếp nối tiếp nhiều từ, cụm từ cùng loại để diễn tả **đầy đủ, nhiều mặt**.']
      ],
      q: [
        { q: '“Bà ấy đã về với tổ tiên.” dùng biện pháp nào?', o: ['Nói giảm nói tránh', 'Nói quá', 'Điệp ngữ', 'Liệt kê'], a: 0 },
        { q: '“Cười vỡ bụng” là biện pháp', o: ['Nói quá', 'Nói giảm', 'Hoán dụ', 'So sánh'], a: 0 },
        { q: 'Điệp ngữ có tác dụng nhấn mạnh và tạo nhịp điệu.', tf: true }
      ] }
  ]
},
{
  id: 'lit-tho', subj: 'lit', icon: '🎋', name: 'Thể thơ & phương thức biểu đạt', lv: 'Lớp 6 – 10', diff: 2,
  desc: 'Lục bát, song thất lục bát, thất ngôn Đường luật, thơ tự do; 6 phương thức biểu đạt và cách nhận diện.',
  lessons: [
    { n: 'Các thể thơ quen thuộc', i: '🎋',
      th: [
        ['🎋', 'Lục bát', 'Cặp câu **6 chữ – 8 chữ**. Vần: tiếng thứ 6 câu lục vần với tiếng thứ 6 câu bát; tiếng thứ 8 câu bát vần với tiếng thứ 6 câu lục tiếp theo.\n*Truyện Kiều* của **Nguyễn Du** gồm **3 254 câu** lục bát: *Trăm năm trong cõi người ta…*'],
        ['🎐', 'Song thất lục bát', 'Hai câu 7 chữ tiếp nối một cặp lục bát. Ví dụ: *Chinh phụ ngâm* (bản dịch Nôm).'],
        ['🏯', 'Thất ngôn bát cú Đường luật', '**8 câu, mỗi câu 7 chữ**, bố cục đề – thực – luận – kết; hai cặp câu thực và luận phải **đối nhau**. Thất ngôn tứ tuyệt: 4 câu 7 chữ.'],
        ['🕊️', 'Thơ tự do', 'Không giới hạn số chữ, số câu; vần và nhịp linh hoạt theo cảm xúc.']
      ],
      q: [
        { q: 'Câu lục trong thơ lục bát có bao nhiêu chữ?', n: 6 },
        { q: 'Truyện Kiều được viết bằng thể thơ nào?', o: ['Lục bát', 'Song thất lục bát', 'Thất ngôn bát cú', 'Tự do'], a: 0 },
        { q: 'Một bài thất ngôn bát cú có tổng cộng bao nhiêu chữ?', n: 56 },
        { q: 'Thơ thất ngôn tứ tuyệt có 8 câu.', tf: false }
      ] },
    { n: 'Sáu phương thức biểu đạt', i: '🧾',
      th: [
        ['📖', 'Tự sự', 'Kể lại chuỗi **sự việc**, có nhân vật, diễn biến.'],
        ['🎨', 'Miêu tả', 'Tái hiện **đặc điểm** sự vật, cảnh, người để người đọc hình dung.'],
        ['💗', 'Biểu cảm', 'Bày tỏ **cảm xúc, tình cảm** của người viết.'],
        ['⚖️', 'Nghị luận', 'Nêu **ý kiến, lí lẽ, dẫn chứng** để thuyết phục.'],
        ['📚', 'Thuyết minh', 'Cung cấp **tri thức khách quan** về đặc điểm, cấu tạo, cách dùng…'],
        ['🏛️', 'Hành chính – công vụ', 'Văn bản giao tiếp giữa cá nhân và cơ quan: **đơn từ, biên bản, thông báo**.']
      ],
      q: [
        { q: 'Bài viết giới thiệu cách làm bánh chưng thuộc phương thức', o: ['thuyết minh', 'tự sự', 'biểu cảm', 'nghị luận'], a: 0 },
        { q: 'Lá đơn xin nghỉ học thuộc phương thức', o: ['hành chính – công vụ', 'tự sự', 'miêu tả', 'thuyết minh'], a: 0 },
        { q: 'Văn bản nêu ý kiến “Học sinh nên đọc sách mỗi ngày” kèm lí lẽ, dẫn chứng là văn bản nghị luận.', tf: true }
      ] },
    { n: 'Viết đoạn nghị luận xã hội 200 chữ', i: '✍️',
      th: [
        ['🧱', 'Cấu trúc đoạn văn', '**Diễn dịch** (câu chủ đề đầu đoạn), **quy nạp** (câu chủ đề cuối đoạn), **tổng – phân – hợp** (đầu và cuối).'],
        ['🗂️', 'Dàn ý 4 bước', '1. **Giải thích** vấn đề là gì\n2. **Bàn luận**: vì sao, biểu hiện, ý nghĩa — kèm **dẫn chứng** thực tế\n3. **Phản đề**: phê phán biểu hiện trái ngược\n4. **Bài học** nhận thức và hành động của bản thân'],
        ['💡', 'Mẹo đạt điểm cao', 'Dẫn chứng **cụ thể, gần gũi** (nhân vật có thật, số liệu); câu văn ngắn gọn; dùng từ nối: *trước hết, bên cạnh đó, tuy nhiên, vì vậy*.'],
        ['🤖', 'Luyện cùng AI', 'Viết thử đoạn văn rồi dán vào **Trợ lý AI**, hỏi: “Nhận xét đoạn nghị luận này theo 4 bước giúp mình”.']
      ],
      q: [
        { q: 'Đoạn văn có câu chủ đề nằm ở **đầu** đoạn là đoạn', o: ['diễn dịch', 'quy nạp', 'song song', 'móc xích'], a: 0 },
        { q: 'Bước “phản đề” trong nghị luận xã hội dùng để', o: ['phê phán biểu hiện trái ngược', 'kể chuyện', 'miêu tả cảnh', 'giới thiệu tác giả'], a: 0 },
        { q: 'Dẫn chứng trong bài nghị luận nên cụ thể, xác thực.', tf: true }
      ] }
  ]
}
);
