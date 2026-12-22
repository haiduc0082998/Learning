/* ================= KHO TỪ ĐIỂN =================
 Duyệt toàn bộ từ (kho ILOW + từ bài nghe + Từ của tôi), lọc theo cấp / từ loại / chủ đề / chữ cái / trạng thái.
 Trang chi tiết từ: phát âm UK/US, tách âm IPA (mở khóa âm), nghĩa Việt + định nghĩa Anh, ví dụ, câu trong bài học,
 video người thật dùng từ (YouGlish), luyện nói, ghi chú cá nhân, liên kết Cambridge.
*/
var POS_VI = { "n":"Danh từ", "v":"Động từ", "adj":"Tính từ", "adv":"Trạng từ", "phr v":"Cụm động từ", "idiom":"Thành ngữ", "phr":"Cụm từ", "conj":"Liên từ", "prep":"Giới từ", "pron":"Đại từ", "det":"Hạn định từ", "excl":"Thán từ",
  "noun":"Danh từ", "verb":"Động từ", "adjective":"Tính từ", "adverb":"Trạng từ", "preposition":"Giới từ", "conjunction":"Liên từ", "pronoun":"Đại từ", "interjection":"Thán từ" };
var POS_GROUPS = [["all","Tất cả"],["n","Danh từ"],["v","Động từ"],["adj","Tính từ"],["adv","Trạng từ"],["phr v","Cụm động từ"],["idiom","Thành ngữ & cụm từ"],["other","Khác"]];
function sortKey(w){ return String(w).toLowerCase().replace(/^(a|an|the)\s+/, ""); }
function posVi(p){ return String(p || "").split(/,\s*/).map(x => POS_VI[x.trim()] || x).filter(Boolean).join(" / "); }
function posGroup(p){
  const f = String(p || "").split(",")[0].trim();
  if (["n","v","adj","adv","phr v"].includes(f)) return f;
  if (["idiom","phr"].includes(f)) return "idiom";
  return "other";
}
var IPA_SYMS = typeof IPA !== "undefined" ? IPA.map(s => s.sym).sort((a, b) => b.length - a.length) : [];
function splitIPA(ipa){
  let s = String(ipa || "").replace(/[\/ˈˌ.\s‿(),]/g, "").replace(/g/g, "ɡ").replace(/ɹ/g, "r").replace(/ɚ/g, "ə").replace(/ɝ/g, "ɜː").replace(/ː+/g, "ː");
  const out = [];
  while (s.length) {
    const sym = IPA_SYMS.find(x => s.startsWith(x));
    if (sym) { out.push(sym); s = s.slice(sym.length); } else s = s.slice(1);
  }
  return out;
}

var PARTICLES = [
  ["up","⬆️","lên; tăng lên; làm cho xong, hết sạch; xuất hiện","pick up, clean up, give up, show up"],
  ["down","⬇️","xuống; giảm đi; ghi lại; dừng, hỏng","slow down, write down, calm down, break down"],
  ["out","🚪","ra ngoài; hết sạch; tìm ra, làm rõ; loại bỏ","find out, run out of, figure out, sort out"],
  ["off","✈️","rời đi, bắt đầu; tắt; hủy; tách ra","take off, turn off, call off, set off"],
  ["on","▶️","tiếp tục; bật; mặc vào; dựa vào","go on, carry on, turn on, count on"],
  ["in","📥","vào trong; tham gia; nộp; nhượng bộ","come in, join in, hand in, give in"],
  ["over","🔄","qua, vượt qua; kiểm soát; xem lại","get over, take over, hand over"],
  ["away","💨","rời xa; biến mất; cho đi; cất đi","go away, give away, put away"],
  ["back","↩️","quay lại; trả lại; kìm lại","come back, pay back, hold back"],
  ["through","🚇","xuyên qua; hoàn tất; trải qua, vượt qua","go through, get through, pull through"],
  ["into","🎯","vào bên trong; va vào, gặp; thuyết phục","run into, look into, talk into"],
  ["other","🧩","giới từ / trạng từ khác (after, with, for, across, ahead…)","look after, deal with, come across"]
];
function isThree(v){ return /phr v/.test(v.pos || "") && String(v.w).trim().split(/\s+/).length === 3; }
function pvParts(w){ const t = String(w).trim().split(/\s+/); return { verb:t[0], part:t[1] || "", prep:t.length > 2 ? t.slice(2).join(" ") : "" }; }
function pvBuild(w){ const p = pvParts(w); return `<span class="pv-v">${esc(p.verb)}</span> <span class="pv-p">${esc(p.part)}</span>${p.prep ? ` <span class="pv-r">${esc(p.prep)}</span>` : ""}`; }
function particleOf(w){ const t = String(w).toLowerCase().split(/\s+/)[1] || ""; return PARTICLES.some(p => p[0] === t) ? t : "other"; }

