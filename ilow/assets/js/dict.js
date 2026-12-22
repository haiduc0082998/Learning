/* ================= TỪ ĐIỂN =================
 - Tra mọi từ tiếng Anh bằng Free Dictionary API (miễn phí, mã nguồn mở): định nghĩa, phiên âm UK/US, audio, từ đồng nghĩa.
 - Nút mở Cambridge Dictionary (Anh–Việt / Anh–Anh) cho từng từ.
 - “Từ của tôi”: thêm từ tra được vào thẻ ôn tập (lặp lại ngắt quãng).
*/
var DICT_API = "https://api.dictionaryapi.dev/api/v2/entries/en/";
var DICT_CACHE_KEY = "ilow_dict_cache";
var dictMem = {};
function cambridgeURL(w, vi){
  const slug = encodeURIComponent(String(w).trim().toLowerCase().replace(/\s+/g, "-"));
  return "https://dictionary.cambridge.org/dictionary/" + (vi ? "english-vietnamese/" : "english/") + slug;
}
function openCambridge(w, vi){ window.open(cambridgeURL(w, vi), "_blank", "noopener"); }
function clickWords(text){
  return esc(text).replace(/[A-Za-z][A-Za-z'’-]*/g, m => `<span class="cw" onclick="event.stopPropagation();app.openDict('${m.replace(/['’]/g, "")}')">${m}</span>`);
}

var DICT_METHODS = {
  initDict(){ const _c = this.closeQuiz; this.closeQuiz = function(){ this.dictBack = null; _c.call(this); }; },
  myWords(){ return Object.entries(this.progress).filter(([k, v]) => k.startsWith("myword:") && v && v.w).map(([, v]) => ({ topic:"mine", level:"", exVi:"", ex:"", pos:"", ipa:"", ...v })); },
  dictCacheGet(w){
    if (dictMem[w]) return dictMem[w];
    try { const c = JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}"); return c[w] || null; } catch (e) { return null; }
  },
  dictCacheSet(w, data){
    dictMem[w] = data;
    try { const c = JSON.parse(localStorage.getItem(DICT_CACHE_KEY) || "{}"); c[w] = data; const keys = Object.keys(c); if (keys.length > 300) delete c[keys[0]]; localStorage.setItem(DICT_CACHE_KEY, JSON.stringify(c)); } catch (e) {}
  },
  async lookup(word){
    const w = String(word).trim().toLowerCase();
    const hit = this.dictCacheGet(w); if (hit) return hit;
    const res = await withTimeout(fetch(DICT_API + encodeURIComponent(w)), 8000);
    if (res.status === 404) { const nf = { notFound:true }; this.dictCacheSet(w, nf); return nf; }
    if (!res.ok) throw new Error("HTTP " + res.status);
    const arr = await res.json();
    const ph = arr.flatMap(e => e.phonetics || []);
    const uk = ph.find(p => /-uk\.mp3$/.test(p.audio || "")) || {}, us = ph.find(p => /-us\.mp3$/.test(p.audio || "")) || {};
    const text = (arr.find(e => e.phonetic) || {}).phonetic || (ph.find(p => p.text) || {}).text || "";
    const meanings = [];
    arr.forEach(e => (e.meanings || []).forEach(m => {
      let cur = meanings.find(x => x.pos === m.partOfSpeech);
      if (!cur) { cur = { pos:m.partOfSpeech, defs:[], syn:[], ant:[] }; meanings.push(cur); }
      cur.ant.push(...(m.antonyms || []), ...(m.definitions || []).flatMap(d => d.antonyms || []));
      (m.definitions || []).forEach(d => { if (cur.defs.length < 4) cur.defs.push({ d:d.definition, ex:d.example || "" }); });
      cur.syn.push(...(m.synonyms || []), ...(m.definitions || []).flatMap(d => d.synonyms || []));
    }));
    meanings.forEach(m => { m.syn = [...new Set(m.syn)].slice(0, 8); m.ant = [...new Set(m.ant)].slice(0, 6); });
    const data = { word:(arr[0] || {}).word || w, ipa:text, ukText:uk.text || "", ukAudio:uk.audio || "", usText:us.text || "", usAudio:us.audio || "", meanings };
    this.dictCacheSet(w, data); return data;
  },
  playAudio(url, fallback){
    try { const a = new Audio(url); a.play().catch(() => speak(fallback)); } catch (e) { speak(fallback); }
  },
  async openDict(word, back){
    word = String(word || "").trim(); if (!word) return;
    if (back !== undefined) this.dictBack = back;
    const local = this.allWords().find(v => v.w.toLowerCase() === word.toLowerCase());
    const W = JSON.stringify(word);
    const head = `<div class="dict-head"><div><span class="dict-word">${esc(word)}</span> ${local && local.ipa ? `<span class="ipa-inline muted">${esc(local.ipa)}</span>` : ""}${local && local.level ? ` <span class="tag">${local.level}</span>` : ""}</div>
      <button class="btn outline small" onclick="speak(${esc(W)})">🔊 Đọc</button></div>
      ${local && local.vi ? `<div class="dict-vi">🇻🇳 ${esc(local.vi)}${local.ex ? `<div class="sent-vi"><i>${esc(local.ex)}</i>${local.exVi ? " – " + esc(local.exVi) : ""}</div>` : ""}</div>` : ""}`;
    const foot = `<div class="dict-foot">
      <button class="btn small" onclick="app.openWord(${esc(W)})">📚 Trang đầy đủ (video, phát âm…)</button>
      <button class="btn small" onclick="openCambridge(${esc(W)}, true)">📘 Cambridge Anh–Việt ↗</button>
      <button class="btn outline small" onclick="openCambridge(${esc(W)}, false)">Cambridge Anh–Anh ↗</button>
      ${local ? (this.srs(local.w) ? `<span class="tag" style="background:var(--success-bg);color:var(--success)">Đang ôn tập</span>` : `<button class="btn outline small" onclick="app.learnWord(${esc(W)})">➕ Học từ này</button>`)
              : `<button class="btn outline small" onclick="app.addMyWord(${esc(W)})">⭐ Thêm vào Từ của tôi</button>`}
      ${this.dictBack === "flash" ? `<button class="btn outline small" onclick="app.dictBack=null;app.renderFlash()">← Quay lại thẻ</button>` : ""}</div>`;
    this.modal("📖 Từ điển", head + `<div id="dict-body" class="muted" style="padding:10px 0">Đang tra từ điển…</div>` + foot);
    let html;
    try {
      const d = await this.lookup(word);
      if (d.notFound) html = `<div class="info">Từ điển mở không có “${esc(word)}”${/\s/.test(word) ? " (cụm từ thường không có mục riêng)" : ""}. Hãy xem trên Cambridge.</div>`;
      else {
        const au = (url, t, label) => url ? `<button class="btn outline small" onclick="app.playAudio(${esc(JSON.stringify(url))}, ${esc(W)})">🔊 ${label} ${esc(t || "")}</button>` : "";
        html = `<div class="dict-ph">${d.ipa && !(local && local.ipa) ? `<span class="ipa-inline">${esc(d.ipa)}</span>` : ""} ${au(d.ukAudio, d.ukText, "UK")} ${au(d.usAudio, d.usText, "US")}</div>
          ${d.meanings.map(m => `<div class="dict-pos"><span class="tag">${esc(m.pos)}</span>
            <ol>${m.defs.map(x => `<li>${esc(x.d)}${x.ex ? `<div class="sent-vi"><i>“${esc(x.ex)}”</i> <button class="mini" onclick="speak(${esc(JSON.stringify(x.ex))})">🔊</button></div>` : ""}</li>`).join("")}</ol>
            ${m.syn.length ? `<div class="muted" style="font-size:13px">Đồng nghĩa: ${m.syn.map(s => `<span class="cw" onclick="app.openDict(${esc(JSON.stringify(s))})">${esc(s)}</span>`).join(", ")}</div>` : ""}</div>`).join("")}
          <div class="muted" style="font-size:11px;margin-top:6px">Định nghĩa tiếng Anh: Free Dictionary API (Wiktionary, CC BY-SA).</div>`;
      }
    } catch (e) {
      html = `<div class="info">Không tải được từ điển (mạng yếu hoặc trang đang chạy trong Claude, nơi chặn kết nối ra ngoài). Bấm nút Cambridge bên dưới để xem.</div>`;
    }
    const box = document.getElementById("dict-body"); if (box) { box.className = ""; box.innerHTML = html; }
  },
  learnWord(w){
    const v = this.allWords().find(x => x.w.toLowerCase() === w.toLowerCase()); if (!v) return;
    this.progress["srs:" + v.w] = { b:0, d:dayKey() }; saveProgress(this.progress);
    toast(`Đã thêm “${v.w}” vào danh sách ôn hôm nay`); this.openDict(w);
  },
  async addMyWord(w){
    let d = null; try { d = await this.lookup(w); } catch (e) {}
    const m = d && d.meanings && d.meanings[0], def = m && m.defs[0];
    this.modal("⭐ Thêm vào Từ của tôi", `<div class="quiz-card">
      <div class="dict-word" style="margin-bottom:8px">${esc(w)}</div>
      <label class="muted" style="font-size:13px">Nghĩa tiếng Việt (bạn tự ghi)</label>
      <input id="mw-vi" class="mw-in" placeholder="vd: kiên cường" value="">
      <label class="muted" style="font-size:13px">Câu ví dụ (không bắt buộc)</label>
      <input id="mw-ex" class="mw-in" value="${esc(def && def.ex || "")}">
      <div style="margin-top:12px;display:flex;gap:8px"><button class="btn" onclick="app.saveMyWord(${esc(JSON.stringify(w))})">Lưu & học</button><button class="btn outline" onclick="app.openDict(${esc(JSON.stringify(w))})">Hủy</button></div></div>`);
    this._mwMeta = { ipa: d && d.ipa ? d.ipa : "", pos: m ? m.pos : "", en: def ? def.d : "" };
    setTimeout(() => { const i = document.getElementById("mw-vi"); if (i) i.focus(); }, 50);
  },
  saveMyWord(w){
    const vi = (document.getElementById("mw-vi").value || "").trim(), ex = (document.getElementById("mw-ex").value || "").trim(), meta = this._mwMeta || {};
    if (!vi) { toast("Ghi nghĩa tiếng Việt trước nhé"); return; }
    this.progress["myword:" + w] = { w, vi, ex, exVi:"", ipa:meta.ipa || "", pos:meta.pos || "", en:meta.en || "" };
    this.progress["srs:" + w] = { b:0, d:dayKey() };
    saveProgress(this.progress); toast(`⭐ Đã lưu “${w}”, sẽ có trong phần ôn tập hôm nay`);
    this.closeQuiz(); if (this.render_vocab && !document.getElementById("vocab-section").classList.contains("hidden")) this.render_vocab();
  },
  removeMyWord(w){ delete this.progress["myword:" + w]; delete this.progress["srs:" + w]; saveProgress(this.progress); this.myWordsList(); },
  myWordsList(){
    const list = this.myWords();
    this.modal("⭐ Từ của tôi", list.length ? list.map(v => `<div class="word-row"><div style="flex:1"><b class="cw" onclick="app.openDict(${esc(JSON.stringify(v.w))})">${esc(v.w)}</b> <span class="ipa-inline muted">${esc(v.ipa || "")}</span><div>${esc(v.vi)}</div>${v.ex ? `<div class="sent-vi"><i>${esc(v.ex)}</i></div>` : ""}</div>
      <div class="actions"><button class="btn outline small" onclick="speak(${esc(JSON.stringify(v.w))})">🔊</button><button class="btn outline small" onclick="app.removeMyWord(${esc(JSON.stringify(v.w))})">🗑</button></div></div>`).join("")
      + `<button class="btn" style="margin-top:10px" onclick="app.flashList(app.myWords(), '⭐ Từ của tôi')">🃏 Học thẻ</button>`
      : `<div class="info">Chưa có từ nào. Tra một từ bất kỳ ở ô 🔍 trên trang Từ vựng rồi bấm “⭐ Thêm vào Từ của tôi”. Mẹo: bấm vào từ bất kỳ trong lời thoại bài nghe để tra.</div>`);
  }
};
if (typeof FEATURES !== "undefined") Object.assign(FEATURES, DICT_METHODS);
