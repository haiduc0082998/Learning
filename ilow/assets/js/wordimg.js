/* ================= ẢNH THẬT CHO TỪ VỰNG TIẾNG ANH =================
 Lấy ảnh minh họa từ Wikipedia (chỉ ảnh có giấy phép tự do – Wikipedia chỉ trả về ảnh tự do qua API này).
 Cách dùng: đặt <span class="wimg" data-w="apple" data-pos="n"></span> ở bất kỳ đâu, ảnh sẽ tự được nạp.
 - Chỉ lấy ảnh cho DANH TỪ (động từ, tính từ… khó có ảnh đúng nghĩa).
 - Bỏ qua từ nhạy cảm / dễ ra ảnh không phù hợp, trang định hướng, bài về bài hát, phim, công ty…
 - Kết quả lưu trong máy (localStorage) để lần sau hiện ngay; người học có thể báo “ảnh không đúng” để ẩn.
*/
var WIMG_KEY = "ilow_wimg_v1";
var WIMG_TITLE = { // từ nhiều nghĩa → chọn đúng bài Wikipedia
  orange:"Orange (fruit)", table:"Table (furniture)", glasses:"Glasses", fan:"Mechanical fan", letter:"Letter (message)", key:"Key (lock)",
  pool:"Swimming pool", doctor:"Physician", nurse:"Nurse", bat:"Bat", mouse:"Mouse", watch:"Watch", bank:"Bank", ruler:"Ruler", pen:"Pen",
  match:"Match", plant:"Plant", crane:"Crane (machine)", seal:"Pinniped", trunk:"Trunk (car)", date:"Date palm", lime:"Key lime", kiwi:"Kiwifruit",
  pepper:"Bell pepper", chip:"French fries", chips:"French fries", cookie:"Cookie", biscuit:"Biscuit", sink:"Sink", bow:"Bow and arrow", tie:"Necktie",
  cap:"Cap", jam:"Fruit preserves", toast:"Toast (food)", nut:"Nut (fruit)", nuts:"Nut (fruit)", bowl:"Bowl", pan:"Frying pan", glass:"Drinking glass",
  cup:"Cup", plate:"Plate (dishware)", board:"Whiteboard", desk:"Desk", map:"Map", ball:"Ball", kite:"Kite", doll:"Doll", robot:"Robot", train:"Train",
  ship:"Ship", boat:"Boat", plane:"Airplane", car:"Car", bus:"Bus", bike:"Bicycle", bicycle:"Bicycle", rain:"Rain", snow:"Snow", sun:"Sun",
  cloud:"Cloud", wind:"Wind", storm:"Storm", rainbow:"Rainbow", fog:"Fog", star:"Star", moon:"Moon", tree:"Tree", flower:"Flower", river:"River",
  mountain:"Mountain", sea:"Sea", beach:"Beach", island:"Island", forest:"Forest", lake:"Lake", desert:"Desert", city:"City", village:"Village",
  house:"House", flat:"Apartment", kitchen:"Kitchen", bedroom:"Bedroom", bathroom:"Bathroom", garden:"Garden", sofa:"Couch", lamp:"Lamp",
  ticket:"Ticket (admission)", passport:"Passport", suitcase:"Suitcase", airport:"Airport", hotel:"Hotel", market:"Marketplace", shop:"Retail",
  money:"Money", coin:"Coin", bread:"Bread", rice:"Rice", egg:"Egg as food", milk:"Milk", cheese:"Cheese", meat:"Meat", fish:"Fish", chicken:"Chicken",
  tea:"Tea", coffee:"Coffee", water:"Water", juice:"Juice", soup:"Soup", cake:"Cake", candy:"Candy", sandwich:"Sandwich", pizza:"Pizza",
  teddy:"Teddy bear", "teddy bear":"Teddy bear", block:"Toy block", blocks:"Toy block", puzzle:"Jigsaw puzzle", drum:"Drum", balloon:"Balloon",
  computer:"Computer", phone:"Mobile phone", laptop:"Laptop", camera:"Camera", television:"Television", tv:"Television", clock:"Clock", calendar:"Calendar"
};
var WIMG_BLOCK = new Set(("body chest breast breasts bottom hip hips naked nude kiss sex sexy underwear bra bikini bath shower birth pregnant pregnancy war gun guns weapon weapons " +
  "kill killer blood die death dead corpse wound injury drug drugs cigarette smoke smoking beer wine alcohol vodka prison crime criminal bomb skeleton operation surgery disease " +
  "cancer virus toilet penis vagina bum butt lips skin belly stomach navel leg legs thigh love lover date dating marriage wedding husband wife boyfriend girlfriend " +
  "religion god church mosque temple politics election president terrorist terrorism racism slave slavery murder suicide abuse violence attack fight army soldier enemy " +
  "gay lesbian").split(" "));
