/* Lịch sử và Địa lí 9 – Hướng dẫn ôn tập cuối kì I (2026–2027)
   Đề do học sinh chụp; đáp án do Claude soạn theo SGK Lịch sử và Địa lí 9 (Kết nối tri thức) và số liệu chính thức.
   Tự hiển thị ở tab “Sử – Địa” (#lich-su-dia-li). */
(function(){
'use strict';
const LS=window.LSDL={
 title:'Hướng dẫn ôn tập cuối kì I – Lịch sử và Địa lí 9',nam:'Năm học 2026 – 2027',
 p1:[
 ['Tháng 7-1920, sự kiện nào đánh dấu Nguyễn Ái Quốc tìm thấy con đường cứu nước đúng đắn cho dân tộc Việt Nam?','Người đọc bản <b>Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa</b> của Lênin (đăng trên báo Nhân đạo) – tìm thấy con đường cứu nước theo cách mạng vô sản.','Sử'],
 ['Tháng 6-1925, tại Quảng Châu (Trung Quốc), Nguyễn Ái Quốc đã thành lập tổ chức nào?','<b>Hội Việt Nam Cách mạng Thanh niên</b>.','Sử'],
 ['Hội nghị hợp nhất các tổ chức cộng sản thành lập Đảng Cộng sản Việt Nam (đầu năm 1930) diễn ra tại đâu?','Tại <b>Cửu Long, Hương Cảng (Hồng Kông, Trung Quốc)</b>, từ 6-1 đến 8-2-1930.','Sử'],
 ['Văn kiện nào thuộc Cương lĩnh chính trị đầu tiên của Đảng Cộng sản Việt Nam do Nguyễn Ái Quốc soạn thảo?','<b>Chánh cương vắn tắt</b> và <b>Sách lược vắn tắt</b> của Đảng (thông qua tại Hội nghị thành lập Đảng).','Sử'],
 ['Tác phẩm nào tập hợp các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện chính trị ở Quảng Châu, xuất bản năm 1927?','<b>Đường Kách mệnh</b>.','Sử'],
 ['Tên gọi đầu tiên của Đảng ta khi được thành lập tại Hội nghị tháng 2-1930 là gì?','<b>Đảng Cộng sản Việt Nam</b>.','Sử'],
 ['Trong Cách mạng tháng Tám 1945, bốn địa phương giành được chính quyền ở tỉnh lị sớm nhất (ngày 18-8-1945) là','<b>Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam</b>.','Sử'],
 ['Ngày 2-9-1945, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đã đọc văn kiện nào?','<b>Tuyên ngôn Độc lập</b> – khai sinh nước Việt Nam Dân chủ Cộng hòa.','Sử'],
 ['Năm 1949, Liên Xô đạt được thành tựu nổi bật nào trong lĩnh vực khoa học – kĩ thuật?','<b>Chế tạo thành công bom nguyên tử</b>, phá vỡ thế độc quyền vũ khí nguyên tử của Mỹ.','Sử'],
 ['Năm 1961, nhà du hành vũ trụ nào của Liên Xô thực hiện chuyến bay đầu tiên của con người vào vũ trụ?','<b>I-u-ri Ga-ga-rin</b> (tàu Phương Đông, ngày 12-4-1961).','Sử'],
 ['Chế độ xã hội chủ nghĩa ở Liên Xô chấm dứt và Liên Xô chính thức tan rã vào năm nào?','<b>Năm 1991</b> (ngày 25-12-1991).','Sử'],
 ['Trong giai đoạn 1945 – 1949, các nước Đông Âu đã hoàn thành nhiệm vụ cơ bản nào?','<b>Hoàn thành cách mạng dân chủ nhân dân</b>: xây dựng chính quyền dân chủ nhân dân, cải cách ruộng đất, quốc hữu hóa xí nghiệp lớn của tư bản, thực hiện các quyền tự do dân chủ.','Sử'],
 ['Tính đến năm 2024, tổng diện tích rừng nước ta là bao nhiêu triệu ha?','Khoảng <b>14,87 triệu ha</b>, tỉ lệ che phủ 42,03% (công bố hiện trạng rừng năm 2024 của Bộ Nông nghiệp và Môi trường). <i>SGK ghi số liệu năm 2021 là khoảng 14,7 triệu ha – chọn phương án gần 14,8–14,9 nếu đề hỏi năm 2024.</i>','Địa'],
 ['Trên hệ thống sông, hồ nước ngọt ở Việt Nam có khoảng bao nhiêu loài cá nước ngọt?','Khoảng <b>544 loài</b> (SGK Địa lí 9, bài Lâm nghiệp và thủy sản).','Địa'],
 ['Vùng có sản lượng thủy sản khai thác lớn nhất nước ta là','<b>Bắc Trung Bộ và Duyên hải miền Trung</b>. (Đồng bằng sông Cửu Long lớn nhất về <i>nuôi trồng</i> – đừng nhầm.)','Địa'],
 ['Nguyên nhân chủ yếu làm cho sản lượng hải sản khai thác ở nước ta tăng nhanh trong những năm gần đây?','<b>Đầu tư tàu thuyền công suất lớn, phương tiện đánh bắt hiện đại, đẩy mạnh đánh bắt xa bờ</b> (kèm thị trường tiêu thụ mở rộng, chính sách hỗ trợ ngư dân).','Địa'],
 ['Cơ cấu công nghiệp nước ta hiện nay chuyển dịch theo hướng','<b>Tăng tỉ trọng công nghiệp chế biến, chế tạo; giảm tỉ trọng công nghiệp khai khoáng</b>.','Địa'],
 ['Các vùng có hoạt động công nghiệp tập trung nhất ở nước ta là','<b>Đồng bằng sông Hồng</b> và <b>Đông Nam Bộ</b>.','Địa'],
 ['Khu công nghiệp có đặc điểm nào sau đây?','<b>Có ranh giới địa lí xác định, chuyên sản xuất hàng công nghiệp và thực hiện dịch vụ cho sản xuất công nghiệp</b>, không có dân cư sinh sống.','Địa'],
 ['Hoạt động nào sau đây là đặc trưng của khu công nghệ cao?','<b>Nghiên cứu – phát triển, ứng dụng công nghệ cao</b>, ươm tạo doanh nghiệp công nghệ cao, đào tạo nhân lực công nghệ cao.','Địa'],
 ['Nhân tố có ảnh hưởng quyết định đến sự phát triển và phân bố ngành dịch vụ là','<b>Trình độ phát triển kinh tế</b> (cùng với đặc điểm dân cư: quy mô, phân bố, thu nhập). Nếu phương án ghép “trình độ phát triển kinh tế và dân cư” thì chọn phương án đó.','Địa'],
 ['Loại hình giao thông quan trọng nhất nước ta là','<b>Đường bộ</b> (vận chuyển nhiều hàng hóa và hành khách nhất).','Địa'],
 ['Vùng Đồng bằng sông Hồng có diện tích hơn','Khoảng <b>21,3 nghìn km²</b> (SGK, số liệu trước khi sắp xếp tỉnh năm 2025). <i>Nếu sách của bạn là bản cập nhật theo 6 tỉnh, thành mới thì ghi “hơn 23,9 nghìn km²” – xem lại SGK để chọn đúng.</i>','Địa'],
 ['Dân cư vùng Đồng bằng sông Hồng KHÔNG có đặc điểm nào sau đây?','Vùng có số dân đông, <b>mật độ dân số cao nhất cả nước</b>, nguồn lao động dồi dào, trình độ cao, phần lớn dân sống ở nông thôn. → Phương án <b>sai</b> thường là: “dân cư thưa thớt / mật độ thấp”, “lao động chủ yếu chưa qua đào tạo” hoặc “dân thành thị chiếm đa số”.','Địa']
 ],
 p2:[
 {t:'Cách mạng tháng Tám năm 1945',dan:'“Cách mạng tháng Tám năm 1945 là sự kiện trọng đại trong lịch sử dân tộc Việt Nam, chấm dứt hơn 80 năm ách thống trị của thực dân Pháp, phát xít Nhật và lật đổ chế độ quân chủ chuyên chế kéo dài hàng nghìn năm.”',
  y:[['Giữa tháng 8-1945, Ủy ban Khởi nghĩa toàn quốc được thành lập và ban bố Quân lệnh số 1, phát lệnh Tổng khởi nghĩa trong cả nước.',1,'Đêm 13-8-1945 Ủy ban Khởi nghĩa toàn quốc thành lập, ra Quân lệnh số 1.'],
     ['Trong Tổng khởi nghĩa tháng Tám năm 1945, chính quyền lần lượt được giành ở Hà Nội (19-8), Sài Gòn (23-8) và Huế (25-8).',0,'Đảo ngày: Huế 23-8, Sài Gòn 25-8.'],
     ['Việc phát xít Nhật đầu hàng Đồng minh không điều kiện đã tạo ra điều kiện khách quan thuận lợi để Đảng phát động Tổng khởi nghĩa.',1,'Đây là thời cơ khách quan.'],
     ['Cách mạng tháng Tám thắng lợi là kết quả của sự bùng nổ tự phát, không cần quá trình chuẩn bị lực lượng lâu dài của Đảng.',0,'Thắng lợi nhờ 15 năm chuẩn bị (1930–1945) và sự lãnh đạo của Đảng.']]},
 {t:'Chiến tranh lạnh',dan:'“Từ năm 1947 đến năm 1989, thế giới trải qua thời kì Chiến tranh lạnh với sự đối đầu gay gắt giữa hai siêu cường Mỹ và Liên Xô cùng hai phe tư bản chủ nghĩa và xã hội chủ nghĩa.”',
  y:[['Nguyên nhân sâu xa dẫn đến Chiến tranh lạnh là sự đối lập về mục tiêu và chiến lược phát triển giữa Mỹ và Liên Xô sau Chiến tranh thế giới thứ hai.',1,''],
     ['Đặc trưng nổi bật của Chiến tranh lạnh là sự bùng nổ các cuộc xung đột quân sự trực tiếp giữa quân đội Mỹ và quân đội Liên Xô trên toàn cầu.',0,'Hai bên không đánh nhau trực tiếp; đối đầu bằng chạy đua vũ trang, chiến tranh cục bộ, bao vây kinh tế…'],
     ['Cuộc chạy đua vũ trang kéo dài trong Chiến tranh lạnh đã làm tiêu tốn nguồn lực to lớn và gây suy giảm tiềm lực kinh tế của cả Mỹ và Liên Xô.',1,''],
     ['Chiến tranh lạnh chỉ diễn ra ở khu vực châu Âu nên hoàn toàn không tác động đến tình hình các nước ở châu Á.',0,'Chiến tranh lạnh lan ra toàn cầu (chiến tranh Triều Tiên, Việt Nam…).']]},
 {t:'Trung du và miền núi Bắc Bộ',dan:'“Trung du và miền núi Bắc Bộ là vùng lãnh thổ rộng lớn, có địa hình chủ yếu là đồi núi cao và trung bình, xen kẽ các cao nguyên, thung lũng và cánh đồng giữa núi. Khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh và phân hóa rõ rệt theo độ cao. Mạng lưới sông ngòi dày đặc, nhiều thác ghềnh; tài nguyên sinh vật phong phú với nhiều kiểu rừng và các loài dược liệu quý.”',
  y:[['Địa hình vùng Trung du và miền núi Bắc Bộ có nhiều cao nguyên rộng lớn, đất feralit màu mỡ nên thuận lợi để hình thành các vùng chuyên canh cây công nghiệp và chăn nuôi gia súc lớn.',1,'Theo SGK: các cao nguyên (Mộc Châu, Sơn La…) và đất feralit thuận lợi chuyên canh chè, chăn nuôi bò sữa. <i>Lưu ý: đoạn dẫn chỉ nói “xen kẽ các cao nguyên”; nếu thầy cô coi “nhiều cao nguyên rộng lớn” là phóng đại thì có thể chấm Sai – nên hỏi lại khi chữa đề.</i>'],
     ['Mạng lưới sông ngòi dày đặc với độ dốc lớn giúp vùng có tiềm năng thủy điện nhỏ nhất cả nước, nhưng rất thuận lợi để phát triển giao thông vận tải đường sông quanh năm.',0,'Ngược lại: tiềm năng thủy điện LỚN NHẤT cả nước; sông dốc, nhiều thác ghềnh nên khó giao thông đường sông.'],
     ['Khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh và phân hóa theo độ cao giúp vùng có khả năng đa dạng hóa cơ cấu cây trồng với nhiều loại cây cận nhiệt và ôn đới.',1,''],
     ['Nguồn tài nguyên sinh vật phong phú với nhiều kiểu rừng và loài dược liệu quý tạo điều kiện cho vùng phát triển lâm nghiệp gắn với khai thác, chế biến dược liệu và du lịch sinh thái.',1,'']]}
 ],
 p3:[
 {t:'Sản lượng một số sản phẩm của ngành công nghiệp sản xuất sản phẩm điện tử, máy vi tính ở nước ta giai đoạn 2010 – 2024',dv:'Đơn vị: triệu cái',nam:[2010,2015,2020,2024],
  hang:[['Ti vi lắp ráp',[2.8,5.5,13.6,15.1]],['Điện thoại di động',[37.5,235.6,201.6,149.4]],['Tủ lạnh, tủ đông dùng trong gia đình',[1.5,1.6,2.3,4.0]]],
  src:'Niên giám thống kê Việt Nam 2011, 2016, 2024; Cục Thống kê 2025',
  q:[['a) Giai đoạn 2010 – 2024, sản phẩm nào có sản lượng tăng liên tục qua các năm?','<b>Ti vi lắp ráp</b> và <b>tủ lạnh, tủ đông dùng trong gia đình</b>. (Điện thoại di động tăng rồi giảm từ sau 2015.)'],
     ['b) Mặc dù giảm sau năm 2015, nhưng đến năm 2024 sản phẩm nào vẫn có quy mô sản lượng lớn nhất trong bảng số liệu?','<b>Điện thoại di động</b> (149,4 triệu cái).'],
     ['c) Từ năm 2010 đến năm 2024, sản lượng ti vi lắp ráp tăng thêm bao nhiêu triệu cái?','15,1 − 2,8 = <b>12,3 triệu cái</b>.'],
     ['d) Năm 2024, sản lượng điện thoại di động gấp khoảng bao nhiêu lần sản lượng ti vi lắp ráp (làm tròn đến một chữ số thập phân)?','149,4 : 15,1 ≈ 9,89 → <b>9,9 lần</b>.']]},
 {t:'Sản lượng một số sản phẩm của ngành công nghiệp dệt và sản xuất trang phục; sản xuất giày, dép ở nước ta giai đoạn 2010 – 2024',dv:'',nam:[2010,2015,2020,2024],
  hang:[['Vải (tỉ m²)',[1.2,1.5,2.4,3.2]],['Quần áo mặc thường (tỉ cái)',[2.6,4.3,5.4,5.9]],['Giày, dép da (triệu đôi)',[192.2,253.0,287.2,344.2]]],
  src:'Niên giám thống kê Việt Nam 2011, 2016, 2024; Cục Thống kê 2025',
  q:[['a) Giai đoạn 2010 – 2024, xu hướng biến động chung về sản lượng của cả 3 mặt hàng là gì?','<b>Đều tăng liên tục</b> qua các năm.'],
     ['b) Từ năm 2010 đến năm 2024, sản lượng quần áo mặc thường tăng thêm bao nhiêu tỉ cái?','5,9 − 2,6 = <b>3,3 tỉ cái</b>.'],
     ['c) Từ năm 2010 đến năm 2024, sản lượng giày, dép da tăng thêm bao nhiêu triệu đôi?','344,2 − 192,2 = <b>152,0 triệu đôi</b>.'],
     ['d) Việc ứng dụng các công nghệ mới (tự động hóa, in 3D, trí tuệ nhân tạo…) vào sản xuất của ngành dệt may và da giày mang lại hiệu quả gì?','<b>Tăng năng suất lao động, nâng cao chất lượng và đa dạng mẫu mã, giảm chi phí và phụ thuộc lao động thủ công, tăng sức cạnh tranh</b> trên thị trường xuất khẩu.']]}
 ],
 p4:[
 {t:'Câu 1',q:[['a) Từ thắng lợi của Cách mạng tháng Tám năm 1945, em hãy rút ra hai bài học kinh nghiệm có giá trị đối với công cuộc xây dựng và bảo vệ Tổ quốc Việt Nam hiện nay.','– Phát huy sức mạnh khối đại đoàn kết toàn dân tộc trong xây dựng và bảo vệ Tổ quốc.<br>– Chủ động nắm bắt thời cơ, vượt qua thách thức để phát triển đất nước.<br><i>Có thể thêm: giữ vững sự lãnh đạo của Đảng; kết hợp sức mạnh dân tộc với sức mạnh thời đại.</i>'],
  ['b) Bài học về “chớp thời cơ” của Cách mạng tháng Tám có thể vận dụng như thế nào vào việc học tập của bản thân em?','– Chủ động nắm bắt cơ hội học tập, tiếp cận tri thức và công nghệ mới.<br>– Chuẩn bị nền tảng kiến thức tốt từ sớm (như Đảng chuẩn bị lực lượng 15 năm), không trì hoãn khi có cơ hội phát triển bản thân (kì thi, cuộc thi, học bổng…).']]},
 {t:'Câu 2',q:[['a) Trong Cách mạng tháng Tám năm 1945, yếu tố chủ quan (sự lãnh đạo của Đảng, tinh thần đoàn kết của nhân dân) và yếu tố khách quan (phát xít Nhật đầu hàng Đồng minh) đều góp phần làm nên thắng lợi. Theo em, yếu tố nào giữ vai trò quyết định nhất? Vì sao?','<b>Yếu tố chủ quan giữ vai trò quyết định nhất.</b> Vì:<br>+ Thời cơ khách quan (Nhật đầu hàng Đồng minh) diễn ra chung ở nhiều nước Đông Nam Á, nhưng chỉ nơi có sự chuẩn bị chu đáo mới giành thắng lợi triệt để.<br>+ Đảng và nhân dân ta đã chuẩn bị lực lượng suốt 15 năm, kịp thời chớp thời cơ và đoàn kết đứng lên giành chính quyền nhanh chóng, ít đổ máu.'],
  ['b) Là học sinh lớp 9, em có thể làm những việc cụ thể nào để giữ gìn và phát huy tinh thần yêu nước của Cách mạng tháng Tám năm 1945?','– Chăm chỉ học tập, rèn luyện đạo đức để trở thành công dân có ích.<br>– Tìm hiểu và trân trọng lịch sử dân tộc; tích cực tham gia các hoạt động tập thể, vì cộng đồng (tham quan di tích, đền ơn đáp nghĩa, giữ gìn di tích…).']]}
 ],
 grdp:{nam:[2010,2024],dv:'nghìn tỉ đồng',nganh:[['Nông nghiệp, lâm nghiệp, thủy sản',48.4,163.8],['Công nghiệp và xây dựng',61.2,420.0],['Dịch vụ',82.1,381.1],['Thuế sản phẩm trừ trợ cấp sản phẩm',28.4,85.0]],
  bai:{pct:[[22.0,15.6],[27.8,40.0],[37.3,36.3],[12.9,8.1]],deg:[[79.2,56.1],[100,144],[134.3,130.7],[46.5,29.2]]}}
};

/* ---------- ghi nhớ nhanh (thẻ lật) ---------- */
(window.GHI_NHO=window.GHI_NHO||[]).push(
 {mon:'Sử – Địa',nhom:'Lịch sử 9 – 1920 → 1945',the:[
  ['7-1920','Nguyễn Ái Quốc đọc Sơ thảo luận cương của Lênin → tìm thấy con đường cứu nước.'],
  ['6-1925','Thành lập Hội Việt Nam Cách mạng Thanh niên (Quảng Châu).'],
  ['1927','Xuất bản “Đường Kách mệnh”.'],
  ['6-1 → 8-2-1930','Hội nghị hợp nhất ở Hương Cảng → Đảng Cộng sản Việt Nam; Chánh cương vắn tắt, Sách lược vắn tắt = Cương lĩnh đầu tiên.'],
  ['13-8-1945','Ủy ban Khởi nghĩa toàn quốc thành lập, ra Quân lệnh số 1.'],
  ['18-8-1945','Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền sớm nhất.'],
  ['19-8 / 23-8 / 25-8-1945','Hà Nội / Huế / Sài Gòn giành chính quyền.'],
  ['2-9-1945','Bác Hồ đọc Tuyên ngôn Độc lập tại Ba Đình.']]},
 {mon:'Sử – Địa',nhom:'Lịch sử thế giới 1945 → 1991',the:[
  ['1945–1949 Đông Âu','Hoàn thành cách mạng dân chủ nhân dân.'],
  ['1947–1989','Chiến tranh lạnh: Mỹ – Liên Xô đối đầu nhưng không đánh nhau trực tiếp.'],
  ['1949 Liên Xô','Chế tạo thành công bom nguyên tử.'],
  ['12-4-1961','I-u-ri Ga-ga-rin bay vào vũ trụ.'],
  ['25-12-1991','Liên Xô tan rã.']]},
 {mon:'Sử – Địa',nhom:'Địa lí 9 – con số cần nhớ',the:[
  ['Diện tích rừng 2024','≈ 14,87 triệu ha; che phủ 42,03%.'],
  ['Loài cá nước ngọt','≈ 544 loài.'],
  ['Khai thác thủy sản lớn nhất','Bắc Trung Bộ và Duyên hải miền Trung.'],
  ['Nuôi trồng thủy sản lớn nhất','Đồng bằng sông Cửu Long.'],
  ['Công nghiệp tập trung nhất','Đồng bằng sông Hồng và Đông Nam Bộ.'],
  ['Giao thông quan trọng nhất','Đường bộ.'],
  ['Vẽ biểu đồ tròn','% × 3,6 = độ; bắt đầu từ 12 giờ, theo chiều kim đồng hồ, đúng thứ tự bảng; quy mô khác nhau → bán kính khác nhau (R₂/R₁ = √(tổng₂/tổng₁)).']]}
);

/* ---------- hiển thị ---------- */
const $=(s,r=document)=>r.querySelector(s);
const view=$('#lich-su-dia-li');if(!view)return;
const n1=v=>(Math.round(v*10)/10).toFixed(1).replace('.',',');
const G=LS.grdp,tot=[0,1].map(j=>G.nganh.reduce((s,r)=>s+r[1+j],0));
const pct=G.nganh.map(r=>[0,1].map(j=>r[1+j]/tot[j]*100));
const deg=pct.map(p=>p.map(x=>Math.round(x*10)/10*3.6));
const lan=tot[1]/tot[0],rr=Math.sqrt(lan);
const css=`
#lich-su-dia-li .ldimgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px;margin:8px 0}#lich-su-dia-li .ldimgs figure{margin:0}#lich-su-dia-li .ldimgs img{width:100%;border-radius:10px;border:1px solid var(--line)}#lich-su-dia-li .ldimgs figcaption{font-size:13px;opacity:.8}
#lich-su-dia-li .ldsec{margin:26px 0 8px;display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}
#lich-su-dia-li .ldsec h2{margin:0;font-size:21px}
.ldq{border:1px solid var(--line);border-radius:12px;margin:8px 0;background:var(--bg)}
.ldq>summary{cursor:pointer;padding:11px 14px;list-style:none;display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:start}
.ldq>summary::-webkit-details-marker{display:none}
.ldq>summary b.n{color:var(--accInk);min-width:58px}.ldq>summary .tag{font-size:12px;padding:1px 8px;border-radius:99px;background:var(--tint);color:var(--mut)}
.ldq .hint{display:block;font-size:13px;color:var(--mut);text-decoration:underline;font-style:normal}.ldq .hint:before{content:'Xem đáp án'}.ldq[open] .hint:before{content:'Ẩn đáp án'}
.ldq .an{padding:0 14px 12px 82px;border-top:1px dashed var(--line);padding-top:10px}
@media(max-width:600px){.ldq .an{padding-left:14px}}
.ldds{border:1px solid var(--line);border-radius:14px;padding:14px;margin:12px 0}
.ldds .dan{font-style:italic;color:var(--mut);margin:4px 0 10px}
.ldds table{width:100%;border-collapse:collapse}.ldds td{border-top:1px solid var(--line);padding:8px 6px;vertical-align:top}
.ldds td.c{white-space:nowrap;text-align:right}
.ldds button{font:inherit;font-size:14px;padding:4px 12px;border-radius:8px;border:1px solid var(--line);background:var(--soft);color:inherit;cursor:pointer;margin-left:4px}
.ldds button.on{background:var(--board,#1c3528);color:#fff;border-color:transparent}
.ldds tr.ok td:first-child{box-shadow:inset 3px 0 0 #2c9c6a}.ldds tr.bad td:first-child{box-shadow:inset 3px 0 0 #c0392b}
.ldds .why{display:none;font-size:14px;color:var(--mut);margin-top:4px}.ldds.done .why{display:block}
.ldds .kq{font-weight:700;margin-left:8px}
.ldtb{width:100%;border-collapse:collapse;font-size:15px;margin:8px 0}.ldtb th,.ldtb td{border:1px solid var(--line);padding:6px 8px;text-align:right}.ldtb th:first-child,.ldtb td:first-child{text-align:left}
.ldtb thead th{background:var(--tint)}
.ldcap{font-size:13px;color:var(--mut);margin:2px 0 8px}
.ldpies{display:block;width:100%;max-width:720px;height:auto;margin:8px auto}
.ldgrade{border-radius:14px;padding:14px 16px;background:#e8b7401a;border:1px solid #e8b74066;margin:12px 0}
.ldgrade h3{margin:0 0 6px}.ldgrade li{margin:4px 0}
.ldok{color:light-dark(#1d7a50,#6fd3a2);font-weight:700}.ldno{color:light-dark(#b0392b,#ff9d90);font-weight:700}
`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
const qa=(id,n,q,a,tag)=>`<details class="ldq s" id="${id}" data-cat="Sử – Địa"><summary><b class="n">${n}</b><span><h3 style="display:inline;font-size:inherit;font-weight:600;margin:0">${q}</h3><em class="hint"></em></span>${tag?`<span class="tag">${tag}</span>`:''}</summary><div class="an">${a}</div></details>`;
const table=(t)=>`<div class="scroll"><table class="ldtb"><thead><tr><th>Sản phẩm / Năm</th>${t.nam.map(y=>`<th>${y}</th>`).join('')}</tr></thead><tbody>${t.hang.map(([h,v])=>`<tr><td>${h}</td>${v.map(x=>`<td>${n1(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="ldcap">${t.dv?t.dv+' · ':''}Nguồn: ${t.src}</p>`;

/* biểu đồ tròn mẫu (SVG) – bắt đầu từ 12 giờ, chiều kim đồng hồ, bán kính theo quy mô */
function pies(){const R1=58,R2=Math.round(R1*rr),W=720,H=2*R2+120,cy=R2+40,cx=[170,470];const pat=['nn','cn','dv','th'];
 const arc=(x,y,r,a0,a1)=>{const p=a=>[x+r*Math.sin(a*Math.PI/180),y-r*Math.cos(a*Math.PI/180)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M${x},${y}L${x0.toFixed(1)},${y0.toFixed(1)}A${r},${r} 0 ${a1-a0>180?1:0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}Z`};
 let s=`<svg class="ldpies" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ tròn mẫu quy mô và cơ cấu GRDP năm 2010 và 2024"><defs>
 <pattern id="p-nn" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff"/><line x1="0" y1="0" x2="0" y2="8" stroke="#2c6fd8" stroke-width="2"/></pattern>
 <pattern id="p-cn" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="8" height="8" fill="#fff"/><line x1="0" y1="0" x2="0" y2="8" stroke="#c0392b" stroke-width="2"/></pattern>
 <pattern id="p-dv" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><circle cx="5" cy="5" r="1.6" fill="#333"/></pattern>
 <pattern id="p-th" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/></pattern></defs>`;
 [0,1].forEach(j=>{const r=j?R2:R1;let a=0;G.nganh.forEach((g,i)=>{const d=pct[i][j]*3.6;s+=`<path d="${arc(cx[j],cy,r,a,a+d)}" fill="url(#p-${pat[i]})" stroke="#222" stroke-width="1.2"/>`;
   const m=(a+d/2)*Math.PI/180,lr=r*.62;s+=`<text x="${(cx[j]+lr*Math.sin(m)).toFixed(1)}" y="${(cy-lr*Math.cos(m)+5).toFixed(1)}" text-anchor="middle" font-size="${j?15:12}" font-weight="700" fill="#111" paint-order="stroke" stroke="#fff" stroke-width="3">${n1(pct[i][j])}</text>`;a+=d});
  s+=`<text x="${cx[j]}" y="${cy+r+24}" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">Năm ${G.nam[j]}</text>`});
 s+=`<text x="${W/2}" y="${H-12}" text-anchor="middle" font-size="14" fill="currentColor">Đơn vị: %   ·   R₂₀₂₄ ≈ ${n1(rr)} × R₂₀₁₀ (vì ${n1(tot[1])} : ${n1(tot[0])} ≈ ${n1(lan)} lần)</text></svg>`;
 s+=`<div style="display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:center;font-size:14px">${G.nganh.map((g,i)=>`<span style="display:inline-flex;gap:6px;align-items:center"><svg width="26" height="16"><rect width="26" height="16" fill="url(#p-${pat[i]})" stroke="#222"/></svg>${g[0]}</span>`).join('')}</div>
 <p class="ldcap" style="text-align:center"><b>BIỂU ĐỒ THỂ HIỆN QUY MÔ VÀ CƠ CẤU GRDP CỦA VÙNG TRUNG DU VÀ MIỀN NÚI PHÍA BẮC NĂM 2010 VÀ NĂM 2024</b></p>`;return s}

const ex=(n)=>`<details class="ldq s" id="ld-ex-${n}" data-cat="Sử – Địa">`;
view.innerHTML=`<div class="vh"><h1>Lịch sử và Địa lí 9</h1><p>${LS.title} · ${LS.nam}. Bấm vào câu hỏi để hiện đáp án; phần Đúng – Sai có thể chọn rồi chấm điểm.</p></div>
<div class="ldsec"><h2>Phần I. Trắc nghiệm nhiều lựa chọn</h2><span><button class="btn sm ghost" type="button" data-ldall="1">Hiện tất cả đáp án</button> <button class="btn sm ghost" type="button" data-ldall="0">Ẩn tất cả</button></span></div>
<p class="note">Đề chỉ cho câu hỏi (không có phương án A–D) nên đáp án ghi nội dung cần chọn.</p>
${LS.p1.map((x,i)=>qa('ld-p1-'+(i+1),'Câu '+(i+1),x[0],x[1],x[2])).join('')}
<div class="ldsec"><h2>Phần II. Trắc nghiệm Đúng – Sai</h2></div>
${LS.p2.map((c,k)=>`<section class="ldds s" id="ld-p2-${k+1}" data-cat="Sử – Địa"><h3 style="margin:0">Câu ${k+1}. ${c.t}</h3><p class="dan">${c.dan}</p>
<div class="scroll"><table><tbody>${c.y.map((y,i)=>`<tr data-k="${y[1]}"><td>${'abcd'[i]}) ${y[0]}<div class="why">Đáp án: <b>${y[1]?'Đúng':'Sai'}</b>${y[2]?' – '+y[2]:''}</div></td><td class="c"><button type="button" data-v="1">Đ</button><button type="button" data-v="0">S</button></td></tr>`).join('')}</tbody></table></div>
<div class="kbtns" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center"><button class="btn sm" type="button" data-ldcham>Chấm</button><button class="btn sm ghost" type="button" data-ldlai>Làm lại</button><span class="kq"></span></div></section>`).join('')}
<div class="ldsec"><h2>Phần III. Trắc nghiệm trả lời ngắn</h2></div>
${LS.p3.map((t,k)=>`<section class="s" id="ld-p3-${k+1}" data-cat="Sử – Địa"><h3>Câu ${k+1}. ${t.t}</h3>${table(t)}${t.q.map((x,i)=>qa(`ld-p3-${k+1}-${i+1}`,'abcd'[i]+')',x[0].replace(/^[a-d][).]\s*/,''),x[1]).replace(' s"',' "')).join('')}</section>`).join('')}
<div class="ldsec"><h2>Phần IV. Tự luận</h2></div>
${LS.p4.map((c,k)=>`<section class="s" id="ld-p4-${k+1}" data-cat="Sử – Địa"><h3>${c.t}</h3>${c.q.map((x,i)=>qa(`ld-p4-${k+1}-${i+1}`,'abcd'[i]+')',x[0].replace(/^[a-d]\)\s*/,''),x[1]).replace(' s"',' "')).join('')}</section>`).join('')}
<section class="s" id="ld-p4-3" data-cat="Sử – Địa"><h3>Câu 3. GRDP (giá hiện hành) của vùng Trung du và miền núi phía Bắc năm 2010 và năm 2024</h3>
<div class="scroll"><table class="ldtb"><thead><tr><th>Ngành kinh tế</th><th>Năm 2010</th><th>Năm 2024</th></tr></thead><tbody>${G.nganh.map(g=>`<tr><td>${g[0]}</td><td>${n1(g[1])}</td><td>${n1(g[2])}</td></tr>`).join('')}<tr><td><b>Tổng</b></td><td><b>${n1(tot[0])}</b></td><td><b>${n1(tot[1])}</b></td></tr></tbody></table></div><p class="ldcap">Đơn vị: ${G.dv}. Dòng “Tổng” do trang cộng thêm.</p>
${qa('ld-grdp-a','a)','Tính cơ cấu GRDP (đơn vị: %) của vùng năm 2010 và năm 2024.',`<p>Công thức: tỉ trọng ngành (%) = giá trị ngành : tổng × 100.</p><div class="scroll"><table class="ldtb"><thead><tr><th>Ngành kinh tế</th><th>2010 (%)</th><th>2024 (%)</th><th>Góc 2010</th><th>Góc 2024</th></tr></thead><tbody>${G.nganh.map((g,i)=>`<tr><td>${g[0]}</td><td>${n1(pct[i][0])}</td><td>${n1(pct[i][1])}</td><td>${n1(deg[i][0])}°</td><td>${n1(deg[i][1])}°</td></tr>`).join('')}<tr><td><b>Tổng</b></td><td><b>100,0</b></td><td><b>100,0</b></td><td>360°</td><td>≈ 360°</td></tr></tbody></table></div><p class="ldcap">Góc = % × 3,6. Tổng các góc lệch 0,1° do làm tròn là bình thường.</p>`)}
${qa('ld-grdp-b','b)','Vẽ biểu đồ tròn thể hiện quy mô và cơ cấu GRDP của vùng năm 2010, 2024.',`<ul><li>Vẽ <b>2 hình tròn</b>; vì tổng GRDP năm 2024 gấp ${n1(lan)} lần năm 2010 nên bán kính R₂₀₂₄ = √${n1(lan)} ≈ <b>${n1(rr)} × R₂₀₁₀</b> (ví dụ R₂₀₁₀ = 2 cm → R₂₀₂₄ ≈ ${n1(2*rr)} cm).</li><li>Vẽ từ <b>tia 12 giờ</b>, theo <b>chiều kim đồng hồ</b>, đúng thứ tự trong bảng.</li><li>Ghi số % trong từng hình quạt, ghi năm dưới mỗi hình tròn; <b>một bảng chú giải chung</b>, mỗi ngành một kí hiệu giống nhau ở cả hai hình; tên biểu đồ đầy đủ.</li></ul>${pies()}`)}
${qa('ld-grdp-c','c)','Nhận xét sự thay đổi quy mô và chuyển dịch cơ cấu GRDP của vùng giữa năm 2010 và năm 2024.',`<p><b>* Quy mô:</b> GRDP tăng nhanh, từ ${n1(tot[0])} lên ${n1(tot[1])} nghìn tỉ đồng (tăng ${n1(tot[1]-tot[0])} nghìn tỉ, gấp khoảng ${n1(lan)} lần).</p>
<p><b>* Cơ cấu:</b> chuyển dịch theo hướng tích cực:</p><ul>
<li>Công nghiệp và xây dựng tăng mạnh nhất: ${n1(pct[1][0])}% → ${n1(pct[1][1])}% (tăng ${n1(pct[1][1]-pct[1][0])} điểm %), năm 2024 trở thành ngành chiếm tỉ trọng lớn nhất.</li>
<li>Nông nghiệp, lâm nghiệp, thủy sản giảm: ${n1(pct[0][0])}% → ${n1(pct[0][1])}% (giảm ${n1(pct[0][0]-pct[0][1])} điểm %).</li>
<li>Dịch vụ giảm nhẹ: ${n1(pct[2][0])}% → ${n1(pct[2][1])}% (giảm ${n1(pct[2][0]-pct[2][1])} điểm %), vẫn chiếm tỉ trọng cao.</li>
<li>Thuế sản phẩm trừ trợ cấp giảm: ${n1(pct[3][0])}% → ${n1(pct[3][1])}% (giảm ${n1(pct[3][0]-pct[3][1])} điểm %).</li></ul>
<p>→ Cơ cấu kinh tế của vùng chuyển dịch theo hướng <b>công nghiệp hóa, hiện đại hóa</b>.</p>`)}
<div class="ldgrade" id="ld-cham-grdp"><h3>📝 Nhận xét bài làm của bạn (Câu 3)</h3>
<p><b>a) Xử lí số liệu – <span class="ldok">đúng</span>.</b> Tất cả 8 tỉ trọng đều đúng (22,0 · 27,8 · 37,3 · 12,9 và 15,6 · 40,0 · 36,3 · 8,1). Cần bổ sung:</p><ul>
<li>Tên bảng và đơn vị (%) cho bảng cơ cấu; nên ghi thêm tổng GRDP (220,1 và 1 049,9 nghìn tỉ đồng) để dùng cho phần quy mô.</li>
<li>Đổi độ: 27,8 × 3,6 = 100,08 → <b>100,1°</b> (bạn ghi 100°); 12,9 × 3,6 = 46,44 → <b>46,4°</b> (bạn ghi 46,5°); 8,1 × 3,6 = 29,16 → <b>29,2°</b> (bạn ghi 29,1°). Bạn đã chỉnh để tổng tròn 360° – chấp nhận được, nhưng nên ghi số đúng rồi điều chỉnh khi vẽ.</li></ul>
<p><b>b) Biểu đồ – <span class="ldno">thiếu ý chính “quy mô”</span>.</b></p><ul>
<li><span class="ldok">Đúng:</span> vẽ từ 12 giờ theo chiều kim đồng hồ, đúng thứ tự ngành, có ghi số liệu trong từng hình quạt, có chú giải.</li>
<li><span class="ldno">Lỗi 1:</span> hai hình tròn gần như bằng nhau. Đề yêu cầu thể hiện <b>quy mô</b>, nên hình tròn năm 2024 phải to hơn, bán kính ≈ ${n1(rr)} lần hình năm 2010.</li>
<li><span class="ldno">Lỗi 2:</span> kí hiệu không thống nhất giữa hai năm: năm 2010 nông nghiệp chấm tròn, công nghiệp – xây dựng gạch chéo, dịch vụ hình sao; năm 2024 lại thành nông nghiệp gạch ngang, công nghiệp – xây dựng hình sao, dịch vụ chấm tròn. Hai biểu đồ phải dùng <b>chung một chú giải</b>, mỗi ngành một kí hiệu cố định.</li>
<li><span class="ldno">Lỗi 3:</span> tên biểu đồ thiếu chữ “và”, thiếu tên vùng; nên viết một tên chung cho cả hai hình: “Biểu đồ thể hiện quy mô và cơ cấu GRDP của vùng Trung du và miền núi phía Bắc năm 2010 và năm 2024”, ghi năm dưới mỗi hình và đơn vị %.</li></ul>
<p><b>c) Nhận xét – <span class="ldno">chưa đủ</span>.</b> Hai con số bạn tính đúng (nông nghiệp giảm 6,4; công nghiệp – xây dựng tăng 12,2), nhưng:</p><ul>
<li>Tỉ trọng tăng/giảm phải ghi <b>“điểm %”</b>, không ghi “%”.</li>
<li>Thiếu nhận xét <b>quy mô</b> (tăng từ 220,1 lên 1 049,9 nghìn tỉ đồng, gấp ~4,8 lần) – đây là ý bắt buộc.</li>
<li>Thiếu dịch vụ (giảm 1,0 điểm %) và thuế (giảm 4,8 điểm %).</li>
<li>Câu kết “cơ cấu GRDP tăng mạnh” chưa đúng cách nói: cơ cấu không “tăng”, mà <b>chuyển dịch</b> theo hướng tăng tỉ trọng công nghiệp – xây dựng, giảm nông nghiệp (hướng công nghiệp hóa, hiện đại hóa).</li></ul>
<p>Xem lời giải mẫu ở ý a, b, c ngay phía trên.</p></div>
${(()=>{const I=window.LSDL_IMG||{};const L=[['febbc941','Tính tổng GRDP năm 2010 (220,1) và ví dụ tính tỉ trọng nông nghiệp: 48,4 × 100 : 220,1 = 22%'],['0a499c48','Bảng cơ cấu GRDP (%) năm 2010 – 2024 và nhận xét'],['97917487','Đổi % ra độ (× 3,6) và biểu đồ tròn năm 2010'],['d65c2a75','Đổi % ra độ và biểu đồ tròn năm 2024']].filter(x=>I[x[0]]);return L.length?`<details class="ldq" id="ld-grdp-bang"><summary><b>📷 Bài làm trên bảng lớp (${L.length} ảnh)</b></summary><div class="ldimgs">${L.map(([k,c])=>`<figure><img loading="lazy" src="${I[k]}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div><p class="note">Đối chiếu với phần “Nhận xét bài làm” ở trên: số liệu đúng, cần sửa phần quy mô (bán kính), chú giải và cách ghi “điểm %”.</p></details>`:''})()}</section>
<p class="note" style="margin-top:20px">Nguồn số liệu tham khảo: SGK Lịch sử và Địa lí 9 (Kết nối tri thức) – bài Lâm nghiệp và thủy sản; Quyết định công bố hiện trạng rừng toàn quốc năm 2024 của Bộ Nông nghiệp và Môi trường.</p>`;
// các câu hỏi con đã nằm trong khối .s cha – bỏ class s để tìm kiếm không trùng
view.querySelectorAll('section.s .ldq.s').forEach(d=>d.classList.remove('s'));
view.addEventListener('click',e=>{
 const all=e.target.closest('[data-ldall]');if(all){view.querySelectorAll('[id^="ld-p1-"]').forEach(d=>d.open=all.dataset.ldall==='1');return}
 const b=e.target.closest('.ldds button[data-v]');if(b){const tr=b.closest('tr');tr.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));tr.dataset.c=b.dataset.v;return}
 const c=e.target.closest('[data-ldcham]');if(c){const sec=c.closest('.ldds');let d=0,n=0;sec.querySelectorAll('tr[data-k]').forEach(tr=>{n++;const ok=tr.dataset.c===tr.dataset.k;if(ok)d++;tr.classList.toggle('ok',ok);tr.classList.toggle('bad',!ok)});sec.classList.add('done');sec.querySelector('.kq').textContent=`${d}/${n} ý đúng`;return}
 const l=e.target.closest('[data-ldlai]');if(l){const sec=l.closest('.ldds');sec.classList.remove('done');sec.querySelector('.kq').textContent='';sec.querySelectorAll('tr').forEach(tr=>{tr.classList.remove('ok','bad');delete tr.dataset.c;tr.querySelectorAll('button').forEach(x=>x.classList.remove('on'))})}
});
window.LSDL_N=LS.p1.length+LS.p2.length+LS.p3.length+LS.p4.length+1;
})();
