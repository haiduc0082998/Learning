/* =========================================================
   Ngân hàng câu hỏi luyện thi vào lớp 10 & THPT / Đại học
   Dạng câu: mc (4 lựa chọn) · tf (đúng/sai 4 ý) · short (trả lời ngắn)
   ========================================================= */
(function(){
  function mc(topic, q, opts, a, ex){ return { type: 'mc', topic: topic, q: q, opts: opts, a: a, ex: ex }; }
  function tf(topic, q, items, ex){ return { type: 'tf', topic: topic, q: q, items: items, ex: ex }; }
  function sh(topic, q, a, ex, tol){ return { type: 'short', topic: topic, q: q, a: a, ex: ex, tol: tol || 0 }; }

  var SETS = [];

  /* ======================= VÀO LỚP 10 ======================= */
  SETS.push({ id: 'ts10-toan', level: 'ts10', subject: 'Toán', icon: '📐', color: '--c-math', minutes: 45, gen: 'math10', questions: [
    mc('Căn bậc hai', 'Biểu thức √(x − 3) xác định khi:', ['x ≥ 3', 'x > 3', 'x ≤ 3', 'x ≥ −3'], 0, 'Biểu thức dưới dấu căn phải không âm: x − 3 ≥ 0 ⇔ x ≥ 3.'),
    mc('Căn bậc hai', 'Rút gọn √(3 − 2√2) được:', ['√2 − 1', '1 − √2', '√2 + 1', '3 − √2'], 0, '3 − 2√2 = (√2)² − 2·√2·1 + 1² = (√2 − 1)². Vì √2 − 1 > 0 nên √(3 − 2√2) = √2 − 1.'),
    mc('Hàm số bậc nhất', 'Hàm số y = (m − 2)x + 3 đồng biến trên ℝ khi:', ['m > 2', 'm < 2', 'm = 2', 'm ≠ 2'], 0, 'Hàm số y = ax + b đồng biến khi a > 0 ⇔ m − 2 > 0 ⇔ m > 2.'),
    mc('Hàm số bậc nhất', 'Hai đường thẳng y = 2x − 1 và y = −x + 5 cắt nhau tại điểm:', ['(2; 3)', '(3; 2)', '(1; 1)', '(−2; 7)'], 0, 'Hoành độ giao điểm: 2x − 1 = −x + 5 ⇔ x = 2, suy ra y = 3.'),
    mc('Hệ phương trình', 'Nghiệm của hệ { x + y = 5 ; x − y = 1 } là:', ['(3; 2)', '(2; 3)', '(4; 1)', '(1; 4)'], 0, 'Cộng hai phương trình: 2x = 6 ⇒ x = 3, y = 2.'),
    mc('Phương trình bậc hai', 'Phương trình x² − 5x + 6 = 0 có hai nghiệm là:', ['2 và 3', '−2 và −3', '1 và 6', '−1 và 6'], 0, 'Δ = 25 − 24 = 1 ⇒ x = (5 ± 1)/2 ⇒ x = 3 hoặc x = 2.'),
    mc('Hệ thức Vi-ét', 'Gọi x₁, x₂ là nghiệm của x² − 7x + 3 = 0. Khi đó x₁ + x₂ và x₁·x₂ lần lượt bằng:', ['7 và 3', '−7 và 3', '7 và −3', '3 và 7'], 0, 'Theo Vi-ét: x₁ + x₂ = −b/a = 7; x₁x₂ = c/a = 3.'),
    mc('Hàm số y = ax²', 'Parabol y = ax² đi qua điểm A(2; 8) thì a bằng:', ['2', '4', '1/2', '16'], 0, 'Thay x = 2, y = 8: 8 = a·4 ⇒ a = 2.'),
    mc('Phương trình bậc hai', 'Phương trình x² − 2x + m = 0 có hai nghiệm phân biệt khi:', ['m < 1', 'm > 1', 'm ≤ 1', 'm = 1'], 0, 'Δ\' = 1 − m > 0 ⇔ m < 1.'),
    mc('Hệ thức lượng', 'Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Cạnh huyền bằng:', ['10 cm', '14 cm', '12 cm', '√28 cm'], 0, 'Pythagore: √(6² + 8²) = √100 = 10 cm.'),
    mc('Tỉ số lượng giác', 'Tam giác ABC vuông tại A có AB = 3, BC = 5. Khi đó sin C bằng:', ['3/5', '4/5', '3/4', '5/3'], 0, 'sin C = cạnh đối / cạnh huyền = AB/BC = 3/5.'),
    mc('Tỉ số lượng giác', 'Giá trị cos 60° bằng:', ['1/2', '√3/2', '√2/2', '1'], 0, 'cos 60° = 1/2 (bảng giá trị lượng giác góc đặc biệt).'),
    mc('Đường tròn', 'Góc nội tiếp chắn cung có số đo 80° thì có số đo:', ['40°', '80°', '160°', '100°'], 0, 'Góc nội tiếp bằng nửa số đo cung bị chắn: 80°/2 = 40°.'),
    mc('Tứ giác nội tiếp', 'Tứ giác ABCD nội tiếp đường tròn có góc A = 70°. Góc C bằng:', ['110°', '70°', '90°', '140°'], 0, 'Tứ giác nội tiếp có tổng hai góc đối bằng 180° ⇒ C = 180° − 70° = 110°.'),
    mc('Đường tròn', 'Độ dài đường tròn bán kính 3 cm là:', ['6π cm', '9π cm', '3π cm', '12π cm'], 0, 'C = 2πR = 2π·3 = 6π cm.'),
    mc('Đường tròn', 'Diện tích hình tròn bán kính 5 cm là:', ['25π cm²', '10π cm²', '5π cm²', '50π cm²'], 0, 'S = πR² = 25π cm².'),
    mc('Hình học không gian', 'Thể tích hình trụ có bán kính đáy 2 cm, chiều cao 5 cm là:', ['20π cm³', '10π cm³', '40π cm³', '20 cm³'], 0, 'V = πr²h = π·4·5 = 20π cm³.'),
    mc('Hình học không gian', 'Thể tích hình cầu bán kính 3 cm là:', ['36π cm³', '12π cm³', '27π cm³', '108π cm³'], 0, 'V = (4/3)πR³ = (4/3)π·27 = 36π cm³.'),
    mc('Xác suất', 'Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm chẵn là:', ['1/2', '1/3', '1/6', '2/3'], 0, 'Có 3 mặt chẵn (2, 4, 6) trên 6 mặt ⇒ P = 3/6 = 1/2.'),
    mc('Bất phương trình', 'Nghiệm của bất phương trình 2x − 4 > 0 là:', ['x > 2', 'x < 2', 'x > −2', 'x ≥ 2'], 0, '2x > 4 ⇔ x > 2.'),
    mc('Hệ thức lượng', 'Tam giác ABC vuông tại A, đường cao AH, BH = 4 cm, HC = 9 cm. Độ dài AH là:', ['6 cm', '13 cm', '36 cm', '5 cm'], 0, 'AH² = BH·HC = 36 ⇒ AH = 6 cm.'),
    tf('Phương trình bậc hai', 'Cho phương trình x² − (m + 1)x + m = 0 (m là tham số).', [
      ['Phương trình luôn có nghiệm x = 1 với mọi m.', true],
      ['Với m = 3, phương trình có nghiệm x = 3.', true],
      ['Phương trình có hai nghiệm phân biệt với mọi m.', false],
      ['Khi m = −2, tổng hai nghiệm bằng −1.', true]
    ], 'a) Thay x = 1: 1 − m − 1 + m = 0 ✓.\nb) Hai nghiệm là 1 và m (vì a + b + c = 0) ⇒ m = 3 cho nghiệm 3 ✓.\nc) Δ = (m − 1)² = 0 khi m = 1 ⇒ nghiệm kép ⇒ sai.\nd) Tổng nghiệm = m + 1 = −1 ✓.'),
    tf('Hàm số y = ax²', 'Cho hàm số y = −x².', [
      ['Đồ thị nhận trục Oy làm trục đối xứng.', true],
      ['Hàm số đồng biến khi x > 0.', false],
      ['Điểm (2; −4) thuộc đồ thị hàm số.', true],
      ['Giá trị lớn nhất của hàm số bằng 0.', true]
    ], 'a = −1 < 0 nên hàm số nghịch biến khi x > 0, đồng biến khi x < 0; đồ thị đối xứng qua Oy, đỉnh O(0; 0) là điểm cao nhất ⇒ max y = 0. Với x = 2: y = −4 ✓.'),
    sh('Phương trình', 'Giải phương trình 3x − 7 = 2x + 5. Nghiệm x = ?', 12, '3x − 2x = 5 + 7 ⇒ x = 12.'),
    sh('Giải bài toán bằng cách lập hệ', 'Một mảnh vườn hình chữ nhật có chu vi 34 m, chiều dài hơn chiều rộng 7 m. Diện tích mảnh vườn là bao nhiêu m²?', 60, 'Dài + rộng = 17, dài − rộng = 7 ⇒ dài = 12 m, rộng = 5 m ⇒ S = 60 m².'),
    sh('Căn bậc hai', 'Tính giá trị biểu thức A = (√50 − √18) : √2.', 2, '√50 = 5√2, √18 = 3√2 ⇒ A = 2√2 : √2 = 2.'),
    sh('Giải bài toán bằng cách lập phương trình', 'Một ô tô đi quãng đường 120 km. Nếu mỗi giờ đi nhanh hơn dự định 10 km thì đến sớm hơn 1 giờ. Vận tốc dự định là bao nhiêu km/h?', 30, 'Gọi vận tốc dự định là v (v > 0): 120/v − 120/(v + 10) = 1 ⇔ v² + 10v − 1200 = 0 ⇔ v = 30 (nhận) hoặc v = −40 (loại).')
  ]});

  SETS.push({ id: 'ts10-anh', level: 'ts10', subject: 'Tiếng Anh', icon: '🇬🇧', color: '--c-lang', minutes: 45, questions: [
    mc('Ngữ âm', 'Chọn từ có phần VIẾT HOA được phát âm khác các từ còn lại:', ['wantED', 'playED', 'needED', 'visitED'], 1, '“played” đọc /d/; các từ còn lại tận cùng bằng /t/, /d/ nên “-ed” đọc /ɪd/.'),
    mc('Trọng âm', 'Chọn từ có trọng âm chính khác các từ còn lại:', ['happy', 'village', 'begin', 'teacher'], 2, '“begin” /bɪˈɡɪn/ nhấn âm 2; các từ còn lại nhấn âm 1.'),
    mc('Câu điều kiện', 'If I ___ you, I would study harder.', ['were', 'am', 'will be', 'have been'], 0, 'Câu điều kiện loại 2 (giả định ở hiện tại): If + S + V2/were, S + would + V. Dùng “were” cho mọi ngôi.'),
    mc('Thì động từ', 'She has lived here ___ 2015.', ['since', 'for', 'in', 'from'], 0, 'Hiện tại hoàn thành + since + mốc thời gian.'),
    mc('Câu bị động', 'The book ___ by millions of people every year.', ['is read', 'reads', 'is reading', 'read'], 0, 'Bị động thì hiện tại đơn: am/is/are + V3. “every year” → hiện tại đơn.'),
    mc('Câu tường thuật', 'He asked me where I ___.', ['lived', 'live', 'do I live', 'did I live'], 0, 'Câu hỏi gián tiếp: không đảo ngữ và lùi thì: live → lived.'),
    mc('Câu ước', 'I wish I ___ speak French.', ['could', 'can', 'will', 'am able'], 0, 'Ước ở hiện tại: S + wish + S + V2 (can → could).'),
    mc('Mệnh đề quan hệ', 'The man ___ lives next door is a doctor.', ['who', 'which', 'whom', 'whose'], 0, '“who” thay cho người, làm chủ ngữ của mệnh đề quan hệ.'),
    mc('Cấu trúc', 'She is used to ___ up early.', ['getting', 'get', 'got', 'gets'], 0, 'be used to + V-ing: quen với việc gì.'),
    mc('Liên từ', 'We didn’t go out ___ the heavy rain.', ['because of', 'because', 'although', 'despite of'], 0, '“because of” + cụm danh từ (the heavy rain). “because” cần một mệnh đề.'),
    mc('Hòa hợp chủ – vị', 'Neither Tom nor his friends ___ there.', ['were', 'was', 'is', 'has been'], 0, 'Neither … nor …: động từ chia theo chủ ngữ gần nhất (his friends → số nhiều).'),
    mc('Giới từ', 'Vietnam is famous ___ its beautiful beaches.', ['for', 'of', 'with', 'about'], 0, 'be famous for: nổi tiếng về.'),
    mc('Giao tiếp', '“Would you mind opening the window?” – “___”', ['Not at all.', 'Yes, I would.', 'No, thanks.', 'You’re welcome.'], 0, '“Would you mind…?” → đồng ý giúp thì trả lời “Not at all / Of course not”.'),
    mc('Cụm động từ', 'My father gave ___ smoking last year.', ['up', 'in', 'off', 'away'], 0, 'give up: từ bỏ.'),
    mc('So sánh', 'This is the ___ film I have ever seen.', ['most interesting', 'more interesting', 'interestingest', 'much interesting'], 0, 'So sánh nhất với tính từ dài: the most + adj.'),
    mc('Danh động từ', 'They suggested ___ to the museum.', ['going', 'to go', 'go', 'went'], 0, 'suggest + V-ing.'),
    mc('Thì động từ', 'By the time we arrived, the film ___.', ['had started', 'started', 'has started', 'was starting'], 0, 'Hành động xảy ra trước một hành động khác trong quá khứ → quá khứ hoàn thành.'),
    mc('Từ vựng', 'Chọn từ GẦN NGHĨA NHẤT với “enormous”:', ['huge', 'tiny', 'normal', 'beautiful'], 0, 'enormous = huge = rất lớn.'),
    mc('Từ vựng', 'Chọn từ TRÁI NGHĨA với “generous”:', ['mean', 'kind', 'rich', 'friendly'], 0, 'generous (hào phóng) ↔ mean (keo kiệt).'),
    mc('Từ loại', 'She speaks English very ___. (fluent)', ['fluently', 'fluent', 'fluency', 'more fluent'], 0, 'Bổ nghĩa cho động từ “speaks” cần trạng từ: fluently.'),
    mc('Viết lại câu', 'Chọn câu gần nghĩa nhất: “It’s a pity I can’t go to the party.”', ['I wish I could go to the party.', 'I wish I can go to the party.', 'I wish I couldn’t go to the party.', 'I’m glad I can’t go to the party.'], 0, '“It’s a pity…” diễn tả tiếc nuối ở hiện tại → I wish + S + could.'),
    tf('Đọc hiểu', 'Đọc đoạn văn:\n“Hoi An Ancient Town is in central Vietnam. From the 15th to the 19th century, it was an important trading port. In 1999, UNESCO recognised it as a World Heritage Site. Today, visitors come to see its old houses, the Japanese Covered Bridge and colourful lanterns.”', [
      ['Hoi An used to be a trading port.', true],
      ['It became a World Heritage Site in 2009.', false],
      ['The Japanese Covered Bridge is one of its attractions.', true],
      ['Hoi An is in the north of Vietnam.', false]
    ], 'Đoạn văn: “an important trading port”, “In 1999…”, “the Japanese Covered Bridge”, “in central Vietnam”.'),
    sh('Từ loại', 'Điền dạng đúng của từ: “Air ___ (pollute) is a serious problem in big cities.”', 'pollution', 'Sau danh từ “Air” và trước động từ “is” cần danh từ: pollution.'),
    sh('Giới từ', 'Điền một từ: “She has been learning English ___ five years.”', 'for', 'for + khoảng thời gian.')
  ]});

  SETS.push({ id: 'ts10-van', level: 'ts10', subject: 'Ngữ văn', icon: '📖', color: '--c-chem', minutes: 30, questions: [
    mc('Biện pháp tu từ', 'Câu thơ “Mặt trời xuống biển như hòn lửa” (Huy Cận) sử dụng biện pháp tu từ chủ yếu nào?', ['So sánh', 'Ẩn dụ', 'Hoán dụ', 'Điệp ngữ'], 0, 'Có từ so sánh “như”: mặt trời được so sánh với “hòn lửa”.'),
    mc('Tác giả – tác phẩm', '“Truyện Kiều” là tác phẩm của:', ['Nguyễn Du', 'Nguyễn Trãi', 'Hồ Xuân Hương', 'Nguyễn Đình Chiểu'], 0, 'Truyện Kiều (Đoạn trường tân thanh) do Nguyễn Du sáng tác.'),
    mc('Tác giả – tác phẩm', 'Truyện ngắn “Lặng lẽ Sa Pa” là của:', ['Nguyễn Thành Long', 'Nguyễn Quang Sáng', 'Kim Lân', 'Lê Minh Khuê'], 0, '“Lặng lẽ Sa Pa” (1970) – Nguyễn Thành Long.'),
    mc('Tác giả – tác phẩm', 'Truyện ngắn “Chiếc lược ngà” là của:', ['Nguyễn Quang Sáng', 'Nguyễn Thành Long', 'Nam Cao', 'Tô Hoài'], 0, '“Chiếc lược ngà” (1966) – Nguyễn Quang Sáng.'),
    mc('Kiểu câu', 'Câu “Trời ơi, chỉ còn có năm phút!” thuộc kiểu câu:', ['Câu cảm thán', 'Câu nghi vấn', 'Câu cầu khiến', 'Câu trần thuật'], 0, 'Có từ cảm thán “Trời ơi” và dấu chấm than, bộc lộ cảm xúc.'),
    mc('Thành phần biệt lập', 'Trong câu “Chắc chắn, ngày mai trời sẽ mưa.”, “chắc chắn” là thành phần:', ['Tình thái', 'Cảm thán', 'Gọi – đáp', 'Phụ chú'], 0, 'Thể hiện thái độ, mức độ tin cậy của người nói ⇒ thành phần tình thái.'),
    mc('Liên kết câu', '“Tôi thích đọc sách. Sách giúp tôi hiểu biết thêm.” Hai câu liên kết bằng phép:', ['Lặp từ ngữ', 'Thế', 'Nối', 'Liên tưởng'], 0, 'Từ “sách” được lặp lại ở câu sau ⇒ phép lặp.'),
    mc('Tác giả – tác phẩm', 'Bài thơ “Bánh trôi nước” là của:', ['Hồ Xuân Hương', 'Bà Huyện Thanh Quan', 'Nguyễn Khuyến', 'Tú Xương'], 0, '“Bánh trôi nước” – Hồ Xuân Hương.'),
    mc('Thể thơ', 'Bài thơ “Đồng chí” (Chính Hữu) được viết theo thể thơ:', ['Tự do', 'Lục bát', 'Thất ngôn bát cú', 'Năm chữ'], 0, 'Các câu dài ngắn khác nhau (chủ yếu 7 chữ, có câu 2 chữ) ⇒ thể thơ tự do.'),
    mc('Tác giả – tác phẩm', '“Bài thơ về tiểu đội xe không kính” là của:', ['Phạm Tiến Duật', 'Chính Hữu', 'Huy Cận', 'Tố Hữu'], 0, 'Phạm Tiến Duật sáng tác năm 1969.'),
    mc('Tục ngữ', 'Câu tục ngữ “Uống nước nhớ nguồn” khuyên chúng ta điều gì?', ['Biết ơn những người đi trước', 'Tiết kiệm nước', 'Bảo vệ nguồn nước', 'Chăm chỉ lao động'], 0, '“Nguồn” là cội nguồn, người tạo dựng thành quả ⇒ lòng biết ơn.'),
    mc('Từ Hán Việt', 'Trong câu “Tiệt nhiên định phận tại thiên thư”, từ “thiên” nghĩa là:', ['Trời', 'Nghìn', 'Dời đi', 'Nghiêng'], 0, '“Thiên thư” = sách trời.'),
    mc('Biện pháp tu từ', '“Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ” – hình ảnh “mặt trời trong lăng” là biện pháp:', ['Ẩn dụ', 'So sánh', 'Nói quá', 'Liệt kê'], 0, '“Mặt trời trong lăng” ẩn dụ chỉ Chủ tịch Hồ Chí Minh (Viếng lăng Bác – Viễn Phương).'),
    mc('Phương châm hội thoại', 'Thành ngữ “nói có sách, mách có chứng” liên quan đến phương châm hội thoại nào?', ['Phương châm về chất', 'Phương châm về lượng', 'Phương châm quan hệ', 'Phương châm lịch sự'], 0, 'Phương châm về chất: không nói điều mình không tin là đúng hoặc không có bằng chứng.'),
    mc('Tác giả – tác phẩm', 'Nhân vật chính trong truyện ngắn “Làng” (Kim Lân) là:', ['Ông Hai', 'Anh thanh niên', 'Ông Sáu', 'Phương Định'], 0, 'Ông Hai – người nông dân yêu làng, yêu nước.'),
    tf('Đọc hiểu thơ', 'Về bài thơ “Sang thu” (Hữu Thỉnh):', [
      ['Bài thơ được viết theo thể thơ năm chữ.', true],
      ['“Hương ổi” là một tín hiệu báo thu về.', true],
      ['Bài thơ miêu tả khoảnh khắc chuyển từ đông sang xuân.', false],
      ['Tác giả bài thơ là Hữu Thỉnh.', true]
    ], '“Sang thu” – thơ năm chữ, ghi lại khoảnh khắc giao mùa hạ – thu với các tín hiệu: hương ổi, gió se, sương chùng chình…')
  ]});

  SETS.push({ id: 'ts10-khtn', level: 'ts10', subject: 'KHTN (Lý – Hóa – Sinh)', icon: '🔬', color: '--c-phys', minutes: 30, questions: [
    mc('Điện học', 'Hệ thức của định luật Ôm là:', ['I = U/R', 'I = R/U', 'U = I/R', 'R = U·I'], 0, 'Cường độ dòng điện tỉ lệ thuận với U và tỉ lệ nghịch với R.'),
    mc('Điện học', 'Hai điện trở R₁ = 4 Ω và R₂ = 6 Ω mắc nối tiếp. Điện trở tương đương là:', ['10 Ω', '2,4 Ω', '24 Ω', '2 Ω'], 0, 'Nối tiếp: R = R₁ + R₂ = 10 Ω.'),
    mc('Điện học', 'Hai điện trở bằng nhau 10 Ω mắc song song. Điện trở tương đương là:', ['5 Ω', '20 Ω', '10 Ω', '100 Ω'], 0, 'R = R₁R₂/(R₁ + R₂) = 100/20 = 5 Ω.'),
    mc('Điện học', 'Bóng đèn ghi 220 V – 100 W có điện trở khi sáng bình thường là:', ['484 Ω', '2,2 Ω', '22 000 Ω', '0,45 Ω'], 0, 'R = U²/P = 220²/100 = 484 Ω.'),
    mc('Quang học', 'Hiện tượng tia sáng bị gãy khúc khi truyền qua mặt phân cách giữa hai môi trường trong suốt gọi là:', ['Khúc xạ ánh sáng', 'Phản xạ ánh sáng', 'Tán sắc', 'Nhiễu xạ'], 0, 'Đó là hiện tượng khúc xạ ánh sáng.'),
    mc('Quang học', 'Thấu kính hội tụ có đặc điểm:', ['Phần rìa mỏng hơn phần giữa', 'Phần rìa dày hơn phần giữa', 'Hai mặt đều phẳng', 'Luôn cho ảnh ảo'], 0, 'Thấu kính hội tụ (thấu kính rìa mỏng).'),
    mc('Kim loại', 'Kim loại nào sau đây tác dụng với dung dịch HCl giải phóng khí H₂?', ['Fe', 'Cu', 'Ag', 'Au'], 0, 'Fe đứng trước H trong dãy hoạt động hóa học.'),
    mc('Acid – base', 'Dung dịch nào làm quỳ tím chuyển sang màu đỏ?', ['HCl', 'NaOH', 'NaCl', 'Ca(OH)₂'], 0, 'Dung dịch acid làm quỳ tím hóa đỏ.'),
    mc('Hợp chất hữu cơ', 'Công thức của ethylic alcohol (rượu etylic) là:', ['C₂H₅OH', 'CH₃COOH', 'CH₄', 'C₂H₄'], 0, 'Ethanol: C₂H₅OH.'),
    mc('Hợp chất hữu cơ', 'Ethylene (etilen) có công thức phân tử:', ['C₂H₄', 'C₂H₆', 'C₂H₂', 'CH₄'], 0, 'Ethylene có một liên kết đôi C=C: C₂H₄.'),
    mc('Di truyền', 'Bộ nhiễm sắc thể lưỡng bội của người là:', ['2n = 46', '2n = 44', '2n = 48', '2n = 23'], 0, 'Người có 23 cặp NST: 2n = 46.'),
    mc('Di truyền', 'Quá trình tổng hợp ARN dựa trên mạch khuôn của gen gọi là:', ['Phiên mã', 'Dịch mã', 'Nhân đôi', 'Đột biến'], 0, 'Phiên mã: ADN → ARN.'),
    mc('Di truyền', 'Theo Mendel, phép lai Aa × Aa (A trội hoàn toàn) cho tỉ lệ kiểu hình:', ['3 trội : 1 lặn', '1 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1'], 0, 'Kiểu gen 1AA : 2Aa : 1aa ⇒ kiểu hình 3 : 1.'),
    tf('Điện học', 'Cho mạch điện gồm R₁ = 6 Ω nối tiếp R₂ = 3 Ω, hiệu điện thế U = 18 V.', [
      ['Điện trở tương đương bằng 9 Ω.', true],
      ['Cường độ dòng điện trong mạch bằng 2 A.', true],
      ['Hiệu điện thế giữa hai đầu R₁ bằng 6 V.', false],
      ['Công suất tiêu thụ của cả mạch bằng 36 W.', true]
    ], 'R = 9 Ω; I = 18/9 = 2 A; U₁ = I·R₁ = 12 V (không phải 6 V); P = U·I = 36 W.\n💡 Thử vẽ mạch này trong mục “Mạch điện”!'),
    sh('Hóa học', 'Khối lượng mol của CO₂ là bao nhiêu g/mol? (C = 12, O = 16)', 44, 'M = 12 + 2·16 = 44 g/mol.'),
    sh('Điện học', 'Bóng đèn 100 W dùng trong 5 giờ tiêu thụ bao nhiêu kWh điện năng?', 0.5, 'A = P·t = 0,1 kW × 5 h = 0,5 kWh.', 0.001)
  ]});

  /* ======================= THPT / ĐẠI HỌC ======================= */
  SETS.push({ id: 'thpt-toan', level: 'thpt', subject: 'Toán', icon: '📈', color: '--c-math', minutes: 90, gen: 'math12', questions: [
    mc('Khảo sát hàm số', 'Hàm số y = x³ − 3x đạt cực đại tại:', ['x = −1', 'x = 1', 'x = 0', 'x = 2'], 0, 'y\' = 3x² − 3 = 0 ⇔ x = ±1. y\' đổi dấu từ + sang − khi qua x = −1 ⇒ cực đại tại x = −1.'),
    mc('Khảo sát hàm số', 'Tiệm cận đứng của đồ thị hàm số y = (2x + 1)/(x − 1) là:', ['x = 1', 'x = −1', 'y = 2', 'x = 2'], 0, 'Mẫu bằng 0 khi x = 1 (tử khác 0) ⇒ TCĐ x = 1.'),
    mc('Khảo sát hàm số', 'Tiệm cận ngang của đồ thị hàm số y = (2x + 1)/(x − 1) là:', ['y = 2', 'y = 1', 'y = −1', 'x = 1'], 0, 'lim y (x→±∞) = 2/1 = 2.'),
    mc('Khảo sát hàm số', 'Hàm số y = −x⁴ + 2x² + 1 có bao nhiêu điểm cực trị?', ['3', '1', '2', '0'], 0, 'y\' = −4x³ + 4x = −4x(x² − 1) có 3 nghiệm đơn ⇒ 3 cực trị.'),
    mc('Tích phân', '∫₀¹ 2x dx bằng:', ['1', '2', '1/2', '0'], 0, '∫₀¹ 2x dx = x² |₀¹ = 1.'),
    mc('Nguyên hàm', 'Một nguyên hàm của f(x) = cos x là:', ['sin x', '−sin x', 'cos x', '−cos x'], 0, '(sin x)\' = cos x.'),
    mc('Mũ – logarit', 'Giá trị của log₂ 8 là:', ['3', '4', '2', '8'], 0, '2³ = 8 ⇒ log₂ 8 = 3.'),
    mc('Mũ – logarit', 'Nghiệm của phương trình 2ˣ = 16 là:', ['x = 4', 'x = 8', 'x = 3', 'x = 2'], 0, '16 = 2⁴ ⇒ x = 4.'),
    mc('Đạo hàm', 'Đạo hàm của hàm số y = ln x là:', ['1/x', 'ln x', 'x', 'eˣ'], 0, '(ln x)\' = 1/x (x > 0).'),
    mc('Dãy số', 'Cấp số cộng có u₁ = 2, công sai d = 3. Số hạng u₁₀ bằng:', ['29', '32', '30', '27'], 0, 'u₁₀ = u₁ + 9d = 2 + 27 = 29.'),
    mc('Dãy số', 'Cấp số nhân có u₁ = 3, công bội q = 2. Số hạng u₅ bằng:', ['48', '96', '24', '30'], 0, 'u₅ = u₁·q⁴ = 3·16 = 48.'),
    mc('Tổ hợp', 'Số cách chọn 2 học sinh từ một nhóm 10 học sinh là:', ['45', '90', '20', '100'], 0, 'C(10, 2) = 10·9/2 = 45.'),
    mc('Oxyz', 'Trong không gian Oxyz, khoảng cách từ gốc O đến điểm A(1; 2; 2) bằng:', ['3', '5', '9', '√5'], 0, 'OA = √(1 + 4 + 4) = 3.'),
    mc('Oxyz', 'Mặt cầu (x − 1)² + (y + 2)² + z² = 9 có tâm I và bán kính R là:', ['I(1; −2; 0), R = 3', 'I(−1; 2; 0), R = 3', 'I(1; −2; 0), R = 9', 'I(1; 2; 0), R = 3'], 0, 'Dạng (x − a)² + (y − b)² + (z − c)² = R².'),
    mc('Oxyz', 'Một vectơ pháp tuyến của mặt phẳng 2x − y + 3z − 1 = 0 là:', ['(2; −1; 3)', '(2; 1; 3)', '(−1; 3; −1)', '(2; −1; −1)'], 0, 'Mặt phẳng Ax + By + Cz + D = 0 có VTPT (A; B; C).'),
    mc('Hình học không gian', 'Thể tích khối chóp có diện tích đáy B và chiều cao h là:', ['V = (1/3)Bh', 'V = Bh', 'V = (1/2)Bh', 'V = 3Bh'], 0, 'Khối chóp: V = ⅓·B·h.'),
    mc('Xác suất', 'Gieo hai đồng xu cân đối. Xác suất cả hai đều xuất hiện mặt sấp là:', ['1/4', '1/2', '1/3', '3/4'], 0, 'Không gian mẫu có 4 kết quả, chỉ 1 kết quả SS ⇒ 1/4.'),
    mc('Thống kê', 'Khoảng biến thiên của mẫu số liệu 3; 7; 5; 10; 8 là:', ['7', '10', '5', '6,6'], 0, 'R = max − min = 10 − 3 = 7.'),
    mc('Giới hạn', 'lim (2n + 1)/(n + 3) bằng:', ['2', '1/3', '0', '+∞'], 0, 'Chia tử và mẫu cho n: (2 + 1/n)/(1 + 3/n) → 2.'),
    tf('Khảo sát hàm số', 'Cho hàm số f(x) = x³ − 3x² + 2.', [
      ['f\'(x) = 3x² − 6x.', true],
      ['Hàm số nghịch biến trên khoảng (0; 2).', true],
      ['Giá trị cực tiểu của hàm số bằng 2.', false],
      ['Giá trị lớn nhất của f(x) trên đoạn [−1; 3] bằng 2.', true]
    ], 'f\'(x) = 3x(x − 2) < 0 trên (0; 2) ⇒ nghịch biến. Cực tiểu tại x = 2: f(2) = −2 (không phải 2). Trên [−1; 3]: f(−1) = −2, f(0) = 2, f(2) = −2, f(3) = 2 ⇒ max = 2.'),
    tf('Oxyz', 'Trong không gian Oxyz, cho A(1; 0; 0), B(0; 2; 0), C(0; 0; 3).', [
      ['Độ dài AB = √5.', true],
      ['Phương trình mặt phẳng (ABC) là x/1 + y/2 + z/3 = 1.', true],
      ['Trung điểm của AB là (1/2; 1; 0).', true],
      ['Vectơ AB = (1; 2; 0).', false]
    ], 'AB→ = (0 − 1; 2 − 0; 0 − 0) = (−1; 2; 0), |AB| = √5. Mặt phẳng theo đoạn chắn: x/a + y/b + z/c = 1.'),
    tf('Xác suất', 'Một hộp có 5 bi đỏ và 3 bi xanh. Lấy ngẫu nhiên đồng thời 2 bi.', [
      ['Số phần tử của không gian mẫu là 28.', true],
      ['Xác suất lấy được 2 bi đỏ là 5/14.', true],
      ['Xác suất lấy được 2 bi cùng màu là 1/2.', false],
      ['Xác suất lấy được ít nhất 1 bi xanh là 9/14.', true]
    ], 'n(Ω) = C(8,2) = 28. P(2 đỏ) = C(5,2)/28 = 10/28 = 5/14. P(cùng màu) = (10 + 3)/28 = 13/28. P(ít nhất 1 xanh) = 1 − 10/28 = 9/14.'),
    sh('Tích phân', 'Tính ∫₁³ (2x + 1) dx.', 10, '= (x² + x) |₁³ = 12 − 2 = 10.'),
    sh('Ứng dụng tích phân', 'Diện tích hình phẳng giới hạn bởi y = x² và y = x (làm tròn đến hàng phần trăm).', 0.17, 'Giao điểm x = 0, x = 1. S = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 ≈ 0,17.', 0.005),
    sh('Ứng dụng tích phân', 'Một vật chuyển động với vận tốc v(t) = 3t² + 2 (m/s). Quãng đường vật đi được từ t = 0 đến t = 2 giây là bao nhiêu mét?', 12, 's = ∫₀² (3t² + 2) dt = (t³ + 2t) |₀² = 8 + 4 = 12 m.'),
    sh('Hàm số', 'Giá trị lớn nhất của hàm số y = −x² + 4x + 1 là bao nhiêu?', 5, 'Đỉnh parabol tại x = −b/2a = 2 ⇒ y = −4 + 8 + 1 = 5.')
  ]});

  SETS.push({ id: 'thpt-ly', level: 'thpt', subject: 'Vật lý', icon: '🪐', color: '--c-phys', minutes: 50, questions: [
    mc('Dao động', 'Một vật dao động điều hòa x = 5cos(4πt + π/3) cm. Biên độ dao động là:', ['5 cm', '4π cm', 'π/3 cm', '10 cm'], 0, 'x = A cos(ωt + φ) ⇒ A = 5 cm.'),
    mc('Dao động', 'Chu kì của dao động x = 5cos(4πt + π/3) cm là:', ['0,5 s', '2 s', '4 s', '0,25 s'], 0, 'T = 2π/ω = 2π/4π = 0,5 s.'),
    mc('Dao động', 'Con lắc lò xo có k = 100 N/m, m = 0,25 kg. Tần số góc là:', ['20 rad/s', '400 rad/s', '2 rad/s', '10 rad/s'], 0, 'ω = √(k/m) = √400 = 20 rad/s.'),
    mc('Sóng', 'Sóng có tần số 50 Hz truyền với tốc độ 2 m/s. Bước sóng là:', ['4 cm', '25 cm', '100 cm', '0,4 cm'], 0, 'λ = v/f = 2/50 = 0,04 m = 4 cm.'),
    mc('Từ trường', 'Đơn vị của từ thông là:', ['Vêbe (Wb)', 'Tesla (T)', 'Henry (H)', 'Vôn (V)'], 0, 'Φ đo bằng Wb; cảm ứng từ B đo bằng T.'),
    mc('Nhiệt học', 'Nhiệt độ 27 °C tương ứng với nhiệt độ tuyệt đối:', ['300 K', '273 K', '246 K', '327 K'], 0, 'T = t + 273 = 300 K.'),
    mc('Khí lí tưởng', 'Trong quá trình đẳng nhiệt của một lượng khí lí tưởng:', ['pV = hằng số', 'p/T = hằng số', 'V/T = hằng số', 'p + V = hằng số'], 0, 'Định luật Boyle: p₁V₁ = p₂V₂.'),
    mc('Nhiệt học', 'Nhiệt lượng cần để đun nóng 2 kg nước từ 20 °C lên 100 °C (c = 4200 J/kg·K) là:', ['672 kJ', '168 kJ', '840 kJ', '336 kJ'], 0, 'Q = mcΔt = 2·4200·80 = 672 000 J.'),
    mc('Từ trường', 'Độ lớn lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường đều là:', ['F = BIℓ sin α', 'F = BIℓ cos α', 'F = BI/ℓ', 'F = qvB'], 0, 'Lực từ (lực Ampère) F = BIℓ sin α.'),
    mc('Hạt nhân', 'Hạt nhân ²³⁸₉₂U có số neutron là:', ['146', '92', '238', '330'], 0, 'N = A − Z = 238 − 92 = 146.'),
    mc('Phóng xạ', 'Tia phóng xạ nào không bị lệch trong điện trường?', ['Tia γ', 'Tia α', 'Tia β⁻', 'Tia β⁺'], 0, 'Tia γ là sóng điện từ, không mang điện.'),
    mc('Phóng xạ', 'Sau thời gian bằng 2 chu kì bán rã, lượng chất phóng xạ còn lại bằng:', ['1/4 ban đầu', '1/2 ban đầu', '1/8 ban đầu', '3/4 ban đầu'], 0, 'm = m₀/2ᵏ với k = 2 ⇒ m₀/4.'),
    mc('Cảm ứng điện từ', 'Dòng điện cảm ứng xuất hiện trong mạch kín khi:', ['Từ thông qua mạch biến thiên', 'Mạch đặt trong từ trường đều', 'Mạch có điện trở lớn', 'Từ thông qua mạch không đổi'], 0, 'Định luật Faraday: suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông.'),
    mc('Điện xoay chiều', 'Điện áp u = 220√2 cos(100πt) V có giá trị hiệu dụng là:', ['220 V', '220√2 V', '110 V', '311√2 V'], 0, 'U = U₀/√2 = 220 V.'),
    tf('Khí lí tưởng', 'Một lượng khí lí tưởng ở 27 °C, áp suất 1 atm, thể tích 6 lít.', [
      ['Nhiệt độ tuyệt đối của khí là 300 K.', true],
      ['Nén đẳng nhiệt xuống 3 lít thì áp suất là 2 atm.', true],
      ['Đun nóng đẳng tích đến 327 °C thì áp suất là 2 atm.', true],
      ['Trong quá trình đẳng áp, thể tích tỉ lệ nghịch với nhiệt độ tuyệt đối.', false]
    ], 'Boyle: p₂ = 1·6/3 = 2 atm. Charles: p₂ = p₁·T₂/T₁ = 600/300 = 2 atm. Đẳng áp: V/T = const ⇒ V tỉ lệ THUẬN với T.'),
    tf('Dao động', 'Con lắc đơn dài 1 m dao động nhỏ tại nơi có g = 9,8 m/s².', [
      ['Chu kì dao động xấp xỉ 2,0 s.', true],
      ['Chu kì phụ thuộc vào khối lượng vật nặng.', false],
      ['Tăng chiều dài lên 4 lần thì chu kì tăng 2 lần.', true],
      ['Đưa con lắc lên Mặt Trăng (g nhỏ hơn) thì chu kì giảm.', false]
    ], 'T = 2π√(ℓ/g) ≈ 2,007 s, không phụ thuộc m. ℓ tăng 4 lần ⇒ T tăng √4 = 2 lần. g giảm ⇒ T tăng.\n💡 Thử với mô phỏng Con lắc đơn trong mục Vật lý!'),
    sh('Điện học', 'Điện trở 10 Ω có dòng điện 2 A chạy qua trong 1 phút. Nhiệt lượng tỏa ra là bao nhiêu jun?', 2400, 'Q = I²Rt = 4·10·60 = 2400 J.'),
    sh('Sóng', 'Sóng có bước sóng 0,5 m và tần số 20 Hz. Tốc độ truyền sóng là bao nhiêu m/s?', 10, 'v = λf = 0,5·20 = 10 m/s.'),
    sh('Khí lí tưởng', 'Khối khí có thể tích 10 lít ở 300 K, được đun nóng đẳng áp đến 450 K. Thể tích mới là bao nhiêu lít?', 15, 'V₂ = V₁·T₂/T₁ = 10·450/300 = 15 lít.'),
    sh('Hạt nhân', 'Hạt nhân ¹⁴₆C có bao nhiêu neutron?', 8, 'N = 14 − 6 = 8.')
  ]});

  SETS.push({ id: 'thpt-hoa', level: 'thpt', subject: 'Hóa học', icon: '⚗️', color: '--c-chem', minutes: 50, questions: [
    mc('Ester – lipid', 'Ester CH₃COOC₂H₅ có tên gọi là:', ['Ethyl acetate', 'Methyl acetate', 'Ethyl formate', 'Methyl propionate'], 0, 'Gốc axit CH₃COO– (acetate) + gốc C₂H₅ (ethyl).'),
    mc('Ester – lipid', 'Xà phòng hóa chất béo bằng NaOH thu được:', ['Glycerol và muối của acid béo', 'Ethanol và acid béo', 'Glucose và glycerol', 'Glycerol và acid béo'], 0, 'Chất béo + 3NaOH → glycerol + 3 muối (xà phòng).'),
    mc('Carbohydrate', 'Công thức phân tử của glucose là:', ['C₆H₁₂O₆', 'C₁₂H₂₂O₁₁', '(C₆H₁₀O₅)ₙ', 'C₆H₁₀O₅'], 0, 'Glucose: C₆H₁₂O₆.'),
    mc('Carbohydrate', 'Chất nào sau đây thuộc loại polysaccharide?', ['Tinh bột', 'Glucose', 'Saccharose', 'Fructose'], 0, 'Tinh bột và cellulose là polysaccharide.'),
    mc('Amine – amino acid', 'Dung dịch chất nào làm quỳ tím chuyển màu xanh?', ['Methylamine', 'Aniline', 'Glycine', 'Acetic acid'], 0, 'Methylamine có tính base mạnh hơn NH₃; aniline base rất yếu, không đổi màu quỳ.'),
    mc('Amine – amino acid', 'Công thức của glycine là:', ['H₂N–CH₂–COOH', 'CH₃–CH(NH₂)–COOH', 'C₆H₅NH₂', 'CH₃NH₂'], 0, 'Glycine là amino acid đơn giản nhất.'),
    mc('Kim loại', 'Kim loại dẫn điện tốt nhất là:', ['Ag', 'Cu', 'Au', 'Al'], 0, 'Thứ tự dẫn điện: Ag > Cu > Au > Al > Fe.'),
    mc('Kim loại', 'Kim loại có nhiệt độ nóng chảy thấp nhất là:', ['Hg', 'W', 'Na', 'Cs'], 0, 'Thủy ngân lỏng ở nhiệt độ thường (−39 °C).'),
    mc('Kim loại', 'Kim loại nào sau đây là kim loại kiềm?', ['Na', 'Mg', 'Al', 'Fe'], 0, 'Kim loại kiềm thuộc nhóm IA: Li, Na, K, Rb, Cs.'),
    mc('Ăn mòn kim loại', 'Ăn mòn điện hóa xảy ra khi:', ['Hai kim loại khác nhau tiếp xúc với nhau trong dung dịch chất điện li', 'Kim loại tác dụng với khí Cl₂ khô', 'Kim loại nguyên chất để trong không khí khô', 'Kim loại bị nung nóng'], 0, 'Ba điều kiện: hai điện cực khác bản chất, tiếp xúc nhau, cùng nhúng trong dung dịch chất điện li.'),
    mc('Polymer', 'Polymer nào được điều chế bằng phản ứng trùng hợp?', ['Polyethylene (PE)', 'Nylon-6,6', 'Tơ tằm', 'Cellulose'], 0, 'Ethylene trùng hợp tạo PE; nylon-6,6 điều chế bằng trùng ngưng.'),
    mc('Nước cứng', 'Nước cứng là nước chứa nhiều ion:', ['Ca²⁺ và Mg²⁺', 'Na⁺ và K⁺', 'Cl⁻ và SO₄²⁻', 'H⁺ và OH⁻'], 0, 'Nước cứng chứa nhiều Ca²⁺, Mg²⁺.'),
    mc('Cấu tạo nguyên tử', 'Cấu hình electron của Na (Z = 11) là:', ['1s²2s²2p⁶3s¹', '1s²2s²2p⁶', '1s²2s²2p⁶3s²', '1s²2s²2p⁵3s²'], 0, 'Na có 11 electron.'),
    mc('Dãy điện hóa', 'Dãy kim loại sắp xếp theo chiều tính khử giảm dần là:', ['K, Mg, Fe, Cu', 'Cu, Fe, Mg, K', 'Mg, K, Cu, Fe', 'Fe, Cu, K, Mg'], 0, 'Theo dãy điện hóa: K > Mg > Fe > Cu.'),
    tf('Carbohydrate', 'Về glucose:', [
      ['Glucose có phản ứng tráng bạc.', true],
      ['Glucose thuộc loại monosaccharide.', true],
      ['Glucose không tan trong nước.', false],
      ['Lên men glucose thu được ethanol và CO₂.', true]
    ], 'Glucose có nhóm –CHO nên tráng bạc; tan tốt trong nước; C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (enzyme).'),
    tf('Pin điện hóa', 'Xét pin điện hóa Zn – Cu (E°Zn²⁺/Zn = −0,76 V; E°Cu²⁺/Cu = +0,34 V).', [
      ['Zn là cực âm (anode).', true],
      ['Ở cực Cu xảy ra sự khử Cu²⁺ thành Cu.', true],
      ['Ở mạch ngoài, electron di chuyển từ Cu sang Zn.', false],
      ['Sức điện động chuẩn của pin là 1,10 V.', true]
    ], 'Zn bị oxi hóa (anode, cực âm); electron đi từ Zn sang Cu; E° = 0,34 − (−0,76) = 1,10 V.'),
    sh('Tính toán', 'Khối lượng mol của glucose (C₆H₁₂O₆) là bao nhiêu g/mol? (C = 12, H = 1, O = 16)', 180, 'M = 6·12 + 12·1 + 6·16 = 180.'),
    sh('Tính toán', 'Cho 5,6 gam Fe tác dụng hết với dung dịch HCl dư. Số mol khí H₂ thu được là bao nhiêu? (Fe = 56)', 0.1, 'Fe + 2HCl → FeCl₂ + H₂. n(H₂) = n(Fe) = 5,6/56 = 0,1 mol.', 0.001),
    sh('Tính toán', 'Trung hòa vừa đủ 0,2 mol NaOH bằng HCl. Khối lượng muối NaCl thu được là bao nhiêu gam? (Na = 23, Cl = 35,5)', 11.7, 'n(NaCl) = 0,2 mol ⇒ m = 0,2·58,5 = 11,7 g.', 0.01)
  ]});

  SETS.push({ id: 'thpt-sinh', level: 'thpt', subject: 'Sinh học', icon: '🧬', color: '--c-geo', minutes: 50, questions: [
    mc('Di truyền phân tử', 'Đơn phân cấu tạo nên phân tử DNA là:', ['Nucleotide', 'Amino acid', 'Glucose', 'Acid béo'], 0, 'DNA là polymer của các nucleotide (A, T, G, C).'),
    mc('Di truyền phân tử', 'Codon mở đầu trên mRNA là:', ['AUG', 'UAA', 'UAG', 'UGA'], 0, 'AUG mã hóa methionine và là tín hiệu mở đầu dịch mã.'),
    mc('Di truyền phân tử', 'Bộ ba nào sau đây là bộ ba kết thúc?', ['UAA', 'AUG', 'UGG', 'AAA'], 0, 'Ba bộ ba kết thúc: UAA, UAG, UGA.'),
    mc('Di truyền phân tử', 'Quá trình nhân đôi DNA diễn ra theo nguyên tắc:', ['Bổ sung và bán bảo toàn', 'Bổ sung và bảo toàn', 'Chỉ bán bảo toàn', 'Ngẫu nhiên'], 0, 'Mỗi DNA con có một mạch cũ và một mạch mới tổng hợp theo nguyên tắc bổ sung.'),
    mc('Đột biến NST', 'Người mắc hội chứng Down có ba nhiễm sắc thể số:', ['21', '13', '18', 'X'], 0, 'Hội chứng Down: thể ba nhiễm NST số 21.'),
    mc('Quy luật di truyền', 'Phép lai AaBb × AaBb (phân li độc lập, trội hoàn toàn) cho tỉ lệ kiểu hình:', ['9 : 3 : 3 : 1', '3 : 1', '1 : 1 : 1 : 1', '1 : 2 : 1'], 0, '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.'),
    mc('Di truyền quần thể', 'Quần thể có cấu trúc 0,36AA : 0,48Aa : 0,16aa. Tần số alen A là:', ['0,6', '0,4', '0,36', '0,84'], 0, 'p(A) = 0,36 + 0,48/2 = 0,6.'),
    mc('Tiến hóa', 'Nhân tố tiến hóa tạo ra nguồn biến dị sơ cấp là:', ['Đột biến', 'Chọn lọc tự nhiên', 'Giao phối không ngẫu nhiên', 'Các yếu tố ngẫu nhiên'], 0, 'Đột biến tạo alen mới — nguyên liệu sơ cấp của tiến hóa.'),
    mc('Công nghệ gen', 'Thể truyền thường dùng trong kĩ thuật chuyển gen ở vi khuẩn là:', ['Plasmid', 'Ribosome', 'Ti thể', 'Lục lạp'], 0, 'Plasmid là DNA vòng nhỏ, tự nhân đôi độc lập.'),
    mc('Chuyển hóa năng lượng', 'Pha sáng của quang hợp diễn ra ở:', ['Màng thylakoid', 'Chất nền lục lạp (stroma)', 'Ti thể', 'Tế bào chất'], 0, 'Pha sáng diễn ra trên màng thylakoid; pha tối (chu trình Calvin) ở stroma.'),
    mc('Chuyển hóa năng lượng', 'Hô hấp hiếu khí diễn ra chủ yếu ở bào quan:', ['Ti thể', 'Lục lạp', 'Ribosome', 'Bộ máy Golgi'], 0, 'Ti thể là “nhà máy năng lượng” của tế bào.'),
    mc('Sinh thái', 'Quan hệ giữa nấm và tảo trong địa y là quan hệ:', ['Cộng sinh', 'Kí sinh', 'Cạnh tranh', 'Hội sinh'], 0, 'Cả hai cùng có lợi và bắt buộc.'),
    mc('Di truyền người', 'Bệnh mù màu đỏ – xanh lục ở người do gen lặn nằm trên nhiễm sắc thể:', ['X', 'Y', 'Số 21', 'Số 1'], 0, 'Gen lặn trên X, không có alen trên Y ⇒ nam dễ mắc hơn nữ.'),
    tf('Di truyền quần thể', 'Một quần thể có cấu trúc di truyền 0,25AA : 0,5Aa : 0,25aa.', [
      ['Quần thể đang ở trạng thái cân bằng di truyền.', true],
      ['Tần số alen a bằng 0,5.', true],
      ['Nếu tự thụ phấn qua 1 thế hệ, tỉ lệ Aa còn 0,25.', true],
      ['Tự thụ phấn qua nhiều thế hệ làm tăng tỉ lệ dị hợp.', false]
    ], 'p = q = 0,5; p² = 0,25, 2pq = 0,5 ⇒ cân bằng. Tự thụ: Aa giảm một nửa mỗi thế hệ ⇒ 0,25; dị hợp giảm dần.'),
    tf('Di truyền phân tử', 'Về mã di truyền:', [
      ['Mã di truyền có tính thoái hóa.', true],
      ['Mã di truyền được đọc theo từng bộ ba.', true],
      ['Mỗi bộ ba mã hóa nhiều loại amino acid.', false],
      ['Mã di truyền gần như phổ biến cho mọi loài.', true]
    ], 'Mã di truyền có tính đặc hiệu: một bộ ba chỉ mã hóa một loại amino acid.'),
    sh('Di truyền phân tử', 'Một gen có 3000 nucleotide. Gen có bao nhiêu chu kì xoắn? (mỗi chu kì gồm 20 nucleotide)', 150, 'C = N/20 = 3000/20 = 150.'),
    sh('Quy luật di truyền', 'Cơ thể có kiểu gen AaBbDd (các gen phân li độc lập) giảm phân tạo tối đa bao nhiêu loại giao tử?', 8, '2ⁿ với n = 3 cặp dị hợp ⇒ 8 loại.')
  ]});

  SETS.push({ id: 'thpt-anh', level: 'thpt', subject: 'Tiếng Anh', icon: '🌐', color: '--c-lang', minutes: 50, questions: [
    mc('Ngữ âm', 'Chọn từ có phần VIẾT HOA được phát âm khác:', ['CHemistry', 'CHurch', 'CHicken', 'CHeese'], 0, '“chemistry” đọc /k/; còn lại đọc /tʃ/.'),
    mc('Trọng âm', 'Chọn từ có trọng âm chính khác các từ còn lại:', ['economy', 'ecology', 'biology', 'economic'], 3, '“economic” /ˌiːkəˈnɑːmɪk/ nhấn âm 3; các từ còn lại nhấn âm 2.'),
    mc('Câu điều kiện', 'Had I known about the problem, I ___ you.', ['would have helped', 'would help', 'will help', 'had helped'], 0, 'Đảo ngữ câu điều kiện loại 3: Had + S + V3, S + would have + V3.'),
    mc('Mệnh đề quan hệ', 'The project, ___ was completed last month, won an award.', ['which', 'that', 'who', 'what'], 0, 'Mệnh đề quan hệ không xác định (có dấu phẩy) không dùng “that”.'),
    mc('Đảo ngữ', 'Not until midnight ___ home.', ['did he come', 'he came', 'he did come', 'came he'], 0, 'Not until + thời gian + trợ động từ + S + V.'),
    mc('Giới từ', 'She is accustomed ___ working under pressure.', ['to', 'with', 'for', 'at'], 0, 'be accustomed to + V-ing.'),
    mc('So sánh kép', 'The more you practise, ___ you become.', ['the more confident', 'more confident', 'the most confident', 'the confident'], 0, 'Cấu trúc: The + so sánh hơn …, the + so sánh hơn ….'),
    mc('Giả định', 'It is essential that every student ___ the rules.', ['follow', 'follows', 'followed', 'will follow'], 0, 'Câu giả định: It is essential that + S + V (nguyên mẫu).'),
    mc('Collocation', 'We need to ___ action to protect the environment.', ['take', 'make', 'do', 'have'], 0, 'take action: hành động.'),
    mc('Từ vựng', 'Chọn từ GẦN NGHĨA với “deteriorate”:', ['worsen', 'improve', 'remain', 'develop'], 0, 'deteriorate = trở nên tệ hơn = worsen.'),
    mc('Từ vựng', 'Chọn từ TRÁI NGHĨA với “abundant”:', ['scarce', 'plentiful', 'rich', 'ample'], 0, 'abundant (dồi dào) ↔ scarce (khan hiếm).'),
    mc('Cụm động từ', 'The meeting was called ___ because of the storm.', ['off', 'up', 'out', 'in'], 0, 'call off: hủy bỏ.'),
    mc('Giao tiếp', '“Thanks a lot for your help.” – “___”', ['You’re welcome.', 'Yes, please.', 'I don’t think so.', 'Never mind.'], 0, 'Đáp lại lời cảm ơn.'),
    mc('Liên từ', 'Despite ___ hard, he failed the exam.', ['studying', 'he studied', 'study', 'of studying'], 0, 'Despite + V-ing / cụm danh từ.'),
    mc('Bị động đặc biệt', 'He is believed ___ the country last year.', ['to have left', 'to leave', 'leaving', 'left'], 0, 'Hành động xảy ra trước thời điểm “believe” ⇒ to have + V3.'),
    mc('Từ nối', 'She was exhausted; ___, she kept working.', ['nevertheless', 'therefore', 'moreover', 'otherwise'], 0, 'nevertheless = tuy nhiên (chỉ sự tương phản).'),
    tf('Đọc hiểu', 'Read the passage:\n“Artificial intelligence is increasingly used in schools. Some apps can track how long students study and suggest what to review next. Supporters say this makes learning more personal. However, critics worry about privacy, because these apps collect a lot of data about young users.”', [
      ['Some AI apps can suggest what students should review.', true],
      ['Everyone agrees that AI in schools has no risks.', false],
      ['Critics are concerned about privacy.', true],
      ['The passage says AI apps replace teachers completely.', false]
    ], 'Thông tin: “suggest what to review next”; “critics worry about privacy”. Đoạn văn không nói AI thay thế giáo viên, và có ý kiến phản đối ⇒ không phải “everyone agrees”.'),
    sh('Từ loại', 'Điền dạng đúng của từ: “The rapid ___ (develop) of technology has changed our lives.”', 'development', 'Sau “The rapid” (tính từ) cần danh từ: development.'),
    sh('Giới từ', 'Điền một từ: “He has worked for this company ___ 2020.”', 'since', 'since + mốc thời gian.')
  ]});

  SETS.push({ id: 'thpt-su', level: 'thpt', subject: 'Lịch sử', icon: '🏛️', color: '--c-circ', minutes: 50, questions: [
    mc('Thế giới', 'Tổ chức Liên hợp quốc chính thức được thành lập năm:', ['1945', '1919', '1939', '1950'], 0, 'Hiến chương Liên hợp quốc có hiệu lực ngày 24/10/1945.'),
    mc('Thế giới', 'Liên Xô tan rã vào năm:', ['1991', '1989', '1985', '1995'], 0, 'Tháng 12/1991.'),
    mc('Thế giới', 'Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập năm:', ['1967', '1975', '1995', '1957'], 0, 'Ngày 8/8/1967 tại Băng Cốc (Thái Lan).'),
    mc('Việt Nam 1919–1945', 'Hội Việt Nam Cách mạng Thanh niên được thành lập năm:', ['1925', '1930', '1920', '1941'], 0, 'Tháng 6/1925 tại Quảng Châu (Trung Quốc).'),
    mc('Việt Nam 1919–1945', 'Đảng Cộng sản Việt Nam được thành lập ngày:', ['3/2/1930', '19/5/1941', '2/9/1945', '19/8/1945'], 0, 'Hội nghị hợp nhất các tổ chức cộng sản đầu năm 1930.'),
    mc('Việt Nam 1919–1945', 'Cách mạng tháng Tám thành công vào năm:', ['1945', '1946', '1954', '1930'], 0, 'Tổng khởi nghĩa tháng 8/1945.'),
    mc('Kháng chiến chống Pháp', 'Chiến thắng Điện Biên Phủ diễn ra năm:', ['1954', '1950', '1945', '1975'], 0, 'Kết thúc ngày 7/5/1954.'),
    mc('Kháng chiến chống Pháp', 'Theo Hiệp định Giơnevơ (1954), giới tuyến quân sự tạm thời ở Việt Nam là:', ['Vĩ tuyến 17', 'Vĩ tuyến 16', 'Vĩ tuyến 38', 'Sông Hồng'], 0, 'Vĩ tuyến 17 (sông Bến Hải).'),
    mc('Kháng chiến chống Mỹ', 'Miền Nam hoàn toàn giải phóng, đất nước thống nhất vào ngày:', ['30/4/1975', '2/9/1975', '27/1/1973', '7/5/1954'], 0, 'Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975.'),
    mc('Đổi mới', 'Đường lối Đổi mới đất nước được đề ra tại Đại hội Đảng lần thứ:', ['VI (1986)', 'V (1982)', 'VII (1991)', 'IV (1976)'], 0, 'Đại hội VI tháng 12/1986.'),
    mc('Hội nhập', 'Việt Nam gia nhập ASEAN năm:', ['1995', '1967', '2000', '1986'], 0, 'Ngày 28/7/1995 Việt Nam trở thành thành viên thứ 7.'),
    mc('Hội nhập', 'Việt Nam trở thành thành viên Tổ chức Thương mại Thế giới (WTO) năm:', ['2007', '1995', '2001', '2015'], 0, 'Chính thức là thành viên thứ 150 ngày 11/1/2007.'),
    tf('Cách mạng tháng Tám', 'Về Cách mạng tháng Tám năm 1945:', [
      ['Tổng khởi nghĩa diễn ra khi Nhật đầu hàng Đồng minh.', true],
      ['Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.', true],
      ['Khởi nghĩa giành chính quyền ở Hà Nội thắng lợi ngày 19/8/1945.', true],
      ['Cách mạng tháng Tám thành công năm 1954.', false]
    ], 'Thời cơ: Nhật đầu hàng (15/8/1945). Hà Nội 19/8, Huế 23/8, Sài Gòn 25/8. Ngày 2/9/1945 nước Việt Nam Dân chủ Cộng hòa ra đời.'),
    tf('ASEAN', 'Về ASEAN:', [
      ['ASEAN được thành lập năm 1967 tại Băng Cốc.', true],
      ['Việt Nam là một trong những nước sáng lập ASEAN.', false],
      ['Việt Nam gia nhập ASEAN năm 1995.', true],
      ['Ban Thư ký ASEAN đặt trụ sở tại Jakarta (Indonesia).', true]
    ], '5 nước sáng lập: Indonesia, Malaysia, Philippines, Singapore, Thái Lan. Việt Nam gia nhập 1995.')
  ]});

  window.LV_EXAM = {
    levels: {
      ts10: { name: 'Thi vào lớp 10', desc: 'Kiến thức THCS · cấu trúc đề tuyển sinh' },
      thpt: { name: 'THPT & Đại học', desc: 'Cấu trúc đề tốt nghiệp THPT từ 2025' }
    },
    sets: SETS
  };
})();
