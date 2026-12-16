/* Tối ưu điện thoại (≤ 720 px) cho mọi trang – nạp sau cùng.
   – Thanh trên gọn: một hàng “Sổ ôn tập” + ô tìm; tự ẩn khi cuộn xuống, hiện lại khi cuộn lên (giành chỗ cho nội dung).
   – Nút 💬 / ⋯ tránh che chữ: lùi xuống khi đang cuộn xuống, tôn trọng vùng an toàn (tai thỏ, thanh home).
   – Chữ căn đều (justify) → căn trái (khỏi hở chữ trên màn hẹp); bảng rộng tự có thanh cuộn ngang riêng; ảnh/khung co theo màn hình.
   – Ô nhập ≥ 16 px (iPhone không tự phóng to), vùng bấm ≥ 40 px, bỏ trễ chạm 300 ms. */
(function(){'use strict';
const MQ=matchMedia('(max-width:720px)');
document.head.insertAdjacentHTML('beforeend',`<style id="l2mobile">
a,button,summary,label,select,input[type=checkbox],input[type=radio]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
img,video,iframe{max-width:100%}img{height:auto}
@media(max-width:720px){
 html{scroll-padding-top:64px}
 body{overflow-wrap:break-word}
 .top{transition:transform .22s ease}
 body.l2hd .top{transform:translateY(-100%)}
 .top .r1{flex-wrap:nowrap!important;gap:10px!important;padding-right:40px}
 .top .brand{font-size:16.5px;flex:none;max-width:none!important;padding-right:0!important;line-height:40px}
 .top .brand span{display:none}
 .top .sf{flex:1 1 auto!important;flex-basis:auto!important;max-width:none!important;margin:0!important;min-width:0}
 .top .sf input{min-height:40px!important;padding-top:7px!important;padding-bottom:7px!important;font-size:16px!important}
 .top .accchip{width:34px!important;height:34px!important;top:3px!important}
 .tabs{margin-top:4px!important}
 .tabs a{padding:8px 12px 10px!important;font-size:14.5px!important}
 main{padding-top:18px!important;padding-bottom:calc(96px + env(safe-area-inset-bottom))!important}
 #aibtn{width:46px!important;height:46px!important;font-size:21px!important;right:12px!important;bottom:calc(12px + env(safe-area-inset-bottom))!important;transition:transform .22s ease,opacity .22s}
 #aimore{width:30px!important;height:30px!important;right:20px!important;bottom:calc(66px + env(safe-area-inset-bottom))!important;transition:transform .22s ease,opacity .22s}
 body.l2hd #aibtn,body.l2hd #aimore{transform:translateY(130px);opacity:0;pointer-events:none}
 #aipanel{right:8px!important;left:8px!important;width:auto!important;bottom:calc(66px + env(safe-area-inset-bottom))!important;max-height:calc(100dvh - 90px)!important}
 input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea{font-size:16px!important;max-width:100%}
 .view select{max-width:100%;min-width:0}
 .view button:not(.ojcp):not(.nhopt):not(.bnopt),.view summary{min-height:40px}
 .view a.btn,.view .btn{min-height:40px}
 pre{max-width:100%;overflow-x:auto}
 .l2tbl{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%;margin:8px 0}
 .l2tbl>table{margin:0}
 .lbl2{font-size:12.5px!important}
 .ojbar .ojin,#ojq{flex:1 1 100%}
 .ojed{min-height:240px!important;font-size:14px!important}
 .ojcp{min-height:30px;padding:2px 9px!important}
 h1{overflow-wrap:break-word;hyphens:auto}
 .vh h1{font-size:clamp(24px,7.2vw,30px)}
 .l2just{text-align:left!important}
 .ot-pass{padding:10px 12px!important}
 .olgrid+*{margin-top:18px!important}
 .nhrow summary .k,.nhrow summary{white-space:normal!important;overflow-wrap:anywhere}
 .l2tight{padding-left:12px!important;padding-right:12px!important}
}
@media(max-width:380px){.top .brand{font-size:15.5px}}
</style>`);
/* thanh trên + nút nổi tự ẩn khi cuộn xuống */
let lastY=scrollY,tick=false,lastIn=0;
/* chỉ ẩn khi chính người dùng cuộn (trình duyệt tự nhảy tới #mục lúc tải trang không tính) */
['touchstart','touchmove','wheel','keydown','pointerdown'].forEach(ev=>addEventListener(ev,()=>{lastIn=Date.now()},{passive:true,capture:true}));
const busy=()=>{const a=document.activeElement;return(a&&a.id==='q')||document.querySelector('#khmenu:not([hidden]).on,.khmenu.open,#aipanel[style*="flex"]')};
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const y=scrollY;if(!MQ.matches||busy()){document.body.classList.remove('l2hd');lastY=y;return}
 if(y>lastY+8&&y>140&&Date.now()-lastIn<1500)document.body.classList.add('l2hd');else if(y<lastY-8||y<60)document.body.classList.remove('l2hd');lastY=y})},{passive:true});
addEventListener('hashchange',()=>document.body.classList.remove('l2hd'));
/* sửa từng trang khi mở: bảng rộng có cuộn ngang riêng, chữ căn đều → căn trái */
function fix(v){if(!v||!MQ.matches)return;
 v.querySelectorAll('table').forEach(t=>{if(t.closest('.l2tbl,.ojwrap,.bntbl,[style*="overflow"]'))return;const p=t.parentElement;if(!p||getComputedStyle(p).overflowX!=='visible')return;
  if(t.scrollWidth>p.clientWidth+2||t.getBoundingClientRect().right>innerWidth+1){const w=document.createElement('div');w.className='l2tbl';p.insertBefore(w,t);w.appendChild(t)}});
 // hộp lồng trong hộp: bớt lề trong để cột chữ không quá hẹp
 v.querySelectorAll('div,section,details,article,form').forEach(e=>{if(e.classList.contains('l2tight'))return;const c=getComputedStyle(e);if(parseFloat(c.paddingLeft)<15)return;
  const boxed=x=>{const k=getComputedStyle(x);return parseFloat(k.borderLeftWidth)>0||(k.backgroundColor!=='rgba(0, 0, 0, 0)'&&k.backgroundColor!=='transparent')};if(!boxed(e))return;
  if(parseFloat(c.paddingLeft)>=17){e.classList.add('l2tight');return}
  let a=e.parentElement;while(a&&a!==v){const k=getComputedStyle(a);if(parseFloat(k.paddingLeft)>=12&&boxed(a)){e.classList.add('l2tight');break}a=a.parentElement}});
 v.querySelectorAll('p,div,li,td,blockquote,section').forEach(e=>{if(e.classList.contains('l2just'))return;if(getComputedStyle(e).textAlign==='justify')e.classList.add('l2just')})}
const run=()=>requestAnimationFrame(()=>fix(document.querySelector('.view.on')));
addEventListener('hashchange',()=>setTimeout(run,60));document.addEventListener('DOMContentLoaded',()=>setTimeout(run,300));addEventListener('load',()=>setTimeout(run,300));
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open)fix(e.target)},true);
MQ.addEventListener&&MQ.addEventListener('change',run);
const ph=()=>{const q=document.getElementById('q');if(!q)return;q.dataset.ph=q.dataset.ph||q.placeholder;q.placeholder=MQ.matches?'Tìm bài, đề, công thức…':q.dataset.ph};document.addEventListener('DOMContentLoaded',ph);MQ.addEventListener&&MQ.addEventListener('change',ph);
window.L2Mobile={fix};
})();
