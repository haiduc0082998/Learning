/* Ngữ văn 9 – Đề ôn thi HKI TP.HCM 2026–2027, Đề 01.
   Nguồn: tài liệu người dùng cung cấp; giữ nguyên đề và hướng dẫn chấm.
   Trang #nv-hki-tphcm-01; câu trả lời tự lưu trên thiết bị. */
(function () {
  'use strict';
  const questions = [
    {
      n: 1, point: '0,5 điểm',
      q: 'Chỉ ra các cặp tiếng hiệp vần với nhau trong khổ thơ bắt đầu bằng dòng “Nhục vì nước, mà đau người trước”.',
      a: 'Các cặp tiếng hiệp vần: “trước” – “nước”; “oan” – “san”; “san” – “ran”.',
      rubric: '• Trả lời đủ các cặp như đáp án: 0,5 điểm.\n• Chỉ ra được 1 – 2 cặp: 0,25 điểm.'
    },
    {
      n: 2, point: '0,5 điểm',
      q: 'Tìm trong khổ thơ bắt đầu bằng dòng “Hai mươi triệu dân cùng của hết” những từ ngữ, hình ảnh diễn tả cảnh mất nước của nhân dân ta.',
      a: 'Các từ ngữ, hình ảnh: “dân cùng của hết”, “nước mất quyền không”, “Nước tanh máu đỏ, non chồng thịt cao”.',
      rubric: '• Trả lời đủ các từ ngữ, hình ảnh như đáp án: 0,5 điểm.\n• Tìm được 1 – 2 từ ngữ, hình ảnh: 0,25 điểm.'
    },
    {
      n: 3, point: '1,0 điểm',
      q: 'Giải thích nghĩa của yếu tố “tiền” trong từ “tiền vương” (dòng thơ “Trải mấy lớp tiền vương dựng mở”) và tìm thêm một từ Hán Việt có yếu tố “tiền” mang nghĩa như vậy. Yếu tố “tiền” trong từ “tiền tệ” có nghĩa giống hay khác? Vì sao?',
      a: '• Yếu tố “tiền” trong “tiền vương” nghĩa là trước (“tiền vương”: các bậc vua đời trước, những người đã dựng nước, mở mang bờ cõi).\n• Một từ Hán Việt có yếu tố “tiền” mang nghĩa “trước”: tiền nhân, tiền bối, tiền đồ, tiền tuyến…\n• Yếu tố “tiền” trong “tiền tệ” mang nghĩa khác: chỉ tiền bạc, đồng tiền. Đây là hai yếu tố Hán Việt đồng âm, khác nghĩa nên dễ gây nhầm lẫn.',
      rubric: '• Giải thích “tiền” trong “tiền vương” là “trước”: 0,5 điểm.\n• Nêu đúng một từ Hán Việt có yếu tố “tiền” cùng nghĩa: 0,25 điểm.\n• Nêu “tiền” trong “tiền tệ” chỉ tiền bạc, đồng tiền; giải thích hai yếu tố đồng âm, khác nghĩa: 0,25 điểm.'
    },
    {
      n: 4, point: '1,0 điểm',
      q: 'Nhận xét sự vận động trong cảm xúc của tác giả từ hai khổ thơ đầu đến khổ thơ cuối của đoạn trích.',
      a: '• Hai khổ thơ đầu: niềm tự hào, yêu mến trước giang sơn gấm vóc và công lao dựng nước của cha ông (“Yêu gì hơn yêu nước nhà ta!”, “lọ vàng”, “Biết bao công của người xưa”).\n• Các khổ thơ tiếp theo: nỗi đau xót, tủi nhục, căm giận trước cảnh mất nước, giặc tàn ác (“thương ôi!”, “lũ sài lang”, “Trông càng thêm nhục, nói càng thêm đau!”).\n• Khổ thơ cuối: cảm xúc chuyển thành lời kêu gọi sôi nổi, niềm tin vào sức mạnh đồng lòng của muôn người (“Hợp muôn sức ra tay quang phục”, “Chữ đồng tâm ấy phải cho một lòng”).\n• Mạch cảm xúc vận động tự nhiên, từ tự hào đến đau xót rồi bừng lên thành khát vọng hành động; tất cả đều xuất phát từ tình yêu nước nồng nàn của tác giả.',
      rubric: '• Nêu cảm xúc tự hào, yêu mến ở hai khổ đầu: 0,25 điểm.\n• Nêu nỗi đau xót, tủi nhục, căm giận ở các khổ tiếp: 0,25 điểm.\n• Nêu lời kêu gọi và niềm tin vào sức mạnh đồng lòng ở khổ cuối: 0,25 điểm.\n• Nhận xét được mạch cảm xúc từ tự hào → đau xót → khát vọng hành động, bắt nguồn từ tình yêu nước: 0,25 điểm.'
    },
    {
      n: 5, point: '2,0 điểm',
      q: 'Đoạn trích được viết khi đất nước còn chìm trong cảnh mất nước, nô lệ. Đọc những dòng thơ ấy hôm nay, em nhận thấy mình cần có trách nhiệm như thế nào với đất nước? (Trình bày câu trả lời trong khoảng 5 – 7 câu.)',
      a: 'Gợi ý:\n• Trân trọng độc lập, hòa bình hôm nay, hiểu rằng đó là thành quả của bao thế hệ cha ông đã đổ máu, hi sinh.\n• Học tập, tìm hiểu lịch sử dân tộc để biết ơn và tiếp nối truyền thống yêu nước.\n• Ra sức học tập, rèn luyện đạo đức, sức khỏe, kĩ năng để sau này góp sức xây dựng đất nước.\n• Sống có trách nhiệm với cộng đồng: chấp hành pháp luật, giữ gìn cảnh quan, di sản; đoàn kết, chung sức với tập thể như tinh thần “đồng tâm” trong bài thơ.\nHọc sinh có thể trình bày theo cách khác nhưng hợp lí, thuyết phục vẫn cho điểm tối đa.',
      rubric: '• 2,0 điểm: trả lời đủ ý, lí giải thuyết phục, đúng dung lượng 5 – 7 câu, diễn đạt mạch lạc.\n• 1,25 – 1,75 điểm: trả lời được phần lớn các ý, lí giải hợp lí nhưng chưa thật sâu sắc hoặc dung lượng chưa đảm bảo.\n• 0,5 – 1,0 điểm: trả lời được một số ý, lí giải còn sơ sài, diễn đạt chưa mạch lạc.\n• 0,25 điểm: trả lời chung chung, chưa đúng trọng tâm.'
    }
  ];
  const essay = {
    prompt: 'Tại không ít di tích lịch sử – văn hóa, người ta vẫn bắt gặp những dòng chữ, hình vẽ do khách tham quan, trong đó có cả học sinh, khắc, viết lên tường, cột, bia đá.\nHãy viết bài văn nghị luận bàn về hiện tượng một bộ phận học sinh viết, vẽ bậy, xâm hại di tích lịch sử – văn hóa và đề xuất giải pháp khả thi để khắc phục hiện tượng này.',
    rubric: 'A. Yêu cầu kiểu bài – 0,25 điểm\nNghị luận về một vấn đề cần giải quyết; trình bày giải pháp khả thi, thuyết phục; đủ ba phần Mở bài, Thân bài, Kết bài.\n\nB. Xác định đúng vấn đề – 0,25 điểm\nHiện tượng một bộ phận học sinh viết, vẽ, khắc bậy, xâm hại di tích lịch sử – văn hóa; đề xuất giải pháp khả thi.\n\nC. Đề xuất hệ thống ý phù hợp – 0,5 điểm\nGiải thích, nêu bản chất; thực trạng, biểu hiện; nguyên nhân chủ quan và khách quan; hậu quả; giải pháp khả thi (bản thân, gia đình, nhà trường, xã hội – trọng tâm); ý kiến trái chiều và phản biện; ý nghĩa của việc giải quyết vấn đề.\n\nD. Triển khai vấn đề – 3,0 điểm\nMở bài (0,25): dẫn từ giá trị di tích lịch sử – văn hóa, nêu hiện tượng và khẳng định cần giải pháp.\n\nThân bài:\n• Giải thích (0,25): di tích là công trình, địa điểm gắn với sự kiện, nhân vật lịch sử hoặc có giá trị văn hóa, nghệ thuật; viết, vẽ, khắc bậy là tùy tiện để lại chữ, hình vẽ, kí hiệu lên tường, cột, bia, tượng…, thể hiện thiếu hiểu biết, thiếu tôn trọng di sản và vi phạm quy định bảo vệ di tích.\n• Thực trạng (0,25): khắc tên, ghi kỉ niệm lên tường, cột, bia đá, thân cây; leo trèo lên tượng, hiện vật để chụp ảnh; tự ý sờ, xê dịch hiện vật, vứt rác; đăng ảnh “đánh dấu” đã đến.\n• Nguyên nhân (0,25): chủ quan – thiếu hiểu biết, muốn “lưu dấu”, thích thể hiện, ý thức giữ gìn kém; khách quan – giáo dục chưa thường xuyên, thiếu biển chỉ dẫn/người hướng dẫn/giám sát, chưa nhắc nhở và xử lí kịp thời.\n• Hậu quả (0,25): hình thành thói quen xấu, bị đánh giá thiếu văn hóa, có thể bị xử phạt; mất mĩ quan, phản cảm, ảnh hưởng hình ảnh tập thể; di tích xuống cấp, tổn hại khó phục hồi, tốn chi phí tu bổ, phai mờ giá trị lịch sử.\n• Ý kiến trái chiều và phản biện (0,25): phản biện quan niệm “viết vài dòng là chuyện nhỏ” bằng việc mỗi vết khắc cộng lại thành tổn hại lớn; di tích là tài sản chung của cộng đồng và nhiều thế hệ.\n• Giải pháp (1,25):\n  – Học sinh (0,75): tìm hiểu giá trị di tích trước khi tham quan; đọc thông tin, nghe thuyết minh, ghi chép điều học được thay vì ghi dấu; tuân thủ nội quy, không viết/vẽ/khắc, leo trèo hay sờ hiện vật; chụp ảnh ở khu vực cho phép; nhắc bạn bè, báo thầy cô/ban quản lí và lan tỏa ý thức bảo vệ di sản. Lí giải: hiểu giá trị di tích sẽ giúp tự giác trân trọng; ý thức tự giác là “hàng rào” bền vững. Có bằng chứng phù hợp, xác thực.\n  – Gia đình, nhà trường (0,25): cha mẹ làm gương, giải thích giá trị di tích; nhà trường lồng ghép giáo dục di sản, tổ chức trải nghiệm có hướng dẫn và nhắc nội quy. Lí giải vai trò hình thành ý thức, thói quen; có bằng chứng phù hợp.\n  – Xã hội (0,25): ban quản lí tăng biển chỉ dẫn, nhân viên hướng dẫn, thiết bị giám sát; cơ quan chức năng xử lí hành vi xâm hại; báo chí, truyền thông lên án hành vi sai và giới thiệu cách tham quan văn minh. Lí giải tác dụng ngăn chặn và hình thành thói quen; có bằng chứng phù hợp.\n\nKết bài (0,25): khẳng định giữ gìn di tích là giữ gìn lịch sử, bản sắc dân tộc; rút bài học tôn trọng di tích, tham quan đúng nội quy, nhắc nhở bạn bè; thông điệp về người tham quan văn minh.\n\nE. Diễn đạt – 0,5 điểm\nĐảm bảo chuẩn chính tả, dùng từ, ngữ pháp tiếng Việt, liên kết câu và đoạn. Mắc nhiều lỗi: 0,25 điểm; mắc quá nhiều lỗi: không cho điểm.\n\nF. Sáng tạo – 0,5 điểm\nCó suy nghĩ sâu sắc, cách diễn đạt mới mẻ; ví dụ phân tích mối liên hệ giữa giữ gìn di tích và lòng biết ơn cha ông, đề xuất sáng kiến sát thực tế như “sổ tay tham quan văn minh” hoặc cuộc thi thuyết minh về di tích địa phương. Đáp ứng tốt: 0,5; một phần: 0,25.\n\nHướng dẫn cho điểm mục triển khai (3,0 điểm): đầy đủ, sâu sắc, giải pháp cụ thể và bằng chứng xác thực: 2,5 – 3,0; tương đối đầy đủ: 1,75 – 2,25; chưa đầy đủ, giải pháp chung chung: 0,75 – 1,5; sơ sài/lạc ý/không có giải pháp: 0,25 – 0,5 điểm.',
    structure: 'Đọc hiểu: 5,0 điểm (5 câu). Phần Viết: 5,0 điểm. Tổng: 10,0 điểm. Thời gian: 90 phút.'
  };
  const poem = 'ÁI QUỐC\n\nNay ta hát một thiên ái quốc,\nYêu gì hơn yêu nước nhà ta!\nTrang nghiêm bốn mặt sơn hà,\nÔng cha để lại cho ta lọ vàng\nTrải mấy lớp tiền vương dựng mở,\nBốn ngàn năm dãi gió dầm mưa,\nBiết bao công của người xưa,\nGang sông, tấc núi, dạ thưa, ruột tằm\n[…]\nHai mươi triệu dân cùng của hết,\nBốn mươi năm nước mất quyền không.\nThương ôi! Công nghiệp tổ tông,\nNước tanh máu đỏ, non chồng thịt cao.\nNon nước ấy biết bao máu mủ,\nNỡ nào đem nuôi lũ sài lang?\nCờ ba sắc, xứ Đông Dương,\nTrông càng thêm nhục, nói càng thêm đau!\nNhục vì nước, mà đau người trước,\nNông nỗi này, non nước cũng oan.\nHồn ơi về với giang san,\nMuôn người muôn tiếng hát ran câu này:\n“Hợp muôn sức ra tay quang phục;\nQuyết có phen rửa nhục báo thù...”\nMấy câu ái quốc reo hò,\nChữ đồng tâm ấy phải cho một lòng.\n\n(Trích “Ái quốc”, Phan Bội Châu, Thơ văn Phan Bội Châu, NXB Văn học, 1986, tr. 96 – 97)';
  const key = 'nv-hki-tphcm-01';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) { return {}; } };
  document.addEventListener('DOMContentLoaded', () => {
    const host = document.getElementById('nv-de');
    const main = document.querySelector('main');
    if (!host || !main || document.getElementById('nv-hki-tphcm-01')) return;
    const tileHost = host.querySelector('.tiles');
    if (tileHost) tileHost.insertAdjacentHTML('afterbegin',
      '<a class="tile entile" href="#nv-hki-tphcm-01"><div class="ln nvln">Đề 01</div><div class="tb"><div class="eyebrow">TP.HCM · Học kì I · 2026–2027 · 90 phút</div><h3>Ái quốc – Phan Bội Châu</h3><div class="tags">Đọc hiểu thơ · Nghị luận xã hội</div><span class="st ok">Có đáp án và hướng dẫn chấm</span></div></a>');
    const d = load();
    const answered = () => questions.filter(q => String(d['q'+q.n] || '').trim()).length + (String(d.essay || '').trim() ? 1 : 0);
    const questionHtml = questions.map(q =>
      '<article class="cau hkiq" id="nv-hki-tphcm-01-c'+q.n+'"><div class="ch"><b>Câu '+q.n+'</b><span><span class="note">'+q.point+'</span><br>'+esc(q.q)+'</span></div>'+
      '<textarea class="nvta" data-hki="q'+q.n+'" rows="'+(q.n===3||q.n===4?5:3)+'" placeholder="Nhập câu trả lời của em…">'+esc(d['q'+q.n] || '')+'</textarea>'+
      '<p class="note hkiwc" data-wc="q'+q.n+'"></p><details class="qz"><summary>Đáp án và hướng dẫn chấm</summary><div class="dc"><p>'+esc(q.a).replace(/\n/g,'<br>')+'</p><p class="lbl2">Thang điểm</p><p>'+esc(q.rubric).replace(/\n/g,'<br>')+'</p></div></details></article>'
    ).join('');
    const page = '<div class="view s detail" id="nv-hki-tphcm-01" data-tab="ngu-van" data-cat="Ngữ văn · Đề ôn HKI TP.HCM">'+
      '<a class="back" href="#ngu-van">← Ngữ văn</a>'+
      '<div class="dh"><div class="eyebrow">Ngữ văn 9 · TP.HCM · Năm học 2026–2027</div><h1>Đề ôn thi học kì I – Đề số 01</h1>'+
      '<p class="note">Thời gian làm bài: 90 phút · Tổng điểm: 10 · Theo cấu trúc đề kiểm tra cuối học kì I của Sở GD&amp;ĐT TP.HCM.</p>'+
      '<p class="note">Tiến độ làm bài: <b id="hki-progress">0/6 phần đã trả lời</b></p><div style="height:8px;background:var(--soft);border-radius:99px;overflow:hidden"><div id="hki-bar" style="height:100%;width:0;background:var(--acc);transition:width .2s"></div></div></div>'+
      '<nav class="nvnav"><a href="#nv-hki-tphcm-01-doc"><b>I</b>Đọc hiểu · 5 điểm</a><a href="#nv-hki-tphcm-01-viet"><b>II</b>Viết · 5 điểm</a></nav>'+
      '<section class="cppsec" id="nv-hki-tphcm-01-doc"><h2>Phần 1. Đọc hiểu (5,0 điểm)</h2><div class="nvtext"><div class="lbl2">Văn bản</div><pre style="white-space:pre-wrap;font:inherit;line-height:1.8;background:var(--soft);padding:16px;border-radius:12px">'+esc(poem)+'</pre></div>'+
      '<p class="note">Đọc văn bản “Ái quốc” của Phan Bội Châu và thực hiện 5 yêu cầu sau.</p>'+questionHtml+'</section>'+
      '<section class="cppsec" id="nv-hki-tphcm-01-viet"><h2>Phần 2. Viết (5,0 điểm)</h2><div class="ck1de">'+esc(essay.prompt).replace(/\n/g,'<br>')+'</div>'+
      '<textarea class="nvta" data-hki="essay" rows="16" placeholder="Viết bài văn nghị luận của em tại đây…">'+esc(d.essay || '')+'</textarea><p class="note hkiwc" data-wc="essay"></p>'+
      '<details class="qz"><summary>Hướng dẫn chấm và dàn ý tham khảo (5,0 điểm)</summary><div class="dc"><p>'+esc(essay.rubric).replace(/\n/g,'<br>')+'</p></div></details></section>'+
      '<div class="box ud"><b>Tự lưu bài làm</b><p class="note">Câu trả lời được lưu tự động trên trình duyệt của thiết bị này. Không cần bấm nút lưu.</p><button class="btn ghost" type="button" id="hki-clear">Xóa toàn bộ câu trả lời</button></div>'+
      '<p class="note">Nguồn: Đề ôn thi học kì I lớp 9 TP.HCM, năm học 2026–2027, Đề số 01; hướng dẫn chấm đi kèm trong tài liệu gốc.</p></div>';
    main.insertAdjacentHTML('beforeend', page);
    const update = () => {
      const count = answered();
      const p = document.getElementById('hki-progress');
      const bar = document.getElementById('hki-bar');
      if (p) p.textContent = count+'/6 phần đã trả lời';
      if (bar) bar.style.width = (count/6*100)+'%';
      document.querySelectorAll('.hkiwc').forEach(el => {
        const t = document.querySelector('[data-hki="'+el.dataset.wc+'"]');
        const n = t && t.value.trim() ? t.value.trim().split(/\s+/).length : 0;
        el.textContent = n ? n+' từ' : '';
      });
    };
    main.addEventListener('input', e => {
      const t = e.target;
      if (!t.matches || !t.matches('[data-hki]')) return;
      d[t.dataset.hki] = t.value;
      try { localStorage.setItem(key, JSON.stringify(d)); } catch (_) {}
      update();
    });
    document.getElementById('hki-clear').addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ câu trả lời đã lưu của Đề 01?')) return;
      Object.keys(d).forEach(k => delete d[k]);
      try { localStorage.removeItem(key); } catch (_) {}
      main.querySelectorAll('[data-hki]').forEach(t => { t.value = ''; });
      update();
    });
    update();
  });
})();