var WORDHUB_METHODS = {
  phrasalList(level){ return this.hubWords().filter(v => /phr v/.test(v.pos || "") && (!level || level === "all" || v.level === level)); },
  renderPhrasal(){
    const st = this.dk, lv = st.pLevel || "all", tab = st.pTab || "particle", all = this.phrasalList(lv), three = all.filter(isThree);
    const known = all.filter(v => this.wordStatus(v) !== "new").length;
    let body;
    if (tab === "three") {
      body = `<div class="wh-card pv-rules"><h4>🧱 Cụm động từ 3 từ là gì?</h4>
          <div class="pv-formula"><span class="pv-v">Động từ</span> + <span class="pv-p">tiểu từ</span> + <span class="pv-r">giới từ</span> + <b>tân ngữ</b></div>
          <div class="pv-ex">I'm ${pvBuild("cutting down on")} <b>sugar</b>. <span class="muted">→ Tôi đang cắt giảm (về khoản) đường.</span></div>
          <ol>
            <li><b>Hai từ đầu tạo nghĩa chính</b>; giới từ cuối (on, with, to, of…) chỉ để nối với tân ngữ.</li>
            <li><b>Không tách được</b>: tân ngữ luôn đứng cuối. ✅ <i>I can't put up with <b>the noise</b>.</i> ❌ <i>put the noise up with</i></li>
            <li><b>Không có tân ngữ thì bỏ giới từ cuối</b>: <i>cut down on sugar → cut down</i>; <i>ran out of milk → the milk ran out</i>.</li>
            <li>Sau <i>look forward <b>to</b></i>, <i>face up <b>to</b></i>, <i>get round <b>to</b></i>… dùng <b>V-ing</b>: ✅ <i>look forward to <b>seeing</b> you</i>.</li>
          </ol></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <button class="btn" onclick="app.prepQuiz()">✍️ Điền giới từ cuối</button>
          <button class="btn outline" onclick="app.orderQuiz()">🧩 Chọn câu đúng trật tự</button>
          <button class="btn outline" onclick="app.flashList(app.phrasalList(app.dk.pLevel).filter(isThree), '🧱 Cụm động từ 3 từ')">🃏 Học thẻ</button></div>
        <div class="pv-table">${three.sort((a, b) => a.w.localeCompare(b.w)).map(v => `<div class="pv-row ${this.wordStatus(v)}" onclick="app.openWord(${esc(JSON.stringify(v.w))})">
          <div class="pv-build">${pvBuild(v.w)} <span class="tag">${v.level || ""}</span></div>
          <div class="pv-vi">${esc(v.vi)}</div>
          <div class="pv-exs"><i>${esc(v.ex || "")}</i> <button class="mini" onclick="event.stopPropagation();speak(${esc(JSON.stringify(v.ex || v.w))})">🔊</button></div></div>`).join("") || `<div class="muted">Chưa có cụm 3 từ ở cấp này.</div>`}</div>`;
    } else {
      const groups = PARTICLES.map(p => ({ p, list: all.filter(v => particleOf(v.w) === p[0]).sort((a, b) => a.w.localeCompare(b.w)) })).filter(g => g.list.length);
      body = `<div class="pv-groups">${groups.map(g => `<div class="pv-card">
        <div class="pv-head"><span class="pv-part">${g.p[1]} ${g.p[0] === "other" ? "khác" : esc(g.p[0])}</span><span class="muted" style="font-size:12px">${g.list.length} cụm</span></div>
        <div class="pv-mean">${esc(g.p[2])}</div>
        <div class="pv-chips">${g.list.map(v => `<button class="pv-chip ${this.wordStatus(v)} ${isThree(v) ? "three" : ""}" title="${esc(v.vi)}" onclick="app.openWord(${esc(JSON.stringify(v.w))})">${esc(v.w)}</button>`).join("")}</div>
        <button class="btn outline small" style="margin-top:8px" onclick="app.flashList(app.phrasalList(app.dk.pLevel).filter(v=>particleOf(v.w)==='${g.p[0]}'), '🔗 Nhóm “${g.p[0] === "other" ? "khác" : g.p[0]}”')">🃏 Học nhóm này</button></div>`).join("")}</div>
        <div class="muted" style="font-size:12px;margin-top:8px">Viền đậm = cụm 3 từ. 🟡 đang học · 🟢 đã thuộc.</div>`;
    }
    document.getElementById("dict-view").innerHTML = `
      <button class="btn outline small" onclick="app.dk.view=null;app.render_dict()">← Kho từ điển</button>
      <div class="word-hero" style="align-items:center"><div style="flex:1;min-width:220px"><div class="wh-word" style="font-size:30px">🔗 Cụm động từ</div>
        <div class="muted">Động từ + tiểu từ (up, out, off…) tạo nghĩa mới. Nắm nghĩa của tiểu từ giúp bạn đoán nghĩa cả cụm.</div>
        <div style="margin-top:6px"><b>${all.length}</b> cụm (${three.length} cụm 3 từ) · đã học <b>${known}</b></div></div>
        <div class="wh-actions"><button class="btn" onclick="app.particleQuiz()">✍️ Luyện điền tiểu từ</button>
          <button class="btn outline" onclick="app.flashList(app.phrasalList(app.dk.pLevel).filter(v=>!app.srs(v.w)).slice(0,20), '🔗 Cụm động từ mới')">🃏 Học 20 cụm mới</button></div></div>
      <div class="pv-tabs"><button class="${tab === "particle" ? "on" : ""}" onclick="app.dk.pTab='particle';app.renderPhrasal()">Theo tiểu từ</button><button class="${tab === "three" ? "on" : ""}" onclick="app.dk.pTab='three';app.renderPhrasal()">🧱 Cụm 3 từ <small>${three.length}</small></button></div>
      <div class="chips" style="margin-bottom:12px">${[["all","Tất cả"], ...CEFR.map(L => [L, L])].map(([k, t]) => `<button class="chip ${lv === k ? "active" : ""}" onclick="app.dk.pLevel='${k}';app.renderPhrasal()">${t} <small>${(tab === "three" ? this.phrasalList(k).filter(isThree) : this.phrasalList(k)).length}</small></button>`).join("")}</div>
      ${body}`;
  },
  prepQuiz(){
    const all = this.phrasalList(this.dk.pLevel).filter(isThree), preps = [...new Set(this.phrasalList("all").filter(isThree).map(v => pvParts(v.w).prep))];
    const pool = shuffle(all.filter(v => { const r = pvParts(v.w).prep; return v.ex && (v.ex.toLowerCase().match(new RegExp("\\b" + r + "\\b", "g")) || []).length === 1; })).slice(0, 10);
    if (pool.length < 3) { toast("Chưa đủ câu cho cấp này, hãy chọn “Tất cả”."); return; }
    const qs = pool.map(v => { const r = pvParts(v.w).prep, o = shuffle([r, ...shuffle(preps.filter(x => x !== r)).slice(0, 3)]);
      return { q:`🧱 Điền giới từ cuối: <i>${esc(v.ex.replace(new RegExp("\\b" + r + "\\b", "i"), "_____"))}</i><div class="muted" style="font-size:13px">${esc(v.exVi || "")}</div>`, html:true, options:o, answer:o.indexOf(r), explain:`${pvBuild(v.w)} = ${esc(v.vi)}` }; });
    this.startQuiz({ title:"🧱 Giới từ trong cụm 3 từ", questions: qs, onDone:(sc, n) => this.addXP(Math.round(sc / n * 10)) });
  },
  orderQuiz(){
    // dựng câu sai từ chính câu ví dụ: chen tân ngữ vào giữa cụm
    const items = shuffle(this.phrasalList(this.dk.pLevel).filter(isThree)).map(v => {
      const p = pvParts(v.w), m = (v.ex || "").match(new RegExp("^(.*?\\b)(\\w+)\\s+" + p.part + "\\s+" + p.prep + "\\s+([^.,!?]+)(.*)$", "i"));
      if (!m) return null;
      const [, pre, vf, obj, post] = m, right = `${pre}${vf} ${p.part} ${p.prep} ${obj}${post}`;
      const w1 = `${pre}${vf} ${obj} ${p.part} ${p.prep}${post}`, w2 = `${pre}${vf} ${p.part} ${obj} ${p.prep}${post}`;
      return { v, right, w1, w2 };
    }).filter(Boolean).slice(0, 8);
    if (items.length < 3) { toast("Chưa đủ câu cho cấp này, hãy chọn “Tất cả”."); return; }
    const qs = items.map(({ v, right, w1, w2 }) => { const o = shuffle([right, w1, w2]);
      return { q:`🧩 Câu nào <b>đúng</b> trật tự? <div class="muted" style="font-size:13px">${esc(v.w)} = ${esc(v.vi)}</div>`, html:true, options:o, answer:o.indexOf(right), explain:`Cụm 3 từ không tách được: tân ngữ đứng sau “${esc(pvParts(v.w).prep)}”. ${esc(v.exVi || "")}` }; });
    this.startQuiz({ title:"🧩 Trật tự cụm 3 từ", questions: qs, onDone:(sc, n) => this.addXP(Math.round(sc / n * 8)) });
  },
  particleQuiz(){
    const opts = PARTICLES.map(p => p[0]).filter(p => p !== "other");
    const pool = shuffle(this.phrasalList(this.dk.pLevel).filter(v => {
      const p = particleOf(v.w); if (p === "other" || !v.ex) return false;
      return (v.ex.toLowerCase().match(new RegExp("\\b" + p + "\\b", "g")) || []).length === 1;
    })).slice(0, 10);
    if (pool.length < 3) { toast("Chưa đủ câu cho cấp này, hãy chọn “Tất cả”."); return; }
    const qs = pool.map(v => { const p = particleOf(v.w), o = shuffle([p, ...shuffle(opts.filter(x => x !== p)).slice(0, 3)]);
      return { q:`🔗 Điền tiểu từ: <i>${esc(v.ex.replace(new RegExp("\\b" + p + "\\b", "i"), "_____"))}</i><div class="muted" style="font-size:13px">${esc(v.exVi || "")}</div>`, html:true, options:o, answer:o.indexOf(p), explain:`<b>${esc(v.w)}</b> = ${esc(v.vi)}` }; });
    this.startQuiz({ title:"🔗 Điền tiểu từ", questions: qs, onDone:(sc, n) => { this.addXP(Math.round(sc / n * 10)); } });
  },
  hubWords(){
    const mine = this.myWords ? this.myWords() : [];
    const all = this.allWords().map(v => ({ ...v, mine: mine.some(m => m.w === v.w) }));
    return all;
  },
  wordStatus(v){ const s = this.srs(v.w); return !s ? "new" : s.b >= 3 ? "known" : "learning"; },
  render_dict(){
    const st = this.dk = this.dk || { q:"", level:"all", pos:"all", topic:"all", letter:"all", status:"all", page:0, word:null };
    if (st.word) return this.renderWordPage(st.word);
    if (st.view === "phrasal") return this.renderPhrasal();
    const words = this.hubWords();
    const topics = VOCAB.filter(t => st.level === "all" || t.level === st.level);
    let list = words.filter(v =>
      (st.level === "all" || v.level === st.level) &&
      (st.pos === "all" || posGroup(v.pos) === st.pos) &&
      (st.topic === "all" || v.topic === st.topic || (st.topic === "listen" && !VOCAB_ALL.includes(v) && !v.mine)) &&
      (st.letter === "all" || sortKey(v.w)[0].toUpperCase() === st.letter) &&
      (st.status === "all" || (st.status === "mine" ? v.mine : this.wordStatus(v) === st.status)));
    const q = st.q.trim().toLowerCase();
    if (q) list = list.filter(v => v.w.toLowerCase().includes(q) || (v.vi || "").toLowerCase().includes(q))
      .sort((a, b) => (b.w.toLowerCase().startsWith(q)) - (a.w.toLowerCase().startsWith(q)) || a.w.length - b.w.length);
    else list.sort((a, b) => sortKey(a.w).localeCompare(sortKey(b.w)));
    const per = 60, pages = Math.max(1, Math.ceil(list.length / per)); st.page = Math.min(st.page, pages - 1);
    const shown = list.slice(st.page * per, (st.page + 1) * per);
    const sel = (key, opts) => `<select onchange="app.dk.${key}=this.value;app.dk.page=0;${key === "level" ? "app.dk.topic='all';" : ""}app.render_dict()">${opts.map(([k, t]) => `<option value="${esc(k)}" ${st[key] === k ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(L => words.some(v => sortKey(v.w)[0].toUpperCase() === L));
    const stats = { total: words.length, learning: words.filter(v => this.wordStatus(v) === "learning").length, known: words.filter(v => this.wordStatus(v) === "known").length };
    const isEn = /^[a-z][a-z' -]*$/i.test(q);
    document.getElementById("dict-view").innerHTML = `
      <div class="hub-search"><input id="hub-q" value="${esc(st.q)}" placeholder="🔍 Gõ từ tiếng Anh hoặc nghĩa tiếng Việt… (Enter để mở / tra mọi từ)" oninput="app.dk.q=this.value;app.dk.page=0;app.renderHubListOnly()" onkeydown="if(event.key==='Enter'&&this.value.trim())app.hubEnter(this.value.trim())">
        <button class="btn outline" onclick="app.dk.view='phrasal';app.render_dict()" title="Cụm động từ">🔗<span class="hide-sm"> Cụm động từ</span></button><button class="btn outline" onclick="app.myWordsList()" title="Từ của tôi">⭐<span class="hide-sm"> Từ của tôi</span></button></div>
      <div class="hub-stats"><span>📚 <b>${stats.total}</b> từ trong kho</span><span>🟡 Đang học <b>${stats.learning}</b></span><span>🟢 Đã thuộc <b>${stats.known}</b></span><span class="muted">+ tra được mọi từ tiếng Anh khác bằng ô tìm kiếm</span></div>
      <div class="hub-filters">
        <label>Cấp ${sel("level", [["all","Tất cả"], ...CEFR.map(L => [L, L])])}</label>
        <label>Từ loại ${sel("pos", POS_GROUPS)}</label>
        <label>Chủ đề ${sel("topic", [["all","Tất cả"], ...topics.map(t => [t.id, t.icon + " " + t.title + " (" + t.level + ")"]), ["listen","🎧 Từ trong bài nghe"]])}</label>
        <label>Trạng thái ${sel("status", [["all","Tất cả"],["new","Chưa học"],["learning","Đang học"],["known","Đã thuộc"],["mine","⭐ Từ của tôi"]])}</label>
      </div>
      <div class="hub-letters"><button class="${st.letter === "all" ? "on" : ""}" onclick="app.dk.letter='all';app.dk.page=0;app.render_dict()">Tất cả</button>${letters.map(L => `<button class="${st.letter === L ? "on" : ""}" onclick="app.dk.letter='${L}';app.dk.page=0;app.render_dict()">${L}</button>`).join("")}</div>
      <div id="hub-list">${this.hubListHTML(list, shown, pages, q, isEn)}</div>`;
  },
  renderHubListOnly(){
    // gõ tìm kiếm: chỉ vẽ lại danh sách để không mất con trỏ trong ô nhập
    const inp = document.getElementById("hub-q"), pos = inp ? inp.selectionStart : 0;
    this.render_dict(); const i2 = document.getElementById("hub-q"); if (i2) { i2.focus(); i2.setSelectionRange(pos, pos); }
  },
  hubListHTML(list, shown, pages, q, isEn){
    const st = this.dk;
    return `${q && isEn && !list.some(v => v.w.toLowerCase() === q) ? `<div class="info">Không có “${esc(q)}” trong kho của ILOW. <button class="btn small" onclick="app.openWord(${esc(JSON.stringify(q))})">📖 Mở trang từ “${esc(q)}” (tra từ điển)</button></div>` : ""}
      <div class="muted" style="font-size:13px;margin:6px 0">${list.length} từ${pages > 1 ? ` · trang ${st.page + 1}/${pages}` : ""}</div>
      <div class="hub-list">${shown.map(v => { const s = this.wordStatus(v);
        return `<div class="hub-item" onclick="app.openWord(${esc(JSON.stringify(v.w))})">
          <div class="hi-top"><b>${esc(v.w)}</b><button class="mini" onclick="event.stopPropagation();speak(${esc(JSON.stringify(v.w))})">🔊</button><span class="hi-dot ${s}" title="${{new:"Chưa học",learning:"Đang học",known:"Đã thuộc"}[s]}"></span></div>
          <div class="ipa-inline muted" style="font-size:13px">${esc(v.ipa || "")}</div>
          <div class="hi-vi">${esc(v.vi || "")}</div>
          <div class="hi-tags">${v.pos ? `<span class="tag">${esc(posVi(v.pos))}</span>` : ""}${v.level ? `<span class="tag">${v.level}</span>` : ""}${v.mine ? `<span class="tag">⭐</span>` : ""}</div></div>`; }).join("")}</div>
      ${pages > 1 ? `<div class="hub-pages"><button class="btn outline small" ${st.page ? "" : "disabled"} onclick="app.dk.page--;app.render_dict();window.scrollTo(0,0)">‹ Trước</button><span>${st.page + 1}/${pages}</span><button class="btn outline small" ${st.page < pages - 1 ? "" : "disabled"} onclick="app.dk.page++;app.render_dict();window.scrollTo(0,0)">Sau ›</button></div>` : ""}`;
  },
  hubEnter(q){
    const v = this.hubWords().find(x => x.w.toLowerCase() === q.toLowerCase() || (x.vi || "").toLowerCase() === q.toLowerCase());
    this.openWord(v ? v.w : q);
  },
  openWord(w){
    const m = document.getElementById("quiz-modal"); if (m && !m.classList.contains("hidden")) this.closeQuiz();
    this.dk = this.dk || { q:"", level:"all", pos:"all", topic:"all", letter:"all", status:"all", page:0, word:null };
    this.dk.word = w; this.show("dict"); window.scrollTo(0, 0);
  },
  closeWord(){ this.dk.word = null; this.stopYG(); this.render_dict(); },
  openPhrasal(){ this.dk = this.dk || { q:"", level:"all", pos:"all", topic:"all", letter:"all", status:"all", page:0, word:null }; this.dk.word = null; this.dk.view = "phrasal"; this.show("dict"); window.scrollTo(0, 0); },
  wordUses(w){
    const re = new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "(s|es|ed|d|ing)?\\b", "i"), out = [];
    (typeof LISTENING !== "undefined" ? LISTENING : []).forEach(p => p.lines.forEach(l => { if (re.test(l[1])) out.push({ en:l[1], vi:l[2], src:`🎧 ${p.title} (${p.level})`, go:`app.openListen('${p.id}','text')` }); }));
    (typeof DIALOGS !== "undefined" ? DIALOGS : []).forEach((d, i) => d.lines.forEach(l => { if (re.test(l[1])) out.push({ en:l[1], vi:l[2], src:`🎭 ${d.title}`, go:`app.show('dialog');app.openDialog(${i})` }); }));
    (typeof GRAMMAR !== "undefined" ? GRAMMAR : []).forEach((g, i) => g.examples.forEach(([en, vi]) => { if (re.test(en)) out.push({ en, vi, src:`📘 ${g.title}`, go:`app.openGrammar(${i})` }); }));
    return out.slice(0, 6);
  },
  renderWordPage(w){
    const v = this.hubWords().find(x => x.w.toLowerCase() === w.toLowerCase()) || { w, vi:"", ipa:"", pos:"", ex:"", exVi:"" };
    const W = esc(JSON.stringify(v.w)), s = this.srs(v.w), status = this.wordStatus(v);
    const syms = splitIPA(v.ipa), uses = this.wordUses(v.w), topic = VOCAB.find(t => t.id === v.topic);
    const related = topic ? topic.list.filter(x => x.w !== v.w).slice(0, 10) : [];
    const note = this.progress["wnote:" + v.w] || "";
    const score = this.progress["score:vocab:" + v.w];
    document.getElementById("dict-view").innerHTML = `
      <button class="btn outline small" onclick="app.closeWord()">← Kho từ điển</button>
      <div class="word-hero">
        <div style="flex:1;min-width:220px">
          <div class="wh-word">${esc(v.w)}</div>
          <div class="wh-ipa"><span class="ipa-inline">${esc(v.ipa || "")}</span> <span id="wh-ipa2" class="ipa-inline muted"></span></div>
          <div class="hi-tags" style="margin-top:6px">${v.pos ? `<span class="tag">${esc(posVi(v.pos))}</span>` : ""}${v.level ? `<span class="tag">Cấp ${v.level}</span>` : ""}${topic ? `<span class="tag">${topic.icon} ${esc(topic.title)}</span>` : ""}
            <span class="tag st-${status}">${{new:"Chưa học",learning:`Đang học · hộp ${s ? s.b : 0}/5`,known:"Đã thuộc"}[status]}</span>${v.mine ? `<span class="tag">⭐ Từ của tôi</span>` : ""}</div>
        </div>
        <div class="wimg wimg-hero" data-w="${esc(v.w)}" data-pos="${esc(v.pos || "")}"></div>
        <div class="wh-actions">
          <button class="btn" onclick="speak(${W})">🔊 Nghe</button>
          <button class="btn outline" onclick="speak(${W}, 0.6)">🐢 Chậm</button>
          <span id="wh-audio"></span>
        </div>
      </div>
      ${v.vi ? `<div class="wh-card"><h4>🇻🇳 Nghĩa</h4><div class="wh-vi">${esc(v.vi)}</div>
        ${v.ex ? `<div class="wh-ex"><i>${clickWords(v.ex)}</i> <button class="mini" onclick="speak(${esc(JSON.stringify(v.ex))})">🔊</button>${v.exVi ? `<div class="muted">${esc(v.exVi)}</div>` : ""}</div>` : ""}</div>` : ""}
      ${/phr v/.test(v.pos || "") ? `<div class="wh-card"><h4>🔗 Cấu tạo cụm động từ</h4><div class="pv-formula">${pvBuild(v.w)}</div>
        <div class="muted" style="font-size:13px;margin-top:6px">${isThree(v) ? `Cụm 3 từ: <b>động từ + tiểu từ + giới từ</b>. Không tách được, tân ngữ đứng sau cùng (vd: <i>${esc(v.w)} <b>something</b></i>). Không có tân ngữ thì có thể bỏ “${esc(pvParts(v.w).prep)}”.` : `Tiểu từ <b>“${esc(pvParts(v.w).part)}”</b>: ${esc((PARTICLES.find(p => p[0] === particleOf(v.w)) || PARTICLES[PARTICLES.length - 1])[2])}.`}
        <a href="#" onclick="app.dk.word=null;app.dk.view='phrasal';app.dk.pTab='${isThree(v) ? "three" : "particle"}';app.render_dict();return false" style="text-decoration:underline">Xem các cụm cùng loại ›</a></div></div>` : ""}
      ${syms.length ? `<div class="wh-card"><h4>🗣️ Phát âm từng âm</h4><div class="wh-syms">${syms.map(x => { const ip = IPA.find(i => i.sym === x);
          return ip ? `<button class="sym-chip" title="Mở khóa học âm /${x}/" onclick="app.openIPA(${ip.idx})">/${x}/</button>` : `<span class="sym-chip">/${x}/</span>`; }).join("")}</div>
        <div class="muted" style="font-size:13px">Bấm vào âm để mở khóa học âm đó (có video BBC). Dấu ˈ đứng trước âm tiết được nhấn.</div></div>` : ""}
      <div class="wh-card"><h4>🎙 Luyện nói từ này</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="btn" id="mic-wd" onclick="startRecording({id:'wd', word:${W}, ipa:${esc(JSON.stringify(v.ipa || ""))}, keys:[], sym:null, course:'vocab', kind:'vocab', vocabWord:true, sentence:true, ms:4000})">🎙 Đọc to</button>
          ${score != null ? `<span class="muted">Điểm cao nhất: <b>${score}</b></span>` : ""}</div>
        <div class="live" id="live-wd"></div><div class="result" id="res-wd"></div></div>
      <div class="wh-card"><h4>📖 Định nghĩa tiếng Anh</h4><div id="wh-def" class="muted">Đang tra từ điển…</div></div>
      <div class="wh-card"><h4>🎬 Video người bản xứ dùng từ này</h4>
        <div class="yg-bar"><button class="btn small ${this.ygAccent !== "us" ? "" : "outline"}" onclick="app.ygAccent='uk';app.loadYG(${W})">🇬🇧 Anh</button><button class="btn small ${this.ygAccent === "us" ? "" : "outline"}" onclick="app.ygAccent='us';app.loadYG(${W})">🇺🇸 Mỹ</button>
          <a class="btn outline small" target="_blank" rel="noopener" href="https://youglish.com/pronounce/${encodeURIComponent(v.w)}/english/${this.ygAccent === "us" ? "us" : "uk"}">Mở YouGlish ↗</a></div>
        <div id="yg-box"><div class="muted">Đang tải video…</div></div>
        <div class="muted" style="font-size:12px;margin-top:4px">Video từ YouTube qua YouGlish: nghe từ “${esc(v.w)}” trong câu nói thật. Bấm ▶ để phát, ⏭ để xem đoạn khác.</div></div>
      ${uses.length ? `<div class="wh-card"><h4>📝 Câu có từ này trong bài học ILOW</h4>${uses.map(u => `<div class="word-row"><div style="flex:1"><div>${clickWords(u.en)}</div><div class="muted">${esc(u.vi)}</div><div class="muted" style="font-size:12px">${esc(u.src)}</div></div>
        <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(u.en))})">🔊</button><button class="btn outline small" onclick="${u.go}">Mở ›</button></div></div>`).join("")}</div>` : ""}
      <div class="wh-card"><h4>✏️ Ghi chú của bạn</h4><textarea class="wh-note" placeholder="Mẹo nhớ, câu tự đặt, từ hay đi kèm…" onchange="app.saveNote(${W}, this.value)">${esc(note)}</textarea></div>
      <div class="wh-card"><h4>🔗 Tra thêm & học</h4><div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn small" onclick="openCambridge(${W}, true)">📘 Cambridge Anh–Việt ↗</button>
        <button class="btn outline small" onclick="openCambridge(${W}, false)">Cambridge Anh–Anh ↗</button>
        ${v.vi ? (s ? `<button class="btn outline small" onclick="app.flashList([app.hubWords().find(x=>x.w===${W})], '🃏 ${esc(v.w).replace(/'/g, "")}')">🃏 Ôn thẻ này</button>` : `<button class="btn small" onclick="app.learnWord(${W});app.render_dict()">➕ Học từ này</button>`)
               : `<button class="btn small" onclick="app.addMyWord(${W})">⭐ Thêm vào Từ của tôi</button>`}</div></div>
      ${related.length ? `<div class="wh-card"><h4>🧩 Cùng chủ đề</h4><div class="wh-rel">${related.map(x => `<button class="chip" onclick="app.openWord(${esc(JSON.stringify(x.w))})">${esc(x.w)}</button>`).join("")}</div></div>` : ""}`;
    this.fillWordDef(v);
    this.loadYG(v.w);
  },
  async fillWordDef(v){
    const box = document.getElementById("wh-def"); if (!box) return;
    try {
      const d = await this.lookup(v.w);
      if (!document.getElementById("wh-def") || this.dk.word !== v.w) return;
      if (d.notFound) { box.innerHTML = `Từ điển mở chưa có mục “${esc(v.w)}”${/\s/.test(v.w) ? " (cụm từ thường không có mục riêng)" : ""}. Xem trên Cambridge ở bên dưới.`; return; }
      const au = (url, t, label) => url ? `<button class="btn outline small" onclick="app.playAudio(${esc(JSON.stringify(url))}, ${esc(JSON.stringify(v.w))})">🔊 ${label} ${esc(t || "")}</button>` : "";
      const a = document.getElementById("wh-audio"); if (a) a.innerHTML = au(d.ukAudio, "", "UK") + au(d.usAudio, "", "US");
      const i2 = document.getElementById("wh-ipa2"); if (i2 && (d.ukText || d.usText || d.ipa)) i2.textContent = [d.ukText && "UK " + d.ukText, d.usText && "US " + d.usText].filter(Boolean).join(" · ") || d.ipa;
      box.className = "";
      box.innerHTML = d.meanings.map(m => `<div class="dict-pos"><span class="tag">${esc(m.pos)} · ${esc(posVi(m.pos))}</span>
        <ol>${m.defs.map(x => `<li>${esc(x.d)}${x.ex ? `<div class="sent-vi"><i>“${esc(x.ex)}”</i> <button class="mini" onclick="speak(${esc(JSON.stringify(x.ex))})">🔊</button></div>` : ""}</li>`).join("")}</ol>
        ${m.syn.length ? `<div class="muted" style="font-size:13px">Đồng nghĩa: ${m.syn.map(s => `<span class="cw" onclick="app.openWord(${esc(JSON.stringify(s))})">${esc(s)}</span>`).join(", ")}</div>` : ""}
        ${m.ant && m.ant.length ? `<div class="muted" style="font-size:13px">Trái nghĩa: ${m.ant.map(s => `<span class="cw" onclick="app.openWord(${esc(JSON.stringify(s))})">${esc(s)}</span>`).join(", ")}</div>` : ""}</div>`).join("")
        + `<div class="muted" style="font-size:11px;margin-top:6px">Nguồn: Free Dictionary API (Wiktionary, CC BY-SA).</div>`;
    } catch (e) {
      if (box) box.innerHTML = `Không tải được định nghĩa (mạng yếu, hoặc trang đang chạy trong Claude nơi chặn kết nối ra ngoài). Xem trên Cambridge ở bên dưới.`;
    }
  },
  saveNote(w, t){ if (t.trim()) this.progress["wnote:" + w] = t; else delete this.progress["wnote:" + w]; saveProgress(this.progress); toast("Đã lưu ghi chú"); },

  /* ---------- Video YouGlish ---------- */
  stopYG(){ try { if (this.ygWidget && this.ygWidget.pause) this.ygWidget.pause(); } catch (e) {} },
  loadYG(w){
    const box = document.getElementById("yg-box"); if (!box) return;
    const acc = this.ygAccent === "us" ? "us" : "uk";
    const link = `<a class="btn small" target="_blank" rel="noopener" href="https://youglish.com/pronounce/${encodeURIComponent(w)}/english/${acc}">▶ Xem video “${esc(w)}” trên YouGlish ↗</a>`;
    if (!CAN_EMBED) { box.innerHTML = `<div class="info">Bản xem trong Claude không nhúng được video bên ngoài. ${link}</div>`; return; }
    box.innerHTML = `<div id="yg-widget"></div>`;
    const make = () => {
      try {
        this.ygWidget = new YG.Widget("yg-widget", { width: Math.min(640, box.clientWidth || 640), components: 8, autoStart: 0,
          events: { onFetchDone: e => { if (!e || !e.totalResult) box.innerHTML = `<div class="info">Chưa có video cho “${esc(w)}”. ${link}</div>`; } } });
        this.ygWidget.fetch(w, "english", acc);
      } catch (e) { box.innerHTML = `<div class="info">${link}</div>`; }
    };
    if (window.YG && YG.Widget) return make();
    window.onYouglishAPIReady = make;
    if (!document.getElementById("yg-js")) {
      const tag = document.createElement("script"); tag.id = "yg-js"; tag.src = "https://youglish.com/public/emb/widget.js"; tag.async = true;
      tag.onerror = () => { const b = document.getElementById("yg-box"); if (b) b.innerHTML = `<div class="info">Không tải được video (mạng chặn YouTube/YouGlish?). ${link}</div>`; };
      document.body.appendChild(tag);
    }
    setTimeout(() => { const b = document.getElementById("yg-box"); if (b && !(window.YG && YG.Widget)) b.innerHTML = `<div class="info">Video tải chậm. ${link}</div>`; }, 9000);
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, WORDHUB_METHODS);
