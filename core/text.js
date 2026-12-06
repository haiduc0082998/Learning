/* Learning 2.0 – chuẩn hóa văn bản tiếng Việt cho tìm kiếm (không đổi văn bản hiển thị). */
(function(g){'use strict';
const fold=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const normalize=s=>fold(s).replace(/[^a-z0-9]+/g,' ').trim();
const includes=(hay,needle)=>{const n=normalize(needle);return !!n&&normalize(hay).includes(n)};
g.L2Text={fold,normalize,includes};
})(globalThis);
