// ILOW service worker: lưu sẵn các file của trang để học offline.
const VERSION = "ilow-v23";
const CORE = ["./", "index.html", "manifest.webmanifest", "assets/css/style.css",
  "assets/js/config.js", "assets/js/data.js", "assets/js/grammar.js","assets/js/grammar2.js","assets/js/listening.js","assets/js/curriculum.js","assets/js/wordbank2.js","assets/js/wordbank3.js","assets/js/wordbank4.js","assets/js/wordbank.js","assets/js/exams-data.js","assets/js/exams-data2.js","assets/js/exams.js","assets/js/badges.js","assets/js/subject-engine.js","assets/js/sub-ja.js","assets/js/sub-ko.js","assets/js/sub-zh.js","assets/js/sub-math.js","assets/js/sub-phys.js","assets/js/sub-chem.js","assets/js/sub-bio.js","assets/js/sub-van.js","assets/js/sub-soroban.js","assets/js/sub-piano.js","assets/js/wordimg.js","assets/js/profile.js","assets/js/sub-math-th.js","assets/js/subjects.js","assets/js/tutor.js","assets/js/daily.js","assets/js/dict.js","assets/js/wordhub.js", "assets/js/fast.js", "assets/js/vocab.js", "assets/js/dialogs.js",
  "assets/js/stress.js", "assets/js/features.js", "assets/js/phonics.js", "assets/js/upgrade.js", "assets/js/kids.js", "assets/js/app.js","assets/js/ai-backend.js",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.hostname.endsWith("supabase.co")) return;                 // dữ liệu tài khoản: luôn lấy từ mạng
  if (url.origin === location.origin) {
    // File của trang: dùng bản mới nếu có mạng, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  } else if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|wikimedia\.org|wikipedia\.org/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })));
  }
});
