/* Khóa học Hóa học & Sinh học */
window.LV_SC = window.LV_SC || [];
window.LV_SC.push(
/* ======================= HÓA HỌC ======================= */
{
  id: 'chem-atom', subj: 'chem', icon: '⚛️', name: 'Nguyên tử, bảng tuần hoàn & liên kết', lv: 'Lớp 7 – 10', diff: 2,
  desc: 'Proton, nơtron, electron; cấu hình electron; quy luật bảng tuần hoàn; liên kết ion và cộng hóa trị.',
  lessons: [
    { n: 'Cấu tạo nguyên tử', i: '⚛️', sim: 'atom', labTip: 'Kéo proton, nơtron, electron vào nguyên tử; thử chế độ thử thách “Xây nguyên tử”.',
      th: [
        ['⚛️', 'Ba loại hạt', '- **Proton (p)**: điện tích +1, trong hạt nhân\n- **Nơtron (n)**: không mang điện, trong hạt nhân\n- **Electron (e)**: điện tích −1, chuyển động quanh hạt nhân'],
        ['🔢', 'Số hiệu & số khối', '» Z = số p = số e (nguyên tử trung hòa)\n» A = Z + N\nKí hiệu ²³₁₁Na: Z = 11, A = 23 → N = 12.'],
        ['🧪', 'Đồng vị', 'Cùng số proton, **khác số nơtron**: ¹²C, ¹³C, ¹⁴C.'],
        ['🔋', 'Ion', 'Mất electron → ion **dương** (Na⁺); nhận electron → ion **âm** (Cl⁻).']
      ],
      q: [
        { q: 'Nguyên tử có 17 proton và 18 nơtron. Số khối A = ?', n: 35 },
        { q: 'Nguyên tử ⁵⁶₂₆Fe có bao nhiêu nơtron?', n: 30 },
        { q: 'Ion Mg²⁺ (Z = 12) có bao nhiêu electron?', n: 10 },
        { q: 'Hạt nào **không** mang điện?', o: ['Nơtron', 'Proton', 'Electron', 'Ion'], a: 0 }
      ] },
    { n: 'Cấu hình electron & bảng tuần hoàn', i: '🗂️', mod: 'chemistry', labTip: 'Mở Bảng tuần hoàn, bấm vào Na, Mg, Cl để xem mô hình Bohr và số electron lớp ngoài cùng.',
      th: [
        ['🧅', 'Các lớp electron', 'Lớp 1 tối đa 2e, lớp 2 tối đa 8e, lớp 3 tối đa 18e.\nThứ tự phân lớp: **1s 2s 2p 3s 3p 4s 3d 4p…**'],
        ['📍', 'Vị trí trong bảng', '- **Số thứ tự ô** = Z\n- **Chu kì** = số lớp electron\n- **Nhóm A** = số electron lớp ngoài cùng'],
        ['📈', 'Quy luật biến đổi', 'Trong một chu kì (trái → phải): tính kim loại **giảm**, phi kim **tăng**, bán kính **giảm**.\nTrong một nhóm A (trên → dưới): tính kim loại **tăng**, bán kính **tăng**.'],
        ['⭐', 'Nhóm đặc biệt', 'IA: kim loại kiềm (Na, K) — rất hoạt động. VIIA: halogen (F, Cl). VIIIA: khí hiếm (He, Ne) — rất bền.']
      ],
      q: [
        { q: 'Nguyên tố có Z = 11 thuộc chu kì mấy?', n: 3, e: 'Cấu hình 2, 8, 1 → 3 lớp electron.' },
        { q: 'Nguyên tố có Z = 17 có bao nhiêu electron lớp ngoài cùng?', n: 7 },
        { q: 'Kim loại nào mạnh nhất trong các nguyên tố sau?', o: ['K', 'Na', 'Mg', 'Al'], a: 0, e: 'K ở dưới Na trong nhóm IA.' },
        { q: 'Trong một chu kì, bán kính nguyên tử tăng dần từ trái sang phải.', tf: false }
      ] },
    { n: 'Liên kết hóa học', i: '🔗',
      th: [
        ['🎯', 'Quy tắc bát tử', 'Nguyên tử có xu hướng đạt **8 electron lớp ngoài cùng** (như khí hiếm) bằng cách cho, nhận hoặc góp chung electron.'],
        ['⚡', 'Liên kết ion', 'Kim loại **cho** e, phi kim **nhận** e → lực hút tĩnh điện giữa ion trái dấu.\nVí dụ: NaCl (muối ăn).'],
        ['🤝', 'Liên kết cộng hóa trị', 'Các phi kim **góp chung** cặp electron: H₂, O₂ (liên kết đôi), N₂ (liên kết ba), H₂O, CO₂.\nCó cực nếu hai nguyên tử khác nhau về độ âm điện.']
      ],
      q: [
        { q: 'Liên kết trong phân tử NaCl là', o: ['liên kết ion', 'cộng hóa trị không cực', 'cộng hóa trị có cực', 'liên kết kim loại'], a: 0 },
        { q: 'Phân tử N₂ có liên kết', o: ['ba', 'đơn', 'đôi', 'ion'], a: 0 },
        { q: 'Trong phân tử H₂O có bao nhiêu liên kết cộng hóa trị đơn?', n: 2 }
      ] }
  ]
},
{
  id: 'chem-mol', subj: 'chem', icon: '⚖️', name: 'Phương trình hóa học & mol', lv: 'Lớp 8 – 9', diff: 3,
  desc: 'Cân bằng phương trình, khái niệm mol, khối lượng mol, thể tích khí, nồng độ dung dịch và bài toán tính theo PTHH.',
  lessons: [
    { n: 'Cân bằng phương trình hóa học', i: '⚖️', sim: 'balance', labTip: 'Cân bằng các phương trình trong mô phỏng — chiếc cân sẽ thăng bằng khi số nguyên tử hai vế bằng nhau.',
      th: [
        ['⚖️', 'Định luật bảo toàn khối lượng', 'Tổng khối lượng chất tham gia = tổng khối lượng sản phẩm. Số nguyên tử mỗi nguyên tố ở hai vế **bằng nhau**.'],
        ['🔢', 'Cách cân bằng', 'Chỉ thêm **hệ số** phía trước công thức, **không sửa chỉ số**.\n» 2H₂ + O₂ → 2H₂O'],
        ['💡', 'Mẹo', 'Cân bằng nguyên tố xuất hiện ít nhất trước; O và H để sau cùng; dùng “chẵn hóa” khi gặp O₂.\n» 4Al + 3O₂ → 2Al₂O₃']
      ],
      q: [
        { q: 'Hệ số của O₂ khi cân bằng: CH₄ + ?O₂ → CO₂ + 2H₂O', n: 2 },
        { q: 'Cân bằng: ?Fe + 3Cl₂ → 2FeCl₃. Hệ số của Fe là?', n: 2 },
        { q: 'Khi cân bằng phương trình, ta được phép đổi chỉ số trong công thức hóa học.', tf: false },
        { q: 'Tổng hệ số (tối giản) của phương trình Al + O₂ → Al₂O₃ là?', n: 9, e: '4 + 3 + 2 = 9.' }
      ] },
    { n: 'Mol, khối lượng mol & thể tích khí', i: '🧮',
      th: [
        ['🧮', 'Mol', '1 mol chứa **6,022·10²³** hạt (số Avogadro).'],
        ['⚖️', 'Khối lượng mol M', 'Khối lượng của 1 mol chất (g/mol), bằng nguyên tử khối/phân tử khối.\n» n = m / M\nM(H₂O) = 2·1 + 16 = 18 g/mol.'],
        ['🎈', 'Thể tích khí', 'Ở điều kiện chuẩn (25 °C, 1 bar): 1 mol khí ≈ **24,79 L**.\n(Sách cũ dùng đktc 0 °C, 1 atm: 22,4 L.)\n» n = V / 24,79'],
        ['📌', 'Nguyên tử khối hay dùng', 'H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35,5, Fe = 56, Cu = 64.']
      ],
      q: [
        { q: 'Khối lượng mol của CO₂ là bao nhiêu g/mol?', n: 44 },
        { q: '9 g nước tương ứng bao nhiêu mol?', n: 0.5, u: 'mol' },
        { q: '0,2 mol NaOH có khối lượng bao nhiêu gam?', n: 8, u: 'g' },
        { q: 'Ở đktc (22,4 L/mol), 11,2 L khí O₂ là bao nhiêu mol?', n: 0.5, u: 'mol' }
      ] },
    { n: 'Tính theo phương trình hóa học', i: '📝',
      th: [
        ['📝', 'Bốn bước', '1. Viết và cân bằng PTHH\n2. Đổi dữ kiện ra **số mol**\n3. Dựa vào **tỉ lệ hệ số** suy ra số mol chất cần tìm\n4. Đổi về khối lượng/thể tích theo yêu cầu'],
        ['🔥', 'Ví dụ', 'Đốt 2,4 g Mg: 2Mg + O₂ → 2MgO\nn(Mg) = 2,4/24 = 0,1 mol → n(MgO) = 0,1 mol → m = 0,1·40 = **4 g**.'],
        ['⚠️', 'Chất dư', 'Nếu cho số mol cả hai chất phản ứng, so sánh tỉ lệ n/hệ số; chất có tỉ lệ nhỏ hơn hết trước — **tính theo chất hết**.']
      ],
      q: [
        { q: 'Cho 5,6 g Fe tác dụng hết với HCl: Fe + 2HCl → FeCl₂ + H₂. Số mol H₂ sinh ra?', n: 0.1, u: 'mol' },
        { q: 'Đốt cháy 3,2 g S: S + O₂ → SO₂. Khối lượng SO₂ thu được (g)?', n: 6.4, u: 'g' },
        { q: 'Phân hủy 0,2 mol KClO₃: 2KClO₃ → 2KCl + 3O₂. Số mol O₂ thu được?', n: 0.3, u: 'mol' }
      ] },
    { n: 'Dung dịch & nồng độ', i: '🧴',
      th: [
        ['🧴', 'Dung dịch', 'Dung dịch = **chất tan** + **dung môi** (thường là nước).'],
        ['💯', 'Nồng độ phần trăm', '» C% = m_chất tan / m_dung dịch × 100%\nm_dd = m_chất tan + m_dung môi.'],
        ['🧪', 'Nồng độ mol', '» C_M = n / V   (mol/L, V tính bằng lít)'],
        ['💧', 'Pha loãng', 'Số mol chất tan không đổi: C₁V₁ = C₂V₂.']
      ],
      q: [
        { q: 'Hòa tan 20 g muối vào 80 g nước. C% của dung dịch?', n: 20, u: '%' },
        { q: '0,5 mol NaCl trong 250 mL dung dịch. Nồng độ mol (M)?', n: 2, u: 'M' },
        { q: 'Pha loãng 100 mL dung dịch 2M thành 500 mL. Nồng độ mới (M)?', n: 0.4, u: 'M' }
      ] }
  ]
},
{
  id: 'chem-acid', subj: 'chem', icon: '🧪', name: 'Axit, bazơ, muối & pH', lv: 'Lớp 9 – 11', diff: 3,
  desc: 'Tính chất axit – bazơ, thang pH, phản ứng trung hòa, muối và dãy hoạt động hóa học của kim loại.',
  lessons: [
    { n: 'Axit & bazơ', i: '🍋',
      th: [
        ['🍋', 'Axit', 'Phân tử có nguyên tử H liên kết với gốc axit: HCl, H₂SO₄, HNO₃. Làm **quỳ tím hóa đỏ**, vị chua.\nTác dụng với kim loại (trước H) sinh khí H₂: Zn + 2HCl → ZnCl₂ + H₂↑'],
        ['🧼', 'Bazơ', 'Gồm kim loại và nhóm OH: NaOH, Ca(OH)₂. Bazơ tan (kiềm) làm **quỳ tím hóa xanh**, **phenolphtalein hóa hồng**.'],
        ['🤝', 'Phản ứng trung hòa', '» Axit + Bazơ → Muối + Nước\n» HCl + NaOH → NaCl + H₂O']
      ],
      q: [
        { q: 'Nhỏ dung dịch NaOH vào quỳ tím, quỳ chuyển màu gì?', o: ['Xanh', 'Đỏ', 'Không đổi', 'Hồng'], a: 0 },
        { q: 'Kim loại nào **không** tác dụng với dung dịch HCl?', o: ['Cu', 'Zn', 'Fe', 'Mg'], a: 0, e: 'Cu đứng sau H trong dãy hoạt động hóa học.' },
        { q: 'Để trung hòa 0,1 mol H₂SO₄ cần bao nhiêu mol NaOH?', n: 0.2, u: 'mol' },
        { q: 'Phenolphtalein chuyển hồng trong dung dịch axit.', tf: false }
      ] },
    { n: 'Thang pH', i: '🌈', sim: 'ph', labTip: 'Thêm nước vào dung dịch và quan sát pH tiến dần về 7.',
      th: [
        ['🌈', 'Ý nghĩa pH', '- pH < 7: môi trường **axit**\n- pH = 7: **trung tính** (nước nguyên chất)\n- pH > 7: môi trường **bazơ**'],
        ['🧮', 'Công thức', '» pH = −log[H⁺]\n[H⁺] = 10⁻³ M → pH = 3. Mỗi đơn vị pH chênh nhau **10 lần** nồng độ H⁺.'],
        ['🍽️', 'pH quanh ta', 'Dịch vị dạ dày ≈ 1,5–3,5; nước chanh ≈ 2; nước mưa ≈ 5,6; máu ≈ 7,4; xà phòng ≈ 9–10.']
      ],
      q: [
        { q: 'Dung dịch có [H⁺] = 10⁻⁴ M có pH bằng bao nhiêu?', n: 4 },
        { q: 'Dung dịch pH = 12 có môi trường', o: ['bazơ', 'axit', 'trung tính', 'không xác định'], a: 0 },
        { q: 'Dung dịch pH = 2 có nồng độ H⁺ gấp bao nhiêu lần dung dịch pH = 4?', n: 100 },
        { q: 'Máu người có pH khoảng 7,4 — hơi kiềm.', tf: true }
      ] },
    { n: 'Muối & dãy hoạt động của kim loại', i: '🧂',
      th: [
        ['🧂', 'Muối', 'Gồm kim loại (hoặc NH₄⁺) liên kết với gốc axit: NaCl, CaCO₃, CuSO₄.'],
        ['📜', 'Dãy hoạt động hóa học', '» K Na Ba Ca Mg Al Zn Fe Ni Sn Pb H Cu Hg Ag Pt Au\nMẹo: “**Khi Nào Bạn Cần May Áo Záp Sắt Nhớ Sang Phố Hỏi Cửa Hàng Á Phi Âu**”.'],
        ['🔄', 'Kim loại đẩy kim loại', 'Kim loại đứng trước (trừ K, Na, Ba, Ca) đẩy kim loại đứng sau ra khỏi dung dịch muối:\n» Fe + CuSO₄ → FeSO₄ + Cu'],
        ['🫧', 'Phản ứng trao đổi', 'Xảy ra khi tạo **kết tủa**, **khí** hoặc **nước**:\n» BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl']
      ],
      q: [
        { q: 'Ngâm đinh sắt trong dung dịch CuSO₄, hiện tượng là', o: ['Có lớp đồng đỏ bám trên đinh', 'Có khí thoát ra', 'Không hiện tượng', 'Dung dịch hóa hồng'], a: 0 },
        { q: 'Kim loại nào đẩy được Ag ra khỏi dung dịch AgNO₃?', o: ['Cu', 'Au', 'Pt', 'Ag'], a: 0 },
        { q: 'BaSO₄ là chất kết tủa màu trắng.', tf: true }
      ] }
  ]
},
{
  id: 'chem-org', subj: 'chem', icon: '🛢️', name: 'Hóa hữu cơ nhập môn', lv: 'Lớp 9 – 11', diff: 3,
  desc: 'Hiđrocacbon (metan, etilen, axetilen, benzen), ancol etylic, axit axetic, chất béo và polime.',
  lessons: [
    { n: 'Hiđrocacbon', i: '🔥',
      th: [
        ['🔥', 'Metan CH₄ (ankan)', 'Chỉ có liên kết **đơn**. Thành phần chính khí thiên nhiên, khí biogas. Phản ứng thế với Cl₂ khi chiếu sáng.\n» CH₄ + 2O₂ → CO₂ + 2H₂O'],
        ['🍌', 'Etilen C₂H₄ (anken)', 'Có **một liên kết đôi** C=C. Làm **mất màu dung dịch brom**. Kích thích trái cây mau chín; trùng hợp tạo PE.'],
        ['🔦', 'Axetilen C₂H₂ (ankin)', 'Có **liên kết ba**. Đèn xì oxi – axetilen hàn cắt kim loại.'],
        ['💍', 'Benzen C₆H₆', 'Vòng 6 cạnh bền vững, khó cộng, dễ thế; là dung môi quan trọng (độc).']
      ],
      q: [
        { q: 'Chất nào làm mất màu dung dịch brom?', o: ['C₂H₄', 'CH₄', 'C₂H₆', 'CO₂'], a: 0 },
        { q: 'Đốt cháy hoàn toàn 1 mol CH₄ cần bao nhiêu mol O₂?', n: 2 },
        { q: 'Khí thiên nhiên có thành phần chính là', o: ['metan', 'etilen', 'axetilen', 'benzen'], a: 0 }
      ] },
    { n: 'Ancol etylic & axit axetic', i: '🍶',
      th: [
        ['🍶', 'Ancol etylic C₂H₅OH', 'Chất lỏng, tan vô hạn trong nước. **Độ rượu** = số mL ancol trong 100 mL hỗn hợp.\nĐiều chế từ tinh bột/đường bằng lên men.'],
        ['🥗', 'Axit axetic CH₃COOH', 'Giấm ăn chứa 2–5% axit axetic. Có đầy đủ tính chất của axit (làm quỳ hóa đỏ, tác dụng bazơ…).'],
        ['🍓', 'Phản ứng este hóa', '» CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O\n(xúc tác H₂SO₄ đặc, đun nóng). Este etyl axetat có mùi thơm trái cây.']
      ],
      q: [
        { q: 'Trong 500 mL rượu 40° có bao nhiêu mL ancol etylic?', n: 200, u: 'mL' },
        { q: 'Giấm ăn là dung dịch loãng của', o: ['axit axetic', 'axit clohiđric', 'ancol etylic', 'axit sunfuric'], a: 0 },
        { q: 'Phản ứng este hóa là phản ứng thuận nghịch.', tf: true }
      ] },
    { n: 'Polime & vật liệu', i: '🧵',
      th: [
        ['🧵', 'Polime', 'Phân tử rất lớn do nhiều **mắt xích** liên kết. Ví dụ: tinh bột, xenlulozơ, protein (tự nhiên); PE, PVC, nilon (tổng hợp).'],
        ['🧪', 'Phản ứng trùng hợp', '» n CH₂=CH₂ → (–CH₂–CH₂–)ₙ  (polietilen, PE)'],
        ['♻️', 'Vấn đề môi trường', 'Nhựa phân hủy rất chậm (hàng trăm năm). Hạn chế đồ nhựa dùng một lần, phân loại rác tái chế.']
      ],
      q: [
        { q: 'Polime nào là polime **thiên nhiên**?', o: ['Xenlulozơ', 'PVC', 'PE', 'Nilon-6,6'], a: 0 },
        { q: 'Trùng hợp etilen tạo ra', o: ['polietilen (PE)', 'PVC', 'cao su buna', 'tinh bột'], a: 0 },
        { q: 'Túi nilon phân hủy hoàn toàn trong vài tuần.', tf: false }
      ] },
    { n: 'An toàn hóa chất & sơ cứu', i: '🩹', cb: ['hcl', 'skin'], labTip: 'Đóng vai người sơ cứu: HCl dính vào tay, khí clo, khí CO, rượu giả có methanol… Chọn đúng việc cần làm ngay.',
      th: [
        ['🧪', 'Axit, bazơ chạm vào da', 'Axit mạnh làm **đông tụ prôtêin** tế bào; bazơ mạnh **xà phòng hóa chất béo**, hóa lỏng mô và thấm sâu hơn. H₂SO₄ đặc còn **háo nước**, than hóa mô.\nSơ cứu: **rửa ngay dưới vòi nước sạch 15–20 phút**, cởi bỏ quần áo dính hóa chất, KHÔNG dùng chất trung hòa, KHÔNG bôi kem đánh răng.'],
        ['☁️', 'Hít phải khí độc', 'Khí clo gặp nước trên niêm mạc tạo HCl và HClO phá hủy đường thở, có thể gây **phù phổi muộn**. Clo nặng hơn không khí → thoát lên **chỗ cao**.\nKhông bao giờ **trộn nước Javel với chất tẩy rửa có axit**.'],
        ['🔥', 'Khí CO — sát thủ thầm lặng', 'CO không màu, không mùi, gắn với hemoglobin mạnh hơn O₂ khoảng 200–250 lần. Không đốt than sưởi trong phòng kín, không nổ máy xe trong gara đóng cửa.'],
        ['🍶', 'Rượu giả chứa methanol', 'Methanol chuyển thành axit fomic phá hủy dây thần kinh thị giác. Triệu chứng muộn 12–24 giờ. Chỉ dùng đồ uống rõ nguồn gốc; người dưới 18 tuổi không uống rượu bia.'],
        ['🌡️', 'Nhiệt kế thủy ngân vỡ', 'Mở cửa, cho mọi người ra ngoài, **rắc bột lưu huỳnh** (Hg + S → HgS), gom bằng giấy cứng vào lọ kín. Không dùng máy hút bụi.']
      ],
      q: [
        { q: 'Bị HCl bắn vào tay, việc cần làm NGAY là', o: ['Rửa dưới vòi nước sạch chảy liên tục 15–20 phút', 'Bôi dung dịch NaOH để trung hòa', 'Bôi kem đánh răng', 'Lau khô rồi để yên'], a: 0 },
        { q: 'Khi có rò rỉ khí clo, nên thoát ra theo hướng nào?', o: ['Lên chỗ cao, ngược chiều gió', 'Xuống tầng hầm', 'Cúi sát mặt đất tại chỗ', 'Đứng yên chờ hết khí'], a: 0, e: 'Cl₂ (M = 71) nặng hơn không khí (M ≈ 29).' },
        { q: 'Vì sao khí CO gây ngạt?', o: ['CO gắn chặt với hemoglobin, hồng cầu không chở được O₂', 'CO làm phổi bị bỏng', 'CO có mùi rất khó chịu', 'CO làm tim ngừng đập ngay lập tức'], a: 0 },
        { q: 'Nuốt phải chất ăn mòn thì nên móc họng gây nôn.', tf: false, e: 'Nôn ra làm bỏng thực quản lần thứ hai và dễ sặc vào phổi.' },
        { q: 'Phương trình nào giải thích tác hại của clo trên niêm mạc ẩm?', o: ['Cl₂ + H₂O ⇌ HCl + HClO', 'Cl₂ + O₂ → Cl₂O₂', 'Cl₂ → 2Cl⁻', 'Cl₂ + H₂ → 2HCl'], a: 0 }
      ] }
  ]
},

/* ======================= SINH HỌC ======================= */
{
  id: 'bio-cell', subj: 'bio', icon: '🦠', name: 'Tế bào & sự sống', lv: 'Lớp 6 – 10', diff: 2,
  desc: 'Cấu trúc tế bào, bào quan, phân bào nguyên phân – giảm phân, quang hợp và hô hấp tế bào.',
  lessons: [
    { n: 'Cấu trúc tế bào', i: '🦠', mod: 'biology', labTip: 'Vào Phòng Sinh học, bấm vào từng bào quan trong tế bào để xem chức năng.',
      th: [
        ['🦠', 'Tế bào là đơn vị sự sống', 'Mọi sinh vật đều cấu tạo từ tế bào. **Nhân sơ** (vi khuẩn): chưa có nhân hoàn chỉnh. **Nhân thực** (động, thực vật, nấm): có màng nhân.'],
        ['🏭', 'Các bào quan chính', '- **Nhân**: chứa ADN, điều khiển hoạt động\n- **Ti thể**: “nhà máy năng lượng”, hô hấp tạo ATP\n- **Ribôxôm**: tổng hợp protein\n- **Màng sinh chất**: kiểm soát chất ra vào'],
        ['🌿', 'Tế bào thực vật khác gì?', 'Có thêm **thành xenlulozơ**, **lục lạp** (quang hợp) và **không bào** lớn.']
      ],
      q: [
        { q: 'Bào quan nào là nơi diễn ra quang hợp?', o: ['Lục lạp', 'Ti thể', 'Ribôxôm', 'Nhân'], a: 0 },
        { q: 'Bào quan tổng hợp protein là', o: ['Ribôxôm', 'Lục lạp', 'Không bào', 'Thành tế bào'], a: 0 },
        { q: 'Vi khuẩn là sinh vật nhân sơ.', tf: true },
        { q: 'Tế bào động vật có thành xenlulozơ.', tf: false }
      ] },
    { n: 'Nguyên phân & giảm phân', i: '🧫',
      th: [
        ['🧫', 'Nguyên phân', 'Từ 1 tế bào (2n) tạo **2 tế bào con 2n** giống hệt mẹ. Giúp cơ thể **lớn lên** và **thay thế tế bào**.\nCác kì: đầu → giữa → sau → cuối.'],
        ['🧬', 'Giảm phân', 'Xảy ra ở tế bào sinh dục: 1 tế bào 2n → **4 tế bào n**. Gồm 2 lần phân bào liên tiếp, NST chỉ nhân đôi **một lần**.'],
        ['🎲', 'Ý nghĩa', 'Giảm phân + thụ tinh duy trì bộ NST đặc trưng của loài và tạo **biến dị tổ hợp**.'],
        ['🔢', 'Công thức', 'Một tế bào nguyên phân k lần liên tiếp tạo **2ᵏ** tế bào con.']
      ],
      q: [
        { q: 'Một tế bào nguyên phân liên tiếp 4 lần tạo bao nhiêu tế bào con?', n: 16 },
        { q: 'Người có 2n = 46. Tinh trùng bình thường có bao nhiêu NST?', n: 23 },
        { q: 'Kết quả của giảm phân từ 1 tế bào mẹ là', o: ['4 tế bào con có n NST', '2 tế bào con 2n', '4 tế bào con 2n', '2 tế bào con n'], a: 0 },
        { q: 'Ở kì giữa nguyên phân, các NST kép xếp thành một hàng trên mặt phẳng xích đạo.', tf: true }
      ] },
    { n: 'Quang hợp & hô hấp tế bào', i: '☀️',
      th: [
        ['☀️', 'Quang hợp', '» 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂  (ánh sáng, diệp lục)\nChuyển **quang năng → hóa năng**, diễn ra ở lục lạp.'],
        ['🔥', 'Hô hấp tế bào', '» C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + năng lượng (ATP)\nDiễn ra chủ yếu ở **ti thể**, ở mọi tế bào sống, cả ngày lẫn đêm.'],
        ['🔄', 'Mối quan hệ', 'Sản phẩm của quá trình này là nguyên liệu của quá trình kia — hai quá trình **ngược chiều** nhưng gắn bó.']
      ],
      q: [
        { q: 'Khí thải ra trong quang hợp là', o: ['O₂', 'CO₂', 'N₂', 'H₂'], a: 0 },
        { q: 'Hô hấp tế bào diễn ra chủ yếu ở bào quan nào?', o: ['Ti thể', 'Lục lạp', 'Không bào', 'Nhân'], a: 0 },
        { q: 'Cây xanh chỉ hô hấp vào ban đêm.', tf: false, e: 'Cây hô hấp liên tục; ban ngày quang hợp mạnh hơn nên che lấp hô hấp.' },
        { q: 'Theo phương trình quang hợp, tạo 1 phân tử glucozơ cần bao nhiêu phân tử CO₂?', n: 6 }
      ] }
  ]
},
{
  id: 'bio-gen', subj: 'bio', icon: '🧬', name: 'Di truyền học', lv: 'Lớp 9 – 12 · THPT QG', diff: 4,
  desc: 'ADN – ARN – protein, quy luật Menđen, di truyền liên kết giới tính và đột biến.',
  lessons: [
    { n: 'ADN, ARN & protein', i: '🧬', mod: 'biology', labTip: 'Dùng công cụ ADN trong Phòng Sinh học: nhập một mạch, xem mạch bổ sung, mARN và chuỗi axit amin.',
      th: [
        ['🧬', 'Cấu trúc ADN', 'Chuỗi xoắn kép gồm 4 loại nuclêôtit **A, T, G, X**. Nguyên tắc bổ sung: **A – T** (2 liên kết H), **G – X** (3 liên kết H).'],
        ['🔢', 'Công thức', '» N = 2A + 2G;   A = T, G = X\n» L = N/2 × 3,4 Å\n» Số liên kết H = 2A + 3G'],
        ['📜', 'Phiên mã & dịch mã', 'ADN → (phiên mã) → **mARN** (A–U, T–A, G–X, X–G) → (dịch mã ở ribôxôm) → **protein**.\nCứ 3 nuclêôtit trên mARN = 1 **côđon** mã hóa 1 axit amin.']
      ],
      q: [
        { q: 'Mạch ADN 5\'…ATG XAT…3\'. Mạch bổ sung là', o: ['TAX GTA', 'UAX GUA', 'ATG XAT', 'GXA TGX'], a: 0 },
        { q: 'Gen có A = 600, G = 900. Tổng số nuclêôtit N = ?', n: 3000 },
        { q: 'Gen có A = 600, G = 900. Số liên kết hiđrô = ?', n: 3900 },
        { q: 'mARN chứa bazơ T (timin).', tf: false, e: 'ARN dùng U thay cho T.' }
      ] },
    { n: 'Quy luật Menđen', i: '🌸', bio: 'gen2', labTip: 'Thử các dạng: trội hoàn toàn, hai cặp gen 9 : 3 : 3 : 1 và bấm “Cho sinh 200 con ngẫu nhiên”.',
      th: [
        ['🌸', 'Lai một cặp tính trạng', 'P thuần chủng: AA (hoa đỏ) × aa (hoa trắng) → F₁ 100% Aa (đỏ).\nF₁ × F₁ → F₂: **1AA : 2Aa : 1aa**, kiểu hình **3 đỏ : 1 trắng**.'],
        ['🔍', 'Lai phân tích', 'Lai cá thể trội với cá thể **lặn** (aa) để biết nó thuần chủng (AA) hay không (Aa).'],
        ['🌱', 'Lai hai cặp tính trạng', 'AaBb × AaBb → F₂ kiểu hình **9 : 3 : 3 : 1** (khi các gen phân li độc lập).'],
        ['🧮', 'Mẹo tính', 'Cơ thể có n cặp gen dị hợp tạo **2ⁿ** loại giao tử.']
      ],
      q: [
        { q: 'Aa × Aa cho tỉ lệ kiểu gen aa là bao nhiêu? (số thập phân)', n: 0.25 },
        { q: 'Aa × aa cho tỉ lệ kiểu hình trội là bao nhiêu %?', n: 50, u: '%' },
        { q: 'Cơ thể AaBbDd tạo bao nhiêu loại giao tử?', n: 8 },
        { q: 'AaBb × AaBb, tỉ lệ kiểu hình mang hai tính trạng lặn (aabb) là', o: ['1/16', '3/16', '9/16', '1/4'], a: 0 }
      ] },
    { n: 'NST giới tính & đột biến', i: '👫', bio: 'gen2', labTip: 'Chọn dạng “Di truyền liên kết giới tính”, cho mẹ XᴬXᵃ × bố XᴬY.',
      th: [
        ['👫', 'Xác định giới tính ở người', 'Nữ **XX**, nam **XY**. Con trai nhận Y từ bố; tỉ lệ sinh con trai : gái ≈ 1 : 1.'],
        ['🩸', 'Di truyền liên kết với X', 'Bệnh mù màu, máu khó đông do gen lặn trên X → gặp ở **nam** nhiều hơn nữ.'],
        ['⚡', 'Đột biến gen', 'Biến đổi cấu trúc gen: mất, thêm, thay thế một cặp nuclêôtit.'],
        ['🧩', 'Đột biến NST', '- Cấu trúc: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn\n- Số lượng: thể ba (2n + 1, ví dụ **Đao**: 3 NST số 21), thể một, đa bội']
      ],
      q: [
        { q: 'Người mắc hội chứng Đao có bao nhiêu NST số 21?', n: 3 },
        { q: 'Bố bình thường, mẹ mang gen mù màu (XᴬXᵃ). Xác suất sinh con trai bị mù màu (trong số con trai)?', n: 0.5 },
        { q: 'Giới tính của con do NST nào từ người bố quyết định?', o: ['X hoặc Y trong tinh trùng', 'X của trứng', 'NST số 21', 'Ti thể'], a: 0 },
        { q: 'Bệnh máu khó đông gặp ở nam nhiều hơn nữ.', tf: true }
      ] }
  ]
},
{
  id: 'bio-human', subj: 'bio', icon: '🫀', name: 'Cơ thể người & sức khỏe', lv: 'Lớp 8', diff: 2,
  desc: 'Hệ tuần hoàn, hô hấp, tiêu hóa, thần kinh – giác quan và cách giữ gìn sức khỏe.',
  lessons: [
    { n: 'Hệ tuần hoàn', i: '🫀', bio: 'circ', labTip: 'Chọn “Nghỉ ngơi” rồi “Chạy bộ” để so sánh nhịp tim, lưu lượng tim và tốc độ máu chảy.',
      th: [
        ['🫀', 'Tim 4 ngăn', 'Hai **tâm nhĩ** (trên) nhận máu, hai **tâm thất** (dưới) bơm máu đi. Van tim giúp máu chảy **một chiều**.'],
        ['🔄', 'Hai vòng tuần hoàn', '- **Vòng nhỏ**: tim → phổi (nhận O₂, thải CO₂) → tim\n- **Vòng lớn**: tim → các cơ quan → tim'],
        ['🩸', 'Thành phần máu', 'Huyết tương + hồng cầu (vận chuyển O₂ nhờ hêmôglôbin) + bạch cầu (bảo vệ) + tiểu cầu (đông máu).'],
        ['🅰️', 'Nhóm máu ABO', 'Nhóm O cho được mọi nhóm (khi truyền ít, chậm); nhóm AB nhận được mọi nhóm.']
      ],
      q: [
        { q: 'Ngăn tim nào có thành dày nhất?', o: ['Tâm thất trái', 'Tâm thất phải', 'Tâm nhĩ trái', 'Tâm nhĩ phải'], a: 0, e: 'Tâm thất trái bơm máu đi khắp cơ thể (vòng lớn).' },
        { q: 'Tế bào máu nào vận chuyển O₂?', o: ['Hồng cầu', 'Bạch cầu', 'Tiểu cầu', 'Huyết tương'], a: 0 },
        { q: 'Tim người có bao nhiêu ngăn?', n: 4 },
        { q: 'Người nhóm máu AB có thể nhận máu nhóm O.', tf: true }
      ] },
    { n: 'Hô hấp & tiêu hóa', i: '🫁',
      th: [
        ['🫁', 'Hệ hô hấp', 'Mũi → họng → thanh quản → khí quản → phế quản → **phế nang** (nơi trao đổi khí với mao mạch).'],
        ['🚭', 'Bảo vệ phổi', 'Khói thuốc lá chứa nicôtin, CO, hắc ín — gây ung thư phổi. Đeo khẩu trang khi bụi mịn (PM2.5) cao.'],
        ['🍚', 'Hệ tiêu hóa', 'Miệng (amilaza biến đổi tinh bột) → dạ dày (pepsin, HCl biến đổi protein) → **ruột non** (hấp thụ chất dinh dưỡng chủ yếu) → ruột già (hấp thụ nước).'],
        ['🥦', 'Dinh dưỡng hợp lí', 'Ăn đủ 4 nhóm: tinh bột, đạm, chất béo, vitamin – khoáng; uống đủ nước, hạn chế đồ ngọt và đồ chiên.']
      ],
      q: [
        { q: 'Trao đổi khí ở phổi diễn ra tại', o: ['phế nang', 'khí quản', 'thanh quản', 'mũi'], a: 0 },
        { q: 'Chất dinh dưỡng được hấp thụ chủ yếu ở', o: ['ruột non', 'dạ dày', 'ruột già', 'thực quản'], a: 0 },
        { q: 'Enzim amilaza trong nước bọt biến đổi tinh bột.', tf: true }
      ] },
    { n: 'Bài tiết: thận lọc máu', i: '💧', bio: 'excr', labTip: 'Lần lượt chọn các trường hợp: uống nhiều nước, mất nước, tiểu đường, suy thận — so sánh nước tiểu.',
      th: [
        ['💧', 'Bài tiết là gì?', 'Là quá trình **lọc và thải** ra môi trường các chất cặn bã (urê, axit uric, CO₂…), chất độc, chất thừa để giữ ổn định môi trường trong cơ thể. Cơ quan bài tiết: **thận** (nước tiểu), phổi (CO₂), da (mồ hôi).'],
        ['🫘', 'Cấu tạo thận', 'Mỗi quả thận có khoảng **1 triệu đơn vị chức năng (nephron)** gồm cầu thận, nang cầu thận và ống thận.'],
        ['🔁', 'Ba giai đoạn tạo nước tiểu', '1. **Lọc** ở cầu thận → nước tiểu đầu (không có tế bào máu và prôtêin)\n2. **Hấp thụ lại** ở ống thận: nước, glucozơ, muối cần thiết trở về máu\n3. **Bài tiết tiếp**: thải thêm chất độc, H⁺, K⁺ vào ống thận → nước tiểu chính thức'],
        ['🩺', 'Bảo vệ hệ bài tiết', 'Uống đủ nước, không nhịn tiểu, ăn nhạt, hạn chế đồ ngọt và thức ăn ôi thiu; khám bệnh khi nước tiểu có máu, có bọt hoặc đau lưng.']
      ],
      q: [
        { q: 'Đơn vị chức năng của thận là', o: ['nephron (đơn vị thận)', 'nơron', 'phế nang', 'tiểu cầu'], a: 0 },
        { q: 'Nước tiểu đầu khác máu ở chỗ không có', o: ['tế bào máu và prôtêin', 'nước', 'muối khoáng', 'urê'], a: 0 },
        { q: 'Người bị tiểu đường có thể có chất gì trong nước tiểu?', o: ['Glucozơ', 'Hồng cầu', 'Tinh bột', 'Chất béo'], a: 0 },
        { q: 'Uống nhiều nước thì lượng nước tiểu tăng và nhạt màu hơn.', tf: true }
      ] },
    { n: 'Thần kinh & giác quan', i: '🧠',
      th: [
        ['🧠', 'Hệ thần kinh', 'Gồm **trung ương** (não, tủy sống) và **ngoại biên** (dây thần kinh, hạch). Đơn vị cấu tạo: **nơron**.'],
        ['⚡', 'Phản xạ', 'Phản ứng của cơ thể trả lời kích thích qua **cung phản xạ**: cơ quan thụ cảm → nơron hướng tâm → trung ương → nơron li tâm → cơ quan phản ứng.\nPhản xạ **không điều kiện** (bẩm sinh) và **có điều kiện** (học được).'],
        ['👁️', 'Mắt & tai', 'Cận thị: ảnh hiện **trước** màng lưới → đeo kính phân kì. Viễn thị → kính hội tụ.\nTai trong có ốc tai thu nhận âm thanh.'],
        ['😴', 'Vệ sinh thần kinh', 'Ngủ đủ 8–10 giờ (tuổi học sinh), hạn chế màn hình trước khi ngủ, tránh chất kích thích.']
      ],
      q: [
        { q: 'Đơn vị cấu tạo của hệ thần kinh là', o: ['nơron', 'nephron', 'phế nang', 'hồng cầu'], a: 0 },
        { q: 'Chạm tay vào vật nóng rụt tay lại là phản xạ', o: ['không điều kiện', 'có điều kiện', 'học được', 'tự nguyện'], a: 0 },
        { q: 'Người cận thị phải đeo kính hội tụ.', tf: false }
      ] }
  ]
},
{
  id: 'bio-eco', subj: 'bio', icon: '🌳', name: 'Sinh thái & môi trường', lv: 'Lớp 9 – 12', diff: 2,
  desc: 'Quần thể, quần xã, chuỗi và lưới thức ăn, dòng năng lượng, bảo vệ môi trường và đa dạng sinh học.',
  lessons: [
    { n: 'Quần thể & quần xã', i: '🦌',
      th: [
        ['🦌', 'Quần thể', 'Tập hợp cá thể **cùng loài**, sống trong một khoảng không gian, thời gian, có khả năng sinh sản. Đặc trưng: mật độ, tỉ lệ giới tính, thành phần nhóm tuổi.'],
        ['🌳', 'Quần xã', 'Tập hợp nhiều quần thể **khác loài** cùng sống trong một môi trường.'],
        ['🤝', 'Quan hệ giữa các loài', '- Hỗ trợ: cộng sinh (nấm + tảo → địa y), hội sinh\n- Đối kháng: cạnh tranh, kí sinh, vật ăn thịt – con mồi']
      ],
      q: [
        { q: 'Tập hợp nào là một quần thể?', o: ['Các con cá chép trong một ao', 'Các loài cá trong hồ', 'Cây trong vườn bách thảo', 'Chim trong rừng'], a: 0 },
        { q: 'Địa y là ví dụ của quan hệ', o: ['cộng sinh', 'kí sinh', 'cạnh tranh', 'ăn thịt'], a: 0 },
        { q: 'Quần xã gồm nhiều quần thể cùng loài.', tf: false }
      ] },
    { n: 'Chuỗi thức ăn & năng lượng', i: '🐍',
      th: [
        ['🌾', 'Chuỗi thức ăn', '» Cỏ → Châu chấu → Ếch → Rắn → Đại bàng\nSinh vật **sản xuất** → tiêu thụ bậc 1 → bậc 2 → … → **phân giải** (vi khuẩn, nấm).'],
        ['🕸️', 'Lưới thức ăn', 'Nhiều chuỗi thức ăn có mắt xích chung.'],
        ['🔻', 'Quy tắc 10%', 'Chỉ khoảng **10%** năng lượng được chuyển lên bậc dinh dưỡng kế tiếp; phần còn lại mất qua hô hấp, nhiệt, chất thải.']
      ],
      q: [
        { q: 'Trong chuỗi: Lúa → Chuột → Rắn → Diều hâu, sinh vật tiêu thụ bậc 2 là', o: ['Rắn', 'Chuột', 'Diều hâu', 'Lúa'], a: 0 },
        { q: 'Cỏ tích lũy 10 000 kJ. Theo quy tắc 10%, sinh vật tiêu thụ bậc 2 nhận khoảng bao nhiêu kJ?', n: 100, u: 'kJ' },
        { q: 'Nấm và vi khuẩn là sinh vật phân giải.', tf: true }
      ] },
    { n: 'Bảo vệ môi trường & đa dạng sinh học', i: '♻️',
      th: [
        ['🏭', 'Ô nhiễm môi trường', 'Khí thải, nước thải, rác nhựa, thuốc trừ sâu… gây hại sức khỏe và sinh vật. CO₂ dư thừa gây **hiệu ứng nhà kính**, biến đổi khí hậu.'],
        ['🐢', 'Đa dạng sinh học Việt Nam', 'Việt Nam là một trong những nước có đa dạng sinh học cao; nhiều loài quý hiếm như **sao la**, voọc mũi hếch, rùa Hoàn Kiếm (đã ghi nhận cá thể cuối cùng chết năm 2016).'],
        ['🌱', 'Hành động của em', 'Giảm – tái sử dụng – tái chế (3R), tiết kiệm điện nước, trồng cây, không mua bán động vật hoang dã.']
      ],
      q: [
        { q: 'Khí nào là nguyên nhân chính gây hiệu ứng nhà kính?', o: ['CO₂', 'O₂', 'N₂', 'He'], a: 0 },
        { q: '3R là viết tắt của', o: ['Giảm thiểu – Tái sử dụng – Tái chế', 'Rửa – Rác – Rừng', 'Đọc – Viết – Tính', 'Chạy – Nhảy – Bơi'], a: 0 },
        { q: 'Sao la là loài thú quý hiếm được phát hiện ở Việt Nam.', tf: true }
      ] }
  ]
}
);
