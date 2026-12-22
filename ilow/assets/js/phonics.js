/* ================= GHÉP VẦN (Phonics) =================
 Từ ghi dạng "từ|các-phần-cách-bằng-·|IPA|nghĩa"; phần chứa mẫu đang học được tô màu.
*/
var PHONICS = [
 { id:"letters", title:"Âm của 26 chữ cái", icon:"🔡", step:1,
   intro:"Trong phonics, mỗi chữ cái có một ÂM (khác với TÊN chữ cái). Ví dụ chữ c tên là /siː/ nhưng âm là /k/ như trong cat. Học âm trước rồi mới ghép được từ.",
   patterns:[
    ["a","æ","Như 'a' há miệng rộng, kéo môi sang hai bên",["apple|a·pple|ˈæpl|quả táo"]],["b","b","Như 'b', rung cổ",["ball|b·all|bɔːl|quả bóng"]],
    ["c","k","Như 'k' (c cứng)",["cat|c·a·t|kæt|con mèo"]],["d","d","Như 'đ'",["dog|d·o·g|dɒɡ|con chó"]],
    ["e","e","Như 'e' ngắn",["egg|e·gg|eɡ|quả trứng"]],["f","f","Như 'ph'",["fish|f·i·sh|fɪʃ|con cá"]],
    ["g","ɡ","Như 'g'",["goat|g·oa·t|ɡəʊt|con dê"]],["h","h","Hơi thở nhẹ",["hat|h·a·t|hæt|cái mũ"]],
    ["i","ɪ","'i' ngắn",["insect|i·n·s·e·c·t|ˈɪnsekt|côn trùng"]],["j","dʒ","Như 'gi' bật mạnh",["jam|j·a·m|dʒæm|mứt"]],
    ["k","k","Như 'k'",["kite|k·i·t·e|kaɪt|con diều"]],["l","l","Như 'l'",["leg|l·e·g|leɡ|cái chân"]],
    ["m","m","Như 'm'",["map|m·a·p|mæp|bản đồ"]],["n","n","Như 'n'",["net|n·e·t|net|cái lưới"]],
    ["o","ɒ","'o' ngắn, môi tròn",["orange|o·r·a·n·ge|ˈɒrɪndʒ|quả cam"]],["p","p","Như 'p', bật hơi",["pen|p·e·n|pen|cái bút"]],
    ["q","kw","Luôn đi với u: /kw/",["queen|qu·ee·n|kwiːn|nữ hoàng"]],["r","r","Lưỡi cong, không rung",["red|r·e·d|red|màu đỏ"]],
    ["s","s","Như 'x'",["sun|s·u·n|sʌn|mặt trời"]],["t","t","Như 'th' tiếng Việt",["top|t·o·p|tɒp|đỉnh"]],
    ["u","ʌ","Như 'ă'",["umbrella|u·m·b·r·e·ll·a|ʌmˈbrelə|cái ô"]],["v","v","Như 'v'",["van|v·a·n|væn|xe tải nhỏ"]],
    ["w","w","Tròn môi như 'qu'",["web|w·e·b|web|mạng nhện"]],["x","ks","/k/ + /s/",["box|b·o·x|bɒks|cái hộp"]],
    ["y","j","Như 'd' giọng Nam",["yes|y·e·s|jes|vâng"]],["z","z","Như /s/ nhưng rung cổ",["zip|z·i·p|zɪp|khóa kéo"]]
   ]},
 { id:"cvc", title:"Ghép từ 3 chữ (CVC)", icon:"🧩", step:2,
   intro:"CVC = Phụ âm + Nguyên âm + Phụ âm. Đọc từng âm rồi ghép nhanh lại: c… a… t → cat. Nguyên âm ở giữa đọc NGẮN.",
   patterns:[
    ["a","æ","a ngắn",["cat|c·a·t|kæt|con mèo","map|m·a·p|mæp|bản đồ","bag|b·a·g|bæɡ|cái túi","hat|h·a·t|hæt|cái mũ","van|v·a·n|væn|xe tải nhỏ"]],
    ["e","e","e ngắn",["bed|b·e·d|bed|cái giường","pen|p·e·n|pen|cái bút","red|r·e·d|red|màu đỏ","net|n·e·t|net|cái lưới","leg|l·e·g|leɡ|cái chân"]],
    ["i","ɪ","i ngắn",["pig|p·i·g|pɪɡ|con lợn","sit|s·i·t|sɪt|ngồi","big|b·i·g|bɪɡ|to","zip|z·i·p|zɪp|khóa kéo","lip|l·i·p|lɪp|môi"]],
    ["o","ɒ","o ngắn",["dog|d·o·g|dɒɡ|con chó","hot|h·o·t|hɒt|nóng","box|b·o·x|bɒks|cái hộp","pot|p·o·t|pɒt|cái nồi","top|t·o·p|tɒp|đỉnh"]],
    ["u","ʌ","u ngắn đọc như 'ă'",["sun|s·u·n|sʌn|mặt trời","cup|c·u·p|kʌp|cái cốc","bus|b·u·s|bʌs|xe buýt","mud|m·u·d|mʌd|bùn","run|r·u·n|rʌn|chạy"]]
   ]},
 { id:"digraph", title:"Chữ ghép (2 chữ = 1 âm)", icon:"🔗", step:3,
   intro:"Hai chữ cái đứng cạnh nhau tạo thành MỘT âm mới, không đọc riêng từng chữ: s + h = /ʃ/ (không phải s-h).",
   patterns:[
    ["sh","ʃ","Chu môi, xì 'suỵt'",["ship|sh·i·p|ʃɪp|con tàu","shop|sh·o·p|ʃɒp|cửa hàng","fish|f·i·sh|fɪʃ|con cá","wish|w·i·sh|wɪʃ|điều ước"]],
    ["ch","tʃ","Như 'ch' bật mạnh",["chip|ch·i·p|tʃɪp|khoai chiên","chin|ch·i·n|tʃɪn|cằm","much|m·u·ch|mʌtʃ|nhiều","lunch|l·u·n·ch|lʌntʃ|bữa trưa"]],
    ["th","θ","Lưỡi giữa hai răng, thổi hơi",["thin|th·i·n|θɪn|gầy, mỏng","bath|b·a·th|bɑːθ|bồn tắm","think|th·i·n·k|θɪŋk|nghĩ","three|th·r·ee|θriː|số ba"]],
    ["th","ð","Lưỡi giữa hai răng, rung cổ",["this|th·i·s|ðɪs|cái này","that|th·a·t|ðæt|cái kia","them|th·e·m|ðem|họ","mother|m·o·th·er|ˈmʌðə|mẹ"]],
    ["ph","f","Đọc như /f/",["phone|ph·o·n·e|fəʊn|điện thoại","photo|ph·o·t·o|ˈfəʊtəʊ|bức ảnh","dolphin|d·o·l·ph·i·n|ˈdɒlfɪn|cá heo","graph|g·r·a·ph|ɡrɑːf|biểu đồ"]],
    ["wh","w","Đọc như /w/",["when|wh·e·n|wen|khi nào","what|wh·a·t|wɒt|cái gì","whale|wh·a·l·e|weɪl|cá voi","white|wh·i·t·e|waɪt|màu trắng"]],
    ["ck","k","Đứng sau nguyên âm ngắn, đọc /k/",["duck|d·u·ck|dʌk|con vịt","sock|s·o·ck|sɒk|chiếc tất","back|b·a·ck|bæk|phía sau","clock|c·l·o·ck|klɒk|đồng hồ"]],
    ["ng","ŋ","Như 'ng'",["ring|r·i·ng|rɪŋ|chiếc nhẫn","sing|s·i·ng|sɪŋ|hát","long|l·o·ng|lɒŋ|dài","king|k·i·ng|kɪŋ|nhà vua"]]
   ]},
 { id:"magic-e", title:"Chữ e câm (Magic e)", icon:"🪄", step:4,
   intro:"Chữ e ở cuối từ KHÔNG đọc, nhưng nó làm nguyên âm phía trước đọc theo TÊN chữ cái (âm dài): cap → cape, kit → kite, hop → hope, cub → cube.",
   patterns:[
    ["a_e","eɪ","a đọc thành 'ây'",["cake|c·a·k·e|keɪk|bánh ngọt","name|n·a·m·e|neɪm|tên","cape|c·a·p·e|keɪp|áo choàng","game|g·a·m·e|ɡeɪm|trò chơi"]],
    ["i_e","aɪ","i đọc thành 'ai'",["bike|b·i·k·e|baɪk|xe đạp","time|t·i·m·e|taɪm|thời gian","kite|k·i·t·e|kaɪt|con diều","five|f·i·v·e|faɪv|số năm"]],
    ["o_e","əʊ","o đọc thành 'âu'",["home|h·o·m·e|həʊm|nhà","rope|r·o·p·e|rəʊp|sợi dây","hope|h·o·p·e|həʊp|hy vọng","nose|n·o·s·e|nəʊz|cái mũi"]],
    ["u_e","juː","u đọc thành 'iu'",["cute|c·u·t·e|kjuːt|dễ thương","tube|t·u·b·e|tjuːb|cái ống","cube|c·u·b·e|kjuːb|khối lập phương","huge|h·u·g·e|hjuːdʒ|khổng lồ"]]
   ],
   pairs:[["cap","cape"],["kit","kite"],["hop","hope"],["cub","cube"],["pin","pine"],["not","note"],["tap","tape"],["hug","huge"]] },
 { id:"teams", title:"Nguyên âm ghép & vần có r", icon:"🤝", step:5,
   intro:"Hai nguyên âm đi cùng nhau thường đọc thành một âm dài. Mẹo trẻ em Anh hay học: “when two vowels go walking, the first one does the talking” (ai → đọc như a dài).",
   patterns:[
    ["ee","iː","i dài",["tree|t·r·ee|triː|cái cây","see|s·ee|siː|nhìn thấy","feet|f·ee·t|fiːt|bàn chân","green|g·r·ee·n|ɡriːn|màu xanh lá"]],
    ["ea","iː","i dài",["sea|s·ea|siː|biển","eat|ea·t|iːt|ăn","read|r·ea·d|riːd|đọc","team|t·ea·m|tiːm|đội"]],
    ["ai","eɪ","'ây'",["rain|r·ai·n|reɪn|mưa","wait|w·ai·t|weɪt|chờ","train|t·r·ai·n|treɪn|tàu hỏa","paint|p·ai·n·t|peɪnt|sơn"]],
    ["ay","eɪ","'ây' (ở cuối từ)",["day|d·ay|deɪ|ngày","play|p·l·ay|pleɪ|chơi","say|s·ay|seɪ|nói","stay|s·t·ay|steɪ|ở lại"]],
    ["oa","əʊ","'âu'",["boat|b·oa·t|bəʊt|con thuyền","road|r·oa·d|rəʊd|con đường","coat|c·oa·t|kəʊt|áo khoác","soap|s·oa·p|səʊp|xà phòng"]],
    ["igh","aɪ","'ai' (gh câm)",["night|n·igh·t|naɪt|ban đêm","light|l·igh·t|laɪt|ánh sáng","high|h·igh|haɪ|cao","right|r·igh·t|raɪt|đúng, bên phải"]],
    ["oo","uː","u dài",["moon|m·oo·n|muːn|mặt trăng","food|f·oo·d|fuːd|thức ăn","pool|p·oo·l|puːl|hồ bơi","zoo|z·oo|zuː|sở thú"]],
    ["oo","ʊ","u ngắn",["book|b·oo·k|bʊk|cuốn sách","look|l·oo·k|lʊk|nhìn","good|g·oo·d|ɡʊd|tốt","foot|f·oo·t|fʊt|bàn chân"]],
    ["ow","aʊ","'ao'",["cow|c·ow|kaʊ|con bò","now|n·ow|naʊ|bây giờ","town|t·ow·n|taʊn|thị trấn","down|d·ow·n|daʊn|xuống"]],
    ["ow","əʊ","'âu'",["snow|s·n·ow|snəʊ|tuyết","slow|s·l·ow|sləʊ|chậm","window|w·i·n·d·ow|ˈwɪndəʊ|cửa sổ","yellow|y·e·ll·ow|ˈjeləʊ|màu vàng"]],
    ["ou","aʊ","'ao'",["house|h·ou·s·e|haʊs|ngôi nhà","out|ou·t|aʊt|ra ngoài","loud|l·ou·d|laʊd|ồn ào","mouth|m·ou·th|maʊθ|cái miệng"]],
    ["oi / oy","ɔɪ","'oi' (oy ở cuối từ)",["coin|c·oi·n|kɔɪn|đồng xu","oil|oi·l|ɔɪl|dầu","boy|b·oy|bɔɪ|cậu bé","toy|t·oy|tɔɪ|đồ chơi"]],
    ["ar","ɑː","'a' dài, không đọc r (giọng Anh)",["car|c·ar|kɑː|ô tô","star|s·t·ar|stɑː|ngôi sao","park|p·ar·k|pɑːk|công viên","farm|f·ar·m|fɑːm|nông trại"]],
    ["or","ɔː","'o' dài",["fork|f·or·k|fɔːk|cái nĩa","horse|h·or·s·e|hɔːs|con ngựa","short|sh·or·t|ʃɔːt|ngắn","sport|s·p·or·t|spɔːt|thể thao"]],
    ["er / ir / ur","ɜː","'ơ' dài – 3 cách viết, 1 âm",["her|h·er|hɜː|cô ấy","bird|b·ir·d|bɜːd|con chim","girl|g·ir·l|ɡɜːl|cô gái","turn|t·ur·n|tɜːn|rẽ, lượt"]]
   ]},
 { id:"families", title:"Họ vần – tự ghép từ", icon:"🧱", step:6,
   intro:"Nhiều từ có chung phần vần (rime): c-at, h-at, b-at. Thuộc một vần là đọc được cả họ từ. Chọn âm đầu + vần để tự ghép, trang cho biết từ có thật không.",
   patterns:[] }
];
// Họ vần: vần → {âm đầu: nghĩa}
var FAMILIES = {
 "at":{b:"con dơi",c:"con mèo",f:"béo",h:"cái mũ",m:"tấm thảm",p:"vỗ nhẹ",r:"con chuột",s:"đã ngồi"},
 "an":{c:"có thể; cái lon",f:"cái quạt",m:"người đàn ông",p:"cái chảo",r:"đã chạy",t:"rám nắng",v:"xe tải nhỏ"},
 "ig":{b:"to",d:"đào",f:"quả sung",p:"con lợn",w:"tóc giả"},
 "op":{h:"nhảy lò cò",m:"cây lau nhà",p:"nổ bốp; nhạc pop",t:"đỉnh",sh:"cửa hàng",st:"dừng lại"},
 "ug":{b:"con bọ",h:"ôm",j:"cái bình",m:"cốc có quai",r:"tấm thảm nhỏ"},
 "et":{b:"đặt cược",g:"lấy, nhận",j:"máy bay phản lực",l:"để cho",m:"đã gặp",n:"cái lưới",p:"thú cưng",s:"bộ; đặt",w:"ướt"},
 "ell":{b:"cái chuông",f:"đã ngã",s:"bán",t:"kể",w:"tốt; cái giếng",sh:"vỏ sò"},
 "ake":{b:"nướng bánh",c:"bánh ngọt",l:"hồ",m:"làm",t:"lấy",w:"thức dậy",sn:"con rắn"},
 "ight":{f:"đánh nhau",l:"ánh sáng",m:"có thể",n:"ban đêm",r:"đúng",s:"tầm nhìn",t:"chật",br:"sáng chói"},
 "ing":{k:"nhà vua",r:"chiếc nhẫn",s:"hát",w:"cánh",th:"vật, điều",br:"mang đến"}
};
var ONSETS = ["b","c","d","f","g","h","j","k","l","m","n","p","r","s","t","v","w","sh","th","st","br","sn"];

