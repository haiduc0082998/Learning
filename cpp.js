/* C++ – lập trình thi đấu. Tab “C++” (#cpp).
   Bài 1: Chặt nhị phân theo kết quả – bài cắt đoạn (từ slide trên lớp: “Cách 1: vét tuần tự”).
   Đề bài được suy ra từ đoạn code trên slide; định dạng dữ liệu vào là giả định thường gặp, ghi rõ để người học đối chiếu với đề thật. */
(function(){
'use strict';
const C=window.CPP={};
C.bai=[{id:'cpp-cat-doan',t:'Cắt đoạn – chặt nhị phân theo kết quả',tag:'Chặt nhị phân · vét cạn',
 de:['Có n đoạn (gỗ, dây…), đoạn thứ i dài a[i]. Cần cắt ra ít nhất K đoạn có cùng độ dài x (x nguyên dương; phần thừa bỏ đi, không được nối các đoạn). Tìm x lớn nhất; nếu không cắt được thì in 0.',
     'Dữ liệu vào (giả định): dòng 1 gồm n và K; dòng 2 gồm n số a[1..n].'],
 vd:{n:4,K:11,a:[802,743,457,539],kq:200},
 c1:{t:'Cách 1: vét tuần tự (lấy từng x)',code:`bool check(long long x) {
    long long cnt = 0;
    for (int i = 1; i <= n; i++)
        cnt += a[i] / x;      // đoạn i cắt được a[i]/x đoạn (chia nguyên)
    return cnt >= K;          // đủ K đoạn thì x dùng được
}

// R = min(max a[i], tong / K)
long long res = 0;
for (long long x = 1; x <= R; x++)
    if (check(x)) res = x;    // x cuối cùng thỏa mãn là x lớn nhất
cout << res;`,
  y:['<b>bool</b>: hàm chỉ trả về đúng (true) hoặc sai (false) – trả lời câu hỏi “dài x thì có cắt đủ K đoạn không?”.','<b>long long</b>: độ dài và tổng có thể vượt 2·10⁹ (giới hạn của int), nên dùng số nguyên 64 bit.','<b>a[i] / x</b>: hai số nguyên chia nhau → chia nguyên, tự bỏ phần dư (đúng ý “phần thừa bỏ đi”).','<b>R = min(max a[i], tổng / K)</b>: x không thể dài hơn đoạn dài nhất; K đoạn dài x cần tổng ≥ K·x nên x ≤ tổng / K. Thử quá R là thừa.','<b>Độ phức tạp</b>: R lần gọi check, mỗi lần duyệt n đoạn → O(n·R). Với n = 10⁵, a[i] = 10⁹ là khoảng 10¹⁴ phép tính – quá chậm (máy chấm làm cỡ 10⁸ phép/giây).']},
 c2:{t:'Cách 2: chặt nhị phân theo kết quả',code:`long long lo = 1, hi = R, res = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (check(mid)) {
        res = mid;        // mid cắt được → ghi nhận
        lo = mid + 1;     // thử dài hơn
    } else {
        hi = mid - 1;     // mid quá dài → thử ngắn hơn
    }
}
cout << res;`,
  y:['<b>Tính đơn điệu</b>: x càng lớn thì cắt được càng ít đoạn. Nên dãy check(1), check(2), …, check(R) có dạng <i>đúng, đúng, …, đúng, sai, sai, …</i> – chỉ cần tìm chỗ chuyển từ đúng sang sai.','Mỗi bước loại bỏ một nửa khoảng [lo, hi] → khoảng log₂R ≈ 30 bước khi R = 10⁹.','<b>Độ phức tạp</b>: O(n·log R) ≈ 10⁵ × 30 = 3·10⁶ phép tính – chạy tức thì.','<b>mid = lo + (hi − lo) / 2</b>: cách viết an toàn, không tràn số khi lo, hi rất lớn.']},
 full:`#include <bits/stdc++.h>
using namespace std;

int n;
long long K, a[100005];

bool check(long long x) {
    long long cnt = 0;
    for (int i = 1; i <= n; i++) cnt += a[i] / x;
    return cnt >= K;
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n >> K;
    long long mx = 0, tong = 0;
    for (int i = 1; i <= n; i++) { cin >> a[i]; mx = max(mx, a[i]); tong += a[i]; }
    long long R = min(mx, tong / K);   // tong < K thì R = 0 → in 0

    long long lo = 1, hi = R, res = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (check(mid)) { res = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << res << "\\n";
}`,
 mau:`// Mẫu: tìm x LỚN NHẤT trong [L, R] mà ok(x) đúng
// (ok đúng ở đoạn đầu, sai ở đoạn sau)
long long lo = L, hi = R, res = L - 1;   // res = L - 1 nghĩa là "không có"
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { res = mid; lo = mid + 1; }
    else hi = mid - 1;
}
// Tìm x NHỎ NHẤT mà ok(x) đúng (ok sai ở đầu, đúng ở sau):
//   if (ok(mid)) { res = mid; hi = mid - 1; } else lo = mid + 1;`,
 loi:[['Dùng int cho cnt hoặc tổng','Tổng các a[i] có thể tới 10¹⁴ → tràn int, ra kết quả sai. Dùng long long.'],['Cho x chạy từ 0','check(0) chia cho 0 → chương trình lỗi. Luôn bắt đầu từ 1.'],['Quên trường hợp không cắt được','Tổng < K thì R = 0, vòng lặp không chạy, in res = 0. Đừng để lo = 1, hi = max a[i] mà quên kiểm tra.'],['Viết mid = (lo + hi) / 2 với số rất lớn','Có thể tràn khi lo + hi vượt giới hạn; viết lo + (hi − lo) / 2.'],['Vòng lặp vô hạn','Nếu viết lo = mid (thay vì mid + 1) với while (lo < hi) thì có thể kẹt mãi. Dùng đúng một mẫu và học thuộc.'],['Chặt nhị phân khi không đơn điệu','Chỉ dùng được khi điều kiện chuyển một lần từ đúng sang sai (hoặc ngược lại). Phải tự hỏi: x tăng thì kết quả có luôn “khó hơn” không?']],
 q:[['Với a = [5, 9, 12] và K = 4, check(4) trả về gì? Vì sao?','5/4 + 9/4 + 12/4 = 1 + 2 + 3 = 6 ≥ 4 → true.'],['Cũng dữ liệu trên, đáp án x lớn nhất là bao nhiêu?','x = 5: 1 + 1 + 2 = 4 ≥ 4 (được). x = 6: 0 + 1 + 2 = 3 < 4 (không được). Đáp án 5.'],['Vì sao không cần thử x lớn hơn tổng / K?','Cắt được K đoạn dài x thì tổng độ dài ít nhất là K·x, nên K·x ≤ tổng, tức x ≤ tổng / K.'],['Vì sao chặt nhị phân dùng được cho bài này?','Vì check đơn điệu: nếu cắt được đoạn dài x thì cũng cắt được đoạn dài x − 1 (mỗi a[i]/(x−1) ≥ a[i]/x). Dãy kết quả là đúng…đúng sai…sai.'],['n = 10⁵, a[i] ≤ 10⁹: mỗi cách cần khoảng bao nhiêu phép tính?','Cách 1: n·R ≈ 10⁵·10⁹ = 10¹⁴ (quá chậm). Cách 2: n·log₂R ≈ 10⁵·30 = 3·10⁶ (nhanh).']]}];
C.flash=[['Chặt nhị phân theo kết quả','Đoán đáp án x, viết hàm check(x) kiểm tra x có đạt không; nếu check đơn điệu thì chặt nhị phân trên x: O(n·log R).'],['Điều kiện để chặt nhị phân','Kết quả check đơn điệu: đúng…đúng sai…sai (hoặc sai…sai đúng…đúng).'],['Vét tuần tự','Thử lần lượt mọi x từ 1 đến R: dễ viết, O(n·R), chỉ dùng khi R nhỏ.'],['Cận trên R (bài cắt đoạn)','R = min(max a[i], tổng / K).'],['mid an toàn','mid = lo + (hi − lo) / 2 – không tràn số.'],['Tìm x lớn nhất','check(mid) đúng → res = mid, lo = mid + 1; sai → hi = mid − 1.'],['Tìm x nhỏ nhất','check(mid) đúng → res = mid, hi = mid − 1; sai → lo = mid + 1.'],['long long','Số nguyên 64 bit, tới khoảng 9,2·10¹⁸; int chỉ tới khoảng 2,1·10⁹.'],['Ước lượng thời gian','Máy chấm chạy khoảng 10⁸ phép tính mỗi giây.']];
(window.GHI_NHO=window.GHI_NHO||[]).push({mon:'C++',nhom:'Chặt nhị phân theo kết quả',the:C.flash});
window.CPP_N=C.bai.length;

/* ---------- hiển thị ---------- */
const $=(s,r=document)=>r.querySelector(s);
const view=$('#cpp');if(!view)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let A={};try{A=JSON.parse(localStorage.getItem('tlht-nvans')||'{}')}catch(e){}
const KW=/^(?:bool|int|long|double|char|void|auto|const|return|for|while|if|else|break|continue|using|namespace|true|false|include|main)$/;
function hl(src){let o='',m;const re=/(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|(#\s*include\s*<[^>]*>)|([A-Za-z_]\w*)|(\d+)|([\s\S])/g;
 while((m=re.exec(src))){if(m[1])o+=`<span class="cm">${esc(m[1])}</span>`;else if(m[2])o+=`<span class="st">${esc(m[2])}</span>`;else if(m[3])o+=`<span class="kw">${esc(m[3])}</span>`;else if(m[4])o+=KW.test(m[4])?`<span class="kw">${m[4]}</span>`:esc(m[4]);else if(m[5])o+=`<span class="nu">${m[5]}</span>`;else o+=esc(m[6])}return o}
const code=(s,id)=>`<div class="cppbox"><button type="button" class="btn sm ghost cppcopy" data-copy="${id}">Chép code</button><pre class="cppcode" id="${id}"><code>${hl(s)}</code></pre></div>`;
const css=`<style>
#cpp .cppbox{position:relative;margin:10px 0}
#cpp .cppcode{background:#141a22;color:#e6edf3;border-radius:12px;padding:14px 16px;overflow:auto;font:14px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;margin:0;white-space:pre}
#cpp .cppcode .kw{color:#ff7b72}#cpp .cppcode .cm{color:#8b949e;font-style:italic;font-family:"Be Vietnam Pro",system-ui,sans-serif;font-size:13.5px}#cpp .cppcode .nu{color:#79c0ff}#cpp .cppcode .st{color:#a5d6ff}
#cpp .cppcopy{position:absolute;top:8px;right:8px;background:#ffffff1a;color:#e6edf3;border-color:#ffffff33}
#cpp .cppsec{margin:26px 0 8px}#cpp .cppsec h2{margin:0 0 6px;font-size:21px}
#cpp .cppde{padding:12px 16px;border-radius:12px;background:var(--tint);border:1px solid var(--line)}
#cpp .cppsim label{display:inline-flex;flex-direction:column;font-size:13px;gap:2px;margin:0 10px 8px 0}
#cpp .cppsim input{font:inherit;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
#cpp .cppsim input.wide{min-width:min(420px,80vw)}
#cpp .cpptbl{border-collapse:collapse;font-size:14px;margin-top:8px}#cpp .cpptbl td,#cpp .cpptbl th{border:1px solid var(--line);padding:4px 8px;text-align:right}
#cpp .cpptbl .y{background:#2c9c6a22}#cpp .cpptbl .n{background:#d0454522}
#cpp .cppstrip{display:flex;flex-wrap:wrap;gap:2px;margin:8px 0}#cpp .cppstrip i{width:14px;height:18px;border-radius:3px;background:#2c9c6a}#cpp .cppstrip i.n{background:#d04545}#cpp .cppstrip i.m{outline:2px solid var(--acc);outline-offset:1px}
#cpp .cppres{margin-top:10px;padding:12px 14px;border-radius:12px;background:#2c9c6a14;border:1px solid #2c9c6a55}
#cpp .cpploi{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}#cpp .cpploi div{border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:14.5px}
</style>`;
const b=C.bai[0];
view.innerHTML=css+`<div class="vh"><h1>C++ · Lập trình thi đấu</h1><p>Bài giảng trên lớp: đề bài, code mẫu có giải thích, mô phỏng chạy thử, lỗi hay gặp và câu hỏi tự kiểm tra.</p></div>
<nav class="nvnav"><a href="#cpp-de"><b>1</b>Đề bài</a><a href="#cpp-c1"><b>2</b>Cách 1: vét</a><a href="#cpp-c2"><b>3</b>Cách 2: chặt nhị phân</a><a href="#cpp-sim"><b>4</b>Chạy thử</a><a href="#cpp-full"><b>5</b>Code nộp bài</a><a href="#cpp-loi"><b>6</b>Lỗi hay gặp</a><a href="#cpp-q"><b>7</b>Tự kiểm tra</a></nav>
<section class="cppsec s" id="cpp-de" data-cat="C++ · ${esc(b.tag)}"><div class="eyebrow">Bài 1 · ${esc(b.tag)}</div><h2>${esc(b.t)}</h2><div class="cppde">${b.de.map(x=>`<p>${esc(x)}</p>`).join('')}<p><b>Ví dụ:</b> n = ${b.vd.n}, K = ${b.vd.K}, a = [${b.vd.a.join(', ')}] → <b>${b.vd.kq}</b> (802/200 + 743/200 + 457/200 + 539/200 = 4 + 3 + 2 + 2 = 11 đoạn).</p></div><p class="note">Đề bài suy ra từ code trên slide; dòng dữ liệu vào là giả định thường gặp – đối chiếu với đề cô giao.</p></section>
<section class="cppsec s" id="cpp-c1" data-cat="C++ · Vét tuần tự"><h2>${esc(b.c1.t)}</h2>${code(b.c1.code,'cpp-code-1')}<ul>${b.c1.y.map(x=>`<li>${x}</li>`).join('')}</ul></section>
<section class="cppsec s" id="cpp-c2" data-cat="C++ · Chặt nhị phân"><h2>${esc(b.c2.t)}</h2>${code(b.c2.code,'cpp-code-2')}<ul>${b.c2.y.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Mẫu chặt nhị phân theo kết quả</h3>${code(b.mau,'cpp-code-mau')}</section>
<section class="cppsec cppsim" id="cpp-sim"><h2>Chạy thử</h2><p class="note">Nhập dữ liệu, trang chạy cả hai cách và đếm số phép chia mỗi cách phải làm.</p>
<label>K<input id="cppK" type="number" min="1" value="${b.vd.K}"></label><label>Các độ dài a[i] (cách nhau bởi dấu cách)<input id="cppA" class="wide" value="${b.vd.a.join(' ')}"></label>
<div><button type="button" class="btn sm" id="cppgo">Chạy</button> <button type="button" class="btn sm ghost" id="cppex">Ví dụ nhỏ (5 9 12, K = 4)</button></div><div id="cppout"></div></section>
<section class="cppsec s" id="cpp-full" data-cat="C++ · Code nộp bài"><h2>Code nộp bài hoàn chỉnh</h2>${code(b.full,'cpp-code-full')}</section>
<section class="cppsec s" id="cpp-loi" data-cat="C++ · Lỗi hay gặp"><h2>Lỗi hay gặp</h2><div class="cpploi">${b.loi.map(([t,d])=>`<div><b>${esc(t)}</b><br>${esc(d)}</div>`).join('')}</div></section>
<section class="cppsec" id="cpp-q"><h2>Tự kiểm tra</h2>${b.q.map(([q,a],i)=>`<section class="cau"><div class="lbl2">Câu ${i+1}</div><p><b>${esc(q)}</b></p><textarea class="nvta" data-k="cpp-cat-doan-${i+1}" placeholder="Trả lời của bạn…">${esc(A['cpp-cat-doan-'+(i+1)]||'')}</textarea><details class="qz"><summary>Đáp án</summary><div class="dc"><p>${esc(a)}</p></div></details></section>`).join('')}
<label class="lbl2" style="display:block;margin-top:14px">Ghi chú / code của bạn</label><textarea class="nvta" data-k="cpp-cat-doan-note" style="font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="Dán code bạn viết hoặc ghi chú trên lớp…">${esc(A['cpp-cat-doan-note']||'')}</textarea></section>
<div class="panel"><h2>Ảnh bài của bạn</h2><p class="note">Thêm ảnh slide, bảng hay vở ghi. Ảnh chỉ lưu trên máy này.</p><div class="mine0"><button class="btn" type="button" data-add="cpp-cat-doan">Thêm ảnh</button><div class="thumbs" data-th="cpp-cat-doan"></div></div></div>`;

view.addEventListener('click',e=>{const c=e.target.closest('[data-copy]');if(!c)return;const t=$('#'+c.dataset.copy).textContent;
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{c.textContent='Đã chép ✓'},()=>{const r=document.createRange();r.selectNodeContents($('#'+c.dataset.copy));const s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent='Đã chọn – bấm Ctrl+C'}).finally(()=>setTimeout(()=>c.textContent='Chép code',1600))});

function run(K,a){const n=a.length;if(!n||!(K>=1))return'<p class="note">Cần ít nhất một độ dài và K ≥ 1.</p>';
 const mx=Math.max(...a),tong=a.reduce((s,x)=>s+x,0),R=Math.min(mx,Math.floor(tong/K));let ops1=0,ops2=0;
 const chk=(x,cnt)=>{let c=0;for(const v of a)c+=Math.floor(v/x);cnt&&cnt(n);return c};
 let res1=0;const LIM=2e7;let brute=R*n<=LIM;const T=[];
 if(brute)for(let x=1;x<=R;x++){const c=chk(x,k=>ops1+=k);if(c>=K)res1=x;if(R<=60||x<=20||x>=R-5)T.push([x,c])}
 let lo=1,hi=R,res=0;const steps=[];while(lo<=hi){const mid=lo+Math.floor((hi-lo)/2);const c=chk(mid,k=>ops2+=k);steps.push([lo,hi,mid,c,c>=K]);if(c>=K){res=mid;lo=mid+1}else hi=mid-1}
 const strip=R>0&&R<=80?`<div class="cppstrip" title="xanh = check đúng, đỏ = sai">${Array.from({length:R},(_,i)=>`<i class="${chk(i+1)>=K?'':'n'}${i+1===res?' m':''}" title="x = ${i+1}"></i>`).join('')}</div><p class="note">Mỗi ô là một x từ 1 đến ${R}: xanh = cắt đủ, đỏ = không đủ; ô viền vàng là đáp án. Thấy rõ dạng “đúng…đúng sai…sai”.</p>`:'';
 return`<div class="cppres"><b>Đáp án: x = ${res}</b>${R===0?' (tổng độ dài nhỏ hơn K nên không cắt được)':''}<br>n = ${n}, max a[i] = ${mx}, tổng = ${tong} → R = min(${mx}, ${tong}/${K}) = ${R}.<br>
 <b>Cách 1</b> (vét): ${brute?`${R} lần check × ${n} = <b>${ops1.toLocaleString('vi')}</b> phép chia, ra ${res1}.`:`cần ${R.toLocaleString('vi')} × ${n} ≈ <b>${(R*n).toExponential(1)}</b> phép chia – quá nhiều, trang không chạy.`}<br>
 <b>Cách 2</b> (chặt nhị phân): ${steps.length} lần check × ${n} = <b>${ops2.toLocaleString('vi')}</b> phép chia.</div>${strip}
 <h3>Các bước chặt nhị phân</h3><div class="scroll"><table class="cpptbl"><thead><tr><th>Bước</th><th>lo</th><th>hi</th><th>mid</th><th>số đoạn</th><th>check</th></tr></thead><tbody>${steps.map((s,i)=>`<tr class="${s[4]?'y':'n'}"><td>${i+1}</td><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3]}</td><td>${s[4]?'đúng → lo = mid + 1':'sai → hi = mid − 1'}</td></tr>`).join('')}</tbody></table></div>
 ${T.length&&brute?`<details class="qz"><summary>Bảng vét tuần tự (cách 1)</summary><div class="dc scroll"><table class="cpptbl"><thead><tr><th>x</th><th>số đoạn</th><th>check</th></tr></thead><tbody>${T.map(([x,c])=>`<tr class="${c>=K?'y':'n'}"><td>${x}</td><td>${c}</td><td>${c>=K?'đúng':'sai'}</td></tr>`).join('')}</tbody></table>${R>60?'<p class="note">Chỉ hiện 20 dòng đầu và 6 dòng cuối.</p>':''}</div></details>`:''}`}
const go=()=>{const K=Math.floor(+$('#cppK').value);const a=($('#cppA').value.match(/\d+/g)||[]).slice(0,2000).map(Number).filter(x=>x>0&&x<=1e12);$('#cppout').innerHTML=run(K,a)};
$('#cppgo').addEventListener('click',go);$('#cppex').addEventListener('click',()=>{$('#cppK').value=4;$('#cppA').value='5 9 12';go()});
window.CPP_run=run;
})();
