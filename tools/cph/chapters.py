# Nội dung 30 chương “Sổ tay LTTĐ” – Claude tự viết (tóm tắt ý, không chép bản dịch).
# Mỗi chương: n, t (tên), p (phần), mt (mục tiêu), y (ý chính), mau (code mẫu ngắn), bai [(id lời giải, tên CSES, gợi ý)], them (True = bài Claude chọn thêm).
P1, P2, P3 = 'Phần I · Kĩ thuật cơ bản', 'Phần II · Đồ thị', 'Phần III · Chủ đề nâng cao'
C = [
dict(n=1, t='Giới thiệu', p=P1, mt='Viết được khung chương trình C++ thi đấu, đọc/ghi nhanh, chọn đúng kiểu số.',
 y=['Khung chuẩn: #include <bits/stdc++.h>, using namespace std; viết hết trong main.',
    'Nhập xuất nhiều: thêm ios::sync_with_stdio(false); cin.tie(nullptr); và dùng \'\\n\' thay endl.',
    'int chứa tới khoảng 2·10⁹; tổng, tích lớn hơn phải dùng long long (khoảng 9·10¹⁸).',
    'Kết quả quá lớn thường được yêu cầu lấy dư cho 10⁹ + 7: lấy dư sau mỗi phép cộng, nhân.',
    'Số thực: dùng double; so sánh hai số thực bằng |a − b| < 1e-9, không dùng ==.',
    'Công thức hay dùng: 1 + 2 + … + n = n(n + 1)/2; cấp số nhân; tổng bình phương.'],
 mau='''#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 1e9 + 7;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    ll s = 0;
    for (int i = 1; i <= n; i++) s = (s + i) % MOD;
    cout << s << '\\n';
}''',
 bai=[('1068','Weird Algorithm','Mô phỏng đúng như đề; n có thể vượt int sau khi nhân 3, dùng long long.'),
      ('1083','Missing Number','Lấy tổng 1..n trừ tổng các số đã cho.'),
      ('1617','Bit Strings','Đáp án là 2ⁿ, lấy dư 10⁹ + 7 sau mỗi lần nhân.')]),
dict(n=2, t='Độ phức tạp thời gian', p=P1, mt='Ước lượng được thuật toán có chạy kịp không trước khi code.',
 y=['Đếm số bước theo n, bỏ hằng số: hai vòng lặp lồng nhau là O(n²), chia đôi liên tục là O(log n).',
    'Máy chấm làm cỡ 10⁸ phép tính đơn giản mỗi giây.',
    'Từ giới hạn đoán thuật toán: n ≤ 20 → O(2ⁿ); n ≤ 500 → O(n³); n ≤ 5000 → O(n²); n ≤ 10⁶ → O(n log n) hoặc O(n).',
    'Ví dụ tổng đoạn con lớn nhất: vét O(n³) → tổng tiền tố O(n²) → Kadane O(n).',
    'Kadane: tại mỗi vị trí, đoạn tốt nhất kết thúc ở đó = max(a[i], đoạn trước + a[i]).'],
 mau='''// Kadane: tổng đoạn con lớn nhất, O(n)
long long best = LLONG_MIN, cur = 0;
for (int i = 0; i < n; i++) {
    cur = max(a[i], cur + a[i]);
    best = max(best, cur);
}''',
 bai=[('1643','Maximum Subarray Sum','Kadane; nhớ trường hợp mọi số đều âm.'),
      ('1094','Increasing Array','Đi từ trái sang, số nào nhỏ hơn số trước thì cộng phần chênh lệch.'),
      ('1069','Repetitions','Một vòng lặp, đếm độ dài đoạn kí tự giống nhau liên tiếp.')]),
dict(n=3, t='Sắp xếp', p=P1, mt='Dùng sort và tìm kiếm nhị phân, biết khi nào sắp xếp làm bài dễ hơn.',
 y=['sort(a.begin(), a.end()) chạy O(n log n); sắp giảm dần dùng greater<>() hoặc sort rồi đảo.',
    'Sắp cặp (pair) theo phần tử đầu rồi phần tử sau; muốn tiêu chí khác thì viết hàm so sánh.',
    'Sau khi sắp, phần tử trùng đứng liền nhau; phần tử gần giá trị x nằm quanh lower_bound(x).',
    'lower_bound: vị trí đầu tiên ≥ x; upper_bound: vị trí đầu tiên > x (mảng phải đã sắp).',
    'Chặt nhị phân theo kết quả: nếu “làm được với T” thì cũng làm được với mọi T lớn hơn → tìm T nhỏ nhất.'],
 mau='''sort(a.begin(), a.end());
// có bao nhiêu số trong đoạn [L, R]?
int cnt = upper_bound(a.begin(), a.end(), R) - lower_bound(a.begin(), a.end(), L);

// chặt nhị phân theo kết quả
long long lo = 1, hi = 1e18, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; } else lo = mid + 1;
}''',
 bai=[('1621','Distinct Numbers','Sắp xếp rồi đếm số vị trí khác phần tử liền trước.'),
      ('1084','Apartments','Sắp cả hai dãy, dùng hai con trỏ ghép người với căn hộ.'),
      ('1074','Stick Lengths','Đưa mọi que về trung vị là tốn ít nhất.'),
      ('1620','Factory Machines','Chặt nhị phân theo thời gian T; trong T giây máy i làm T / k[i] sản phẩm.')]),
dict(n=4, t='Cấu trúc dữ liệu', p=P1, mt='Chọn đúng vector, set, map, multiset, deque, stack, queue, priority_queue.',
 y=['vector: mảng động; push_back O(1) trung bình.',
    'set: tập có thứ tự, không trùng; insert, erase, find, lower_bound đều O(log n).',
    'multiset cho phép trùng; muốn xoá đúng một phần tử thì erase(iterator), không erase(giá trị).',
    'map<khoá, giá trị>: từ điển có thứ tự; unordered_map nhanh hơn nhưng không có thứ tự.',
    'stack (vào sau ra trước), queue (vào trước ra trước), priority_queue (lấy lớn nhất; thêm greater<> để lấy nhỏ nhất).',
    'So sánh: sắp xếp một lần rồi duyệt thường nhanh hơn dùng set cho cùng việc.'],
 mau='''multiset<int> s = {5, 3, 7, 8, 5};
auto it = s.upper_bound(6);   // phần tử đầu tiên > 6
if (it != s.begin()) {
    --it;                     // phần tử lớn nhất ≤ 6
    s.erase(it);              // xoá đúng một bản
}
map<string, int> cnt;
cnt["abc"]++;''',
 bai=[('1621set','Distinct Numbers (dùng set)','Cho hết vào set rồi in kích thước.'),
      ('1091','Concert Tickets','multiset; tìm vé lớn nhất ≤ t bằng upper_bound rồi lùi một bước.'),
      ('1640','Sum of Two Values','map lưu giá trị đã gặp; với mỗi a tìm x − a.')]),
dict(n=5, t='Duyệt toàn bộ', p=P1, mt='Sinh mọi tập con, hoán vị; quay lui có cắt nhánh.',
 y=['Sinh tập con: đệ quy chọn/không chọn từng phần tử, hoặc duyệt mask từ 0 đến 2ⁿ − 1.',
    'Sinh hoán vị: next_permutation trên mảng đã sắp (tự bỏ hoán vị trùng).',
    'Quay lui: đặt thử, đệ quy, rồi gỡ ra (bài n quân hậu).',
    'Cắt nhánh: dừng sớm nhánh chắc chắn không ra lời giải; có thể nhanh hơn hàng trăm lần.',
    'Gặp nhau ở giữa: chia đôi tập, liệt kê mỗi nửa 2^(n/2) trường hợp rồi ghép.'],
 mau='''// quay lui đặt hậu: cột, hai đường chéo
void go(int r) {
    if (r == n) { cnt++; return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r + c] || d2[r - c + n - 1]) continue;
        col[c] = d1[r + c] = d2[r - c + n - 1] = true;
        go(r + 1);
        col[c] = d1[r + c] = d2[r - c + n - 1] = false;
    }
}''',
 bai=[('1623','Apple Division','n ≤ 20: thử mọi cách chia vào hai nhóm (2ⁿ trường hợp).'),
      ('1622','Creating Strings','Sắp xâu rồi next_permutation.'),
      ('1624','Chessboard and Queens','Quay lui 8 hậu, bỏ qua ô bị cấm.'),
      ('1625','Grid Path Description','Quay lui có cắt nhánh: bị chặn phía trước mà hai bên còn trống thì dừng.')]),
dict(n=6, t='Thuật toán tham lam', p=P1, mt='Nhận ra khi lựa chọn tốt nhất tại chỗ cho lời giải đúng, và biết chứng minh/kiểm tra.',
 y=['Tham lam: mỗi bước chọn cái có vẻ tốt nhất, không quay lại.',
    'Phải có lí do đúng; thử phản ví dụ nhỏ hoặc so với vét cạn trước khi nộp.',
    'Chọn nhiều đoạn không giao nhau nhất: sắp theo thời điểm kết thúc, lấy đoạn kết thúc sớm nhất còn được.',
    'Việc và hạn chót: làm việc ngắn trước (phần thưởng = hạn − thời điểm xong).',
    'Đổi tiền: tham lam chỉ đúng với một số bộ mệnh giá; tổng quát phải dùng quy hoạch động.',
    'Đưa các số về một giá trị với tổng |a[i] − x| nhỏ nhất: x là trung vị.'],
 mau='''// chọn nhiều phim nhất
sort(a.begin(), a.end());          // pair (kết thúc, bắt đầu)
int cnt = 0, last = 0;
for (auto [e, s] : a)
    if (s >= last) { cnt++; last = e; }''',
 bai=[('1629','Movie Festival','Sắp theo giờ kết thúc.'),
      ('1090','Ferris Wheel','Sắp; ghép người nặng nhất với người nhẹ nhất nếu vừa.'),
      ('1074','Stick Lengths','Trung vị (giống Chương 3).'),
      ('1630','Tasks and Deadlines','Làm việc ngắn trước; tổng dùng long long.')]),
dict(n=7, t='Quy hoạch động', p=P1, mt='Định nghĩa trạng thái, viết công thức truy hồi, tính theo thứ tự đúng.',
 y=['Ba bước: trạng thái dp[...] nghĩa là gì → công thức từ trạng thái nhỏ hơn → giá trị gốc.',
    'Đổi tiền ít đồng nhất: dp[s] = min(dp[s − c] + 1); đếm số cách: dp[s] = Σ dp[s − c].',
    'Ghi nhớ (đệ quy + lưu kết quả) và lặp từ dưới lên cho cùng kết quả; lặp thường nhanh hơn.',
    'Dãy con tăng dài nhất: O(n²) bằng dp, hoặc O(n log n) bằng mảng “đuôi nhỏ nhất” + lower_bound.',
    'Cái túi 0/1: duyệt sức chứa từ lớn xuống nhỏ để mỗi đồ chỉ dùng một lần.',
    'Khoảng cách chỉnh sửa: dp[i][j] = min(xoá, chèn, đổi/giữ).'],
 mau='''// đổi tiền: ít đồng nhất để được x
vector<int> dp(x + 1, INF);
dp[0] = 0;
for (int s = 1; s <= x; s++)
    for (int c : coins)
        if (c <= s) dp[s] = min(dp[s], dp[s - c] + 1);

// cái túi 0/1
for (int i = 0; i < n; i++)
    for (int c = W; c >= w[i]; c--)
        f[c] = max(f[c], f[c - w[i]] + v[i]);''',
 bai=[('1633','Dice Combinations','Như đổi tiền với các mặt 1 đến 6, đếm số cách.'),
      ('1634','Minimizing Coins','Ít đồng nhất; không đổi được in −1.'),
      ('1638','Grid Paths I','dp[i][j] = dp[i−1][j] + dp[i][j−1]; ô bẫy bằng 0.'),
      ('1158','Book Shop','Cái túi 0/1: giá ≤ x, tối đa số trang.'),
      ('1639','Edit Distance','Điền bảng khoảng cách chỉnh sửa.')]),
dict(n=8, t='Phân tích khấu trừ', p=P1, mt='Thấy được vòng while lồng trong for vẫn có thể chỉ O(n) tổng cộng.',
 y=['Khấu trừ: tính tổng số bước của cả thuật toán, không nhân trường hợp xấu nhất mỗi vòng.',
    'Hai con trỏ: cả l và r chỉ tiến, mỗi cái tối đa n lần → O(n).',
    '2SUM: sắp xếp, một con trỏ đầu một con trỏ cuối, tổng nhỏ thì tăng trái, lớn thì giảm phải.',
    'Phần tử nhỏ hơn gần nhất: ngăn xếp giữ dãy tăng; mỗi phần tử vào/ra tối đa một lần.',
    'Min trên cửa sổ trượt: deque giữ ứng viên tăng dần.'],
 mau='''// đoạn con có tổng = x (mọi số dương)
long long sum = 0; int l = 0, cnt = 0;
for (int r = 0; r < n; r++) {
    sum += a[r];
    while (sum > x) sum -= a[l++];
    if (sum == x) cnt++;
}''',
 bai=[('1640tp','Sum of Two Values (hai con trỏ)','Sắp cặp (giá trị, chỉ số) rồi hai con trỏ.'),
      ('1660','Subarray Sums I','Số dương nên co được cửa sổ bằng hai con trỏ.'),
      ('1641','Sum of Three Values','Cố định một số, làm 2SUM trên phần còn lại: O(n²).'),
      ('1645','Nearest Smaller Values','Ngăn xếp đơn điệu; in chỉ số.')]),
dict(n=9, t='Truy vấn đoạn', p=P1, mt='Trả lời truy vấn tổng/min trên đoạn nhanh, kể cả khi mảng thay đổi.',
 y=['Mảng tĩnh – tổng: tiền tố p[i]; tổng [a, b] = p[b] − p[a − 1]. Hai chiều làm tương tự.',
    'Mảng tĩnh – min: bảng thưa (sparse table), dựng O(n log n), hỏi O(1) bằng hai đoạn chồng nhau.',
    'Có cập nhật – tổng: cây chỉ số nhị phân (Fenwick), cả cập nhật và hỏi O(log n).',
    'Cây phân đoạn: tổng quát hơn (min, max, gcd…), mỗi nút giữ thông tin một đoạn.',
    'Cộng cả đoạn, hỏi một điểm: dùng mảng hiệu + Fenwick.',
    'Nén chỉ số khi giá trị lớn nhưng số lượng ít.'],
 mau='''// Fenwick (BIT), chỉ số từ 1
void add(int i, long long v) { for (; i <= n; i += i & -i) bit[i] += v; }
long long sum(int i) { long long s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; }
// tổng [l, r] = sum(r) - sum(l - 1)''',
 bai=[('1646','Static Range Sum Queries','Tổng tiền tố, dùng long long.'),
      ('1652','Forest Queries','Tiền tố hai chiều.'),
      ('1647','Static Range Minimum Queries','Bảng thưa.'),
      ('1648','Dynamic Range Sum Queries','Fenwick: cập nhật bằng cộng phần chênh lệch.'),
      ('1651','Range Update Queries','Mảng hiệu + Fenwick.')]),
dict(n=10, t='Thao tác bit', p=P1, mt='Dùng phép bit để biểu diễn tập hợp và làm QHĐ trên tập con.',
 y=['& (và), | (hoặc), ^ (xor), ~ (đảo), << và >> (dịch). x & 1 kiểm tra lẻ; x & (x − 1) xoá bit 1 thấp nhất.',
    '__builtin_popcount(x) đếm bit 1 (bản ll: __builtin_popcountll).',
    'Tập con của {0..n−1} ↔ số mask; phần tử i thuộc tập nếu (mask >> i) & 1.',
    'Hợp = |, giao = &, hiệu đối xứng = ^; duyệt tập con của m: for (s = m; s; s = (s − 1) & m).',
    'QHĐ trên tập con (n ≤ 20): dp[mask] tính từ mask bỏ đi một phần tử; thường O(2ⁿ·n).',
    'Mã Gray thứ i: i ^ (i >> 1).'],
 mau='''for (int mask = 0; mask < (1 << n); mask++) {
    long long s = 0;
    for (int i = 0; i < n; i++)
        if (mask >> i & 1) s += a[i];
    // s là tổng của tập con mask
}''',
 bai=[('2205','Gray Code','i ^ (i >> 1), in n bit.'),
      ('1623bit','Apple Division (dùng bit)','Duyệt mask thay cho đệ quy.'),
      ('1653','Elevator Rides','QHĐ tập con, lưu cặp (số chuyến, cân nặng chuyến cuối).')]),
dict(n=11, t='Cơ bản về đồ thị', p=P2, mt='Hiểu thuật ngữ và lưu đồ thị bằng danh sách kề.',
 y=['Đồ thị gồm đỉnh và cạnh; cạnh có thể có hướng, có trọng số.',
    'Liên thông: đi được giữa mọi cặp đỉnh. Cây: liên thông, n đỉnh, n − 1 cạnh, không chu trình.',
    'Bậc của đỉnh = số cạnh kề; tổng bậc = 2 × số cạnh.',
    'Danh sách kề vector<vector<int>> g(n + 1) dùng cho hầu hết bài; ma trận kề khi n nhỏ; danh sách cạnh cho Bellman–Ford, Kruskal.',
    'Đồ thị hai phía: tô được hai màu sao cho cạnh nối hai màu khác nhau.'],
 mau='''int n, m; cin >> n >> m;
vector<vector<int>> g(n + 1);
for (int i = 0; i < m; i++) {
    int a, b; cin >> a >> b;
    g[a].push_back(b);
    g[b].push_back(a);   // bỏ dòng này nếu cạnh có hướng
}''',
 bai=[('1666','Building Roads','Đếm thành phần liên thông, nối các đại diện liền nhau.')], them=True),
dict(n=12, t='Duyệt đồ thị', p=P2, mt='Cài DFS, BFS và dùng để kiểm tra liên thông, chu trình, hai phía.',
 y=['DFS đi sâu hết mức rồi quay lui; cài bằng đệ quy hoặc stack.',
    'BFS đi theo từng lớp; trên đồ thị không trọng số, BFS cho đường đi ngắn nhất.',
    'Truy vết đường đi: lưu cha của mỗi đỉnh rồi đi ngược từ đích.',
    'Chu trình (vô hướng): gặp đỉnh đã thăm mà không phải cha.',
    'Hai phía: tô màu xen kẽ khi duyệt; cạnh nối hai đỉnh cùng màu → không hai phía.',
    'Lưới ô vuông cũng là đồ thị: mỗi ô là đỉnh, kề 4 ô xung quanh.'],
 mau='''vector<int> d(n + 1, -1);
queue<int> q;
d[s] = 0; q.push(s);
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : g[u])
        if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); }
}''',
 bai=[('1192','Counting Rooms','Đếm số lần phải bắt đầu loang mới.'),
      ('1667','Message Route','BFS từ 1, truy vết cha.'),
      ('1668','Building Teams','Tô hai màu.'),
      ('1669','Round Trip','DFS tìm chu trình, in lại theo cha.')], them=True),
dict(n=13, t='Đường đi ngắn nhất', p=P2, mt='Chọn đúng Bellman–Ford, Dijkstra hoặc Floyd–Warshall.',
 y=['Bellman–Ford: lặp n − 1 lần, mỗi lần thử nới mọi cạnh; O(nm); xử lí được cạnh âm.',
    'Vòng thứ n vẫn còn nới được → có chu trình âm.',
    'Dijkstra: luôn lấy đỉnh có khoảng cách nhỏ nhất (priority_queue); O(m log n); chỉ đúng khi không có cạnh âm.',
    'Floyd–Warshall: mọi cặp đỉnh, ba vòng lặp với k ở ngoài cùng; O(n³), hợp n ≤ 500.',
    'Khoảng cách dùng long long và một giá trị “vô cực” đủ lớn nhưng không tràn khi cộng.'],
 mau='''vector<long long> d(n + 1, LLONG_MAX);
priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
d[s] = 0; pq.push({0, s});
while (!pq.empty()) {
    auto [du, u] = pq.top(); pq.pop();
    if (du != d[u]) continue;
    for (auto [v, w] : g[u])
        if (du + w < d[v]) { d[v] = du + w; pq.push({d[v], v}); }
}''',
 bai=[('1671','Shortest Routes I','Dijkstra từ 1, cạnh có hướng.'),
      ('1672','Shortest Routes II','Floyd–Warshall; nhiều cạnh giữa hai đỉnh thì lấy min.'),
      ('1673','High Score','Đổi dấu trọng số rồi Bellman–Ford; chỉ chu trình âm nằm trên đường 1 → n mới làm đáp án −1.')], them=True),
dict(n=14, t='Thuật toán trên cây', p=P2, mt='Duyệt cây, QHĐ trên cây, tìm đường kính.',
 y=['Duyệt cây bằng DFS, chỉ cần nhớ cha để không đi ngược.',
    'QHĐ trên cây: giá trị của đỉnh tính từ các con (ví dụ kích thước cây con).',
    'Đường kính: BFS từ đỉnh bất kì tới đỉnh xa nhất a, rồi BFS từ a; khoảng cách xa nhất là đường kính.',
    'Khoảng cách xa nhất từ mọi đỉnh: là khoảng cách tới một trong hai đầu đường kính.',
    'Ghép cặp lớn nhất trên cây: tham lam từ lá lên.'],
 mau='''// kích thước cây con
void dfs(int u, int p) {
    sz[u] = 1;
    for (int v : g[u]) if (v != p) {
        dfs(v, u);
        sz[u] += sz[v];
    }
}''',
 bai=[('1674','Subordinates','Sếp luôn có số nhỏ hơn: cộng dồn từ n về 2.'),
      ('1131','Tree Diameter','Hai lần BFS.'),
      ('1130','Tree Matching','Tham lam từ lá lên.')], them=True),
dict(n=15, t='Cây khung', p=P2, mt='Tìm cây khung nhỏ nhất bằng Kruskal (kèm DSU) hoặc Prim.',
 y=['Cây khung: chọn n − 1 cạnh nối hết các đỉnh; cây khung nhỏ nhất có tổng trọng số nhỏ nhất.',
    'Kruskal: sắp cạnh tăng dần, lấy cạnh nếu hai đầu đang ở hai thành phần khác nhau.',
    'Hợp–tìm (DSU): find tìm gốc, unite nối hai gốc; nén đường đi + gộp theo kích thước → gần O(1).',
    'Prim: giống Dijkstra, mỗi lần thêm cạnh rẻ nhất nối cây đang có với đỉnh mới.',
    'DSU còn dùng để theo dõi thành phần liên thông khi thêm dần cạnh.'],
 mau='''int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (sz[a] < sz[b]) swap(a, b);
    p[b] = a; sz[a] += sz[b];
    return true;
}''',
 bai=[('1675','Road Reparation','Kruskal; không đủ n − 1 cạnh thì IMPOSSIBLE.'),
      ('1676','Road Construction','DSU, theo dõi số thành phần và thành phần lớn nhất.')], them=True),
dict(n=16, t='Đồ thị có hướng', p=P2, mt='Sắp xếp tô-pô và QHĐ trên đồ thị không chu trình; đồ thị kế tiếp.',
 y=['Sắp xếp tô-pô: thứ tự đỉnh sao cho mọi cạnh đi từ trước ra sau; chỉ có khi không có chu trình.',
    'Thuật toán Kahn: lấy dần đỉnh có bán bậc vào bằng 0.',
    'Trên DAG làm QHĐ theo thứ tự tô-pô: đếm đường đi, đường dài nhất…',
    'Đồ thị kế tiếp (mỗi đỉnh đúng một cạnh ra): nhảy k bước bằng bảng nhảy nhị phân up[k][x].',
    'Tìm chu trình trong đồ thị kế tiếp: thuật toán Floyd (rùa và thỏ).'],
 mau='''queue<int> q;
for (int i = 1; i <= n; i++) if (!indeg[i]) q.push(i);
vector<int> ord;
while (!q.empty()) {
    int u = q.front(); q.pop(); ord.push_back(u);
    for (int v : g[u]) if (--indeg[v] == 0) q.push(v);
}
// ord.size() < n  →  có chu trình''',
 bai=[('1679','Course Schedule','Kahn; còn sót đỉnh thì IMPOSSIBLE.'),
      ('1681','Game Routes','Đếm đường đi theo thứ tự tô-pô.'),
      ('1750','Planets Queries I','Bảng nhảy nhị phân.')], them=True),
dict(n=17, t='Liên thông mạnh', p=P2, mt='Tìm thành phần liên thông mạnh (Kosaraju) và giải 2SAT.',
 y=['Liên thông mạnh: trong mỗi thành phần, từ đỉnh nào cũng đi tới được mọi đỉnh khác.',
    'Kosaraju: DFS lần 1 ghi thứ tự kết thúc; DFS lần 2 trên đồ thị ngược theo thứ tự ngược lại.',
    'Gộp mỗi thành phần thành một đỉnh → được DAG.',
    '2SAT: mỗi mệnh đề (a ∨ b) thành hai cạnh ¬a → b và ¬b → a.',
    'Vô nghiệm khi x và ¬x cùng một thành phần; ngược lại chọn vế nằm sau theo thứ tự tô-pô.'],
 mau='''void dfs1(int u) { vis[u] = true; for (int v : g[u]) if (!vis[v]) dfs1(v); ord.push_back(u); }
void dfs2(int u, int c) { comp[u] = c; for (int v : rg[u]) if (!comp[v]) dfs2(v, c); }
// for i: if (!vis[i]) dfs1(i);
// duyệt ord từ cuối về đầu: if (!comp[u]) dfs2(u, ++k);''',
 bai=[('1682','Flight Routes Check','Từ 1 đi được hết và mọi đỉnh về được 1 (đồ thị ngược).'),
      ('1683','Planets and Kingdoms','Kosaraju, in nhãn thành phần.'),
      ('1684','Giant Pizza','2SAT.')], them=True),
dict(n=18, t='Truy vấn trên cây', p=P2, mt='Tìm tổ tiên thứ k, LCA, và đổi truy vấn cây con thành truy vấn đoạn.',
 y=['Tổ tiên thứ k: bảng nhảy up[j][x] = tổ tiên thứ 2^j; O(log n) mỗi truy vấn.',
    'Euler tour: đánh số khi vào đỉnh; cây con của u là đoạn liên tục [tin[u], tout[u]].',
    'Truy vấn cây con → truy vấn đoạn, dùng Fenwick hoặc cây phân đoạn.',
    'LCA: đưa hai đỉnh về cùng độ sâu, rồi nhảy cùng nhau từ bước lớn tới nhỏ.',
    'Khoảng cách: dep[a] + dep[b] − 2·dep[lca(a, b)].'],
 mau='''int lca(int a, int b) {
    if (dep[a] < dep[b]) swap(a, b);
    for (int j = LOG - 1; j >= 0; j--)
        if (dep[a] - (1 << j) >= dep[b]) a = up[j][a];
    if (a == b) return a;
    for (int j = LOG - 1; j >= 0; j--)
        if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
    return up[0][a];
}''',
 bai=[('1687','Company Queries I','Bảng nhảy; vượt quá gốc thì −1.'),
      ('1688','Company Queries II','LCA.'),
      ('1137','Subtree Queries','Euler tour + Fenwick.')], them=True),
dict(n=19, t='Đường đi và chu trình', p=P2, mt='Đường đi Euler, Hamilton, dãy De Bruijn, hành trình quân mã.',
 y=['Euler (đi qua mỗi cạnh đúng một lần): vô hướng cần 0 hoặc 2 đỉnh bậc lẻ và các cạnh liên thông.',
    'Thuật toán Hierholzer tìm chu trình Euler trong O(m).',
    'Hamilton (qua mỗi đỉnh đúng một lần): bài khó, n nhỏ thì QHĐ bitmask O(2ⁿ·n²).',
    'Dãy De Bruijn: chu trình Euler trên đồ thị các xâu n − 1 kí tự.',
    'Hành trình quân mã: quay lui với quy tắc Warnsdorf (đi tới ô có ít nước đi tiếp nhất).'],
 mau='''// Hierholzer không đệ quy
vector<int> st{1}, path;
while (!st.empty()) {
    int u = st.back();
    while (ptr[u] < g[u].size() && used[g[u][ptr[u]].second]) ptr[u]++;
    if (ptr[u] == g[u].size()) { path.push_back(u); st.pop_back(); }
    else { auto [v, id] = g[u][ptr[u]]; used[id] = true; st.push_back(v); }
}''',
 bai=[('1691','Mail Delivery','Kiểm tra bậc chẵn, Hierholzer, kiểm tra đi hết m cạnh.'),
      ('1692','De Bruijn Sequence','Chu trình Euler trên các xâu n − 1 bit.'),
      ('1690','Hamiltonian Flights','QHĐ bitmask; chỉ cho tới n ở bước cuối.')], them=True),
dict(n=20, t='Luồng và lát cắt', p=P2, mt='Tính luồng cực đại, lát cắt cực tiểu, cặp ghép cực đại.',
 y=['Luồng cực đại từ nguồn tới đích, mỗi cạnh không vượt khả năng thông qua.',
    'Ford–Fulkerson: tìm đường còn dư, đẩy luồng, thêm cạnh ngược để có thể “trả lại”.',
    'Tìm đường bằng BFS (Edmonds–Karp) cho O(n·m²).',
    'Luồng cực đại = lát cắt cực tiểu.',
    'Cặp ghép cực đại trên đồ thị hai phía: thuật toán Kuhn (tìm đường tăng), hoặc đưa về luồng.',
    'Định lí Kőnig: trên đồ thị hai phía, cặp ghép cực đại = phủ đỉnh cực tiểu.'],
 mau='''bool kuhn(int u) {
    for (int v : g[u]) if (!used[v]) {
        used[v] = true;
        if (!mt[v] || kuhn(mt[v])) { mt[v] = u; return true; }
    }
    return false;
}''',
 bai=[('1694','Download Speed','Edmonds–Karp trên ma trận khả năng thông qua.'),
      ('1696','School Dance','Kuhn.')], them=True),
dict(n=21, t='Số học', p=P3, mt='Số nguyên tố, ước, gcd, lũy thừa nhanh, nghịch đảo modulo.',
 y=['Kiểm tra nguyên tố / phân tích thừa số: thử ước tới √n.',
    'Sàng Eratosthenes đánh dấu nguyên tố tới N trong O(N log log N).',
    'gcd(a, b) = gcd(b, a mod b) (Euclid); lcm = a / gcd · b.',
    'Lũy thừa nhanh a^b mod m: bình phương liên tục, O(log b).',
    'Fermat: p nguyên tố thì a^(p−1) ≡ 1 (mod p) → nghịch đảo của a là a^(p−2).',
    'Hàm phi Euler đếm số nhỏ hơn n và nguyên tố cùng nhau với n.'],
 mau='''long long power(long long a, long long b, long long m) {
    long long r = 1; a %= m;
    while (b > 0) {
        if (b & 1) r = r * a % m;
        a = a * a % m;
        b >>= 1;
    }
    return r;
}''',
 bai=[('1713','Counting Divisors','Sàng số ước tới 10⁶.'),
      ('1095','Exponentiation','Lũy thừa nhanh.'),
      ('1712','Exponentiation II','Số mũ lấy dư theo p − 1 (Fermat).'),
      ('1081','Common Divisors','Thử ước d từ lớn xuống, đếm số bội của d.')], them=True),
dict(n=22, t='Tổ hợp', p=P3, mt='Tính tổ hợp modulo, chia kẹo Euler, số Catalan, bao hàm – loại trừ.',
 y=['C(n, k) = n! / (k!(n − k)!); tính sẵn giai thừa và nghịch đảo giai thừa.',
    'Hộp và bi: chia m vật giống nhau vào n hộp = C(m + n − 1, n − 1).',
    'Số Catalan C_k = C(2k, k)/(k + 1): đếm dãy ngoặc đúng, cây nhị phân…',
    'Bao hàm – loại trừ: |A ∪ B| = |A| + |B| − |A ∩ B|, mở rộng cho nhiều tập.',
    'Hoán vị không điểm bất động: D(n) = (n − 1)(D(n − 1) + D(n − 2)).',
    'Burnside đếm cấu hình khác nhau khi tính cả phép quay; Cayley: có n^(n−2) cây gán nhãn.'],
 mau='''f[0] = 1;
for (int i = 1; i <= N; i++) f[i] = f[i - 1] * i % MOD;
inv[N] = power(f[N], MOD - 2, MOD);
for (int i = N; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
auto C = [&](int n, int k) { return f[n] * inv[k] % MOD * inv[n - k] % MOD; };''',
 bai=[('1079','Binomial Coefficients','Giai thừa + nghịch đảo giai thừa.'),
      ('1716','Distributing Apples','Hộp và bi.'),
      ('1717','Christmas Party','Hoán vị không điểm bất động.'),
      ('2064','Bracket Sequences I','Số Catalan; n lẻ thì 0.')], them=True),
dict(n=23, t='Ma trận', p=P3, mt='Nhân ma trận, lũy thừa ma trận cho hệ thức truy hồi tuyến tính.',
 y=['Nhân hai ma trận k×k mất O(k³).',
    'Lũy thừa ma trận nhanh như lũy thừa số: O(k³ log n).',
    'Truy hồi tuyến tính f(n) = c₁f(n−1) + … + c_kf(n−k) viết thành vector nhân ma trận.',
    'Fibonacci: [[1,1],[1,0]]ⁿ chứa F(n).',
    'Đồ thị: phần tử (i, j) của Aⁿ là số đường đi độ dài n từ i tới j.'],
 mau='''Mat mul(const Mat &A, const Mat &B) {
    int n = A.size(); Mat C(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++) for (int k = 0; k < n; k++)
        for (int j = 0; j < n; j++) C[i][j] = (C[i][j] + A[i][k] * B[k][j]) % MOD;
    return C;
}''',
 bai=[('1722','Fibonacci Numbers','Lũy thừa ma trận 2×2; n tới 10¹⁸.'),
      ('1096','Throwing Dice','Ma trận 6×6.')], them=True),
dict(n=24, t='Xác suất', p=P3, mt='Tính xác suất, kì vọng; biết thuật toán ngẫu nhiên.',
 y=['Xác suất = số trường hợp thuận lợi / tổng số trường hợp (khi đồng khả năng).',
    'Biến cố độc lập: P(A ∩ B) = P(A)·P(B).',
    'Kì vọng E[X] = Σ x·P(X = x); kì vọng của tổng = tổng các kì vọng (luôn đúng).',
    'Xích Markov: trạng thái sau chỉ phụ thuộc trạng thái hiện tại; tính bằng QHĐ theo bước.',
    'Thuật toán ngẫu nhiên: Monte Carlo (có thể sai, nhanh) và Las Vegas (luôn đúng, thời gian ngẫu nhiên).'],
 mau='''// p[s] = xác suất tổng điểm sau t lần gieo là s
vector<double> p(6 * n + 1, 0); p[0] = 1;
for (int t = 0; t < n; t++) {
    vector<double> q(6 * n + 1, 0);
    for (int s = 0; s <= 6 * t; s++)
        for (int d = 1; d <= 6; d++) q[s + d] += p[s] / 6;
    p = q;
}''',
 bai=[('1725','Dice Probability','QHĐ phân phối tổng; in 6 chữ số thập phân.')], them=True),
dict(n=25, t='Lí thuyết trò chơi', p=P3, mt='Xác định thế thắng/thua; dùng nim và số Grundy.',
 y=['Thế thua: mọi nước đi đều dẫn tới thế thắng của đối thủ; thế thắng: có ít nhất một nước tới thế thua.',
    'Tính thắng/thua bằng QHĐ từ trạng thái kết thúc.',
    'Nim: người đi trước thắng khi tổng xor các đống khác 0.',
    'Số Grundy = mex (số tự nhiên nhỏ nhất không xuất hiện) của Grundy các trạng thái kế tiếp.',
    'Sprague–Grundy: nhiều trò chơi độc lập → xor các số Grundy.'],
 mau='''// win[s] với các nước bốc p[]
for (int s = 1; s <= n; s++)
    for (int x : p)
        if (x <= s && !win[s - x]) { win[s] = true; break; }''',
 bai=[('1729','Stick Game','QHĐ thắng/thua.'),
      ('1730','Nim Game I','Xor các đống.'),
      ('1098','Nim Game II','Bốc 1–3 que: Grundy của đống h là h mod 4.')], them=True),
dict(n=26, t='Xử lí xâu', p=P3, mt='Dùng trie, băm xâu, thuật toán Z.',
 y=['Trie: cây tiền tố lưu nhiều xâu; kiểm tra xâu/tiền tố theo độ dài xâu.',
    'Băm đa thức: h = Σ s[i]·A^(n−1−i) mod B; so sánh hai xâu con trong O(1) sau O(n) tiền xử lí.',
    'Băm có thể trùng: dùng hai cơ số/mô-đun hoặc mô-đun lớn để giảm rủi ro.',
    'Mảng Z: z[i] là độ dài tiền tố chung dài nhất của s và s[i..]; tính O(n).',
    'Tìm mẫu p trong t: Z trên xâu p#t.'],
 mau='''vector<int> z(n, 0);
for (int i = 1, l = 0, r = 0; i < n; i++) {
    if (i < r) z[i] = min(r - i, z[i - l]);
    while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
}''',
 bai=[('1731','Word Combinations','Trie + QHĐ từ cuối xâu.'),
      ('1753','String Matching','Z trên p#t.'),
      ('1732','Finding Borders','Hậu tố trùng tiền tố khi i + z[i] = n.')], them=True),
dict(n=27, t='Thuật toán căn bậc hai', p=P3, mt='Chia khối √n, thuật toán Mo.',
 y=['Chia mảng thành khối cỡ √n: cập nhật/truy vấn O(√n).',
    'Kết hợp hai thuật toán theo ngưỡng √n (ví dụ phần tử xuất hiện nhiều và ít).',
    'Số tổng khác nhau của một phân hoạch số nguyên n chỉ có O(√n).',
    'Thuật toán Mo (truy vấn ngoại tuyến): sắp truy vấn theo khối của l rồi theo r, dời hai đầu; O((n + q)√n).'],
 mau='''sort(qs.begin(), qs.end(), [&](auto &x, auto &y) {
    if (x.l / B != y.l / B) return x.l / B < y.l / B;
    return x.r < y.r;
});
for (auto &q : qs) {
    while (R < q.r) add(++R);
    while (L > q.l) add(--L);
    while (R > q.r) rem(R--);
    while (L < q.l) rem(L++);
    ans[q.id] = cur;
}''',
 bai=[('1734','Distinct Values Queries','Nén giá trị + Mo.')], them=True),
dict(n=28, t='Cây phân đoạn nâng cao', p=P3, mt='Lan truyền lười; cây phân đoạn động, hai chiều.',
 y=['Lan truyền lười: cập nhật cả đoạn bằng cách ghi nhãn ở nút, chỉ đẩy xuống khi cần; O(log n).',
    'Hai loại nhãn (cộng và gán) phải định nghĩa thứ tự ghép đúng.',
    'Đi xuống cây theo max để tìm vị trí đầu tiên thoả điều kiện trong O(log n).',
    'Cây động: chỉ tạo nút khi dùng, cho chỉ số rất lớn.',
    'Nút có thể chứa cấu trúc khác (vector sắp xếp…); cây hai chiều cho truy vấn hình chữ nhật.'],
 mau='''void push(int x, int l, int r) {
    if (!lz[x]) return;
    int m = (l + r) / 2;
    sum[2*x] += lz[x] * (m - l + 1);   lz[2*x] += lz[x];
    sum[2*x+1] += lz[x] * (r - m);     lz[2*x+1] += lz[x];
    lz[x] = 0;
}''',
 bai=[('1735','Range Updates and Sums','Hai loại nhãn: cộng và gán.'),
      ('1143','Hotel Queries','Cây max, đi xuống tìm vị trí đầu tiên.')], them=True),
dict(n=29, t='Hình học', p=P3, mt='Tích có hướng, vị trí điểm – đường, diện tích đa giác.',
 y=['Ưu tiên toạ độ nguyên và long long để tránh sai số số thực.',
    'Tích có hướng (b − a) × (c − a) > 0: c bên trái đường a → b; < 0: bên phải; = 0: thẳng hàng.',
    'Hai đoạn cắt nhau: mỗi đoạn có hai đầu ở hai phía đường kia, hoặc trường hợp thẳng hàng chồng nhau.',
    'Diện tích đa giác (công thức dây giày): ½|Σ (xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|.',
    'Số phức complex<double> có thể dùng làm điểm.',
    'Khoảng cách Manhattan |x₁ − x₂| + |y₁ − y₂|; xoay 45° biến thành Chebyshev.'],
 mau='''long long cross(P a, P b, P c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}
// diện tích ×2
long long s = 0;
for (int i = 0; i < n; i++) { int j = (i + 1) % n; s += x[i] * y[j] - x[j] * y[i]; }
s = llabs(s);''',
 bai=[('2189','Point Location Test','Dấu của tích có hướng.'),
      ('2191','Polygon Area','Dây giày; in 2 lần diện tích.'),
      ('2190','Line Segment Intersection','Tích có hướng + kiểm tra điểm trên đoạn.')], them=True),
dict(n=30, t='Đường quét', p=P3, mt='Quét theo một trục để xử lí giao điểm, cặp gần nhất, bao lồi.',
 y=['Ý tưởng: sắp các sự kiện theo x, quét từ trái sang, giữ cấu trúc dữ liệu cho các đối tượng đang “sống”.',
    'Giao điểm đoạn ngang – dọc: sự kiện mở/đóng đoạn ngang, đoạn dọc thì đếm bằng Fenwick.',
    'Cặp điểm gần nhất: chỉ cần xét điểm cách đường quét < d trong set theo y; O(n log n).',
    'Bao lồi (Andrew): sắp điểm, dựng nửa dưới và nửa trên bằng ngăn xếp, bỏ điểm làm rẽ sai hướng.'],
 mau='''sort(p.begin(), p.end());
vector<P> h;
for (auto q : p) {            // nửa dưới
    while (h.size() >= 2 && cross(h[h.size()-2], h.back(), q) <= 0) h.pop_back();
    h.push_back(q);
}
// nửa trên làm tương tự với các điểm theo thứ tự ngược''',
 bai=[('2194','Minimum Euclidean Distance','Đường quét + set theo y; in bình phương khoảng cách.'),
      ('2195','Convex Hull','Andrew, giữ cả điểm nằm trên cạnh.')], them=True),
]