PHONICS.forEach(g => g.patterns.forEach(p => {
  p.list = p[3].map(s => { const [w, parts, ipa, vi] = s.split("|"); return { w, parts: parts.split("·"), ipa: "/" + ipa + "/", vi }; });
}));

var PHONICS_METHODS = {
  phonicsTab: "letters",
  render_phonics(){
    const tab = this.phonicsTab, g = PHONICS.find(x => x.id === tab);
    document.getElementById("phonics-tabs").innerHTML = PHONICS.map(x => {
      const best = this.progress["phq:" + x.id];
      return `<button class="chip ${tab === x.id ? "active" : ""}" onclick="app.phonicsTab='${x.id}';app.render_phonics()">${x.step}. ${x.icon} ${esc(x.title)}${best != null ? ` <b>${best}%</b>` : ""}</button>`;
    }).join("");
    const body = document.getElementById("phonics-body");
    let html = `<div class="info"><b>Bước ${g.step}: ${esc(g.title)}.</b> ${esc(g.intro)}</div>`;
    if (g.id === "families") { body.innerHTML = html + this.familyBuilder(); return; }
    html += `<div style="margin-bottom:12px"><button class="btn small" onclick="app.startPhonicsQuiz('${g.id}')">🎯 Quiz bước ${g.step}</button>
      <button class="btn small outline" onclick="app.startSpelling('${g.id}')">✍️ Nghe & viết từ</button></div>`;
    if (g.pairs) html += `<div class="lesson-content"><h4>Thêm e câm, đọc khác hẳn</h4></div><div class="ph-pairs">${g.pairs.map(([a, b]) =>
      `<div class="ph-pair"><button class="ph-w" onclick="speak('${a}')">${a}</button><span>+ e →</span><button class="ph-w long" onclick="speak('${b}')">${b.slice(0, -1)}<span class="ph-e">e</span></button></div>`).join("")}</div>`;
    html += `<div class="${g.id === "letters" ? "ph-letters" : ""}">` + g.patterns.map((p, pi) => this.phonicsCard(g, p, pi)).join("") + `</div>`;
    body.innerHTML = html;
  },
  phonicsCard(g, p, pi){
    const ipaIdx = IPA.findIndex(s => s.sym === p[1] || (p[1] === "ɡ" && s.sym === "ɡ"));
    const key = p[0].replace(/[^a-z]/g, "").split("");
    return `<div class="ph-card">
      <div class="ph-head"><span class="ph-pat">${esc(p[0])}</span><span class="ipa-inline ph-ipa">/${esc(p[1])}/</span>
        ${ipaIdx >= 0 ? `<button class="mini" title="Học kỹ âm này trong khóa IPA" onclick="app.openIPA(${ipaIdx})">📖 Khóa /${esc(p[1])}/</button>` : ""}</div>
      <div class="ph-tip">${esc(p[2])}</div>
      <div class="ph-words">${p.list.map((w, wi) => `<div class="ph-word">
        <div class="ph-tiles" onclick="app.blend('${g.id}',${pi},${wi})" title="Bấm để xem ghép âm">${w.parts.map(part => `<span class="${this.isPatternPart(g, p, part) ? "hl" : ""}">${esc(part)}</span>`).join("")}</div>
        <div class="ipa-inline muted" style="font-size:13px">${esc(w.ipa)}</div><div class="ph-vi">${esc(w.vi)}</div>
        <div><button class="mini" onclick="speak('${w.w}')">🔊</button><button class="mini" onclick="app.blend('${g.id}',${pi},${wi})">🧩</button>
          <button class="mini" id="mic-ph${pi}_${wi}" onclick="startRecording({id:'ph${pi}_${wi}', word:'${w.w}', ipa:'${w.ipa}', keys:[], sym:null, course:'phonics', kind:'vocab', vocabWord:true, sentence:true, ms:3500})">🎙</button></div>
        <div class="live" id="live-ph${pi}_${wi}"></div><div class="result" id="res-ph${pi}_${wi}"></div></div>`).join("")}</div></div>`;
  },
  isPatternPart(g, p, part){
    if (g.id === "letters") return part.toLowerCase().startsWith(p[0]) || (p[0] === "q" && part === "qu");
    if (g.id === "cvc") return part === p[0];
    if (g.id === "magic-e") return part === p[0][0] || part === "e";
    const opts = p[0].split(" / ").map(x => x.trim());
    return opts.includes(part);
  },
  /* ---- Hiệu ứng ghép âm ---- */
  blend(gid, pi, wi){
    const g = PHONICS.find(x => x.id === gid), p = g.patterns[pi], w = p.list[wi];
    this.bl = { w, g, p, i: -1 };
    this.renderBlend();
    clearInterval(this.blTimer);
    this.blTimer = setInterval(() => {
      this.bl.i++;
      if (this.bl.i === w.parts.length) { speak(w.w, 0.55); }
      if (this.bl.i === w.parts.length + 3) { speak(w.w); clearInterval(this.blTimer); }
      this.renderBlend();
    }, 700);
  },
  renderBlend(){
    const { w, g, p, i } = this.bl, n = w.parts.length, merged = i >= n;
    this.modal("🧩 Ghép âm", `<div class="blend">
      <div class="blend-tiles ${merged ? "merged" : ""}">${w.parts.map((part, k) => `<span class="${k <= i ? "on" : ""} ${this.isPatternPart(g, p, part) ? "hl" : ""}">${esc(part)}</span>`).join("")}</div>
      <div class="blend-arrow">${merged ? "⬇" : "&nbsp;"}</div>
      <div class="blend-word ${merged ? "show" : ""}">${esc(w.w)}</div>
      <div class="ipa-inline muted" style="font-size:18px">${merged ? esc(w.ipa) : "&nbsp;"}</div>
      <div style="margin-top:6px">${merged ? esc(w.vi) : "Đọc từng phần…"}</div>
      <div class="muted" style="font-size:12px;margin-top:10px">Máy đọc cả từ (chậm rồi bình thường). Âm lẻ của từng chữ, bạn bấm 📖 để xem video BBC của âm đó.</div>
      <div style="margin-top:12px"><button class="btn small" onclick="app.blend('${g.id}',${g.patterns.indexOf(p)},${p.list.indexOf(w)})">↻ Ghép lại</button><button class="btn small outline" onclick="speak('${w.w}', 0.55)">🐢 Nghe chậm</button></div></div>`);
  },
  /* ---- Họ vần: tự ghép từ ---- */
  familyBuilder(){
    const fb = this.fb = this.fb || { rime: "at", onset: null };
    const rimes = Object.keys(FAMILIES), fam = FAMILIES[fb.rime], found = this.progress["phfam:" + fb.rime] || [];
    const word = fb.onset ? fb.onset + fb.rime : null, ok = word && fam[fb.onset];
    return `<div class="fam">
      <div class="lesson-content"><h4>1. Chọn vần</h4></div>
      <div class="filters">${rimes.map(r => `<button class="chip ${fb.rime === r ? "active" : ""}" onclick="app.fb={rime:'${r}',onset:null};app.render_phonics()">-${r}</button>`).join("")}</div>
      <div class="lesson-content"><h4>2. Chọn âm đầu</h4></div>
      <div class="filters">${ONSETS.map(o => `<button class="chip ${fb.onset === o ? "active" : ""} ${found.includes(o) ? "found" : ""}" onclick="app.pickOnset('${o}')">${o}-</button>`).join("")}</div>
      <div class="fam-result ${word ? (ok ? "ok" : "bad") : ""}">
        ${word ? `<div class="fam-word"><span class="on">${esc(fb.onset)}</span><span class="hl">${esc(fb.rime)}</span></div>
          ${ok ? `<div>✅ <b>${esc(word)}</b> là từ có thật: <b>${esc(fam[fb.onset])}</b> <button class="mini" onclick="speak('${word}')">🔊</button></div>` : `<div>❌ “${esc(word)}” không phải từ tiếng Anh thông dụng. Thử âm đầu khác nhé!</div>`}`
        : `<div class="muted">Chọn một âm đầu để ghép với vần <b>-${esc(fb.rime)}</b></div>`}
      </div>
      <div class="muted" style="margin-top:8px">Đã tìm được ${found.length}/${Object.keys(fam).length} từ trong họ <b>-${esc(fb.rime)}</b>: ${found.map(o => `<b>${esc(o + fb.rime)}</b>`).join(", ") || "chưa có"}</div>
      ${found.length === Object.keys(fam).length ? `<div class="result show ok" style="margin-top:8px">🎉 Bạn đã tìm đủ cả họ -${esc(fb.rime)}!</div>` : ""}
    </div>`;
  },
  pickOnset(o){
    const fb = this.fb; fb.onset = o;
    const fam = FAMILIES[fb.rime], k = "phfam:" + fb.rime, found = this.progress[k] || [];
    if (fam[o]) { speak(o + fb.rime); if (!found.includes(o)) { found.push(o); this.progress[k] = found; saveProgress(this.progress); this.addXP(2); } }
    this.render_phonics();
  },
  /* ---- Quiz & nghe viết ---- */
  phonicsWords(gid){ return PHONICS.find(x => x.id === gid).patterns.flatMap(p => p.list.map(w => ({ w, p }))); },
  startPhonicsQuiz(gid){
    const g = PHONICS.find(x => x.id === gid), items = this.phonicsWords(gid);
    const pats = g.patterns.map(p => p[0]);
    const qs = shuffle(items).slice(0, 8).map(({ w, p }) => {
      const t = pick(g.id === "letters" ? ["sound", "listen"] : g.id === "magic-e" ? ["pattern", "listen", "magic"] : ["pattern", "listen"]);
      if (t === "magic" && g.pairs) {
        const [a, b] = pick(g.pairs);
        const uniq = [...new Set([b, a, b.slice(0, -1) + "y"])]; const o2 = shuffle(uniq);
        return { q:`Thêm e câm vào <b>${a}</b> thì được từ nào? Bấm 🔊 nghe từ mới.`, html:true, say:b, options:o2, answer:o2.indexOf(b), explain:`${a} + e → <b>${b}</b>: nguyên âm đọc dài theo tên chữ cái.` };
      }
      if (t === "listen") {
        const others = shuffle(items.filter(x => x.w.w !== w.w && x.w.ipa !== w.ipa)).slice(0, 3).map(x => x.w.w);   // bỏ từ đồng âm (see / sea)
        const opts = shuffle([w.w, ...others]);
        return { q:"Bấm 🔊 nghe rồi chọn cách viết đúng:", say:w.w, options:opts, answer:opts.indexOf(w.w), explain:`${esc(w.w)} ${esc(w.ipa)} – ${esc(w.vi)}` };
      }
      if (t === "sound") {
        const others = shuffle(g.patterns.filter(x => x[1] !== p[1])).slice(0, 3).map(x => "/" + x[1] + "/");
        const opts = shuffle(["/" + p[1] + "/", ...others]);
        return { q:`Chữ <b style="font-size:20px">${esc(p[0])}</b> (như trong ${esc(w.w)}) đọc là âm nào?`, html:true, say:w.w, options:opts, answer:opts.indexOf("/" + p[1] + "/"), ipaOpts:true, explain:`${esc(p[0])} → /${esc(p[1])}/: ${esc(p[2])}` };
      }
      const wrong = shuffle([...new Set(pats.filter(x => x !== p[0]))]).slice(0, 3);
      const opts = shuffle([p[0], ...wrong]);
      return { q:`Từ <b>${esc(w.w)}</b> ${esc(w.ipa)} có âm <b class="ipa-inline">/${esc(p[1])}/</b> được viết bằng chữ nào?`, html:true, say:w.w, options:opts, answer:opts.indexOf(p[0]), explain:`${w.parts.map(x => this.isPatternPart(g, p, x) ? "<u>" + esc(x) + "</u>" : esc(x)).join("")} – ${esc(p[2])}` };
    });
    this.startQuiz({ title:`Quiz ghép vần – bước ${g.step}`, questions: qs, onDone:(s, n) => {
      const pct = Math.round(s / n * 100), k = "phq:" + gid;
      if (pct > (this.progress[k] || 0)) { this.progress[k] = pct; saveProgress(this.progress); }
      this.render_phonics();
    }});
  },
  startSpelling(gid){
    this.sp = { items: shuffle(this.phonicsWords(gid)).slice(0, 6), i: 0, score: 0, gid };
    this.renderSpelling();
  },
  renderSpelling(){
    const s = this.sp, n = s.items.length;
    if (s.i >= n) {
      this.modal("Kết quả nghe & viết", `<div class="quiz-card" style="text-align:center"><div style="font-size:40px;font-weight:700;color:var(--primary)">${s.score}/${n}</div>
        <button class="btn" onclick="app.startSpelling('${s.gid}')">Làm lại</button><button class="btn outline" onclick="app.closeQuiz()">Đóng</button></div>`);
      return;
    }
    const { w } = s.items[s.i];
    this.modal(`Nghe & viết – ${s.i + 1}/${n}`, `<p style="margin-bottom:10px">Nghe rồi viết lại từ. Gợi ý nghĩa: <b>${esc(w.vi)}</b></p>
      <button class="btn" onclick="speak('${w.w}')">🔊 Nghe</button><button class="btn outline small" onclick="speak('${w.w}', 0.55)">🐢 Chậm</button>
      <div class="g-input" style="margin-top:12px"><input id="sp-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ…" onkeydown="if(event.key==='Enter')app.checkSpelling()"><button class="btn small" onclick="app.checkSpelling()">Kiểm tra</button></div>
      <div id="sp-fb"></div>`);
    setTimeout(() => { speak(w.w); const el = document.getElementById("sp-in"); if (el) el.focus(); }, 80);
  },
  checkSpelling(){
    const s = this.sp, { w, p } = s.items[s.i], v = (document.getElementById("sp-in").value || "").trim().toLowerCase();
    if (!v) { toast("Hãy gõ từ bạn nghe được."); return; }
    const ok = v === w.w.toLowerCase(); if (ok) { s.score++; this.addXP(2); }
    const g = PHONICS.find(x => x.id === s.gid);
    document.getElementById("sp-fb").innerHTML = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}" style="margin-top:12px">${ok ? "✅ Chính xác!" : `❌ Bạn viết “${esc(v)}”.`} Đáp án:
      <span class="ph-tiles inline">${w.parts.map(x => `<span class="${this.isPatternPart(g, p, x) ? "hl" : ""}">${esc(x)}</span>`).join("")}</span> ${esc(w.ipa)}</div>
      <button class="btn" style="margin-top:12px" onclick="app.sp.i++;app.renderSpelling()">${s.i + 1 < s.items.length ? "Từ tiếp ›" : "Xem kết quả"}</button>`;
    document.getElementById("sp-in").disabled = true;
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, PHONICS_METHODS);
