(function(){
  if (!window.LV) return;
  var PRESETS = {
    hello: {
      html: '<h1 class="title">Xin chào, thế giới!</h1>\n<p>Nhấn vào đoạn văn này để thử JavaScript.</p>',
      css: 'body {\n  background: #f4f7fc;\n  color: #152040;\n  font-family: sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100vh;\n  margin: 0;\n}\n.title {\n  color: #4f6bff;\n  font-size: 42px;\n}\np { cursor: pointer; }',
      js: 'document.querySelector("p").onclick = function () {\n  this.textContent = "Bạn vừa chạy JavaScript đầu tiên! 🎉";\n  console.log("Đã nhấn vào đoạn văn");\n};'
    },
    clock: {
      html: '<div id="clock"></div>\n<button id="btn">Dừng</button>',
      css: 'body {\n  background: #fff;\n  font-family: sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100vh;\n  margin: 0;\n  gap: 16px;\n}\n#clock {\n  font-size: 64px;\n  font-family: monospace;\n  color: #0fb5a3;\n}\nbutton {\n  font-size: 16px;\n  padding: 8px 22px;\n  border: none;\n  border-radius: 8px;\n  background: #4f6bff;\n  color: #fff;\n  cursor: pointer;\n}',
      js: 'var c = document.getElementById("clock");\nvar timer = setInterval(tick, 1000);\ntick();\nfunction tick() {\n  c.textContent = new Date().toLocaleTimeString("vi-VN");\n}\ndocument.getElementById("btn").onclick = function () {\n  if (timer) { clearInterval(timer); timer = null; this.textContent = "Chạy"; }\n  else { timer = setInterval(tick, 1000); this.textContent = "Dừng"; }\n};'
    },
    counter: {
      html: '<div class="box">\n  <p id="n">0</p>\n  <button id="minus">−</button>\n  <button id="plus">+</button>\n</div>',
      css: 'body {\n  background: #fff8ec;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100vh;\n  margin: 0;\n  font-family: sans-serif;\n}\n.box { text-align: center; }\n.box p {\n  font-size: 90px;\n  color: #e8930c;\n  margin: 0 0 16px;\n  font-family: monospace;\n}\n.box button {\n  font-size: 26px;\n  width: 60px;\n  height: 60px;\n  border: none;\n  border-radius: 14px;\n  background: #4f6bff;\n  color: #fff;\n  cursor: pointer;\n  margin: 0 6px;\n}',
      js: 'var n = 0;\nvar out = document.getElementById("n");\ndocument.getElementById("plus").onclick = function () { out.textContent = ++n; };\ndocument.getElementById("minus").onclick = function () { out.textContent = --n; };'
    },
    todo: {
      html: '<h2>Việc cần làm hôm nay</h2>\n<form id="f">\n  <input id="t" placeholder="Thêm việc mới…">\n  <button>Thêm</button>\n</form>\n<ul id="list"></ul>',
      css: 'body { font-family: sans-serif; max-width: 420px; margin: 30px auto; color: #152040; }\nform { display: flex; gap: 8px; }\ninput { flex: 1; padding: 10px; border: 1px solid #cfd8ea; border-radius: 8px; }\nbutton { padding: 10px 16px; border: none; border-radius: 8px; background: #0fb5a3; color: #fff; }\nli { padding: 10px; border-bottom: 1px solid #eee; cursor: pointer; list-style: none; }\nli.done { text-decoration: line-through; color: #999; }',
      js: 'var list = document.getElementById("list");\ndocument.getElementById("f").onsubmit = function (e) {\n  e.preventDefault();\n  var t = document.getElementById("t");\n  if (!t.value.trim()) return;\n  var li = document.createElement("li");\n  li.textContent = "☐ " + t.value;\n  li.onclick = function () {\n    li.classList.toggle("done");\n    li.textContent = (li.classList.contains("done") ? "☑ " : "☐ ") + li.textContent.slice(2);\n  };\n  list.appendChild(li);\n  t.value = "";\n};'
    },
    canvas: {
      html: '<canvas id="c" width="400" height="300"></canvas>',
      css: 'body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; background: #f4f7fc; }\ncanvas { background: #fff; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,.08); }',
      js: 'var ctx = document.getElementById("c").getContext("2d");\nfor (var i = 0; i < 12; i++) {\n  ctx.beginPath();\n  ctx.arc(200, 150, 10 + i * 11, 0, Math.PI * 2);\n  ctx.strokeStyle = "hsl(" + i * 30 + ", 80%, 55%)";\n  ctx.lineWidth = 4;\n  ctx.stroke();\n}\nconsole.log("Đã vẽ 12 vòng tròn");'
    },
    blob: {
      html: '<div class="blob"></div>\n<p>Nhấn vào hình để đổi màu</p>',
      css: 'body {\n  background: #fff;\n  margin: 0;\n  height: 100vh;\n  display: flex;\n  flex-direction: column;\n  gap: 30px;\n  align-items: center;\n  justify-content: center;\n  font-family: sans-serif;\n  color: #5d6984;\n}\n.blob {\n  width: 120px;\n  height: 120px;\n  border-radius: 50%;\n  background: linear-gradient(45deg, #e33f8a, #4f6bff, #0fb5a3);\n  animation: pulse 2s ease-in-out infinite;\n  cursor: pointer;\n}\n@keyframes pulse {\n  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(79,107,255,.5); }\n  50% { transform: scale(1.15); box-shadow: 0 0 0 30px rgba(79,107,255,0); }\n}',
      js: 'function rnd() { return "hsl(" + Math.floor(Math.random() * 360) + ", 80%, 60%)"; }\ndocument.querySelector(".blob").onclick = function () {\n  this.style.background = "linear-gradient(45deg, " + rnd() + ", " + rnd() + ")";\n};'
    }
  };

  var htmlEl = document.getElementById('pg-html');
  var cssEl = document.getElementById('pg-css');
  var jsEl = document.getElementById('pg-js');
  var frame = document.getElementById('pg-frame');
  var sel = document.getElementById('pg-preset');
  var con = document.getElementById('pg-console');
  var seen = {};

  // Bắt console.log và lỗi trong iframe để hiển thị cho học sinh
  function bridge(off){ return '<script>(function(){function s(t,a){try{parent.postMessage({lvpg:1,t:t,m:Array.prototype.map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}catch(e){}}' +
    'var l=console.log;console.log=function(){s("log",arguments);l.apply(console,arguments)};' +
    'window.onerror=function(m,u,ln){s("err",["Lỗi JS dòng "+(ln-' + off + ')+": "+m]);};})();<\/script>'; }
  function buildDoc(html, css, js){
    js = js.replace(/<\/script/gi, '<\\/script');
    var before = '<style>' + css + '</style></head><body>' + html + '<script>\n';
    var off = before.split('\n').length - 1;
    return '<!DOCTYPE html><html><head><meta charset="UTF-8">' + bridge(off) + before + js + '\n<\/script></body></html>';
  }

  function hash(s){ var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }

  function run(){
    var src = buildDoc(htmlEl.value, cssEl.value, jsEl.value);
    con.innerHTML = '';
    frame.srcdoc = src;
    var h = hash(src);
    if (!seen[h]) {
      seen[h] = true;
      LV.addXP(5, 'chạy code');
      LV.track('code_run', { lines: (htmlEl.value + cssEl.value + jsEl.value).split('\n').length });
    }
  }
  window.addEventListener('message', function(e){
    if (!e.data || !e.data.lvpg || e.source !== frame.contentWindow) return;
    var d = document.createElement('div');
    if (e.data.t === 'err') { d.className = 'err'; LV.track('code_error'); }
    d.textContent = (e.data.t === 'err' ? '✖ ' : '› ') + e.data.m;
    con.appendChild(d);
    con.scrollTop = con.scrollHeight;
  });

  function loadPreset(key){
    var p = PRESETS[key];
    if (!p) return;
    htmlEl.value = p.html; cssEl.value = p.css; jsEl.value = p.js;
    run();
  }

  // Tab chèn khoảng trắng, Ctrl+Enter để chạy
  [htmlEl, cssEl, jsEl].forEach(function(t){
    t.addEventListener('keydown', function(e){
      if (e.key === 'Tab') {
        e.preventDefault();
        var s = t.selectionStart, en = t.selectionEnd;
        t.value = t.value.slice(0, s) + '  ' + t.value.slice(en);
        t.selectionStart = t.selectionEnd = s + 2;
      } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    });
  });

  document.getElementById('pg-run').addEventListener('click', run);
  document.getElementById('pg-clear').addEventListener('click', function(){
    htmlEl.value = ''; cssEl.value = ''; jsEl.value = '';
    frame.srcdoc = ''; con.innerHTML = '';
  });
  sel.addEventListener('change', function(){ loadPreset(this.value); });

  var initialized = false;
  document.addEventListener('modshow', function(e){
    if (e.detail === 'code' && !initialized) {
      initialized = true;
      var p = PRESETS.hello;
      htmlEl.value = p.html; cssEl.value = p.css; jsEl.value = p.js;
      frame.srcdoc = buildDoc(p.html, p.css, p.js);
    }
  });
})();
