/* Khóa học bổ sung: Địa lý tự nhiên & nhiều khóa Toán */
window.LV_SC = window.LV_SC || [];
window.LV_SC.push(
{
  id: 'geo-nat', subj: 'geo', icon: '⛈️', name: 'Địa lý tự nhiên: phong hóa, sạt lở & khí tượng', lv: 'Lớp 6 – 10', diff: 2,
  desc: 'Đá biến thành đất thế nào, vì sao sườn núi sạt lở, gió Lào hình thành ra sao, bão xoáy theo chiều nào — học qua mô phỏng.',
  lessons: [
    { n: 'Phong hóa đá', i: '🪨', sim: 'weathering', labTip: 'Đổi khí hậu giữa “Hoang mạc” và “Nhiệt đới ẩm”, quan sát kiểu phong hóa nào chiếm ưu thế.',
      th: [
        ['🪨', 'Phong hóa là gì?', 'Là quá trình **phá hủy và làm biến đổi** đá, khoáng vật dưới tác động của nhiệt độ, nước, không khí và sinh vật. Sản phẩm là **lớp vỏ phong hóa** — vật liệu tạo thành đất.'],
        ['🌡️', 'Phong hóa lí học', 'Đá **vỡ vụn** nhưng không đổi thành phần hóa học. Nguyên nhân: nhiệt độ ngày – đêm chênh lệch (đá nở ra, co lại), nước đóng băng trong khe nứt, muối kết tinh.\nMạnh nhất ở **hoang mạc** và vùng **lạnh**.'],
        ['💧', 'Phong hóa hóa học', 'Nước, khí CO₂, O₂ làm **biến đổi thành phần hóa học** của đá: hòa tan, ô-xi hóa…\nMạnh ở vùng **nóng ẩm**. Nước có CO₂ hòa tan đá vôi tạo **hang động, địa hình các-xtơ**.'],
        ['🌳', 'Phong hóa sinh học', 'Rễ cây len vào khe đá làm nứt vỡ; vi khuẩn, nấm tiết chất làm đá biến đổi.'],
        ['🇻🇳', 'Ở Việt Nam', 'Khí hậu nhiệt đới ẩm gió mùa → phong hóa hóa học mạnh → lớp vỏ phong hóa dày, hình thành **đất feralit** đỏ vàng ở vùng đồi núi; nhiều vùng các-xtơ: Phong Nha – Kẻ Bàng, Hạ Long, Tràng An.']
      ],
      q: [
        { q: 'Ở hoang mạc, kiểu phong hóa nào chiếm ưu thế?', o: ['Phong hóa lí học', 'Phong hóa hóa học', 'Phong hóa sinh học', 'Không có phong hóa'], a: 0, e: 'Biên độ nhiệt ngày – đêm rất lớn làm đá nở – co liên tục rồi vỡ vụn.' },
        { q: 'Hang động đá vôi hình thành chủ yếu do', o: ['nước có CO₂ hòa tan đá vôi', 'gió thổi mòn', 'rễ cây phá đá', 'động đất'], a: 0 },
        { q: 'Loại đất phổ biến ở vùng đồi núi Việt Nam là', o: ['đất feralit', 'đất đen thảo nguyên', 'đất băng giá', 'đất cát hoang mạc'], a: 0 },
        { q: 'Phong hóa lí học làm thay đổi thành phần hóa học của đá.', tf: false }
      ] },
    { n: 'Sạt lở đất, lũ quét & phòng tránh', i: '⛰️', sim: 'landslide', labTip: 'Giữ mưa 60 mm/giờ, giảm rừng che phủ về 0% và bật “cắt chân taluy” để thấy FS giảm nhanh thế nào.',
      th: [
        ['⛰️', 'Sạt lở đất là gì?', 'Khối đất đá trên sườn dốc **trượt, đổ xuống** dưới tác dụng của trọng lực khi lực giữ không còn đủ thắng lực gây trượt.'],
        ['🌧️', 'Nguyên nhân tự nhiên', '- **Mưa lớn kéo dài** làm đất ngậm nước, nặng hơn và giảm ma sát\n- Sườn **dốc**, đất đá **phong hóa** mạnh, nhiều vết nứt\n- Động đất, dòng chảy xói chân dốc'],
        ['🚜', 'Nguyên nhân do con người', '- **Phá rừng** (mất rễ cây giữ đất)\n- **Cắt chân taluy** để làm đường, xây nhà\n- Khai thác khoáng sản, đổ đất đá thải lên sườn dốc'],
        ['🚨', 'Dấu hiệu & phòng tránh', 'Dấu hiệu: **vết nứt** trên sườn hoặc tường nhà, cây cột nghiêng, nước chảy ra đục ngầu, tiếng động lạ trong lòng núi.\nPhòng tránh: theo dõi cảnh báo, **sơ tán sớm** khi mưa lớn kéo dài; trồng rừng, kè chân dốc, không xây nhà sát taluy.']
      ],
      q: [
        { q: 'Hệ số an toàn FS của sườn dốc nhỏ hơn 1 nghĩa là', o: ['sườn dốc sẽ trượt', 'sườn rất ổn định', 'đất khô hoàn toàn', 'không có mưa'], a: 0 },
        { q: 'Hành động nào làm **tăng** nguy cơ sạt lở?', o: ['Cắt chân dốc làm đường', 'Trồng rừng phòng hộ', 'Xây kè chân dốc', 'Làm rãnh thoát nước'], a: 0 },
        { q: 'Thấy vết nứt mới xuất hiện trên sườn đồi sau nhiều ngày mưa, em nên', o: ['báo người lớn, chính quyền và sơ tán', 'lên kiểm tra vết nứt', 'tiếp tục ở trong nhà', 'lấp vết nứt bằng đất'], a: 0 },
        { q: 'Rễ cây giúp giữ đất, giảm nguy cơ sạt lở.', tf: true }
      ] },
    { n: 'Khí quyển & nhiệt độ — hiệu ứng phơn', i: '🌡️', sim: 'foehn', labTip: 'Tăng độ cao dãy núi lên 2500 m và độ ẩm 90% — so sánh nhiệt độ hai bên sườn núi.',
      th: [
        ['🌍', 'Các tầng khí quyển', 'Tầng **đối lưu** (sát mặt đất, dày khoảng 8–16 km) chứa phần lớn hơi nước: mây, mưa, gió bão đều xảy ra ở đây. Phía trên là tầng bình lưu có **lớp ô-dôn** hấp thụ tia cực tím.'],
        ['📉', 'Nhiệt độ giảm theo độ cao', 'Trong tầng đối lưu, trung bình lên cao **100 m nhiệt độ giảm khoảng 0,6 °C**.\nVí dụ: chân núi 30 °C → đỉnh 2000 m khoảng 18 °C. Vì vậy Sa Pa, Đà Lạt mát mẻ.'],
        ['🔥', 'Gió phơn (gió Lào)', 'Khối khí ẩm bị núi chặn, bốc lên: lạnh đi, hơi nước **ngưng tụ thành mưa** ở sườn đón gió. Vượt núi, khối khí đã khô **đi xuống**, nóng lên 1 °C/100 m → **khô nóng** ở sườn khuất gió.\nỞ nước ta: gió Tây Nam vượt dãy Trường Sơn gây **gió Lào** ở Bắc Trung Bộ đầu mùa hạ.']
      ],
      q: [
        { q: 'Chân núi 28 °C. Theo mức giảm 0,6 °C/100 m, đỉnh núi cao 2000 m có nhiệt độ bao nhiêu °C?', n: 16, u: '°C' },
        { q: 'Mây, mưa, gió bão xảy ra chủ yếu ở tầng nào?', o: ['Tầng đối lưu', 'Tầng bình lưu', 'Tầng giữa', 'Tầng ion'], a: 0 },
        { q: 'Gió Lào khô nóng ở Bắc Trung Bộ là kết quả của hiệu ứng nào?', o: ['Hiệu ứng phơn khi gió vượt Trường Sơn', 'Hiệu ứng nhà kính', 'Thủy triều', 'Dòng biển lạnh'], a: 0 },
        { q: 'Ở sườn khuất gió, không khí đi xuống nên khô và nóng lên.', tf: true }
      ] },
    { n: 'Khí áp, gió & bão', i: '🌀', sim: 'wind', labTip: 'Kéo áp thấp lại gần áp cao và tăng độ sâu áp thấp: gió mạnh lên, xoáy rõ hơn.',
      th: [
        ['📊', 'Khí áp', 'Là sức nén của không khí lên mặt đất, trung bình khoảng **1013 hPa** ở mực nước biển. Không khí nóng nở ra, nhẹ → **áp thấp**; không khí lạnh co lại, nặng → **áp cao**.'],
        ['🌬️', 'Gió', 'Gió thổi từ nơi **áp cao** đến nơi **áp thấp**. Chênh lệch khí áp càng lớn, gió càng mạnh. Do Trái Đất tự quay, gió bị lệch **sang phải ở bán cầu Bắc**, sang trái ở bán cầu Nam.'],
        ['🇻🇳', 'Gió mùa ở Việt Nam', '- Mùa đông: **gió mùa Đông Bắc** lạnh, khô (đầu mùa), ẩm, mưa phùn (cuối mùa) ở miền Bắc\n- Mùa hạ: **gió mùa Tây Nam** nóng ẩm, gây mưa lớn'],
        ['🌀', 'Bão nhiệt đới', 'Là vùng **áp thấp rất sâu** hình thành trên biển nóng. Ở bán cầu Bắc gió xoáy **ngược chiều kim đồng hồ**. Áp thấp nhiệt đới có sức gió cấp 6–7; từ **cấp 8** trở lên gọi là bão. Biển Đông là nơi nhiều bão.']
      ],
      q: [
        { q: 'Gió thổi từ', o: ['áp cao về áp thấp', 'áp thấp về áp cao', 'biển vào đất liền luôn luôn', 'xích đạo về cực luôn luôn'], a: 0 },
        { q: 'Ở bán cầu Bắc, gió trong cơn bão xoáy theo chiều', o: ['ngược chiều kim đồng hồ', 'cùng chiều kim đồng hồ', 'thẳng không xoáy', 'thay đổi ngẫu nhiên'], a: 0 },
        { q: 'Sức gió từ cấp mấy trở lên thì được gọi là bão?', n: 8 },
        { q: 'Gió mùa Đông Bắc gây mùa đông lạnh ở miền Bắc nước ta.', tf: true }
      ] },
    { n: 'Thời tiết, dự báo & dụng cụ đo', i: '🌦️',
      th: [
        ['🌦️', 'Thời tiết & khí hậu', '**Thời tiết**: trạng thái khí quyển ngắn hạn (hôm nay, tuần này). **Khí hậu**: chế độ thời tiết đặc trưng, lặp lại nhiều năm của một nơi.'],
        ['📏', 'Dụng cụ đo khí tượng', '- **Nhiệt kế**: nhiệt độ (đặt trong lều khí tượng, cách mặt đất 1,5–2 m)\n- **Ẩm kế**: độ ẩm\n- **Vũ kế** (thùng đo mưa): lượng mưa (mm)\n- **Khí áp kế**: khí áp (hPa)\n- **Phong kế** / cờ gió: tốc độ và hướng gió'],
        ['🧮', 'Tính nhiệt độ trung bình', 'Nhiệt độ trung bình ngày = trung bình các lần đo trong ngày (ví dụ 4 lần lúc 1h, 7h, 13h, 19h).\nNhiệt độ trung bình năm = trung bình 12 tháng.'],
        ['☁️', 'Mây & mưa', 'Không khí bốc lên cao → lạnh đi → hơi nước **ngưng tụ** quanh hạt bụi thành mây. Giọt nước đủ lớn, nặng → rơi xuống thành mưa.']
      ],
      q: [
        { q: 'Dụng cụ dùng để đo lượng mưa là', o: ['vũ kế', 'nhiệt kế', 'khí áp kế', 'ẩm kế'], a: 0 },
        { q: 'Đo nhiệt độ 4 lần trong ngày được 22, 25, 31, 26 °C. Nhiệt độ trung bình ngày là bao nhiêu °C?', n: 26, u: '°C' },
        { q: '“Hôm nay Hà Nội mưa rào và có dông” là nói về', o: ['thời tiết', 'khí hậu', 'địa hình', 'thổ nhưỡng'], a: 0 }
      ] }
  ]
},
{
  id: 'math-num6', subj: 'math', icon: '🔢', name: 'Số học: số nguyên tố, ƯCLN, BCNN & lũy thừa', lv: 'Lớp 6', diff: 1,
  desc: 'Dấu hiệu chia hết, số nguyên tố, phân tích ra thừa số, ƯCLN – BCNN và lũy thừa — nền tảng của mọi bài toán số.',
  lessons: [
    { n: 'Dấu hiệu chia hết & số nguyên tố', i: '🔍',
      th: [
        ['✅', 'Dấu hiệu chia hết', '- Chia hết cho **2**: chữ số tận cùng chẵn\n- Cho **5**: tận cùng 0 hoặc 5\n- Cho **3**: tổng các chữ số chia hết cho 3\n- Cho **9**: tổng các chữ số chia hết cho 9'],
        ['💎', 'Số nguyên tố', 'Số tự nhiên lớn hơn 1, chỉ có **hai ước** là 1 và chính nó: 2, 3, 5, 7, 11, 13…\n**2** là số nguyên tố chẵn duy nhất. Số 0 và 1 không phải số nguyên tố.'],
        ['🌳', 'Phân tích ra thừa số nguyên tố', '» 60 = 2² · 3 · 5\nChia liên tiếp cho các số nguyên tố nhỏ nhất có thể.']
      ],
      q: [
        { q: 'Số nào chia hết cho cả 3 và 5?', o: ['345', '355', '343', '512'], a: 0, e: 'Tận cùng 5 và 3 + 4 + 5 = 12 chia hết cho 3.' },
        { q: 'Có bao nhiêu số nguyên tố nhỏ hơn 20?', n: 8, e: '2, 3, 5, 7, 11, 13, 17, 19.' },
        { q: 'Phân tích 72 ra thừa số nguyên tố được', o: ['2³ · 3²', '2² · 3³', '2 · 6²', '8 · 9'], a: 0 },
        { q: 'Số 1 là số nguyên tố.', tf: false }
      ] },
    { n: 'ƯCLN & BCNN', i: '🤝',
      th: [
        ['🤝', 'Ước chung lớn nhất', 'Phân tích ra thừa số nguyên tố, lấy các thừa số **chung**, mỗi thừa số lấy số mũ **nhỏ nhất**.\n» 12 = 2²·3; 18 = 2·3² → ƯCLN = 2·3 = 6'],
        ['🧩', 'Bội chung nhỏ nhất', 'Lấy các thừa số **chung và riêng**, mỗi thừa số lấy số mũ **lớn nhất**.\n» BCNN(12, 18) = 2²·3² = 36'],
        ['💡', 'Mối liên hệ & ứng dụng', 'ƯCLN(a, b) · BCNN(a, b) = a · b.\nBài toán “chia đều nhiều nhất” → ƯCLN; “cùng gặp lại sau ít nhất” → BCNN.']
      ],
      q: [
        { q: 'ƯCLN(24, 36) = ?', n: 12 },
        { q: 'BCNN(4, 6) = ?', n: 12 },
        { q: 'Có 24 bút và 32 vở chia đều vào các phần quà. Nhiều nhất được bao nhiêu phần?', n: 8 },
        { q: 'Hai xe buýt cứ 10 phút và 15 phút xuất bến một lần, cùng xuất bến lúc 6:00. Sau ít nhất bao nhiêu phút chúng lại cùng xuất bến?', n: 30, u: 'phút' }
      ] },
    { n: 'Lũy thừa & thứ tự thực hiện phép tính', i: '⚡',
      th: [
        ['⚡', 'Lũy thừa', 'aⁿ = a · a · … · a (n thừa số). 2⁵ = 32; 10³ = 1000; a¹ = a; a⁰ = 1 (a ≠ 0).'],
        ['✖️', 'Nhân, chia lũy thừa cùng cơ số', '» aᵐ · aⁿ = aᵐ⁺ⁿ\n» aᵐ : aⁿ = aᵐ⁻ⁿ (m ≥ n)'],
        ['📋', 'Thứ tự thực hiện phép tính', 'Ngoặc → **lũy thừa** → nhân, chia (trái sang phải) → cộng, trừ (trái sang phải).']
      ],
      q: [
        { q: '3⁴ = ?', n: 81 },
        { q: '2³ · 2⁴ = 2^? (nhập số mũ)', n: 7 },
        { q: 'Tính 5 + 2 · 3² = ?', n: 23 },
        { q: '7⁰ = ?', n: 1 }
      ] }
  ]
},
{
  id: 'math-tri7', subj: 'math', icon: '🔺', name: 'Tam giác & các đường đặc biệt', lv: 'Lớp 7', diff: 2,
  desc: 'Tổng ba góc, các trường hợp bằng nhau, bất đẳng thức tam giác và bốn loại đường đồng quy — kéo đỉnh để tự khám phá.',
  lessons: [
    { n: 'Tổng ba góc & bất đẳng thức tam giác', i: '🔺', sim: 'triangle', labTip: 'Kéo các đỉnh và để ý “Tổng ba góc” luôn bằng 180°.',
      th: [
        ['🔺', 'Tổng ba góc', 'Tổng ba góc của một tam giác bằng **180°**. Góc ngoài bằng tổng hai góc trong không kề với nó.'],
        ['📏', 'Bất đẳng thức tam giác', 'Mỗi cạnh **nhỏ hơn tổng** và **lớn hơn hiệu** hai cạnh còn lại: |b − c| < a < b + c.'],
        ['⚖️', 'Cạnh và góc đối diện', 'Trong một tam giác, cạnh lớn hơn đối diện với góc lớn hơn (và ngược lại).']
      ],
      q: [
        { q: 'Tam giác có hai góc 50° và 65°. Góc còn lại bằng bao nhiêu độ?', n: 65, u: '°' },
        { q: 'Bộ ba độ dài nào **không** thể là ba cạnh tam giác?', o: ['2, 3, 6', '3, 4, 5', '4, 4, 7', '5, 6, 10'], a: 0, e: '2 + 3 = 5 < 6.' },
        { q: 'Tam giác ABC có AB = 5, AC = 8. Góc nào lớn hơn?', o: ['Góc B', 'Góc C', 'Bằng nhau', 'Không xác định'], a: 0, e: 'Góc B đối diện cạnh AC lớn hơn.' }
      ] },
    { n: 'Các trường hợp bằng nhau của tam giác', i: '🪞',
      th: [
        ['🪞', 'c.c.c', 'Ba cạnh của tam giác này bằng ba cạnh của tam giác kia.'],
        ['📐', 'c.g.c', 'Hai cạnh và **góc xen giữa** bằng nhau.'],
        ['📏', 'g.c.g', 'Một cạnh và **hai góc kề** cạnh đó bằng nhau.'],
        ['📌', 'Tam giác vuông', 'Thêm trường hợp **cạnh huyền – góc nhọn** và **cạnh huyền – cạnh góc vuông**.']
      ],
      q: [
        { q: 'Hai tam giác có AB = DE, góc B = góc E, BC = EF. Chúng bằng nhau theo trường hợp', o: ['c.g.c', 'c.c.c', 'g.c.g', 'không bằng nhau'], a: 0 },
        { q: 'Hai tam giác có ba góc bằng nhau từng đôi một thì chắc chắn bằng nhau.', tf: false, e: 'Chỉ đồng dạng — có thể to nhỏ khác nhau.' },
        { q: 'Trường hợp “cạnh huyền – góc nhọn” chỉ dùng cho tam giác', o: ['vuông', 'đều', 'tù', 'cân'], a: 0 }
      ] },
    { n: 'Bốn đường đồng quy', i: '🎯', sim: 'triangle', labTip: 'Bật lần lượt trung tuyến, đường cao, phân giác, trung trực — xem các tâm G, H, I, O.',
      th: [
        ['⚖️', 'Trung tuyến → trọng tâm G', 'Ba trung tuyến cắt nhau tại **trọng tâm G**, cách mỗi đỉnh **2/3** độ dài trung tuyến. Đặt tấm bìa tam giác lên đầu bút tại G, nó sẽ thăng bằng!'],
        ['📍', 'Đường cao → trực tâm H', 'Ba đường cao cắt nhau tại **trực tâm H**. Tam giác tù có H nằm ngoài tam giác.'],
        ['🎯', 'Phân giác → tâm nội tiếp I', 'I cách đều **ba cạnh** → tâm đường tròn nội tiếp.'],
        ['⭕', 'Trung trực → tâm ngoại tiếp O', 'O cách đều **ba đỉnh** → tâm đường tròn ngoại tiếp. Tam giác vuông có O là **trung điểm cạnh huyền**.']
      ],
      q: [
        { q: 'Trung tuyến AM = 9 cm. Khoảng cách AG (G là trọng tâm) bằng bao nhiêu cm?', n: 6, u: 'cm' },
        { q: 'Điểm cách đều ba đỉnh tam giác là giao điểm của ba đường', o: ['trung trực', 'trung tuyến', 'phân giác', 'đường cao'], a: 0 },
        { q: 'Điểm cách đều ba cạnh tam giác là giao điểm của ba đường', o: ['phân giác', 'trung trực', 'trung tuyến', 'đường cao'], a: 0 },
        { q: 'Tam giác vuông có cạnh huyền 10 cm. Bán kính đường tròn ngoại tiếp bằng bao nhiêu cm?', n: 5, u: 'cm' }
      ] }
  ]
},
{
  id: 'math-func', subj: 'math', icon: '📈', name: 'Hàm số & đồ thị', lv: 'Lớp 8 – 10', diff: 2,
  desc: 'Hàm bậc nhất, vị trí hai đường thẳng, giải hệ bằng đồ thị và các phép biến đổi đồ thị — tất cả đều kéo thả được.',
  lessons: [
    { n: 'Hàm số bậc nhất y = ax + b', i: '📏', mod: 'math', labTip: 'Vẽ y = 2x + 1, y = 2x − 3 và y = −x + 2 để so sánh hệ số góc.',
      th: [
        ['📏', 'Định nghĩa', 'y = ax + b (a ≠ 0). Đồ thị là **đường thẳng** cắt trục tung tại (0; b).\n**a** gọi là hệ số góc.'],
        ['↗️', 'Đồng biến – nghịch biến', 'a > 0: hàm **đồng biến** (đường đi lên); a < 0: **nghịch biến** (đi xuống).'],
        ['🔀', 'Vị trí hai đường thẳng', 'y = ax + b và y = a\'x + b\':\n- a ≠ a\' → **cắt nhau**\n- a = a\', b ≠ b\' → **song song**\n- a = a\', b = b\' → **trùng nhau**\n- a·a\' = −1 → **vuông góc**']
      ],
      q: [
        { q: 'Đồ thị y = 3x − 6 cắt trục hoành tại x = ?', n: 2 },
        { q: 'Hàm số y = −2x + 5', o: ['nghịch biến', 'đồng biến', 'không đổi', 'không xác định'], a: 0 },
        { q: 'Đường thẳng y = 2x + 1 song song với đường nào?', o: ['y = 2x − 7', 'y = −2x + 1', 'y = x + 1', 'y = 0,5x'], a: 0 },
        { q: 'Hai đường y = 2x và y = −0,5x + 3 vuông góc với nhau.', tf: true }
      ] },
    { n: 'Giải hệ phương trình bằng đồ thị', i: '✖️', sim: 'linsys', labTip: 'Chỉnh hệ số để tạo ba trường hợp: cắt nhau, song song, trùng nhau.',
      th: [
        ['✖️', 'Ý nghĩa hình học', 'Mỗi phương trình ax + by = c là một **đường thẳng**. Nghiệm của hệ là **giao điểm** của hai đường thẳng.'],
        ['🧮', 'Định thức', 'D = a₁b₂ − a₂b₁.\n- D ≠ 0: nghiệm duy nhất\n- D = 0: vô nghiệm hoặc vô số nghiệm']
      ],
      q: [
        { q: 'Hệ x + y = 4; x − y = 2 có nghiệm x = ?', n: 3 },
        { q: 'Hệ 2x + 4y = 6; x + 2y = 3 có', o: ['vô số nghiệm', 'vô nghiệm', '1 nghiệm', '2 nghiệm'], a: 0 },
        { q: 'D của hệ 3x + y = 1; 2x − y = 4 bằng bao nhiêu?', n: -5 }
      ] },
    { n: 'Biến đổi đồ thị', i: '🔁', sim: 'transform', labTip: 'Chọn f(x) = x², đặt h = 2, k = −1 rồi thử a = −1.',
      th: [
        ['➡️', 'Tịnh tiến', 'y = f(x − h) + k: dịch đồ thị sang **phải h**, lên **trên k** đơn vị (h, k âm thì ngược lại).'],
        ['↕️', 'Co giãn & lật', 'y = a·f(x): giãn theo chiều dọc |a| lần; a < 0 thì **lật qua trục hoành**.\ny = f(bx): co theo chiều ngang |b| lần; b < 0 thì lật qua trục tung.'],
        ['🎯', 'Ứng dụng', 'Từ đồ thị y = x², dễ vẽ y = (x − 2)² − 1: đỉnh dời tới (2; −1).']
      ],
      q: [
        { q: 'Đồ thị y = (x − 3)² có đỉnh tại x = ?', n: 3 },
        { q: 'y = x² + 4 thu được từ y = x² bằng cách', o: ['dịch lên 4 đơn vị', 'dịch xuống 4 đơn vị', 'dịch sang phải 4', 'dịch sang trái 4'], a: 0 },
        { q: 'y = −f(x) đối xứng với y = f(x) qua trục hoành.', tf: true }
      ] }
  ]
},
{
  id: 'math-vec', subj: 'math', icon: '➡️', name: 'Vectơ & tọa độ trong mặt phẳng', lv: 'Lớp 10', diff: 3,
  desc: 'Vectơ, quy tắc hình bình hành, tọa độ, tích vô hướng và góc giữa hai vectơ — kéo mũi tên để hiểu.',
  lessons: [
    { n: 'Vectơ, tổng & hiệu', i: '➡️', sim: 'vector', labTip: 'Kéo đầu hai vectơ, chọn “a + b” rồi “a − b”.',
      th: [
        ['➡️', 'Vectơ là gì?', 'Đoạn thẳng **có hướng**: có điểm đầu, điểm cuối, độ dài và hướng. Hai vectơ bằng nhau khi **cùng hướng và cùng độ dài**.'],
        ['▱', 'Quy tắc hình bình hành', 'ABCD là hình bình hành thì AB⃗ + AD⃗ = AC⃗.\nQuy tắc ba điểm: AB⃗ + BC⃗ = AC⃗.'],
        ['➖', 'Hiệu hai vectơ', 'a⃗ − b⃗ = a⃗ + (−b⃗). Với ba điểm bất kì: OB⃗ − OA⃗ = AB⃗.'],
        ['✖️', 'Tích vectơ với số', 'k·a⃗ cùng hướng a⃗ nếu k > 0, ngược hướng nếu k < 0, độ dài |k|·|a⃗|. M là trung điểm AB ⇔ MA⃗ + MB⃗ = 0⃗.']
      ],
      q: [
        { q: 'Cho ba điểm A, B, C. AB⃗ + BC⃗ bằng', o: ['AC⃗', 'CA⃗', 'BA⃗', '0⃗'], a: 0 },
        { q: 'G là trọng tâm tam giác ABC thì GA⃗ + GB⃗ + GC⃗ bằng', o: ['0⃗', 'AB⃗', '3AG⃗', 'BC⃗'], a: 0 },
        { q: 'Hai vectơ cùng độ dài thì bằng nhau.', tf: false, e: 'Còn phải cùng hướng.' }
      ] },
    { n: 'Tọa độ & tích vô hướng', i: '📍', sim: 'vector', labTip: 'Chọn hai vectơ vuông góc, ví dụ (2; 1) và (−1; 2): tích vô hướng bằng 0.',
      th: [
        ['📍', 'Tọa độ vectơ', 'A(x₁; y₁), B(x₂; y₂) → AB⃗ = (x₂ − x₁; y₂ − y₁), |AB⃗| = √[(x₂ − x₁)² + (y₂ − y₁)²].\nTrung điểm M = ((x₁ + x₂)/2; (y₁ + y₂)/2).'],
        ['•', 'Tích vô hướng', '» a⃗·b⃗ = x₁x₂ + y₁y₂ = |a⃗|·|b⃗|·cos(a⃗, b⃗)\na⃗ ⟂ b⃗ ⇔ a⃗·b⃗ = 0.'],
        ['📐', 'Góc giữa hai vectơ', '» cos(a⃗, b⃗) = (x₁x₂ + y₁y₂) / (|a⃗|·|b⃗|)']
      ],
      q: [
        { q: 'A(1; 2), B(4; 6). Độ dài AB = ?', n: 5 },
        { q: 'Tích vô hướng của a⃗ = (3; −2) và b⃗ = (4; 1) là?', n: 10 },
        { q: 'Vectơ nào vuông góc với a⃗ = (2; 3)?', o: ['(3; −2)', '(2; 3)', '(−2; −3)', '(3; 2)'], a: 0 },
        { q: 'Trung điểm của A(2; 4) và B(6; 0) có hoành độ bằng?', n: 4 }
      ] }
  ]
},
{
  id: 'math-trig', subj: 'math', icon: '🌀', name: 'Lượng giác', lv: 'Lớp 10 – 11', diff: 3,
  desc: 'Đường tròn lượng giác, radian, công thức lượng giác và phương trình lượng giác cơ bản.',
  lessons: [
    { n: 'Đường tròn lượng giác & radian', i: '🌀', sim: 'unitcircle', labTip: 'Kéo điểm M qua từng góc phần tư và quan sát dấu của sin, cos.',
      th: [
        ['🌀', 'Radian', '» π rad = 180°\n1 rad ≈ 57,3°. Ví dụ 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6.'],
        ['⭕', 'Đường tròn lượng giác', 'Tâm O, bán kính 1, chiều dương **ngược chiều kim đồng hồ**. Điểm M ứng với góc α có tọa độ **(cos α; sin α)**.'],
        ['➕', 'Dấu của sin, cos', 'Góc phần tư I: sin, cos đều dương. II: sin dương, cos âm. III: cả hai âm. IV: cos dương, sin âm.\nMẹo: “**Cos đi, sin ở, tan đứng, cot nằm**” để nhớ trục.']
      ],
      q: [
        { q: '150° bằng bao nhiêu π rad? (nhập hệ số, ví dụ 0,5 nghĩa là π/2)', n: 0.8333, tol: 0.005 },
        { q: 'cos 180° = ?', n: -1 },
        { q: 'Góc 210° thuộc góc phần tư thứ mấy?', n: 3 },
        { q: 'sin 120° > 0.', tf: true }
      ] },
    { n: 'Công thức lượng giác', i: '🧮', sim: 'unitcircle',
      th: [
        ['🧮', 'Hệ thức cơ bản', '» sin²α + cos²α = 1\n» tan α = sin α / cos α;   1 + tan²α = 1/cos²α'],
        ['➕', 'Công thức cộng', '» sin(a ± b) = sin a cos b ± cos a sin b\n» cos(a ± b) = cos a cos b ∓ sin a sin b'],
        ['✌️', 'Công thức nhân đôi', '» sin 2a = 2 sin a cos a\n» cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a']
      ],
      q: [
        { q: 'Biết sin α = 0,6 và cos α = 0,8. sin 2α = ?', n: 0.96 },
        { q: 'Biết sin α = 0,6 và cos α = 0,8. cos 2α = ?', n: 0.28 },
        { q: 'cos(90° − α) bằng', o: ['sin α', 'cos α', '−sin α', 'tan α'], a: 0 },
        { q: 'Với cos α = 0,5 (α nhọn), tan²α = ?', n: 3 }
      ] },
    { n: 'Phương trình lượng giác cơ bản', i: '📐',
      th: [
        ['📐', 'sin x = m', 'Nếu |m| ≤ 1, gọi α là góc có sin α = m:\n» x = α + k2π  hoặc  x = π − α + k2π'],
        ['📏', 'cos x = m', '» x = ±α + k2π'],
        ['📈', 'tan x = m', '» x = α + kπ (luôn có nghiệm)\nNhớ: sin x = m, cos x = m **vô nghiệm** khi |m| > 1.']
      ],
      mod: 'math', labTip: 'Vẽ y = sin(x) và y = 0.5 để thấy vô số giao điểm (vô số nghiệm).',
      q: [
        { q: 'Phương trình sin x = 2', o: ['vô nghiệm', 'có 1 nghiệm', 'có 2 nghiệm', 'có vô số nghiệm'], a: 0 },
        { q: 'Nghiệm của cos x = 1 là', o: ['x = k2π', 'x = π/2 + kπ', 'x = kπ', 'x = π + k2π'], a: 0 },
        { q: 'Trong đoạn [0; 2π], phương trình sin x = 0,5 có bao nhiêu nghiệm?', n: 2 }
      ] }
  ]
},
{
  id: 'math-seq', subj: 'math', icon: '🪜', name: 'Dãy số, cấp số cộng & cấp số nhân', lv: 'Lớp 11', diff: 3,
  desc: 'Từ dãy số đến cấp số cộng, cấp số nhân, tính tổng và bài toán lãi kép trong đời sống.',
  lessons: [
    { n: 'Cấp số cộng', i: '🪜', sim: 'sequence', labTip: 'Chọn cấp số cộng, đặt u₁ = 2, d = 3 rồi kéo n.',
      th: [
        ['🪜', 'Định nghĩa', 'Dãy số mà mỗi số hạng (từ số thứ hai) bằng số liền trước **cộng thêm d** (công sai).\n» uₙ = u₁ + (n − 1)d'],
        ['➕', 'Tổng n số hạng', '» Sₙ = n(u₁ + uₙ)/2 = n[2u₁ + (n − 1)d]/2\nCâu chuyện cậu bé Gauss: 1 + 2 + … + 100 = 100 · 101 / 2 = 5050.'],
        ['🔗', 'Tính chất', 'Ba số a, b, c lập cấp số cộng ⇔ **2b = a + c**.']
      ],
      q: [
        { q: 'Cấp số cộng u₁ = 3, d = 4. u₁₀ = ?', n: 39 },
        { q: 'Tổng 1 + 3 + 5 + … + 99 = ?', n: 2500 },
        { q: 'Ba số 2, x, 14 lập cấp số cộng. x = ?', n: 8 }
      ] },
    { n: 'Cấp số nhân & lãi kép', i: '💰', sim: 'sequence', labTip: 'Chọn “Lãi kép”, gốc 100 triệu, lãi 6%, n = 10 năm.',
      th: [
        ['✖️', 'Định nghĩa', 'Mỗi số hạng bằng số liền trước **nhân với q** (công bội).\n» uₙ = u₁ · qⁿ⁻¹'],
        ['➕', 'Tổng n số hạng', '» Sₙ = u₁(qⁿ − 1)/(q − 1)  (q ≠ 1)'],
        ['💰', 'Lãi kép', 'Gửi A₀ đồng, lãi suất r mỗi kì, sau n kì:\n» A = A₀(1 + r)ⁿ\n100 triệu, 6%/năm, sau 2 năm: 100 · 1,06² = 112,36 triệu.'],
        ['🔗', 'Tính chất', 'a, b, c lập cấp số nhân ⇔ **b² = a·c**.']
      ],
      q: [
        { q: 'Cấp số nhân u₁ = 2, q = 3. u₅ = ?', n: 162 },
        { q: 'Tổng 1 + 2 + 4 + … + 2⁹ = ?', n: 1023 },
        { q: 'Gửi 200 triệu, lãi kép 5%/năm. Sau 2 năm được bao nhiêu triệu?', n: 220.5, u: 'triệu' },
        { q: 'Ba số 4, x, 9 (x > 0) lập cấp số nhân. x = ?', n: 6 }
      ] }
  ]
}
,
{
  id: 'bio-evo', subj: 'bio', icon: '🦋', name: 'Tiến hóa & chọn lọc tự nhiên', lv: 'Lớp 12 · THPT QG', diff: 3,
  desc: 'Đột biến, chọn lọc tự nhiên đào thải và giữ lại, vi khuẩn kháng thuốc, di truyền quần thể — học qua mô phỏng thỏ, bướm, vi khuẩn.',
  lessons: [
    { n: 'Biến dị & đột biến — nguyên liệu tiến hóa', i: '🧬', bio: 'sel', labTip: 'Chọn “Thỏ và sói”, bấm “Đột biến lông trắng” rồi chạy ở môi trường Bắc Cực.',
      th: [
        ['🧬', 'Biến dị di truyền', 'Gồm **đột biến** (gen, NST) và **biến dị tổ hợp** (do giao phối). Đột biến là **nguồn nguyên liệu sơ cấp**, biến dị tổ hợp là nguyên liệu **thứ cấp** của tiến hóa.'],
        ['🎲', 'Đột biến là ngẫu nhiên', 'Đột biến xảy ra **vô hướng**, không phải để “thích nghi”. Một đột biến có lợi, có hại hay trung tính **tùy môi trường**: lông trắng có lợi ở Bắc Cực nhưng có hại ở đồng cỏ.'],
        ['🙈', 'Alen lặn được “che giấu”', 'Alen lặn có hại tồn tại trong thể dị hợp nên **không bị đào thải hết** khỏi quần thể.']
      ],
      q: [
        { q: 'Nguồn nguyên liệu sơ cấp của tiến hóa là', o: ['đột biến', 'biến dị tổ hợp', 'thường biến', 'chọn lọc tự nhiên'], a: 0 },
        { q: 'Giá trị thích nghi của một đột biến phụ thuộc vào', o: ['môi trường và tổ hợp gen', 'ý muốn của sinh vật', 'kích thước cơ thể', 'tuổi thọ'], a: 0 },
        { q: 'Đột biến luôn có hại cho sinh vật.', tf: false }
      ] },
    { n: 'Chọn lọc tự nhiên: đào thải & giữ lại', i: '🐇', bio: 'sel', labTip: 'Chọn “Bướm sâu đo bạch dương”, đổi môi trường từ rừng sạch sang rừng ô nhiễm và quan sát biểu đồ.',
      th: [
        ['🐇', 'Thực chất chọn lọc tự nhiên', 'Là quá trình **phân hóa khả năng sống sót và sinh sản** của các cá thể có kiểu gen khác nhau. Cá thể thích nghi **sống sót, sinh sản nhiều** → tần số alen có lợi tăng; cá thể kém thích nghi bị **đào thải**.'],
        ['🎯', 'Chọn lọc tác động lên kiểu hình', 'CLTN tác động trực tiếp lên **kiểu hình**, gián tiếp làm biến đổi tần số **kiểu gen, alen**.'],
        ['🦋', 'Ví dụ bướm bạch dương', 'Thế kỉ XIX ở Anh, khói than làm thân cây sẫm màu → bướm đen ít bị chim ăn → tăng mạnh. Khi môi trường sạch trở lại, bướm trắng lại chiếm ưu thế.'],
        ['⚡', 'Tốc độ đào thải', 'Chọn lọc chống **alen trội** có hại đào thải rất nhanh (biểu hiện ngay ở thể dị hợp); chống **alen lặn** thì chậm, không loại hết được.']
      ],
      q: [
        { q: 'Chọn lọc tự nhiên tác động trực tiếp lên', o: ['kiểu hình', 'kiểu gen', 'alen', 'ADN'], a: 0 },
        { q: 'Vì sao bướm đen tăng ở vùng công nghiệp ô nhiễm?', o: ['Chim khó phát hiện bướm đen trên thân cây sẫm màu', 'Khói than làm bướm đổi màu', 'Bướm đen sinh sản nhanh hơn', 'Bướm trắng di cư đi nơi khác'], a: 0 },
        { q: 'Chọn lọc chống lại alen trội có hại diễn ra nhanh hơn chống alen lặn.', tf: true }
      ] },
    { n: 'Vi khuẩn kháng thuốc', i: '💊', bio: 'sel', labTip: 'Chọn “Vi khuẩn kháng thuốc”, so sánh “đủ liều” và “thiếu liều”.',
      th: [
        ['💊', 'Kháng thuốc hình thành thế nào?', 'Trong quần thể vi khuẩn **sẵn có** vài cá thể mang đột biến kháng. Kháng sinh **đào thải** vi khuẩn nhạy cảm → vi khuẩn kháng sống sót, sinh sản cực nhanh → cả quần thể kháng thuốc.'],
        ['⚠️', 'Dùng thuốc sai cách', 'Dùng **thiếu liều, bỏ giữa chừng**, tự ý mua kháng sinh chữa cảm cúm (do virus) đều tạo điều kiện chọn lọc vi khuẩn kháng.'],
        ['✅', 'Dùng kháng sinh đúng', 'Theo đơn bác sĩ, **đủ liều, đủ ngày**; không dùng chung thuốc; kháng sinh **không** chữa bệnh do virus.']
      ],
      q: [
        { q: 'Kháng sinh có vai trò gì trong sự xuất hiện vi khuẩn kháng thuốc?', o: ['Là nhân tố chọn lọc giữ lại vi khuẩn kháng có sẵn', 'Gây ra đột biến kháng thuốc', 'Làm vi khuẩn tự học cách kháng thuốc', 'Không liên quan'], a: 0 },
        { q: 'Kháng sinh có tác dụng chữa bệnh cúm do virus.', tf: false },
        { q: 'Vì sao quần thể vi khuẩn kháng thuốc tăng rất nhanh?', o: ['Vi khuẩn sinh sản nhanh, hệ gen đơn bội nên đột biến biểu hiện ngay', 'Vi khuẩn rất lớn', 'Vi khuẩn sống lâu', 'Vi khuẩn có nhiều NST'], a: 0 }
      ] },
    { n: 'Di truyền quần thể (Hardy – Weinberg)', i: '📊', bio: 'gen2', labTip: 'Chọn dạng “Di truyền quần thể”, so sánh ngẫu phối và tự thụ phấn.',
      th: [
        ['📊', 'Tần số alen', 'Quần thể có AA = x, Aa = y, aa = z (x + y + z = 1) thì **p(A) = x + y/2**, **q(a) = z + y/2**.'],
        ['⚖️', 'Định luật Hardy – Weinberg', 'Quần thể lớn, **ngẫu phối**, không đột biến, không chọn lọc, không di nhập gen → cấu trúc cân bằng: **p²AA + 2pqAa + q²aa = 1**, giữ nguyên qua các thế hệ.'],
        ['🔁', 'Tự thụ phấn & giao phối gần', 'Tỉ lệ dị hợp **giảm một nửa** mỗi thế hệ, đồng hợp tăng → dễ biểu hiện gen lặn có hại (thoái hóa giống). Luật Hôn nhân và gia đình **cấm kết hôn** giữa những người có họ trong phạm vi ba đời.']
      ],
      q: [
        { q: 'Quần thể 0,36AA : 0,48Aa : 0,16aa có tần số alen A bằng?', n: 0.6 },
        { q: 'Quần thể ở trạng thái cân bằng có q(a) = 0,3. Tỉ lệ kiểu gen Aa là?', n: 0.42 },
        { q: 'Quần thể Aa = 1 tự thụ phấn qua 3 thế hệ, tỉ lệ Aa còn lại là?', n: 0.125 },
        { q: 'Quần thể 0,5AA : 0,5aa đang ở trạng thái cân bằng di truyền.', tf: false, e: 'p = q = 0,5 thì cân bằng phải là 0,25 : 0,5 : 0,25.' }
      ] }
  ]
}
);
