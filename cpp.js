/* C++ – lập trình thi đấu. Tab “C++” (#cpp): danh sách bài, mỗi bài một trang riêng (#<id bài>).
   Bài 1: Cắt dây điện – đề theo ảnh chụp đề của học sinh; code của học sinh kèm nhận xét (đã kiểm tra với vét cạn).
   Bài người học tự thêm: ui/mine.js. */
(function(){
'use strict';
const C=window.CPP={};
C.bai=[{id:'cpp-cat-day-dien',t:'Cắt dây điện',tag:'Chặt nhị phân theo kết quả',buoi:'Buổi học trên lớp (slide “Cách 1: vét tuần tự”)',
 de:['Cho N đoạn dây điện, đoạn thứ i dài a[i]. Cần cắt để thu được K đoạn dây bằng nhau, độ dài là số nguyên. Không cần dùng hết các đoạn; mỗi đoạn sau khi cắt có thể còn thừa một phần.','Yêu cầu: tìm độ dài lớn nhất của mỗi đoạn dây có thể nhận được; nếu không có cách cắt thì in 0.'],
 io:{input:['Dòng 1: hai số nguyên N, K (1 ≤ N ≤ 10⁵; 1 ≤ K ≤ 10⁹).','N dòng tiếp theo: dòng thứ i là a[i] (1 ≤ a[i] ≤ 10⁹).'],output:'Một dòng duy nhất: độ dài lớn nhất có thể nhận được.',sub:['Subtask 1 (50% số điểm): N ≤ 1000, a[i] ≤ 1000.','Subtask 2 (50% số điểm): không có ràng buộc thêm.']},
 sin:'4 11\n802\n743\n547\n539',sout:'200',note1:'Subtask 1: R ≤ 1000 nên cách 1 (vét) đủ nhanh để lấy 50%; subtask 2 cần cách 2.',fullT:'Code mẫu (có lấy min với max a[i])',mauT:'Mẫu chặt nhị phân theo kết quả',
 sim:{run:'cut',kL:'K',aL:'Các độ dài a[i] (cách nhau bởi dấu cách hoặc xuống dòng)',K:11,A:'802 743 547 539',exL:'Ví dụ nhỏ (5 9 12, K = 4)',exK:4,exA:'5 9 12',desc:'Nhập dữ liệu, trang chạy cả hai cách và đếm số phép chia mỗi cách phải làm.'},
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
 q:[['Với a = [5, 9, 12] và K = 4, check(4) trả về gì? Vì sao?','5/4 + 9/4 + 12/4 = 1 + 2 + 3 = 6 ≥ 4 → true.'],['Cũng dữ liệu trên, đáp án x lớn nhất là bao nhiêu?','x = 5: 1 + 1 + 2 = 4 ≥ 4 (được). x = 6: 0 + 1 + 2 = 3 < 4 (không được). Đáp án 5.'],['Vì sao không cần thử x lớn hơn tổng / K?','Cắt được K đoạn dài x thì tổng độ dài ít nhất là K·x, nên K·x ≤ tổng, tức x ≤ tổng / K.'],['Vì sao chặt nhị phân dùng được cho bài này?','Vì check đơn điệu: nếu cắt được đoạn dài x thì cũng cắt được đoạn dài x − 1 (mỗi a[i]/(x−1) ≥ a[i]/x). Dãy kết quả là đúng…đúng sai…sai.'],['n = 10⁵, a[i] ≤ 10⁹: mỗi cách cần khoảng bao nhiêu phép tính?','Cách 1: n·R ≈ 10⁵·10⁹ = 10¹⁴ (quá chậm). Cách 2: n·log₂R ≈ 10⁵·30 = 3·10⁶ (nhanh).']]},{id:'cpp-xep-trung',t:'Xếp trứng',tag:'Chặt nhị phân – tìm nhỏ nhất',buoi:'Bài luyện tập: chia dãy liên tiếp vào M thùng',
 de:['Có N quả trứng đi trên dây chuyền theo thứ tự, quả thứ i có thể tích a[i]. Cuối dây chuyền có sẵn M thùng, mỗi thùng sức chứa K. Thùng đang mở nhận lần lượt từng quả theo đúng thứ tự; khi quả tiếp theo làm tổng thể tích vượt quá K thì chuyển sang thùng mới.','Yêu cầu: tìm sức chứa K nhỏ nhất để M thùng chứa hết trứng theo quy trình trên.'],
 io:{input:['Dòng 1: hai số nguyên N, M (1 ≤ N, M ≤ 10⁶).','N dòng tiếp theo: dòng thứ i là a[i] (1 ≤ a[i] ≤ 10⁶).'],output:'Một số nguyên: sức chứa K nhỏ nhất.',sub:['Subtask 1 (50% số điểm): N, M ≤ 1000, a[i] ≤ 100.','Subtask 2 (50% số điểm): không có ràng buộc thêm.']},
 sin:'5 3\n6\n5\n4\n8\n9',sout:'12',note1:'Subtask 1: tổng ≤ 10⁵ nên vét K từ max a[i] trở lên vẫn kịp; subtask 2 (tổng tới 10¹²) cần chặt nhị phân.',fullT:'Code mẫu',mauT:'Mẫu: tìm x NHỎ NHẤT mà ok(x) đúng',
 sim:{run:'egg',kL:'M (số thùng)',aL:'Thể tích các quả a[i] theo thứ tự (cách nhau bởi dấu cách hoặc xuống dòng)',K:3,A:'6 5 4 8 9',exL:'Ví dụ khác (7 2 5 10 8, M = 2)',exK:2,exA:'7 2 5 10 8',desc:'Nhập dữ liệu, trang tìm K nhỏ nhất, vẽ cách xếp vào thùng với K và K − 1, và đếm số phép tính mỗi cách.'},
 vd:{giai:'K = 12: thùng 1 nhận 6, 5 (tổng 11; thêm 4 thành 15 > 12); thùng 2 nhận 4, 8 (tổng 12); thùng 3 nhận 9 → đúng 3 thùng. K = 11: (6, 5), (4), (8), (9) → cần 4 thùng, không đủ.'},
 c1:{t:'Cách 1: vét tuần tự (thử K từ nhỏ lên)',code:`bool check(long long K) {
    int cnt = 1;            // đang dùng thùng thứ nhất
    long long cur = 0;      // tổng thể tích trong thùng hiện tại
    for (int i = 1; i <= n; i++) {
        if (cur + a[i] > K) { cnt++; cur = a[i]; }  // không vừa → mở thùng mới
        else cur += a[i];
    }
    return cnt <= m;        // dùng không quá M thùng thì K được
}

// K ít nhất phải bằng quả to nhất, nhiều nhất bằng tổng
for (long long K = mx; K <= tong; K++)
    if (check(K)) { cout << K; return 0; }   // K đầu tiên thỏa mãn là nhỏ nhất`,
  y:['<b>check(K)</b> mô phỏng đúng quy trình đề bài: xếp lần lượt, quả nào không vừa thì sang thùng mới; đếm số thùng phải dùng.','<b>cnt bắt đầu từ 1</b> vì quả đầu tiên đã nằm trong thùng thứ nhất.','<b>Bắt đầu từ K = max a[i]</b>: thùng nhỏ hơn quả to nhất thì không chứa nổi quả đó. Kết thúc ở <b>tổng</b>: K = tổng thì một thùng chứa hết, luôn được.','Lần này cần K <b>nhỏ nhất</b> nên duyệt từ nhỏ lên và dừng ngay ở K đầu tiên thỏa mãn.','<b>Độ phức tạp</b>: O(N · (tổng − max)). Subtask 1: tổng ≤ 10⁵ → chạy được; subtask 2: tổng tới 10¹² → quá chậm.']},
 c2:{t:'Cách 2: chặt nhị phân – tìm K nhỏ nhất',code:`long long dau = mx, cuoi = tong, res = tong;
while (dau <= cuoi) {
    long long K = dau + (cuoi - dau) / 2;
    if (check(K)) {
        res = K;          // K đủ → ghi nhận
        cuoi = K - 1;     // thử thùng nhỏ hơn
    } else {
        dau = K + 1;      // K thiếu → cần thùng lớn hơn
    }
}
cout << res;`,
  y:['<b>Tính đơn điệu</b>: K càng lớn thì càng cần ít thùng. Dãy check(max), check(max+1), …, check(tổng) có dạng <i>sai, …, sai, đúng, …, đúng</i> – ngược với bài Cắt dây điện.','Vì tìm <b>nhỏ nhất</b>: check đúng thì ghi nhận rồi <b>thu cuoi</b> về bên trái; sai thì đẩy dau sang phải.','<b>Độ phức tạp</b>: O(N · log₂(tổng)) ≈ 10⁶ × 40 = 4·10⁷ – chạy kịp.','Bài này còn gọi là dạng “chia dãy thành M đoạn liên tiếp sao cho tổng lớn nhất của một đoạn là nhỏ nhất”.']},
 full:`#include <bits/stdc++.h>
using namespace std;

int n, m;
long long a[1000005];

bool check(long long K) {
    int cnt = 1;
    long long cur = 0;
    for (int i = 1; i <= n; i++) {
        if (a[i] > K) return false;        // phòng khi K nhỏ hơn quả to nhất
        if (cur + a[i] > K) { cnt++; cur = a[i]; }
        else cur += a[i];
        if (cnt > m) return false;         // đã quá M thùng thì dừng sớm
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n >> m;
    long long mx = 0, tong = 0;
    for (int i = 1; i <= n; i++) { cin >> a[i]; mx = max(mx, a[i]); tong += a[i]; }

    long long dau = mx, cuoi = tong, res = tong;
    while (dau <= cuoi) {
        long long K = dau + (cuoi - dau) / 2;
        if (check(K)) { res = K; cuoi = K - 1; }
        else dau = K + 1;
    }
    cout << res << "\\n";
}`,
 ban:`#include <bits/stdc++.h>
using namespace std;

int n, m;
long long a[1000005];

bool Check(long long x)
{
    int count = 1;
    long long cur = 0;
    for (int i = 1; i <= n; i++)
    {
        if (cur + a[i] > x)
        {
            count = count + 1;
            cur = a[i];
        }
        else
        {
            cur = cur + a[i];
        }
    }
    if (count <= m)
    {
        return true;
    }
    return false;
}

int main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> m;
    long long sum = 0, mx = 0;
    for (int i = 1; i <= n; i++)
    {
        cin >> a[i];
        sum = sum + a[i];
        mx = max(mx, a[i]);
    }
    long long res = sum; // res là biến lưu kết quả bài toán
    long long dau = mx, cuoi = sum;
    while (dau <= cuoi)
    {
        long long x = (dau + cuoi) / 2;
        if (Check(x))
        {
            res = x; // ghi nhận kết quả mỗi lần Check(x) = true
            cuoi = x - 1;
        }
        else
        {
            dau = x + 1;
        }
    }
    cout << res;
    return 0;
}`,
 banNX:[['✅ Đúng','Ra 12 với ví dụ; khớp với cách vét trên 2000 bộ dữ liệu ngẫu nhiên. N = 10⁶ quả chạy khoảng 0,1 giây.'],['✅ Khoảng tìm [mx, sum]','Chọn dau = mx rất quan trọng: nhờ vậy Check không bao giờ gặp quả to hơn thùng. Nếu để dau = 1, Check sẽ đếm sai (đặt quả quá to vào thùng mới như thể vừa).'],['✅ Đúng hướng tìm nhỏ nhất','Check đúng → res = x, cuoi = x − 1. Khởi tạo res = sum cũng an toàn vì K = tổng luôn được.'],['✅ Kiểu dữ liệu','sum ≤ 10⁶ · 10⁶ = 10¹² → long long; count ≤ N ≤ 10⁶ → int đủ. Mảng 10⁶ long long (8 MB) khai báo toàn cục là đúng – khai báo trong main dễ tràn bộ nhớ ngăn xếp.'],['💡 Nhanh hơn một chút (tuỳ chọn)','Trong vòng for có thể dừng sớm khi count > m (return false) – không cần đi hết dãy.'],['💡 Đặt tên','Như bài trước: count trùng tên std::count, nên đổi thành cnt; thân Check có thể viết return count <= m;']],
 ban2:{t:'Cách 1 của bạn: vét tuần tự (chậm hơn)',code:`#include <bits/stdc++.h>
using namespace std;

int n, m;
long long a[1000005];

bool Check(long long x)
{
    int count = 1;
    long long cur = 0;
    for (int i = 1; i <= n; i++)
    {
        if (cur + a[i] > x)
        {
            count = count + 1;
            cur = a[i];
        }
        else
        {
            cur = cur + a[i];
        }
    }
    if (count <= m)
    {
        return true;
    }
    return false;
}

int main()
{
    cin >> n >> m;
    long long sum = 0, mx = 0;
    for (int i = 1; i <= n; i++)
    {
        cin >> a[i];
        sum = sum + a[i];
        mx = max(mx, a[i]);
    }
    long long res = sum; // res là biến lưu kết quả bài toán
    for (long long x = mx; x <= sum; x++)
        if (Check(x))
        {
            res = x;
            break;
        }
    cout << res;
    return 0;
}`,
  nx:[['✅ Đúng','Khớp với đáp án trên 1500 bộ dữ liệu ngẫu nhiên; ví dụ ra 12.'],['✅ Lấy được subtask 1 (50%)','N ≤ 1000, a[i] ≤ 100 → tổng ≤ 10⁵. Lần chạy chậm nhất tôi thử (1000 quả, M = 1, phải đi tới K = tổng) chỉ mất khoảng 0,03 giây.'],['❌ Quá thời gian ở subtask 2','Tổng tới 10¹², vòng for có thể phải thử hàng tỉ giá trị K, mỗi lần duyệt 10⁶ quả. Thử với 10⁶ quả: chạy hơn 10 giây vẫn chưa xong. Cách 2 (chặt nhị phân) chỉ cần khoảng 40 lần Check.'],['✅ break đúng chỗ','Duyệt K từ nhỏ lên nên K đầu tiên thỏa mãn là nhỏ nhất – dừng ngay là đúng.'],['💡 Đọc nhanh','Bản này thiếu ios::sync_with_stdio(false); cin.tie(nullptr); – với 10⁶ số thì cin đọc chậm hơn nhiều. Nên luôn thêm hai dòng này.'],['💡 Từ vét sang chặt nhị phân','Chỉ cần thay vòng for bằng vòng while (dau <= cuoi) như code chặt nhị phân của bạn – hàm Check giữ nguyên. Đó là ý chính của “chặt nhị phân theo kết quả”: cùng một hàm kiểm tra, chỉ đổi cách chọn x để thử.']]},
 mau:`// Tìm x NHỎ NHẤT trong [L, R] mà ok(x) đúng
// (ok sai ở đoạn đầu, đúng ở đoạn sau)
long long lo = L, hi = R, res = R + 1;   // R + 1 nghĩa là "không có"
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { res = mid; hi = mid - 1; }
    else lo = mid + 1;
}`,
 loi:[['Bắt đầu tìm từ K = 1','Khi K nhỏ hơn quả to nhất, check vẫn “đặt” quả đó vào thùng mới và có thể trả đúng sai. Luôn bắt đầu từ max a[i] (hoặc thêm dòng kiểm tra a[i] > K).'],['Đếm thùng bắt đầu từ 0','Quên thùng đầu tiên → thiếu 1 thùng, ra K nhỏ hơn đáp án.'],['Sắp xếp lại trứng','Đề bắt buộc xếp theo đúng thứ tự trên dây chuyền – không được sort mảng a.'],['Dùng int cho tổng','Tổng tới 10¹² → tràn int. Dùng long long cho tổng, cur, K.'],['Nhầm hướng chặt','Check đúng mà lại cho dau = x + 1 là đang tìm K lớn nhất. Tìm nhỏ nhất: đúng → cuoi = x − 1.'],['Đọc 10⁶ số chậm','Thiếu ios::sync_with_stdio(false); cin.tie(nullptr); thì cin đọc 10⁶ số có thể quá thời gian.']],
 q:[['Với a = [6, 5, 4, 8, 9] và K = 13, cần mấy thùng?','(6, 5) = 11 – thêm 4 thành 15 > 13; (4, 8) = 12 – thêm 9 thành 21 > 13; (9). Cần 3 thùng.'],['Vì sao dau phải bắt đầu từ max a[i] chứ không phải 1?','Thùng nhỏ hơn quả to nhất thì không thể chứa quả đó; ngoài ra hàm check (viết như trên) sẽ đếm sai khi gặp quả to hơn K.'],['Vì sao cận trên là tổng thể tích?','K = tổng thì một thùng chứa hết; M ≥ 1 nên check(tổng) luôn đúng.'],['Bài này và bài Cắt dây điện khác nhau ở hướng chặt thế nào?','Cắt dây tìm x LỚN NHẤT (đúng…đúng sai…sai): đúng → dau = x + 1. Xếp trứng tìm K NHỎ NHẤT (sai…sai đúng…đúng): đúng → cuoi = x − 1.'],['N = 10⁶, a[i] ≤ 10⁶: chặt nhị phân cần khoảng bao nhiêu phép tính?','Tổng ≤ 10¹², log₂(10¹²) ≈ 40 lần check × 10⁶ = 4·10⁷ phép tính.']]},{id:'cpp-cap-chia-het',t:'Đếm cặp có tổng chia hết cho k',tag:'Đếm theo nhóm – tổ hợp',buoi:'Slide trên lớp: chia hai nhóm chẵn – lẻ (k = 2) và ghép theo số dư (k bất kì)',
 navL:{c1:'Cách 1: vét cặp',c2:'Cách 2: chẵn – lẻ (k = 2)',c3:'Cách 3: k bất kì',c4:'Cách khác: đếm nhóm'},
 de:['Cho n số nguyên a[1..n] và số k. Đếm số cặp chỉ số (i, j) với i < j sao cho a[i] + a[j] chia hết cho k.','Slide trên lớp: subtask k = 2 chia hai nhóm chẵn – lẻ; trường hợp k bất kì đếm theo số dư, ghép mỗi thẻ với các thẻ đứng trước.'],
 io:{input:['Dòng 1: n và k.','Tiếp theo: n số a[i].'],output:'Số cặp thỏa mãn.'},
 sin:'5 2\n1 2 3 4 5',sout:'4',note1:'Đề bài suy ra từ code trên slide (chưa có ảnh đề gốc) – bạn gửi ảnh đề thì tôi sửa lại cho đúng giới hạn và subtask.',
 sim:{run:'pair',kL:'k',aL:'Các số a[i] (cách nhau bởi dấu cách hoặc xuống dòng)',K:2,A:'1 2 3 4 5',exL:'Ví dụ k = 3 (1 2 3 4 5 6)',exK:3,exA:'1 2 3 4 5 6',desc:'Nhập k và dãy số: trang đếm bằng cả hai cách (vét từng cặp và đếm theo nhóm) rồi so kết quả, kèm số phép tính.'},
 vd:{giai:'Chẵn: 2, 4 → 2·1/2 = 1 cặp (2, 4). Lẻ: 1, 3, 5 → 3·2/2 = 3 cặp (1, 3), (1, 5), (3, 5). Tổng 4 cặp.'},
 c1:{t:'Cách 1: vét mọi cặp',code:`long long dem = 0;
for (int i = 1; i <= n; i++)
    for (int j = i + 1; j <= n; j++)      // j bắt đầu từ i + 1: mỗi cặp đếm đúng một lần
        if ((a[i] + a[j]) % k == 0) dem++;
cout << dem;`,
  y:['Hai vòng lặp lồng nhau thử mọi cặp (i, j) với i < j.','<b>j = i + 1</b>: không ghép một số với chính nó và không đếm (i, j), (j, i) hai lần.','<b>Độ phức tạp</b>: khoảng n²/2 cặp. n = 10⁵ → 5·10⁹ phép tính – quá chậm; chỉ dùng khi n nhỏ (vài nghìn).']},
 c2:{t:'Cách 2: chia hai nhóm chẵn – lẻ (k = 2)',code:`#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, k;
    cin >> n >> k;                       // subtask 2: k = 2
    long long chan = 0, le = 0;
    for (int i = 1; i <= n; i++) {
        long long x; cin >> x;
        if (x % 2 == 0) chan++; else le++;
    }
    // chẵn + chẵn, lẻ + lẻ đều chia hết cho 2
    cout << chan * (chan - 1) / 2 + le * (le - 1) / 2;
}`,
  y:['<b>Nhận xét</b>: tổng hai số chia hết cho 2 khi và chỉ khi hai số <i>cùng</i> chẵn hoặc <i>cùng</i> lẻ (chẵn + lẻ = lẻ).','Vì vậy không cần biết từng số là gì – chỉ cần <b>đếm</b> có bao nhiêu số chẵn, bao nhiêu số lẻ.','<b>Số cặp trong một nhóm c phần tử</b> = c·(c − 1)/2: mỗi số ghép với c − 1 số còn lại, chia 2 vì mỗi cặp bị đếm hai lần. Như cô viết trên bảng: nhóm 5 số có 5·(5 − 1)/2 = 10 cặp.','<b>long long</b>: n = 10⁵ thì chan·(chan − 1) có thể tới 10¹⁰ – tràn int.','<b>Độ phức tạp</b>: O(n) – chỉ đọc qua dãy một lần.']},
 c3:{t:'Cách 3 (trên lớp): k bất kì – ghép với thẻ đứng trước',code:`#include <bits/stdc++.h>
using namespace std;
long long cnt[1000005];   // cnt[r]: số thẻ có dư r
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    long long dem = 0;
    for (int i = 1; i <= n; i++) {
        long long x; cin >> x;
        int r = x % k;
        int can = (k - r) % k;   // số dư cần ghép
        dem += cnt[can];         // ghép với thẻ đứng trước
        cnt[r]++;
    }
    cout << dem;
}`,
  y:['Đọc lần lượt từng thẻ. Thẻ x có dư <b>r = x % k</b>; nó ghép được với các thẻ có dư <b>can = (k − r) % k</b> vì r + (k − r) = k chia hết cho k (dòng cô ghi bằng bút xanh: (r + k − r) = k % k).','<b>cnt[r]</b> = số thẻ <i>đã đọc trước đó</i> có dư r. Cộng cnt[can] vào dem nghĩa là ghép thẻ hiện tại với mọi thẻ đứng trước nó – mỗi cặp (i, j), i < j được đếm đúng một lần, lúc đọc tới thẻ j.','<b>Cộng trước, tăng cnt sau</b>: nếu viết cnt[r]++ trước thì thẻ có thể tự ghép với chính nó (khi can = r).','<b>% k ở can</b>: khi r = 0 thì k − r = k, lấy % k để ra 0 (thẻ dư 0 ghép với thẻ dư 0). Trường hợp k chẵn, dư k/2 ghép với dư k/2, cũng tự đúng – không cần xét riêng như cách đếm nhóm.','<b>cnt[1000005]</b>: mảng theo số dư nên cần k ≤ 10⁶; khai báo toàn cục (tự bằng 0, không tràn ngăn xếp). Độ phức tạp O(n).','Nếu đề có số âm, r = x % k có thể âm → dùng r = ((x % k) + k) % k.']},
 c4:{t:'Cách khác: đếm nhóm số dư rồi nhân (tôi soạn thêm)',code:`vector<long long> cnt(k, 0);             // cnt[r] = số lượng số có a[i] % k == r
for (int i = 1; i <= n; i++) {
    long long x; cin >> x;
    cnt[((x % k) + k) % k]++;              // cộng k rồi % k để số âm cũng ra dư không âm
}
long long dem = cnt[0] * (cnt[0] - 1) / 2;                  // dư 0 ghép với dư 0
for (int r = 1; r < k - r; r++) dem += cnt[r] * cnt[k - r];  // dư r ghép với dư k − r
if (k % 2 == 0) dem += cnt[k / 2] * (cnt[k / 2] - 1) / 2;   // k chẵn: dư k/2 ghép với nhau
cout << dem;`,
  y:['Phần này tôi soạn thêm (không có trên slide): đếm xong mới tính, thay vì ghép dần như cách 3.','a[i] + a[j] chia hết cho k ⇔ (a[i] % k) + (a[j] % k) bằng 0 hoặc bằng k.','Nhóm theo số dư: dư r chỉ ghép được với dư k − r. Hai nhóm khác nhau → nhân số lượng cnt[r]·cnt[k − r]; trong cùng một nhóm (dư 0, hoặc dư k/2 khi k chẵn) → c·(c − 1)/2.','Với k = 2 công thức này đúng bằng cách chẵn – lẻ của cô: dư 0 là chẵn, dư 1 = k/2 là lẻ.','<b>Độ phức tạp</b>: O(n + k). Nếu k rất lớn (tới 10⁹) thì dùng map thay cho vector.']},
 full:`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long k;
    cin >> n >> k;
    map<long long, long long> cnt;          // map: dùng được cả khi k rất lớn
    for (int i = 1; i <= n; i++) {
        long long x; cin >> x;
        cnt[((x % k) + k) % k]++;
    }
    long long dem = 0;
    for (auto [r, c] : cnt) {
        long long r2 = (k - r) % k;          // số dư cần ghép
        if (r == r2) dem += c * (c - 1) / 2; // cùng nhóm: dư 0 hoặc dư k/2
        else if (r < r2 && cnt.count(r2)) dem += c * cnt[r2];  // r < r2: mỗi cặp nhóm tính một lần
    }
    cout << dem << "\\n";
}`,
 loi:[['Tính chan * (chan − 1) bằng int','n = 10⁵ → tích tới 10¹⁰, tràn int. Khai báo chan, le là long long (như slide).'],['Quên chia 2','c·(c − 1) đếm mỗi cặp hai lần (i, j) và (j, i). Phải chia 2.'],['Vòng j bắt đầu từ 1 hoặc từ i','Đếm cả cặp (i, i) và đếm trùng. Vét cặp phải cho j chạy từ i + 1.'],['Số âm % k','Trong C++, −3 % 2 = −1 chứ không phải 1. Nếu dữ liệu có số âm, dùng ((x % k) + k) % k; riêng k = 2 thì kiểm tra x % 2 == 0 vẫn đúng.'],['Quên nhóm dư k/2','k chẵn: các số dư k/2 ghép được với nhau (ví dụ k = 4: 2 + 6 = 8). Phải tính riêng c·(c − 1)/2.'],['Đếm cặp dư r và k − r hai lần','Duyệt r từ 1 đến khi r < k − r để mỗi cặp nhóm chỉ cộng một lần.']],
 q:[['Dãy 2, 4, 6, 1, 3 với k = 2 có bao nhiêu cặp?','Chẵn 3 số → 3·2/2 = 3; lẻ 2 số → 2·1/2 = 1. Tổng 4 cặp.'],['Vì sao tổng một số chẵn và một số lẻ không chia hết cho 2?','Chẵn + lẻ luôn là số lẻ.'],['Nhóm có 5 số thì có bao nhiêu cặp? Giải thích công thức.','5·(5 − 1)/2 = 10: mỗi số ghép với 4 số còn lại được 5·4 = 20, nhưng mỗi cặp bị đếm hai lần nên chia 2.'],['Với k = 3, số dư 1 ghép với số dư nào?','Dư 2 (1 + 2 = 3). Dư 0 ghép với dư 0.'],['n = 10⁵: cách vét và cách đếm nhóm cần khoảng bao nhiêu phép tính?','Vét: n²/2 ≈ 5·10⁹ (quá chậm). Đếm nhóm: khoảng 10⁵ (rất nhanh).']]},{id:'cpp-tram-quan-trac',t:'Trạm quan trắc',tag:'Chặt nhị phân – tìm nhỏ nhất',buoi:'Bài 2 trong đề luyện – cùng dạng với Xếp trứng',
 navL:{c1:'Nhận dạng bài',c2:'Chặt nhị phân'},
 de:['Có N trạm quan trắc xếp liên tiếp, trạm i thu được a[i] đơn vị dữ liệu. Có tối đa K robot giống nhau, mỗi robot phụ trách một nhóm trạm liên tiếp; mỗi trạm thuộc đúng một robot, mỗi robot phụ trách ít nhất một trạm.','Mỗi robot có bộ nhớ M: tổng dữ liệu các trạm của một robot không vượt quá M. Yêu cầu: tìm M nguyên nhỏ nhất để chia được N trạm cho không quá K robot.'],
 io:{input:['Dòng 1: N, K (1 ≤ K ≤ N ≤ 2·10⁵).','Dòng 2: N số a[1], …, a[N] (1 ≤ a[i] ≤ 10⁹).'],output:'Một số nguyên: M nhỏ nhất.'},
 sin:'7 3\n4 2 7 3 5 2 6',sout:'13',note1:'Ví dụ 2: “5 2 / 2 4 3 5 1” → 9, chia thành (2, 4, 3) = 9 và (5, 1) = 6. Hình trong đề vẽ một cách chia khác (6 | 10 | 13) cũng có M = 13.',fullT:'Code mẫu',
 sim:{run:'egg',V:'M',box:'robot',item:'trạm',kL:'K (số robot)',aL:'Dữ liệu các trạm a[i] theo thứ tự',K:3,A:'4 2 7 3 5 2 6',exL:'Ví dụ 2 (2 4 3 5 1, K = 2)',exK:2,exA:'2 4 3 5 1',desc:'Nhập K và dữ liệu các trạm: trang tìm M nhỏ nhất, vẽ cách chia với M và M − 1 (nhóm thừa tô đỏ) và đếm số phép tính.'},
 vd:{giai:'Chia (4, 2, 7) = 13, (3, 5, 2) = 10, (6) = 6 → M = 13. Không có cách chia thành tối đa 3 nhóm với bộ nhớ nhỏ hơn 13 (thử M = 12: (4, 2) (7, 3) (5, 2) (6) – cần 4 robot).'},
 c1:{t:'Nhận dạng: đây chính là bài Xếp trứng',code:`Xếp trứng                         Trạm quan trắc
-------------------------------   -------------------------------
N quả trứng theo thứ tự        ↔  N trạm liên tiếp
thể tích a[i]                  ↔  dữ liệu a[i]
M thùng                        ↔  K robot
sức chứa K của thùng           ↔  bộ nhớ M của robot
thùng nhận trứng liên tiếp     ↔  robot phụ trách đoạn trạm liên tiếp
tìm K nhỏ nhất                 ↔  tìm M nhỏ nhất`,
  y:['Cả hai bài đều là: <b>chia dãy thành không quá K đoạn liên tiếp sao cho tổng lớn nhất của một đoạn là nhỏ nhất</b>. Chỉ khác tên gọi – K và M đổi vai cho nhau.','Hàm check(M) giống hệt: đi lần lượt, cộng dồn; vượt M thì sang robot mới; đếm số robot ≤ K là được.','“Mỗi robot phụ trách ít nhất một trạm”: nếu chia ra ít hơn K nhóm vẫn được, vì K ≤ N nên luôn tách thêm được nhóm (tách một trạm ra) mà không làm tổng của nhóm nào tăng lên.','Vét M từ max a[i] lên tới tổng là không kịp: tổng tới 2·10⁵ · 10⁹ = 2·10¹⁴.']},
 c2:{t:'Chặt nhị phân M trong [max a[i], tổng]',code:`bool check(long long M) {
    int robot = 1;
    long long cur = 0;
    for (int i = 1; i <= n; i++) {
        if (cur + a[i] > M) { robot++; cur = a[i]; }   // sang robot mới
        else cur += a[i];
    }
    return robot <= k;
}

long long dau = mx, cuoi = tong, res = tong;
while (dau <= cuoi) {
    long long M = dau + (cuoi - dau) / 2;
    if (check(M)) { res = M; cuoi = M - 1; }   // đủ → thử nhỏ hơn
    else dau = M + 1;                           // thiếu → cần lớn hơn
}
cout << res;`,
  y:['<b>dau = max a[i]</b>: robot phải chứa được trạm lớn nhất. <b>cuoi = tổng</b>: một robot nhận hết là luôn được.','M càng lớn thì càng cần ít robot → dãy check có dạng sai…sai đúng…đúng → tìm ô đúng đầu tiên.','<b>long long</b> cho tổng, cur, M: tổng tới 2·10¹⁴.','<b>Độ phức tạp</b>: O(N · log₂(tổng)) ≈ 2·10⁵ × 48 ≈ 10⁷ – rất nhanh.']},
 full:`#include <bits/stdc++.h>
using namespace std;

int n, k;
long long a[200005];

bool check(long long M) {
    int robot = 1;
    long long cur = 0;
    for (int i = 1; i <= n; i++) {
        if (cur + a[i] > M) { robot++; cur = a[i]; if (robot > k) return false; }
        else cur += a[i];
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n >> k;
    long long mx = 0, tong = 0;
    for (int i = 1; i <= n; i++) { cin >> a[i]; mx = max(mx, a[i]); tong += a[i]; }

    long long dau = mx, cuoi = tong, res = tong;
    while (dau <= cuoi) {
        long long M = dau + (cuoi - dau) / 2;
        if (check(M)) { res = M; cuoi = M - 1; }
        else dau = M + 1;
    }
    cout << res << "\\n";
}`,
 loi:[['Dùng int cho tổng','2·10⁵ trạm × 10⁹ = 2·10¹⁴ – tràn int. Dùng long long.'],['dau = 1','Khi M nhỏ hơn trạm lớn nhất, check đặt trạm đó vào robot mới như thể vừa → kết quả sai. Bắt đầu từ max a[i].'],['Đọc dữ liệu sai dòng','Ví dụ này cho N số trên cùng một dòng (khác Xếp trứng mỗi số một dòng) – với cin thì cách đọc như nhau, không cần sửa.'],['Nghĩ phải dùng đúng K robot','Đề cho “không quá K”. Kể cả khi cần đúng K, vì K ≤ N nên luôn tách thêm được mà M không tăng.'],['Nhầm hướng chặt','Tìm nhỏ nhất: check đúng → cuoi = M − 1.']],
 q:[['Với ví dụ 1, M = 12 cần mấy robot?','(4, 2) = 6 – thêm 7 thành 13 > 12; (7, 3) = 10; (5, 2) = 7 – thêm 6 thành 13 > 12; (6). Cần 4 robot > 3 → không được.'],['Bài này giống bài nào đã học? Đổi tên những gì?','Giống Xếp trứng: trạm ↔ trứng, robot ↔ thùng, bộ nhớ M ↔ sức chứa K.'],['Vì sao chia được ít hơn K nhóm vẫn chấp nhận?','Đề cho “không quá K robot”; hơn nữa K ≤ N nên luôn tách thêm nhóm được mà không nhóm nào vượt M.'],['Ví dụ 2 (2 4 3 5 1, K = 2): thử M = 8 được không?','(2, 4) = 6 – thêm 3 thành 9 > 8; (3, 5) = 8; (1). Cần 3 robot > 2 → không được. Vậy đáp án 9.']]}
];
C.flash=[['Chặt nhị phân theo kết quả','Đoán đáp án x, viết hàm check(x) kiểm tra x có đạt không; nếu check đơn điệu thì chặt nhị phân trên x: O(n·log R).'],['Điều kiện để chặt nhị phân','Kết quả check đơn điệu: đúng…đúng sai…sai (hoặc sai…sai đúng…đúng).'],['Vét tuần tự','Thử lần lượt mọi x từ 1 đến R: dễ viết, O(n·R), chỉ dùng khi R nhỏ.'],['Cận trên R (bài cắt đoạn)','R = min(max a[i], tổng / K).'],['mid an toàn','mid = lo + (hi − lo) / 2 – không tràn số.'],['Tìm x lớn nhất','check(mid) đúng → res = mid, lo = mid + 1; sai → hi = mid − 1.'],['Tìm x nhỏ nhất','check(mid) đúng → res = mid, hi = mid − 1; sai → lo = mid + 1.'],['long long','Số nguyên 64 bit, tới khoảng 9,2·10¹⁸; int chỉ tới khoảng 2,1·10⁹.'],['Ước lượng thời gian','Máy chấm chạy khoảng 10⁸ phép tính mỗi giây.'],['Chia dãy thành M đoạn liên tiếp (Xếp trứng)','Chặt nhị phân K trong [max a[i], tổng]; check xếp tham lam theo thứ tự, đếm số thùng ≤ M.'],['Số cặp trong nhóm c phần tử','c·(c − 1)/2 – ví dụ 5 số có 5·4/2 = 10 cặp.'],['Tổng chia hết cho 2','Chẵn + chẵn hoặc lẻ + lẻ. Đáp án = chẵn·(chẵn − 1)/2 + lẻ·(lẻ − 1)/2.'],['Tổng chia hết cho k','Đếm theo số dư: dư r ghép với dư k − r; dư 0 (và dư k/2 nếu k chẵn) ghép trong nhóm.'],['Đơn điệu tăng / giảm','Tìm lớn nhất: đúng…đúng sai…sai (Cắt dây). Tìm nhỏ nhất: sai…sai đúng…đúng (Xếp trứng).']];
(window.GHI_NHO=window.GHI_NHO||[]).push({mon:'C++',nhom:'Chặt nhị phân, đếm cặp',the:C.flash});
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
${S} .eggs{display:inline-flex;flex-wrap:wrap;gap:6px;vertical-align:middle}${S} .egg{display:inline-block;padding:4px 10px;border-radius:10px;background:#2c9c6a22;border:1px solid #2c9c6a66;font-size:14px}${S} .egg.over{background:#d0454522;border-color:#d0454588}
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

function page(b,bi){const id=b.id;const L=b.navL||{};const nav=[['de','Đề bài'],['c1',L.c1||'Cách 1: vét'],['c2',L.c2||'Cách 2: chặt nhị phân'],['c3',L.c3],['c4',L.c4],['ban','Code của bạn'],['sim','Chạy thử'],['full','Code mẫu'],['loi','Lỗi hay gặp'],['q','Tự kiểm tra']].filter(([k])=>k==='de'||k==='sim'||b[k]||(k==='full'&&b.full));
 return`<div class="view s detail cppv" id="${id}" data-tab="cpp" data-cat="C++ · ${esc(b.tag)}"><a class="back" href="#cpp">← C++</a>
<div class="dh"><div class="eyebrow">C++ · Bài ${bi+1} · ${esc(b.tag)}</div><h1>${esc(b.t)}</h1><div class="tags">${esc(b.buoi)}</div></div>
<nav class="nvnav">${nav.map(([k,t],i)=>`<a href="#${id}-${k}"><b>${i+1}</b>${t}</a>`).join('')}</nav>
<section class="cppsec s" id="${id}-de" data-cat="C++ · ${esc(b.tag)}"><h2>Đề bài</h2><div class="cppde">${b.de.map(x=>`<p>${esc(x)}</p>`).join('')}
<p><b>Input</b></p><ul>${b.io.input.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>Output:</b> ${esc(b.io.output)}</p>
<div class="cppio"><div><b>Sample input</b><pre>${esc(b.sin)}</pre></div><div><b>Sample output</b><pre>${esc(b.sout)}</pre></div></div>
<p><b>Giải thích:</b> ${esc(b.vd.giai)}</p>${b.io.sub?`<p><b>Ràng buộc</b></p><ul>${b.io.sub.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div>
<p class="note">${esc(b.note1)}</p></section>
<section class="cppsec s" id="${id}-c1" data-cat="C++ · Vét tuần tự"><h2>${esc(b.c1.t)}</h2>${code(b.c1.code,id+'-code-1')}<ul>${b.c1.y.map(x=>`<li>${x}</li>`).join('')}</ul></section>
<section class="cppsec s" id="${id}-c2" data-cat="C++ · Chặt nhị phân"><h2>${esc(b.c2.t)}</h2>${code(b.c2.code,id+'-code-2')}<ul>${b.c2.y.map(x=>`<li>${x}</li>`).join('')}</ul>${b.mau?`<h3>${esc(b.mauT)}</h3>${code(b.mau,id+'-code-mau')}`:''}</section>
${b.c3?`<section class="cppsec s" id="${id}-c3" data-cat="C++ · ${esc(b.tag)}"><h2>${esc(b.c3.t)}</h2>${code(b.c3.code,id+'-code-3')}<ul>${b.c3.y.map(x=>`<li>${x}</li>`).join('')}</ul></section>`:''}${b.c4?`<section class="cppsec s" id="${id}-c4" data-cat="C++ · ${esc(b.tag)}"><h2>${esc(b.c4.t)}</h2>${code(b.c4.code,id+'-code-4')}<ul>${b.c4.y.map(x=>`<li>${x}</li>`).join('')}</ul></section>`:''}
${b.ban?`<section class="cppsec s" id="${id}-ban" data-cat="C++ · Code của bạn"><h2>Code của bạn</h2>${b.ban2?'<h3>Cách 2 của bạn: chặt nhị phân</h3>':''}${code(b.ban,id+'-code-ban')}<h3>Nhận xét</h3><div class="cpploi">${b.banNX.map(([t,d])=>`<div><b>${esc(t)}</b><br>${esc(d)}</div>`).join('')}</div>${b.ban2?`<h3>${esc(b.ban2.t)}</h3>${code(b.ban2.code,id+'-code-ban2')}<h3>Nhận xét</h3><div class="cpploi">${b.ban2.nx.map(([t,d])=>`<div><b>${esc(t)}</b><br>${esc(d)}</div>`).join('')}</div>`:''}</section>`:''}
<section class="cppsec cppsim" id="${id}-sim"><h2>Chạy thử</h2><p class="note">${esc(b.sim.desc)}</p>
<label>${esc(b.sim.kL)}<input id="${id}-K" type="number" min="1" value="${b.sim.K}"></label><label>${esc(b.sim.aL)}<input id="${id}-A" class="wide" value="${esc(b.sim.A)}"></label>
<div><button type="button" class="btn sm" id="${id}-go" data-sim="${id}">Chạy</button> <button type="button" class="btn sm ghost" id="${id}-ex" data-simex="${id}">${esc(b.sim.exL)}</button></div><div id="${id}-out"></div></section>
<section class="cppsec s" id="${id}-full" data-cat="C++ · Code mẫu"><h2>${esc(b.fullT)}</h2>${code(b.full,id+'-code-full')}</section>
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

/* ---------- chạy thử bài 2: xếp trứng (tìm K nhỏ nhất) ---------- */
function bins(a,K){const B=[];let cur=[],s=0;for(const v of a){if(s+v>K&&cur.length){B.push(cur);cur=[];s=0}cur.push(v);s+=v}if(cur.length)B.push(cur);return B}
function run2(M,a,b){const V=(b&&b.sim.V)||'K',BX=(b&&b.sim.box)||'thùng',IT=(b&&b.sim.item)||'quả trứng';const n=a.length;if(!n||!(M>=1))return`<p class="note">Cần ít nhất một ${IT} và ${(b&&b.sim.kL)||'M'} ≥ 1.</p>`;
 const mx=Math.max(...a),tong=a.reduce((s,x)=>s+x,0);let ops1=0,ops2=0;const cnt=(K,f)=>{let c=1,cur=0;for(const v of a){if(cur+v>K){c++;cur=v}else cur+=v}f&&f(n);return c};
 const LIM=2e7;let res1=null;const brute=(tong-mx+1)*n<=LIM;if(brute)for(let K=mx;K<=tong;K++){if(cnt(K,k=>ops1+=k)<=M){res1=K;break}}
 let lo=mx,hi=tong,res=tong;const steps=[];while(lo<=hi){const mid=lo+Math.floor((hi-lo)/2);const c=cnt(mid,k=>ops2+=k);steps.push([lo,hi,mid,c,c<=M]);if(c<=M){res=mid;hi=mid-1}else lo=mid+1}
 const show=K=>bins(a,K).map((b,i)=>`<span class="egg${i>=M?' over':''}" title="${BX} ${i+1}">${b.join(' + ')} = ${b.reduce((s,x)=>s+x,0)}</span>`).join('');
 const R=tong-mx+1,strip=R<=80?`<div class="cppstrip">${Array.from({length:R},(_,i)=>`<i class="${cnt(mx+i)<=M?'':'n'}${mx+i===res?' m':''}" title="${V} = ${mx+i}"></i>`).join('')}</div><p class="note">Mỗi ô là một ${V} từ ${mx} đến ${tong}: đỏ = cần quá ${M} ${BX}, xanh = đủ; ô viền vàng là đáp án. Lần này dạng “sai…sai đúng…đúng” nên tìm ô xanh <b>đầu tiên</b>.</p>`:'';
 return`<div class="cppres"><b>Đáp án: ${V} = ${res}</b><br>max a[i] = ${mx}, tổng = ${tong} → tìm ${V} trong [${mx}, ${tong}].<br>
 <b>Cách 1</b> (vét từ max lên): ${brute?`thử ${res1-mx+1} giá trị ${V} × ${n} = <b>${ops1.toLocaleString('vi')}</b> phép cộng, ra ${res1}.`:`có thể phải thử tới ${R.toLocaleString('vi')} giá trị ${V} × ${n} – quá nhiều, trang không chạy.`}<br>
 <b>Cách 2</b> (chặt nhị phân): ${steps.length} lần check × ${n} = <b>${ops2.toLocaleString('vi')}</b> phép cộng.</div>
 <p><b>${V} = ${res}</b> (${bins(a,res).length} ${BX}): <span class="eggs">${show(res)}</span></p>${res>mx?`<p><b>${V} = ${res-1}</b> (${bins(a,res-1).length} ${BX} – ${bins(a,res-1).length>M?'không đủ':'đủ'}): <span class="eggs">${show(res-1)}</span></p>`:''}${strip}
 <h3>Các bước chặt nhị phân</h3><div class="scroll"><table class="cpptbl"><thead><tr><th>Bước</th><th>dau</th><th>cuoi</th><th>x</th><th>số ${BX}</th><th>check</th></tr></thead><tbody>${steps.map((s,i)=>`<tr class="${s[4]?'y':'n'}"><td>${i+1}</td><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3]}</td><td>${s[4]?'đúng → cuoi = x − 1':'sai → dau = x + 1'}</td></tr>`).join('')}</tbody></table></div>`}
/* ---------- chạy thử bài 3: đếm cặp chia hết cho k ---------- */
function run3(k,a){const n=a.length;if(!n||!(k>=1))return'<p class="note">Cần ít nhất một số và k ≥ 1.</p>';
 let brute=null,ops1=0;if(n<=3000){brute=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ops1++;if((a[i]+a[j])%k===0)brute++}}
 const cnt=new Map();for(const x of a){const r=((x%k)+k)%k;cnt.set(r,(cnt.get(r)||0)+1)}
 let dem=0;const rows=[];for(const [r,c] of [...cnt].sort((x,y)=>x[0]-y[0])){const r2=(k-r)%k;if(r===r2){const v=c*(c-1)/2;dem+=v;rows.push([`dư ${r} với dư ${r}`,`${c}·(${c} − 1)/2`,v])}else if(r<r2&&cnt.has(r2)){const v=c*cnt.get(r2);dem+=v;rows.push([`dư ${r} với dư ${r2}`,`${c}·${cnt.get(r2)}`,v])}}
 const mem=r=>a.filter(x=>((x%k)+k)%k===r);
 const grp=[...cnt].sort((x,y)=>x[0]-y[0]).map(([r])=>{const M=mem(r);return`<span class="egg">dư ${r}${k===2?(r?' (lẻ)':' (chẵn)'):''}: ${M.slice(0,30).join(', ')}${M.length>30?', …':''}</span>`}).join('');
 return`<div class="cppres"><b>Số cặp: ${dem}</b><br><b>Cách 1</b> (vét cặp): ${brute===null?`n = ${n} → khoảng ${(n*(n-1)/2).toExponential(1)} cặp – trang không chạy.`:`${ops1.toLocaleString('vi')} cặp phải thử, ra ${brute}${brute===dem?' ✓ khớp':' ✗ lệch'}.`}<br><b>Cách 2</b> (đếm theo nhóm số dư): đọc ${n} số một lần + ${rows.length} phép tính công thức.</div>
 <p><b>Các nhóm:</b> <span class="eggs">${grp}</span></p><div class="scroll"><table class="cpptbl"><thead><tr><th>Ghép</th><th>Công thức</th><th>Số cặp</th></tr></thead><tbody>${rows.map(r=>`<tr><td style="text-align:left">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}<tr><td style="text-align:left"><b>Tổng</b></td><td></td><td><b>${dem}</b></td></tr></tbody></table></div>`}
const RUN={cut:run,egg:run2,pair:run3};window.CPP_run3=run3;
const nums=id=>{const b=C.bai.find(x=>x.id===id),P=b.sim.run==='pair';return(document.getElementById(id+'-A').value.match(P?/-?\d+/g:/\d+/g)||[]).slice(0,P?100000:2000).map(Number).filter(x=>P?Math.abs(x)<=1e12:x>0&&x<=1e12)};
const go=id=>{const b=C.bai.find(x=>x.id===id);document.getElementById(id+'-out').innerHTML=RUN[b.sim.run](Math.floor(+document.getElementById(id+'-K').value),nums(id),b)};
document.addEventListener('click',e=>{const g=e.target.closest('[data-sim]');if(g)return go(g.dataset.sim);const x=e.target.closest('[data-simex]');if(x){const b=C.bai.find(y=>y.id===x.dataset.simex);document.getElementById(b.id+'-K').value=b.sim.exK;document.getElementById(b.id+'-A').value=b.sim.exA;go(b.id)}});
window.CPP_run=run;window.CPP_run2=run2;window.CPP_bins=bins;
})();
