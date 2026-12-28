/* Sổ ôn tập: bỏ phần dành cho trẻ em (Cambridge Starters · Movers · Flyers, từ vựng Tiểu học).
   Nạp ngay sau language-data.js và sau vocab-data2.js. */
(function(){
  var L = window.LV_LANG;
  if (L) ['starters', 'movers', 'flyers'].forEach(function(k){ delete L[k]; });
  if (Array.isArray(window.LV_COURSES_EXTRA)) window.LV_COURSES_EXTRA = window.LV_COURSES_EXTRA.filter(function(c){ return c && c.cat !== 'tieuhoc'; });
})();