var WIMG_BADDESC = /\b(song|single|album|film|movie|band|television series|tv series|video game|novel|company|brand|magazine|newspaper|musician|singer|rapper|actor|actress|footballer|politician|surname|given name|disambiguation|journal|software|programming|record label|comic|manga|anime|episode)\b/i;
var WIMG_MEM = null, WIMG_PENDING = {};
function wimgStore(){ if (!WIMG_MEM) { try { WIMG_MEM = JSON.parse(localStorage.getItem(WIMG_KEY) || "{}"); } catch (e) { WIMG_MEM = {}; } } return WIMG_MEM; }
function wimgSave(){ try { const m = wimgStore(), k = Object.keys(m); if (k.length > 3000) k.slice(0, k.length - 3000).forEach(x => delete m[x]); localStorage.setItem(WIMG_KEY, JSON.stringify(m)); } catch (e) {} }
function wimgAllowed(w, pos){
  w = String(w || "").trim().toLowerCase(); if (!w || w.length < 2 || WIMG_BLOCK.has(w) || w.split(/\s+/).some(x => WIMG_BLOCK.has(x))) return false;
  if (!/^[a-z][a-z' -]*$/.test(w) || w.split(/\s+/).length > 3) return false;
  if (pos && !/(^|[^a-z])n($|[^a-z])|noun/i.test(pos)) return false; // chỉ danh từ
  return true;
}
async function wordImage(w, pos){
  w = String(w).trim().toLowerCase(); if (!wimgAllowed(w, pos)) return null;
  const m = wimgStore(); if (w in m) return m[w] || null;
  if (WIMG_PENDING[w]) return WIMG_PENDING[w];
  return WIMG_PENDING[w] = (async () => {
    let r = null;
    try {
      const title = WIMG_TITLE[w] || (w.charAt(0).toUpperCase() + w.slice(1));
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null; const to = setTimeout(() => ctl && ctl.abort(), 7000);
      const res = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_")) + "?redirect=true", { signal: ctl ? ctl.signal : undefined });
      clearTimeout(to);
      if (res.ok) { const d = await res.json();
        const desc = (d.description || "") + " " + (d.title || "");
        if (d.type !== "disambiguation" && d.thumbnail && d.thumbnail.source && !WIMG_BADDESC.test(desc))
          r = { s: d.thumbnail.source, p: (d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page) || ("https://en.wikipedia.org/wiki/" + encodeURIComponent(title)), t: d.title };
      } else if (res.status !== 404) { delete WIMG_PENDING[w]; return null; } // lỗi tạm thời: không lưu
    } catch (e) { delete WIMG_PENDING[w]; return null; } // mất mạng / bị chặn: thử lại lần sau
    m[w] = r || 0; wimgSave(); delete WIMG_PENDING[w]; return r;
  })();
}
function wimgHide(w){ const m = wimgStore(); m[String(w).toLowerCase()] = 0; wimgSave();
  document.querySelectorAll(".wimg").forEach(el => { if (el.dataset.w && el.dataset.w.toLowerCase() === String(w).toLowerCase()) { el.innerHTML = ""; el.classList.remove("ok"); } });
  if (typeof toast === "function") toast("Đã ẩn ảnh của từ này. Cảm ơn bạn đã báo!"); }
async function wimgFill(el){
  if (el.dataset.done) return; el.dataset.done = "1";
  const w = el.dataset.w, r = await wordImage(w, el.dataset.pos || "");
  if (!r || !el.isConnected) return;
  const credit = el.dataset.mini ? "" : `<span class="wimg-cr">Ảnh: <a href="${r.p}" target="_blank" rel="noopener">Wikipedia</a> · <a href="#" onclick="event.preventDefault();event.stopPropagation();wimgHide(${esc(JSON.stringify(w))})">ảnh không đúng?</a></span>`;
  el.innerHTML = `<img src="${r.s}" alt="${esc(w)}" loading="lazy" onerror="this.parentNode.innerHTML='';this.parentNode&&this.parentNode.classList.remove('ok')">${credit}`;
  el.classList.add("ok");
}
function wimgScan(root){ (root || document).querySelectorAll(".wimg[data-w]:not([data-done])").forEach(wimgFill); }
if (typeof MutationObserver !== "undefined") {
  let t = null; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => wimgScan(), 60); }).observe(document.documentElement, { childList: true, subtree: true });
}
