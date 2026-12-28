/* =========================================================
   Sinh học mở rộng
   1. Di truyền nâng cao: 10 dạng (trội không hoàn toàn, ABO, liên kết X,
      gen gây chết, tương tác gen, liên kết & hoán vị, tế bào chất, Hardy–Weinberg…)
   2. Chọn lọc tự nhiên (đào thải): thỏ – sói, bướm bạch dương, vi khuẩn kháng thuốc
   3. Bài tiết: thận lọc máu – đào thải chất thải (7 trường hợp)
   4. Tuần hoàn máu: máu di chuyển qua 2 vòng tuần hoàn (7 trường hợp)
   ========================================================= */
(function(){
  'use strict';
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, fmt = LV.fmt, esc = LV.esc;
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function rnd(a, b){ return a + Math.random() * (b - a); }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function gcd(a, b){ return b ? gcd(b, a % b) : a; }
  function canvasIn(host, h){ host.innerHTML = '<canvas></canvas>'; var cv = host.querySelector('canvas'); var f = LV.fitCanvas(cv, h); return { cv: cv, ctx: f.ctx, w: f.w, h: f.h, refit: function(){ var g = LV.fitCanvas(cv, h); this.ctx = g.ctx; this.w = g.w; this.h = g.h; } }; }

  /* =========================================================
     1. DI TRUYỀN NÂNG CAO
     ========================================================= */
  function ico(d){
    var c = d.col || '#ccc';
    if (d.icon === 'flower') return '<svg viewBox="0 0 40 40" class="gi"><g fill="' + c + '" stroke="rgba(0,0,0,.2)">' + [0, 72, 144, 216, 288].map(function(a){ return '<ellipse cx="20" cy="11" rx="6" ry="9" transform="rotate(' + a + ' 20 20)"/>'; }).join('') + '</g><circle cx="20" cy="20" r="5" fill="#f5b301"/></svg>';
    if (d.icon === 'pea') return '<svg viewBox="0 0 40 40" class="gi">' + (d.wr ? '<path d="M8 22c0-9 6-14 12-14s12 5 12 13c0 8-6 12-12 12-7 0-12-3-12-11z" fill="' + c + '" stroke="rgba(0,0,0,.25)"/><path d="M12 16q4 4 2 9M20 10q3 6 0 12M27 14q-3 5 0 10" stroke="rgba(0,0,0,.25)" fill="none"/>' : '<circle cx="20" cy="21" r="12" fill="' + c + '" stroke="rgba(0,0,0,.2)"/><circle cx="16" cy="17" r="3" fill="rgba(255,255,255,.5)"/>') + '</svg>';
    if (d.icon === 'mouse') return '<svg viewBox="0 0 40 40" class="gi"><ellipse cx="20" cy="24" rx="13" ry="9" fill="' + c + '" stroke="rgba(0,0,0,.25)"/><circle cx="31" cy="18" r="6" fill="' + c + '" stroke="rgba(0,0,0,.25)"/><circle cx="29" cy="12" r="3.5" fill="#f4a3b5"/><circle cx="34" cy="17" r="1.3" fill="#111"/><path d="M7 26q-6 2-4 8" stroke="#c98a8a" fill="none" stroke-width="1.5"/></svg>';
    if (d.icon === 'blood') return '<svg viewBox="0 0 40 40" class="gi"><path d="M20 4C14 14 9 19 9 25a11 11 0 0 0 22 0c0-6-5-11-11-21z" fill="#d62839"/><text x="20" y="30" font-size="' + (d.label.length > 1 ? 10 : 12) + '" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">' + d.label + '</text></svg>';
    if (d.icon === 'person') return '<svg viewBox="0 0 40 40" class="gi">' + (d.sex === 'F' ? '<circle cx="20" cy="20" r="14" fill="' + c + '" stroke="#1d2747" stroke-width="2"/>' : '<rect x="6" y="6" width="28" height="28" rx="3" fill="' + c + '" stroke="#1d2747" stroke-width="2"/>') + (d.carrier ? '<circle cx="20" cy="20" r="4" fill="#1d2747"/>' : '') + '</svg>';
    if (d.icon === 'fly') return '<svg viewBox="0 0 40 40" class="gi"><ellipse cx="' + (d.short ? 15 : 12) + '" cy="14" rx="' + (d.short ? 5 : 9) + '" ry="5" fill="rgba(180,210,255,.7)" stroke="#8aa" transform="rotate(-25 20 20)"/><ellipse cx="' + (d.short ? 25 : 28) + '" cy="14" rx="' + (d.short ? 5 : 9) + '" ry="5" fill="rgba(180,210,255,.7)" stroke="#8aa" transform="rotate(25 20 20)"/><ellipse cx="20" cy="23" rx="5" ry="10" fill="' + c + '"/><circle cx="20" cy="12" r="4" fill="' + c + '"/><circle cx="18" cy="11" r="1.4" fill="#d22"/><circle cx="22" cy="11" r="1.4" fill="#d22"/></svg>';
    if (d.icon === 'squash') { var sh = d.shape || 'round'; return '<svg viewBox="0 0 40 40" class="gi">' + (sh === 'flat' ? '<ellipse cx="20" cy="23" rx="15" ry="8" fill="' + c + '" stroke="rgba(0,0,0,.25)"/>' : sh === 'long' ? '<ellipse cx="20" cy="22" rx="7" ry="15" fill="' + c + '" stroke="rgba(0,0,0,.25)"/>' : '<circle cx="20" cy="22" r="12" fill="' + c + '" stroke="rgba(0,0,0,.25)"/>') + '<path d="M20 9v-5" stroke="#3a7d2c" stroke-width="3"/></svg>'; }
    if (d.icon === 'leaf') return '<svg viewBox="0 0 40 40" class="gi"><path d="M6 32C6 14 18 6 34 6c0 16-8 28-28 26z" fill="' + c + '" stroke="rgba(0,0,0,.25)"/>' + (d.spot ? '<circle cx="18" cy="20" r="3" fill="#f4f1d0"/><circle cx="25" cy="14" r="2.5" fill="#f4f1d0"/><circle cx="14" cy="27" r="2" fill="#f4f1d0"/>' : '') + '<path d="M8 30L30 9" stroke="rgba(0,0,0,.2)"/></svg>';
    if (d.icon === 'dead') return '<svg viewBox="0 0 40 40" class="gi"><circle cx="20" cy="20" r="13" fill="#e9ecef" stroke="#adb5bd"/><path d="M14 14l12 12M26 14L14 26" stroke="#868e96" stroke-width="3"/></svg>';
    return '<svg viewBox="0 0 40 40" class="gi"><circle cx="20" cy="20" r="13" fill="' + c + '"/></svg>';
  }
  function hasDom(g, L){ return g.indexOf(L) >= 0; }
  function cnt(g, L){ return g.split('').filter(function(x){ return x === L; }).length; }

  var GEN2 = [
    { id: 'dom', n: 'Trội hoàn toàn (Menđen)', genes: 1, opts: ['AA', 'Aa', 'aa'], def: ['Aa', 'Aa'],
      info: 'Alen trội <b>A</b> lấn át hoàn toàn alen lặn <b>a</b> → kiểu gen AA và Aa có cùng kiểu hình. Aa × Aa cho tỉ lệ kiểu hình <b>3 : 1</b>.',
      ph: function(g){ return hasDom(g, 'A') ? { label: 'Hoa tím', col: '#8b5cf6', icon: 'flower' } : { label: 'Hoa trắng', col: '#ffffff', icon: 'flower' }; } },
    { id: 'incomp', n: 'Trội không hoàn toàn (hoa phấn)', genes: 1, opts: ['AA', 'Aa', 'aa'], def: ['Aa', 'Aa'],
      info: 'Ở hoa phấn, thể dị hợp <b>Aa</b> có kiểu hình <b>trung gian</b> (hoa hồng). Aa × Aa → tỉ lệ kiểu hình = tỉ lệ kiểu gen = <b>1 đỏ : 2 hồng : 1 trắng</b>.',
      ph: function(g){ var n = cnt(g, 'A'); return n === 2 ? { label: 'Hoa đỏ', col: '#e5484d', icon: 'flower' } : n === 1 ? { label: 'Hoa hồng', col: '#f783ac', icon: 'flower' } : { label: 'Hoa trắng', col: '#ffffff', icon: 'flower' }; } },
    { id: 'lethal', n: 'Gen gây chết (chuột lông vàng)', genes: 1, opts: ['AA', 'Aa', 'aa'], def: ['Aa', 'Aa'],
      info: 'Ở chuột, alen <b>A</b> (lông vàng) trội về màu lông nhưng <b>gây chết ở trạng thái đồng hợp AA</b> (phôi chết). Vì vậy vàng × vàng luôn cho <b>2 vàng : 1 đen</b>, không có chuột vàng thuần chủng.',
      ph: function(g){ var n = cnt(g, 'A'); return n === 2 ? { label: 'Chết từ phôi', col: '#ccc', icon: 'dead', dead: true } : n === 1 ? { label: 'Lông vàng', col: '#e8b84a', icon: 'mouse' } : { label: 'Lông đen', col: '#2b2b2b', icon: 'mouse' }; } },
    { id: 'abo', n: 'Nhóm máu ABO (đồng trội, đa alen)', genes: 'abo', opts: ['IᴬIᴬ', 'IᴬIᴼ', 'IᴮIᴮ', 'IᴮIᴼ', 'IᴬIᴮ', 'IᴼIᴼ'], def: ['IᴬIᴼ', 'IᴮIᴼ'],
      info: 'Gen có <b>3 alen</b>: Iᴬ, Iᴮ trội so với Iᴼ, còn Iᴬ và Iᴮ <b>đồng trội</b> (cùng biểu hiện → nhóm AB). Bố nhóm A (IᴬIᴼ) × mẹ nhóm B (IᴮIᴼ) có thể sinh con đủ cả 4 nhóm máu!',
      ph: function(g){ var A = g.indexOf('ᴬ') >= 0, Bb = g.indexOf('ᴮ') >= 0; return A && Bb ? { label: 'AB', icon: 'blood' } : A ? { label: 'A', icon: 'blood' } : Bb ? { label: 'B', icon: 'blood' } : { label: 'O', icon: 'blood' }; } },
    { id: 'xlink', n: 'Di truyền liên kết giới tính (gen trên X)', genes: 'x', opts: [['XᴬXᴬ', 'XᴬXᵃ', 'XᵃXᵃ'], ['XᴬY', 'XᵃY']], def: ['XᴬXᵃ', 'XᴬY'],
      info: 'Gen gây <b>mù màu / máu khó đông</b> là gen lặn trên NST X, không có alen trên Y. Con trai chỉ nhận X từ mẹ nên mẹ mang gen (XᴬXᵃ) có thể truyền bệnh cho <b>50% con trai</b>; con gái thường chỉ <b>mang gen</b>. Đây là kiểu di truyền <b>chéo</b>: ông ngoại → mẹ → con trai.',
      ph: function(g){ var male = g.indexOf('Y') >= 0, a = cnt(g, 'ᵃ'), A = cnt(g, 'ᴬ'); if (male) return a ? { label: 'Con trai bị bệnh', col: '#e5484d', icon: 'person', sex: 'M' } : { label: 'Con trai bình thường', col: '#d0ebff', icon: 'person', sex: 'M' }; return a === 2 ? { label: 'Con gái bị bệnh', col: '#e5484d', icon: 'person', sex: 'F' } : a === 1 ? { label: 'Con gái mang gen', col: '#ffe3e3', icon: 'person', sex: 'F', carrier: true } : { label: 'Con gái bình thường', col: '#ffe3ec', icon: 'person', sex: 'F' }; } },
    { id: 'two', n: 'Hai cặp gen phân li độc lập', genes: 2, opts: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], def: ['AaBb', 'AaBb'],
      info: 'Hai cặp gen nằm trên hai cặp NST khác nhau phân li độc lập → tỉ lệ kiểu hình bằng <b>tích</b> tỉ lệ từng cặp: (3 : 1)(3 : 1) = <b>9 : 3 : 3 : 1</b>. A: hạt vàng, a: hạt xanh; B: vỏ trơn, b: vỏ nhăn.',
      ph: function(g){ var A = hasDom(g, 'A'), Bb = hasDom(g, 'B'); return { label: (A ? 'Vàng' : 'Xanh') + ', ' + (Bb ? 'trơn' : 'nhăn'), col: A ? '#f5d90a' : '#7bc96f', icon: 'pea', wr: !Bb }; } },
    { id: 'i97', n: 'Tương tác bổ sung 9 : 7 (đậu thơm)', genes: 2, opts: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], def: ['AaBb', 'AaBb'],
      info: 'Hai gen không alen <b>bổ sung</b> cho nhau: phải có <b>cả A và B</b> mới tạo sắc tố đỏ (mỗi gen điều khiển một bước trong chuỗi phản ứng). Thiếu một trong hai → hoa trắng. AaBb × AaBb → <b>9 đỏ : 7 trắng</b>.',
      ph: function(g){ return hasDom(g, 'A') && hasDom(g, 'B') ? { label: 'Hoa đỏ', col: '#e5484d', icon: 'flower' } : { label: 'Hoa trắng', col: '#ffffff', icon: 'flower' }; } },
    { id: 'i961', n: 'Tương tác bổ sung 9 : 6 : 1 (hình dạng bí)', genes: 2, opts: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], def: ['AaBb', 'AaBb'],
      info: 'A_B_: quả <b>dẹt</b>; chỉ có A hoặc chỉ có B: quả <b>tròn</b>; aabb: quả <b>dài</b> → <b>9 : 6 : 1</b>.',
      ph: function(g){ var A = hasDom(g, 'A'), Bb = hasDom(g, 'B'); return A && Bb ? { label: 'Quả dẹt', col: '#f2a33a', icon: 'squash', shape: 'flat' } : A || Bb ? { label: 'Quả tròn', col: '#f2a33a', icon: 'squash', shape: 'round' } : { label: 'Quả dài', col: '#f2a33a', icon: 'squash', shape: 'long' }; } },
    { id: 'i1231', n: 'Át chế trội 12 : 3 : 1 (màu bí)', genes: 2, opts: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], def: ['AaBb', 'AaBb'],
      info: 'Gen trội <b>A át chế</b> sự biểu hiện màu của gen B: có A → quả <b>trắng</b>; aaB_ → <b>vàng</b>; aabb → <b>xanh</b>. Tỉ lệ <b>12 : 3 : 1</b>.',
      ph: function(g){ return hasDom(g, 'A') ? { label: 'Quả trắng', col: '#f8f9fa', icon: 'squash' } : hasDom(g, 'B') ? { label: 'Quả vàng', col: '#f5d90a', icon: 'squash' } : { label: 'Quả xanh', col: '#5fb35a', icon: 'squash' }; } },
    { id: 'i934', n: 'Át chế lặn 9 : 3 : 4 (màu lông chuột)', genes: 2, opts: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], def: ['AaBb', 'AaBb'],
      info: 'Gen B cần để tạo sắc tố; <b>bb (lặn) át chế</b> → lông trắng (bạch tạng) dù A thế nào. B_A_: xám; B_aa: đen; bb__: trắng → <b>9 : 3 : 4</b>.',
      ph: function(g){ if (!hasDom(g, 'B')) return { label: 'Lông trắng', col: '#f8f9fa', icon: 'mouse' }; return hasDom(g, 'A') ? { label: 'Lông xám', col: '#9a8f80', icon: 'mouse' } : { label: 'Lông đen', col: '#2b2b2b', icon: 'mouse' }; } },
    { id: 'i151', n: 'Cộng gộp 15 : 1 (màu hạt lúa mì)', genes: 2, opts: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], def: ['AaBb', 'AaBb'],
      info: 'Mỗi alen trội góp <b>một phần</b> như nhau vào màu đỏ (càng nhiều alen trội càng đỏ đậm) → 1 : 4 : 6 : 4 : 1 theo số alen trội; gộp lại có màu / không màu = <b>15 đỏ : 1 trắng</b>. Đây là kiểu di truyền của nhiều <b>tính trạng số lượng</b> (chiều cao, năng suất).',
      ph: function(g){ var n = cnt(g, 'A') + cnt(g, 'B'), shades = ['#f8f9fa', '#ffc9c9', '#ff8787', '#e03131', '#a51111']; return { label: n ? 'Đỏ (' + n + ' alen trội)' : 'Trắng', col: shades[n], icon: 'squash', group: n ? 'Hạt đỏ' : 'Hạt trắng' }; } },
    { id: 'link', n: 'Liên kết gen & hoán vị gen (ruồi giấm)', genes: 'link', def: ['AB/ab', 'ab/ab'],
      info: 'Hai gen nằm <b>trên cùng một NST</b> thường đi cùng nhau khi tạo giao tử (liên kết). Khi xảy ra <b>trao đổi chéo</b> ở kì đầu giảm phân I, tạo thêm giao tử hoán vị với tần số f (0 ≤ f ≤ 50%). A: thân xám, a: thân đen; B: cánh dài, b: cánh cụt.' },
    { id: 'mito', n: 'Di truyền ngoài nhân (theo dòng mẹ)', genes: 'mito', def: ['đốm', 'xanh'],
      info: 'Gen trong <b>ti thể, lục lạp</b> (tế bào chất) di truyền theo dòng mẹ, vì hợp tử nhận tế bào chất chủ yếu từ trứng. Phép lai thuận và nghịch cho kết quả <b>khác nhau</b>: con luôn giống mẹ.' },
    { id: 'hw', n: 'Di truyền quần thể (Hardy – Weinberg)', genes: 'hw',
      info: 'Quần thể ngẫu phối, không chọn lọc, không đột biến, không di nhập gen thì tần số alen giữ nguyên qua các thế hệ và đạt cân bằng: <b>p²AA + 2pqAa + q²aa = 1</b>. Tự thụ phấn qua nhiều thế hệ làm tỉ lệ dị hợp giảm một nửa mỗi thế hệ.' }
  ];
  var g2 = { mode: 'dom', p1: null, p2: null, f: 20, linkType: 'AB/ab', mitoMother: 'đốm', hw: { p: 0.6, gens: 8, sys: 'random', AA: 0.25, Aa: 0.5, aa: 0.25 }, xtrait: 'mù màu' };
  function gametes(geno, nG){
    if (nG === 1) return [geno[0], geno[1]];
    var a = [geno[0], geno[1]], b = [geno[2], geno[3]], out = [];
    a.forEach(function(x){ b.forEach(function(y){ out.push(x + y); }); });
    return out;
  }
  function abogam(g){ var m = g.match(/I[ᴬᴮᴼ]/g); return m; }
  function xgam(g){ return g.match(/X[ᴬᵃ]|Y/g); }
  function order(s){ // sắp chữ hoa trước
    if (s.length === 2) return s[0] === s[0].toUpperCase() ? s : s[1] + s[0];
    var A = s[0] + s[2], Bb = s[1] + s[3];
    return order(A) + order(Bb);
  }
  function renderGen2(){
    var box = $('gen2-out'); if (!box) return;
    var M = GEN2.filter(function(m){ return m.id === g2.mode; })[0];
    if (!g2.p1 || g2.lastMode !== g2.mode) { g2.p1 = M.def ? M.def[0] : null; g2.p2 = M.def ? M.def[1] : null; g2.lastMode = g2.mode; }
    var h = '<div class="g2-info">💡 ' + M.info + '</div>';
    if (M.genes === 'hw') { box.innerHTML = h + hwUI(); hwBind(); return; }
    if (M.genes === 'link') { box.innerHTML = h + linkUI(); linkBind(); return; }
    if (M.genes === 'mito') { box.innerHTML = h + mitoUI(); mitoBind(); return; }
    var o1 = M.genes === 'x' ? M.opts[0] : M.opts, o2 = M.genes === 'x' ? M.opts[1] : M.opts;
    h += '<div class="g2-parents"><div class="g2-par"><small>♀ Mẹ</small><select id="g2-p1">' + o1.map(function(o){ return '<option' + (o === g2.p1 ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select><div class="g2-pph">' + ico(M.ph(g2.p1)) + '<span>' + esc(M.ph(g2.p1).label) + '</span></div></div><div class="g2-x">×</div>' +
      '<div class="g2-par"><small>♂ Bố</small><select id="g2-p2">' + o2.map(function(o){ return '<option' + (o === g2.p2 ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select><div class="g2-pph">' + ico(M.ph(g2.p2)) + '<span>' + esc(M.ph(g2.p2).label) + '</span></div></div></div>';
    var ga, gb;
    if (M.genes === 'abo') { ga = abogam(g2.p1); gb = abogam(g2.p2); }
    else if (M.genes === 'x') { ga = xgam(g2.p1); gb = xgam(g2.p2); }
    else { ga = gametes(g2.p1, M.genes); gb = gametes(g2.p2, M.genes); }
    h += '<p class="note">Giao tử ♀: ' + uniq(ga).map(function(x){ return '<span class="gam">' + x + '</span>'; }).join(' ') + ' &nbsp; Giao tử ♂: ' + uniq(gb).map(function(x){ return '<span class="gam">' + x + '</span>'; }).join(' ') + '</p>';
    var cells = [], gcount = {}, pcount = {}, pinfo = {};
    h += '<div style="overflow-x:auto"><table class="punnett g2p"><tr><th>♀ \\ ♂</th>' + gb.map(function(x){ return '<th>' + x + '</th>'; }).join('') + '</tr>';
    ga.forEach(function(x){
      h += '<tr><th>' + x + '</th>';
      gb.forEach(function(y){
        var geno;
        if (M.genes === 'abo') geno = [x, y].sort(function(p, q){ return 'ᴬᴮᴼ'.indexOf(p[1]) - 'ᴬᴮᴼ'.indexOf(q[1]); }).join('');
        else if (M.genes === 'x') geno = y === 'Y' ? x + 'Y' : [x, y].sort(function(p, q){ return 'ᴬᵃ'.indexOf(p[1]) - 'ᴬᵃ'.indexOf(q[1]); }).join('');
        else geno = M.genes === 1 ? order(x + y) : order(x[0] + x[1] + y[0] + y[1]);
        var ph = M.ph(geno);
        gcount[geno] = (gcount[geno] || 0) + 1;
        var key = ph.group || ph.label; pcount[key] = (pcount[key] || 0) + 1; pinfo[key] = ph;
        h += '<td class="' + (ph.dead ? 'dead' : '') + '" title="' + esc(ph.label) + '">' + ico(ph) + '<b>' + geno + '</b></td>';
      });
      h += '</tr>';
    });
    h += '</table></div>';
    var alive = Object.keys(pcount).filter(function(k){ return !pinfo[k].dead; }), tot = alive.reduce(function(s, k){ return s + pcount[k]; }, 0);
    var gk = Object.keys(gcount), gg = gk.reduce(function(s, k){ return gcd(s, gcount[k]); }, 0), pg = alive.reduce(function(s, k){ return gcd(s, pcount[k]); }, 0);
    h += '<div class="g2-res"><div><small>TỈ LỆ KIỂU GEN</small><p>' + gk.map(function(k){ return '<b>' + gcount[k] / gg + '</b> ' + k; }).join(' : ') + '</p></div>' +
      '<div><small>TỈ LỆ KIỂU HÌNH' + (alive.length < Object.keys(pcount).length ? ' (con sống sót)' : '') + '</small>' + alive.map(function(k){ return '<div class="g2-bar">' + ico(pinfo[k]) + '<span>' + esc(k) + '</span><div><i style="width:' + (pcount[k] / tot * 100) + '%;background:' + (pinfo[k].col && pinfo[k].col !== '#ffffff' && pinfo[k].col !== '#f8f9fa' ? pinfo[k].col : '#adb5bd') + '"></i></div><b>' + pcount[k] / pg + '</b><em>' + fmt(pcount[k] / tot * 100, 1) + '%</em></div>'; }).join('') + '</div></div>';
    h += '<div class="row" style="gap:8px;margin-top:10px"><button class="btn btn-soft small" id="g2-sim">🎲 Cho sinh 200 con ngẫu nhiên</button><span class="note" id="g2-simres"></span></div>';
    box.innerHTML = h;
    $('g2-p1').onchange = function(){ g2.p1 = this.value; renderGen2(); };
    $('g2-p2').onchange = function(){ g2.p2 = this.value; renderGen2(); };
    $('g2-sim').onclick = function(){
      var res = {}, n = 0;
      for (var i = 0; i < 200; i++) { var x = pick(ga), y = pick(gb), geno; if (M.genes === 'abo') geno = x + y; else if (M.genes === 'x') geno = y === 'Y' ? x + 'Y' : x + y; else geno = M.genes === 1 ? order(x + y) : order(x[0] + x[1] + y[0] + y[1]); var ph = M.ph(geno); if (ph.dead) continue; var k = ph.group || ph.label; res[k] = (res[k] || 0) + 1; n++; }
      $('g2-simres').innerHTML = 'Thực tế (' + n + ' con sống): ' + Object.keys(res).map(function(k){ return '<b>' + esc(k) + '</b> ' + res[k] + ' (' + fmt(res[k] / n * 100, 1) + '%)'; }).join(' · ') + ' — gần đúng với lí thuyết nhưng không bao giờ khớp tuyệt đối!';
      LV.track('gen2_sim', { m: g2.mode });
    };
    seen('gen2:' + g2.mode);
  }
  function uniq(a){ return a.filter(function(x, i){ return a.indexOf(x) === i; }); }
  function linkUI(){
    var f = g2.f / 100, cis = g2.linkType === 'AB/ab';
    var par = cis ? [['AB', (1 - f) / 2, false], ['ab', (1 - f) / 2, false], ['Ab', f / 2, true], ['aB', f / 2, true]] : [['Ab', (1 - f) / 2, false], ['aB', (1 - f) / 2, false], ['AB', f / 2, true], ['ab', f / 2, true]];
    var h = '<div class="g2-parents"><div class="g2-par"><small>♀ Ruồi cái dị hợp</small><select id="lk-type"><option value="AB/ab"' + (cis ? ' selected' : '') + '>AB/ab (dị hợp đều)</option><option value="Ab/aB"' + (!cis ? ' selected' : '') + '>Ab/aB (dị hợp chéo)</option></select><div class="g2-pph">' + ico({ icon: 'fly', col: '#8a7a66' }) + '<span>Thân xám, cánh dài</span></div></div><div class="g2-x">×</div><div class="g2-par"><small>♂ Ruồi đực ab/ab</small><div class="g2-pph">' + ico({ icon: 'fly', col: '#2b2b2b', short: true }) + '<span>Thân đen, cánh cụt</span></div></div></div>';
    h += '<div class="ctl"><label>Tần số hoán vị gen f <span class="val">' + g2.f + '%</span></label><input type="range" id="lk-f" min="0" max="50" step="1" value="' + g2.f + '"></div>';
    h += '<p class="note">Giao tử của ruồi cái: ' + par.map(function(p){ return '<span class="gam' + (p[2] ? ' hv' : '') + '">' + p[0] + ' = ' + fmt(p[1] * 100, 1) + '%</span>'; }).join(' ') + ' (giao tử <span class="gam hv">hoán vị</span> có tỉ lệ nhỏ hơn). Ruồi đực ab/ab chỉ cho giao tử ab → kiểu hình đời con phản ánh đúng giao tử của mẹ (<b>lai phân tích</b>).</p>';
    h += '<div class="g2-res"><div><small>KIỂU HÌNH ĐỜI CON</small>' + par.map(function(p){ var A = p[0][0] === 'A', Bb = p[0][1] === 'B'; var d = { icon: 'fly', col: A ? '#8a7a66' : '#2b2b2b', short: !Bb }; return '<div class="g2-bar">' + ico(d) + '<span>' + (A ? 'Xám' : 'Đen') + ', ' + (Bb ? 'cánh dài' : 'cánh cụt') + (p[2] ? ' <em class="hvt">hoán vị</em>' : '') + '</span><div><i style="width:' + (p[1] * 100) + '%;background:' + (p[2] ? '#f2711c' : '#4f6bff') + '"></i></div><b>' + fmt(p[1] * 100, 1) + '%</b></div>'; }).join('') + '</div></div>';
    h += '<p class="note">🔬 Morgan (1910) phát hiện: f càng lớn thì hai gen <b>càng xa nhau</b> trên NST. 1% hoán vị ≈ 1 cM (centiMorgan) — đây là cơ sở để lập <b>bản đồ di truyền</b>. f = 0 → liên kết hoàn toàn (chỉ 2 loại kiểu hình 1 : 1).</p>';
    return h;
  }
  function linkBind(){ $('lk-f').oninput = function(){ g2.f = +this.value; renderGen2(); }; $('lk-type').onchange = function(){ g2.linkType = this.value; renderGen2(); }; seen('gen2:link'); }
  function mitoUI(){
    function row(mo, fa){ var m = { icon: 'leaf', col: '#5fb35a', spot: mo === 'đốm' }, f = { icon: 'leaf', col: '#5fb35a', spot: fa === 'đốm' }; return '<div class="mito-row"><div>♀ ' + ico(m) + '<span>Lá ' + mo + '</span></div><b>×</b><div>♂ ' + ico(f) + '<span>Lá ' + fa + '</span></div><b>→</b><div>F₁: ' + ico(m) + ico(m) + ico(m) + '<span>100% lá ' + mo + '</span></div></div>'; }
    return '<div class="panel" style="margin:10px 0"><p><b>Phép lai thuận</b></p>' + row('đốm', 'xanh') + '<p style="margin-top:10px"><b>Phép lai nghịch</b></p>' + row('xanh', 'đốm') + '</div><p class="note">Cây hoa phấn (Mirabilis jalapa) lá đốm do <b>lục lạp đột biến</b> không tạo diệp lục. Hạt phấn hầu như không mang lục lạp sang hợp tử, nên kiểu hình đời con <b>luôn giống cây mẹ</b>. Ở người, các bệnh do đột biến ADN ti thể cũng chỉ truyền từ mẹ sang con.</p>';
  }
  function mitoBind(){ seen('gen2:mito'); }
  function hwUI(){
    var H = g2.hw;
    return '<div class="hw-ctl"><div class="ctl"><label>Hệ thống giao phối</label><select id="hw-sys"><option value="random"' + (H.sys === 'random' ? ' selected' : '') + '>Ngẫu phối</option><option value="self"' + (H.sys === 'self' ? ' selected' : '') + '>Tự thụ phấn / giao phối cận huyết</option></select></div>' +
      '<div class="ctl"><label>Tỉ lệ ban đầu AA <span class="val">' + fmt(H.AA, 2) + '</span></label><input type="range" id="hw-AA" min="0" max="1" step="0.05" value="' + H.AA + '"></div>' +
      '<div class="ctl"><label>Tỉ lệ ban đầu Aa <span class="val">' + fmt(H.Aa, 2) + '</span></label><input type="range" id="hw-Aa" min="0" max="1" step="0.05" value="' + H.Aa + '"></div>' +
      '<p class="note">aa = ' + fmt(Math.max(0, 1 - H.AA - H.Aa), 2) + ' · Tần số alen p(A) = ' + fmt(H.AA + H.Aa / 2, 3) + ', q(a) = ' + fmt(1 - H.AA - H.Aa / 2, 3) + '</p></div><div class="hw-chart" id="hw-chart"></div><div id="hw-tab"></div>';
  }
  function hwBind(){
    var H = g2.hw;
    function norm(changed){ if (H.AA + H.Aa > 1) { if (changed === 'AA') H.Aa = 1 - H.AA; else H.AA = 1 - H.Aa; } }
    $('hw-AA').oninput = function(){ H.AA = +this.value; norm('AA'); renderGen2(); };
    $('hw-Aa').oninput = function(){ H.Aa = +this.value; norm('Aa'); renderGen2(); };
    $('hw-sys').onchange = function(){ H.sys = this.value; renderGen2(); };
    var rows = [], AA = H.AA, Aa = H.Aa, aa = Math.max(0, 1 - AA - Aa);
    for (var gI = 0; gI <= 8; gI++) {
      rows.push([AA, Aa, aa]);
      var p = AA + Aa / 2, q = 1 - p;
      if (H.sys === 'random') { AA = p * p; Aa = 2 * p * q; aa = q * q; }
      else { AA = AA + Aa / 4; aa = aa + Aa / 4; Aa = Aa / 2; }
    }
    var c = canvasIn($('hw-chart'), 220), ctx = c.ctx, w = c.w, h = c.h, cols = ['#4f6bff', '#22a861', '#e5484d'], L = ['AA', 'Aa', 'aa'];
    ctx.strokeStyle = LV.css('--cv-grid'); for (var k = 0; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(40, 15 + k * (h - 45) / 4); ctx.lineTo(w - 10, 15 + k * (h - 45) / 4); ctx.stroke(); ctx.fillStyle = LV.css('--cv-text'); ctx.font = '11px sans-serif'; ctx.fillText(fmt(1 - k / 4, 2), 6, 19 + k * (h - 45) / 4); }
    [0, 1, 2].forEach(function(j){ ctx.strokeStyle = cols[j]; ctx.lineWidth = 3; ctx.beginPath(); rows.forEach(function(r, i){ var x = 40 + i * (w - 55) / 8, y = 15 + (1 - r[j]) * (h - 45); if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke(); ctx.fillStyle = cols[j]; ctx.fillText(L[j], w - 30, 15 + (1 - rows[8][j]) * (h - 45) - 6); });
    ctx.fillStyle = LV.css('--cv-text'); for (var i2 = 0; i2 <= 8; i2++) ctx.fillText('F' + i2, 36 + i2 * (w - 55) / 8, h - 10);
    $('hw-tab').innerHTML = '<table class="circ-results"><tr><th>Thế hệ</th><th>AA</th><th>Aa</th><th>aa</th></tr>' + rows.slice(0, 5).map(function(r, i){ return '<tr><td>F' + i + '</td><td>' + fmt(r[0], 4) + '</td><td>' + fmt(r[1], 4) + '</td><td>' + fmt(r[2], 4) + '</td></tr>'; }).join('') + '</table><p class="note">' + (H.sys === 'random' ? 'Chỉ sau <b>1 thế hệ ngẫu phối</b> quần thể đạt cân bằng và giữ nguyên mãi (nếu không có tác động).' : 'Tự thụ phấn: dị hợp Aa giảm <b>một nửa</b> mỗi thế hệ, đồng hợp tăng dần → đây là lí do cận huyết dễ làm xuất hiện bệnh di truyền lặn.') + '</p>';
    seen('gen2:hw');
  }
  var SEEN = LV.store.get('bio2_seen', {});
  function seen(k){ if (SEEN[k]) return; SEEN[k] = 1; LV.store.set('bio2_seen', SEEN); if (Object.keys(SEEN).length > 1) LV.addXP(3, 'Dạng bài sinh học mới'); }
  function initGen2(){
    var host = $('bio-gen2'); if (!host || host.dataset.ok) return; host.dataset.ok = 1;
    host.innerHTML = '<div class="panel"><div class="g2-modes" id="g2-modes">' + GEN2.map(function(m){ return '<button class="pill' + (m.id === g2.mode ? ' active' : '') + '" data-m="' + m.id + '">' + esc(m.n) + '</button>'; }).join('') + '</div><div id="gen2-out"></div></div>';
    host.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ g2.mode = b.getAttribute('data-m'); host.querySelectorAll('[data-m]').forEach(function(x){ x.classList.toggle('active', x === b); }); renderGen2(); }; });
    renderGen2();
  }

  /* =========================================================
     2. CHỌN LỌC TỰ NHIÊN — ĐÀO THẢI
     ========================================================= */
  var SCN = {
    rabbit: { n: '🐇 Thỏ và sói', alleles: ['B', 'b'], ta: 'b', dip: true,
      phen: function(g){ return S.domMut ? (g.indexOf('b') >= 0 ? 'trắng' : 'nâu') : (g.indexOf('B') >= 0 ? 'nâu' : 'trắng'); }, phens: ['nâu', 'trắng'], col: { 'nâu': '#9a6a3c', 'trắng': '#f8f9fa' },
      envs: [['Bắc Cực (tuyết trắng)', 'snow'], ['Đồng cỏ khô (nâu)', 'grass']], agent: 'Sói săn mồi', agentIco: '🐺',
      hidden: function(p, env){ return (env === 'snow' && p === 'trắng') || (env === 'grass' && p === 'nâu'); },
      mutName: 'Đột biến lông trắng (b)', mutAllele: 'b', start: function(){ return pop(30, function(){ return 'BB'; }); },
      note: 'B: lông nâu (trội), b: lông trắng (lặn). Ở Bắc Cực, thỏ nâu dễ bị sói phát hiện → bị <b>đào thải</b>; alen b được giữ lại và tăng dần. Chú ý: alen lặn ẩn trong thỏ dị hợp Bb nên không bị đào thải hết.' },
    moth: { n: '🦋 Bướm sâu đo bạch dương', alleles: ['D', 'd'], ta: 'D', dip: true,
      phen: function(g){ return g.indexOf('D') >= 0 ? 'cánh đen' : 'cánh trắng'; }, phens: ['cánh trắng', 'cánh đen'], col: { 'cánh trắng': '#f1efe4', 'cánh đen': '#2b2b2b' },
      envs: [['Rừng sạch (thân cây phủ địa y sáng)', 'clean'], ['Rừng ô nhiễm (bụi than, cây sẫm màu)', 'soot']], agent: 'Chim ăn sâu bọ', agentIco: '🐦',
      hidden: function(p, env){ return (env === 'clean' && p === 'cánh trắng') || (env === 'soot' && p === 'cánh đen'); },
      mutName: 'Đột biến cánh đen (D)', mutAllele: 'D', start: function(){ return pop(30, function(){ return 'dd'; }); },
      note: 'Ở nước Anh thế kỉ XIX, khi khói than nhà máy làm đen thân cây, bướm <b>cánh đen</b> (vốn hiếm) tăng vọt vì chim khó phát hiện. Khi môi trường sạch trở lại, bướm cánh trắng lại chiếm ưu thế. Môi trường thay đổi → hướng chọn lọc thay đổi.' },
    bact: { n: '🦠 Vi khuẩn kháng thuốc', alleles: ['R', 'r'], ta: 'R', dip: false,
      phen: function(g){ return g === 'R' ? 'kháng thuốc' : 'nhạy cảm'; }, phens: ['nhạy cảm', 'kháng thuốc'], col: { 'nhạy cảm': '#74c0fc', 'kháng thuốc': '#e5484d' },
      envs: [['Không dùng kháng sinh', 'none'], ['Dùng kháng sinh ĐỦ liều, đủ ngày', 'full'], ['Dùng kháng sinh THIẾU liều / bỏ giữa chừng', 'half']], agent: 'Kháng sinh', agentIco: '💊',
      hidden: function(p, env){ return env === 'none' || p === 'kháng thuốc'; },
      mutName: 'Đột biến kháng thuốc (R)', mutAllele: 'R', start: function(){ var a = pop(40, function(){ return 'r'; }); a[0].g = 'R'; return a; },
      note: 'Kháng sinh không “tạo ra” vi khuẩn kháng thuốc — nó <b>đào thải</b> vi khuẩn nhạy cảm, để lại số ít vi khuẩn mang đột biến kháng có sẵn. Dùng thiếu liều / bỏ giữa chừng giúp vi khuẩn kháng sinh sôi → thuốc mất tác dụng. Vì vậy phải dùng kháng sinh <b>theo đơn bác sĩ, đủ liều, đủ ngày</b>.' }
  };
  function pop(n, gfn){ var a = []; for (var i = 0; i < n; i++) a.push({ g: gfn(), x: Math.random(), y: Math.random(), vx: rnd(-0.1, 0.1), vy: rnd(-0.1, 0.1), dying: 0 }); return a; }
  var S = { sc: 'rabbit', env: 0, agent: true, food: true, gen: 0, t: 0, ind: [], hist: [], speed: 1, run: false, hunters: [], dom: 'B' };
  function selReset(){
    var sc = SCN[S.sc]; S.ind = sc.start(); S.gen = 0; S.t = 0; S.hist = []; S.hunters = []; record();
  }
  function record(){
    var sc = SCN[S.sc], c = {}; sc.phens.forEach(function(p){ c[p] = 0; });
    var al = 0, tot = 0;
    S.ind.forEach(function(i){ c[sc.phen(i.g)]++; i.g.split('').forEach(function(x){ tot++; if (x === sc.ta) al++; }); });
    S.hist.push({ n: S.ind.length, c: c, q: tot ? al / tot : 0 });
    if (S.hist.length > 60) S.hist.shift();
  }
  function offspring(a, b){
    var sc = SCN[S.sc];
    if (!sc.dip) return a.g;
    var g = pick(a.g.split('')) + pick(b.g.split(''));
    if (Math.random() < 0.002) g = sc.alleles[Math.random() < 0.5 ? 0 : 1] + g[1];
    return g[0] === g[0].toUpperCase() ? g : g[1] + g[0];
  }
  function nextGen(){
    var sc = SCN[S.sc], env = sc.envs[S.env][1];
    var survivors = S.ind.filter(function(i){ return !i.dead; });
    // sinh sản
    var kids = [];
    if (sc.dip) {
      var sh = survivors.slice().sort(function(){ return Math.random() - 0.5; });
      for (var i = 0; i + 1 < sh.length; i += 2) { var k = 4 + Math.floor(Math.random() * 4); for (var j = 0; j < k; j++) kids.push(offspring(sh[i], sh[i + 1])); }
      survivors.forEach(function(s){ if (Math.random() < 0.5) kids.push(s.g); }); // một số con trưởng thành sống tiếp
    } else {
      survivors.forEach(function(s){ kids.push(s.g, Math.random() < 0.0015 ? 'R' : s.g); });
    }
    var cap = sc.dip ? 80 : 160;
    if (S.food && kids.length > cap) kids = kids.sort(function(){ return Math.random() - 0.5; }).slice(0, cap);
    if (kids.length > 300) kids = kids.slice(0, 300);
    S.ind = kids.map(function(g){ return { g: g, x: Math.random(), y: Math.random(), vx: rnd(-0.12, 0.12), vy: rnd(-0.12, 0.12), dying: 0 }; });
    S.gen++;
    // định trước ai sẽ bị đào thải trong thế hệ này
    S.ind.forEach(function(ind){
      var p = sc.phen(ind.g), die = 0.08;
      if (S.agent) {
        if (S.sc === 'bact') { if (env === 'full') die = p === 'kháng thuốc' ? 0.1 : 0.97; else if (env === 'half') die = p === 'kháng thuốc' ? 0.05 : 0.6; }
        else die += sc.hidden(p, env) ? 0.04 : 0.42;
      }
      if (Math.random() < die) ind.fate = 0.1 + Math.random() * 0.8;
    });
    record();
    if (!S.ind.length) { S.run = false; LV.toast(S.sc === 'bact' ? '✅ Vi khuẩn đã bị tiêu diệt hoàn toàn!' : '☠️ Quần thể đã tuyệt chủng.'); }
  }
  var selCv = null, selChart = null;
  function selDraw(dt){
    if (!selCv) return;
    var ctx = selCv.ctx, w = selCv.w, h = selCv.h, sc = SCN[S.sc], env = sc.envs[S.env][1];
    var genLen = S.sc === 'bact' ? 2.2 : 3.2;
    if (S.run && S.ind.length) {
      S.t += dt * S.speed;
      var ph = S.t / genLen;
      S.ind.forEach(function(i){
        if (i.dead) return;
        i.x += i.vx * dt * S.speed; i.y += i.vy * dt * S.speed;
        if (i.x < 0.02 || i.x > 0.98) i.vx *= -1; if (i.y < 0.08 || i.y > 0.95) i.vy *= -1;
        if (Math.random() < 0.01) { i.vx = rnd(-0.12, 0.12); i.vy = rnd(-0.12, 0.12); }
        if (i.fate && ph >= i.fate && !i.dying) { i.dying = 1; if (S.agent && S.sc !== 'bact' && Math.random() < 0.8) S.hunters.push({ x: i.x < 0.5 ? -0.05 : 1.05, y: i.y, tx: i.x, ty: i.y, t: 0, prey: i }); }
        if (i.dying) { i.dying += dt * S.speed * 1.6; if (i.dying > 2) i.dead = true; }
      });
      if (S.t >= genLen) { S.t = 0; nextGen(); renderSelSide(); }
    }
    // nền
    var bgc = { snow: ['#f4f8fc', '#dfe9f3'], grass: ['#d8b97a', '#b08a4e'], clean: ['#e8e4d2', '#cfc8ad'], soot: ['#3c3a36', '#24221f'], none: ['#eef7ff', '#d7eaf9'], full: ['#fff4f4', '#ffe0e0'], half: ['#fff8ec', '#ffeacc'] }[env];
    var gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, bgc[0]); gr.addColorStop(1, bgc[1]); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    if (env === 'snow') { ctx.fillStyle = 'rgba(255,255,255,.8)'; for (var s = 0; s < 40; s++) { ctx.beginPath(); ctx.arc((s * 97) % w, (s * 53 + performance.now() / 40) % h, 2, 0, 7); ctx.fill(); } }
    if (env === 'grass') { ctx.strokeStyle = 'rgba(120,80,30,.4)'; for (var gI = 0; gI < 80; gI++) { var gx = (gI * 71) % w, gy = (gI * 37) % h; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 3, gy - 10); ctx.stroke(); } }
    if (env === 'clean' || env === 'soot') { for (var tI = 0; tI < 5; tI++) { var tx = (tI + 0.5) * w / 5; ctx.fillStyle = env === 'clean' ? '#d9d4bd' : '#1a1918'; ctx.fillRect(tx - 26, 0, 52, h); if (env === 'clean') { ctx.fillStyle = 'rgba(160,170,140,.5)'; for (var l = 0; l < 14; l++) { ctx.beginPath(); ctx.arc(tx - 20 + (l * 13) % 40, (l * 47) % h, 5, 0, 7); ctx.fill(); } } } }
    if (S.sc === 'bact') { ctx.strokeStyle = 'rgba(120,150,200,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.46, 0, 7); ctx.stroke(); if (env !== 'none' && S.agent) { ctx.fillStyle = env === 'full' ? 'rgba(255,90,90,.12)' : 'rgba(255,170,60,.12)'; ctx.fill(); } }
    // cá thể
    S.ind.forEach(function(i){
      if (i.dead) return;
      var x = i.x * w, y = i.y * h, p = sc.phen(i.g), col = sc.col[p];
      ctx.globalAlpha = i.dying ? clamp(1 - (i.dying - 1), 0, 1) : 1;
      if (S.sc === 'rabbit') { ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x, y, 11, 8, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 9, y - 5, 6, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x + 8, y - 15, 2.5, 7, -0.2, 0, 7); ctx.ellipse(x + 12, y - 14, 2.5, 7, 0.2, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(x + 11, y - 6, 1.2, 0, 7); ctx.fill(); }
      else if (S.sc === 'moth') { ctx.fillStyle = col; ctx.strokeStyle = 'rgba(100,100,100,.4)'; ctx.beginPath(); ctx.ellipse(x - 7, y, 8, 5, -0.5, 0, 7); ctx.ellipse(x + 7, y, 8, 5, 0.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(x - 1.5, y - 6, 3, 12); }
      else { ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y, 7, 4, i.vx * 8, 0, 7); ctx.fill(); ctx.stroke(); }
      if (i.dying && S.sc === 'bact') { ctx.strokeStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x + 6, y + 6); ctx.moveTo(x + 6, y - 6); ctx.lineTo(x - 6, y + 6); ctx.stroke(); }
      ctx.globalAlpha = 1;
    });
    // kẻ săn mồi
    S.hunters = S.hunters.filter(function(k){ return k.t < 1.6; });
    S.hunters.forEach(function(k){ k.t += dt * S.speed; var f = clamp(k.t / 0.8, 0, 1), x = (k.x + (k.tx - k.x) * f) * w, y = (k.y + (k.ty - k.y) * f) * h; ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sc.agentIco, x, y + 8); ctx.textAlign = 'left'; });
    ctx.fillStyle = env === 'soot' ? '#fff' : '#1d2747'; ctx.font = '700 14px "Be Vietnam Pro",sans-serif';
    ctx.fillText('Thế hệ ' + S.gen + ' · ' + S.ind.filter(function(i){ return !i.dead; }).length + ' cá thể', 12, 22);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(10, h - 14, w - 20, 6); ctx.fillStyle = '#4f6bff'; ctx.fillRect(10, h - 14, (w - 20) * S.t / genLen, 6);
  }
  function drawSelChart(){
    if (!selChart) return;
    selChart.refit();
    var ctx = selChart.ctx, w = selChart.w, h = selChart.h, sc = SCN[S.sc], H = S.hist;
    ctx.clearRect(0, 0, w, h);
    var maxN = Math.max(10, Math.max.apply(null, H.map(function(x){ return x.n; })));
    ctx.strokeStyle = LV.css('--cv-grid'); ctx.lineWidth = 1; for (var k = 0; k <= 4; k++) { var y = 12 + k * (h - 40) / 4; ctx.beginPath(); ctx.moveTo(36, y); ctx.lineTo(w - 8, y); ctx.stroke(); }
    ctx.fillStyle = LV.css('--cv-text'); ctx.font = '11px sans-serif'; ctx.fillText(maxN, 4, 16); ctx.fillText('0', 18, h - 26);
    var X = function(i){ return 36 + i * (w - 48) / Math.max(1, H.length - 1); }, Y = function(v){ return 12 + (1 - v / maxN) * (h - 40); };
    sc.phens.forEach(function(p){ ctx.strokeStyle = sc.col[p] === '#f8f9fa' || sc.col[p] === '#f1efe4' ? '#adb5bd' : sc.col[p]; ctx.lineWidth = 3; ctx.beginPath(); H.forEach(function(r, i){ if (!i) ctx.moveTo(X(i), Y(r.c[p])); else ctx.lineTo(X(i), Y(r.c[p])); }); ctx.stroke(); });
    ctx.setLineDash([5, 4]); ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 2; ctx.beginPath(); H.forEach(function(r, i){ var y2 = 12 + (1 - r.q) * (h - 40); if (!i) ctx.moveTo(X(i), y2); else ctx.lineTo(X(i), y2); }); ctx.stroke(); ctx.setLineDash([]);
    var lx = 40; sc.phens.forEach(function(p){ ctx.fillStyle = sc.col[p] === '#f8f9fa' || sc.col[p] === '#f1efe4' ? '#adb5bd' : sc.col[p]; ctx.fillRect(lx, h - 16, 12, 4); ctx.fillStyle = LV.css('--cv-text'); ctx.fillText(p, lx + 16, h - 11); lx += 110; });
    ctx.fillStyle = '#8b5cf6'; ctx.fillText('- - tần số alen ' + sc.ta + ' (0→1)', lx, h - 11);
  }
  function renderSelSide(){
    var box = $('sel-side'); if (!box) return;
    var sc = SCN[S.sc], last = S.hist[S.hist.length - 1] || { n: 0, c: {}, q: 0 }, n = last.n || 1;
    $('sel-stats').innerHTML = '<div>Thế hệ<b>' + S.gen + '</b></div><div>Số cá thể<b>' + last.n + '</b></div>' + sc.phens.map(function(p){ return '<div>' + p + '<b>' + Math.round((last.c[p] || 0) / n * 100) + '%</b></div>'; }).join('') + '<div>Tần số alen ' + sc.ta + '<b>' + fmt(last.q, 2) + '</b></div>';
    drawSelChart();
  }
  function initSel(){
    var host = $('bio-sel'); if (!host || host.dataset.ok) return; host.dataset.ok = 1;
    host.innerHTML = '<div class="pill-row" id="sel-sc" style="margin-bottom:12px">' + Object.keys(SCN).map(function(k){ return '<button class="pill' + (k === S.sc ? ' active' : '') + '" data-s="' + k + '">' + SCN[k].n + '</button>'; }).join('') + '</div>' +
      '<div class="sim-grid"><div><div class="stage" id="sel-stage" style="padding:0;overflow:hidden;border-radius:14px"></div><div class="panel" style="margin-top:12px;padding:14px"><div class="panel-title" style="margin-bottom:6px">📈 Số lượng theo kiểu hình qua các thế hệ</div><div id="sel-chart"></div></div></div>' +
      '<div class="sim-side" id="sel-side"><div class="ctl"><label>Môi trường</label><select id="sel-env"></select></div><label class="note" style="display:flex;gap:6px"><input type="checkbox" id="sel-agent" checked> <span id="sel-agent-l"></span></label><label class="note" style="display:flex;gap:6px"><input type="checkbox" id="sel-food" checked> Giới hạn thức ăn / không gian</label><label class="note" id="sel-dom-l" style="display:flex;gap:6px"><input type="checkbox" id="sel-dom"> Alen đột biến (lông trắng) là alen TRỘI</label>' +
      '<div class="sim-btns"><button class="btn btn-primary small" id="sel-run">▶ Chạy</button><button class="btn btn-ghost small" id="sel-mut"></button><button class="btn btn-ghost small" id="sel-fast">⏩ ×3</button><button class="btn btn-ghost small" id="sel-reset">↺ Làm lại</button></div>' +
      '<div class="readouts" id="sel-stats"></div><p class="note" id="sel-note"></p></div></div>';
    selCv = canvasIn($('sel-stage'), 380); selChart = canvasIn($('sel-chart'), 190);
    function setup(){
      var sc = SCN[S.sc];
      $('sel-env').innerHTML = sc.envs.map(function(e, i){ return '<option value="' + i + '"' + (i === S.env ? ' selected' : '') + '>' + e[0] + '</option>'; }).join('');
      $('sel-agent-l').textContent = sc.agentIco + ' ' + sc.agent + (S.sc === 'bact' ? ' (theo môi trường đã chọn)' : '');
      $('sel-mut').textContent = '🧬 ' + sc.mutName; $('sel-note').innerHTML = sc.note + (S.sc === 'rabbit' ? '<br>🔁 Thử bật “alen TRỘI”: thỏ trắng xuất hiện ngay ở thế hệ đầu và được chọn lọc giữ lại <b>nhanh hơn nhiều</b> so với khi alen trắng là lặn.' : '');
      $('sel-dom-l').style.display = S.sc === 'rabbit' ? 'flex' : 'none';
      selReset(); renderSelSide();
    }
    host.querySelectorAll('[data-s]').forEach(function(b){ b.onclick = function(){ S.sc = b.getAttribute('data-s'); S.env = S.sc === 'rabbit' ? 0 : S.sc === 'moth' ? 1 : 1; S.run = false; $('sel-run').textContent = '▶ Chạy'; host.querySelectorAll('[data-s]').forEach(function(x){ x.classList.toggle('active', x === b); }); setup(); }; });
    $('sel-env').onchange = function(){ S.env = +this.value; LV.track('sel_env'); };
    $('sel-agent').onchange = function(){ S.agent = this.checked; };
    $('sel-food').onchange = function(){ S.food = this.checked; };
    $('sel-dom').onchange = function(){ S.domMut = this.checked; record(); renderSelSide(); };
    $('sel-run').onclick = function(){ S.run = !S.run; this.textContent = S.run ? '⏸ Tạm dừng' : '▶ Chạy'; if (S.run) seen('sel:' + S.sc); };
    $('sel-fast').onclick = function(){ S.speed = S.speed === 1 ? 3 : 1; this.textContent = S.speed === 1 ? '⏩ ×3' : '🐢 ×1'; };
    $('sel-reset').onclick = function(){ selReset(); renderSelSide(); };
    $('sel-mut').onclick = function(){
      var sc = SCN[S.sc], live = S.ind.filter(function(i){ return !i.dead; }); if (!live.length) return;
      for (var k = 0; k < (sc.dip ? 2 : 1); k++) { var t = pick(live); t.g = sc.dip ? (t.g[0] === sc.mutAllele || t.g[1] === sc.mutAllele ? t.g : order(t.g[0] + sc.mutAllele)) : sc.mutAllele; }
      LV.toast('🧬 Xuất hiện cá thể mang ' + sc.mutName.replace('Đột biến ', '')); record(); renderSelSide();
    };
    S.env = 0; setup();
    var last = performance.now();
    (function tick(now){ var dt = Math.min(0.05, (now - last) / 1000); last = now; if (LV.currentMod() === 'biology' && !host.hidden) selDraw(dt); requestAnimationFrame(tick); })(last);
  }
  function order2(g){ return g; }

  /* =========================================================
     3. BÀI TIẾT — THẬN LỌC MÁU, ĐÀO THẢI CHẤT THẢI
     ========================================================= */
  var EX = [
    { id: 'normal', n: 'Người khỏe mạnh', gfr: 125, adh: 1, glu: 90, salt: 1, prot: false,
      desc: 'Mỗi ngày hai quả thận lọc khoảng <b>180 lít</b> máu thành nước tiểu đầu, nhưng tái hấp thụ lại ~99% nước → chỉ thải <b>~1,5 lít</b> nước tiểu chính thức. Glucozơ được hấp thụ lại <b>hoàn toàn</b>; urê bị đào thải.' },
    { id: 'water', n: 'Uống rất nhiều nước', gfr: 125, adh: 0.25, glu: 90, salt: 1, prot: false,
      desc: 'Máu loãng → tuyến yên giảm tiết hoocmôn <b>ADH</b> → ống thận hấp thụ lại ít nước → nước tiểu <b>nhiều, trong, nhạt màu</b>. Cơ thể tự cân bằng lượng nước.' },
    { id: 'dehyd', n: 'Mất nước (nắng nóng, ra nhiều mồ hôi)', gfr: 110, adh: 2.5, glu: 95, salt: 1.2, prot: false,
      desc: 'Thiếu nước → tăng tiết <b>ADH</b> → hấp thụ lại tối đa nước → nước tiểu <b>ít, sẫm màu vàng đậm</b>. Đây là tín hiệu cần uống nước ngay. Nhịn tiểu, uống ít nước lâu ngày dễ gây <b>sỏi thận</b>.' },
    { id: 'salt', n: 'Ăn quá mặn', gfr: 125, adh: 1.6, glu: 90, salt: 2.4, prot: false,
      desc: 'Thừa muối Na⁺: thận phải đào thải nhiều muối, cơ thể giữ nước gây khát, <b>tăng huyết áp</b>, thận làm việc quá sức. WHO khuyên ăn dưới <b>5 g muối/ngày</b>.' },
    { id: 'diab', n: 'Bệnh tiểu đường', gfr: 135, adh: 1, glu: 300, salt: 1, prot: false,
      desc: 'Đường huyết quá cao (vượt <b>ngưỡng thận ~180 mg/dL</b>) → ống thận không hấp thụ lại hết glucozơ → <b>có đường trong nước tiểu</b>. Glucozơ kéo theo nước → tiểu nhiều, khát nhiều, gầy sút.' },
    { id: 'ckd', n: 'Suy thận', gfr: 30, adh: 1, glu: 95, salt: 1, prot: true,
      desc: 'Cầu thận bị tổn thương: lọc kém (mức lọc giảm) → <b>urê, chất độc ứ lại trong máu</b>; màng lọc hở → <b>prôtêin lọt vào nước tiểu</b> (nước tiểu có bọt). Nặng phải <b>chạy thận nhân tạo</b> hoặc ghép thận.' },
    { id: 'alc', n: 'Uống rượu bia', gfr: 125, adh: 0.35, glu: 90, salt: 1, prot: false,
      desc: 'Cồn <b>ức chế ADH</b> → thải nhiều nước hơn lượng uống vào → cơ thể bị <b>mất nước</b>, đau đầu, mệt. Rượu bia còn gây hại gan, thận và rất nguy hiểm với người dưới 18 tuổi.' }
  ];
  var ex = { id: 'normal' }, exCv = null, exParts = [];
  function exCalc(c){
    var filt = c.gfr * 1.44; // L/ngày (125 mL/phút ≈ 180 L/ngày)
    var urine = clamp(1.5 / c.adh * (c.glu > 180 ? 1.8 : 1) * (c.gfr < 60 ? 0.5 : 1), 0.4, 4.5);
    var gluU = c.glu > 180 ? (c.glu - 180) * 0.12 : 0; // g/ngày, minh họa
    var urea = c.gfr < 60 ? 'Cao (ứ đọng)' : 'Bình thường';
    return { filt: filt, urine: urine, gluU: gluU, urea: urea, prot: c.prot, conc: 1.5 / urine * (c.salt) };
  }
  function exInit(){
    var host = $('bio-excr'); if (!host || host.dataset.ok) return; host.dataset.ok = 1;
    host.innerHTML = '<div class="pill-row" id="ex-cases" style="margin-bottom:12px">' + EX.map(function(c){ return '<button class="pill' + (c.id === ex.id ? ' active' : '') + '" data-e="' + c.id + '">' + esc(c.n) + '</button>'; }).join('') + '</div>' +
      '<div class="sim-grid"><div class="stage" id="ex-stage" style="padding:0;overflow:hidden;border-radius:14px"></div><div class="sim-side"><div class="readouts" id="ex-stats"></div><div id="ex-urine"></div><p class="note" id="ex-desc"></p><p class="note">Chú thích hạt: <span class="lg-dot" style="background:#4cb3f0"></span> nước · <span class="lg-dot" style="background:#f5d90a"></span> glucozơ · <span class="lg-dot" style="background:#22a861"></span> urê · <span class="lg-dot" style="background:#b07bff"></span> muối Na⁺ · <span class="lg-dot" style="background:#f2711c;width:12px;height:12px"></span> prôtêin · <span class="lg-dot" style="background:#e5484d;width:12px;height:12px"></span> hồng cầu</p></div></div>';
    exCv = canvasIn($('ex-stage'), 420);
    host.querySelectorAll('[data-e]').forEach(function(b){ b.onclick = function(){ ex.id = b.getAttribute('data-e'); host.querySelectorAll('[data-e]').forEach(function(x){ x.classList.toggle('active', x === b); }); exSide(); seen('ex:' + ex.id); }; });
    exSide();
    var last = performance.now();
    (function tick(now){ var dt = Math.min(0.05, (now - last) / 1000); last = now; if (LV.currentMod() === 'biology' && !host.hidden) exDraw(dt); requestAnimationFrame(tick); })(last);
  }
  function exSide(){
    var c = EX.filter(function(x){ return x.id === ex.id; })[0], r = exCalc(c);
    $('ex-stats').innerHTML = '<div>Máu được lọc<b>' + Math.round(r.filt) + ' L/ngày</b></div><div>Nước tiểu<b>' + fmt(r.urine, 1) + ' L/ngày</b></div><div>Đường trong nước tiểu<b>' + (r.gluU > 0 ? '⚠️ Có' : 'Không') + '</b></div><div>Prôtêin niệu<b>' + (r.prot ? '⚠️ Có' : 'Không') + '</b></div><div>Urê trong máu<b>' + r.urea + '</b></div><div>Hoocmôn ADH<b>' + (c.adh > 1.3 ? 'Tăng' : c.adh < 0.7 ? 'Giảm' : 'Bình thường') + '</b></div>';
    var shade = clamp(r.conc, 0.3, 2.2), col = 'rgb(' + Math.round(255 - 15 * shade) + ',' + Math.round(250 - 50 * shade) + ',' + Math.round(200 - 90 * shade) + ')';
    $('ex-urine').innerHTML = '<div class="urine"><div class="ur-jar"><i style="height:' + clamp(r.urine / 4.5 * 100, 10, 100) + '%;background:' + col + '"></i></div><div><b>Màu nước tiểu</b><p class="note">' + (shade > 1.6 ? 'Vàng sẫm — thiếu nước' : shade < 0.7 ? 'Rất nhạt, gần như trong' : 'Vàng nhạt — bình thường') + (r.prot ? ' · có bọt (prôtêin)' : '') + '</p></div></div>';
    $('ex-desc').innerHTML = c.desc;
  }
  var EXC = { water: '#4cb3f0', glu: '#f5d90a', urea: '#22a861', na: '#b07bff', prot: '#f2711c', rbc: '#e5484d' };
  function exDraw(dt){
    if (!exCv) return;
    var ctx = exCv.ctx, w = exCv.w, h = exCv.h, c = EX.filter(function(x){ return x.id === ex.id; })[0];
    ctx.fillStyle = '#fff8f6'; ctx.fillRect(0, 0, w, h);
    // khung nephron: cầu thận (trái trên), ống lượn gần, quai Henle, ống lượn xa, ống góp (phải) → bể thận
    var gx = w * 0.16, gy = h * 0.28, R = Math.min(w, h) * 0.11;
    var P = [[gx + R, gy], [w * 0.42, gy - 20], [w * 0.5, gy + 30], [w * 0.46, gy + 70], [w * 0.5, h * 0.88], [w * 0.58, h * 0.88], [w * 0.6, gy + 70], [w * 0.68, gy + 20], [w * 0.8, gy], [w * 0.84, h * 0.94]];
    // mạch máu
    ctx.strokeStyle = 'rgba(214,40,57,.35)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, gy - 60); ctx.lineTo(gx - 10, gy - 10); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,60,200,.3)'; ctx.beginPath(); ctx.moveTo(gx + 10, gy - 14); ctx.bezierCurveTo(w * 0.5, gy - 90, w * 0.7, h * 0.95, w, h * 0.6); ctx.stroke();
    // ống thận
    ctx.strokeStyle = '#f0c9a8'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.stroke();
    ctx.strokeStyle = '#fff3e8'; ctx.lineWidth = 10; ctx.stroke();
    // nang Bowman + cuộn mạch
    ctx.fillStyle = '#ffe5d4'; ctx.strokeStyle = '#e8a87c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(gx, gy, R, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d62839'; ctx.lineWidth = 3; ctx.beginPath(); for (var a = 0; a < 30; a++) { var t = a / 30 * Math.PI * 6, rr = R * 0.55 * (0.6 + 0.4 * Math.sin(a)); var x = gx + Math.cos(t) * rr, y = gy + Math.sin(t) * rr; if (!a) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
    ctx.fillStyle = '#1d2747'; ctx.font = '700 12px "Be Vietnam Pro",sans-serif';
    ctx.fillText('① Cầu thận: LỌC', gx - R, gy + R + 18); ctx.fillText('② Ống thận: HẤP THỤ LẠI', w * 0.38, gy - 34); ctx.fillText('Quai Henle', w * 0.42, h * 0.95); ctx.fillText('③ Ống góp → nước tiểu', w * 0.66, h * 0.98 - 4);
    ctx.fillStyle = '#d62839'; ctx.fillText('Máu vào', 6, gy - 66); ctx.fillStyle = '#5040c8'; ctx.fillText('Máu sạch ra', w - 90, h * 0.6 - 14);
    if (c.gfr < 60) { ctx.fillStyle = 'rgba(120,60,40,.25)'; ctx.beginPath(); ctx.arc(gx, gy, R, 0, 7); ctx.fill(); ctx.fillStyle = '#8a3a1a'; ctx.fillText('⚠️ cầu thận tổn thương', gx - R, gy - R - 8); }
    // hạt
    var rate = c.gfr / 125;
    if (Math.random() < 0.5 * rate + 0.15) {
      var kinds = ['water', 'water', 'water', 'water', 'glu', 'urea', 'na', 'prot', 'rbc'];
      if (c.glu > 180) kinds.push('glu', 'glu'); if (c.salt > 1.5) kinds.push('na', 'na');
      exParts.push({ k: pick(kinds), s: 0, path: 'in', x: 0, y: gy - 60 + rnd(-5, 5) });
    }
    function along(s){ // s 0..1 dọc theo ống
      var seg = s * (P.length - 1), i2 = Math.min(P.length - 2, Math.floor(seg)), f = seg - i2;
      return { x: P[i2][0] + (P[i2 + 1][0] - P[i2][0]) * f, y: P[i2][1] + (P[i2 + 1][1] - P[i2][1]) * f };
    }
    exParts = exParts.filter(function(p){
      if (p.path === 'in') { p.x += 90 * dt; p.y += (gy - (gy - 60)) / (gx / 90) * dt; if (p.x >= gx - 10) { var small = p.k !== 'prot' && p.k !== 'rbc'; var pass = small ? Math.random() < 0.55 : (c.prot && p.k === 'prot' && Math.random() < 0.5); p.path = pass ? 'tube' : 'blood'; p.s = 0; } }
      else if (p.path === 'tube') {
        p.s += dt * 0.07;
        // tái hấp thụ
        if (!p.decided && p.s > 0.12) { p.decided = true; var back = p.k === 'glu' ? (c.glu > 180 ? Math.random() < 0.45 : true) : p.k === 'water' ? Math.random() < clamp(0.6 + 0.15 * c.adh, 0.4, 0.97) : p.k === 'na' ? Math.random() < 0.8 / c.salt : p.k === 'prot' ? false : Math.random() < 0.3; if (back) { p.path = 'reab'; p.t = 0; var q = along(p.s); p.x = q.x; p.y = q.y; } }
        if (p.s >= 1) { p.path = 'urine'; p.t = 0; var q2 = along(1); p.x = q2.x; p.y = q2.y; }
      } else if (p.path === 'reab') { p.t += dt; p.y -= 25 * dt; p.x += 10 * dt; if (p.t > 1.6) return false; }
      else if (p.path === 'blood') { p.s += dt * 0.12; if (p.s > 1) return false; var bx = gx + (w - gx) * p.s, by = gy - 14 - Math.sin(p.s * Math.PI) * 70 + p.s * (h * 0.6 - gy) * p.s; p.x = bx; p.y = by; }
      else if (p.path === 'urine') { p.t += dt; p.y += 40 * dt; if (p.t > 1) return false; }
      var pos = p.path === 'tube' ? along(p.s) : p;
      var sz = p.k === 'prot' || p.k === 'rbc' ? 5 : 3;
      ctx.globalAlpha = p.path === 'reab' ? clamp(1 - p.t / 1.6, 0, 1) : 1;
      ctx.fillStyle = EXC[p.k]; ctx.beginPath(); ctx.arc(pos.x, pos.y, sz, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      return true;
    });
    if (exParts.length > 400) exParts = exParts.slice(-400);
    ctx.fillStyle = '#7a5a20'; ctx.font = '600 11px "Be Vietnam Pro",sans-serif'; ctx.fillText('↑ hạt bay lên: được hấp thụ lại vào máu', w * 0.5, gy + 46 > h ? h - 8 : 18);
  }

  /* =========================================================
     4. TUẦN HOÀN MÁU — MÁU DI CHUYỂN
     ========================================================= */
  var CI = [
    { id: 'rest', n: 'Nghỉ ngơi', hr: 72, sv: 70, sys: 120, dia: 80, spo2: 98, desc: 'Tim co bóp khoảng <b>70–75 lần/phút</b>, mỗi lần tống ~70 mL máu → <b>~5 lít/phút</b>: toàn bộ máu đi hết một vòng cơ thể chỉ trong khoảng 1 phút.' },
    { id: 'sleep', n: 'Đang ngủ', hr: 56, sv: 68, sys: 105, dia: 65, spo2: 97, desc: 'Khi ngủ, nhu cầu năng lượng giảm → tim đập chậm, huyết áp giảm. Ngủ đủ giấc giúp tim mạch khỏe.' },
    { id: 'walk', n: 'Đi bộ nhanh', hr: 105, sv: 85, sys: 135, dia: 80, spo2: 98, desc: 'Cơ bắp cần nhiều O₂ hơn → tim đập nhanh và mạnh hơn, lượng máu bơm đi tăng gần gấp đôi.' },
    { id: 'run', n: 'Chạy bộ / tập thể thao', hr: 160, sv: 110, sys: 170, dia: 75, spo2: 97, desc: 'Lượng máu tim bơm có thể tăng tới <b>15–20 lít/phút</b>. Tập thể dục đều đặn làm cơ tim khỏe, nhịp tim lúc nghỉ thấp hơn.' },
    { id: 'fever', n: 'Bị sốt', hr: 100, sv: 70, sys: 118, dia: 76, spo2: 97, desc: 'Thân nhiệt tăng 1 °C, nhịp tim tăng khoảng 10 lần/phút để tỏa nhiệt và vận chuyển kháng thể.' },
    { id: 'high', n: 'Lên vùng núi cao', hr: 95, sv: 70, sys: 125, dia: 82, spo2: 88, desc: 'Không khí loãng, ít O₂ → máu bão hòa O₂ thấp hơn (SpO₂ giảm). Tim đập nhanh để bù; sống lâu ở núi cao cơ thể tăng số hồng cầu.' },
    { id: 'athero', n: 'Xơ vữa động mạch (ăn nhiều mỡ, hút thuốc)', hr: 80, sv: 65, sys: 160, dia: 100, spo2: 96, narrow: true, desc: 'Mảng mỡ làm <b>hẹp lòng động mạch</b> → máu khó lưu thông, <b>huyết áp cao</b>, nguy cơ nhồi máu cơ tim, đột quỵ. Phòng tránh: ăn ít mỡ động vật, muối; không hút thuốc; tập thể dục.' }
  ];
  var ci = { id: 'rest', parts: [], beat: 0 }, ciCv = null;
  function ciInit(){
    var host = $('bio-circ'); if (!host || host.dataset.ok) return; host.dataset.ok = 1;
    host.innerHTML = '<div class="pill-row" style="margin-bottom:12px">' + CI.map(function(c){ return '<button class="pill' + (c.id === ci.id ? ' active' : '') + '" data-c="' + c.id + '">' + esc(c.n) + '</button>'; }).join('') + '</div>' +
      '<div class="sim-grid"><div class="stage" id="ci-stage" style="padding:0;overflow:hidden;border-radius:14px"></div><div class="sim-side"><div class="readouts" id="ci-stats"></div><p class="note" id="ci-desc"></p><p class="note">🔴 Máu đỏ tươi: giàu O₂ · 🔵 Máu đỏ thẫm (vẽ màu xanh): nhiều CO₂.<br><b>Vòng nhỏ</b>: tâm thất phải → phổi → tâm nhĩ trái. <b>Vòng lớn</b>: tâm thất trái → các cơ quan → tâm nhĩ phải.</p></div></div>';
    ciCv = canvasIn($('ci-stage'), 440);
    host.querySelectorAll('[data-c]').forEach(function(b){ b.onclick = function(){ ci.id = b.getAttribute('data-c'); host.querySelectorAll('[data-c]').forEach(function(x){ x.classList.toggle('active', x === b); }); ciSide(); seen('ci:' + ci.id); }; });
    ciSide();
    var last = performance.now();
    (function tick(now){ var dt = Math.min(0.05, (now - last) / 1000); last = now; if (LV.currentMod() === 'biology' && !host.hidden) ciDraw(dt); requestAnimationFrame(tick); })(last);
  }
  function ciSide(){
    var c = CI.filter(function(x){ return x.id === ci.id; })[0], co = c.hr * c.sv / 1000;
    $('ci-stats').innerHTML = '<div>Nhịp tim<b>' + c.hr + ' lần/phút</b></div><div>Thể tích tâm thu<b>' + c.sv + ' mL</b></div><div>Lưu lượng tim<b>' + fmt(co, 1) + ' L/phút</b></div><div>Huyết áp<b>' + c.sys + '/' + c.dia + ' mmHg</b></div><div>SpO₂<b>' + c.spo2 + '%</b></div><div>Máu đi 1 vòng<b>≈ ' + Math.round(5 / co * 60) + ' giây</b></div>';
    $('ci-desc').innerHTML = c.desc + (c.sys >= 140 ? '<br>⚠️ Huyết áp ≥ 140/90 mmHg là <b>tăng huyết áp</b>.' : '');
  }
  function ciDraw(dt){
    if (!ciCv) return;
    var ctx = ciCv.ctx, w = ciCv.w, h = ciCv.h, c = CI.filter(function(x){ return x.id === ci.id; })[0];
    var cx = w / 2, cy = h * 0.52, period = 60 / c.hr;
    ci.beat = (ci.beat + dt) % period; var pump = Math.max(0, Math.sin(ci.beat / period * Math.PI * 2)), sc = 1 + pump * 0.06;
    ctx.fillStyle = '#fdf6f6'; ctx.fillRect(0, 0, w, h);
    // đường đi
    var lungY = h * 0.12, bodyY = h * 0.9, L = Math.min(w * 0.32, 220);
    var small = [[cx - 30, cy - 30], [cx - 60, lungY + 40], [cx - L, lungY], [cx, lungY - 10], [cx + L, lungY], [cx + 60, lungY + 40], [cx + 30, cy - 30]];
    var big = [[cx + 30, cy + 10], [cx + L + 40, cy], [cx + L, bodyY], [cx, bodyY + 10], [cx - L, bodyY], [cx - L - 40, cy], [cx - 30, cy + 10]];
    function path(pts, col, wid){ ctx.strokeStyle = col; ctx.lineWidth = wid; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
    path(small.slice(0, 4), 'rgba(80,90,220,.35)', 16); path(small.slice(3), 'rgba(214,40,57,.35)', 16);
    path(big.slice(0, 4), 'rgba(214,40,57,.35)', c.narrow ? 8 : 16); path(big.slice(3), 'rgba(80,90,220,.35)', 16);
    // phổi & cơ thể
    ctx.fillStyle = '#ffc9d2'; [[-1], [1]].forEach(function(s){ ctx.beginPath(); ctx.ellipse(cx + s[0] * L * 0.55, lungY + 6, L * 0.35, 30, 0, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#1d2747'; ctx.font = '700 13px "Be Vietnam Pro",sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('🫁 PHỔI — nhận O₂, thải CO₂', cx, lungY + 50 > cy - 70 ? lungY + 4 : lungY + 52);
    ctx.fillStyle = '#ffe8cc'; ctx.fillRect(cx - L, bodyY - 22, L * 2, 30); ctx.fillStyle = '#1d2747'; ctx.fillText('🦵 CÁC CƠ QUAN — nhận O₂, chất dinh dưỡng; thải CO₂', cx, bodyY - 2);
    // tim 4 ngăn
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = '#c92a2a'; ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-90, 10, -80, -70, -30, -60); ctx.bezierCurveTo(-10, -58, 0, -45, 0, -40); ctx.bezierCurveTo(0, -45, 10, -58, 30, -60); ctx.bezierCurveTo(80, -70, 90, 10, 0, 70); ctx.fill();
    ctx.fillStyle = 'rgba(80,90,220,.75)'; ctx.fillRect(-52, -40, 44, 34); ctx.fillRect(-48, -2, 40, 46);
    ctx.fillStyle = 'rgba(255,120,120,.85)'; ctx.fillRect(8, -40, 44, 34); ctx.fillRect(8, -2, 40, 46);
    ctx.fillStyle = '#fff'; ctx.font = '700 9.5px sans-serif'; ctx.fillText('Nhĩ P', -30, -20); ctx.fillText('Thất P', -28, 24); ctx.fillText('Nhĩ T', 30, -20); ctx.fillText('Thất T', 28, 24);
    ctx.restore(); ctx.textAlign = 'left';
    if (c.narrow) { ctx.fillStyle = '#f5b301'; ctx.beginPath(); ctx.arc(cx + L + 30, cy + 40, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#1d2747'; ctx.font = '600 11px sans-serif'; ctx.fillText('mảng xơ vữa', cx + L - 40, cy + 62); }
    // hạt máu
    var co = c.hr * c.sv / 1000, speed = co / 5;
    if (Math.random() < 0.35 * speed + pump * 0.3) { ci.parts.push({ loop: Math.random() < 0.5 ? 'small' : 'big', s: 0 }); }
    function along(pts, s){ var seg = s * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(seg)), f = seg - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; }
    ci.parts = ci.parts.filter(function(p){
      p.s += dt * 0.18 * speed * (0.6 + pump * 0.8) * (c.narrow && p.loop === 'big' && p.s < 0.5 ? 0.6 : 1);
      if (p.s >= 1) return false;
      var pts = p.loop === 'small' ? small : big, q = along(pts, p.s);
      var oxy = p.loop === 'small' ? p.s > 0.5 : p.s < 0.5;
      var spo = c.spo2 / 100;
      ctx.fillStyle = oxy ? 'rgb(' + Math.round(230 * spo) + ',40,60)' : 'rgb(70,80,210)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 5, 3.5, 0, 0, 7); ctx.fill();
      return true;
    });
    ctx.fillStyle = '#1d2747'; ctx.font = '700 13px "Be Vietnam Pro",sans-serif'; ctx.fillText('❤️ ' + c.hr + ' nhịp/phút', 12, h - 12);
  }

  /* ---------- Khởi động ---------- */
  function init(){
    if (!$('bio-gen2')) return;
    document.querySelectorAll('#bio-tabs .tab').forEach(function(t){
      t.addEventListener('click', function(){
        var k = t.getAttribute('data-bt');
        if (k === 'gen2') initGen2(); if (k === 'sel') { initSel(); setTimeout(function(){ selCv.refit(); drawSelChart(); }, 30); } if (k === 'excr') { exInit(); setTimeout(function(){ exCv.refit(); }, 30); } if (k === 'circ') { ciInit(); setTimeout(function(){ ciCv.refit(); }, 30); }
      });
    });
    document.addEventListener('lvresize', function(){ [selCv, exCv, ciCv].forEach(function(c){ if (c && c.cv.offsetParent) c.refit(); }); if (selChart && selChart.cv.offsetParent) drawSelChart(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.LVBio2 = { tab: function(k){ LV.show('biology'); var b = document.querySelector('#bio-tabs .tab[data-bt="' + k + '"]'); if (b) b.click(); }, GEN2: GEN2, S: S, nextGen: nextGen };
})();
