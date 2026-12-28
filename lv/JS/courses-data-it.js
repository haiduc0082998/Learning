/* Khóa học Tin học & Lập trình — bài code có test tự chấm */
window.LV_SC = window.LV_SC || [];
window.LV_SC.push(
{
  id: 'py-basic', subj: 'it', icon: '🐍', name: 'Python cơ bản', lv: 'Lớp 10 · người mới', diff: 2,
  desc: 'Học Python theo chương trình Tin học 10: print, biến, if, for, while, list, chuỗi, hàm — viết code và chấm tự động.',
  lessons: [
    { n: 'Làm quen với Python & lệnh print', i: '👋',
      th: [
        ['🐍', 'Python là gì?', 'Python là ngôn ngữ lập trình dễ đọc, được dùng trong **Tin học 10–11**, trí tuệ nhân tạo, phân tích dữ liệu, làm web…\nMáy tính chạy chương trình **từ trên xuống dưới**, mỗi dòng một lệnh.'],
        ['🖨️', 'Lệnh print()', 'Dùng `print()` để in ra màn hình:\n» print("Xin chào!")\n- Chữ (chuỗi) đặt trong dấu nháy `"..."` hoặc `\'...\'`.\n- In nhiều thứ cách nhau bởi dấu phẩy: `print("Tuổi:", 15)` → `Tuổi: 15`'],
        ['🔢', 'Số và phép tính', '`print(2 + 3)` in ra `5` vì Python tính trước rồi mới in.\n`print("2 + 3")` in ra nguyên văn `2 + 3` vì đó là chuỗi.'],
        ['💬', 'Chú thích', 'Dòng bắt đầu bằng `#` là **chú thích** — Python bỏ qua, dùng để ghi chú cho người đọc.\n» # Đây là chú thích']
      ],
      code: [
        { lang: 'py', title: 'Chào thế giới', t: 'In ra đúng dòng chữ: `Xin chào LearnVerse!`', s: '# Viết lệnh print ở dưới\n', tests: [{ i: '', o: 'Xin chào LearnVerse!' }], hint: 'Dùng print("...") và chép đúng từng ký tự, kể cả dấu chấm than.', sol: 'print("Xin chào LearnVerse!")' },
        { lang: 'py', title: 'Hình tam giác sao', t: 'In ra 3 dòng tạo thành tam giác:\n» *\n» **\n» ***', s: '', tests: [{ i: '', o: '*\n**\n***' }], hint: 'Mỗi dòng một lệnh print. Hoặc thử print("*" * 2).', sol: 'print("*")\nprint("**")\nprint("***")' }
      ],
      q: [
        { q: '`print(7 + 8)` in ra gì?', o: ['15', '7 + 8', '78', 'Báo lỗi'], a: 0, e: 'Không có dấu nháy nên Python tính 7 + 8 = 15.' },
        { q: '`print("7" + "8")` in ra gì?', o: ['78', '15', '7 + 8', 'Báo lỗi'], a: 0, e: 'Cộng hai **chuỗi** là nối chuỗi: "7" + "8" = "78".' },
        { q: 'Dòng `# in kết quả` trong chương trình có tác dụng gì?', o: ['Là chú thích, Python bỏ qua', 'In ra chữ "in kết quả"', 'Báo lỗi cú pháp', 'Kết thúc chương trình'], a: 0 },
        { q: '`print("Điểm:", 9)` in ra `Điểm: 9` (có một dấu cách ở giữa).', tf: true, e: 'Các giá trị cách nhau bởi dấu phẩy được in cách nhau một dấu cách.' }
      ] },
    { n: 'Biến, kiểu dữ liệu & input()', i: '📦',
      th: [
        ['📦', 'Biến là chiếc hộp', 'Biến lưu giá trị để dùng lại:\n» tuoi = 15\n» ten = "An"\nDấu `=` là **gán** (đặt giá trị vào hộp), không phải "bằng" trong toán.'],
        ['🏷️', 'Các kiểu dữ liệu chính', '- `int`: số nguyên như 15, -3\n- `float`: số thực như 3.14 (dùng dấu **chấm**)\n- `str`: chuỗi như "Hà Nội"\n- `bool`: True / False'],
        ['⌨️', 'Nhập dữ liệu với input()', '`input()` đọc **một dòng** người dùng gõ và luôn trả về **chuỗi**.\nMuốn tính toán phải đổi kiểu:\n» n = int(input())\n» x = float(input())'],
        ['⚠️', 'Lỗi hay gặp', '`a = input()` rồi `a + 1` → **TypeError** vì a là chuỗi.\nTên biến phân biệt hoa/thường: `Ten` khác `ten`. Không bắt đầu bằng số, không có dấu cách.']
      ],
      code: [
        { lang: 'py', title: 'Lời chào cá nhân', t: 'Đọc một dòng là tên, in ra `Xin chào, <tên>!`', s: 'ten = input()\n', tests: [{ i: 'Lan', o: 'Xin chào, Lan!' }, { i: 'Minh Khoa', o: 'Xin chào, Minh Khoa!' }], hint: 'Ghép chuỗi: print("Xin chào, " + ten + "!") — để ý không có dấu cách trước "!".', sol: 'ten = input()\nprint("Xin chào, " + ten + "!")' },
        { lang: 'py', title: 'Tổng hai số', t: 'Đọc hai số nguyên a và b (mỗi số một dòng). In ra tổng a + b.', s: 'a = int(input())\n', tests: [{ i: '3\n5', o: '8' }, { i: '-10\n4', o: '-6' }, { i: '1000000\n2345678', o: '3345678' }], hint: 'Đọc b giống a, rồi print(a + b).', sol: 'a = int(input())\nb = int(input())\nprint(a + b)' }
      ],
      q: [
        { q: 'Sau lệnh `x = input()` và người dùng gõ `12`, kiểu của x là gì?', o: ['str (chuỗi)', 'int', 'float', 'bool'], a: 0, e: 'input() luôn trả về chuỗi.' },
        { q: 'Tên biến nào **hợp lệ** trong Python?', o: ['diem_toan', '2diem', 'diem toan', 'diem-toan'], a: 0 },
        { q: 'Giá trị của `3.0` thuộc kiểu nào?', o: ['float', 'int', 'str', 'bool'], a: 0 },
        { q: 'Sau `a = 5` rồi `a = a + 2`, giá trị của a là bao nhiêu?', n: 7, e: 'Lấy a cũ (5) cộng 2 rồi gán lại vào a.' }
      ] },
    { n: 'Phép toán: //, %, ** và làm tròn', i: '➗',
      th: [
        ['➕', 'Các phép toán số học', '- `+ - *` cộng trừ nhân\n- `/` chia (kết quả **float**): 7 / 2 = 3.5\n- `//` chia lấy **phần nguyên**: 7 // 2 = 3\n- `%` chia lấy **dư**: 7 % 2 = 1\n- `**` lũy thừa: 2 ** 10 = 1024'],
        ['🕐', 'Ứng dụng // và %', 'Đổi 3725 giây:\n» giờ = 3725 // 3600 = 1\n» dư = 3725 % 3600 = 125 → 2 phút 5 giây\n`n % 2 == 0` để kiểm tra số chẵn.'],
        ['🎯', 'Thứ tự ưu tiên', '`**` → `* / // %` → `+ -`. Dùng ngoặc khi cần: `(a + b) / 2`.'],
        ['🔵', 'Làm tròn & thư viện math', '`round(3.14159, 2)` → 3.14\n» import math\n» math.sqrt(16) → 4.0, math.pi ≈ 3.14159']
      ],
      code: [
        { lang: 'py', title: 'Đổi giây', t: 'Đọc số giây n. In ra dạng `h giờ m phút s giây`.', s: 'n = int(input())\n', tests: [{ i: '3725', o: '1 giờ 2 phút 5 giây' }, { i: '59', o: '0 giờ 0 phút 59 giây' }, { i: '86399', o: '23 giờ 59 phút 59 giây' }], hint: 'h = n // 3600; m = n % 3600 // 60; s = n % 60', sol: 'n = int(input())\nh = n // 3600\nm = n % 3600 // 60\ns = n % 60\nprint(h, "giờ", m, "phút", s, "giây")' },
        { lang: 'py', title: 'Diện tích hình tròn', t: 'Đọc bán kính r (số thực). In diện tích S = π·r², làm tròn 2 chữ số thập phân bằng `round(S, 2)`.', s: 'import math\nr = float(input())\n', tests: [{ i: '2', o: '12.57' }, { i: '1', o: '3.14' }, { i: '10', o: '314.16' }], hint: 'S = math.pi * r ** 2 rồi print(round(S, 2))', sol: 'import math\nr = float(input())\nprint(round(math.pi * r ** 2, 2))' }
      ],
      q: [
        { q: '`17 // 5` bằng bao nhiêu?', n: 3 },
        { q: '`17 % 5` bằng bao nhiêu?', n: 2 },
        { q: '`2 ** 5` bằng bao nhiêu?', n: 32 },
        { q: '`10 / 4` cho kết quả nào?', o: ['2.5', '2', '2.0', '3'], a: 0, e: 'Phép `/` luôn cho số thực.' },
        { q: 'Biểu thức `2 + 3 * 4` bằng bao nhiêu?', n: 14, e: 'Nhân trước cộng sau.' }
      ] },
    { n: 'Rẽ nhánh: if – elif – else', i: '🔀',
      th: [
        ['🔀', 'Câu lệnh if', '» if điều_kiện:\n»     lệnh khi đúng\n» else:\n»     lệnh khi sai\nNhớ **dấu hai chấm** và **thụt lề 4 dấu cách**.'],
        ['⚖️', 'Phép so sánh', '`==` bằng, `!=` khác, `>`, `<`, `>=`, `<=`\nChú ý: `=` là gán, `==` là so sánh.'],
        ['🧩', 'Nhiều nhánh với elif', 'Kiểm tra lần lượt từ trên xuống, gặp điều kiện đúng đầu tiên thì dừng:\n» if d >= 8: print("Giỏi")\n» elif d >= 6.5: print("Khá")\n» else: print("Cố lên")'],
        ['🔗', 'Kết hợp điều kiện', '`and` (và), `or` (hoặc), `not` (phủ định).\nVí dụ năm nhuận: `(n % 4 == 0 and n % 100 != 0) or n % 400 == 0`']
      ],
      code: [
        { lang: 'py', title: 'Chẵn hay lẻ', t: 'Đọc số nguyên n. In `Chẵn` nếu n chẵn, ngược lại in `Lẻ`.', s: 'n = int(input())\n', tests: [{ i: '4', o: 'Chẵn' }, { i: '7', o: 'Lẻ' }, { i: '0', o: 'Chẵn' }, { i: '-3', o: 'Lẻ' }], hint: 'if n % 2 == 0:', sol: 'n = int(input())\nif n % 2 == 0:\n    print("Chẵn")\nelse:\n    print("Lẻ")' },
        { lang: 'py', title: 'Xếp loại học lực', t: 'Đọc điểm trung bình d (số thực). In:\n- `Giỏi` nếu d ≥ 8\n- `Khá` nếu 6.5 ≤ d < 8\n- `Trung bình` nếu 5 ≤ d < 6.5\n- `Yếu` nếu d < 5', s: 'd = float(input())\n', tests: [{ i: '8.5', o: 'Giỏi' }, { i: '8', o: 'Giỏi' }, { i: '7.2', o: 'Khá' }, { i: '5', o: 'Trung bình' }, { i: '4.9', o: 'Yếu' }], hint: 'Dùng if / elif / elif / else, xét từ điểm cao xuống thấp.', sol: 'd = float(input())\nif d >= 8:\n    print("Giỏi")\nelif d >= 6.5:\n    print("Khá")\nelif d >= 5:\n    print("Trung bình")\nelse:\n    print("Yếu")' },
        { lang: 'py', title: 'Năm nhuận', t: 'Đọc năm n. In `Nhuận` nếu n là năm nhuận, ngược lại in `Không nhuận`.', s: 'n = int(input())\n', tests: [{ i: '2024', o: 'Nhuận' }, { i: '1900', o: 'Không nhuận' }, { i: '2000', o: 'Nhuận' }, { i: '2026', o: 'Không nhuận' }], hint: '(n % 4 == 0 and n % 100 != 0) or n % 400 == 0', sol: 'n = int(input())\nif (n % 4 == 0 and n % 100 != 0) or n % 400 == 0:\n    print("Nhuận")\nelse:\n    print("Không nhuận")' }
      ],
      q: [
        { q: 'Toán tử nào dùng để **so sánh bằng**?', o: ['==', '=', '===', ':='], a: 0 },
        { q: 'Với x = 5, `x > 3 and x < 4` có giá trị gì?', o: ['False', 'True', 'Báo lỗi', '5'], a: 0, e: '5 < 4 sai nên cả biểu thức and là False.' },
        { q: 'Thiếu dấu `:` sau `if x > 0` sẽ gây lỗi gì?', o: ['SyntaxError', 'NameError', 'ZeroDivisionError', 'Không lỗi'], a: 0 },
        { q: 'Trong chuỗi if–elif–else, có thể có **nhiều** nhánh elif.', tf: true }
      ] },
    { n: 'Vòng lặp for & range()', i: '🔁',
      th: [
        ['🔁', 'Lặp với for', '» for i in range(5):\n»     print(i)\nIn ra 0 1 2 3 4 (mỗi số một dòng). Khối lệnh bên trong được lặp lại.'],
        ['📏', 'range(a, b, bước)', '- `range(5)` → 0..4\n- `range(1, 6)` → 1..5 (**không gồm 6**)\n- `range(10, 0, -2)` → 10 8 6 4 2'],
        ['➕', 'Tính tổng bằng vòng lặp', '» s = 0\n» for i in range(1, n + 1):\n»     s = s + i\nBiến `s` gọi là **biến tích lũy**, phải khởi tạo trước vòng lặp.'],
        ['🖨️', 'In trên cùng một dòng', '`print(i, end=" ")` thay ký tự xuống dòng bằng dấu cách.\n`print(*day)` in các phần tử danh sách cách nhau dấu cách.']
      ],
      code: [
        { lang: 'py', title: 'Tổng 1 đến n', t: 'Đọc n, in tổng 1 + 2 + … + n.', s: 'n = int(input())\ns = 0\n', tests: [{ i: '10', o: '55' }, { i: '1', o: '1' }, { i: '100', o: '5050' }], hint: 'for i in range(1, n + 1): s += i', sol: 'n = int(input())\ns = 0\nfor i in range(1, n + 1):\n    s += i\nprint(s)' },
        { lang: 'py', title: 'Bảng cửu chương', t: 'Đọc n, in bảng nhân n từ 1 đến 10 theo mẫu `n x i = kết quả`.', s: 'n = int(input())\n', tests: [{ i: '7', o: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70' }, { i: '2', o: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20' }], hint: 'print(n, "x", i, "=", n * i)', sol: 'n = int(input())\nfor i in range(1, 11):\n    print(n, "x", i, "=", n * i)' },
        { lang: 'py', title: 'Đếm ước', t: 'Đọc n (n ≥ 1). In số lượng ước dương của n.', s: 'n = int(input())\n', tests: [{ i: '12', o: '6' }, { i: '1', o: '1' }, { i: '13', o: '2' }, { i: '36', o: '9' }], hint: 'Duyệt i từ 1 đến n, nếu n % i == 0 thì tăng biến đếm.', sol: 'n = int(input())\nd = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        d += 1\nprint(d)' }
      ],
      q: [
        { q: '`range(2, 7)` sinh ra bao nhiêu số?', n: 5, e: '2, 3, 4, 5, 6.' },
        { q: '`list(range(10, 0, -3))` là gì?', o: ['[10, 7, 4, 1]', '[10, 7, 4]', '[9, 6, 3]', '[10, 7, 4, 1, -2]'], a: 0 },
        { q: 'Đoạn `for i in range(3): print("Hi")` in "Hi" mấy lần?', n: 3 },
        { q: 'Muốn tính tích 1·2·…·n, biến tích lũy nên khởi tạo bằng 0.', tf: false, e: 'Nhân với 0 luôn ra 0 — phải khởi tạo bằng 1.' }
      ] },
    { n: 'Vòng lặp while', i: '♾️',
      th: [
        ['♾️', 'Lặp khi điều kiện còn đúng', '» while điều_kiện:\n»     lệnh\nDùng khi **chưa biết trước số lần lặp**.'],
        ['🛑', 'Cẩn thận lặp vô hạn', 'Trong thân vòng lặp phải có lệnh làm điều kiện **dần sai đi**, ví dụ `n = n // 10`.\n`break` thoát vòng lặp ngay; `continue` bỏ qua phần còn lại của lượt hiện tại.'],
        ['🔢', 'Tách chữ số', '» while n > 0:\n»     cs = n % 10   # chữ số cuối\n»     n = n // 10   # bỏ chữ số cuối'],
        ['🤝', 'Thuật toán Euclid (UCLN)', '» while b != 0:\n»     a, b = b, a % b\nKhi dừng, a chính là ƯCLN.']
      ],
      code: [
        { lang: 'py', title: 'Tổng chữ số', t: 'Đọc số nguyên dương n. In tổng các chữ số của n.', s: 'n = int(input())\n', tests: [{ i: '2026', o: '10' }, { i: '7', o: '7' }, { i: '99999', o: '45' }], hint: 'Cộng dồn n % 10 rồi n = n // 10 cho đến khi n == 0.', sol: 'n = int(input())\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)' },
        { lang: 'py', title: 'Ước chung lớn nhất', t: 'Đọc a và b (mỗi số một dòng, dương). In ƯCLN(a, b) bằng thuật toán Euclid.', s: 'a = int(input())\nb = int(input())\n', tests: [{ i: '12\n18', o: '6' }, { i: '17\n5', o: '1' }, { i: '100\n75', o: '25' }], hint: 'while b != 0: a, b = b, a % b — rồi in a.', sol: 'a = int(input())\nb = int(input())\nwhile b != 0:\n    a, b = b, a % b\nprint(a)' }
      ],
      q: [
        { q: 'Đoạn sau in ra số nào cuối cùng?\n» i = 1\n» while i < 20:\n»     i = i * 3\n» print(i)', n: 27, e: 'i: 1 → 3 → 9 → 27 (27 ≥ 20 thì dừng).' },
        { q: 'Lệnh nào **thoát ngay** khỏi vòng lặp?', o: ['break', 'continue', 'pass', 'exit loop'], a: 0 },
        { q: '`while True:` mà không có `break` sẽ…', o: ['Lặp vô hạn', 'Không chạy lần nào', 'Chạy đúng 1 lần', 'Báo lỗi cú pháp'], a: 0 },
        { q: 'ƯCLN(48, 36) bằng bao nhiêu?', n: 12 }
      ] },
    { n: 'Danh sách (list)', i: '📋',
      th: [
        ['📋', 'Tạo danh sách', '» a = [5, 3, 8, 1]\nChỉ số bắt đầu từ **0**: `a[0]` = 5, `a[-1]` = 1 (phần tử cuối).\n`len(a)` = 4.'],
        ['🛠️', 'Thao tác thường dùng', '- `a.append(x)` thêm vào cuối\n- `a.remove(x)` xóa giá trị x\n- `a.sort()` sắp xếp tăng dần\n- `sum(a)`, `max(a)`, `min(a)`'],
        ['📥', 'Đọc dãy số trên một dòng', '» a = list(map(int, input().split()))\nVới dòng `3 1 4` → a = [3, 1, 4].'],
        ['🔍', 'Duyệt danh sách', '» for x in a:\n»     if x % 2 == 0: dem += 1\nHoặc `for i in range(len(a))` khi cần chỉ số.']
      ],
      code: [
        { lang: 'py', title: 'Thống kê dãy số', t: 'Đọc một dòng gồm các số nguyên. In 3 dòng: số lớn nhất, số nhỏ nhất, tổng.', s: 'a = list(map(int, input().split()))\n', tests: [{ i: '3 1 4 1 5 9 2', o: '9\n1\n25' }, { i: '-5 -2 -9', o: '-2\n-9\n-16' }], hint: 'print(max(a)), print(min(a)), print(sum(a))', sol: 'a = list(map(int, input().split()))\nprint(max(a))\nprint(min(a))\nprint(sum(a))' },
        { lang: 'py', title: 'Lọc số chẵn', t: 'Đọc dãy số nguyên trên một dòng. In các số chẵn theo thứ tự ban đầu, cách nhau dấu cách. Nếu không có, in `Không có`.', s: 'a = list(map(int, input().split()))\n', tests: [{ i: '1 2 3 4 5 6', o: '2 4 6' }, { i: '1 3 5', o: 'Không có' }, { i: '10 -4 7', o: '10 -4' }], hint: 'chan = [x for x in a if x % 2 == 0]; nếu chan rỗng thì in "Không có", ngược lại print(*chan).', sol: 'a = list(map(int, input().split()))\nchan = [x for x in a if x % 2 == 0]\nif chan:\n    print(*chan)\nelse:\n    print("Không có")' }
      ],
      q: [
        { q: 'Với `a = [10, 20, 30, 40]`, `a[2]` bằng bao nhiêu?', n: 30 },
        { q: 'Với `a = [10, 20, 30, 40]`, `a[-1]` bằng bao nhiêu?', n: 40 },
        { q: 'Sau `a = [1, 2]; a.append(5)`, `len(a)` bằng bao nhiêu?', n: 3 },
        { q: '`"7 8 9".split()` trả về gì?', o: ["['7', '8', '9']", '[7, 8, 9]', "'789'", '24'], a: 0, e: 'split() tách thành danh sách các **chuỗi**; cần map(int, …) để đổi sang số.' }
      ] },
    { n: 'Xâu ký tự (chuỗi)', i: '🔤',
      th: [
        ['🔤', 'Chuỗi là dãy ký tự', '» s = "Python"\n`s[0]` = "P", `len(s)` = 6. Chuỗi **không sửa trực tiếp** được từng ký tự.'],
        ['✂️', 'Cắt chuỗi (slicing)', '- `s[1:4]` = "yth" (từ 1 đến 3)\n- `s[:2]` = "Py", `s[-3:]` = "hon"\n- `s[::-1]` = "nohtyP" (đảo ngược)'],
        ['🧰', 'Phương thức hay dùng', '`upper()`, `lower()`, `strip()` (bỏ khoảng trắng 2 đầu), `replace(a, b)`, `count(x)`, `split()`, `" ".join(ds)`'],
        ['🔁', 'Duyệt từng ký tự', '» for ch in s:\n»     if ch in "aeiou": dem += 1']
      ],
      code: [
        { lang: 'py', title: 'Đảo ngược chuỗi', t: 'Đọc một chuỗi, in chuỗi đảo ngược.', s: 's = input()\n', tests: [{ i: 'LearnVerse', o: 'esreVnraeL' }, { i: 'abc', o: 'cba' }], hint: 's[::-1]', sol: 's = input()\nprint(s[::-1])' },
        { lang: 'py', title: 'Chuỗi đối xứng', t: 'Đọc một từ (chữ thường, không dấu cách). In `YES` nếu đọc xuôi ngược như nhau, ngược lại `NO`.', s: 's = input()\n', tests: [{ i: 'level', o: 'YES' }, { i: 'python', o: 'NO' }, { i: 'a', o: 'YES' }, { i: 'abba', o: 'YES' }], hint: 'So sánh s với s[::-1].', sol: 's = input()\nprint("YES" if s == s[::-1] else "NO")' },
        { lang: 'py', title: 'Đếm nguyên âm', t: 'Đọc một câu tiếng Anh. In số nguyên âm (a, e, i, o, u — không phân biệt hoa thường).', s: 's = input()\n', tests: [{ i: 'Hello World', o: '3' }, { i: 'AEIOU xyz', o: '5' }, { i: 'rhythm', o: '0' }], hint: 'Duyệt từng ký tự của s.lower(), kiểm tra ch in "aeiou".', sol: 's = input().lower()\nprint(sum(1 for ch in s if ch in "aeiou"))' }
      ],
      q: [
        { q: 'Với `s = "LearnVerse"`, `s[0:5]` là gì?', o: ['"Learn"', '"Learn V"', '"earnV"', '"LearnV"'], a: 0 },
        { q: '`len("Hà Nội")` bằng bao nhiêu?', n: 6, e: 'Tính cả dấu cách: H, à, (cách), N, ộ, i.' },
        { q: '`"ab" * 3` cho kết quả gì?', o: ['"ababab"', '"ab3"', 'Báo lỗi', '6'], a: 0 },
        { q: '`"  hi  ".strip()` trả về `"hi"`.', tf: true }
      ] },
    { n: 'Hàm (def) & chương trình con', i: '🧩',
      th: [
        ['🧩', 'Định nghĩa hàm', '» def binh_phuong(x):\n»     return x * x\nGọi hàm: `binh_phuong(5)` → 25. Hàm giúp **tái sử dụng** và chia nhỏ bài toán.'],
        ['↩️', 'return và print khác nhau', '`return` trả giá trị về chỗ gọi để dùng tiếp; `print` chỉ hiển thị. Gặp `return`, hàm kết thúc ngay.'],
        ['🎛️', 'Tham số', 'Hàm có thể nhận nhiều tham số và giá trị mặc định:\n» def chao(ten, loi="Xin chào"):\n»     return loi + ", " + ten'],
        ['🌐', 'Biến cục bộ', 'Biến tạo trong hàm chỉ tồn tại bên trong hàm đó (biến **cục bộ**).']
      ],
      code: [
        { lang: 'py', title: 'Hàm kiểm tra số nguyên tố', t: 'Viết hàm `la_nguyen_to(n)` trả về True nếu n là số nguyên tố. Đọc N, in tất cả số nguyên tố ≤ N trên một dòng, cách nhau dấu cách.', s: 'def la_nguyen_to(n):\n    # viết code ở đây\n    pass\n\nN = int(input())\n', tests: [{ i: '20', o: '2 3 5 7 11 13 17 19' }, { i: '2', o: '2' }, { i: '30', o: '2 3 5 7 11 13 17 19 23 29' }], hint: 'n < 2 → False. Thử chia cho i từ 2 đến int(n ** 0.5); chia hết → False.', sol: 'def la_nguyen_to(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nN = int(input())\nprint(*[x for x in range(2, N + 1) if la_nguyen_to(x)])' },
        { lang: 'py', title: 'Giai thừa', t: 'Viết hàm `giai_thua(n)` trả về n! (0! = 1). Đọc n, in n!.', s: 'def giai_thua(n):\n    pass\n\nn = int(input())\nprint(giai_thua(n))\n', tests: [{ i: '5', o: '120' }, { i: '0', o: '1' }, { i: '20', o: '2432902008176640000' }], hint: 'p = 1; for i in range(2, n + 1): p *= i; return p', sol: 'def giai_thua(n):\n    p = 1\n    for i in range(2, n + 1):\n        p *= i\n    return p\n\nn = int(input())\nprint(giai_thua(n))' }
      ],
      q: [
        { q: 'Từ khóa để định nghĩa hàm trong Python là gì?', o: ['def', 'function', 'func', 'define'], a: 0 },
        { q: 'Hàm không có lệnh return sẽ trả về giá trị gì?', o: ['None', '0', '""', 'Báo lỗi'], a: 0 },
        { q: 'Với `def f(x): return 2 * x + 1`, giá trị `f(f(1))` là bao nhiêu?', n: 7, e: 'f(1) = 3, f(3) = 7.' },
        { q: 'Biến tạo bên trong một hàm có thể dùng tự do ở ngoài hàm.', tf: false, e: 'Đó là biến cục bộ, chỉ sống bên trong hàm.' }
      ] }
  ]
},
{
  id: 'algo', subj: 'it', icon: '🧠', name: 'Thuật toán cơ bản (Python)', lv: 'Lớp 11 · HSG', diff: 4,
  desc: 'Tìm kiếm, sắp xếp, đệ quy, tham lam — nền tảng cho thi học sinh giỏi Tin và lập trình thi đấu.',
  lessons: [
    { n: 'Tìm kiếm tuần tự & nhị phân', i: '🔎',
      th: [
        ['🚶', 'Tìm kiếm tuần tự', 'Duyệt lần lượt từng phần tử đến khi gặp giá trị cần tìm.\nĐộ phức tạp **O(n)** — dãy 1 triệu phần tử có thể phải xét 1 triệu lần.'],
        ['✂️', 'Tìm kiếm nhị phân', 'Chỉ dùng cho dãy **đã sắp xếp**. So với phần tử giữa, bỏ đi một nửa dãy sau mỗi bước.\nĐộ phức tạp **O(log n)** — 1 triệu phần tử chỉ cần ~20 bước.'],
        ['🧾', 'Khung chương trình', '» l, r = 0, len(a) - 1\n» while l <= r:\n»     m = (l + r) // 2\n»     if a[m] == x: return m\n»     elif a[m] < x: l = m + 1\n»     else: r = m - 1']
      ],
      code: [
        { lang: 'py', title: 'Vị trí đầu tiên', t: 'Dòng 1: dãy số nguyên. Dòng 2: số x. In vị trí (tính từ 1) **đầu tiên** của x trong dãy, nếu không có in `-1`.', s: 'a = list(map(int, input().split()))\nx = int(input())\n', tests: [{ i: '4 7 1 7 9\n7', o: '2' }, { i: '1 2 3\n5', o: '-1' }, { i: '5\n5', o: '1' }], hint: 'Duyệt i từ 0, gặp a[i] == x thì in i + 1 và break; dùng for … else hoặc biến cờ.', sol: 'a = list(map(int, input().split()))\nx = int(input())\nvt = -1\nfor i in range(len(a)):\n    if a[i] == x:\n        vt = i + 1\n        break\nprint(vt)' },
        { lang: 'py', title: 'Tìm kiếm nhị phân', t: 'Dòng 1: dãy số nguyên **tăng dần, khác nhau**. Dòng 2: x. In vị trí (từ 1) của x hoặc `-1`. Hãy dùng tìm kiếm nhị phân.', s: 'a = list(map(int, input().split()))\nx = int(input())\n', tests: [{ i: '1 3 5 7 9 11\n7', o: '4' }, { i: '1 3 5 7 9 11\n4', o: '-1' }, { i: '2 4\n2', o: '1' }, { i: '10 20 30 40 50 60 70 80\n80', o: '8' }], hint: 'Dùng khung l, r, m ở thẻ lý thuyết; nhớ in m + 1.', sol: 'a = list(map(int, input().split()))\nx = int(input())\nl, r, kq = 0, len(a) - 1, -1\nwhile l <= r:\n    m = (l + r) // 2\n    if a[m] == x:\n        kq = m + 1\n        break\n    elif a[m] < x:\n        l = m + 1\n    else:\n        r = m - 1\nprint(kq)' }
      ],
      q: [
        { q: 'Tìm kiếm nhị phân yêu cầu dãy phải…', o: ['đã được sắp xếp', 'có số phần tử chẵn', 'gồm số dương', 'không có số 0'], a: 0 },
        { q: 'Với dãy 1024 phần tử đã sắp xếp, tìm kiếm nhị phân cần tối đa khoảng bao nhiêu lần so sánh?', n: 11, tol: 1, e: 'log₂1024 = 10, cộng thêm 1 lần cuối → khoảng 10–11.' },
        { q: 'Độ phức tạp của tìm kiếm tuần tự là', o: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], a: 0 }
      ] },
    { n: 'Sắp xếp: nổi bọt, chọn & sorted()', i: '📊',
      th: [
        ['🫧', 'Sắp xếp nổi bọt (Bubble sort)', 'Đổi chỗ hai phần tử **kề nhau** nếu sai thứ tự; lặp lại cho đến khi không còn đổi chỗ.\nĐộ phức tạp **O(n²)**.'],
        ['👆', 'Sắp xếp chọn (Selection sort)', 'Mỗi lượt chọn phần tử **nhỏ nhất** trong phần chưa sắp xếp đưa lên đầu.'],
        ['⚡', 'Hàm có sẵn', '`sorted(a)` trả danh sách mới; `a.sort()` sắp xếp tại chỗ — dùng thuật toán Timsort **O(n log n)**.\n`sorted(a, reverse=True)` để giảm dần; `key=len` để sắp theo độ dài.']
      ],
      sim: null,
      code: [
        { lang: 'py', title: 'Tự viết Bubble sort', t: 'Đọc dãy số nguyên trên một dòng, sắp xếp **tăng dần** bằng nổi bọt (không dùng sort/sorted) và in ra trên một dòng.', s: 'a = list(map(int, input().split()))\nn = len(a)\n', tests: [{ i: '5 2 9 1 5 6', o: '1 2 5 5 6 9' }, { i: '3 -1 2', o: '-1 2 3' }, { i: '1', o: '1' }], hint: 'Hai vòng for: for i in range(n): for j in range(n - 1 - i): if a[j] > a[j+1]: đổi chỗ.', sol: 'a = list(map(int, input().split()))\nn = len(a)\nfor i in range(n):\n    for j in range(n - 1 - i):\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\nprint(*a)' },
        { lang: 'py', title: 'Top 3 điểm cao', t: 'Đọc dãy điểm (số nguyên) trên một dòng (ít nhất 3 số). In 3 điểm cao nhất theo thứ tự giảm dần.', s: 'a = list(map(int, input().split()))\n', tests: [{ i: '7 9 4 10 8', o: '10 9 8' }, { i: '5 5 5 1', o: '5 5 5' }], hint: 'print(*sorted(a, reverse=True)[:3])', sol: 'a = list(map(int, input().split()))\nprint(*sorted(a, reverse=True)[:3])' }
      ],
      q: [
        { q: 'Độ phức tạp của sắp xếp nổi bọt trong trường hợp xấu nhất là', o: ['O(n²)', 'O(n)', 'O(n log n)', 'O(log n)'], a: 0 },
        { q: 'Sau **lượt 1** nổi bọt tăng dần trên dãy [4, 3, 2, 1], phần tử ở cuối dãy là bao nhiêu?', n: 4, e: 'Phần tử lớn nhất "nổi" về cuối sau lượt đầu.' },
        { q: '`sorted([3, 1, 2])` làm thay đổi danh sách gốc.', tf: false, e: 'sorted() trả về danh sách mới; a.sort() mới sửa tại chỗ.' }
      ] },
    { n: 'Đệ quy', i: '🪆',
      th: [
        ['🪆', 'Hàm gọi chính nó', 'Đệ quy giải bài toán bằng cách đưa về **bài toán nhỏ hơn cùng dạng**.\nCần **điểm dừng** (trường hợp cơ sở), nếu không sẽ lỗi RecursionError.'],
        ['🔢', 'Ví dụ Fibonacci', '» def fib(n):\n»     if n <= 1: return n\n»     return fib(n - 1) + fib(n - 2)\nF: 0, 1, 1, 2, 3, 5, 8, 13…'],
        ['🐢', 'Nhược điểm & cải tiến', 'fib(n) đệ quy thuần tính lại rất nhiều lần (O(2ⁿ)). Lưu kết quả đã tính (**ghi nhớ / quy hoạch động**) giúp chạy O(n).']
      ],
      code: [
        { lang: 'py', title: 'Fibonacci', t: 'Đọc n (0 ≤ n ≤ 80). In F(n) với F(0)=0, F(1)=1. Gợi ý: dùng vòng lặp hoặc đệ quy có nhớ để đủ nhanh.', s: 'n = int(input())\n', tests: [{ i: '10', o: '55' }, { i: '0', o: '0' }, { i: '1', o: '1' }, { i: '80', o: '23416728348467685' }], hint: 'a, b = 0, 1; lặp n lần: a, b = b, a + b; in a.', sol: 'n = int(input())\na, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nprint(a)' },
        { lang: 'py', title: 'Tổng chữ số đệ quy', t: 'Viết hàm đệ quy `tcs(n)` tính tổng chữ số của n (n ≥ 0). Đọc n và in kết quả.', s: 'def tcs(n):\n    pass\n\nprint(tcs(int(input())))\n', tests: [{ i: '12345', o: '15' }, { i: '0', o: '0' }, { i: '909', o: '18' }], hint: 'if n < 10: return n; return n % 10 + tcs(n // 10)', sol: 'def tcs(n):\n    if n < 10:\n        return n\n    return n % 10 + tcs(n // 10)\n\nprint(tcs(int(input())))' }
      ],
      q: [
        { q: 'Thành phần bắt buộc của một hàm đệ quy đúng là', o: ['Trường hợp cơ sở (điểm dừng)', 'Vòng lặp while', 'Biến toàn cục', 'Lệnh print'], a: 0 },
        { q: 'F(7) của dãy Fibonacci (F(0)=0, F(1)=1) bằng bao nhiêu?', n: 13 },
        { q: 'Đệ quy không có điểm dừng sẽ gây lỗi gì trong Python?', o: ['RecursionError', 'SyntaxError', 'IndexError', 'Không lỗi'], a: 0 }
      ] },
    { n: 'Thuật toán tham lam', i: '💰',
      th: [
        ['💰', 'Ý tưởng tham lam', 'Ở mỗi bước chọn phương án **tốt nhất ngay lúc đó**, hi vọng đạt kết quả tốt nhất chung cuộc.'],
        ['🪙', 'Đổi tiền', 'Với mệnh giá 500, 200, 100, 50, 20, 10: luôn lấy tờ **lớn nhất** có thể → số tờ ít nhất.\nChú ý: tham lam **không phải lúc nào cũng đúng** (ví dụ mệnh giá 1, 3, 4 với số tiền 6).'],
        ['📅', 'Xếp lịch hoạt động', 'Chọn hoạt động **kết thúc sớm nhất** trước → được nhiều hoạt động không trùng nhau nhất.']
      ],
      code: [
        { lang: 'py', title: 'Đổi tiền ít tờ nhất', t: 'Mệnh giá (nghìn đồng): 500 200 100 50 20 10 5 2 1. Đọc số tiền n (nghìn đồng). In số tờ ít nhất.', s: 'n = int(input())\nmenh_gia = [500, 200, 100, 50, 20, 10, 5, 2, 1]\n', tests: [{ i: '1234', o: '7' }, { i: '7', o: '2' }, { i: '1000', o: '2' }, { i: '389', o: '8' }], hint: 'Với mỗi mệnh giá m: dem += n // m; n %= m', sol: 'n = int(input())\nmenh_gia = [500, 200, 100, 50, 20, 10, 5, 2, 1]\ndem = 0\nfor m in menh_gia:\n    dem += n // m\n    n %= m\nprint(dem)' }
      ],
      q: [
        { q: 'Mệnh giá {1, 3, 4}, đổi 6 đồng. Tham lam (lấy 4 trước) dùng mấy đồng xu?', n: 3, e: '4 + 1 + 1 = 3 xu, trong khi tối ưu là 3 + 3 = 2 xu.' },
        { q: 'Bài xếp lịch chọn nhiều hoạt động nhất: nên sắp theo', o: ['thời điểm kết thúc tăng dần', 'thời điểm bắt đầu tăng dần', 'độ dài giảm dần', 'tên hoạt động'], a: 0 },
        { q: 'Thuật toán tham lam luôn cho kết quả tối ưu.', tf: false }
      ] }
  ]
},
{
  id: 'js-basic', subj: 'it', icon: '🟨', name: 'JavaScript cho người mới', lv: 'THCS – THPT', diff: 2,
  desc: 'Ngôn ngữ của web: biến, điều kiện, vòng lặp, hàm, mảng, đối tượng — chạy ngay trong trình duyệt.',
  lessons: [
    { n: 'console.log, biến let & const', i: '🟨',
      th: [
        ['🌐', 'JavaScript ở đâu?', 'JavaScript (JS) chạy trong **mọi trình duyệt**, giúp trang web tương tác: nút bấm, trò chơi, hoạt hình…'],
        ['🖨️', 'In kết quả', '» console.log("Xin chào!")\nTrong LearnVerse, `print(...)` cũng in được, và `input()` đọc **một dòng** dữ liệu vào (luôn là chuỗi).'],
        ['📦', 'let và const', '`let` tạo biến **thay đổi được**; `const` tạo hằng **không gán lại**.\n» let diem = 8;\n» const PI = 3.14;'],
        ['🔄', 'Đổi chuỗi sang số', '`Number("12")` → 12, `parseInt("12")`, `parseFloat("3.5")`.\nChú ý: `"2" + 3` = "23" (nối chuỗi), còn `"2" * 3` = 6.']
      ],
      code: [
        { lang: 'js', title: 'Tổng hai số (JS)', t: 'Đọc hai số nguyên (mỗi số một dòng) bằng `input()`, in tổng.', s: 'const a = Number(input());\n', tests: [{ i: '3\n5', o: '8' }, { i: '-2\n10', o: '8' }, { i: '100\n23', o: '123' }], hint: 'const b = Number(input()); console.log(a + b);', sol: 'const a = Number(input());\nconst b = Number(input());\nconsole.log(a + b);' }
      ],
      q: [
        { q: '`"2" + 3` trong JavaScript cho kết quả gì?', o: ['"23"', '5', 'Báo lỗi', 'NaN'], a: 0 },
        { q: 'Từ khóa nào tạo hằng không thể gán lại?', o: ['const', 'let', 'var', 'static'], a: 0 },
        { q: '`Number("abc")` cho kết quả', o: ['NaN', '0', 'undefined', '"abc"'], a: 0, e: 'NaN = Not a Number.' }
      ] },
    { n: 'Điều kiện & vòng lặp', i: '🔁',
      th: [
        ['🔀', 'if / else if / else', '» if (d >= 8) { … } else if (d >= 5) { … } else { … }\nĐiều kiện đặt trong **ngoặc tròn**, khối lệnh trong **ngoặc nhọn**.'],
        ['⚖️', '=== thay cho ==', '`===` so sánh **cả giá trị lẫn kiểu**: `5 === "5"` là false, còn `5 == "5"` là true. Nên dùng `===`.'],
        ['🔁', 'Vòng lặp for', '» for (let i = 1; i <= 5; i++) {\n»   console.log(i);\n» }\n`while (đk) { … }` tương tự Python.']
      ],
      code: [
        { lang: 'js', title: 'FizzBuzz', t: 'Đọc n. In các số từ 1 đến n, mỗi số một dòng, nhưng: chia hết cho 15 in `FizzBuzz`, chia hết cho 3 in `Fizz`, chia hết cho 5 in `Buzz`.', s: 'const n = Number(input());\n', tests: [{ i: '15', o: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' }, { i: '5', o: '1\n2\nFizz\n4\nBuzz' }], hint: 'Kiểm tra i % 15 === 0 trước, rồi đến 3, rồi 5.', sol: 'const n = Number(input());\nfor (let i = 1; i <= n; i++) {\n  if (i % 15 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}' }
      ],
      q: [
        { q: '`5 === "5"` có giá trị', o: ['false', 'true', 'undefined', 'Báo lỗi'], a: 0 },
        { q: 'Vòng `for (let i = 0; i < 4; i++)` chạy bao nhiêu lần?', n: 4 },
        { q: '`i++` tương đương `i = i + 1`.', tf: true }
      ] },
    { n: 'Hàm & mảng', i: '🧺',
      th: [
        ['🧩', 'Khai báo hàm', '» function binhPhuong(x) { return x * x; }\n» const cong = (a, b) => a + b;  // hàm mũi tên'],
        ['🧺', 'Mảng', '» const a = [3, 1, 4];\n`a.length`, `a.push(5)`, `a[0]`. Duyệt: `for (const x of a) { … }`'],
        ['✨', 'map, filter, reduce', '- `a.map(x => x * 2)` → nhân đôi từng phần tử\n- `a.filter(x => x % 2 === 0)` → lọc số chẵn\n- `a.reduce((s, x) => s + x, 0)` → tổng'],
        ['📥', 'Đọc dãy số', '» const a = input().split(" ").map(Number);']
      ],
      code: [
        { lang: 'js', title: 'Trung bình cộng', t: 'Đọc dãy số trên một dòng. In trung bình cộng làm tròn 2 chữ số bằng `toFixed(2)`.', s: 'const a = input().split(" ").map(Number);\n', tests: [{ i: '8 9 10', o: '9.00' }, { i: '7 8', o: '7.50' }, { i: '1 2 2', o: '1.67' }], hint: 'const tb = a.reduce((s, x) => s + x, 0) / a.length; console.log(tb.toFixed(2));', sol: 'const a = input().split(" ").map(Number);\nconst tb = a.reduce((s, x) => s + x, 0) / a.length;\nconsole.log(tb.toFixed(2));' },
        { lang: 'js', title: 'Bình phương số chẵn', t: 'Đọc dãy số nguyên trên một dòng. In bình phương của các số chẵn, cách nhau dấu cách (dùng filter + map + join).', s: 'const a = input().split(" ").map(Number);\n', tests: [{ i: '1 2 3 4', o: '4 16' }, { i: '6 -2 5', o: '36 4' }], hint: 'a.filter(x => x % 2 === 0).map(x => x * x).join(" ")', sol: 'const a = input().split(" ").map(Number);\nconsole.log(a.filter(x => x % 2 === 0).map(x => x * x).join(" "));' }
      ],
      q: [
        { q: '`[1, 2, 3].map(x => x * 10)` trả về', o: ['[10, 20, 30]', '60', '[1, 2, 3, 10]', '[11, 12, 13]'], a: 0 },
        { q: '`[5, 6, 7].length` bằng bao nhiêu?', n: 3 },
        { q: '`[1, 2, 3, 4].reduce((s, x) => s + x, 0)` bằng bao nhiêu?', n: 10 }
      ] },
    { n: 'Đối tượng & điều khiển trang web (DOM)', i: '🖱️',
      th: [
        ['🗂️', 'Đối tượng (object)', '» const hs = { ten: "An", diem: 9 };\nTruy cập `hs.ten`, sửa `hs.diem = 10`.'],
        ['🌳', 'DOM là gì?', 'Trình duyệt biến HTML thành cây đối tượng (DOM). JS có thể **tìm** và **sửa** phần tử:\n» const h = document.querySelector("h1");\n» h.textContent = "Chào!";'],
        ['🖱️', 'Bắt sự kiện', '» nut.addEventListener("click", () => {\n»   dem++;\n»   nut.textContent = dem;\n» });'],
        ['🎨', 'Đổi giao diện', '`el.style.color = "red"`, `el.classList.toggle("an")` — thử ngay ở **Sân chơi code** với ví dụ “Nút bấm đếm”.']
      ],
      mod: 'code', labTip: 'Mở Sân chơi code, chọn ví dụ “Nút bấm đếm” hoặc “Danh sách việc cần làm”, đọc phần JavaScript và thử sửa.',
      q: [
        { q: 'Lệnh nào lấy phần tử đầu tiên khớp bộ chọn CSS?', o: ['document.querySelector()', 'document.getAll()', 'window.find()', 'console.select()'], a: 0 },
        { q: 'Để chạy hàm khi người dùng bấm nút, ta dùng', o: ['addEventListener("click", …)', 'onload()', 'setTimeout()', 'return click'], a: 0 },
        { q: 'Với `const hs = { ten: "An" }`, `hs.ten` trả về "An".', tf: true }
      ] }
  ]
},
{
  id: 'web-basic', subj: 'it', icon: '🌐', name: 'Làm trang web với HTML & CSS', lv: 'Mọi trình độ', diff: 1,
  desc: 'Tự tay làm trang web đầu tiên: thẻ HTML, định dạng CSS, bố cục flex — thực hành ở Sân chơi code.',
  lessons: [
    { n: 'Thẻ HTML cơ bản', i: '🏷️',
      th: [
        ['🏷️', 'HTML là “bộ khung”', 'Trang web được viết bằng **thẻ**: `<h1>Tiêu đề</h1>`, `<p>Đoạn văn</p>`.\nThẻ mở `<p>` và thẻ đóng `</p>` bao quanh nội dung.'],
        ['🧱', 'Các thẻ hay dùng', '- `<h1>…<h6>` tiêu đề\n- `<p>` đoạn văn, `<b>` in đậm\n- `<a href="…">` liên kết\n- `<img src="…" alt="…">` hình ảnh\n- `<ul><li>` danh sách\n- `<button>` nút bấm'],
        ['📄', 'Cấu trúc trang', '» <!DOCTYPE html>\n» <html> <head> … </head> <body> … </body> </html>\nPhần **body** là nội dung người xem thấy.']
      ],
      mod: 'code', labTip: 'Vào Sân chơi code, xóa hết rồi gõ một trang giới thiệu bản thân có <h1>, <p>, <ul> và một <button>.',
      q: [
        { q: 'Thẻ nào tạo **liên kết**?', o: ['<a>', '<link>', '<p>', '<href>'], a: 0 },
        { q: 'Thuộc tính `alt` của thẻ img dùng để', o: ['mô tả ảnh khi ảnh không hiện / cho người khiếm thị', 'đổi kích thước ảnh', 'tạo viền', 'chèn chú thích phía trên'], a: 0 },
        { q: 'Thẻ `<h1>` là tiêu đề nhỏ nhất.', tf: false, e: '<h1> lớn nhất, <h6> nhỏ nhất.' }
      ] },
    { n: 'Định dạng với CSS', i: '🎨',
      th: [
        ['🎨', 'CSS là “trang phục”', '» h1 { color: tomato; font-size: 32px; }\n**Bộ chọn** `h1` + các cặp **thuộc tính: giá trị;**'],
        ['🎯', 'Bộ chọn', '- `p` chọn mọi thẻ p\n- `.nut` chọn class="nut"\n- `#logo` chọn id="logo"'],
        ['📦', 'Mô hình hộp', 'Mỗi phần tử là một hộp: **content → padding → border → margin** (từ trong ra ngoài).'],
        ['📐', 'Bố cục Flexbox', '» .hang { display: flex; gap: 12px; justify-content: center; }\nXếp các phần tử con thành hàng ngang, căn giữa dễ dàng.']
      ],
      mod: 'code', labTip: 'Trong Sân chơi code, chọn ví dụ “Hoạt hình CSS” và thử đổi màu, kích thước, tốc độ animation.',
      q: [
        { q: 'Bộ chọn `.the` chọn phần tử nào?', o: ['Phần tử có class="the"', 'Phần tử có id="the"', 'Thẻ <the>', 'Mọi phần tử'], a: 0 },
        { q: 'Thứ tự mô hình hộp từ trong ra ngoài là', o: ['content → padding → border → margin', 'margin → border → padding → content', 'content → margin → border → padding', 'padding → content → border → margin'], a: 0 },
        { q: '`display: flex` giúp xếp các phần tử con theo hàng ngang.', tf: true }
      ] },
    { n: 'Trang web thích ứng điện thoại', i: '📱',
      th: [
        ['📱', 'Responsive là gì?', 'Trang tự co giãn đẹp trên **máy tính, máy tính bảng, điện thoại**.\nThêm vào head:\n» <meta name="viewport" content="width=device-width, initial-scale=1">'],
        ['📏', 'Đơn vị linh hoạt', '`%`, `vw`, `rem`, `max-width: 100%` cho ảnh — tránh độ rộng cố định quá lớn.'],
        ['🧷', 'Media query', '» @media (max-width: 600px) {\n»   .cot { width: 100%; }\n» }\nCSS bên trong chỉ áp dụng khi màn hình ≤ 600px.']
      ],
      mod: 'code',
      q: [
        { q: 'Media query `@media (max-width: 600px)` áp dụng khi', o: ['màn hình rộng ≤ 600px', 'màn hình rộng ≥ 600px', 'luôn luôn', 'khi in trang'], a: 0 },
        { q: 'Đặt `max-width: 100%` cho ảnh giúp ảnh không tràn khỏi khung.', tf: true },
        { q: 'Thẻ meta viewport nằm trong phần nào?', o: ['<head>', '<body>', '<footer>', '<script>'], a: 0 }
      ] }
  ]
},
{
  id: 'it-basic', subj: 'it', icon: '🖥️', name: 'Tin học: máy tính, dữ liệu & an toàn mạng', lv: 'Lớp 6 – 10', diff: 1,
  desc: 'Hệ nhị phân, phần cứng – phần mềm, Internet và cách bảo vệ bản thân trên mạng.',
  lessons: [
    { n: 'Hệ nhị phân & đơn vị dữ liệu', i: '0️⃣',
      th: [
        ['💡', 'Máy tính hiểu 0 và 1', 'Mọi dữ liệu (chữ, ảnh, nhạc) đều được mã hóa thành dãy **bit** 0/1 — giống đèn tắt/bật.'],
        ['🔢', 'Đổi nhị phân → thập phân', 'Mỗi vị trí là một lũy thừa của 2:\n» 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11'],
        ['🔁', 'Đổi thập phân → nhị phân', 'Chia liên tiếp cho 2, ghi số dư, đọc **ngược từ dưới lên**:\n» 13 → 1101₂'],
        ['💾', 'Đơn vị đo', '1 byte = 8 bit; 1 KB = 1024 byte; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.']
      ],
      q: [
        { q: 'Số nhị phân `1010₂` bằng bao nhiêu trong hệ thập phân?', n: 10 },
        { q: 'Số nhị phân `11111₂` bằng bao nhiêu?', n: 31 },
        { q: '1 byte gồm bao nhiêu bit?', n: 8 },
        { q: 'Số 6 trong hệ nhị phân là', o: ['110', '101', '011', '111'], a: 0 },
        { q: '2 GB bằng bao nhiêu MB?', n: 2048 }
      ] },
    { n: 'Phần cứng & phần mềm', i: '🧩',
      th: [
        ['🧠', 'CPU – bộ não', 'Bộ xử lý trung tâm thực hiện các phép tính và điều khiển máy.'],
        ['🗄️', 'Bộ nhớ', '- **RAM**: bộ nhớ trong, nhanh, **mất dữ liệu khi tắt máy**\n- **ROM**: lưu chương trình khởi động\n- **Ổ cứng HDD/SSD**: lưu trữ lâu dài'],
        ['⌨️', 'Thiết bị vào/ra', 'Vào: bàn phím, chuột, micro, máy quét. Ra: màn hình, loa, máy in.'],
        ['💿', 'Phần mềm', '**Hệ điều hành** (Windows, macOS, Android, Linux) quản lý máy; **phần mềm ứng dụng** phục vụ công việc cụ thể (Word, trình duyệt, game).']
      ],
      q: [
        { q: 'Bộ nhớ nào mất dữ liệu khi tắt nguồn?', o: ['RAM', 'ROM', 'SSD', 'USB'], a: 0 },
        { q: 'Thiết bị nào là thiết bị **vào**?', o: ['Micro', 'Loa', 'Máy in', 'Màn hình'], a: 0 },
        { q: 'Android là một hệ điều hành.', tf: true }
      ] },
    { n: 'An toàn trên Internet', i: '🛡️',
      th: [
        ['🔐', 'Mật khẩu mạnh', 'Dài **≥ 12 ký tự**, kết hợp chữ hoa, thường, số, ký hiệu. Không dùng ngày sinh, không dùng chung cho nhiều tài khoản. Bật **xác thực 2 lớp**.'],
        ['🎣', 'Lừa đảo (phishing)', 'Tin nhắn “trúng thưởng”, “tài khoản bị khóa” kèm đường link lạ → **không bấm**, kiểm tra kỹ địa chỉ trang web, không cung cấp mã OTP cho bất kỳ ai.'],
        ['🙈', 'Bảo vệ thông tin cá nhân', 'Không đăng địa chỉ nhà, số điện thoại, lịch trình. Gặp bắt nạt qua mạng: **chụp lại, chặn, báo người lớn tin cậy**.'],
        ['©️', 'Bản quyền & thông tin giả', 'Ghi nguồn khi dùng tài liệu người khác. Kiểm chứng tin tức từ nhiều nguồn chính thống trước khi chia sẻ.']
      ],
      q: [
        { q: 'Mật khẩu nào **mạnh nhất**?', o: ['T@oX3_m4y-Bay!26', '12345678', 'hoanganh2009', 'password'], a: 0 },
        { q: 'Có người tự xưng nhân viên ngân hàng xin mã OTP, bạn nên', o: ['Không cung cấp và báo người thân / ngân hàng', 'Gửi ngay để tránh khóa tài khoản', 'Gửi một nửa mã', 'Hỏi lại tên rồi gửi'], a: 0 },
        { q: 'Dùng một mật khẩu cho mọi tài khoản là an toàn vì dễ nhớ.', tf: false }
      ] }
  ]
}
);
