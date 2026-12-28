/* =========================================================
   Sinh học: tế bào tương tác · ADN → mARN → protein (có đột biến)
   · lai di truyền (bảng Punnett) · cơ thể người
   ========================================================= */
(function(){
  if (!window.LV) return;
  var $ = function(id){ return document.getElementById(id); }, esc = LV.esc;

  /* ---------------- Tabs ---------------- */
  document.querySelectorAll('#bio-tabs .tab').forEach(function(t){
    t.addEventListener('click', function(){
      document.querySelectorAll('#bio-tabs .tab').forEach(function(x){ x.classList.toggle('active', x === t); });
      var k = t.getAttribute('data-bt');
      document.querySelectorAll('#mod-biology .bio-pane').forEach(function(p){ p.hidden = p.id !== 'bio-' + k; });
      LV.track('bio_tab', { tab: k });
    });
  });

  /* ================= TẾ BÀO ================= */
  var ORG = {
    membrane: ['Màng sinh chất', 'Bao bọc tế bào, có tính thấm chọn lọc: kiểm soát các chất đi vào và đi ra khỏi tế bào.', 'Cấu tạo: lớp kép phospholipid xen kẽ protein (mô hình khảm động).'],
    nucleus: ['Nhân tế bào', 'Chứa vật chất di truyền (DNA), điều khiển mọi hoạt động sống của tế bào.', 'Có màng nhân kép với nhiều lỗ nhân.'],
    nucleolus: ['Nhân con', 'Nơi tổng hợp rRNA và lắp ráp các tiểu phần ribosome.', 'Nằm bên trong nhân, bắt màu đậm.'],
    mito: ['Ti thể', '“Nhà máy năng lượng”: thực hiện hô hấp tế bào, tạo ATP cung cấp năng lượng.', 'Có màng kép, màng trong gấp nếp tạo các mào; có DNA riêng.'],
    er: ['Lưới nội chất', 'Lưới nội chất hạt (có ribosome) tổng hợp protein; lưới nội chất trơn tổng hợp lipid và khử độc.', 'Hệ thống ống và túi dẹt nối với màng nhân.'],
    golgi: ['Bộ máy Golgi', 'Chế biến, đóng gói và phân phối protein, lipid đến nơi cần dùng.', 'Gồm các túi dẹt xếp chồng lên nhau.'],
    ribo: ['Ribosome', 'Nơi tổng hợp protein (dịch mã).', 'Không có màng bao bọc, gồm rRNA và protein.'],
    lyso: ['Lysosome', 'Chứa enzyme thủy phân: tiêu hóa nội bào, phân hủy bào quan già và vi khuẩn.', 'Chủ yếu có ở tế bào động vật.'],
    centro: ['Trung thể', 'Hình thành thoi phân bào khi tế bào phân chia.', 'Gồm 2 trung tử xếp vuông góc; có ở tế bào động vật.'],
    wall: ['Thành tế bào', 'Bảo vệ và giữ hình dạng ổn định cho tế bào thực vật.', 'Được cấu tạo chủ yếu từ cellulose.'],
    chloro: ['Lục lạp', 'Thực hiện quang hợp: biến năng lượng ánh sáng thành năng lượng hóa học (tổng hợp chất hữu cơ).', 'Chứa diệp lục; có màng kép và DNA riêng.'],
    vacuole: ['Không bào trung tâm', 'Chứa dịch tế bào (nước, muối khoáng, sắc tố…), duy trì áp suất trương nước.', 'Rất lớn ở tế bào thực vật trưởng thành.'],
    cyto: ['Tế bào chất', 'Môi trường lỏng chứa các bào quan, nơi diễn ra nhiều phản ứng sinh hóa.', 'Gồm bào tương và khung xương tế bào.']
  };
  function g(key, inner){ return '<g class="org" data-org="' + key + '"><title>' + ORG[key][0] + '</title>' + inner + '</g>'; }
  function animalCell(){
    var mitos = [[120, 96, 20], [300, 230, -30], [330, 110, 60], [110, 220, 10]].map(function(m){
      return '<g transform="translate(' + m[0] + ' ' + m[1] + ') rotate(' + m[2] + ')"><ellipse rx="26" ry="13" fill="#ff9f8a" stroke="#d9573f" stroke-width="2"/><path d="M-18 0c4-8 6 8 10 0s6 8 10 0 6 8 10 0" fill="none" stroke="#d9573f" stroke-width="2"/></g>';
    }).join('');
    var ribos = []; for (var i = 0; i < 26; i++) { var a = i * 2.39, r = 70 + (i * 37 % 80); ribos.push('<circle cx="' + (220 + r * Math.cos(a) * 1.25).toFixed(0) + '" cy="' + (165 + r * Math.sin(a) * 0.82).toFixed(0) + '" r="3" fill="#4f6bff"/>'); }
    return '<svg viewBox="0 0 440 330" class="bio-svg">' +
      g('membrane', '<ellipse cx="220" cy="165" rx="205" ry="150" fill="#fff6e6" stroke="#e8930c" stroke-width="7"/>') +
      g('cyto', '<ellipse cx="220" cy="165" rx="196" ry="141" fill="#fff6e6" opacity=".01"/><text x="60" y="160" font-size="11" fill="#c98a2c">tế bào chất</text>') +
      g('er', '<path d="M250 110c20-10 40 6 56-4M256 126c22-8 38 8 58-2M250 205c20 10 40-6 56 4M256 189c22 8 38-8 58 2" fill="none" stroke="#0fb5a3" stroke-width="7" stroke-linecap="round"/>') +
      g('nucleus', '<circle cx="220" cy="160" r="58" fill="#cbb8ff" stroke="#7b4fd6" stroke-width="4"/>') +
      g('nucleolus', '<circle cx="232" cy="152" r="18" fill="#7b4fd6"/>') +
      g('mito', mitos) +
      g('golgi', '<g transform="translate(130 255)"><path d="M-30 0q30-16 60 0M-26 10q26-14 52 0M-22 20q22-12 44 0" fill="none" stroke="#e33f8a" stroke-width="6" stroke-linecap="round"/></g>') +
      g('lyso', '<circle cx="345" cy="175" r="13" fill="#ffd34d" stroke="#c99a00" stroke-width="2"/><circle cx="290" cy="275" r="10" fill="#ffd34d" stroke="#c99a00" stroke-width="2"/>') +
      g('centro', '<g transform="translate(160 70)"><rect x="-12" y="-4" width="24" height="8" rx="3" fill="#5d6984"/><rect x="-4" y="-12" width="8" height="24" rx="3" fill="#5d6984"/></g>') +
      g('ribo', ribos.join('')) + '</svg>';
  }
  function plantCell(){
    var chl = [[105, 85], [330, 80], [95, 245], [345, 250], [225, 285]].map(function(c){
      return '<g transform="translate(' + c[0] + ' ' + c[1] + ')"><ellipse rx="26" ry="14" fill="#5cc26a" stroke="#22803a" stroke-width="2"/><path d="M-14-4h28M-14 2h28M-10 8h20" stroke="#22803a" stroke-width="2.5"/></g>';
    }).join('');
    return '<svg viewBox="0 0 440 330" class="bio-svg">' +
      g('wall', '<rect x="8" y="8" width="424" height="314" rx="16" fill="#e2f6ea" stroke="#22803a" stroke-width="9"/>') +
      g('membrane', '<rect x="22" y="22" width="396" height="286" rx="12" fill="#f4fbf2" stroke="#e8930c" stroke-width="4"/>') +
      g('vacuole', '<rect x="150" y="70" width="200" height="170" rx="40" fill="#cdeeff" stroke="#2f8ff0" stroke-width="3"/>') +
      g('nucleus', '<circle cx="95" cy="165" r="42" fill="#cbb8ff" stroke="#7b4fd6" stroke-width="4"/>') +
      g('nucleolus', '<circle cx="102" cy="160" r="13" fill="#7b4fd6"/>') +
      g('chloro', chl) +
      g('mito', '<g transform="translate(375 165) rotate(80)"><ellipse rx="22" ry="11" fill="#ff9f8a" stroke="#d9573f" stroke-width="2"/></g>') +
      g('golgi', '<g transform="translate(380 262)"><path d="M-26 0q26-14 52 0M-22 9q22-12 44 0" fill="none" stroke="#e33f8a" stroke-width="5" stroke-linecap="round"/></g>') +
      g('cyto', '<text x="300" y="40" font-size="11" fill="#5f8f5f">tế bào chất</text>') + '</svg>';
  }
  var cellType = 'animal', quiz = null;
  function renderCell(){
    $('cell-stage').innerHTML = cellType === 'animal' ? animalCell() : plantCell();
    $('cell-stage').querySelectorAll('.org').forEach(function(o){
      o.addEventListener('click', function(e){ e.stopPropagation(); clickOrg(o.getAttribute('data-org'), o); });
    });
  }
  function showOrg(k){
    var d = ORG[k];
    $('cell-info').innerHTML = '<h3>' + esc(d[0]) + '</h3><p>' + esc(d[1]) + '</p><p class="note">' + esc(d[2]) + '</p>';
    $('cell-stage').querySelectorAll('.org').forEach(function(o){ o.classList.toggle('sel', o.getAttribute('data-org') === k); });
  }
  var seenOrg = LV.store.get('bio_orgs', {});
  function clickOrg(k, el){
    if (quiz) {
      var ok = k === quiz.target;
      LV.recordAnswer('biology', 'Tế bào', ok);
      if (ok) { quiz.score++; LV.addXP(2); }
      $('cell-quiz-msg').innerHTML = ok ? '<span class="msg-ok">✓ Đúng! Đó là ' + esc(ORG[k][0]) + '</span>' : '<span class="msg-bad">✗ Đó là ' + esc(ORG[k][0]) + ', không phải ' + esc(ORG[quiz.target][0]) + '</span>';
      showOrg(quiz.target);
      quiz.n++;
      setTimeout(nextQuiz, 1100);
      return;
    }
    showOrg(k);
    if (!seenOrg[k]) { seenOrg[k] = 1; LV.store.set('bio_orgs', seenOrg); LV.addXP(1); }
    LV.track('organelle', { org: k });
  }
  function orgsHere(){ var s = {}; $('cell-stage').querySelectorAll('.org').forEach(function(o){ s[o.getAttribute('data-org')] = 1; }); delete s.cyto; return Object.keys(s); }
  function nextQuiz(){
    if (!quiz) return;
    if (quiz.n >= 6) { $('cell-quiz-q').textContent = 'Hoàn thành! Đúng ' + quiz.score + '/6 🎉'; $('cell-quiz-msg').textContent = ''; quiz = null; $('cell-quiz').textContent = '🎯 Đố nhanh'; return; }
    var list = orgsHere(); quiz.target = list[Math.floor(Math.random() * list.length)];
    $('cell-quiz-q').innerHTML = 'Câu ' + (quiz.n + 1) + '/6 — Hãy bấm vào: <b>' + esc(ORG[quiz.target][0]) + '</b>';
  }
  document.querySelectorAll('[data-cell]').forEach(function(b){
    b.addEventListener('click', function(){ cellType = b.getAttribute('data-cell'); document.querySelectorAll('[data-cell]').forEach(function(x){ x.classList.toggle('active', x === b); }); renderCell(); if (quiz) nextQuiz(); });
  });
  $('cell-quiz').addEventListener('click', function(){
    if (quiz) { quiz = null; this.textContent = '🎯 Đố nhanh'; $('cell-quiz-q').textContent = ''; $('cell-quiz-msg').textContent = ''; return; }
    quiz = { n: 0, score: 0 }; this.textContent = 'Dừng đố'; nextQuiz();
  });

  /* ================= ADN → PROTEIN ================= */
  var AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', B = 'UCAG';
  var AAN = { F: ['Phe', 'Phenylalanine'], L: ['Leu', 'Leucine'], S: ['Ser', 'Serine'], Y: ['Tyr', 'Tyrosine'], C: ['Cys', 'Cysteine'], W: ['Trp', 'Tryptophan'], P: ['Pro', 'Proline'], H: ['His', 'Histidine'], Q: ['Gln', 'Glutamine'], R: ['Arg', 'Arginine'], I: ['Ile', 'Isoleucine'], M: ['Met', 'Methionine (mở đầu)'], T: ['Thr', 'Threonine'], N: ['Asn', 'Asparagine'], K: ['Lys', 'Lysine'], V: ['Val', 'Valine'], A: ['Ala', 'Alanine'], D: ['Asp', 'Aspartic acid'], E: ['Glu', 'Glutamic acid'], G: ['Gly', 'Glycine'], '*': ['KT', 'Kết thúc'] };
  function codonAA(c){ var i = B.indexOf(c[0]) * 16 + B.indexOf(c[1]) * 4 + B.indexOf(c[2]); return AA[i]; }
  var COMP = { A: 'T', T: 'A', G: 'C', C: 'G' }, TOR = { A: 'U', T: 'A', G: 'C', C: 'G' };
  var AACOL = { '*': '#e5484d', M: '#12a874' };
  function aaColor(a){ if (AACOL[a]) return AACOL[a]; var h = (a.charCodeAt(0) * 47) % 360; return 'hsl(' + h + ',62%,55%)'; }

  var dnaOrig = null;
  function readDNA(){ return $('dna-in').value.toUpperCase().replace(/[^ATGC]/g, ''); }
  function analyzeDNA(seq, strand){
    var coding = strand === 'coding' ? seq : seq.split('').map(function(b){ return COMP[b]; }).join('');
    var template = strand === 'coding' ? seq.split('').map(function(b){ return COMP[b]; }).join('') : seq;
    var mrna = coding.replace(/T/g, 'U');
    var start = $('dna-aug').checked ? mrna.indexOf('AUG') : 0;
    var codons = [], prot = [];
    if (start >= 0) {
      for (var i = start; i + 3 <= mrna.length; i += 3) {
        var c = mrna.substr(i, 3), a = codonAA(c);
        codons.push({ c: c, a: a, i: i });
        if (a === '*') break;
        prot.push(a);
      }
    }
    return { coding: coding, template: template, mrna: mrna, start: start, codons: codons, prot: prot };
  }
  function renderDNA(){
    var seq = readDNA(), strand = $('dna-strand').value;
    if (seq.length < 3) { $('dna-out').innerHTML = '<div class="empty">Nhập ít nhất 3 nucleotide (A, T, G, C).</div>'; return; }
    var r = analyzeDNA(seq, strand);
    var cnt = { A: 0, T: 0, G: 0, C: 0 };
    r.coding.split('').forEach(function(b){ cnt[b]++; });
    var nA = cnt.A + cnt.T, nG = cnt.G + cnt.C; // số cặp A-T và G-C trên gen 2 mạch
    var N = seq.length * 2;
    function strandRow(label, s, cls, mark){
      return '<div class="dna-row"><span class="dna-lab">' + label + '</span><div class="dna-seq">' + s.split('').map(function(b, i){
        var inCodon = mark && r.start >= 0 && i >= r.start && i < r.start + r.codons.length * 3;
        return '<i class="b-' + b + (inCodon && (Math.floor((i - r.start) / 3) % 2) ? ' alt' : '') + (cls === 'coding' ? ' clickable' : '') + '" data-i="' + i + '">' + b + '</i>';
      }).join('') + '</div></div>';
    }
    var h = '<div class="dna-strands">' +
      strandRow('Mạch bổ sung 5\'→3\'', r.coding, 'coding', true) +
      strandRow('Mạch mã gốc 3\'→5\'', r.template, '', false) +
      strandRow('mARN 5\'→3\'', r.mrna, '', true) + '</div>';
    h += '<p class="note" style="margin:6px 0 12px">💡 Bấm vào một nucleotide trên mạch bổ sung để tạo <b>đột biến thay thế</b> (A→T→G→C).</p>';
    if (r.start < 0) h += '<div class="q-explain bad">Không tìm thấy bộ ba mở đầu AUG trên mARN.</div>';
    else {
      h += '<div class="codon-row">' + r.codons.map(function(c){ return '<span class="codon" style="--ac:' + aaColor(c.a) + '"><b>' + c.c + '</b><small>' + AAN[c.a][0] + '</small></span>'; }).join('') + '</div>';
      h += '<div class="protein">' + r.prot.map(function(a, i){ return '<span class="bead" style="background:' + aaColor(a) + '" title="' + AAN[a][1] + '">' + AAN[a][0] + '</span>' + (i < r.prot.length - 1 ? '<i></i>' : ''); }).join('') + '</div>';
      var hasStop = r.codons.length && r.codons[r.codons.length - 1].a === '*';
      h += '<p class="note">Chuỗi polypeptide: <b>' + r.prot.length + ' axit amin</b>' + (hasStop ? ' (dừng ở bộ ba kết thúc ' + r.codons[r.codons.length - 1].c + ')' : ' — ⚠️ chưa gặp bộ ba kết thúc') + '.</p>';
    }
    var L = seq.length * 3.4;
    h += '<div class="kv" style="margin-top:12px">' +
      '<div>Tổng nucleotide (gen 2 mạch)<b>N = ' + N + '</b></div>' +
      '<div>A = T · G = X<b>' + nA + ' · ' + nG + '</b></div>' +
      '<div>Liên kết hiđrô H = 2A + 3G<b>' + (2 * nA + 3 * nG) + '</b></div>' +
      '<div>Chiều dài L = N/2 × 3,4 Å<b>' + LV.fmt(L, 1) + ' Å</b></div>' +
      '<div>Số chu kì xoắn C = N/20<b>' + LV.fmt(N / 20, 2) + '</b></div>' +
      '<div>Khối lượng M = N × 300<b>' + (N * 300).toLocaleString('vi-VN') + ' đvC</b></div>' +
      '<div>%G + %X<b>' + LV.fmt(nG / seq.length * 100, 1) + '%</b></div>' +
      '<div>Số bộ ba trên mARN<b>' + Math.floor(seq.length / 3) + '</b></div></div>';
    // so sánh đột biến
    if (dnaOrig && dnaOrig.seq !== seq && dnaOrig.strand === strand) {
      var o = analyzeDNA(dnaOrig.seq, strand), msg;
      if (dnaOrig.seq.length !== seq.length) msg = '🔀 <b>Đột biến ' + (seq.length < dnaOrig.seq.length ? 'mất' : 'thêm') + ' ' + Math.abs(seq.length - dnaOrig.seq.length) + ' cặp nucleotide</b>' + (Math.abs(seq.length - dnaOrig.seq.length) % 3 ? ' → <b>dịch khung</b>: mọi bộ ba từ vị trí đột biến trở đi đều thay đổi.' : ' (bội số của 3 → mất/thêm axit amin, không dịch khung).');
      else {
        var same = o.prot.join('') === r.prot.join('');
        var nonsense = r.prot.length < o.prot.length && r.codons.length && r.codons[r.codons.length - 1].a === '*';
        msg = '🧬 <b>Đột biến thay thế</b> → ' + (same ? '<b>đột biến đồng nghĩa (im lặng)</b>: chuỗi axit amin không đổi vì mã di truyền có tính thoái hóa.' : nonsense ? '<b>đột biến vô nghĩa</b>: xuất hiện bộ ba kết thúc sớm, chuỗi polypeptide ngắn lại.' : '<b>đột biến sai nghĩa</b>: thay đổi axit amin trong chuỗi polypeptide.');
      }
      h += '<div class="q-explain" style="margin-top:12px">' + msg + ' <button class="btn btn-ghost small" id="dna-restore">↩ Khôi phục gen gốc</button></div>';
    }
    $('dna-out').innerHTML = h;
    $('dna-out').querySelectorAll('.dna-seq i.clickable').forEach(function(el){
      el.addEventListener('click', function(){
        var i = +el.getAttribute('data-i'), s = readDNA();
        if (!dnaOrig) dnaOrig = { seq: s, strand: strand };
        var cycle = { A: 'T', T: 'G', G: 'C', C: 'A' };
        // vị trí i thuộc mạch bổ sung; nếu đang nhập mạch gốc thì đổi base bổ sung tương ứng
        var cur = strand === 'coding' ? s[i] : COMP[s[i]];
        var nb = cycle[cur];
        var put = strand === 'coding' ? nb : COMP[nb];
        $('dna-in').value = s.slice(0, i) + put + s.slice(i + 1);
        renderDNA(); LV.track('mutation');
      });
    });
    if ($('dna-restore')) $('dna-restore').onclick = function(){ $('dna-in').value = dnaOrig.seq; dnaOrig = null; renderDNA(); };
  }
  $('dna-go').addEventListener('click', function(){ dnaOrig = null; renderDNA(); LV.track('dna'); LV.addXP(2, 'dịch mã'); });
  ['dna-strand', 'dna-aug'].forEach(function(id){ $(id).addEventListener('change', renderDNA); });
  $('dna-in').addEventListener('input', function(){ dnaOrig = null; renderDNA(); });
  $('dna-mut').addEventListener('click', function(){
    var s = readDNA(); if (s.length < 6) return;
    if (!dnaOrig) dnaOrig = { seq: s, strand: $('dna-strand').value };
    var type = $('dna-mut-type').value, pos = Math.max(1, Math.min(s.length, parseInt($('dna-mut-pos').value, 10) || 4)) - 1;
    if (type === 'del') s = s.slice(0, pos) + s.slice(pos + 1);
    else if (type === 'ins') s = s.slice(0, pos) + 'A' + s.slice(pos);
    else s = s.slice(0, pos) + ({ A: 'G', G: 'A', T: 'C', C: 'T' }[s[pos]]) + s.slice(pos + 1);
    $('dna-in').value = s; renderDNA();
  });

  /* ================= LAI DI TRUYỀN ================= */
  function gametes(geno){
    var pairs = []; for (var i = 0; i < geno.length; i += 2) pairs.push([geno[i], geno[i + 1]]);
    var out = [''];
    pairs.forEach(function(p){
      var nxt = [];
      out.forEach(function(gm){ nxt.push(gm + p[0]); if (p[1] !== p[0]) nxt.push(gm + p[1]); });
      out = nxt;
    });
    return out;
  }
  function sortPair(a, b){ return a === a.toUpperCase() && b !== b.toUpperCase() ? a + b : b === b.toUpperCase() && a !== a.toUpperCase() ? b + a : a + b; }
  function gcd(a, b){ return b ? gcd(b, a % b) : a; }
  function ratioText(counts){
    var vals = counts.map(function(c){ return c[1]; }), g0 = vals.reduce(gcd);
    return counts.map(function(c){ return (c[1] / g0) + ' ' + c[0]; }).join(' : ');
  }
  function parseTraits(txt){
    var t = {};
    String(txt).split(/[;\n]/).forEach(function(part){
      var m = /([A-Za-z])\s*[:=]\s*([^,]+),\s*([A-Za-z])\s*[:=]\s*(.+)/.exec(part.trim());
      if (m) { t[m[1].toUpperCase()] = [m[2].trim(), m[4].trim()]; }
    });
    return t;
  }
  function renderCross(){
    var src = $('cross-in').value.replace(/[×xX*]/g, ' x ').replace(/\s+/g, ' ');
    var parts = src.split(' x ').map(function(s){ return s.replace(/[^A-Za-z]/g, ''); }).filter(Boolean);
    var out = $('cross-out');
    if (parts.length !== 2 || parts[0].length !== parts[1].length || parts[0].length % 2 || parts[0].length > 6) { out.innerHTML = '<div class="empty">Nhập dạng “AaBb x Aabb” — hai cơ thể có cùng số cặp gen (tối đa 3 cặp).</div>'; return; }
    for (var i = 0; i < parts[0].length; i += 2) {
      var genes = [parts[0][i], parts[0][i + 1], parts[1][i], parts[1][i + 1]].map(function(c){ return c.toUpperCase(); });
      if (genes.some(function(c){ return c !== genes[0]; })) { out.innerHTML = '<div class="empty">Mỗi cặp gen phải cùng một chữ cái, ví dụ Aa, BB, dd.</div>'; return; }
    }
    var traits = parseTraits($('cross-traits').value);
    var g1 = gametes(parts[0]), g2 = gametes(parts[1]);
    var geno = {}, pheno = {}, cells = [];
    g2.forEach(function(b){
      var row = [];
      g1.forEach(function(a){
        var gt = '', ph = [];
        for (var k = 0; k < a.length; k++) {
          var pr = sortPair(a[k], b[k]); gt += pr;
          var L = pr[0].toUpperCase(), dom = pr[0] === L || pr[1] === L;
          var tr = traits[L] || [L + ' trội', L.toLowerCase() + ' lặn'];
          ph.push(dom ? tr[0] : tr[1]);
        }
        var phs = ph.join(', ');
        geno[gt] = (geno[gt] || 0) + 1; pheno[phs] = (pheno[phs] || 0) + 1;
        row.push({ gt: gt, ph: phs });
      });
      cells.push(row);
    });
    var phKeys = Object.keys(pheno).sort(function(a, b){ return pheno[b] - pheno[a]; });
    var PCOL = ['#4f6bff', '#12a874', '#f2711c', '#e33f8a', '#8b5cf6', '#0b9bd6', '#e8930c', '#5d6984'];
    var h = '<div class="note" style="margin-bottom:8px">P: <b>' + parts[0] + '</b> × <b>' + parts[1] + '</b> · Giao tử: ' + g1.length + ' × ' + g2.length + ' = ' + (g1.length * g2.length) + ' tổ hợp</div>';
    h += '<div style="overflow-x:auto"><table class="punnett"><tr><th>♀ \\ ♂</th>' + g1.map(function(a){ return '<th>' + a + '</th>'; }).join('') + '</tr>' +
      cells.map(function(row, r){ return '<tr><th>' + g2[r] + '</th>' + row.map(function(c){ var ci = phKeys.indexOf(c.ph); return '<td style="--pc:' + PCOL[ci % PCOL.length] + '" title="' + esc(c.ph) + '">' + c.gt + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
    var gk = Object.keys(geno).sort();
    h += '<div class="cross-res"><div><h4>Tỉ lệ kiểu gen (' + gk.length + ' loại)</h4><p>' + ratioText(gk.map(function(k){ return [k, geno[k]]; })) + '</p></div>' +
      '<div><h4>Tỉ lệ kiểu hình (' + phKeys.length + ' loại)</h4>' + phKeys.map(function(k, i){ return '<p><i class="dot-c" style="background:' + PCOL[i % PCOL.length] + '"></i>' + esc(k) + ': <b>' + pheno[k] + '/' + (g1.length * g2.length) + '</b></p>'; }).join('') + '<p class="note">Rút gọn: ' + ratioText(phKeys.map(function(k){ return ['', pheno[k]]; })).replace(/ :/g, ' :') + '</p></div></div>';
    h += '<p class="note">Giả sử các gen phân li độc lập và trội hoàn toàn (quy luật Mendel).</p>';
    out.innerHTML = h;
  }
  $('cross-go').addEventListener('click', function(){ renderCross(); LV.track('cross'); LV.addXP(2, 'lai di truyền'); });
  document.querySelectorAll('#cross-presets button').forEach(function(b){
    b.addEventListener('click', function(){ $('cross-in').value = b.getAttribute('data-c'); $('cross-traits').value = b.getAttribute('data-t') || ''; renderCross(); });
  });

  /* ================= CƠ THỂ NGƯỜI ================= */
  var ORGANS = {
    brain: ['Não', 'Hệ thần kinh', 'Điều khiển, điều hòa mọi hoạt động của cơ thể; nơi diễn ra tư duy, trí nhớ.', 'Ngủ đủ 8–9 giờ giúp não ghi nhớ bài học tốt hơn.'],
    lungs: ['Phổi', 'Hệ hô hấp', 'Trao đổi khí: lấy O₂ vào máu và thải CO₂ ra ngoài qua các phế nang.', 'Có khoảng 300–500 triệu phế nang, diện tích trao đổi khí rất lớn.'],
    heart: ['Tim', 'Hệ tuần hoàn', 'Co bóp đẩy máu đi khắp cơ thể; gồm 4 ngăn: 2 tâm nhĩ, 2 tâm thất.', 'Tim người trưởng thành đập khoảng 60–100 lần/phút khi nghỉ.'],
    liver: ['Gan', 'Hệ tiêu hóa', 'Tiết mật, chuyển hóa chất dinh dưỡng, dự trữ glycogen, khử độc.', 'Gan là cơ quan nội tạng lớn nhất.'],
    stomach: ['Dạ dày', 'Hệ tiêu hóa', 'Co bóp nhào trộn thức ăn, tiết dịch vị (HCl, pepsin) tiêu hóa một phần protein.', 'Ăn đúng giờ giúp bảo vệ niêm mạc dạ dày.'],
    intestine: ['Ruột non & ruột già', 'Hệ tiêu hóa', 'Ruột non: tiêu hóa và hấp thụ chất dinh dưỡng chủ yếu. Ruột già: hấp thụ nước, tạo phân.', 'Ruột non dài khoảng 6–7 m, có nhiều lông ruột.'],
    kidney: ['Thận', 'Hệ bài tiết', 'Lọc máu, tạo nước tiểu, thải chất độc và điều hòa nước, muối trong cơ thể.', 'Mỗi quả thận có khoảng 1 triệu đơn vị chức năng (nephron).']
  };
  function bodySVG(){
    function o(k, inner){ return '<g class="org" data-org="' + k + '"><title>' + ORGANS[k][0] + '</title>' + inner + '</g>'; }
    return '<svg viewBox="0 0 240 420" class="bio-svg body">' +
      '<path d="M120 10c22 0 34 16 34 38s-12 40-34 40-34-18-34-40 12-38 34-38zM70 100c14-8 30-10 50-10s36 2 50 10c16 8 22 24 24 44l8 110c1 10-10 12-12 2l-14-96-4 120 8 120c1 12-20 14-22 2l-16-120h-24l-16 120c-2 12-23 10-22-2l8-120-4-120-14 96c-2 10-13 8-12-2l8-110c2-20 8-36 24-44z" fill="#ffe1cc" stroke="#e0a982" stroke-width="2"/>' +
      o('brain', '<path d="M98 30c4-12 40-14 46 0 8 2 10 14 4 20-2 8-14 10-24 8-12 2-26-2-28-10-6-6-4-16 2-18z" fill="#f4a3c2" stroke="#c45585" stroke-width="2"/><path d="M110 30c4 6 0 12 6 16M128 28c-4 8 4 12 0 20" stroke="#c45585" stroke-width="1.5" fill="none"/>') +
      o('lungs', '<path d="M92 112c-10 8-16 30-14 56 0 10 10 12 20 6 6-4 8-20 8-40 0-18-6-26-14-22zM148 112c10 8 16 30 14 56 0 10-10 12-20 6-6-4-8-20-8-40 0-18 6-26 14-22z" fill="#ff9fb0" stroke="#d8546c" stroke-width="2"/>') +
      o('heart', '<path d="M122 142c4-8 18-8 18 4 0 10-12 18-18 24-8-6-20-14-20-24 0-12 14-12 20-4z" fill="#e5484d" stroke="#a62a2e" stroke-width="2"/>') +
      o('liver', '<path d="M86 186c10-8 40-10 54-4 6 4 2 12-6 14-14 4-30 10-42 8-8-2-12-12-6-18z" fill="#a0522d" stroke="#6e3417" stroke-width="2"/>') +
      o('stomach', '<path d="M138 186c14-4 24 6 22 20-2 16-18 24-30 18-8-4-4-12 2-14 8-2 10-10 6-14-6-4-8-8 0-10z" fill="#f5b971" stroke="#c07a2a" stroke-width="2"/>') +
      o('kidney', '<ellipse cx="96" cy="224" rx="9" ry="14" fill="#b5523b" stroke="#7a2e1f" stroke-width="2"/><ellipse cx="144" cy="224" rx="9" ry="14" fill="#b5523b" stroke="#7a2e1f" stroke-width="2"/>') +
      o('intestine', '<path d="M92 236c0-8 56-8 56 0v40c0 10-56 10-56 0z" fill="#ffc9a6" stroke="#d98a5a" stroke-width="2"/><path d="M100 248c10-6 14 6 24 0s14 6 22 0M100 262c10-6 14 6 24 0s14 6 22 0" fill="none" stroke="#d98a5a" stroke-width="2"/>') +
      '</svg>';
  }
  var bodyQuiz = null;
  function renderBody(){
    $('body-stage').innerHTML = bodySVG();
    $('body-stage').querySelectorAll('.org').forEach(function(el){
      el.addEventListener('click', function(){
        var k = el.getAttribute('data-org');
        if (bodyQuiz) {
          var ok = k === bodyQuiz.t; LV.recordAnswer('biology', 'Cơ thể người', ok); if (ok) LV.addXP(2);
          $('body-quiz-msg').innerHTML = ok ? '<span class="msg-ok">✓ Chính xác!</span>' : '<span class="msg-bad">✗ Đó là ' + esc(ORGANS[k][0]) + '</span>';
          bodyQuiz.n++; setTimeout(nextBodyQ, 1000);
        }
        var d = ORGANS[k];
        $('body-info').innerHTML = '<h3>' + esc(d[0]) + '</h3><span class="q-tag">' + esc(d[1]) + '</span><p style="margin-top:8px">' + esc(d[2]) + '</p><p class="note">💡 ' + esc(d[3]) + '</p>';
        $('body-stage').querySelectorAll('.org').forEach(function(x){ x.classList.toggle('sel', x === el); });
        LV.track('organ', { k: k });
      });
    });
  }
  var BQ = [['Cơ quan nào bơm máu đi khắp cơ thể?', 'heart'], ['Cơ quan nào trao đổi khí O₂ và CO₂?', 'lungs'], ['Cơ quan nào lọc máu, tạo nước tiểu?', 'kidney'], ['Cơ quan nào tiết dịch vị có HCl và pepsin?', 'stomach'], ['Cơ quan nào hấp thụ chất dinh dưỡng chủ yếu?', 'intestine'], ['Cơ quan nào tiết mật và khử độc?', 'liver'], ['Cơ quan nào điều khiển mọi hoạt động của cơ thể?', 'brain']];
  function nextBodyQ(){
    if (!bodyQuiz) return;
    if (bodyQuiz.n >= 5) { $('body-quiz-q').textContent = 'Xong! 🎉'; bodyQuiz = null; $('body-quiz').textContent = '🎯 Đố nhanh'; return; }
    var q = BQ[Math.floor(Math.random() * BQ.length)]; bodyQuiz.t = q[1];
    $('body-quiz-q').textContent = (bodyQuiz.n + 1) + '/5 — ' + q[0];
  }
  $('body-quiz').addEventListener('click', function(){
    if (bodyQuiz) { bodyQuiz = null; this.textContent = '🎯 Đố nhanh'; $('body-quiz-q').textContent = ''; return; }
    bodyQuiz = { n: 0 }; this.textContent = 'Dừng đố'; $('body-quiz-msg').textContent = ''; nextBodyQ();
  });

  var inited = false;
  document.addEventListener('modshow', function(e){
    if (e.detail !== 'biology' || inited) return;
    inited = true;
    renderCell(); showOrg('mito'); renderDNA(); renderCross(); renderBody();
  });
})();
