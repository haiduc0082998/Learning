(function(){
  if (!window.LV) return;
  var CAT_VN = {
    alkali: 'Kim loại kiềm', alkaline: 'Kim loại kiềm thổ', transition: 'Kim loại chuyển tiếp',
    post: 'Kim loại yếu', metalloid: 'Á kim', nonmetal: 'Phi kim',
    halogen: 'Halogen', noble: 'Khí hiếm', lanthanide: 'Họ Lantan', actinide: 'Họ Actini', other: 'Chưa xác định'
  };
  var CAT_COLOR = {
    alkali: '#f0555a', alkaline: '#f08a3c', transition: '#5b72f2', post: '#14b8a6',
    metalloid: '#e3a008', nonmetal: '#22a861', halogen: '#9b5cf0', noble: '#2f8ff0',
    lanthanide: '#e2468f', actinide: '#c05ae6', other: '#8c97b1'
  };
  var E = [
    [1,'H','Hydrogen','Hidro','1.008','nonmetal',1,1],[2,'He','Helium','Heli','4.003','noble',1,18],
    [3,'Li','Lithium','Liti','6.94','alkali',2,1],[4,'Be','Beryllium','Berili','9.012','alkaline',2,2],
    [5,'B','Boron','Bo','10.81','metalloid',2,13],[6,'C','Carbon','Carbon','12.011','nonmetal',2,14],
    [7,'N','Nitrogen','Nitơ','14.007','nonmetal',2,15],[8,'O','Oxygen','Oxy','15.999','nonmetal',2,16],
    [9,'F','Fluorine','Flo','18.998','halogen',2,17],[10,'Ne','Neon','Neon','20.180','noble',2,18],
    [11,'Na','Sodium','Natri','22.990','alkali',3,1],[12,'Mg','Magnesium','Magie','24.305','alkaline',3,2],
    [13,'Al','Aluminum','Nhôm','26.982','post',3,13],[14,'Si','Silicon','Silic','28.085','metalloid',3,14],
    [15,'P','Phosphorus','Photpho','30.974','nonmetal',3,15],[16,'S','Sulfur','Lưu huỳnh','32.06','nonmetal',3,16],
    [17,'Cl','Chlorine','Clo','35.45','halogen',3,17],[18,'Ar','Argon','Argon','39.948','noble',3,18],
    [19,'K','Potassium','Kali','39.098','alkali',4,1],[20,'Ca','Calcium','Canxi','40.078','alkaline',4,2],
    [21,'Sc','Scandium','Scandi','44.956','transition',4,3],[22,'Ti','Titanium','Titan','47.867','transition',4,4],
    [23,'V','Vanadium','Vanadi','50.942','transition',4,5],[24,'Cr','Chromium','Crom','51.996','transition',4,6],
    [25,'Mn','Manganese','Mangan','54.938','transition',4,7],[26,'Fe','Iron','Sắt','55.845','transition',4,8],
    [27,'Co','Cobalt','Coban','58.933','transition',4,9],[28,'Ni','Nickel','Niken','58.693','transition',4,10],
    [29,'Cu','Copper','Đồng','63.546','transition',4,11],[30,'Zn','Zinc','Kẽm','65.38','transition',4,12],
    [31,'Ga','Gallium','Gali','69.723','post',4,13],[32,'Ge','Germanium','Germani','72.630','metalloid',4,14],
    [33,'As','Arsenic','Asen','74.922','metalloid',4,15],[34,'Se','Selenium','Selen','78.971','nonmetal',4,16],
    [35,'Br','Bromine','Brom','79.904','halogen',4,17],[36,'Kr','Krypton','Krypton','83.798','noble',4,18],
    [37,'Rb','Rubidium','Rubidi','85.468','alkali',5,1],[38,'Sr','Strontium','Stronti','87.62','alkaline',5,2],
    [39,'Y','Yttrium','Ytri','88.906','transition',5,3],[40,'Zr','Zirconium','Zirconi','91.224','transition',5,4],
    [41,'Nb','Niobium','Niobi','92.906','transition',5,5],[42,'Mo','Molybdenum','Molypden','95.95','transition',5,6],
    [43,'Tc','Technetium','Techneti','98','transition',5,7],[44,'Ru','Ruthenium','Rutheni','101.07','transition',5,8],
    [45,'Rh','Rhodium','Rhodi','102.91','transition',5,9],[46,'Pd','Palladium','Palladi','106.42','transition',5,10],
    [47,'Ag','Silver','Bạc','107.87','transition',5,11],[48,'Cd','Cadmium','Cadmi','112.41','transition',5,12],
    [49,'In','Indium','Indi','114.82','post',5,13],[50,'Sn','Tin','Thiếc','118.71','post',5,14],
    [51,'Sb','Antimony','Antimoan','121.76','metalloid',5,15],[52,'Te','Tellurium','Telu','127.60','metalloid',5,16],
    [53,'I','Iodine','Iốt','126.90','halogen',5,17],[54,'Xe','Xenon','Xenon','131.29','noble',5,18],
    [55,'Cs','Cesium','Xesi','132.91','alkali',6,1],[56,'Ba','Barium','Bari','137.33','alkaline',6,2],
    [72,'Hf','Hafnium','Hafni','178.49','transition',6,4],[73,'Ta','Tantalum','Tantal','180.95','transition',6,5],
    [74,'W','Tungsten','Vonfram','183.84','transition',6,6],[75,'Re','Rhenium','Rheni','186.21','transition',6,7],
    [76,'Os','Osmium','Osmi','190.23','transition',6,8],[77,'Ir','Iridium','Iridi','192.22','transition',6,9],
    [78,'Pt','Platinum','Bạch kim','195.08','transition',6,10],[79,'Au','Gold','Vàng','196.97','transition',6,11],
    [80,'Hg','Mercury','Thủy ngân','200.59','transition',6,12],[81,'Tl','Thallium','Tali','204.38','post',6,13],
    [82,'Pb','Lead','Chì','207.2','post',6,14],[83,'Bi','Bismuth','Bitmut','208.98','post',6,15],
    [84,'Po','Polonium','Poloni','209','post',6,16],[85,'At','Astatine','Astatin','210','halogen',6,17],
    [86,'Rn','Radon','Radon','222','noble',6,18],
    [87,'Fr','Francium','Franci','223','alkali',7,1],[88,'Ra','Radium','Radi','226','alkaline',7,2],
    [104,'Rf','Rutherfordium','Rutherfordi','267','transition',7,4],[105,'Db','Dubnium','Dubni','268','transition',7,5],
    [106,'Sg','Seaborgium','Seaborgi','269','transition',7,6],[107,'Bh','Bohrium','Bohri','270','transition',7,7],
    [108,'Hs','Hassium','Hassi','277','transition',7,8],[109,'Mt','Meitnerium','Meitneri','278','transition',7,9],
    [110,'Ds','Darmstadtium','Darmstadti','281','transition',7,10],[111,'Rg','Roentgenium','Roentgeni','282','transition',7,11],
    [112,'Cn','Copernicium','Copernici','285','transition',7,12],[113,'Nh','Nihonium','Nihoni','286','post',7,13],
    [114,'Fl','Flerovium','Flerovi','289','post',7,14],[115,'Mc','Moscovium','Moscovi','290','post',7,15],
    [116,'Lv','Livermorium','Livermori','293','post',7,16],[117,'Ts','Tennessine','Tennessi','294','halogen',7,17],
    [118,'Og','Oganesson','Oganesoni','294','other',7,18],
    [57,'La','Lanthanum','Lantan','138.91','lanthanide',9,1],[58,'Ce','Cerium','Ceri','140.12','lanthanide',9,2],
    [59,'Pr','Praseodymium','Praseodymi','140.91','lanthanide',9,3],[60,'Nd','Neodymium','Neodymi','144.24','lanthanide',9,4],
    [61,'Pm','Promethium','Promethi','145','lanthanide',9,5],[62,'Sm','Samarium','Samari','150.36','lanthanide',9,6],
    [63,'Eu','Europium','Europi','151.96','lanthanide',9,7],[64,'Gd','Gadolinium','Gadolini','157.25','lanthanide',9,8],
    [65,'Tb','Terbium','Terbi','158.93','lanthanide',9,9],[66,'Dy','Dysprosium','Dysprosi','162.50','lanthanide',9,10],
    [67,'Ho','Holmium','Holmi','164.93','lanthanide',9,11],[68,'Er','Erbium','Erbium','167.26','lanthanide',9,12],
    [69,'Tm','Thulium','Thuli','168.93','lanthanide',9,13],[70,'Yb','Ytterbium','Ytterbi','173.05','lanthanide',9,14],
    [71,'Lu','Lutetium','Luteti','174.97','lanthanide',9,15],
    [89,'Ac','Actinium','Actini','227','actinide',10,1],[90,'Th','Thorium','Thori','232.04','actinide',10,2],
    [91,'Pa','Protactinium','Protactini','231.04','actinide',10,3],[92,'U','Uranium','Urani','238.03','actinide',10,4],
    [93,'Np','Neptunium','Neptuni','237','actinide',10,5],[94,'Pu','Plutonium','Plutoni','244','actinide',10,6],
    [95,'Am','Americium','Americi','243','actinide',10,7],[96,'Cm','Curium','Curi','247','actinide',10,8],
    [97,'Bk','Berkelium','Berkeli','247','actinide',10,9],[98,'Cf','Californium','Californi','251','actinide',10,10],
    [99,'Es','Einsteinium','Einsteini','252','actinide',10,11],[100,'Fm','Fermium','Fermi','257','actinide',10,12],
    [101,'Md','Mendelevium','Mendelevi','258','actinide',10,13],[102,'No','Nobelium','Nobeli','259','actinide',10,14],
    [103,'Lr','Lawrencium','Lawrenci','262','actinide',10,15]
  ];
  var BY_Z = {};
  E.forEach(function(e){ BY_Z[e[0]] = e; });

  var table = document.getElementById('chem-table');
  var legend = document.getElementById('chem-legend');
  var qInput = document.getElementById('chem-q');
  var explored = LV.store.get('chem_explored', {});
  var hiddenCats = {};

  function norm(s){ return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }

  Object.keys(CAT_VN).forEach(function(k){
    var s = document.createElement('span');
    s.innerHTML = '<i style="background:' + CAT_COLOR[k] + '"></i>' + CAT_VN[k];
    s.title = 'Nhấn để ẩn/hiện nhóm này';
    s.addEventListener('click', function(){ hiddenCats[k] = !hiddenCats[k]; s.classList.toggle('dim', hiddenCats[k]); filter(); });
    legend.appendChild(s);
  });

  function gridPos(el){
    if (el[6] === 9) return { r: 9, c: el[7] + 2 };
    if (el[6] === 10) return { r: 10, c: el[7] + 2 };
    return { r: el[6], c: el[7] };
  }
  function makeTile(el){
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'el-tile';
    d.style.setProperty('--tc', CAT_COLOR[el[5]]);
    var p = gridPos(el);
    d.style.gridRow = p.r; d.style.gridColumn = p.c;
    d.setAttribute('data-z', el[0]);
    d.title = el[3] + ' (' + el[2] + ')';
    d.innerHTML = '<span class="z">' + el[0] + '</span><span class="s">' + el[1] + '</span>';
    d.addEventListener('click', function(){ select(el[0]); });
    return d;
  }
  E.forEach(function(e){ table.appendChild(makeTile(e)); });
  [[6, 'lanthanide', '57–71'], [7, 'actinide', '89–103']].forEach(function(x){
    var ph = document.createElement('div');
    ph.className = 'el-tile';
    ph.style.setProperty('--tc', CAT_COLOR[x[1]]);
    ph.style.gridRow = x[0]; ph.style.gridColumn = 3; ph.style.cursor = 'default';
    ph.innerHTML = '<span class="z">' + x[2] + '</span><span class="s">*</span>';
    table.appendChild(ph);
  });
  var sep = document.createElement('div'); sep.className = 'f-sep'; sep.style.gridRow = 8; table.appendChild(sep);

  function filter(){
    var q = norm(qInput.value.trim()), n = 0;
    document.querySelectorAll('#chem-table .el-tile[data-z]').forEach(function(t){
      var el = BY_Z[t.getAttribute('data-z')];
      var hit = !hiddenCats[el[5]] && (!q || norm(el[1]) === q || norm(el[2]).indexOf(q) === 0 || norm(el[3]).indexOf(q) === 0 || String(el[0]) === q);
      t.classList.toggle('dim', !hit);
      if (hit) n++;
    });
    document.getElementById('chem-count').textContent = q || Object.keys(hiddenCats).some(function(k){ return hiddenCats[k]; }) ? n + ' kết quả' : '';
    return n;
  }
  qInput.addEventListener('input', filter);
  qInput.addEventListener('keydown', function(e){
    if (e.key !== 'Enter') return;
    var first = document.querySelector('#chem-table .el-tile[data-z]:not(.dim)');
    if (first) select(+first.getAttribute('data-z'));
  });

  var ORDER = [[1,'s',2],[2,'s',2],[2,'p',6],[3,'s',2],[3,'p',6],[4,'s',2],[3,'d',10],[4,'p',6],[5,'s',2],[4,'d',10],[5,'p',6],[6,'s',2],[4,'f',14],[5,'d',10],[6,'p',6],[7,'s',2],[5,'f',14],[6,'d',10],[7,'p',6]];
  var SUP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
  function sup(n){ return String(n).split('').map(function(c){ return SUP[c]; }).join(''); }
  function config(z){
    var left = z, sub = [], shells = {};
    for (var i = 0; i < ORDER.length && left > 0; i++) {
      var take = Math.min(ORDER[i][2], left);
      sub.push([ORDER[i][0], ORDER[i][1], take]);
      shells[ORDER[i][0]] = (shells[ORDER[i][0]] || 0) + take;
      left -= take;
    }
    // viết theo thứ tự lớp (như SGK)
    var LORD = { s: 0, p: 1, d: 2, f: 3 };
    var sorted = sub.slice().sort(function(a, b){ return a[0] - b[0] || LORD[a[1]] - LORD[b[1]]; });
    var arr = [];
    for (var s = 1; s <= 7; s++) if (shells[s]) arr.push(shells[s]);
    return { shells: arr, text: sorted.map(function(x){ return x[0] + x[1] + sup(x[2]); }).join(' ') };
  }

  var shells = [], bohrAngle = 0, curColor = '#22a861';

  function select(z){
    var el = BY_Z[z];
    if (!el) return;
    document.querySelectorAll('.el-tile.sel').forEach(function(t){ t.classList.remove('sel'); });
    var tileEl = document.querySelector('.el-tile[data-z="' + z + '"]');
    if (tileEl) tileEl.classList.add('sel');
    var cat = el[5];
    curColor = CAT_COLOR[cat];
    var badge = document.getElementById('el-badge');
    badge.textContent = el[1];
    badge.style.background = curColor + '22';
    badge.style.color = curColor;
    document.getElementById('el-name').textContent = el[3];
    document.getElementById('el-en').textContent = el[2] + ' · ' + el[1];
    document.getElementById('el-z').textContent = el[0];
    document.getElementById('el-m').textContent = el[4];
    var isF = el[6] === 9 || el[6] === 10;
    document.getElementById('el-p').textContent = isF ? (el[6] === 9 ? '6' : '7') : String(el[6]);
    document.getElementById('el-g').textContent = isF ? 'IIIB (họ f)' : String(el[7]);
    document.getElementById('el-c').textContent = CAT_VN[cat];
    var c = config(el[0]);
    shells = c.shells;
    document.getElementById('el-shells').textContent = shells.join(', ');
    document.getElementById('el-conf').textContent = c.text;
    document.getElementById('el-val').textContent = shells[shells.length - 1];
    if (!explored[z]) {
      explored[z] = true;
      LV.store.set('chem_explored', explored);
      LV.addXP(2, el[3]);
    }
    LV.track('element', { z: el[0], sym: el[1] });
    bohrDraw();
  }

  var bohrSize = 280;
  function fitBohr(){
    var cv = document.getElementById('bohr-canvas');
    var dpr = window.devicePixelRatio || 1;
    var w = Math.max(80, cv.parentElement.getBoundingClientRect().width - 46);
    bohrSize = Math.min(w, 300);
    cv.width = Math.round(bohrSize * dpr); cv.height = Math.round(bohrSize * dpr);
    cv.style.height = bohrSize + 'px';
    cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function bohrDraw(){
    var cv = document.getElementById('bohr-canvas'), ctx = cv.getContext('2d'), size = bohrSize;
    ctx.clearRect(0, 0, size, size);
    if (!shells.length) return;
    var cx = size / 2, cy = size / 2, maxR = size / 2 - 10, n = shells.length;
    ctx.strokeStyle = LV.css('--cv-grid2'); ctx.lineWidth = 1.2;
    for (var i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(cx, cy, 22 + (maxR - 22) * (i + 1) / n, 0, 7); ctx.stroke(); }
    var grad = ctx.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, 18);
    grad.addColorStop(0, '#ffe2a8'); grad.addColorStop(1, '#f08a3c');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, 16, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('+' + shells.reduce(function(a, b){ return a + b; }, 0), cx, cy + 4); ctx.textAlign = 'left';
    for (var s = 0; s < n; s++) {
      var rr = 22 + (maxR - 22) * (s + 1) / n, count = shells[s], speed = 0.5 / (s + 1);
      ctx.fillStyle = curColor;
      for (var k = 0; k < count; k++) {
        var ang = bohrAngle * speed + (k / count) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(cx + rr * Math.cos(ang), cy + rr * Math.sin(ang), count > 18 ? 2.2 : 3.4, 0, 7); ctx.fill();
      }
    }
  }

  var inited = false;
  function loopBohr(){
    if (LV.currentMod() === 'chemistry') { bohrAngle += 0.04; bohrDraw(); }
    requestAnimationFrame(loopBohr);
  }
  document.addEventListener('modshow', function(e){
    if (e.detail !== 'chemistry') return;
    fitBohr();
    if (!inited) { inited = true; select(8); requestAnimationFrame(loopBohr); } else bohrDraw();
  });
  document.addEventListener('lvresize', function(){ if (LV.currentMod() === 'chemistry') { fitBohr(); bohrDraw(); } });
})();
