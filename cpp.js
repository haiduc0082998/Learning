/* C++ – lập trình thi đấu. Tab “C++” (#cpp): danh sách bài, mỗi bài một trang riêng (#<id bài>).
   Bài 1: Cắt dây điện – đề theo ảnh chụp đề của học sinh; code của học sinh kèm nhận xét (đã kiểm tra với vét cạn).
   Bài người học tự thêm: ui/mine.js. */
(function(){
'use strict';
const C=window.CPP={};
C.bai=[{id:'cpp-cat-day-dien',t:'Cắt dây điện',tag:'Chặt nhị phân theo kết quả',buoi:'Buổi học trên lớp (slide “Cách 1: vét tuần tự”)',
 de:['Cho N đoạn dây điện, đoạn thứ i dài a[i]. Cần cắt để thu được K đoạn dây bằng nhau, độ dài là số nguyên. Không cần dùng hết các đoạn; mỗi đoạn sau khi cắt có thể còn thừa một phần.','Yêu cầu: tìm độ dài lớn nhất của mỗi đoạn dây có thể nhận được; nếu không có cách cắt thì in 0.'],
 io:{input:['Dòng 1: hai số nguyên N, K (1 ≤ N ≤ 10⁵; 1 ≤ K ≤ 10⁹).','N dòng tiếp theo: dòng thứ i là a[i] (1 ≤ a[i] ≤ 10⁹).'],output:'Một dòng duy nhất: độ dài lớn nhất có thể nhận được.',sub:['Subtask 1 (50% số điểm): N ≤ 1000, a[i] ≤ 1000.','Subtask 2 (50% số điểm): không có ràng buộc thêm.']},
 vd:{n:4,K:11,a:[802,743,547,539],kq:200,giai:'Độ dài 200: 802 → 4 đoạn, 743 → 3, 547 → 2, 539 → 2; tổng 4 + 3 + 2 + 2 = 11 đoạn (đủ). Độ dài 201: 3 + 3 + 2 + 2 = 10 đoạn (không đủ).'},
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
 ban:`#include <bits/stdc++.h>
using namespace std;

int n;
long long k, a[100005];

bool Check(long long x)
{
    long long count = 0;
    for (int i = 1; i <= n; i++)
    {
        count = count + a[i] / x;
    }
    if (count >= k)
    {
        return true;
    }
    return false;
}

int main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> k;
    long long sum = 0;
    for (int i = 1; i <= n; i++)
    {
        cin >> a[i];
        sum = sum + a[i];
    }
    long long res = 0; // res là biến lưu kết quả bài toán
    long long dau = 1, cuoi = sum / k;
    while (dau <= cuoi)
    {
        long long x = (dau + cuoi) / 2;
        if (Check(x))
        {
            res = x; // ghi nhận kết quả mỗi lần Check(x) = true
            dau = x + 1;
        }
        else
        {
            cuoi = x - 1;
        }
    }
    cout << res;
    return 0;
}`,
 banNX:[['✅ Đúng','Ra 200 với ví dụ; khớp với cách vét trên 2000 bộ dữ liệu ngẫu nhiên. Qua cả hai subtask.'],['✅ Cận trên cuoi = sum / k','Hợp lệ: K đoạn dài x cần tổng ≥ K·x. Không lấy min với max a[i] cũng không sao – Check tự trả false với x quá lớn, chỉ tốn thêm vài bước (log₂ thay đổi rất ít).'],['✅ Không tràn số','sum ≤ 10⁵ · 10⁹ = 10¹⁴ nằm gọn trong long long; dau + cuoi ≤ 2·10¹⁴ nên (dau + cuoi) / 2 an toàn. Nếu cận lên tới cỡ 10¹⁸ thì mới cần viết dau + (cuoi − dau) / 2.'],['✅ Trường hợp không cắt được','sum < k → cuoi = 0, vòng while không chạy, in res = 0 – đúng yêu cầu.'],['⏱ Độ phức tạp','O(N · log₂(sum/K)) ≤ 10⁵ × 47 ≈ 5·10⁶ phép tính – rất nhanh.'],['💡 Gọn hơn (tuỳ chọn)','Thân hàm Check có thể viết một dòng: return count >= k; Biến tên count trùng tên hàm std::count (do using namespace std) – vẫn biên dịch được vì biến cục bộ che tên hàm, nhưng nên đặt tên khác như cnt để tránh nhầm.']],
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
C.hl=hl;
const code=(s,id)=>`<div class="cppbox"><button type="button" class="btn sm ghost cppcopy" data-copy="${id}">Chép code</button><pre class="cppcode" id="${id}"><code>${hl(s)}</code></pre></div>`;
const S='.cppv';
document.head.insertAdjacentHTML('beforeend',`<style>
${S} .cppbox{position:relative;margin:10px 0}
${S} .cppcode,.minepre{background:#141a22;color:#e6edf3;border-radius:12px;padding:14px 16px;overflow:auto;font:14px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;margin:0;white-space:pre}
${S} .cppcode .kw,.minepre .kw{color:#ff7b72}${S} .cppcode .cm,.minepre .cm{color:#8b949e;font-style:italic;font-family:"Be Vietnam Pro",system-ui,sans-serif;font-size:13.5px}${S} .cppcode .nu,.minepre .nu{color:#79c0ff}${S} .cppcode .st,.minepre .st{color:#a5d6ff}
${S} .cppcopy{position:absolute;top:8px;right:8px;background:#ffffff1a;color:#e6edf3;border-color:#ffffff33}
${S} .cppsec{margin:26px 0 8px}${S} .cppsec h2{margin:0 0 6px;font-size:21px}
${S} .cppde{padding:12px 16px;border-radius:12px;background:var(--tint);border:1px solid var(--line)}
${S} .cppio{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}${S} .cppio pre{background:#141a22;color:#e6edf3;border-radius:12px;padding:10px 14px;margin:4px 0;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace}
${S} .cppsim label{display:inline-flex;flex-direction:column;font-size:13px;gap:2px;margin:0 10px 8px 0}
${S} .cppsim input{font:inherit;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
${S} .cppsim input.wide{min-width:min(420px,80vw)}
${S} .cpptbl{border-collapse:collapse;font-size:14px;margin-top:8px}${S} .cpptbl td,${S} .cpptbl th{border:1px solid var(--line);padding:4px 8px;text-align:right}
${S} .cpptbl .y{background:#2c9c6a22}${S} .cpptbl .n{background:#d0454522}
${S} .cppstrip{display:flex;flex-wrap:wrap;gap:2px;margin:8px 0}${S} .cppstrip i{width:14px;height:18px;border-radius:3px;background:#2c9c6a}${S} .cppstrip i.n{background:#d04545}${S} .cppstrip i.m{outline:2px solid var(--acc);outline-offset:1px}
${S} .cppres{margin-top:10px;padding:12px 14px;border-radius:12px;background:#2c9c6a14;border:1px solid #2c9c6a55}
${S} .cpploi{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}${S} .cpploi div{border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:14.5px}
${S} .cppcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin-top:10px}
${S} .cppcard{display:block;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:var(--soft)}${S} .cppcard:hover{border-color:var(--acc)}${S} .cppcard .k{font-size:12px;font-weight:700;color:var(--acc);text-transform:uppercase;letter-spacing:.05em}${S} .cppcard h3{margin:4px 0}
</style>`);
view.classList.add('cppv');
view.innerHTML=`<div class="vh"><h1>C++ · Lập trình thi đấu</h1><p>Mỗi bài một trang: đề, code mẫu có giải thích, code của bạn, chạy thử, lỗi hay gặp, tự kiểm tra. Bấm <b>+ Thêm bài</b> để tự thêm bài học, bài tập, đề hay ghi chú.</p></div>
<div style="margin:6px 0 14px"><button type="button" class="btn mineadd" data-mine-add="cpp"><b>+</b> Thêm bài</button></div>
<section class="cppsec"><h2>Bài trên lớp <small>${C.bai.length}</small></h2><div class="cppcards">${C.bai.map((b,i)=>`<a class="cppcard s" href="#${b.id}" data-cat="C++"><div class="k">Bài ${i+1} · ${esc(b.tag)}</div><h3>${esc(b.t)}</h3><small>${esc(b.buoi)}</small></a>`).join('')}</div></section>
<div class="mineslot"></div>`;

function page(b,bi){const id=b.id;const nav=[['de','Đề bài'],['c1','Cách 1: vét'],['c2','Cách 2: chặt nhị phân'],['ban','Code của bạn'],['sim','Chạy thử'],['full','Code mẫu'],['loi','Lỗi hay gặp'],['q','Tự kiểm tra']];
 return`<div class="view s detail cppv" id="${id}" data-tab="cpp" data-cat="C++ · ${esc(b.tag)}"><a class="back" href="#cpp">← C++</a>
<div class="dh"><div class="eyebrow">C++ · Bài ${bi+1} · ${esc(b.tag)}</div><h1>${esc(b.t)}</h1><div class="tags">${esc(b.buoi)}</div></div>
<nav class="nvnav">${nav.map(([k,t],i)=>`<a href="#${id}-${k}"><b>${i+1}</b>${t}</a>`).join('')}</nav>
<section class="cppsec s" id="${id}-de" data-cat="C++ · ${esc(b.tag)}"><h2>Đề bài</h2><div class="cppde">${b.de.map(x=>`<p>${esc(x)}</p>`).join('')}
<p><b>Input</b></p><ul>${b.io.input.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>Output:</b> ${esc(b.io.output)}</p>
<div class="cppio"><div><b>Sample input</b><pre>${b.vd.n} ${b.vd.K}\n${b.vd.a.join('\n')}</pre></div><div><b>Sample output</b><pre>${b.vd.kq}</pre></div></div>
<p><b>Giải thích:</b> ${esc(b.vd.giai)}</p><p><b>Ràng buộc</b></p><ul>${b.io.sub.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
<p class="note">Subtask 1: R ≤ 1000 nên cách 1 (vét) đủ nhanh để lấy 50%; subtask 2 cần cách 2.</p></section>
<section class="cppsec s" id="${id}-c1" data-cat="C++ · Vét tuần tự"><h2>${esc(b.c1.t)}</h2>${code(b.c1.code,id+'-code-1')}<ul>${b.c1.y.map(x=>`<li>${x}</li>`).join('')}</ul></section>
<section class="cppsec s" id="${id}-c2" data-cat="C++ · Chặt nhị phân"><h2>${esc(b.c2.t)}</h2>${code(b.c2.code,id+'-code-2')}<ul>${b.c2.y.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Mẫu chặt nhị phân theo kết quả</h3>${code(b.mau,id+'-code-mau')}</section>
<section class="cppsec s" id="${id}-ban" data-cat="C++ · Code của bạn"><h2>Code của bạn</h2>${code(b.ban,id+'-code-ban')}<h3>Nhận xét</h3><div class="cpploi">${b.banNX.map(([t,d])=>`<div><b>${esc(t)}</b><br>${esc(d)}</div>`).join('')}</div></section>
<section class="cppsec cppsim" id="${id}-sim"><h2>Chạy thử</h2><p class="note">Nhập dữ liệu, trang chạy cả hai cách và đếm số phép chia mỗi cách phải làm.</p>
<label>K<input id="cppK" type="number" min="1" value="${b.vd.K}"></label><label>Các độ dài a[i] (cách nhau bởi dấu cách hoặc xuống dòng)<input id="cppA" class="wide" value="${b.vd.a.join(' ')}"></label>
<div><button type="button" class="btn sm" id="cppgo">Chạy</button> <button type="button" class="btn sm ghost" id="cppex">Ví dụ nhỏ (5 9 12, K = 4)</button></div><div id="cppout"></div></section>
<section class="cppsec s" id="${id}-full" data-cat="C++ · Code mẫu"><h2>Code mẫu (có lấy min với max a[i])</h2>${code(b.full,id+'-code-full')}</section>
<section class="cppsec s" id="${id}-loi" data-cat="C++ · Lỗi hay gặp"><h2>Lỗi hay gặp</h2><div class="cpploi">${b.loi.map(([t,d])=>`<div><b>${esc(t)}</b><br>${esc(d)}</div>`).join('')}</div></section>
<section class="cppsec" id="${id}-q"><h2>Tự kiểm tra</h2>${b.q.map(([q,a],i)=>`<section class="cau"><div class="lbl2">Câu ${i+1}</div><p><b>${esc(q)}</b></p><textarea class="nvta" data-k="${id}-${i+1}" placeholder="Trả lời của bạn…">${esc(A[id+'-'+(i+1)]||'')}</textarea><details class="qz"><summary>Đáp án</summary><div class="dc"><p>${esc(a)}</p></div></details></section>`).join('')}
<label class="lbl2" style="display:block;margin-top:14px">Ghi chú / code của bạn</label><textarea class="nvta" data-k="${id}-note" style="font-family:ui-monospace,Menlo,Consolas,monospace" placeholder="Dán code bạn viết hoặc ghi chú trên lớp…">${esc(A[id+'-note']||'')}</textarea></section>
<div class="panel"><h2>Ảnh bài của bạn</h2><p class="note">Thêm ảnh slide, đề hay vở ghi. Ảnh chỉ lưu trên máy này.</p><div class="mine0"><button class="btn" type="button" data-add="${id}">Thêm ảnh</button><div class="thumbs" data-th="${id}"></div></div></div></div>`}
(document.querySelector('main')||view.parentElement).insertAdjacentHTML('beforeend',C.bai.map(page).join(''));

document.addEventListener('click',e=>{const c=e.target.closest('.cppv [data-copy]');if(!c)return;const el=document.getElementById(c.dataset.copy);const t=el.textContent;
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{c.textContent='Đã chép ✓'},()=>{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent='Đã chọn – bấm Ctrl+C'}).finally(()=>setTimeout(()=>c.textContent='Chép code',1600))});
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
