/* Khóa học Toán & Vật lý */
window.LV_SC = window.LV_SC || [];
window.LV_SC.push(
/* ======================= TOÁN ======================= */
{
  id: 'math-frac', subj: 'math', icon: '🍕', name: 'Phân số, phần trăm & tỉ lệ', lv: 'Lớp 5 – 6', diff: 1,
  desc: 'Hiểu phân số bằng hình bánh pizza, tính phần trăm giảm giá, tỉ lệ thuận – nghịch trong đời sống.',
  lessons: [
    { n: 'Phân số & phân số bằng nhau', i: '🍕', sim: 'fraction', labTip: 'Kéo thanh trượt để chia bánh, quan sát 2/4 và 1/2 bằng nhau như thế nào.',
      th: [
        ['🍕', 'Phân số a/b', 'Chia đều cái bánh thành **b** phần, lấy **a** phần → phân số a/b. a là **tử số**, b là **mẫu số** (b ≠ 0).'],
        ['⚖️', 'Tính chất cơ bản', 'Nhân hoặc chia cả tử và mẫu cho cùng một số khác 0 thì được phân số bằng nó:\n» 1/2 = 2/4 = 3/6'],
        ['✂️', 'Rút gọn', 'Chia cả tử và mẫu cho **ƯCLN** của chúng:\n» 18/24 = (18:6)/(24:6) = 3/4'],
        ['➕', 'Cộng hai phân số', 'Quy đồng mẫu rồi cộng tử:\n» 1/2 + 1/3 = 3/6 + 2/6 = 5/6']
      ],
      q: [
        { q: 'Rút gọn 12/16 được phân số nào?', o: ['3/4', '6/8', '2/3', '4/3'], a: 0, e: 'ƯCLN(12,16) = 4 → 3/4. (6/8 chưa tối giản.)' },
        { q: '1/4 + 1/2 bằng bao nhiêu? (viết dạng số thập phân)', n: 0.75 },
        { q: 'Phân số nào bằng 2/3?', o: ['10/15', '4/9', '3/2', '6/8'], a: 0 },
        { q: '2/3 của 30 bằng bao nhiêu?', n: 20 }
      ] },
    { n: 'Tỉ số phần trăm', i: '💯',
      th: [
        ['💯', 'Phần trăm là gì?', '“%” nghĩa là “trên 100”: 25% = 25/100 = 0,25.'],
        ['🛍️', 'Tìm a% của một số', '» a% của B = B × a / 100\nÁo 200 000đ giảm 15% → giảm 30 000đ, còn **170 000đ**.'],
        ['📊', 'Tỉ số phần trăm của A và B', '» A : B × 100%\nĐúng 18/20 câu → 18 : 20 × 100% = **90%**.'],
        ['📈', 'Tăng rồi giảm', 'Tăng 10% rồi giảm 10% **không** về giá cũ: 100 → 110 → 99.']
      ],
      q: [
        { q: '20% của 450 bằng bao nhiêu?', n: 90 },
        { q: 'Lớp có 40 bạn, 14 bạn đạt giỏi. Tỉ lệ học sinh giỏi là bao nhiêu %?', n: 35, u: '%' },
        { q: 'Một món hàng 500 000đ giảm 30%. Giá sau khi giảm là bao nhiêu đồng?', n: 350000, u: 'đồng' },
        { q: 'Tăng giá 10% rồi giảm 10% thì giá trở về như cũ.', tf: false, e: '100 → 110 → 99, thấp hơn ban đầu 1%.' }
      ] },
    { n: 'Đại lượng tỉ lệ thuận & tỉ lệ nghịch', i: '⚖️',
      th: [
        ['📈', 'Tỉ lệ thuận', 'y = k·x (k ≠ 0): x tăng bao nhiêu lần thì y **tăng** bấy nhiêu lần.\nVí dụ: số vở và số tiền phải trả.'],
        ['📉', 'Tỉ lệ nghịch', 'x·y = a (a ≠ 0): x tăng bao nhiêu lần thì y **giảm** bấy nhiêu lần.\nVí dụ: số công nhân và số ngày làm xong việc.'],
        ['🧮', 'Bài toán mẫu', '5 công nhân làm xong trong 12 ngày. 10 công nhân → 5·12 = 10·y → **y = 6 ngày**.']
      ],
      q: [
        { q: '3 kg táo giá 90 000đ. 5 kg táo giá bao nhiêu đồng?', n: 150000, u: 'đồng' },
        { q: '6 máy cày xong cánh đồng trong 10 giờ. 4 máy cày trong bao nhiêu giờ?', n: 15, u: 'giờ' },
        { q: 'Vận tốc và thời gian đi hết quãng đường cố định là hai đại lượng', o: ['tỉ lệ nghịch', 'tỉ lệ thuận', 'không liên quan', 'bằng nhau'], a: 0 },
        { q: 'Nếu y = 4x thì khi x = 2,5 ta có y = ?', n: 10 }
      ] }
  ]
},
{
  id: 'math-alg9', subj: 'math', icon: '🧮', name: 'Đại số ôn thi vào 10', lv: 'Lớp 8 – 9', diff: 3,
  desc: 'Hằng đẳng thức, căn bậc hai, hệ phương trình, phương trình bậc hai và hệ thức Vi-ét — trọng tâm đề tuyển sinh.',
  lessons: [
    { n: '7 hằng đẳng thức đáng nhớ', i: '🟦',
      th: [
        ['🟦', 'Bình phương', '» (a + b)² = a² + 2ab + b²\n» (a − b)² = a² − 2ab + b²\n» a² − b² = (a − b)(a + b)'],
        ['🧊', 'Lập phương', '» (a + b)³ = a³ + 3a²b + 3ab² + b³\n» (a − b)³ = a³ − 3a²b + 3ab² − b³'],
        ['🔗', 'Tổng & hiệu hai lập phương', '» a³ + b³ = (a + b)(a² − ab + b²)\n» a³ − b³ = (a − b)(a² + ab + b²)'],
        ['⚡', 'Mẹo tính nhẩm', '99² = (100 − 1)² = 10000 − 200 + 1 = **9801**\n51 · 49 = 50² − 1² = **2499**']
      ],
      q: [
        { q: 'Khai triển (x + 3)² được', o: ['x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', 'x² + 6x + 3'], a: 0 },
        { q: 'Tính nhẩm 101² = ?', n: 10201 },
        { q: 'Phân tích x² − 25 thành nhân tử', o: ['(x − 5)(x + 5)', '(x − 5)²', '(x − 25)(x + 1)', '(x + 5)²'], a: 0 },
        { q: 'Giá trị của 52 · 48 là bao nhiêu?', n: 2496, e: '50² − 2² = 2500 − 4.' },
        { q: '(a − b)² = a² − b² với mọi a, b.', tf: false }
      ] },
    { n: 'Căn bậc hai & biến đổi căn thức', i: '√',
      th: [
        ['√', 'Định nghĩa', 'Với a ≥ 0, √a là số **không âm** có bình phương bằng a: √49 = 7.\nBiểu thức √A có nghĩa khi **A ≥ 0**.'],
        ['🔑', 'Hằng đẳng thức √(A²) = |A|', '√((−5)²) = |−5| = 5 — đừng quên giá trị tuyệt đối!'],
        ['✖️', 'Nhân, chia, đưa ra ngoài dấu căn', '» √a · √b = √(ab);   √(a/b) = √a / √b\n» √50 = √(25·2) = 5√2'],
        ['🧹', 'Trục căn ở mẫu', '» 1/√2 = √2/2\n» 1/(√3 − 1) = (√3 + 1)/2  (nhân liên hợp)']
      ],
      mod: 'math', labTip: 'Vẽ y = sqrt(x) để thấy hàm căn chỉ xác định khi x ≥ 0.',
      q: [
        { q: '√(3 − x) có nghĩa khi', o: ['x ≤ 3', 'x ≥ 3', 'x < 3', 'x > 3'], a: 0 },
        { q: 'Tính √12 · √3', n: 6 },
        { q: 'Rút gọn √72 được', o: ['6√2', '8√3', '36√2', '2√6'], a: 0 },
        { q: 'Với x < 0, √(x²) bằng', o: ['−x', 'x', '±x', 'x²'], a: 0 }
      ] },
    { n: 'Hệ hai phương trình bậc nhất hai ẩn', i: '🔢',
      th: [
        ['📐', 'Dạng tổng quát', '» ax + by = c\n» a\'x + b\'y = c\'\nNghiệm là cặp (x; y) thỏa **cả hai** phương trình — giao điểm hai đường thẳng.'],
        ['🔄', 'Phương pháp thế', 'Rút x (hoặc y) từ một phương trình, **thế** vào phương trình kia → phương trình một ẩn.'],
        ['➕', 'Phương pháp cộng đại số', 'Nhân để hệ số của một ẩn **đối nhau**, rồi cộng hai phương trình để khử ẩn đó.'],
        ['🎲', 'Số nghiệm', 'Hai đường thẳng cắt nhau → 1 nghiệm; song song → vô nghiệm; trùng nhau → vô số nghiệm.']
      ],
      mod: 'math', labTip: 'Vẽ đồng thời y = 5 − x và y = 2x − 1 để thấy giao điểm (2; 3).',
      q: [
        { q: 'Giải hệ x + y = 5; x − y = 1. Giá trị của x là?', n: 3 },
        { q: 'Giải hệ 2x + y = 7; x − y = 2. Giá trị của y là?', n: 1, e: 'Cộng hai phương trình: 3x = 9 → x = 3, y = 1.' },
        { q: 'Hệ x + y = 2; x + y = 5 có', o: ['vô nghiệm', '1 nghiệm', 'vô số nghiệm', '2 nghiệm'], a: 0 },
        { q: 'Mua 2 bút và 3 vở hết 26 nghìn, 1 bút và 1 vở hết 10 nghìn. Giá 1 quyển vở (nghìn đồng)?', n: 6 }
      ] },
    { n: 'Phương trình bậc hai & hệ thức Vi-ét', i: '📈', sim: 'quad', labTip: 'Chỉnh a, b, c để thấy Δ < 0 thì parabol không cắt trục hoành (vô nghiệm).',
      th: [
        ['📈', 'Công thức nghiệm', 'ax² + bx + c = 0 (a ≠ 0), **Δ = b² − 4ac**\n- Δ > 0: hai nghiệm x = (−b ± √Δ) / 2a\n- Δ = 0: nghiệm kép x = −b / 2a\n- Δ < 0: vô nghiệm'],
        ['⚡', 'Nhẩm nghiệm nhanh', '- a + b + c = 0 → x₁ = 1, x₂ = c/a\n- a − b + c = 0 → x₁ = −1, x₂ = −c/a'],
        ['🤝', 'Hệ thức Vi-ét', '» x₁ + x₂ = −b/a;   x₁·x₂ = c/a\nDùng để tính x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ mà không cần giải.'],
        ['🔍', 'Tìm hai số biết tổng S, tích P', 'Hai số là nghiệm của X² − SX + P = 0 (điều kiện S² ≥ 4P).']
      ],
      q: [
        { q: 'Δ của phương trình x² − 5x + 6 = 0 bằng bao nhiêu?', n: 1 },
        { q: 'Phương trình 2x² − 7x + 5 = 0 có một nghiệm x = 1, nghiệm còn lại là?', n: 2.5, e: 'a + b + c = 0 nên x₂ = c/a = 5/2.' },
        { q: 'Nếu x₁, x₂ là nghiệm của x² − 4x + 1 = 0 thì x₁² + x₂² = ?', n: 14, e: '(x₁+x₂)² − 2x₁x₂ = 16 − 2 = 14.' },
        { q: 'Phương trình x² + x + 1 = 0', o: ['vô nghiệm', 'có nghiệm kép', 'có 2 nghiệm phân biệt', 'có nghiệm x = −1'], a: 0, e: 'Δ = 1 − 4 = −3 < 0.' },
        { q: 'Tích hai nghiệm của 3x² + 6x − 9 = 0 là?', n: -3 }
      ] }
  ]
},
{
  id: 'math-geo9', subj: 'math', icon: '📐', name: 'Hình học 9: tam giác vuông & đường tròn', lv: 'Lớp 9', diff: 3,
  desc: 'Định lí Pythagore, hệ thức lượng, tỉ số lượng giác, góc nội tiếp và tứ giác nội tiếp.',
  lessons: [
    { n: 'Pythagore & hệ thức lượng', i: '📐', mod: 'geometry', labTip: 'Nhập đề “Cho tam giác ABC vuông tại A, đường cao AH” để vẽ hình.',
      th: [
        ['📐', 'Định lí Pythagore', 'Tam giác ABC vuông tại A:\n» BC² = AB² + AC²\nBộ ba quen thuộc: (3, 4, 5), (5, 12, 13), (6, 8, 10).'],
        ['📏', 'Hệ thức với đường cao AH', '» AB² = BH · BC;   AC² = CH · BC\n» AH² = BH · CH\n» AH · BC = AB · AC\n» 1/AH² = 1/AB² + 1/AC²']
      ],
      q: [
        { q: 'Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Cạnh huyền dài bao nhiêu cm?', n: 10, u: 'cm' },
        { q: 'Tam giác ABC vuông tại A, đường cao AH, BH = 4, CH = 9. Tính AH.', n: 6 },
        { q: 'Tam giác ABC vuông tại A có AB = 5, BC = 13. Tính AC.', n: 12 },
        { q: 'Tam giác có ba cạnh 7, 24, 25 là tam giác vuông.', tf: true, e: '7² + 24² = 49 + 576 = 625 = 25².' }
      ] },
    { n: 'Tỉ số lượng giác của góc nhọn', i: '📏',
      th: [
        ['🔺', 'Định nghĩa', 'Với góc nhọn α trong tam giác vuông:\n» sin α = đối / huyền;   cos α = kề / huyền\n» tan α = đối / kề;   cot α = kề / đối\nMẹo nhớ: “**Sin đi học, Cos không hư, Tan đoàn kết, Cot kết đoàn**”.'],
        ['🎯', 'Giá trị đặc biệt', '» sin 30° = 1/2;  cos 60° = 1/2\n» sin 45° = cos 45° = √2/2\n» tan 45° = 1;  tan 60° = √3'],
        ['🔁', 'Góc phụ nhau', 'Nếu α + β = 90° thì sin α = cos β, tan α = cot β.\n» sin² α + cos² α = 1']
      ],
      q: [
        { q: 'sin 30° bằng bao nhiêu?', n: 0.5 },
        { q: 'Biết sin α = 0,6 (α nhọn). cos α = ?', n: 0.8, e: 'cos α = √(1 − 0,36) = 0,8.' },
        { q: 'sin 40° bằng', o: ['cos 50°', 'cos 40°', 'sin 50°', 'tan 50°'], a: 0 },
        { q: 'Một cái thang dài 4 m dựa vào tường, tạo với mặt đất góc 60°. Chân thang cách tường bao nhiêu mét?', n: 2, u: 'm', e: '4 · cos 60° = 2 m.' }
      ] },
    { n: 'Góc với đường tròn', i: '⭕', mod: 'geometry', labTip: 'Nhập “Cho đường tròn (O) đường kính AB, điểm C trên đường tròn” và quan sát góc ACB.',
      th: [
        ['⭕', 'Góc ở tâm & cung', 'Số đo góc ở tâm bằng số đo cung bị chắn.'],
        ['✨', 'Góc nội tiếp', 'Góc nội tiếp = **½ số đo cung** bị chắn.\nGóc nội tiếp chắn **nửa đường tròn** là **góc vuông**.'],
        ['📌', 'Góc tạo bởi tia tiếp tuyến và dây', 'Cũng bằng ½ số đo cung bị chắn. Tiếp tuyến **vuông góc** với bán kính tại tiếp điểm.'],
        ['🔲', 'Tứ giác nội tiếp', 'Tứ giác có 4 đỉnh nằm trên một đường tròn ⇔ **tổng hai góc đối = 180°**, hoặc có hai đỉnh kề cùng nhìn một cạnh dưới góc bằng nhau.']
      ],
      q: [
        { q: 'Góc nội tiếp chắn cung 120° có số đo bao nhiêu độ?', n: 60, u: '°' },
        { q: 'Tứ giác ABCD nội tiếp có góc A = 70°. Góc C bằng bao nhiêu độ?', n: 110, u: '°' },
        { q: 'C nằm trên đường tròn đường kính AB (C khác A, B). Góc ACB bằng bao nhiêu độ?', n: 90, u: '°' },
        { q: 'Độ dài đường tròn bán kính R là', o: ['2πR', 'πR²', 'πR', '4πR²'], a: 0 }
      ] }
  ]
},
{
  id: 'math-calc12', subj: 'math', icon: '∫', name: 'Giải tích 12: đạo hàm, mũ – log, tích phân', lv: 'Lớp 11 – 12 · THPT QG', diff: 4,
  desc: 'Khảo sát hàm số, cực trị, hàm mũ – logarit và tích phân — phần chiếm nhiều điểm trong đề thi THPT.',
  lessons: [
    { n: 'Đạo hàm & quy tắc tính', i: '📉', sim: 'tangent', labTip: 'Kéo h về 0 để thấy cát tuyến trở thành tiếp tuyến; chọn y = x³ − 3x và tìm chỗ hệ số góc bằng 0.',
      th: [
        ['📉', 'Ý nghĩa', 'f\'(x₀) là **hệ số góc tiếp tuyến** của đồ thị tại x₀, cũng là tốc độ thay đổi tức thời.'],
        ['🧾', 'Bảng đạo hàm cơ bản', '» (xⁿ)\' = n·xⁿ⁻¹;   (√x)\' = 1/(2√x)\n» (sin x)\' = cos x;   (cos x)\' = −sin x\n» (eˣ)\' = eˣ;   (ln x)\' = 1/x'],
        ['⚙️', 'Quy tắc', '» (u ± v)\' = u\' ± v\'\n» (uv)\' = u\'v + uv\'\n» (u/v)\' = (u\'v − uv\') / v²\n» [f(u)]\' = f\'(u) · u\'  (hàm hợp)']
      ],
      q: [
        { q: 'Đạo hàm của y = x³ − 3x² + 2 tại x = 1 bằng bao nhiêu?', n: -3, e: 'y\' = 3x² − 6x → 3 − 6 = −3.' },
        { q: '(sin 2x)\' bằng', o: ['2cos 2x', 'cos 2x', '−2cos 2x', '2sin x'], a: 0 },
        { q: '(ln x)\' tại x = 4 bằng bao nhiêu?', n: 0.25 },
        { q: 'Đạo hàm của y = x·eˣ là', o: ['(x + 1)eˣ', 'eˣ', 'x·eˣ', '(x − 1)eˣ'], a: 0 }
      ] },
    { n: 'Đơn điệu, cực trị, GTLN – GTNN', i: '⛰️', mod: 'math',
      th: [
        ['↗️', 'Tính đơn điệu', 'f\'(x) > 0 trên khoảng K → hàm **đồng biến**; f\'(x) < 0 → **nghịch biến**.'],
        ['⛰️', 'Cực trị', 'f\'(x) **đổi dấu** khi qua x₀: từ + sang − → **cực đại**; từ − sang + → **cực tiểu**.'],
        ['🏔️', 'GTLN – GTNN trên [a; b]', 'Tính f tại các điểm tới hạn trong (a; b) và tại hai đầu mút a, b → so sánh lấy lớn nhất, nhỏ nhất.']
      ],
      q: [
        { q: 'Hàm y = x³ − 3x đạt cực đại tại x bằng bao nhiêu?', n: -1, e: 'y\' = 3x² − 3 = 0 → x = ±1; y\' đổi dấu + → − tại x = −1.' },
        { q: 'Giá trị cực tiểu của y = x³ − 3x là?', n: -2 },
        { q: 'GTLN của y = −x² + 4x trên [0; 3] là?', n: 4, e: 'Đỉnh tại x = 2 thuộc đoạn, y(2) = 4.' },
        { q: 'Nếu f\'(x) = 0 tại x₀ thì x₀ chắc chắn là điểm cực trị.', tf: false, e: 'Ví dụ y = x³ có y\'(0) = 0 nhưng không đổi dấu.' }
      ] },
    { n: 'Hàm số mũ & logarit', i: '📊',
      th: [
        ['📊', 'Định nghĩa logarit', '» log_a b = c ⇔ aᶜ = b   (0 < a ≠ 1, b > 0)\nlog₂8 = 3 vì 2³ = 8.'],
        ['🧮', 'Tính chất', '» log_a(bc) = log_a b + log_a c\n» log_a(b/c) = log_a b − log_a c\n» log_a bⁿ = n·log_a b\n» log_a b = ln b / ln a'],
        ['📈', 'Đồ thị', 'y = aˣ và y = log_a x **đồng biến** khi a > 1, **nghịch biến** khi 0 < a < 1. Chúng đối xứng nhau qua đường y = x.'],
        ['💰', 'Lãi kép', '» A = A₀(1 + r)ⁿ\nGửi 100 triệu, lãi 6%/năm, sau 2 năm: 100·1,06² = 112,36 triệu.']
      ],
      q: [
        { q: 'log₃81 = ?', n: 4 },
        { q: 'log₂ 32 − log₂ 4 = ?', n: 3 },
        { q: 'Nghiệm của phương trình 2ˣ = 64 là?', n: 6 },
        { q: 'Hàm y = (0,5)ˣ', o: ['nghịch biến trên ℝ', 'đồng biến trên ℝ', 'không đổi', 'chỉ xác định khi x > 0'], a: 0 }
      ] },
    { n: 'Nguyên hàm & tích phân', i: '∫',
      th: [
        ['∫', 'Nguyên hàm', 'F là nguyên hàm của f nếu F\'(x) = f(x).\n» ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C  (n ≠ −1)\n» ∫1/x dx = ln|x| + C;   ∫eˣ dx = eˣ + C'],
        ['📏', 'Tích phân (Newton – Leibniz)', '» ∫ₐᵇ f(x) dx = F(b) − F(a)'],
        ['🟪', 'Ứng dụng diện tích', 'Diện tích hình phẳng giới hạn bởi y = f(x), trục Ox, x = a, x = b:\n» S = ∫ₐᵇ |f(x)| dx']
      ],
      sim: 'integral', labTip: 'Tăng số phần n từ 4 lên 100 và xem sai số giảm dần.',
      q: [
        { q: '∫₀² 3x² dx = ?', n: 8 },
        { q: '∫₁ᵉ (1/x) dx = ?', n: 1 },
        { q: 'Một nguyên hàm của f(x) = cos x là', o: ['sin x', '−sin x', 'cos x', '−cos x'], a: 0 },
        { q: 'Diện tích hình phẳng giới hạn bởi y = x², Ox, x = 0, x = 3 là?', n: 9 }
      ] }
  ]
},
{
  id: 'math-prob', subj: 'math', icon: '🎲', name: 'Thống kê, tổ hợp & xác suất', lv: 'Lớp 10 – 12', diff: 3,
  desc: 'Trung bình – trung vị – mốt, quy tắc đếm, hoán vị – chỉnh hợp – tổ hợp và xác suất cổ điển.',
  lessons: [
    { n: 'Số đặc trưng của mẫu số liệu', i: '📊',
      th: [
        ['📊', 'Số trung bình', '» x̄ = (x₁ + x₂ + … + xₙ) / n'],
        ['📍', 'Trung vị', 'Sắp xếp tăng dần; n lẻ → số ở **giữa**; n chẵn → trung bình hai số giữa.'],
        ['🏆', 'Mốt', 'Giá trị xuất hiện **nhiều nhất**.'],
        ['📏', 'Khoảng biến thiên & độ lệch chuẩn', 'Khoảng biến thiên = max − min. Độ lệch chuẩn đo mức **phân tán** quanh trung bình.']
      ],
      q: [
        { q: 'Trung bình của 4, 7, 8, 9, 12 là?', n: 8 },
        { q: 'Trung vị của 3, 9, 1, 7, 5, 11 là?', n: 6, e: 'Sắp xếp: 1, 3, 5, 7, 9, 11 → (5 + 7)/2 = 6.' },
        { q: 'Mốt của 2, 5, 5, 6, 7, 7, 7, 9 là?', n: 7 },
        { q: 'Khoảng biến thiên của 12, 4, 19, 8 là?', n: 15 }
      ] },
    { n: 'Quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp', i: '🔢',
      th: [
        ['➕', 'Quy tắc cộng & nhân', 'Hoặc làm cách A (m cách) **hoặc** cách B (n cách) → m + n.\nLàm bước 1 (m cách) **rồi** bước 2 (n cách) → m·n.'],
        ['🔄', 'Hoán vị', 'Xếp n phần tử theo thứ tự: **Pₙ = n!**'],
        ['🎯', 'Chỉnh hợp (có thứ tự)', 'Chọn k trong n rồi **sắp xếp**: Aₙᵏ = n! / (n − k)!'],
        ['🤝', 'Tổ hợp (không thứ tự)', 'Chọn k trong n, **không quan tâm thứ tự**: Cₙᵏ = n! / (k!(n − k)!)']
      ],
      q: [
        { q: 'Có bao nhiêu cách xếp 5 bạn ngồi thành một hàng ngang?', n: 120 },
        { q: 'Chọn lớp trưởng và lớp phó từ 10 bạn. Có bao nhiêu cách?', n: 90, e: 'Có thứ tự → A₁₀² = 90.' },
        { q: 'Chọn 3 bạn đi trực nhật từ 8 bạn. Có bao nhiêu cách?', n: 56, e: 'C₈³ = 56.' },
        { q: 'Áo có 4 màu, quần có 3 màu. Số cách chọn một bộ quần áo?', n: 12 }
      ] },
    { n: 'Xác suất cổ điển', i: '🎲', sim: 'prob', labTip: 'Chọn “Tổng 2 xúc xắc”, bấm ×1000 vài lần — tổng 7 xuất hiện nhiều nhất.',
      th: [
        ['🎲', 'Định nghĩa', '» P(A) = n(A) / n(Ω)\nn(Ω): số kết quả có thể (đồng khả năng); n(A): số kết quả thuận lợi cho A. 0 ≤ P(A) ≤ 1.'],
        ['🔁', 'Biến cố đối', '» P(Ā) = 1 − P(A)\n“Ít nhất một” → thường tính qua biến cố đối.'],
        ['✖️', 'Biến cố độc lập', 'A, B độc lập → P(A ∩ B) = P(A) · P(B).']
      ],
      q: [
        { q: 'Gieo một con xúc xắc. Xác suất ra mặt chẵn là?', n: 0.5 },
        { q: 'Gieo 2 đồng xu. Xác suất cả hai đều sấp là?', n: 0.25 },
        { q: 'Hộp có 3 bi đỏ, 7 bi xanh. Lấy ngẫu nhiên 1 bi, xác suất được bi đỏ là?', n: 0.3 },
        { q: 'Gieo 2 xúc xắc. Xác suất tổng bằng 7 là?', o: ['1/6', '1/12', '7/36', '1/9'], a: 0, e: '6 cặp (1,6),(2,5),…,(6,1) trên 36.' }
      ] }
  ]
},

/* ======================= VẬT LÝ ======================= */
{
  id: 'phys-mech', subj: 'phys', icon: '🚀', name: 'Cơ học: chuyển động & lực', lv: 'Lớp 8 – 10', diff: 3,
  desc: 'Vận tốc, gia tốc, ba định luật Newton, công – công suất – cơ năng và định luật bảo toàn động lượng.',
  lessons: [
    { n: 'Chuyển động thẳng đều & biến đổi đều', i: '🏃', mod: 'physics', labTip: 'Vào Phòng Vật lý, chọn “Ném xiên” hoặc “Rơi tự do” để quan sát chuyển động.',
      th: [
        ['🏃', 'Vận tốc', '» v = s / t\nĐơn vị m/s hoặc km/h. **1 m/s = 3,6 km/h**.'],
        ['🚗', 'Chuyển động biến đổi đều', '» v = v₀ + a·t\n» s = v₀t + ½at²\n» v² − v₀² = 2as\na > 0 nhanh dần, a < 0 chậm dần (khi v₀ > 0).'],
        ['🍎', 'Rơi tự do', 'Gia tốc g ≈ 9,8 m/s² (hay lấy 10).\n» h = ½gt²;   v = g·t']
      ],
      q: [
        { q: 'Xe đi 150 km trong 2,5 giờ. Vận tốc trung bình (km/h)?', n: 60, u: 'km/h' },
        { q: '72 km/h bằng bao nhiêu m/s?', n: 20, u: 'm/s' },
        { q: 'Xe xuất phát từ nghỉ với a = 2 m/s². Sau 5 s vận tốc là bao nhiêu m/s?', n: 10, u: 'm/s' },
        { q: 'Thả rơi vật từ độ cao 45 m (g = 10 m/s²). Thời gian rơi là bao nhiêu giây?', n: 3, u: 's' }
      ] },
    { n: 'Ba định luật Newton', i: '🍏', sim: 'forces', labTip: 'Đẩy thùng hàng, đổi khối lượng và hệ số ma sát; quan sát gia tốc a = F/m.',
      th: [
        ['🛑', 'Định luật I (quán tính)', 'Không có lực tác dụng (hoặc hợp lực bằng 0) → vật **đứng yên** hoặc **chuyển động thẳng đều**.\nVí dụ: xe phanh gấp, người lao về phía trước.'],
        ['⚡', 'Định luật II', '» F = m · a\nLực càng lớn gia tốc càng lớn; khối lượng càng lớn càng khó thay đổi vận tốc.'],
        ['🔁', 'Định luật III', 'Lực và phản lực **cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau**.\nVí dụ: tên lửa đẩy khí ra sau → khí đẩy tên lửa lên.'],
        ['🧲', 'Các lực thường gặp', '- Trọng lực P = m·g\n- Ma sát trượt F = μ·N\n- Lực đàn hồi F = k·|Δl|']
      ],
      q: [
        { q: 'Lực 20 N tác dụng lên vật 4 kg (bỏ qua ma sát). Gia tốc là bao nhiêu m/s²?', n: 5, u: 'm/s²' },
        { q: 'Trọng lượng của vật 50 kg (g = 10 m/s²) là bao nhiêu N?', n: 500, u: 'N' },
        { q: 'Lực và phản lực có tác dụng triệt tiêu nhau vì cùng độ lớn, ngược chiều.', tf: false, e: 'Chúng đặt vào **hai vật khác nhau** nên không triệt tiêu.' },
        { q: 'Hiện tượng hành khách bị nghiêng người khi xe rẽ đột ngột là do', o: ['quán tính', 'trọng lực', 'lực đàn hồi', 'lực đẩy Ác-si-mét'], a: 0 }
      ] },
    { n: 'Công, công suất & cơ năng', i: '🏋️', mod: 'physics', labTip: 'Chọn “Con lắc đơn” để thấy động năng và thế năng chuyển hóa qua lại.',
      th: [
        ['🏋️', 'Công cơ học', '» A = F · s · cos α\nĐơn vị **J** (jun). Lực vuông góc với phương chuyển động thì không sinh công.'],
        ['⏱️', 'Công suất', '» P = A / t   (W, oát)\n1 mã lực (HP) ≈ 746 W.'],
        ['🎢', 'Động năng & thế năng', '» Wđ = ½mv²;   Wt = m·g·h\nCơ năng W = Wđ + Wt **bảo toàn** khi chỉ có trọng lực (bỏ qua ma sát).']
      ],
      q: [
        { q: 'Kéo vật bằng lực 50 N đi 10 m theo phương của lực. Công là bao nhiêu J?', n: 500, u: 'J' },
        { q: 'Máy thực hiện công 6000 J trong 20 s. Công suất bao nhiêu W?', n: 300, u: 'W' },
        { q: 'Vật 2 kg chuyển động với v = 3 m/s. Động năng bao nhiêu J?', n: 9, u: 'J' },
        { q: 'Thả vật từ độ cao 5 m (g = 10, bỏ qua ma sát). Vận tốc khi chạm đất là bao nhiêu m/s?', n: 10, u: 'm/s', e: 'mgh = ½mv² → v = √(2gh) = 10.' }
      ] },
    { n: 'Động lượng & va chạm', i: '🎱', sim: 'collide', labTip: 'Thử va chạm đàn hồi và mềm; để ý tổng động lượng trước và sau luôn bằng nhau.',
      th: [
        ['🎱', 'Động lượng', '» p = m · v   (kg·m/s)\nLà đại lượng **vectơ**, cùng hướng với vận tốc.'],
        ['🔒', 'Định luật bảo toàn động lượng', 'Hệ kín: tổng động lượng trước = tổng động lượng sau.\n» m₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\''],
        ['🤝', 'Va chạm mềm', 'Hai vật dính vào nhau sau va chạm:\n» v = (m₁v₁ + m₂v₂) / (m₁ + m₂)\nĐộng năng **không** bảo toàn (một phần thành nhiệt).'],
        ['🔫', 'Chuyển động bằng phản lực', 'Súng giật lùi khi bắn, tên lửa bay lên nhờ phụt khí — đều do bảo toàn động lượng.']
      ],
      q: [
        { q: 'Vật 3 kg chuyển động 4 m/s có động lượng bao nhiêu kg·m/s?', n: 12 },
        { q: 'Xe 2 kg chạy 6 m/s va vào xe 1 kg đứng yên, dính vào nhau. Vận tốc sau va chạm (m/s)?', n: 4, u: 'm/s' },
        { q: 'Trong va chạm mềm, động năng của hệ được bảo toàn.', tf: false },
        { q: 'Súng 4 kg bắn đạn 20 g với vận tốc 600 m/s. Vận tốc giật lùi của súng (m/s)?', n: 3, u: 'm/s' }
      ] }
  ]
},
{
  id: 'phys-elec', subj: 'phys', icon: '⚡', name: 'Điện học & điện từ', lv: 'Lớp 9 · thi vào 10', diff: 3,
  desc: 'Định luật Ôm, mạch nối tiếp – song song, công suất điện, điện năng và từ trường.',
  lessons: [
    { n: 'Định luật Ôm', i: '🔌', sim: 'ohm', labTip: 'Kéo thanh U và R, quan sát dòng điện I thay đổi theo đúng I = U/R.',
      th: [
        ['🔌', 'Phát biểu', 'Cường độ dòng điện tỉ lệ **thuận** với hiệu điện thế và tỉ lệ **nghịch** với điện trở:\n» I = U / R'],
        ['📏', 'Đơn vị', 'I: ampe (A); U: vôn (V); R: ôm (Ω). 1 mA = 0,001 A.'],
        ['🧵', 'Điện trở dây dẫn', '» R = ρ · l / S\nDây càng **dài** càng cản; tiết diện càng **lớn** càng ít cản; phụ thuộc vật liệu (ρ).']
      ],
      q: [
        { q: 'Điện trở 20 Ω mắc vào hiệu điện thế 12 V. Cường độ dòng điện (A)?', n: 0.6, u: 'A' },
        { q: 'Dòng 0,5 A chạy qua điện trở 24 Ω. Hiệu điện thế hai đầu (V)?', n: 12, u: 'V' },
        { q: 'Tăng chiều dài dây dẫn lên gấp đôi (giữ nguyên tiết diện, vật liệu) thì điện trở', o: ['tăng gấp đôi', 'giảm một nửa', 'không đổi', 'tăng gấp bốn'], a: 0 },
        { q: 'Giữ U không đổi, tăng R thì I tăng.', tf: false }
      ] },
    { n: 'Mạch nối tiếp & song song', i: '🔗', mod: 'circuit', labTip: 'Nhập đề “Hai điện trở 6 ôm và 3 ôm mắc song song vào nguồn 12V” để vẽ mạch và giải.',
      th: [
        ['➖', 'Nối tiếp', '» R = R₁ + R₂ + …\n» I như nhau;   U = U₁ + U₂\nMột bóng hỏng → cả mạch tắt.'],
        ['🔀', 'Song song', '» 1/R = 1/R₁ + 1/R₂\n» U như nhau;   I = I₁ + I₂\nHai điện trở: R = R₁R₂ / (R₁ + R₂). Điện trở tương đương **nhỏ hơn** mỗi điện trở thành phần.'],
        ['🏠', 'Trong gia đình', 'Các thiết bị điện trong nhà mắc **song song** để cùng dùng 220 V và hoạt động độc lập.']
      ],
      q: [
        { q: 'R₁ = 4 Ω nối tiếp R₂ = 8 Ω. Điện trở tương đương (Ω)?', n: 12, u: 'Ω' },
        { q: 'R₁ = 6 Ω song song R₂ = 3 Ω. Điện trở tương đương (Ω)?', n: 2, u: 'Ω' },
        { q: 'Mạch song song 6 Ω và 3 Ω mắc vào 12 V. Cường độ mạch chính (A)?', n: 6, u: 'A' },
        { q: 'Trong mạch nối tiếp, hiệu điện thế trên mỗi điện trở luôn bằng nhau.', tf: false, e: 'Cường độ bằng nhau; hiệu điện thế tỉ lệ với điện trở.' }
      ] },
    { n: 'Công suất điện & điện năng', i: '💡',
      th: [
        ['💡', 'Công suất', '» P = U · I = I²R = U²/R\nBóng “220 V – 100 W”: dùng đúng 220 V thì tiêu thụ 100 W.'],
        ['🧾', 'Điện năng tiêu thụ', '» A = P · t\n**1 kWh** (1 “số điện”) = 1000 W dùng trong 1 giờ = 3,6·10⁶ J.'],
        ['🔥', 'Định luật Jun – Len-xơ', 'Nhiệt tỏa ra trên dây dẫn: Q = I²·R·t (J).'],
        ['🌱', 'Tiết kiệm điện', 'Dùng đèn LED, tắt thiết bị khi không dùng, chọn thiết bị có nhãn năng lượng cao.']
      ],
      q: [
        { q: 'Bàn là 1000 W dùng 30 phút tiêu thụ bao nhiêu kWh?', n: 0.5, u: 'kWh' },
        { q: 'Bóng đèn 220 V – 100 W hoạt động bình thường có cường độ khoảng bao nhiêu A? (làm tròn 2 chữ số)', n: 0.45, tol: 0.01, u: 'A' },
        { q: 'Điện trở bóng đèn 220 V – 100 W là bao nhiêu Ω?', n: 484, u: 'Ω' },
        { q: 'Một nhà dùng 150 kWh/tháng, giá trung bình 2 500 đ/kWh. Tiền điện là bao nhiêu đồng?', n: 375000, u: 'đồng' }
      ] },
    { n: 'Nam châm & từ trường', i: '🧲', sim: 'magnet', labTip: 'Kéo nam châm và quan sát kim la bàn định hướng theo đường sức từ.',
      th: [
        ['🧲', 'Nam châm', 'Có hai cực **Bắc (N)** và **Nam (S)**: cùng cực đẩy nhau, khác cực hút nhau.'],
        ['🌀', 'Đường sức từ', 'Bên ngoài nam châm, đường sức đi ra từ cực **N**, đi vào cực **S**. Chỗ đường sức dày thì từ trường mạnh.'],
        ['✋', 'Quy tắc nắm tay phải', 'Nắm tay phải theo chiều dòng điện trong ống dây → ngón cái chỉ chiều đường sức trong lòng ống.'],
        ['⚙️', 'Ứng dụng', 'Nam châm điện, loa, động cơ điện, máy phát điện (cảm ứng điện từ).']
      ],
      q: [
        { q: 'Hai nam châm đặt cực N gần cực N thì', o: ['đẩy nhau', 'hút nhau', 'không tương tác', 'quay vòng'], a: 0 },
        { q: 'Bên ngoài nam châm, đường sức từ đi ra từ cực nào?', o: ['Cực Bắc (N)', 'Cực Nam (S)', 'Ở giữa', 'Cả hai cực'], a: 0 },
        { q: 'Máy phát điện hoạt động dựa trên hiện tượng cảm ứng điện từ.', tf: true }
      ] }
  ]
},
{
  id: 'phys-optic', subj: 'phys', icon: '🔦', name: 'Quang học: ánh sáng & thấu kính', lv: 'Lớp 7 – 11', diff: 3,
  desc: 'Định luật phản xạ, khúc xạ, phản xạ toàn phần và công thức thấu kính — có mô phỏng tia sáng.',
  lessons: [
    { n: 'Phản xạ ánh sáng', i: '🪞',
      th: [
        ['🪞', 'Định luật phản xạ', 'Tia phản xạ nằm trong mặt phẳng tới; **góc phản xạ = góc tới** (i\' = i).'],
        ['👤', 'Ảnh qua gương phẳng', 'Ảnh **ảo**, **bằng vật**, đối xứng với vật qua gương.'],
        ['🥄', 'Gương cầu', 'Gương cầu lồi: ảnh ảo nhỏ hơn vật, vùng nhìn rộng (gương chiếu hậu). Gương cầu lõm: hội tụ ánh sáng (bếp mặt trời).']
      ],
      q: [
        { q: 'Tia tới hợp với mặt gương một góc 30°. Góc phản xạ bằng bao nhiêu độ?', n: 60, u: '°', e: 'Góc tới đo với **pháp tuyến**: 90° − 30° = 60°.' },
        { q: 'Ảnh của vật qua gương phẳng là', o: ['ảnh ảo, bằng vật', 'ảnh thật, bằng vật', 'ảnh ảo, nhỏ hơn vật', 'ảnh thật, lớn hơn vật'], a: 0 },
        { q: 'Gương chiếu hậu xe máy thường là gương cầu lồi.', tf: true }
      ] },
    { n: 'Khúc xạ & phản xạ toàn phần', i: '🌈', sim: 'light', labTip: 'Đổi môi trường thành nước/thủy tinh, tăng góc tới đến khi tia khúc xạ biến mất (phản xạ toàn phần).',
      th: [
        ['🌊', 'Hiện tượng khúc xạ', 'Ánh sáng bị **gãy khúc** khi đi qua mặt phân cách hai môi trường — chiếc đũa trong cốc nước trông như bị gãy.'],
        ['📐', 'Định luật Snell', '» n₁ · sin i = n₂ · sin r\nChiết suất: không khí ≈ 1; nước ≈ 1,33; thủy tinh ≈ 1,5.'],
        ['💎', 'Phản xạ toàn phần', 'Xảy ra khi ánh sáng đi từ môi trường **chiết quang hơn** sang kém hơn và góc tới **i ≥ i_gh**:\n» sin i_gh = n₂ / n₁\nỨng dụng: **cáp quang**, kim cương lấp lánh.']
      ],
      q: [
        { q: 'Ánh sáng từ không khí vào nước (n = 1,33) với góc tới 0°. Góc khúc xạ bằng bao nhiêu độ?', n: 0, tol: 0.01, u: '°' },
        { q: 'Góc giới hạn phản xạ toàn phần từ thủy tinh (n = 1,5) ra không khí, sin i_gh = ?', n: 0.667, tol: 0.005 },
        { q: 'Phản xạ toàn phần có thể xảy ra khi ánh sáng đi từ không khí vào nước.', tf: false },
        { q: 'Ứng dụng nổi bật của phản xạ toàn phần là', o: ['cáp quang', 'gương phẳng', 'kính lúp', 'pin mặt trời'], a: 0 }
      ] },
    { n: 'Thấu kính hội tụ & phân kì', i: '🔍', sim: 'lens', labTip: 'Kéo vật lại gần thấu kính hơn tiêu điểm để thấy ảnh chuyển từ thật sang ảo.',
      th: [
        ['🔍', 'Hai loại thấu kính', '**Hội tụ** (rìa mỏng, f > 0): kính lúp, máy ảnh. **Phân kì** (rìa dày, f < 0): kính cận.'],
        ['✏️', 'Ba tia đặc biệt', '- Tia qua quang tâm O đi thẳng\n- Tia song song trục chính → ló qua tiêu điểm F\'\n- Tia qua F → ló song song trục chính'],
        ['🧮', 'Công thức thấu kính', '» 1/f = 1/d + 1/d\'\n» k = −d\'/d\nd\' > 0: ảnh thật; d\' < 0: ảnh ảo. Độ tụ D = 1/f (đơn vị điốp, f tính bằng mét).']
      ],
      q: [
        { q: 'Thấu kính hội tụ f = 10 cm, vật cách 30 cm. Ảnh cách thấu kính bao nhiêu cm?', n: 15, u: 'cm' },
        { q: 'Vật đặt trong khoảng tiêu cự của thấu kính hội tụ cho ảnh', o: ['ảo, cùng chiều, lớn hơn vật', 'thật, ngược chiều, nhỏ hơn vật', 'thật, bằng vật', 'không có ảnh'], a: 0 },
        { q: 'Thấu kính có độ tụ +2 điốp có tiêu cự bao nhiêu cm?', n: 50, u: 'cm' },
        { q: 'Người cận thị đeo kính phân kì.', tf: true }
      ] }
  ]
},
{
  id: 'phys-wave', subj: 'phys', icon: '〰️', name: 'Dao động & sóng', lv: 'Lớp 11 · THPT QG', diff: 4,
  desc: 'Dao động điều hòa, con lắc lò xo, con lắc đơn, sóng cơ và giao thoa — có mô phỏng trực quan.',
  lessons: [
    { n: 'Dao động điều hòa', i: '〰️', mod: 'physics', labTip: 'Chọn “Con lắc lò xo”, đổi k và m để thấy chu kì thay đổi.',
      th: [
        ['〰️', 'Phương trình', '» x = A·cos(ωt + φ)\nA: biên độ; ω: tần số góc (rad/s); φ: pha ban đầu.'],
        ['⏱️', 'Chu kì & tần số', '» T = 2π/ω;   f = 1/T\nT là thời gian thực hiện **một dao động toàn phần**.'],
        ['🏎️', 'Vận tốc & gia tốc', '» v_max = ωA;   a_max = ω²A\nTại VTCB: v lớn nhất, a = 0. Tại biên: v = 0, |a| lớn nhất.']
      ],
      q: [
        { q: 'Vật dao động x = 5cos(4πt) cm. Biên độ bằng bao nhiêu cm?', n: 5, u: 'cm' },
        { q: 'Vật dao động x = 5cos(4πt) cm. Chu kì bằng bao nhiêu giây?', n: 0.5, u: 's' },
        { q: 'Vật có A = 4 cm, ω = 10 rad/s. Tốc độ cực đại bằng bao nhiêu cm/s?', n: 40, u: 'cm/s' },
        { q: 'Tại vị trí cân bằng, gia tốc của vật dao động điều hòa bằng 0.', tf: true }
      ] },
    { n: 'Con lắc lò xo & con lắc đơn', i: '🕰️', mod: 'physics',
      th: [
        ['🌀', 'Con lắc lò xo', '» ω = √(k/m);   T = 2π√(m/k)\nCơ năng W = ½kA² bảo toàn.'],
        ['🕰️', 'Con lắc đơn (góc nhỏ)', '» T = 2π√(l/g)\nChu kì **không phụ thuộc khối lượng** vật nặng.'],
        ['🔊', 'Cộng hưởng', 'Tần số lực cưỡng bức bằng tần số riêng → biên độ cực đại. Lính hành quân qua cầu phải đi **lệch bước**.']
      ],
      q: [
        { q: 'Con lắc lò xo m = 0,1 kg, k = 40 N/m. Tần số góc (rad/s)?', n: 20, u: 'rad/s' },
        { q: 'Tăng chiều dài con lắc đơn lên 4 lần thì chu kì', o: ['tăng 2 lần', 'tăng 4 lần', 'giảm 2 lần', 'không đổi'], a: 0 },
        { q: 'Chu kì con lắc đơn phụ thuộc khối lượng vật nặng.', tf: false },
        { q: 'Lò xo k = 100 N/m dao động với A = 0,1 m. Cơ năng bằng bao nhiêu J?', n: 0.5, u: 'J' }
      ] },
    { n: 'Sóng cơ & giao thoa', i: '🌊', mod: 'physics', labTip: 'Chọn mô phỏng “Sóng” để quan sát bước sóng và tần số.',
      th: [
        ['🌊', 'Sóng cơ', 'Dao động lan truyền trong môi trường vật chất; **không truyền được trong chân không**.\nSóng ngang (mặt nước) – sóng dọc (âm thanh trong không khí).'],
        ['📏', 'Bước sóng', '» λ = v · T = v / f\nλ là quãng đường sóng truyền trong một chu kì.'],
        ['🔊', 'Âm thanh', 'Tai người nghe 16 Hz – 20 000 Hz. Dưới 16 Hz: hạ âm; trên 20 000 Hz: siêu âm (dơi, cá heo, siêu âm y tế).'],
        ['🎯', 'Giao thoa', 'Hai nguồn kết hợp tạo các vân cực đại (d₂ − d₁ = kλ) và cực tiểu xen kẽ.']
      ],
      q: [
        { q: 'Sóng có v = 340 m/s, f = 170 Hz. Bước sóng bằng bao nhiêu m?', n: 2, u: 'm' },
        { q: 'Sóng âm truyền được trong chân không.', tf: false },
        { q: 'Âm có tần số 30 000 Hz là', o: ['siêu âm', 'hạ âm', 'âm nghe được', 'sóng điện từ'], a: 0 },
        { q: 'Sóng nước có λ = 0,5 m, chu kì 0,25 s. Tốc độ truyền sóng bằng bao nhiêu m/s?', n: 2, u: 'm/s' }
      ] }
  ]
},
{
  id: 'phys-heat', subj: 'phys', icon: '🌡️', name: 'Nhiệt học & chất khí', lv: 'Lớp 6 – 12', diff: 2,
  desc: 'Nhiệt độ, sự chuyển thể, nhiệt lượng và các định luật chất khí — mô phỏng phân tử chuyển động.',
  lessons: [
    { n: 'Nhiệt độ & sự chuyển thể', i: '🧊', sim: 'states', labTip: 'Tăng nhiệt độ để thấy các phân tử dao động mạnh dần, chuyển từ rắn sang lỏng rồi khí.',
      th: [
        ['🌡️', 'Thang nhiệt độ', '» T(K) = t(°C) + 273\n» t(°F) = 1,8·t(°C) + 32\nNước sôi 100 °C = 373 K = 212 °F.'],
        ['🧊', 'Ba thể của chất', 'Rắn (phân tử dao động tại chỗ) → Lỏng → Khí (chuyển động hỗn loạn, tự do).'],
        ['🔄', 'Tên các quá trình', '- Nóng chảy (rắn → lỏng), đông đặc (lỏng → rắn)\n- Bay hơi, sôi (lỏng → khí), ngưng tụ (khí → lỏng)\n- Thăng hoa (rắn → khí): đá khô, băng phiến'],
        ['⏸️', 'Nhiệt độ không đổi khi chuyển thể', 'Trong lúc nóng chảy/sôi, nhiệt độ **giữ nguyên** dù vẫn cung cấp nhiệt.']
      ],
      q: [
        { q: '27 °C bằng bao nhiêu kelvin?', n: 300, u: 'K' },
        { q: '37 °C bằng bao nhiêu °F?', n: 98.6, u: '°F' },
        { q: 'Băng phiến để lâu nhỏ dần là hiện tượng', o: ['thăng hoa', 'nóng chảy', 'ngưng tụ', 'đông đặc'], a: 0 },
        { q: 'Trong quá trình nước sôi, nhiệt độ của nước tiếp tục tăng.', tf: false }
      ] },
    { n: 'Nhiệt lượng', i: '🔥',
      th: [
        ['🔥', 'Công thức nhiệt lượng', '» Q = m · c · Δt\nc: nhiệt dung riêng (J/kg·K). Nước c = 4200 J/kg·K — rất lớn nên nước nóng lên chậm.'],
        ['⚖️', 'Phương trình cân bằng nhiệt', '» Q tỏa = Q thu\nVật nóng truyền nhiệt cho vật lạnh đến khi **bằng nhiệt độ**.'],
        ['🧊', 'Nhiệt nóng chảy & hóa hơi', '» Q = λ·m (nóng chảy);   Q = L·m (hóa hơi)']
      ],
      q: [
        { q: 'Đun 2 kg nước từ 20 °C lên 100 °C cần bao nhiêu kJ? (c = 4200 J/kg·K)', n: 672, u: 'kJ' },
        { q: 'Đổ 1 kg nước 80 °C vào 1 kg nước 20 °C. Nhiệt độ cân bằng (°C)?', n: 50, u: '°C' },
        { q: 'Vật có nhiệt dung riêng càng lớn thì càng nhanh nóng lên.', tf: false }
      ] },
    { n: 'Định luật chất khí', i: '🎈', sim: 'gas', labTip: 'Giữ T không đổi rồi giảm thể tích: áp suất tăng (định luật Bôi-lơ).',
      th: [
        ['🎈', 'Ba thông số trạng thái', 'Áp suất p, thể tích V, nhiệt độ tuyệt đối T (K).'],
        ['🔒', 'Đẳng nhiệt (Bôi-lơ – Ma-ri-ốt)', '» p₁V₁ = p₂V₂'],
        ['🔥', 'Đẳng tích & đẳng áp', '» p/T = const (đẳng tích)\n» V/T = const (đẳng áp)'],
        ['🧮', 'Phương trình trạng thái', '» pV/T = const;   pV = nRT  (R = 8,31 J/mol·K)']
      ],
      q: [
        { q: 'Khí ở 2 atm, 6 lít. Nén đẳng nhiệt còn 3 lít, áp suất bằng bao nhiêu atm?', n: 4, u: 'atm' },
        { q: 'Bình kín (V không đổi) chứa khí ở 300 K, 1 atm. Nung lên 600 K thì áp suất bằng bao nhiêu atm?', n: 2, u: 'atm' },
        { q: 'Lốp xe để ngoài nắng dễ bị nổ vì nhiệt độ tăng làm áp suất khí trong lốp tăng.', tf: true }
      ] }
  ]
}
);
