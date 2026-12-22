/* ================= NGỮ VĂN – tiếng Việt, tu từ, chính tả, làm văn, văn học ================= */
var VAN_DATA = {
  wordtype: { "Từ đơn":["nhà","cây","sông","mưa","gió","ăn","đẹp","trường"], "Từ ghép":["xe đạp","máy bay","bàn ghế","quần áo","sách vở","áo dài","tàu hỏa","hoa hồng","cha mẹ","nhà ăn"], "Từ láy":["long lanh","lấp lánh","xinh xắn","rì rào","lom khom","khúc khích","mênh mông","đo đỏ","nhỏ nhắn","thăm thẳm","róc rách","lạnh lùng"] },
  pos: { "Danh từ":["học sinh","cái bàn","mùa xuân","con mèo","Hà Nội","quyển sách"], "Động từ":["chạy","viết","suy nghĩ","hát","đọc","bay"], "Tính từ":["xanh","cao","vui vẻ","chăm chỉ","đẹp","nhanh nhẹn"], "Số từ":["hai","ba","mười","một trăm"], "Đại từ":["tôi","chúng ta","nó","ai","bao nhiêu"], "Quan hệ từ":["và","nhưng","vì","nên","của","nếu"] },
  rhetoric: [
    ["Mặt hồ phẳng lặng như một tấm gương khổng lồ.","So sánh","Dùng từ “như” để đối chiếu mặt hồ với tấm gương."],
    ["Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.","So sánh","Ca dao: so sánh công cha, nghĩa mẹ với núi, nước."],
    ["Ông mặt trời thức dậy, vươn vai chào ngày mới.","Nhân hóa","Gọi “ông” và gán hành động của người (thức dậy, vươn vai) cho mặt trời."],
    ["Chị gió nghịch ngợm lùa qua khe cửa.","Nhân hóa","Gọi gió là “chị”, gán tính cách “nghịch ngợm” của người."],
    ["Thuyền về có nhớ bến chăng, bến thì một dạ khăng khăng đợi thuyền.","Ẩn dụ","Ca dao: “thuyền” ẩn dụ người đi xa, “bến” ẩn dụ người chờ đợi."],
    ["Uống nước nhớ nguồn.","Ẩn dụ","Tục ngữ: “nguồn” ẩn dụ cho người đã tạo ra thành quả, công ơn."],
    ["Cả lớp cười ồ lên khi nghe câu chuyện.","Hoán dụ","“Lớp” (nơi chứa) dùng để chỉ các bạn học sinh (vật bị chứa)."],
    ["Cả làng ra đồng gặt lúa từ sáng sớm.","Hoán dụ","“Làng” chỉ những người dân trong làng."],
    ["Nhớ sao lớp học năm nào, nhớ sao những buổi chiều mưa tầm tã.","Điệp ngữ","Lặp lại “nhớ sao” để nhấn mạnh nỗi nhớ."],
    ["Cô ấy đẹp nghiêng nước nghiêng thành.","Nói quá","Phóng đại vẻ đẹp để nhấn mạnh."],
    ["Bài toán khó đến mức nghĩ nát óc vẫn chưa ra.","Nói quá","“Nghĩ nát óc” phóng đại mức độ suy nghĩ."],
    ["Ông cụ đã yên nghỉ sau một đời vất vả.","Nói giảm nói tránh","“Yên nghỉ” thay cho “chết” để giảm đau buồn."],
    ["Bài văn của em chưa được hay lắm.","Nói giảm nói tránh","Nói tế nhị thay cho “bài văn dở”."],
    ["Vườn nhà em có cam, bưởi, xoài, nhãn, chuối.","Liệt kê","Kể ra nhiều loại cây liên tiếp."]],
  spell: [["sạch sẽ","sạch xẽ"],["xinh xắn","sinh xắn"],["chăm chỉ","trăm chỉ"],["trung thực","chung thực"],["giản dị","dản dị"],["rực rỡ","rực rở"],["dũng cảm","giũng cảm"],["sửa chữa","sữa chữa"],["nghỉ ngơi","nghĩ ngơi"],["suy nghĩ","suy nghỉ"],["giữ gìn","giữ dìn"],["rạng rỡ","dạng dỡ"],["xào xạc","sào sạc"],["trò chuyện","chò chuyện"],["sương mù","xương mù"],["lẫn lộn","lẩn lộn"],["mãi mãi","mải mãi"],["ngẫm nghĩ","ngẩm nghĩ"],["sắp xếp","xắp xếp"],["chuyện trò","truyện trò"],["dỗ dành","giỗ dành"],["gian dối","dan dối"],["sản xuất","sản suất"],["kiên nhẫn","kiên nhẩn"]]
};
Object.assign(SUBJ_GEN, {
  "van.wordtype"(){ const T = Object.keys(VAN_DATA.wordtype), t = pick(T), w = pick(VAN_DATA.wordtype[t]);
    return { q:`Từ <b style="font-size:22px">“${esc(w)}”</b> thuộc loại nào?`, html:true, options:T, answer:T.indexOf(t), explain:{ "Từ đơn":"Từ đơn chỉ có một tiếng.", "Từ ghép":"Từ ghép: các tiếng có quan hệ về nghĩa.", "Từ láy":"Từ láy: các tiếng có quan hệ láy âm (lặp âm, vần)." }[t] }; },
  "van.pos"(){ const T = Object.keys(VAN_DATA.pos), t = pick(T), w = pick(VAN_DATA.pos[t]), o = shuffle([t, ...shuffle(T.filter(x => x !== t)).slice(0, 3)]);
    return { q:`<b style="font-size:22px">“${esc(w)}”</b> là từ loại gì?`, html:true, options:o, answer:o.indexOf(t), explain:{ "Danh từ":"Chỉ người, vật, hiện tượng, khái niệm.", "Động từ":"Chỉ hoạt động, trạng thái.", "Tính từ":"Chỉ đặc điểm, tính chất.", "Số từ":"Chỉ số lượng, thứ tự.", "Đại từ":"Dùng để trỏ hoặc hỏi thay cho từ khác.", "Quan hệ từ":"Nối các từ, các vế câu." }[t] }; },
  "van.rhetoric"(){ const [s, t, why] = pick(VAN_DATA.rhetoric), T = [...new Set(VAN_DATA.rhetoric.map(x => x[1]))], o = shuffle([t, ...shuffle(T.filter(x => x !== t)).slice(0, 3)]);
    return { q:`Câu sau dùng biện pháp tu từ nào?<div class="exam-def">${esc(s)}</div>`, html:true, options:o, answer:o.indexOf(t), explain:esc(why) }; },
  "van.spell"(){ const [r, w] = pick(VAN_DATA.spell), o = shuffle([r, w]); return { q:"Từ nào viết <b>đúng chính tả</b>?", html:true, options:o, answer:o.indexOf(r), explain:`Viết đúng: <b>${esc(r)}</b>.` }; }
});
var VAN_TOPICS = ["Tả cảnh trường em vào buổi sáng","Kể về một kỉ niệm đáng nhớ với người thân","Cảm nghĩ về mùa thu (hoặc mùa em yêu thích)","Suy nghĩ của em về đức tính trung thực","Giới thiệu một món ăn truyền thống của quê em","Tả một người bạn thân của em"];
var VAN_METHODS = {
  vanWrite(L){
    const box = document.getElementById("van-write"); if (!box) return;
    const saved = this.progress["vanw"] || {}, topic = saved.topic || VAN_TOPICS[0];
    box.innerHTML = `<label class="muted" style="font-size:13px">Chọn đề</label>
      <select id="vw-topic" class="mw-in">${VAN_TOPICS.map(t => `<option ${t === topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
      <textarea id="vw-text" class="wh-note" style="min-height:180px" placeholder="Viết đoạn văn khoảng 120–200 chữ…">${esc(saved.text || "")}</textarea>
      <div class="muted" style="font-size:13px;margin:4px 0 10px">Số chữ: <b id="vw-count">0</b></div>
      <div class="vw-check"><b>Tự kiểm tra:</b><label><input type="checkbox"> Có câu mở đoạn nêu ý chính</label><label><input type="checkbox"> Có chi tiết, ví dụ cụ thể</label><label><input type="checkbox"> Dùng ít nhất 1 biện pháp tu từ</label><label><input type="checkbox"> Có câu kết đoạn</label><label><input type="checkbox"> Đã soát chính tả, dấu câu</label></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${caps.sample ? `<button class="btn" id="vw-ai">✨ AI chấm & nhận xét</button>` : ""}<button class="btn outline" id="vw-save">💾 Lưu bài</button></div>
      <div id="vw-fb"></div>`;
    const ta = document.getElementById("vw-text"), cnt = () => document.getElementById("vw-count").textContent = (ta.value.trim().match(/\S+/g) || []).length;
    ta.oninput = cnt; cnt();
    const save = () => { this.progress["vanw"] = { topic: document.getElementById("vw-topic").value, text: ta.value }; saveProgress(this.progress); };
    document.getElementById("vw-save").onclick = () => { save(); toast("Đã lưu bài viết"); };
    const ai = document.getElementById("vw-ai"); if (ai) ai.onclick = async () => {
      const text = ta.value.trim(); if ((text.match(/\S+/g) || []).length < 30) { toast("Viết dài hơn một chút (ít nhất 30 chữ) nhé!"); return; }
      save(); ai.disabled = true; ai.textContent = "AI đang đọc bài…";
      const prompt = `Bạn là giáo viên Ngữ văn THCS ở Việt Nam. Chấm đoạn văn của học sinh theo đề “${document.getElementById("vw-topic").value}”. Nhận xét thân thiện, cụ thể, bằng tiếng Việt.
Trả về DUY NHẤT JSON: {"score": số từ 0 đến 10, "strengths": ["điểm tốt", ...], "improve": ["điểm cần sửa, chỉ rõ câu/từ", ...], "spelling": ["lỗi chính tả → sửa", ...], "suggestion": "một câu văn hay gợi ý thêm vào bài"}
Bài làm: """${text.slice(0, 3000)}"""`;
      try { let a; if (caps.sample.json) a = await caps.sample.json(prompt, { modelTier:"default", cache:false }); else { const r = await caps.sample(prompt, { modelTier:"default", cache:false }); a = JSON.parse(r.text.replace(/^[^{]*/, "").replace(/[^}]*$/, "")); }
        document.getElementById("vw-fb").innerHTML = `<div class="adv-tip" style="margin-top:12px"><div style="font-size:22px;font-weight:800">Điểm: ${esc(String(a.score))}/10</div>
          ${(a.strengths || []).length ? `<p><b>👍 Điểm tốt:</b></p><ul>${a.strengths.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${(a.improve || []).length ? `<p><b>✏️ Cần cải thiện:</b></p><ul>${a.improve.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${(a.spelling || []).length ? `<p><b>🔤 Chính tả:</b> ${a.spelling.map(esc).join("; ")}</p>` : ""}${a.suggestion ? `<p><b>💡 Gợi ý:</b> <i>${esc(a.suggestion)}</i></p>` : ""}</div>`;
        this.addXP(5);
      } catch (e) { toast(e && (e.code === "limit" || e.code === "busy") ? "🤖 " + e.message : "AI chưa chấm được, thử lại sau nhé."); }
      ai.disabled = false; ai.textContent = "✨ AI chấm & nhận xét";
    };
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, VAN_METHODS);

SUBJECT_COURSES.van = {
 note:"Ngữ văn gồm <b>tiếng Việt</b> (từ, câu, chính tả, biện pháp tu từ), <b>làm văn</b> và <b>văn học</b>. Phần luyện tập dùng ví dụ do ILOW biên soạn cùng ca dao, tục ngữ dân gian.",
 units:[
 { id:"tu", title:"Từ & cấu tạo từ", icon:"🔤", lessons:[
  { id:"tu-read", t:"read", title:"Từ đơn, từ ghép, từ láy", html:`<ul><li><b>Từ đơn</b>: có một tiếng: nhà, cây, đi, đẹp.</li>
    <li><b>Từ ghép</b>: hai tiếng trở lên có <b>quan hệ về nghĩa</b>. Ghép đẳng lập (các tiếng ngang hàng): quần áo, bàn ghế. Ghép chính phụ (có tiếng chính, tiếng phụ): xe đạp, hoa hồng.</li>
    <li><b>Từ láy</b>: các tiếng có <b>quan hệ láy âm</b> (giống âm đầu, vần hoặc cả tiếng): long lanh, lấp lánh, xinh xắn, đo đỏ.</li></ul>
    <p>Mẹo: tách từng tiếng ra, nếu tiếng nào cũng có nghĩa rõ và nghĩa liên quan nhau → thường là từ ghép; nếu chủ yếu giống nhau về âm → từ láy.</p>` },
  { id:"tu-q", t:"quiz", title:"Luyện phân loại từ", gen:"van.wordtype", n:10 },
  { id:"tl-read", t:"read", title:"Từ loại", html:`<table class="kt"><tr><th>Từ loại</th><th>Chức năng</th><th>Ví dụ</th></tr>
    <tr><td>Danh từ</td><td>người, vật, hiện tượng, khái niệm</td><td>học sinh, mưa, tình bạn</td></tr><tr><td>Động từ</td><td>hoạt động, trạng thái</td><td>chạy, viết, suy nghĩ</td></tr>
    <tr><td>Tính từ</td><td>đặc điểm, tính chất</td><td>xanh, cao, chăm chỉ</td></tr><tr><td>Số từ</td><td>số lượng, thứ tự</td><td>hai, mười, thứ nhất</td></tr>
    <tr><td>Đại từ</td><td>trỏ hoặc hỏi thay cho từ khác</td><td>tôi, nó, ai, bao nhiêu</td></tr><tr><td>Quan hệ từ</td><td>nối từ, nối vế câu</td><td>và, nhưng, vì, của</td></tr></table>` },
  { id:"tl-q", t:"quiz", title:"Luyện nhận biết từ loại", gen:"van.pos", n:10 }]},
 { id:"tutu", title:"Biện pháp tu từ", icon:"🎨", lessons:[
  { id:"tt-read", t:"read", title:"Các biện pháp tu từ thường gặp", html:`<ul>
    <li><b>So sánh</b>: đối chiếu sự vật này với sự vật khác có nét tương đồng (như, là, tựa…).</li><li><b>Nhân hóa</b>: gọi, tả vật bằng từ ngữ dùng cho người.</li>
    <li><b>Ẩn dụ</b>: gọi tên sự vật này bằng tên sự vật khác có nét <b>tương đồng</b> (so sánh ngầm).</li><li><b>Hoán dụ</b>: gọi tên bằng sự vật khác có quan hệ <b>gần gũi</b> (bộ phận – toàn thể, vật chứa – vật bị chứa…).</li>
    <li><b>Điệp ngữ</b>: lặp lại từ ngữ để nhấn mạnh.</li><li><b>Nói quá</b>: phóng đại để nhấn mạnh, gây ấn tượng.</li><li><b>Nói giảm nói tránh</b>: nói tế nhị để tránh đau buồn, thô tục.</li><li><b>Liệt kê</b>: kể ra liên tiếp nhiều sự vật.</li></ul>
    <p>Khi làm bài: <b>gọi tên</b> biện pháp → <b>chỉ ra</b> từ ngữ thể hiện → nêu <b>tác dụng</b> (làm cho câu văn sinh động, gợi hình, gợi cảm, nhấn mạnh…).</p>` },
  { id:"tt-cards", t:"cards", title:"Thẻ biện pháp tu từ", cards:`
So sánh|đối chiếu A với B có nét giống nhau|thường có từ: như, là, tựa, bằng
Nhân hóa|dùng từ ngữ của người cho vật|ông mặt trời, chị gió
Ẩn dụ|gọi tên A bằng tên B dựa trên nét tương đồng|“thuyền” – “bến” trong ca dao
Hoán dụ|gọi tên A bằng tên B có quan hệ gần gũi|“cả lớp” chỉ các bạn học sinh
Điệp ngữ|lặp lại từ ngữ để nhấn mạnh|nhớ sao… nhớ sao…
Nói quá|phóng đại mức độ, quy mô|đẹp nghiêng nước nghiêng thành
Nói giảm nói tránh|nói tế nhị, uyển chuyển|yên nghỉ, chưa được hay lắm
Liệt kê|kể liên tiếp nhiều sự vật, hành động|cam, bưởi, xoài, nhãn` },
  { id:"tt-q", t:"quiz", title:"Luyện nhận biết biện pháp tu từ", gen:"van.rhetoric", n:10 }]},
 { id:"ct", title:"Chính tả", icon:"✍️", lessons:[
  { id:"ct-read", t:"read", title:"Các lỗi chính tả hay gặp", html:`<ul><li><b>s / x</b>: sạch sẽ, sản xuất, xinh xắn, xào xạc.</li><li><b>ch / tr</b>: chăm chỉ, trung thực, trò chuyện, chuyện trò.</li>
    <li><b>d / gi / r</b>: dũng cảm, giản dị, giữ gìn, rực rỡ.</li><li><b>Dấu hỏi / ngã</b>: suy nghĩ, nghỉ ngơi, sửa chữa, mãi mãi, ngẫm nghĩ.</li></ul>
    <p>Mẹo dấu hỏi/ngã với từ láy: tiếng đi với thanh <b>ngang, sắc, hỏi</b> thì mang dấu hỏi (nghỉ ngơi, vui vẻ); đi với thanh <b>huyền, nặng, ngã</b> thì mang dấu ngã (mãi mãi, rực rỡ, nghĩ ngợi). Mẹo này đúng với phần lớn từ láy.</p>` },
  { id:"ct-q", t:"quiz", title:"Luyện chính tả", gen:"van.spell", n:12 }]},
 { id:"cau", title:"Câu & dấu câu", icon:"📝", lessons:[
  { id:"cau-read", t:"read", title:"Thành phần câu & các kiểu câu", html:`<p><b>Chủ ngữ</b> (CN) trả lời câu hỏi <i>ai? cái gì? con gì?</i>; <b>vị ngữ</b> (VN) trả lời <i>làm gì? thế nào? là gì?</i>. Ví dụ: <u>Em</u> (CN) / <u>đang học bài</u> (VN).</p>
    <p><b>Câu đơn</b>: một cụm C–V. <b>Câu ghép</b>: hai cụm C–V trở lên: <i>Trời mưa to, đường ngập nước.</i></p>
    <p>Theo mục đích: câu <b>kể</b> (.), câu <b>hỏi</b> (?), câu <b>cảm thán</b> (!), câu <b>cầu khiến</b> (!/.).</p>` },
  { id:"cau-q", t:"quiz", title:"Kiểm tra về câu", qs:[
   ["Trong câu “Đàn chim bay về phía chân trời.”, chủ ngữ là:",["Đàn chim","bay về","phía chân trời"],0,"Đàn chim trả lời câu hỏi “con gì?”."],
   ["“Trời mưa to, đường ngập nước.” là câu:",["Câu ghép","Câu đơn","Câu đặc biệt"],0,"Có hai cụm C–V."],
   ["“Bạn đã làm bài tập chưa?” là câu:",["Câu hỏi","Câu kể","Câu cảm thán"],0,"Dùng để hỏi, kết thúc bằng dấu chấm hỏi."],
   ["“Ôi, cảnh đẹp quá!” là câu:",["Câu cảm thán","Câu cầu khiến","Câu kể"],0,"Bộc lộ cảm xúc."],
   ["“Hãy giữ gìn vệ sinh chung.” là câu:",["Câu cầu khiến","Câu hỏi","Câu ghép"],0,"Yêu cầu, đề nghị (hãy…)."],
   ["Vị ngữ trả lời cho câu hỏi:",["Làm gì? Thế nào? Là gì?","Ai? Cái gì?","Ở đâu? Khi nào?"],0,"Ở đâu/khi nào là trạng ngữ."],
   ["Dấu phẩy trong “Sáng nay, em đi học sớm.” ngăn cách:",["Trạng ngữ với nòng cốt câu","Hai vế câu ghép","Các từ cùng loại"],0,"“Sáng nay” là trạng ngữ."]], n:7 }]},
 { id:"dg", title:"Văn học dân gian", icon:"🏮", lessons:[
  { id:"dg-read", t:"read", title:"Các thể loại văn học dân gian", html:`<ul><li><b>Truyền thuyết</b>: kể về nhân vật, sự kiện lịch sử có yếu tố kì ảo (Thánh Gióng, Sơn Tinh – Thủy Tinh).</li>
    <li><b>Cổ tích</b>: kể về số phận nhân vật quen thuộc, thể hiện ước mơ cái thiện thắng cái ác (Tấm Cám, Thạch Sanh).</li><li><b>Ngụ ngôn</b>: mượn chuyện loài vật, đồ vật để khuyên răn (Ếch ngồi đáy giếng).</li>
    <li><b>Truyện cười</b>: tạo tiếng cười, phê phán thói xấu (Treo biển).</li><li><b>Ca dao</b>: thơ trữ tình dân gian, thường thể lục bát.</li><li><b>Tục ngữ</b>: câu nói ngắn gọn đúc kết kinh nghiệm.</li></ul>` },
  { id:"dg-cards", t:"cards", title:"Tục ngữ, ca dao & ý nghĩa", cards:`
Uống nước nhớ nguồn|biết ơn người đã tạo thành quả cho mình
Ăn quả nhớ kẻ trồng cây|biết ơn công lao của người đi trước
Có công mài sắt, có ngày nên kim|kiên trì thì sẽ thành công
Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao|đoàn kết tạo nên sức mạnh
Tốt gỗ hơn tốt nước sơn|phẩm chất bên trong quan trọng hơn vẻ ngoài
Gần mực thì đen, gần đèn thì sáng|môi trường, bạn bè ảnh hưởng đến con người
Lá lành đùm lá rách|người may mắn giúp đỡ người khó khăn
Học thầy không tày học bạn|học hỏi bạn bè cũng rất quan trọng
Chuồn chuồn bay thấp thì mưa, bay cao thì nắng, bay vừa thì râm|kinh nghiệm dự báo thời tiết
Đi một ngày đàng, học một sàng khôn|đi nhiều nơi thì hiểu biết rộng` },
  { id:"dg-q", t:"quiz", title:"Kiểm tra văn học dân gian", from:["dg-cards"], n:8 }]},
 { id:"tg", title:"Tác giả & tác phẩm", icon:"📜", lessons:[
  { id:"tg-read", t:"read", title:"Một số tác giả tiêu biểu", html:`<ul><li><b>Nguyễn Trãi</b> (1380–1442): <i>Bình Ngô đại cáo</i> (1428), được xem như bản tuyên ngôn độc lập thứ hai của dân tộc.</li>
    <li><b>Nguyễn Du</b> (1765–1820): <i>Truyện Kiều</i>, 3254 câu thơ lục bát, kiệt tác của văn học Việt Nam.</li><li><b>Hồ Xuân Hương</b>: “Bà chúa thơ Nôm”, bài <i>Bánh trôi nước</i>.</li>
    <li><b>Bà Huyện Thanh Quan</b>: <i>Qua Đèo Ngang</i>. <b>Nguyễn Khuyến</b>: chùm thơ thu (<i>Thu điếu</i>…). <b>Nguyễn Đình Chiểu</b>: <i>Lục Vân Tiên</i>.</li>
    <li>Văn xuôi hiện đại: <b>Nam Cao</b> (<i>Lão Hạc</i>), <b>Ngô Tất Tố</b> (<i>Tắt đèn</i>), <b>Vũ Trọng Phụng</b> (<i>Số đỏ</i>).</li></ul>` },
  { id:"tg-cards", t:"cards", title:"Tác phẩm ↔ tác giả", cards:`
Truyện Kiều|Nguyễn Du
Bình Ngô đại cáo|Nguyễn Trãi
Hịch tướng sĩ|Trần Quốc Tuấn
Lục Vân Tiên|Nguyễn Đình Chiểu
Bánh trôi nước|Hồ Xuân Hương
Qua Đèo Ngang|Bà Huyện Thanh Quan
Thu điếu|Nguyễn Khuyến
Lão Hạc|Nam Cao
Tắt đèn|Ngô Tất Tố
Số đỏ|Vũ Trọng Phụng` },
  { id:"tg-q", t:"quiz", title:"Kiểm tra tác giả – tác phẩm", from:["tg-cards"], n:10 }]},
 { id:"lv", title:"Làm văn", icon:"🖊️", lessons:[
  { id:"lv-read", t:"read", title:"Kiểu văn bản & bố cục", html:`<table class="kt"><tr><th>Kiểu văn bản</th><th>Mục đích</th></tr><tr><td>Tự sự</td><td>kể lại sự việc, câu chuyện</td></tr><tr><td>Miêu tả</td><td>tái hiện đặc điểm của người, vật, cảnh</td></tr>
    <tr><td>Biểu cảm</td><td>bày tỏ cảm xúc, tình cảm</td></tr><tr><td>Nghị luận</td><td>trình bày ý kiến, lí lẽ, dẫn chứng</td></tr><tr><td>Thuyết minh</td><td>cung cấp tri thức khách quan về sự vật</td></tr></table>
    <p><b>Bố cục 3 phần</b>: <b>Mở bài</b> (giới thiệu đối tượng; mở trực tiếp hoặc gián tiếp) → <b>Thân bài</b> (triển khai các ý, mỗi ý một đoạn) → <b>Kết bài</b> (tổng kết, nêu cảm nghĩ).</p>
    <p>Đoạn văn tốt: có <b>câu chủ đề</b>, các câu triển khai có <b>chi tiết cụ thể</b>, dùng <b>từ nối</b> (trước hết, bên cạnh đó, cuối cùng…), và <b>câu kết</b>.</p>` },
  { id:"lv-q", t:"quiz", title:"Nhận biết kiểu văn bản", qs:[
   ["“Sáng hôm ấy, em dậy thật sớm để cùng bố đi chợ Tết. Trên đường, bố kể cho em nghe…”",["Tự sự","Thuyết minh","Nghị luận"],0,"Kể lại sự việc theo trình tự."],
   ["“Cây phượng già đứng sừng sững giữa sân trường, tán lá xòe rộng như chiếc ô xanh khổng lồ…”",["Miêu tả","Nghị luận","Thuyết minh"],0,"Tái hiện đặc điểm của cây phượng."],
   ["“Bánh chưng được làm từ gạo nếp, đỗ xanh, thịt lợn, gói bằng lá dong…”",["Thuyết minh","Biểu cảm","Tự sự"],0,"Cung cấp tri thức khách quan."],
   ["“Trung thực là đức tính quý giá, bởi vì người trung thực luôn được tin tưởng…”",["Nghị luận","Miêu tả","Tự sự"],0,"Nêu ý kiến kèm lí lẽ."],
   ["“Mỗi lần nhìn đôi bàn tay chai sạn của mẹ, lòng em lại trào dâng niềm thương yêu…”",["Biểu cảm","Thuyết minh","Nghị luận"],0,"Bày tỏ cảm xúc."],
   ["Phần nào giới thiệu đối tượng của bài văn?",["Mở bài","Thân bài","Kết bài"],0,"Mở bài giới thiệu đối tượng."]], n:6 },
  { id:"lv-write", t:"read", title:"Luyện viết đoạn văn", html:`<p>Chọn một đề, viết đoạn văn 120–200 chữ. Dùng bảng tự kiểm tra bên dưới.</p><div id="van-write"></div>`, after:"vanWrite" }]}
]};
