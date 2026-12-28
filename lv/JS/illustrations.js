/* =========================================================
   Thư viện hình minh họa SVG (vẽ tay bằng code, không cần ảnh ngoài)
   LV_ART.theme(key)  → linh vật của chủ đề yêu thích (viewBox 200×140)
   LV_ART.module(key) → tranh minh họa đầu mỗi khu học (viewBox 320×140)
   ========================================================= */
(function(){
  function svg(vb, body, cls){ return '<svg class="' + (cls || 'art') + '" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>'; }
  var STAR = function(x, y, r, c){ var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(' ') + '" fill="' + c + '"/>'; };
  var SPARK = function(x, y, c){ return '<path d="M' + x + ' ' + (y - 6) + 'L' + (x + 1.6) + ' ' + (y - 1.6) + 'L' + (x + 6) + ' ' + y + 'L' + (x + 1.6) + ' ' + (y + 1.6) + 'L' + x + ' ' + (y + 6) + 'L' + (x - 1.6) + ' ' + (y + 1.6) + 'L' + (x - 6) + ' ' + y + 'L' + (x - 1.6) + ' ' + (y - 1.6) + 'Z" fill="' + c + '"/>'; };

  var THEME = {
    tank: function(){ return svg('0 0 200 140',
      '<ellipse cx="100" cy="122" rx="88" ry="9" fill="#000" opacity=".08"/>' +
      '<path d="M18 78h150l10 10-10 22H32L18 98z" fill="#5f7a3a"/>' +
      '<rect x="30" y="96" width="136" height="24" rx="12" fill="#3b4a2a"/>' +
      [44, 66, 88, 110, 132, 152].map(function(x){ return '<circle cx="' + x + '" cy="108" r="8" fill="#6d6d6d" stroke="#2b2b2b" stroke-width="2"/><circle cx="' + x + '" cy="108" r="2.5" fill="#2b2b2b"/>'; }).join('') +
      '<path d="M56 78c0-16 12-26 34-26h22c16 0 26 10 26 26z" fill="#7a9a4a"/>' +
      '<rect x="134" y="58" width="58" height="9" rx="4" fill="#4e6430"/><rect x="186" y="55" width="8" height="15" rx="2" fill="#3b4a2a"/>' +
      '<rect x="84" y="44" width="20" height="10" rx="3" fill="#4e6430"/>' +
      STAR(88, 66, 8, '#ffd23f') +
      '<path d="M28 86h132" stroke="#4e6430" stroke-width="3" stroke-dasharray="6 6"/>'); },
    football: function(){ return svg('0 0 200 140',
      '<rect x="0" y="100" width="200" height="40" fill="#5cc26a"/><path d="M0 112h200M0 126h200" stroke="#4aae58" stroke-width="5"/>' +
      '<path d="M120 20h70v80" fill="none" stroke="#f4f6fb" stroke-width="5"/><path d="M124 24l62 0M124 40h62M124 56h62M124 72h62M124 88h62M136 24v76M152 24v76M168 24v76" stroke="#cfd8ea" stroke-width="1.5"/>' +
      '<circle cx="70" cy="74" r="34" fill="#fff" stroke="#222" stroke-width="3"/>' +
      '<polygon points="70,58 84,68 79,84 61,84 56,68" fill="#222"/>' +
      '<path d="M70 58V40M84 68l16-6M79 84l10 14M61 84l-10 14M56 68l-16-6" stroke="#222" stroke-width="3"/>' +
      '<path d="M28 42c-8 4-12 10-14 16M22 30c-10 6-16 14-18 22" stroke="#9aa4c8" stroke-width="3" stroke-linecap="round" fill="none"/>'); },
    space: function(){ return svg('0 0 200 140',
      '<rect width="200" height="140" rx="16" fill="#1d2150"/>' +
      [[20, 20], [60, 14], [176, 24], [150, 60], [30, 100], [90, 120], [186, 110], [120, 18]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="#fff"/>'; }).join('') +
      '<circle cx="150" cy="96" r="26" fill="#f5a623"/><ellipse cx="150" cy="96" rx="44" ry="9" fill="none" stroke="#ffd98a" stroke-width="4" transform="rotate(-18 150 96)"/>' +
      '<g transform="rotate(35 70 70)"><path d="M70 18c16 14 20 40 14 66H56c-6-26-2-52 14-66z" fill="#eef1fb"/><circle cx="70" cy="50" r="9" fill="#4f6bff" stroke="#c4cbe8" stroke-width="3"/>' +
      '<path d="M56 70l-14 18h16zM84 70l14 18H82z" fill="#e5484d"/><path d="M60 84h20l-4 22h-12z" fill="#ffb84d"/><path d="M64 104h12l-6 16z" fill="#ff6b3d"/></g>' +
      SPARK(30, 50, '#ffd23f') + SPARK(176, 50, '#9b8cff')); },
    dino: function(){ return svg('0 0 200 140',
      '<ellipse cx="100" cy="126" rx="80" ry="8" fill="#000" opacity=".08"/>' +
      '<path d="M30 96c0-26 22-44 52-44 20 0 30-8 36-24 4-12 16-18 30-16 14 2 22 12 20 24-2 10-12 14-24 12l-6 16c-4 14-8 26-12 34H96l-2 26H82l-2-24c-14 0-24-4-32-10l-6 30H30z" fill="#4caf6a"/>' +
      '<circle cx="152" cy="22" r="4" fill="#1d2747"/><path d="M160 34c-6 2-10 2-14 0" stroke="#1d2747" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M60 56l6-12 6 10 6-12 6 10 6-12 6 12" fill="#2f8f4f"/>' +
      '<circle cx="70" cy="86" r="6" fill="#7ccf8f"/><circle cx="92" cy="74" r="5" fill="#7ccf8f"/><circle cx="96" cy="94" r="4" fill="#7ccf8f"/>' +
      '<path d="M30 96c-14 4-22 2-28-4 10 0 18-2 28-8z" fill="#4caf6a"/>'); },
    car: function(){ return svg('0 0 200 140',
      '<ellipse cx="100" cy="118" rx="84" ry="8" fill="#000" opacity=".08"/>' +
      '<path d="M14 92c0-10 6-16 16-18l28-6 22-18c6-4 12-6 20-6h30c10 0 18 4 24 12l14 16 16 4c8 2 12 8 12 16v12H14z" fill="#e5484d"/>' +
      '<path d="M84 52h22v24H62zM112 52h18c6 0 10 2 14 8l10 16h-42z" fill="#bfe3ff"/>' +
      '<circle cx="54" cy="104" r="17" fill="#2b2b2b"/><circle cx="54" cy="104" r="7" fill="#d6dcea"/>' +
      '<circle cx="152" cy="104" r="17" fill="#2b2b2b"/><circle cx="152" cy="104" r="7" fill="#d6dcea"/>' +
      '<rect x="176" y="84" width="10" height="6" rx="2" fill="#ffd23f"/><path d="M90 84h26" stroke="#fff" stroke-width="3"/>' +
      '<text x="96" y="100" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">07</text>' +
      '<path d="M2 70h22M0 82h16M6 58h18" stroke="#9aa4c8" stroke-width="3" stroke-linecap="round"/>'); },
    animal: function(){ return svg('0 0 200 140',
      '<path d="M58 34l12 30h-30zM142 34l-12 30h30z" fill="#f5a35c"/><path d="M60 42l6 18H50zM140 42l-6 18h16z" fill="#ffd0b0"/>' +
      '<ellipse cx="100" cy="84" rx="56" ry="46" fill="#f5a35c"/>' +
      '<ellipse cx="100" cy="98" rx="30" ry="22" fill="#fff1e4"/>' +
      '<circle cx="80" cy="78" r="7" fill="#1d2747"/><circle cx="120" cy="78" r="7" fill="#1d2747"/><circle cx="82" cy="76" r="2" fill="#fff"/><circle cx="122" cy="76" r="2" fill="#fff"/>' +
      '<path d="M94 92h12l-6 6z" fill="#e5484d"/><path d="M100 98c-2 6-8 8-12 6M100 98c2 6 8 8 12 6" stroke="#1d2747" stroke-width="2" fill="none"/>' +
      '<path d="M62 96H36M64 102l-24 6M138 96h26M136 102l24 6" stroke="#c97a3a" stroke-width="2"/>' +
      '<path d="M86 46l6 10M100 42v12M114 46l-6 10" stroke="#d98a45" stroke-width="4" stroke-linecap="round"/>'); },
    music: function(){ return svg('0 0 200 140',
      '<path d="M40 70c0-34 26-56 60-56s60 22 60 56" fill="none" stroke="#6d5cff" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="24" y="66" width="30" height="46" rx="12" fill="#e33f8a"/><rect x="146" y="66" width="30" height="46" rx="12" fill="#e33f8a"/>' +
      '<path d="M88 40v52" stroke="#1d2747" stroke-width="5"/><ellipse cx="80" cy="94" rx="12" ry="9" fill="#1d2747"/><path d="M88 40l24 8v12l-24-8z" fill="#1d2747"/>' +
      '<path d="M122 52v40" stroke="#4f6bff" stroke-width="4"/><ellipse cx="115" cy="94" rx="9" ry="7" fill="#4f6bff"/>' +
      SPARK(60, 30, '#f5a623') + SPARK(150, 34, '#0fb5a3')); },
    game: function(){ return svg('0 0 200 140',
      '<path d="M40 50h120c22 0 34 22 34 48 0 20-14 30-28 22l-22-16H56l-22 16c-14 8-28-2-28-22 0-26 12-48 34-48z" fill="#4f6bff"/>' +
      '<rect x="44" y="70" width="34" height="10" rx="3" fill="#eef1fb"/><rect x="56" y="58" width="10" height="34" rx="3" fill="#eef1fb"/>' +
      '<circle cx="140" cy="64" r="7" fill="#ffd23f"/><circle cx="156" cy="78" r="7" fill="#e5484d"/><circle cx="124" cy="78" r="7" fill="#0fb5a3"/><circle cx="140" cy="92" r="7" fill="#9b8cff"/>' +
      '<rect x="88" y="66" width="10" height="6" rx="3" fill="#c4cbe8"/><rect x="104" y="66" width="10" height="6" rx="3" fill="#c4cbe8"/>' +
      SPARK(30, 30, '#f5a623') + SPARK(176, 30, '#e33f8a')); },
    plane: function(){ return svg('0 0 200 140',
      '<ellipse cx="44" cy="102" rx="30" ry="12" fill="#fff" stroke="#dbe3f3" stroke-width="2"/><ellipse cx="160" cy="34" rx="26" ry="10" fill="#fff" stroke="#dbe3f3" stroke-width="2"/>' +
      '<path d="M20 74c40-6 110-14 150-16 14 0 22 4 22 10s-8 10-22 10L40 86z" fill="#eef1fb" stroke="#9aa4c8" stroke-width="2"/>' +
      '<path d="M92 66l-26-42h18l42 40zM96 80l-18 34h16l32-36z" fill="#4f6bff"/><path d="M30 76l-12-24h12l18 22z" fill="#e5484d"/>' +
      [120, 132, 144, 156].map(function(x){ return '<circle cx="' + x + '" cy="68" r="3" fill="#4f6bff"/>'; }).join('')); },
    robot: function(){ return svg('0 0 200 140',
      '<path d="M100 14v16" stroke="#6d5cff" stroke-width="4"/><circle cx="100" cy="12" r="6" fill="#e33f8a"/>' +
      '<rect x="54" y="30" width="92" height="66" rx="18" fill="#c4cbe8"/><rect x="66" y="44" width="68" height="34" rx="12" fill="#1d2747"/>' +
      '<circle cx="86" cy="61" r="7" fill="#2fd8c3"/><circle cx="114" cy="61" r="7" fill="#2fd8c3"/>' +
      '<rect x="44" y="52" width="10" height="20" rx="4" fill="#9aa4c8"/><rect x="146" y="52" width="10" height="20" rx="4" fill="#9aa4c8"/>' +
      '<rect x="70" y="100" width="60" height="30" rx="10" fill="#4f6bff"/><circle cx="100" cy="115" r="6" fill="#ffd23f"/>'); },
    ocean: function(){ return svg('0 0 200 140',
      '<rect width="200" height="140" rx="16" fill="#bfe8ff"/>' +
      '<path d="M0 34c20-10 40 10 60 0s40-10 60 0 40 10 60 0 20-6 20-6v112H0z" fill="#4cb3f0"/>' +
      '<path d="M70 82c18-22 54-22 72 0-18 22-54 22-72 0z" fill="#f5a623"/><path d="M142 82l22-16v32z" fill="#f08a3c"/><circle cx="88" cy="78" r="4" fill="#1d2747"/>' +
      '<path d="M100 72c4 6 4 14 0 20M112 70c4 8 4 16 0 24" stroke="#ffcf7a" stroke-width="3" fill="none"/>' +
      '<circle cx="50" cy="60" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="58" cy="48" r="3" fill="none" stroke="#fff" stroke-width="2"/>' +
      '<path d="M20 140c0-20 6-30 4-46M34 140c0-16 8-24 6-38" stroke="#22a861" stroke-width="5" fill="none" stroke-linecap="round"/>'); },
    star: function(){ return svg('0 0 200 140', '<circle cx="100" cy="70" r="54" fill="#fff3d6"/>' + STAR(100, 72, 46, '#f5a623') + SPARK(30, 30, '#4f6bff') + SPARK(170, 110, '#e33f8a')); }
  };

  var MOD = {
    ai: function(){ return svg('0 0 320 140',
      '<circle cx="250" cy="70" r="58" fill="#ece9ff"/>' +
      '<rect x="206" y="40" width="88" height="62" rx="20" fill="#6d5cff"/><rect x="218" y="54" width="64" height="30" rx="12" fill="#fff"/>' +
      '<circle cx="236" cy="69" r="6" fill="#1d2747"/><circle cx="264" cy="69" r="6" fill="#1d2747"/><path d="M244 92c4 4 8 4 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M250 40V26" stroke="#6d5cff" stroke-width="4"/><circle cx="250" cy="22" r="6" fill="#e33f8a"/>' +
      '<rect x="120" y="30" width="80" height="34" rx="12" fill="#fff" stroke="#c9c2ff" stroke-width="2"/><path d="M132 44h56M132 52h36" stroke="#9b8cff" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M120 88h40l12 14V88" fill="#0fb5a3"/><rect x="104" y="76" width="70" height="26" rx="10" fill="#0fb5a3"/><path d="M114 89l6 6 12-12" stroke="#fff" stroke-width="3.5" fill="none"/>' +
      SPARK(304, 26, '#f5a623') + SPARK(196, 118, '#e33f8a')); },
    physics: function(){ return svg('0 0 320 140',
      '<circle cx="262" cy="58" r="34" fill="#c9b6ff"/><ellipse cx="262" cy="58" rx="56" ry="12" fill="none" stroke="#8b5cf6" stroke-width="4" transform="rotate(-15 262 58)"/>' +
      '<path d="M130 18h90" stroke="#5d6984" stroke-width="5" stroke-linecap="round"/><path d="M175 18l-36 84" stroke="#1d2747" stroke-width="2.5"/><circle cx="139" cy="104" r="14" fill="#8b5cf6"/>' +
      '<path d="M120 112c14 10 28 10 40 0" stroke="#c9b6ff" stroke-width="3" stroke-dasharray="4 5" fill="none"/>' +
      '<path d="M200 128c20-30 50-40 90-20" stroke="#e33f8a" stroke-width="3" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>' +
      SPARK(300, 120, '#f5a623')); },
    circuit: function(){ return svg('0 0 320 140',
      '<path d="M130 40h70M240 40h50v70H130V40" fill="none" stroke="#1d2747" stroke-width="3"/>' +
      '<rect x="200" y="32" width="40" height="16" rx="3" fill="#fff" stroke="#1d2747" stroke-width="3"/>' +
      '<path d="M200 104v12M210 100v20" stroke="#1d2747" stroke-width="4"/>' +
      '<circle cx="260" cy="76" r="26" fill="#ffd34d" opacity=".45"/><circle cx="260" cy="76" r="16" fill="#ffe27a" stroke="#1d2747" stroke-width="3"/><path d="M250 66l20 20M270 66l-20 20" stroke="#1d2747" stroke-width="2.5"/>' +
      '<path d="M130 40h70M290 40v70" fill="none" stroke="#f2711c" stroke-width="3.5" stroke-dasharray="2 12" stroke-linecap="round" class="flow" style="animation-duration:1s"/>' +
      '<path d="M156 56l-10 18h10l-6 16 18-24h-10l8-10z" fill="#f2711c"/>'); },
    chemistry: function(){ return svg('0 0 320 140',
      '<path d="M200 22h24M206 22v30l-24 54c-3 8 2 14 10 14h40c8 0 13-6 10-14l-24-54V22" fill="#e8fbf2" stroke="#1d2747" stroke-width="3"/>' +
      '<path d="M190 92h68l8 16c3 8-2 12-10 12h-64c-8 0-13-4-10-12z" fill="#10a874"/><circle cx="214" cy="80" r="5" fill="#10a874"/><circle cx="226" cy="66" r="3.5" fill="#10a874"/>' +
      '<circle cx="282" cy="56" r="8" fill="#f08a3c"/><ellipse cx="282" cy="56" rx="30" ry="11" fill="none" stroke="#2f8ff0" stroke-width="2.5"/><ellipse cx="282" cy="56" rx="30" ry="11" fill="none" stroke="#2f8ff0" stroke-width="2.5" transform="rotate(60 282 56)"/><ellipse cx="282" cy="56" rx="30" ry="11" fill="none" stroke="#2f8ff0" stroke-width="2.5" transform="rotate(-60 282 56)"/>' +
      '<rect x="130" y="70" width="34" height="50" rx="6" fill="#fff" stroke="#1d2747" stroke-width="3"/><rect x="133" y="92" width="28" height="25" rx="3" fill="#9b5cf0"/>'); },
    biology: function(){ return svg('0 0 320 140',
      '<ellipse cx="250" cy="72" rx="58" ry="48" fill="#e2f6ea" stroke="#22a861" stroke-width="3"/><circle cx="258" cy="70" r="18" fill="#b28cff" stroke="#7b4fd6" stroke-width="2.5"/><circle cx="262" cy="66" r="6" fill="#7b4fd6"/>' +
      '<ellipse cx="220" cy="96" rx="12" ry="6" fill="#ff8a7a" transform="rotate(20 220 96)"/><ellipse cx="286" cy="40" rx="10" ry="5" fill="#ff8a7a"/><circle cx="226" cy="50" r="4" fill="#f5a623"/><circle cx="292" cy="98" r="4" fill="#f5a623"/>' +
      [0, 1, 2, 3, 4, 5, 6].map(function(i){ var y = 20 + i * 16, x1 = 150 + 18 * Math.sin(i * 0.9), x2 = 150 - 18 * Math.sin(i * 0.9); return '<path d="M' + x1.toFixed(1) + ' ' + y + 'L' + x2.toFixed(1) + ' ' + y + '" stroke="' + ['#e5484d', '#4f6bff', '#f5a623', '#10a874'][i % 4] + '" stroke-width="4"/>'; }).join('') +
      '<path d="M132 20c24 24 24 72 0 96M168 20c-24 24-24 72 0 96" fill="none" stroke="#1d2747" stroke-width="3"/>'); },
    math: function(){ return svg('0 0 320 140',
      '<rect x="130" y="14" width="176" height="112" rx="14" fill="#fff" stroke="#f4c3da" stroke-width="2"/>' +
      '<path d="M142 70h152M218 22v96" stroke="#9aa4c8" stroke-width="2"/>' +
      '<path d="M150 116c20-90 40-90 68-46s48 44 70-46" fill="none" stroke="#e33f8a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M148 104l140-60" stroke="#4f6bff" stroke-width="3.5" stroke-linecap="round"/><circle cx="196" cy="83" r="5" fill="#f5a623"/><circle cx="262" cy="55" r="5" fill="#f5a623"/>' +
      '<text x="270" y="118" font-size="18" font-weight="800" fill="#e33f8a" font-family="serif" font-style="italic">f(x)</text>'); },
    geometry: function(){ return svg('0 0 320 140',
      '<circle cx="230" cy="74" r="56" fill="#e5f5fd" stroke="#0b9bd6" stroke-width="3"/>' +
      '<path d="M230 18L182 102h96z" fill="rgba(79,107,255,.12)" stroke="#1d2747" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M230 18v84" stroke="#4f6bff" stroke-width="2.5"/><path d="M230 92h10v10" stroke="#e33f8a" stroke-width="2" fill="none"/>' +
      '<path d="M140 120l20-90 20 90M150 76h20" stroke="#f2711c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="160" cy="30" r="6" fill="#f2711c"/>' +
      '<text x="224" y="14" font-size="13" font-weight="800" fill="#1d2747" font-family="sans-serif">A</text>'); },
    language: function(){ return svg('0 0 320 140',
      '<rect x="134" y="20" width="96" height="54" rx="16" fill="#e8930c"/><path d="M160 74l-6 18 22-18" fill="#e8930c"/>' +
      '<text x="182" y="56" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="sans-serif">Hello!</text>' +
      '<rect x="196" y="74" width="110" height="50" rx="16" fill="#4f6bff"/><path d="M280 124l8 14-22-14" fill="#4f6bff"/>' +
      '<text x="251" y="106" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="sans-serif">Xin chào</text>' +
      '<circle cx="280" cy="36" r="22" fill="#fff3d6"/><path d="M272 28v16M268 36h8a6 6 0 1 1 0 12" stroke="#e8930c" stroke-width="3" fill="none"/>'); },
    code: function(){ return svg('0 0 320 140',
      '<rect x="130" y="16" width="176" height="110" rx="14" fill="#1d2747"/><circle cx="146" cy="30" r="4" fill="#ff5f57"/><circle cx="158" cy="30" r="4" fill="#febc2e"/><circle cx="170" cy="30" r="4" fill="#28c840"/>' +
      '<path d="M146 52h40M154 66h70M154 80h52M146 94h30" stroke-width="6" stroke-linecap="round" stroke="#5ea0ff"/><path d="M196 52h50M216 94h40" stroke-width="6" stroke-linecap="round" stroke="#2fd8c3"/>' +
      '<path d="M270 70l-14 12 14 12M290 70l14 12-14 12" stroke="#ffb84d" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); },
    exam: function(){ return svg('0 0 320 140',
      '<rect x="140" y="14" width="96" height="118" rx="10" fill="#fff" stroke="#dbe3f3" stroke-width="2.5" transform="rotate(-6 188 72)"/>' +
      '<g transform="rotate(-6 188 72)"><path d="M156 36h64M156 52h50M156 72h64M156 88h40" stroke="#c4cbe8" stroke-width="5" stroke-linecap="round"/><path d="M156 106l6 6 12-12" stroke="#12a874" stroke-width="4" fill="none"/></g>' +
      '<circle cx="272" cy="76" r="38" fill="#ffe5e6"/><circle cx="272" cy="76" r="26" fill="#fff" stroke="#e5484d" stroke-width="5"/><circle cx="272" cy="76" r="10" fill="#e5484d"/>' +
      '<path d="M272 76l36-36" stroke="#1d2747" stroke-width="3"/><path d="M300 36l12-4-4 12z" fill="#1d2747"/>' +
      '<text x="196" y="132" font-size="22" font-weight="800" fill="#e5484d" font-family="sans-serif">10</text>'); }
  };

  MOD.sims = function(){ return svg('0 0 320 140',
    '<rect x="128" y="16" width="180" height="110" rx="14" fill="#e5f5fd" stroke="#0b9bd6" stroke-width="2"/>' +
    '<path d="M140 100h156" stroke="#5d6984" stroke-width="2"/><path d="M150 96c30-70 60-70 90 0" fill="none" stroke="#e33f8a" stroke-width="3" stroke-dasharray="4 5"/><circle cx="240" cy="94" r="7" fill="#e33f8a"/>' +
    '<path d="M268 30v26l-14 28c-2 6 2 10 8 10h24c6 0 10-4 8-10l-14-28V30" fill="#d9f7e8" stroke="#1d2747" stroke-width="2.5"/><path d="M258 76h34l4 8c2 6-2 8-8 8h-26c-6 0-10-2-8-8z" fill="#10a874"/>' +
    '<rect x="150" y="30" width="36" height="12" rx="3" fill="#4f6bff"/><rect x="150" y="48" width="56" height="8" rx="3" fill="#c4cbe8"/><circle cx="212" cy="52" r="6" fill="#4f6bff"/>' + SPARK(300, 20, '#f5a623')); };
  // Hình nhỏ dùng trong câu hỏi
  var FIG = {
    tankShot: function(){ return THEME.tank(); }
  };

  window.LV_ART = {
    theme: function(k){ return (THEME[k] || THEME.star)(); },
    module: function(k){ return MOD[k] ? MOD[k]() : ''; },
    themes: Object.keys(THEME), fig: FIG
  };
})();
