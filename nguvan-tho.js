/* Ngữ văn 9 – Dạng bài đọc hiểu về thơ (các thể thơ) + Kiến thức tiếng Việt + Đề luyện + Nghị luận xã hội dạng 3.
   Nguồn: tập phiếu ôn luyện học sinh chụp. Kĩ năng được tóm lược lại; đáp án lấy theo “Gợi ý trả lời” trong phiếu.
   Bản quyền: chỉ chép nguyên văn bài thơ đã hết bản quyền (Khóc Dương Khuê – Nguyễn Khuyến). Các bài thơ của tác giả
   còn bảo hộ (Nguyễn Duy, Phan Thị Thanh Nhàn, Nguyễn Việt Chiến, Xuân Quỳnh, Lưu Quang Vũ, Nguyễn Văn Song) không chép lại:
   trang ghi nguồn, học sinh đọc văn bản trong tập phiếu; câu hỏi chỉ mô tả câu thơ được hỏi. */
(function(){
'use strict';
const T=window.NV_THO={};
/* ---------- PHẦN A: 20 dạng câu hỏi theo cấp độ ---------- */
T.dang=[
 {cap:'Nhận biết',L:[
  ['Xác định thể thơ',['Đếm số tiếng mỗi dòng và số dòng.','Lục bát: dòng 6 tiếng – dòng 8 tiếng nối tiếp.','Song thất lục bát: cặp hai dòng 7 tiếng rồi cặp 6 – 8, luân phiên cả bài.','Thơ 4, 5, 6, 7, 8 chữ: gọi theo số tiếng mỗi dòng.','Tự do: số tiếng, số dòng không theo quy định, dài ngắn khác nhau.']],
  ['Xác định vần',['Vần chân: gieo ở cuối dòng thơ.','Vần lưng: gieo ở giữa dòng thơ (lục bát: tiếng 6 dòng 8 vần với tiếng 6 dòng 6).','Vần liền: gieo liên tiếp ở các dòng kề nhau.','Vần cách: gieo cách dòng, không liên tiếp.']],
  ['Xác định nhịp',['Thơ 4 chữ: thường nhịp chẵn 2/2.','Thơ 5 chữ: 2/3, 3/2.','Thơ 6 chữ: 2/2/2, 2/4, 4/2; nhịp lẻ 3/3.','Thơ 7 chữ: 2/2/3, 3/2/2, 4/3, 3/4.','Thơ 8 chữ: 2/2/2/2, 4/4; nhịp lẻ 3/5, 5/3.','Lục bát: nhịp chẵn 2/2/2, 2/4, 4/4.','Song thất lục bát: dòng 7 nhịp 3/4 hoặc 2/2/3; cặp lục bát nhịp chẵn.','Tự do: nhịp linh hoạt theo cảm xúc.']],
  ['Xác định nhân vật trữ tình (chủ thể trữ tình)',['Là người bộc lộ cảm xúc trong bài – có thể là một nhân vật hoặc chính tác giả.','Tự hỏi: “Bài thơ là lời của ai?”','Có đại từ xưng hô (tôi, con, cháu, mẹ…) → nhân vật trữ tình xuất hiện trực tiếp là người xưng hô đó.','Không có đại từ xưng hô → nhân vật trữ tình xuất hiện gián tiếp, chính là tác giả.']],
  ['Xác định đối tượng trữ tình (nhân vật trong thơ trữ tình)',['Là đối tượng được dành tình cảm, hoặc khơi dậy cảm xúc, tâm trạng của chủ thể trữ tình.','Tự hỏi: “Bài thơ nói với ai? Nói về ai?”','Có thể là con người, cảnh vật, sự việc hay bất cứ điều gì nhà thơ muốn gửi gắm cảm xúc.']],
  ['Chỉ ra từ ngữ, hình ảnh trong khổ thơ / bài thơ',['Tìm hình ảnh (cảnh vật, con người): thường là danh từ, cụm danh từ.','Từ ngữ miêu tả ngoại hình, tính chất: tính từ, cụm tính từ.','Từ ngữ miêu tả tâm trạng, cử chỉ, hành động: động từ, cụm động từ.','Lưu ý: chỉ ghi đúng từ ngữ, không chép nguyên cả câu thơ, khổ thơ.']],
  ['Chỉ ra yếu tố miêu tả và tự sự trong thơ',['Miêu tả: tái hiện cảnh vật, con người – dấu hiệu là danh từ/cụm danh từ đi với tính từ/cụm tính từ.','Tự sự: kể sự việc, nhân vật – có sự việc, cốt truyện, nhân vật với cử chỉ, hành động, lời nói (động từ, cụm động từ).']],
  ['Chỉ ra biện pháp tu từ, đặc biệt về cách dùng từ',['Gọi đúng tên biện pháp tu từ và ghi ra từ, cụm từ thể hiện.','Cách dùng từ theo cấu tạo: từ đơn, từ ghép, từ láy.','Theo chức năng ngữ pháp: danh từ, động từ, tính từ, phó từ, đại từ, quan hệ từ, trợ từ, thán từ.','Theo nguồn gốc: từ mượn, từ Hán Việt.','Theo nghĩa: đồng âm, đồng nghĩa, trái nghĩa, nghĩa gốc – nghĩa chuyển.']]]},
 {cap:'Thông hiểu',L:[
  ['Nêu cảm hứng chủ đạo',['Là trạng thái tình cảm mãnh liệt, say đắm xuyên suốt bài thơ, gắn với một tư tưởng, đánh giá và tác động đến cảm xúc người đọc.','Các hướng thường gặp: xót xa, thương cảm, ngậm ngùi, tiếc nhớ…; tự hào, trân trọng, ngưỡng mộ…; thiết tha yêu đời, yêu cuộc sống, yêu quê hương…']],
  ['Nêu mạch cảm xúc',['Đọc toàn bài, xác định cảm xúc chủ đạo của từng khổ, từng phần.','Chú ý từ ngữ cảm xúc, hình ảnh nổi bật trong mỗi khổ.','Mạch cảm xúc thường theo trình tự thời gian – không gian, hoặc trình tự tâm lí (trạng thái, tâm trạng).']],
  ['Nêu chủ đề',['Chủ đề là vấn đề chủ yếu, trọng tâm được tô đậm.','Tự hỏi: bài thơ viết về vấn đề gì? Qua đó tác giả muốn thể hiện, gửi gắm điều gì?']],
  ['Giải thích ý nghĩa, giá trị của hình ảnh, chi tiết, câu thơ',['Nêu nghĩa chính (nghĩa thực): điều nhà thơ nói trực tiếp bằng từ ngữ.','Nêu nghĩa chuyển (nghĩa hàm ẩn): điều nhà thơ gửi gắm, tình cảm của nhà thơ.']],
  ['Nêu tác dụng của hình ảnh tượng trưng',['Chỉ ra hình ảnh mang ý nghĩa tượng trưng (chi tiết, hình ảnh cụ thể).','Về nội dung: làm nổi bật nghĩa tả thực và nghĩa biểu tượng, cảm xúc của nhân vật trữ tình; qua đó thấy tình cảm, tài năng tác giả.','Về nghệ thuật: câu thơ sinh động, hấp dẫn, gợi cảm, tạo liên tưởng sâu sắc.']],
  ['Chỉ ra tác dụng của yếu tố tự sự và miêu tả',['Tự sự: giúp hình dung rõ sự việc, nhân vật trong thơ.','Miêu tả: sự vật, sự việc hiện lên sinh động, giàu hình tượng.','Sự kết hợp hai yếu tố góp phần thể hiện tình cảm, cảm xúc của nhà thơ.']],
  ['Nêu tác dụng của biện pháp tu từ, cách dùng từ',['Gọi đúng tên biện pháp / từ loại / loại từ và chỉ ra dấu hiệu (từ ngữ thể hiện).','Về nội dung: gợi hình dung, nhấn mạnh, làm nổi bật đối tượng được nói đến; qua đó thể hiện tình cảm của tác giả (yêu mến, trân trọng, tự hào, xót thương…).','Về nghệ thuật: diễn đạt sinh động, hấp dẫn, tăng sức gợi hình gợi cảm; hàm súc, uyển chuyển hay dí dỏm; tạo nhịp điệu, giọng điệu, tính liên kết… – chọn ý hợp với từng biện pháp.']],
  ['Nhận xét tình cảm, cảm xúc của nhân vật trữ tình',['Chỉ ra đặc điểm tình cảm: xót xa, thương cảm, nhớ nhung…; tự hào, kính trọng…; thiết tha yêu đời, yêu quê hương…','Nhận xét: chân thành, sâu sắc; thiết tha, giàu giá trị nhân văn…']]]},
 {cap:'Vận dụng',L:[
  ['Rút ra bài học cho bản thân',['Nêu ít nhất 2 bài học: bài học nhận thức (em hiểu, em càng trân trọng, biết ơn…) và bài học hành động (em cần, em sẽ…), hướng về giá trị tốt đẹp.','Lí giải trong 2 – 3 câu: vì sao bài học có ý nghĩa với em.']],
  ['Nêu thông điệp tác giả gửi đến người đọc',['Nêu ít nhất 2 thông điệp dạng “Chúng ta cần/nên…”, “Chúng ta phải/hãy…”.','Lí giải trong 2 – 3 câu: thông điệp đó quan trọng vì sao.']],
  ['Bày tỏ quan điểm đồng tình hoặc không đồng tình',['Nêu rõ: đồng tình / không đồng tình / vừa đồng tình vừa không đồng tình.','Lí giải: đồng tình → chỉ ra tính đúng đắn, tầm quan trọng; không đồng tình → chỉ ra mặt trái; vừa… vừa… → kết hợp cả hai.']],
  ['Liên hệ thực tế, đề xuất cách ứng xử / giải pháp',['Nêu tính cấp thiết của vấn đề trong 1 – 2 câu.','Đề xuất 2 – 3 giải pháp hợp yêu cầu: trước mắt (việc nhỏ, gần gũi, làm hằng ngày) và lâu dài (cần nỗ lực bền bỉ, phối hợp nhiều người).']]]}];

/* ---------- KIẾN THỨC TIẾNG VIỆT: 12 biện pháp tu từ (ví dụ chọn từ ca dao và tác phẩm đã hết bản quyền) ---------- */
T.bptt=[
 ['So sánh','Đối chiếu sự vật, sự việc này với sự vật, sự việc khác có nét tương đồng.','Tăng sức gợi hình, gợi cảm, giúp sự vật cụ thể, sinh động; gợi liên tưởng; thể hiện tình cảm người viết.','Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra (ca dao)'],
 ['Nhân hóa','Gọi hoặc tả con vật, cây cối, đồ vật… bằng từ ngữ vốn dùng cho con người.','Sự vật sinh động, gần gũi với con người; gợi liên tưởng; thể hiện tình cảm người viết.','Trâu ơi ta bảo trâu này / Trâu ra ngoài ruộng trâu cày với ta (ca dao)'],
 ['Ẩn dụ','Gọi tên sự vật, hiện tượng này bằng tên sự vật, hiện tượng khác có nét tương đồng.','Tăng sức gợi hình, gợi cảm, hàm súc; cần nói rõ hình ảnh ẩn dụ cho điều gì.','Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền (ca dao – thuyền: người đi, bến: người ở lại)'],
 ['Hoán dụ','Dùng tên sự vật, hiện tượng này để gọi sự vật, hiện tượng khác có quan hệ gần gũi (tương cận).','Gợi hình, gợi cảm, diễn đạt ngắn gọn; nói rõ hình ảnh hoán dụ chỉ điều gì.','Nhà có năm miệng ăn (“miệng ăn” – bộ phận chỉ người)'],
 ['Điệp ngữ','Lặp lại một từ hoặc cụm từ nhiều lần trong câu, đoạn.','Nhấn mạnh, khẳng định; liệt kê; tạo nhịp điệu; thể hiện tình cảm.','Nhớ ai bổi hổi bồi hồi / Như đứng đống lửa, như ngồi đống than (ca dao – lặp “như”)'],
 ['Liệt kê','Sắp xếp nối tiếp hàng loạt từ, cụm từ cùng loại.','Diễn tả đầy đủ, nhiều mặt; nhấn mạnh ý, làm rõ nhận định.','Trong vườn có cam, có bưởi, có na, có ổi (ví dụ tự đặt)'],
 ['Nói quá','Phóng đại tính chất, quy mô của đối tượng.','Nhấn mạnh, gây ấn tượng, tăng sức biểu cảm hoặc gây cười.','Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày (ca dao)'],
 ['Nói giảm nói tránh','Nói nhẹ đi quy mô, tính chất, hoặc tránh nói thẳng điều muốn nói.','Giảm bớt đau buồn, nặng nề; tránh thô tục, thiếu lịch sự.','Bác Dương thôi đã thôi rồi (Nguyễn Khuyến – “thôi” thay cho “mất”)'],
 ['Đảo ngữ','Thay đổi vị trí thông thường của từ ngữ trong câu.','Nhấn mạnh đặc điểm, hoạt động, trạng thái; gợi ấn tượng; bộc lộ cảm xúc.','Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà (Bà Huyện Thanh Quan)'],
 ['Chơi chữ','Vận dụng khéo léo đặc điểm âm, nghĩa của từ.','Tạo liên tưởng bất ngờ, thú vị, dí dỏm.','Anh Hươu đi chợ Đồng Nai / Bước qua Bến Nghé ngồi nhai thịt bò (ca dao – tên con vật trong địa danh)'],
 ['Điệp thanh, điệp vần','Điệp thanh: lặp các thanh cùng loại (bằng hoặc trắc). Điệp vần: dùng các âm tiết có vần giống nhau.','Tăng tính nhạc, gây ấn tượng thẩm mĩ; thể hiện cảm xúc người viết.','Điệp vần “eo”: Ao thu lạnh lẽo nước trong veo / Một chiếc thuyền câu bé tẻo teo (Nguyễn Khuyến). Điệp thanh bằng (tự đặt): “Chiều mênh mông trên sông trôi lơ thơ”.'],
 ['Câu hỏi tu từ','Câu hỏi không nhằm hỏi mà để khẳng định, phủ định, bộc lộ cảm xúc.','Thu hút sự chú ý, làm lời nói uyển chuyển, giàu sắc thái biểu cảm.','Làm sao bác vội về ngay (Nguyễn Khuyến – hỏi để bộc lộ nỗi đau, sự bàng hoàng)']];
T.dienTich=['Điển tích: câu chuyện trong sách xưa, được dẫn lại cô đọng trong văn bản đời sau.','Điển cố: sự việc hay câu chữ trong sách xưa được dẫn lại; nghĩa rộng hơn điển tích (có thể chỉ là lời thơ, thành ngữ, kinh sách… không gắn với tích truyện). Hai khái niệm gần nhau nên thường gọi chung là “điển”.','Tác dụng: tăng tính hàm súc, uyên bác, gợi liên tưởng phong phú; đôi khi giúp tránh nói thẳng điều thô tục.','Ví dụ trong “Khóc Dương Khuê”: “chén quỳnh tương” (rượu quý), “đông bích, điển phần” (kho sách quý), “dương cửu” (vận rủi) – đều là điển.'];
T.loiDan=['Dẫn trực tiếp: dùng nguyên văn từ ngữ, câu, đoạn của văn bản gốc, đặt trong ngoặc kép.','Dẫn gián tiếp: diễn đạt lại ý của người khác bằng lời của mình nhưng trung thành với ý gốc; không đặt trong ngoặc kép.','Chuyển trực tiếp → gián tiếp: bỏ ngoặc kép và dấu hai chấm, diễn đạt lại nội dung (đổi ngôi xưng, từ chỉ thời gian, nơi chốn cho phù hợp).'];

/* ---------- ĐỀ LUYỆN ---------- */
const PAPER='Bài thơ còn bản quyền nên trang không chép lại. Bạn có thể tự gõ hoặc dán bài thơ từ phiếu vào ô bên dưới để làm bài ngay cạnh câu hỏi.';
T.de=[
 {id:'nv-tho-mh',n:'Minh họa',t:'Hơi ấm ổ rơm',au:'Nguyễn Duy',src:'In trong tập “Cát trắng”, NXB Quân đội nhân dân, 1973',info:'Bài thơ tự do, 3 khổ: người lính lỡ đường gõ cửa nhà tranh ven đồng chiêm xin ngủ nhờ; bà mẹ nghèo lót ổ rơm cho anh nằm; hơi ấm của rơm và tình người khiến anh thao thức. Chú thích trong phiếu: “mê” = nhiều.',
  q:[['1','Xác định thể thơ của bài thơ.','Thể thơ tự do.'],
     ['2','Nhân vật trữ tình trong bài thơ là ai?','Nhân vật “tôi” (tác giả).'],
     ['3','Chỉ ra và nêu tác dụng của yếu tố tự sự trong khổ thơ (1).','– Yếu tố tự sự: có nhân vật (người mẹ, nhân vật “tôi”); có sự việc – trong đêm khuya, “tôi” gõ cửa ngôi nhà tranh nhỏ xin nghỉ nhờ vì lỡ đường; bà mẹ nghèo sẵn sàng đón tiếp, ôm rơm lót ổ cho anh nằm; anh rất cảm động trước tấm lòng bà cụ.\n– Tác dụng: giúp người đọc hình dung rõ sự việc, nhân vật: người mẹ sẵn sàng nhường cơm sẻ áo dù chính mình cũng khó khăn; người mẹ nghèo hiện lên với tấm lòng cao cả, nhân hậu, bình dị, mộc mạc mà chu đáo, ân tình.'],
     ['4','Chỉ ra và nêu tác dụng của các từ láy trong hai câu thơ cuối khổ (2) (nói về hơi ấm của những cọng rơm).','– Từ láy: xơ xác, gầy gò.\n– Tác dụng: gợi hình dung những cọng rơm khô mà đem đến hơi ấm hơn cả chăn đệm dày dặn; từ đó “tôi” liên tưởng tới bà mẹ già nghèo khó nhưng vẫn cho tình thương ấm áp, ấp ủ người lính; thể hiện lòng kính trọng, biết ơn người mẹ; câu thơ sinh động, gợi hình, gợi cảm.'],
     ['5','Chỉ ra và phân tích hiệu quả của biện pháp tu từ trong câu thơ đầu khổ (2) (rơm vàng bọc “tôi”, so với kén bọc tằm).','– Biện pháp so sánh: rơm vàng bọc “tôi” được so sánh với kén bọc tằm.\n– Tác dụng: gợi hình dung “tôi” cảm nhận được hơi ấm của rơm bao bọc mình như kén bọc tằm → cảm nhận mình được người mẹ che chở, bao bọc yêu thương, ấm áp, an toàn; thể hiện lòng biết ơn, trân trọng tình thương của người mẹ; câu thơ giàu hình ảnh, hấp dẫn, tăng sức gợi hình, gợi cảm.'],
     ['6','Vì sao trong hơi ấm hơn nhiều chăn đệm, nhân vật trữ tình lại thao thức? Hình ảnh “hương mật ong của ruộng” thể hiện cảm nhận gì của tác giả khi nằm trong hơi ấm ổ rơm?','– Thao thức vì xúc động khi nhận được sự đùm bọc của bà cụ nghèo; cảm thấy hạnh phúc khi được che chở, yêu thương.\n– “Hương mật ong của ruộng” là hương vị dịu ngọt, thanh đạm, thơm mát mà nhân vật cảm nhận từ mùi rơm rạ, ruộng đồng; đó còn là hương vị ngọt ngào của lòng yêu thương bình dị, chân thành mà bà mẹ quê dành cho đứa con – người lính qua đường.'],
     ['7','Nêu chủ đề của bài thơ.','Với giọng thơ tâm tình, bài thơ làm nổi bật tấm lòng nhân hậu, tràn đầy yêu thương và sẻ chia của người mẹ vùng đồng chiêm dành cho người khách lỡ đường. Qua đó thể hiện sự trân trọng, biết ơn của nhà thơ với tình cảm, tấm lòng lớn lao của người mẹ, của nhân dân, đất nước.'],
     ['8','Nhận xét tình cảm của nhân vật trữ tình trong bài thơ.','– Tình cảm biết ơn, trân trọng người mẹ đã cưu mang, che chở, bao bọc người lính dù không phải con đẻ của mình.\n– Tình cảm giản dị, mộc mạc, có ý nghĩa hình thành nhân cách và giáo dục lối sống đẹp cho thế hệ trẻ.'],
     ['9','Bài học sâu sắc nhất em rút ra qua bài thơ là gì? Lí giải vì sao.','– Bài học: khi gặp khó khăn được người khác giúp đỡ là điều may mắn và quý giá; vì vậy cần ghi nhớ công lao của những người đã giúp mình.\n– Lí giải: người giúp ta lúc khó khăn là người tử tế, nhân hậu; nhớ ơn họ giúp ta sống tốt hơn, có động lực vươn lên; nếu vô ơn ta sẽ sống ích kỉ, cuộc sống trở nên vô nghĩa.'],
     ['10','Bài thơ gửi đến chúng ta những thông điệp gì?','– Tình người trong khó khăn thật ấm áp diệu kì, giúp ta vượt qua khó khăn, cảm nhận tấm lòng nhân hậu – hãy sống, yêu thương nhau khi còn có thể.\n– Dù nghèo khổ, con người vẫn đối xử với nhau bằng tình người ấm áp – hãy trân trọng, yêu thương, biết ơn những con người như thế.']]},
 {id:'nv-tho-01',n:'01',t:'Một đời áo nâu',au:'Nguyễn Văn Song',src:'Báo Văn nghệ Hải Dương, 18/10/2020',info:'Bài thơ lục bát 4 khổ: chiếc áo nâu bạc màu gắn với cả cuộc đời lam lũ của mẹ; khổ cuối là nỗi nhớ, lòng thương khi mẹ đã đi xa.',
  q:[['1','(0,5 điểm) Xác định thể thơ của văn bản.','Thể thơ lục bát. (0,5 đ)'],
     ['2','(1,0 điểm) Ghi lại những tính từ miêu tả hình ảnh áo nâu trong hai khổ đầu. Qua những từ ngữ đó, em hình dung như thế nào về cuộc đời của người mẹ?','– Tính từ: rách lành, sờn phai, bạc, gầy, mặn chát. (0,5 đ)\n– Cuộc đời người mẹ: nghèo khó, thiếu thốn…; lam lũ, vất vả, nhọc nhằn… (0,5 đ)'],
     ['3','(0,5 điểm) Em hiểu thế nào về hình ảnh “những nâu trầm” trong khổ cuối?','HS trả lời theo ý hiểu, có thể là: những tấm áo nâu mẹ đã mặc, gắn bó với cuộc đời lam lũ của mẹ; những nén nhang trầm dâng lên mẹ khi mẹ đã đi xa. (0,5 đ)'],
     ['4','(1,0 điểm) Việc lặp lại nhiều lần hình ảnh áo nâu trong bài thơ mang lại hiệu quả nghệ thuật gì?','– Nhấn mạnh hình ảnh chiếc áo nâu gắn bó, song hành với mẹ suốt cuộc đời; tô đậm vẻ đẹp phẩm chất người mẹ: giản dị, mộc mạc, tần tảo, giàu đức hi sinh.\n– Thể hiện niềm xót thương, lòng biết ơn và kính trọng mẹ của người con.\n– Tăng sức gợi hình, gợi cảm và tạo nhịp điệu cho câu thơ. (1,0 đ)'],
     ['5','(1,0 điểm) Mẹ luôn vất vả chăm lo cho con để mong con có tương lai tốt đẹp. Với vai trò là một người con, em thấy mình cần làm gì để xứng đáng với niềm mong đợi đó?','HS nêu được một vài việc làm, ví dụ: nhận thức được mong đợi đó xuất phát từ tình yêu thương của mẹ; nêu việc làm cụ thể, khả thi, thiết thực (học tập chăm chỉ, giúp đỡ việc nhà, sống tốt…). Chú ý thêm phần lí giải phù hợp. (1,0 đ)']]},
 {id:'nv-tho-02',n:'02',t:'Khóc Dương Khuê',au:'Nguyễn Khuyến',src:'Thơ Nguyễn Khuyến (tác phẩm đã thuộc phạm vi công cộng)',info:'Nguyễn Khuyến khóc người bạn thân Dương Khuê, nhắc lại những kỉ niệm gắn bó của hai người.',
  text:['Bác Dương thôi đã thôi rồi,','Nước mây man mác ngậm ngùi lòng ta.','','Nhớ từ thuở đăng khoa ngày trước,','Vẫn sớm hôm tôi bác cùng nhau,','Kính yêu từ trước đến sau,','Trong khi gặp gỡ khác đâu duyên trời?','','Cũng có lúc chơi nơi dặm khách,','Tiếng suối nghe róc rách lưng đèo,','Có khi tầng gác cheo leo,','Thú vui con hát lựa chiều cầm xoang,','','Cũng có lúc rượu ngon cùng nhắp,','Chén quỳnh tương ăm ắp bầu xuân,','Có khi bàn soạn câu văn,','Biết bao đông bích, điển phần trước sau,','','Buổi dương cửu cùng nhau hoạn nạn,','Phận đấu thăng chẳng dám tham trời,','Bác già, tôi cũng già rồi,','Biết thôi, thôi thế thì thôi mới là!','','Muốn đi lại tuổi già thêm nhác,','Trước ba năm gặp bác một lần,','Cầm tay hỏi hết xa gần,','Mừng rằng bác vẫn tinh thần chưa can,','','Kể tuổi tôi còn hơn tuổi bác,','Tôi lại đau trước bác mấy ngày,','Làm sao bác vội về ngay,','Chợt nghe, tôi bỗng chân tay rụng rời,','','Ai chẳng biết chán đời là phải,','Vội vàng sao đã mải lên tiên,','Rượu ngon không có bạn hiền,','Không mua không phải không tiền không mua.','','Câu thơ nghĩ đắn đo không viết,','Viết đưa ai, ai biết mà đưa,','Giường kia treo những hững hờ,','Đàn kia gẩy cũng ngẩn ngơ tiếng đàn,','','Bác chẳng ở dẫu van chẳng ở,','Tôi tuy thương, lấy nhớ làm thương,','Tuổi già hạt lệ như sương,','Hơi đâu ép lấy hai hàng chứa chan.'],
  q:[['1','Bài thơ trên được viết theo thể thơ nào?','Song thất lục bát.'],
     ['2','Nêu nghĩa của từ “xuân” trong câu thơ “Chén quỳnh tương ăm ắp bầu xuân”.','Chỉ chất men say của rượu ngon; đồng thời có nghĩa bóng chỉ sức sống dạt dào, tình cảm thắm thiết của bạn bè…'],
     ['3','Nêu nội dung bài thơ. Nhà thơ nhắc lại những kỉ niệm gì với bạn? Theo trình tự nào?','– Kỉ niệm: từ thuở đăng khoa sớm hôm cạnh nhau; khi chơi nơi dặm khách nghe tiếng suối, khi lên gác cheo leo nghe con hát cầm xoang; cùng uống rượu, có khi soạn câu văn; cùng nhau chung hoạn nạn…\n– Trình tự: hồi tưởng theo dòng cảm xúc thời gian.'],
     ['4','Hãy chỉ ra và nêu tác dụng của biện pháp tu từ được sử dụng trong hai câu thơ đầu.','– Nói giảm nói tránh: “Bác Dương thôi đã thôi rồi”.\n– Tác dụng: diễn tả người bạn thân đã mất, cách nói làm giảm bớt nỗi đau xót mất bạn; thể hiện tình yêu thương, gắn bó, tình bạn thắm thiết; tăng sức gợi hình, gợi cảm cho bài thơ.'],
     ['5','Đoạn thơ trên cho em suy nghĩ gì về tình bạn của học sinh thời nay?','– Nêu quan niệm về tình bạn; phân biệt biểu hiện tốt và chưa tốt trong tình cảm bạn bè ở tuổi học sinh…\n– Thấy được tầm quan trọng, ý nghĩa của tình bạn…\n– Bản thân cần làm gì để có tình bạn đẹp, có những người bạn tốt…']]},
 {id:'nv-tho-03',n:'03',t:'Em tôi',au:'Phan Thị Thanh Nhàn',src:'thivien.net',info:'Bài thơ 5 chữ, lời người chị viết về người em trai đi bộ đội năm hai mươi tuổi, hi sinh khi đồng đội chưa tìm được nơi chôn cất; người chị mãi nhớ thương em. Chú thích trong phiếu: nhà thơ sinh 9/8/1943 tại Hà Nội, hội viên Hội Nhà văn Việt Nam; em trai bà là liệt sĩ Phan Hữu Khải (1953 – 1972), nhân vật chính trong các bài “Hương thầm” và “Em tôi”.',
  q:[['1','(0,5 điểm) Đoạn trích được viết theo thể thơ gì?','Thể thơ 5 chữ.'],
     ['2','(0,5 điểm) Xác định nhân vật trữ tình trong đoạn trích.','Nhân vật trữ tình: “tôi” (người chị, cũng chính là nhà thơ).'],
     ['3','(1,0 điểm) Nêu chủ đề của đoạn trích. Chỉ ra các từ ngữ tiêu biểu thể hiện chủ đề.','– Chủ đề: nỗi nhớ thương da diết của người chị dành cho người em trai đã hi sinh trong chiến tranh; qua đó ca ngợi tình yêu đất nước, niềm tự hào về người lính trong cuộc chiến tranh vệ quốc vĩ đại.\n– Từ ngữ tiêu biểu: “em tôi”, “hy sinh”, “chưa một lần gặp lại”, “gọi tên em mãi”, “giữa núi sông ngàn đời”.'],
     ['4','(1,0 điểm) Em hiểu thế nào về nội dung bốn dòng thơ cuối (người em sống cùng đồng đội, mãi tuổi hai mươi; người chị gọi tên em giữa núi sông)?','– Thể hiện sự sống bất tử của người lính: họ sống mãi trong lòng người thân, trong lịch sử dân tộc.\n– Thể hiện nỗi nhớ thương da diết của người chị: dù thời gian trôi qua, núi sông đổi thay, tình cảm dành cho em vẫn vẹn nguyên.\n– Thể hiện niềm tự hào, ngậm ngùi, xót xa của người chị trước sự ra đi vinh quang của em.'],
     ['5','(1,0 điểm) Nội dung văn bản gợi cho em suy nghĩ gì về thái độ cần có đối với gia đình thương binh liệt sĩ trong thời bình?','– Đồng cảm, thấu hiểu nỗi đau và sự mất mát của gia đình, người thân thương binh – liệt sĩ.\n– Luôn trân trọng, biết ơn sự hi sinh của thương binh, liệt sĩ và người thân của họ; từ đó rút ra bài học về thái độ sống đúng đắn.']]},
 {id:'nv-tho-04',n:'04',t:'Tổ quốc ở Trường Sa (trích)',au:'Nguyễn Việt Chiến',src:'Báo Thanh niên, 27/5/2021',info:'Hai khổ thơ 8 chữ: biển Hoàng Sa sóng dữ, ngư dân ngày đêm bám biển; Mẹ Tổ quốc luôn ở bên; máu của người giữ biển hòa vào bài ca giữ nước.',
  q:[['1','(0,5 điểm) Xác định thể thơ của đoạn thơ.','Thể thơ 8 chữ. (0,5 đ)'],
     ['2','(0,5 điểm) Giải thích nghĩa của cụm từ “Mẹ Tổ quốc” trong đoạn thơ.','“Mẹ Tổ quốc” chỉ hình tượng Đất nước gần gũi, yêu thương, che chở cho người ngư dân bám biển. (0,5 đ)'],
     ['3','(1,0 điểm) Chỉ ra và phân tích hiệu quả nghệ thuật của biện pháp so sánh trong hai câu cuối khổ 1 (Mẹ Tổ quốc luôn ở bên, được so với máu ấm trong màu cờ).','– So sánh “Mẹ Tổ quốc” luôn ở bên ta với “máu ấm trong màu cờ nước Việt”. (0,25 đ)\n– Hiệu quả: lời thơ sinh động, hấp dẫn, gợi cảm (0,25 đ); gợi hình dung Tổ quốc như người mẹ gần gũi, ấm áp, yêu thương (0,25 đ); thể hiện tình cảm gắn bó thiết tha, máu thịt với biển đảo và quyết tâm bảo vệ độc lập chủ quyền, nhắc nhở mỗi người về trách nhiệm với biển đảo (0,25 đ).'],
     ['4','(1,0 điểm) Nhận xét về những tình cảm của tác giả được thể hiện trong đoạn thơ.','– Tình yêu sâu đậm với biển đảo qua cảnh biển sóng dữ ở Hoàng Sa và ngư dân kiên cường bám biển ngày đêm (0,25 đ).\n– Lòng biết ơn, trân trọng ngư dân – những người hi sinh mồ hôi, thậm chí máu để bảo vệ biển đảo (0,25 đ).\n– Niềm tự hào về lịch sử Tổ quốc, đồng thời nhắc nhở ý thức trách nhiệm bảo vệ và xây dựng đất nước (0,25 đ).\n– Đó là tình cảm chân thành, gần gũi, thiêng liêng, sâu sắc → ý thức trách nhiệm của một công dân với biển đảo (0,25 đ).'],
     ['5','(1,0 điểm) Từ đoạn thơ, hãy nêu trách nhiệm bảo vệ biển đảo quê hương của mỗi công dân trong hoàn cảnh hiện tại.','– Nhận thức rõ giá trị, tầm quan trọng của biển đảo; hiểu và trân trọng những giá trị thiêng liêng này (0,5 đ).\n– Đoàn kết bảo vệ, xây dựng quê hương bằng hành động cụ thể: ủng hộ biển đảo, giữ gìn môi trường biển… (0,5 đ). Có lí giải.']]},
 {id:'nv-tho-05',n:'05',t:'Mùa hạ (trích)',au:'Xuân Quỳnh',src:'Thơ Xuân Quỳnh, NXB Kim Đồng 2020, tr. 122 – 123',info:'Đoạn trích phần lớn là dòng 8 chữ (có dòng 9 chữ): mùa hạ với tiếng chim, trời xanh, nắng, cánh diều, tiếng dế, tiếng cuốc; câu hỏi băn khoăn về mùa hạ và tuổi trẻ.',
  q:[['1','(0,5 điểm) Xác định thể thơ của văn bản.','Thể thơ tự do (chủ yếu những câu thơ 8 chữ). (0,5 đ)'],
     ['2','(0,5 điểm) Những âm thanh nào của thiên nhiên được thể hiện trong văn bản?','Tiếng chim reo, tiếng dế, tiếng cuốc. (0,5 đ)'],
     ['3','(1,0 điểm) Nêu tác dụng của câu hỏi tu từ trong hai dòng hỏi mùa hạ đã đi chưa và tuổi trẻ còn hay hết khát khao.','– Xác định câu hỏi tu từ (dòng hỏi về khát khao của tuổi trẻ). (0,5 đ)\n– Tác dụng: tăng sức gợi hình, gợi cảm; thể hiện sự ngỡ ngàng của một “cái tôi” âu lo trước dòng chảy tháng năm, mùa hạ, tuổi trẻ của chính mình; thể hiện sự băn khoăn trước những khao khát của tuổi trẻ. (0,5 đ)'],
     ['4','(1,0 điểm) Em hiểu như thế nào về câu thơ nói bước chân người bỗng mở ra những con đường đi?','HS đưa ra ý hiểu cá nhân: mùa hạ mở ra cho con người những chân trời mới…; một mùa hè thật tuyệt, đong đầy và đẹp đẽ, để lại trong lòng người đọc những cảm xúc khó phai… (1,0 đ)'],
     ['5','(1,0 điểm) Với Xuân Quỳnh, mùa hạ là mùa của những say mê. Mùa hạ cũng là mùa để học sinh, sinh viên tham gia các hoạt động có ý nghĩa với cộng đồng. Còn mùa hạ của riêng em?','HS nêu quan điểm về mùa hạ của riêng mình, ví dụ: mùa hạ gợi nhớ tuổi thơ tràn ngập màu sắc, âm thanh, niềm vui…; gắn với bao kỉ niệm tuổi thơ cùng gia đình, bạn bè… (1,0 đ)']]},
 {id:'nv-tho-06',n:'06',t:'Áo cũ',au:'Lưu Quang Vũ',src:'Thơ tình, NXB Văn học, 2002',info:'Bài thơ 4 khổ: người con thương chiếc áo cũ mẹ vá; áo cũ gắn với kí ức, với tình mẹ; thay áo mới là thấy mẹ già thêm.',
  note:'Phiếu đánh số câu cuối là “Câu 8” – thực ra là Câu 5 (lỗi đánh máy).',
  q:[['1','(0,5 điểm) Xác định nhân vật trữ tình trong bài thơ.','Nhân vật trữ tình là người con.'],
     ['2','(1,0 điểm) Tìm những từ ngữ thể hiện tình cảm của nhân vật trữ tình với chiếc áo cũ. Qua đó, em hiểu gì về nhân vật người con?','– Từ ngữ: thương áo cũ, yêu áo thêm, vẫn quý vẫn thương.\n– Người con: hiếu thảo, thấu hiểu và yêu thương mẹ; có tâm hồn nhạy cảm, rất trân trọng kỉ niệm.'],
     ['3','(0,5 điểm) Vì sao người con lại không nỡ mỗi lần thay áo mới?','– Thay áo mới là con đã lớn, đồng nghĩa với việc mẹ phải già đi.\n– Người con không muốn thấy mẹ già yếu, muốn mẹ mãi ở bên mình dù biết đó là quy luật muôn đời của tạo hóa.'],
     ['4','(1,0 điểm) Ý nghĩa của hình ảnh chiếc áo cũ trong bài thơ?','– Kỉ niệm của một thời cuộc sống thiếu thốn, khó khăn trong quá khứ.\n– Biểu tượng cho những nhọc nhằn vất vả, sự tảo tần, chắt chiu và tình yêu thương của người mẹ.'],
     ['5','(1,0 điểm) Theo em, kí ức có vai trò như thế nào trong đời sống tâm hồn, tinh thần của con người?','Kí ức có vai trò quan trọng trong đời sống tâm hồn, tinh thần mỗi người: là kho lưu trữ tạo thành nền tảng cho thế giới tinh thần; không có kí ức, tâm hồn con người nghèo nàn, trống rỗng.']]}];
T.de.forEach(d=>{if(!d.text)d.paper=PAPER});

/* ---------- VIẾT: Nghị luận xã hội dạng 3 – vấn đề cần giải quyết ---------- */
T.nlxh={khung:[['Mở bài',['Giới thiệu vấn đề.','Nêu sự cần thiết của việc giải quyết vấn đề.']],
 ['Thân bài',['1. Giải thích vấn đề.','2. Phân tích vấn đề – vấn đề tích cực: biểu hiện (tốt), ý nghĩa/lợi ích; vấn đề tiêu cực: thực trạng (xấu), nguyên nhân, hậu quả/tác hại.','3. Đưa ra ý kiến trái chiều và phản biện.','4. Giải pháp (trọng tâm): 2 – 3 giải pháp, mỗi giải pháp phân tích kĩ – Ai thực hiện (bản thân, gia đình/nhà trường, xã hội)? Cách thực hiện? Công cụ/phương pháp hỗ trợ (nếu có)? Lí giải vì sao nên áp dụng? Bằng chứng áp dụng thành công (nếu có)?']],
 ['Kết bài',['Khẳng định lại quan điểm về việc đưa ra giải pháp giải quyết vấn đề.','Liên hệ bản thân.','Thông điệp.']]],
 mau:{de:'Tuổi dậy thì là giai đoạn chuyển mình quan trọng trong quá trình trưởng thành, nhưng cũng là thời điểm nhiều bạn trẻ phải đối mặt với khủng hoảng tâm lí, cảm xúc và cả mối quan hệ xã hội. Theo em, làm thế nào để vượt qua khủng hoảng tuổi dậy thì? Viết bài văn nghị luận (khoảng 600 chữ) trình bày suy nghĩ của em.',
  dan:[['I. Mở bài',['Tuổi dậy thì là bước ngoặt trong hành trình trưởng thành: tâm hồn bắt đầu rung động, tâm lí dễ chông chênh, rối loạn.','Vượt qua khủng hoảng tuổi dậy thì là câu hỏi của người trẻ và cũng là mối bận tâm của gia đình, xã hội → cần đưa ra giải pháp.']],
   ['II.1. Giải thích',['Khủng hoảng tuổi mới lớn: tình trạng tâm lí bất ổn, dễ kích động, nổi loạn, thậm chí có hành vi lệch lạc.']],
   ['II.2. Phân tích',['Thực trạng: là vấn đề nhức nhối; tỉ lệ học sinh bỏ học, vi phạm pháp luật, mắc bệnh tâm lí gia tăng; nhiều em sa vào nghiện game, chất kích thích, bạo lực học đường…','Nguyên nhân: thay đổi tâm sinh lí (cơ thể phát triển nhanh, nội tiết thay đổi); áp lực học tập và kì vọng quá cao; môi trường sống (thiếu quan tâm, chia sẻ từ gia đình; tác động tiêu cực từ mạng xã hội, phim ảnh bạo lực).','Hậu quả: sức khỏe (mất ngủ, rối loạn ăn uống, trầm cảm, lo âu); học tập (sa sút, bỏ học, mất phương hướng); các mối quan hệ (mâu thuẫn, cô lập); tương lai (tự hủy hoại bản thân, vi phạm pháp luật, mất cơ hội).']],
   ['II.3. Ý kiến trái chiều và phản biện',['Có ý kiến cho rằng khủng hoảng là tự nhiên, cứ để bạn trẻ tự thích nghi.','Phản biện: thiếu định hướng và hỗ trợ, các bạn có thể đi sai đường, để lại hậu quả lâu dài; người lớn đồng hành đúng lúc là “cầu nối” giúp vượt qua an toàn.']],
   ['II.4. Giải pháp',['Giải pháp 1 – bản thân học sinh: học cách lắng nghe, thấu hiểu bản thân, không né tránh cảm xúc tiêu cực mà biểu đạt lành mạnh (viết nhật kí, vẽ, chơi thể thao, chia sẻ với người tin tưởng). Hỗ trợ: sách tâm lí tuổi teen, ứng dụng thiền, workshop quản lí cảm xúc. Lí do: hiểu và chấp nhận mình thì bình tĩnh, tự tin hơn. Bằng chứng: nhiều bạn viết nhật kí cảm xúc thấy “nhẹ lòng hơn”, cải thiện quan hệ.','Giải pháp 2 – gia đình và nhà trường: cha mẹ trò chuyện với con mỗi ngày, không chỉ hỏi chuyện học; nhà trường dạy kĩ năng sống, xây dựng phòng tư vấn tâm lí học đường. Hỗ trợ: khóa kĩ năng làm cha mẹ, chương trình tư vấn học đường. Lí do: được lắng nghe, yêu thương vô điều kiện thì bớt cô đơn, biết kiểm soát cảm xúc. Bằng chứng (theo phiếu): một số trường ở Hà Nội áp dụng mô hình phòng tư vấn kết hợp giáo viên chủ nhiệm, số học sinh gặp rối loạn tâm lí giảm rõ.','Giải pháp 3 – cộng đồng, xã hội: chiến dịch truyền thông về tuổi dậy thì, chia sẻ câu chuyện vượt khủng hoảng, xây dựng hình mẫu tích cực trên truyền hình, mạng xã hội. Hỗ trợ: các nền tảng mạng xã hội, chương trình của hội phụ nữ, đoàn thanh niên. Lí do: thời đại số, thanh thiếu niên dễ bị ảnh hưởng bởi hình mẫu tiêu cực. Bằng chứng (theo phiếu): chiến dịch bảo vệ trẻ em an toàn trên môi trường mạng của tổ chức Plan International Vietnam thu hút hàng chục nghìn học sinh.']],
   ['III. Kết bài',['Khẳng định: khủng hoảng tuổi dậy thì là thách thức không thể xem nhẹ nhưng có thể vượt qua nếu biết lắng nghe bản thân và được người lớn thấu hiểu.','Liên hệ: cố gắng giữ cân bằng tâm lí, tham gia hoạt động tích cực, không ngại chia sẻ với cha mẹ, thầy cô.','Thông điệp: được yêu thương và đồng hành đúng cách, mỗi bạn trẻ sẽ vững vàng trở thành phiên bản tốt hơn của chính mình.']]]}};

/* ---------- thẻ ghi nhớ ---------- */
(window.GHI_NHO=window.GHI_NHO||[]).push(
 {mon:'Ngữ văn',nhom:'Đọc hiểu thơ – thể thơ, vần, nhịp',the:[
  ['Lục bát','Dòng 6 tiếng – dòng 8 tiếng nối tiếp; nhịp chẵn 2/2/2, 2/4, 4/4; tiếng 6 dòng 6 vần với tiếng 6 dòng 8.'],
  ['Song thất lục bát','Cặp 7 – 7 rồi cặp 6 – 8 luân phiên; dòng 7 thường nhịp 3/4 hoặc 2/2/3. Ví dụ: Khóc Dương Khuê.'],
  ['Thơ tự do','Số tiếng, số dòng không theo quy định; nhịp linh hoạt.'],
  ['Vần chân / vần lưng','Chân: cuối dòng. Lưng: giữa dòng.'],
  ['Vần liền / vần cách','Liền: các dòng kề nhau. Cách: cách dòng.'],
  ['Nhân vật trữ tình','“Bài thơ là lời của ai?” Có đại từ xưng hô → người xưng hô; không có → tác giả.'],
  ['Đối tượng trữ tình','“Bài thơ nói với ai? Nói về ai?”'],
  ['Cảm hứng chủ đạo','Tình cảm mãnh liệt xuyên suốt bài thơ, gắn với một tư tưởng, đánh giá.']]},
 {mon:'Ngữ văn',nhom:'Biện pháp tu từ',the:T.bptt.map(b=>[b[0],b[1]+' → '+b[2]])});

/* ---------- hiển thị (sau khi trang dựng xong) ---------- */
document.addEventListener('DOMContentLoaded',()=>{
const $=(s,r=document)=>r.querySelector(s);const main=$('main');if(!main)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const br=s=>esc(s).replace(/\n/g,'<br>');
let A={};try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<style>
.thocard{display:grid;grid-template-columns:auto 1fr auto;gap:4px 14px;align-items:center;margin:14px 0;padding:14px 18px;border-radius:14px;background:linear-gradient(120deg,#3b2a14,#1c3528);color:#fff;text-decoration:none}
.thocard b{font-size:22px;color:var(--acc,#e8b740)}.thocard span{font-size:14.5px;opacity:.9}.thocard em{font-style:normal;font-weight:600;color:var(--acc,#e8b740)}
@media(max-width:600px){.thocard{grid-template-columns:1fr}}
.thocap{display:inline-block;font-size:12px;font-weight:700;padding:2px 10px;border-radius:99px;background:var(--tint);margin-right:6px}
.thogrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;margin:10px 0}
.thogrid .bp{border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:14.5px}.thogrid .bp h4{margin:0 0 6px;font-size:16px}.thogrid .bp .vd{font-style:italic;color:var(--mut);margin-top:6px}
.thopoem{white-space:pre-line;font-size:16px;line-height:1.8;padding:12px 16px;border-left:3px solid var(--acc);background:var(--soft);border-radius:0 12px 12px 0;columns:2 260px;column-gap:28px}
.thopaper{padding:12px 14px;border-radius:12px;border:1px dashed var(--line);background:var(--tint);font-size:14.5px}
.thotool textarea{width:100%;min-height:150px;font:inherit;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);box-sizing:border-box}
.thotool table{border-collapse:collapse;font-size:14px;margin-top:8px}.thotool td,.thotool th{border:1px solid var(--line);padding:4px 8px;text-align:left}.thotool .rh{font-weight:700}
.thomine{width:100%;min-height:220px;font:inherit;font-size:16px;line-height:1.8;padding:12px 16px;border-radius:12px;border:1px solid var(--line);border-left:3px solid var(--acc);background:var(--soft);color:var(--ink);box-sizing:border-box}
.thoslot:empty{display:none}.thoslot{margin:8px 0}.thumbs figure select.thopos{display:block;width:100%;margin-top:4px;font:inherit;font-size:13px;padding:3px 4px;border-radius:8px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
.thores{margin-top:10px;padding:12px 14px;border-radius:12px;background:#2c9c6a14;border:1px solid #2c9c6a55}
</style>`);
const gnav=`<nav class="nvnav"><a href="#tho-a"><b>A</b>20 dạng câu hỏi</a><a href="#tho-b"><b>B</b>Biện pháp tu từ</a><a href="#tho-c"><b>C</b>Nhận diện thể thơ</a><a href="#tho-d"><b>D</b>Đề luyện (${T.de.length})</a><a href="#tho-e"><b>E</b>Nghị luận: vấn đề cần giải quyết</a></nav>`;
let n=0;
main.insertAdjacentHTML('beforeend',`<div class="view s detail" id="nv-tho" data-tab="ngu-van" data-cat="Ngữ văn · Đọc hiểu thơ">
<a class="back" href="#ngu-van">← Ngữ văn</a>
<div class="dh"><div class="eyebrow">Ngữ văn 9 · Dạng bài đọc hiểu về thơ (các thể thơ)</div><h1>Đọc hiểu thơ</h1><p class="note">Kĩ năng làm 20 dạng câu hỏi theo 3 cấp độ, kiến thức tiếng Việt, công cụ nhận diện thể thơ và ${T.de.length} đề luyện có gợi ý trả lời (theo tập phiếu).</p></div>${gnav}
<section class="nvsec" id="tho-a"><h2>A. Kĩ năng làm 20 dạng câu hỏi</h2>${T.dang.map(g=>`<h3><span class="thocap">${g.cap}</span></h3>${g.L.map(([t,L])=>`<details class="qz s" id="tho-dang-${++n}" data-cat="Ngữ văn · Đọc hiểu thơ"><summary><span><b>${n}.</b> ${esc(t)}</span></summary><div class="dc"><ul>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></details>`).join('')}`).join('')}</section>
<section class="nvsec" id="tho-b"><h2>B. Kiến thức tiếng Việt</h2><h3>1. Các biện pháp tu từ</h3><div class="thogrid">${T.bptt.map((b,i)=>`<div class="bp s" id="tho-bp-${i+1}" data-cat="Ngữ văn · Biện pháp tu từ"><h4>${i+1}. ${esc(b[0])}</h4><div><b>Khái niệm:</b> ${esc(b[1])}</div><div><b>Tác dụng:</b> ${esc(b[2])}</div><div class="vd">Ví dụ: ${esc(b[3])}</div></div>`).join('')}</div>
<p class="note">Ví dụ được chọn từ ca dao và tác phẩm đã hết bản quyền (khác với tập phiếu, vốn dùng một số câu thơ còn bản quyền).</p>
<h3>2. Điển tích, điển cố</h3><ul>${T.dienTich.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>3. Cách dẫn trực tiếp và gián tiếp</h3><ul>${T.loiDan.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
<section class="nvsec thotool" id="tho-c"><h2>C. Công cụ nhận diện thể thơ</h2><p class="note">Dán (hoặc gõ) bài thơ, mỗi dòng thơ một dòng. Trang đếm số tiếng từng dòng, đoán thể thơ, gợi ý nhịp và chỉ ra vần chân, vần lưng. Kết quả chỉ để tham khảo – luôn kiểm tra lại bằng tay.</p>
<textarea id="thoin" placeholder="Ví dụ:\nBác Dương thôi đã thôi rồi,\nNước mây man mác ngậm ngùi lòng ta.\nNhớ từ thuở đăng khoa ngày trước,\nVẫn sớm hôm tôi bác cùng nhau,"></textarea>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn sm" id="thogo">Phân tích</button><button type="button" class="btn sm ghost" id="thoex">Thử với “Khóc Dương Khuê”</button></div><div id="thoout"></div></section>
<section class="nvsec" id="tho-d"><h2>D. Đề luyện đọc hiểu thơ</h2><div class="tiles entiles">${T.de.map(d=>`<a class="tile entile" href="#${d.id}"><div class="ln nvln">${d.n==='Minh họa'?'MH':'Đề '+esc(d.n)}</div><div class="tb"><div class="eyebrow">${esc(d.au)} · ${d.q.length} câu${d.text?' · có văn bản':''}</div><h3>${esc(d.t)}</h3></div></a>`).join('')}</div></section>
<section class="nvsec" id="tho-e"><h2>E. Nghị luận xã hội: một câu hỏi / vấn đề cần giải quyết</h2>${T.nlxh.khung.map(([t,L])=>`<h3>${esc(t)}</h3><ul>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`).join('')}
<h3>Dàn ý mẫu</h3><div class="thopaper"><b>Đề bài:</b> ${esc(T.nlxh.mau.de)}</div>${T.nlxh.mau.dan.map(([t,L])=>`<details class="qz"><summary>${esc(t)}</summary><div class="dc"><ul>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></details>`).join('')}
<label class="lbl2" style="display:block;margin-top:12px">Bài viết / dàn ý của em</label><textarea class="nvta" data-k="nv-tho-nlxh" placeholder="Lập dàn ý hoặc viết bài khoảng 600 chữ…">${esc(A['nv-tho-nlxh']||'')}</textarea></section>
</div>`+T.de.map(d=>`<div class="view s detail" id="${d.id}" data-tab="ngu-van" data-cat="Ngữ văn · Đọc hiểu thơ">
<a class="back" href="#tho-d" data-go="nv-tho">← Đọc hiểu thơ</a>
<div class="dh"><div class="eyebrow">Đọc hiểu thơ · ${d.n==='Minh họa'?'Văn bản minh họa':'Đề số '+esc(d.n)}</div><h1>${esc(d.t)}</h1><div class="tags">${esc(d.au)} · ${esc(d.src)}</div></div>
<div class="thumbs thoslot" data-slot="top" data-own="${d.id}"></div>
${d.text?`<div class="thopoem">${d.text.map(esc).join('\n')}</div>`:`<div class="thopaper">📄 ${esc(d.paper)}<br><span class="note">Tóm tắt nội dung: ${esc(d.info)}</span></div><label class="lbl2" style="display:block;margin-top:12px">Văn bản bài thơ của bạn</label><textarea class="nvta thomine" data-k="${d.id}-vanban" aria-label="Văn bản bài thơ" placeholder="Gõ hoặc dán bài thơ từ phiếu của bạn vào đây (có thể dùng OCR trong tab Thư viện để lấy chữ từ ảnh). Chỉ lưu trên máy này.">${esc(A[d.id+'-vanban']||'')}</textarea>`}
<div class="panel thopics"><h2>Ảnh bài của bạn</h2><p class="note">Chụp trang phiếu, bài làm trên giấy hay chữ cô chữa rồi thêm vào đây. Ảnh chỉ lưu trên máy này; bấm vào ảnh để phóng to. Dùng ô “Vị trí” dưới mỗi ảnh để đặt ảnh ở đầu bài hoặc ngay dưới một câu hỏi.</p><div class="mine0"><button class="btn" type="button" data-add="${d.id}">Thêm ảnh</button><div class="thumbs" data-th="${d.id}"></div></div></div>
${d.text&&d.info?`<p class="note">${esc(d.info)}</p>`:''}${d.note?`<p class="note">⚠ ${esc(d.note)}</p>`:''}
${d.q.map(([k,q,a])=>`<section class="cau"><div class="lbl2">Câu ${esc(k)}</div><p><b>${esc(q)}</b></p><textarea class="nvta" data-k="${d.id}-${esc(k)}" aria-label="Câu trả lời câu ${esc(k)}" placeholder="Viết câu trả lời của bạn…">${esc(A[d.id+'-'+k]||'')}</textarea><div class="thumbs thoslot" data-slot="c${esc(k)}" data-own="${d.id}"></div><details class="qz"><summary>Gợi ý trả lời (theo phiếu)</summary><div class="dc"><p>${br(a)}</p></div></details></section>`).join('')}
<p class="note">Xem lại <a href="#tho-a" data-go="nv-tho">kĩ năng 20 dạng câu hỏi</a> · <a href="#tho-b" data-go="nv-tho">biện pháp tu từ</a>.</p></div>`).join(''));
// lối vào trong tab Ngữ văn
const call=`<a class="thocard" href="#nv-tho"><b>Đọc hiểu thơ</b><span>20 dạng câu hỏi · 12 biện pháp tu từ · nhận diện thể thơ · ${T.de.length} đề luyện · dàn ý nghị luận</span><em>Ôn ngay →</em></a>`;
const k=$('#ngu-van .kttxcall')||$('#ngu-van .nvnav');if(k)k.insertAdjacentHTML('afterend',call);else $('#ngu-van')&&$('#ngu-van').insertAdjacentHTML('afterbegin',call);


/* ---------- công cụ nhận diện thể thơ ---------- */
const INIT=['ngh','ng','nh','ch','gh','gi','kh','ph','th','tr','qu','b','c','d','đ','g','h','k','l','m','n','p','r','s','t','v','x'];
const strip=s=>s.normalize('NFD').replace(/[̣̀́̃̉]/g,'').normalize('NFC').toLowerCase();// bỏ dấu thanh, giữ dấu mũ/móc
const tone=s=>{const d=s.normalize('NFD');return/̀/.test(d)?'huyền':/́/.test(d)?'sắc':/̃/.test(d)?'ngã':/̉/.test(d)?'hỏi':/̣/.test(d)?'nặng':'ngang'};
const bang=t=>t==='ngang'||t==='huyền';
function rime(w){let s=strip(w).replace(/[^a-zăâđêôơư]/g,'');for(const i of INIT)if(s.startsWith(i)&&s.length>i.length){s=s.slice(i.length);break}if(s.startsWith('i')&&strip(w).startsWith('gi'))s=s;return s.replace(/^(u|o)(?=[aăâeêiy])/,'')}
// coi các cặp vần gần như cùng vần (an/ang, iêu/yêu…) đơn giản: so phần vần sau khi bỏ âm đệm
const rhyme=(a,b)=>!!a&&!!b&&(rime(a)===rime(b)||rime(a).replace(/^y/,'i')===rime(b).replace(/^y/,'i'));
const words=l=>l.replace(/[“”"«»()\[\]…!?.,;:–—-]/g,' ').split(/\s+/).filter(w=>/[\p{L}]/u.test(w));
const NHIP={4:'2/2',5:'2/3 hoặc 3/2',6:'2/2/2, 2/4, 4/2 (lẻ 3/3)',7:'2/2/3, 3/2/2, 4/3, 3/4',8:'2/2/2/2, 4/4 (lẻ 3/5, 5/3)'};
function analyse(txt){const L=txt.split(/\n/).map(s=>s.trim()).filter(Boolean).map(l=>({l,w:words(l)})).filter(x=>x.w.length);if(!L.length)return'<p class="note">Chưa có dòng thơ nào.</p>';
 const c=L.map(x=>x.w.length);let the='',why='';
 const lb=c.length>=2&&c.every((n,i)=>n===(i%2?8:6));const stlb=c.length>=4&&c.every((n,i)=>n===[7,7,6,8][i%4]);const stlb2=c.length>=4&&c.every((n,i)=>n===[6,8,7,7][i%4]);
 const same=c.every(n=>n===c[0]);const freq={};c.forEach(n=>freq[n]=(freq[n]||0)+1);const top=+Object.entries(freq).sort((a,b)=>b[1]-a[1])[0][0];
 if(lb){the='Lục bát';why='các dòng 6 – 8 tiếng nối tiếp'}else if(stlb||stlb2){the='Song thất lục bát';why='cặp 7 – 7 và cặp 6 – 8 luân phiên'}
 else if(same&&c[0]>=4&&c[0]<=8){the=`Thơ ${c[0]} chữ`;why=`mọi dòng đều ${c[0]} tiếng`}
 else if(freq[top]/c.length>=.75&&top>=4&&top<=8){the=`Gần như thơ ${top} chữ`;why=`${freq[top]}/${c.length} dòng có ${top} tiếng; nếu đề nói “tự do” thì do có dòng khác số tiếng`}
 else{the='Thơ tự do';why='số tiếng các dòng không đều ('+[...new Set(c)].sort((a,b)=>a-b).join(', ')+' tiếng)'}
 const last=L.map(x=>x.w[x.w.length-1]);const ch=[];for(let i=1;i<L.length;i++)for(let j=Math.max(0,i-2);j<i;j++)if(rhyme(last[i],last[j]))ch.push(`dòng ${j+1} – ${i+1}: “${last[j]}” / “${last[i]}”${i-j===1?' (vần liền)':' (vần cách)'}`);
 const lung=[];if(lb||stlb||stlb2){for(let i=0;i+1<L.length;i++){const a=L[i].w,b=L[i+1].w;if(a.length===6&&b.length===8&&rhyme(a[5],b[5]))lung.push(`dòng ${i+1} – ${i+2}: “${a[5]}” / “${b[5]}”`);if(a.length===7&&b.length===7&&rhyme(a[6],b[4]))lung.push(`dòng ${i+1} – ${i+2}: “${a[6]}” / “${b[4]}” (song thất)`)}}
 const rows=L.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.l)}</td><td class="rh">${x.w.length}</td><td>${x.w.map(w=>bang(tone(w))?'B':'T').join(' ')}</td></tr>`).join('');
 const nh=the.includes('Lục bát')?'nhịp chẵn 2/2/2, 2/4, 4/4':the.includes('Song thất')?'dòng 7: 3/4 hoặc 2/2/3; dòng 6 – 8: nhịp chẵn':(NHIP[same?c[0]:top]||'nhịp linh hoạt theo cảm xúc');
 return`<div class="thores"><b>Thể thơ (dự đoán): ${esc(the)}</b> – vì ${esc(why)}.<br><b>Nhịp thường gặp:</b> ${esc(nh)}.<br><b>Vần chân:</b> ${ch.length?ch.slice(0,12).map(esc).join('; '):'chưa thấy cặp vần rõ ràng'}.${lung.length?`<br><b>Vần lưng:</b> ${lung.slice(0,8).map(esc).join('; ')}.`:''}</div>
 <div class="scroll"><table><thead><tr><th>#</th><th>Dòng thơ</th><th>Số tiếng</th><th>Thanh (B = bằng, T = trắc)</th></tr></thead><tbody>${rows}</tbody></table></div><p class="note">Cách đếm: mỗi tiếng cách nhau bởi khoảng trắng. Vần được so gần đúng theo phần vần (bỏ phụ âm đầu và dấu thanh), có thể sót các cặp vần thông.</p>`}
$('#thogo').addEventListener('click',()=>{$('#thoout').innerHTML=analyse($('#thoin').value)});
$('#thoex').addEventListener('click',()=>{$('#thoin').value=T.de.find(d=>d.id==='nv-tho-02').text.filter(Boolean).slice(0,10).join('\n');$('#thoout').innerHTML=analyse($('#thoin').value)});
window.NV_THO_analyse=analyse;
/* ---------- chọn vị trí ảnh trong đề ---------- */
const PK='tlht-tho-picpos';let POS={};try{POS=JSON.parse(localStorage.getItem(PK)||'{}')}catch(e){}
const keyOf=(f,i)=>{const b=f.querySelector('[data-rm2]');return b?b.dataset.rm2:'i'+i};
function place(d){const v=document.getElementById(d.id),box=v&&v.querySelector(`[data-th="${d.id}"]`);if(!box)return;
 const ob=box._thoObs;ob&&ob.disconnect();
 const figs=[...box.querySelectorAll(':scope > figure')];
 if(figs.length){v.querySelectorAll('.thoslot').forEach(x=>x.innerHTML='');
  const opts=[['box','Khung ảnh'],['top','Đầu bài (trên văn bản)'],...d.q.map(q=>['c'+q[0],'Dưới câu '+q[0]])];
  figs.forEach((f,i)=>{const k=keyOf(f,i);f.dataset.pk=d.id+'|'+k;let sel=f.querySelector('select.thopos');
   if(!sel){sel=document.createElement('select');sel.className='thopos';sel.setAttribute('aria-label','Vị trí ảnh');sel.innerHTML=opts.map(([val,t])=>`<option value="${val}">${esc(t)}</option>`).join('');f.appendChild(sel)}
   const want=POS[d.id+'|'+k]||'box';sel.value=opts.some(o=>o[0]===want)?want:'box';
   const slot=sel.value==='box'?null:v.querySelector(`.thoslot[data-slot="${sel.value}"]`);if(slot)slot.appendChild(f)})}
 if(!box._thoObs)box._thoObs=new MutationObserver(()=>place(d));
 box._thoObs.observe(box,{childList:true})}
T.de.forEach(place);
document.addEventListener('change',e=>{const sel=e.target.closest('select.thopos');if(!sel)return;const f=sel.closest('figure');const [id]=f.dataset.pk.split('|');
 POS[f.dataset.pk]=sel.value;try{localStorage.setItem(PK,JSON.stringify(POS))}catch(_){}
 const d=T.de.find(x=>x.id===id),v=document.getElementById(id),box=v.querySelector(`[data-th="${id}"]`);
 box._thoObs.disconnect();v.querySelectorAll('.thoslot figure').forEach(x=>box.appendChild(x));place(d);
 (sel.value==='box'?box:v.querySelector(`.thoslot[data-slot="${sel.value}"]`)).scrollIntoView({block:'nearest',behavior:'smooth'})});
// nút Xoá của ảnh đã dời chỗ: đưa ảnh về khung gốc trước để mã xoá tìm đúng bài
window.addEventListener('click',e=>{const b=e.target.closest('.thoslot [data-rm2],.thoslot [data-rm]');if(!b)return;const f=b.closest('figure'),id=f.closest('.thoslot').dataset.own;const box=document.querySelector(`[data-th="${id}"]`);box._thoObs&&box._thoObs.disconnect();box.appendChild(f);box._thoObs&&box._thoObs.observe(box,{childList:true})},true);

// khi IndexedDB không dùng được, ảnh cũ (localStorage) được vẽ bằng hàm của trang
if(typeof window.drawPics==='function'&&!window.L2Ready)T.de.forEach(d=>window.drawPics(d.id));
// trang đã định tuyến trước khi các view này được chèn → định tuyến lại khi mở thẳng bằng liên kết
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).closest('#nv-tho,[id^="nv-tho-"]')&&typeof window.route==='function')window.route();
});
})();
