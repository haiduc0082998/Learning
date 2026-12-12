# Kỹ thuật cơ bản lập trình C++ – chương 1–5. Nội dung do Claude tự soạn theo danh sách chủ đề của trang
# https://kythuat-coban-laptrinh-c.netlify.app/ (Team TPB & DWUY). Code được build_kt.py biên dịch và chạy thử.
H = '#include <bits/stdc++.h>\nusing namespace std;\n'
BUG = ['Sai điều kiện / biên vòng lặp', 'Tràn số (kiểu int quá nhỏ)', 'Lệch chỉ số mảng (off-by-one)', 'Khởi tạo sai / thiếu trường hợp cơ sở']
C1 = [
dict(n=1, slug='so_hoc', t='Số học', mt='Kiểm tra chia hết, liệt kê ước, kiểm tra số nguyên tố, UCLN – BCNN, sàng Eratosthenes.',
 y=['a chia hết cho b ⇔ a % b == 0. Chữ số cuối của n là n % 10, bỏ chữ số cuối: n /= 10.',
    'Ước của n đi theo cặp (d, n/d) với d ≤ √n: chỉ cần thử d từ 1 tới √n, độ phức tạp O(√n).',
    'n nguyên tố ⇔ n ≥ 2 và không có ước nào trong [2, √n]. Viết điều kiện vòng lặp là i * i <= n (dùng long long nếu n lớn).',
    'UCLN theo Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a. Trong C++17 có sẵn __gcd hoặc std::gcd.',
    'BCNN = a / gcd(a, b) * b – chia trước rồi nhân để tránh tràn số.',
    'Sàng Eratosthenes đánh dấu mọi số nguyên tố ≤ N trong O(N log log N): với mỗi i nguyên tố, gạch các bội từ i*i.'],
 mau=H+'''bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}
int main() {
    long long a, b; cin >> a >> b;
    long long g = __gcd(a, b);
    cout << g << ' ' << a / g * b << '\\n';      // UCLN và BCNN
    cout << (isPrime(a) ? "YES" : "NO") << '\\n';
}''',
 bai=[('Đếm ước','Cho n (1 ≤ n ≤ 10¹²). Đếm số ước dương của n.','36','9',H+'''int main() {
    long long n; cin >> n;
    int cnt = 0;
    for (long long d = 1; d * d <= n; d++)
        if (n % d == 0) cnt += (d * d == n) ? 1 : 2;   // cặp (d, n/d); d = n/d chỉ tính 1 lần
    cout << cnt << '\\n';
}'''),
      ('Liệt kê số nguyên tố','Cho N (2 ≤ N ≤ 10⁶). In các số nguyên tố không vượt quá N.','20','2 3 5 7 11 13 17 19',H+'''int main() {
    int N; cin >> N;
    vector<bool> isP(N + 1, true);
    isP[0] = isP[1] = false;
    for (long long i = 2; i * i <= N; i++)
        if (isP[i])
            for (long long j = i * i; j <= N; j += i) isP[j] = false;   // gạch bội của i
    bool first = true;
    for (int i = 2; i <= N; i++) if (isP[i]) { cout << (first ? "" : " ") << i; first = false; }
    cout << '\\n';
}'''),
      ('Tổng chữ số','Cho số nguyên dương n (n ≤ 10¹⁸). Tính tổng các chữ số của n.','2026','10',H+'''int main() {
    long long n; cin >> n;
    int s = 0;
    while (n > 0) { s += n % 10; n /= 10; }   // lấy chữ số cuối rồi bỏ đi
    cout << s << '\\n';
}''')],
 tn=[('Vòng lặp kiểm tra số nguyên tố nên chạy tới đâu là đủ?',['i < n','i <= n / 2','i * i <= n','i <= 100'],2,'Nếu n có ước d > √n thì cũng có ước n/d < √n, nên chỉ cần thử tới √n.'),
     ('gcd(48, 18) bằng bao nhiêu?',['2','3','6','9'],2,'gcd(48,18) = gcd(18,12) = gcd(12,6) = gcd(6,0) = 6.'),
     ('Cách tính BCNN nào an toàn nhất với a, b tới 10⁹ (kết quả vừa long long)?',['a * b / gcd(a, b) với int','a / gcd(a, b) * b với long long','a * b với int','a + b - gcd(a, b)'],1,'Chia trước để số trung gian nhỏ, và dùng long long vì BCNN có thể tới 10¹⁸.'),
     ('Số 1 có phải là số nguyên tố không?',['Có','Không','Tùy cách định nghĩa trong C++','Chỉ khi dùng long long'],1,'Số nguyên tố phải ≥ 2 và có đúng hai ước; 1 chỉ có một ước.')],
 doan=[(H+'''int main() {
    int n = 12, c = 0;
    for (int d = 1; d <= n; d++)
        if (n % d == 0) c++;
    cout << c << '\\n';
}''','12 có các ước 1, 2, 3, 4, 6, 12.'),
       (H+'''int main() {
    int n = 9075, s = 0;
    while (n > 0) { s = s * 10 + n % 10; n /= 10; }
    cout << s << '\\n';
}''','Vòng lặp đảo ngược các chữ số: 9075 → 5709.')],
 sua=[('Hàm kiểm tra nguyên tố trả lời sai với n = 1 (in YES).',H+'''bool isPrime(int n) {
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}
int main() { int n; cin >> n; cout << (isPrime(n) ? "YES" : "NO") << '\\n'; }''',3,H+'''bool isPrime(int n) {
    if (n < 2) return false;          // thêm trường hợp cơ sở
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return false;
    return true;
}
int main() { int n; cin >> n; cout << (isPrime(n) ? "YES" : "NO") << '\\n'; }''','Thiếu xử lí n < 2: với n = 0 hoặc 1 vòng lặp không chạy và hàm trả về true.','1','NO'),
      ('Tính BCNN của hai số tới 10⁹ nhưng kết quả bị âm.',H+'''int main() {
    int a, b; cin >> a >> b;
    int l = a * b / __gcd(a, b);
    cout << l << '\\n';
}''',1,H+'''int main() {
    long long a, b; cin >> a >> b;
    long long l = a / __gcd(a, b) * b;   // long long + chia trước
    cout << l << '\\n';
}''','a * b vượt quá giới hạn int (~2,1·10⁹) nên bị tràn số.','1000000000 999999999','999999999000000000')]),
dict(n=2, slug='de_quy', t='Đệ quy', mt='Viết hàm tự gọi chính nó: trường hợp cơ sở, công thức truy hồi; nhận biết khi đệ quy quá chậm.',
 y=['Hàm đệ quy gồm hai phần: trường hợp cơ sở (dừng) và lời gọi với bài toán nhỏ hơn.',
    'Thiếu hoặc sai trường hợp cơ sở → gọi mãi không dừng → tràn ngăn xếp (stack overflow).',
    'Ví dụ: n! = n·(n−1)!, 0! = 1; Fibonacci F(n) = F(n−1) + F(n−2).',
    'Fibonacci đệ quy thuần gọi lại cùng giá trị rất nhiều lần (O(2ⁿ)) – nhớ kết quả (memo) hoặc dùng vòng lặp.',
    'Đệ quy hợp với bài “chia để trị”, sinh tổ hợp, duyệt cây/đồ thị; mỗi lời gọi tốn bộ nhớ ngăn xếp.'],
 mau=H+'''long long fact(int n) {
    if (n == 0) return 1;          // trường hợp cơ sở
    return n * fact(n - 1);        // bài toán nhỏ hơn
}
long long memo[91];
long long fib(int n) {
    if (n <= 1) return n;
    if (memo[n]) return memo[n];   // đã tính rồi
    return memo[n] = fib(n - 1) + fib(n - 2);
}
int main() { cout << fact(10) << ' ' << fib(50) << '\\n'; }''',
 bai=[('Lũy thừa nhanh','Cho a, b (0 ≤ a ≤ 10⁹, 0 ≤ b ≤ 10¹⁸). Tính aᵇ mod (10⁹ + 7) bằng đệ quy: aᵇ = (a^(b/2))² (nhân thêm a nếu b lẻ).','2 10','1024',H+'''const long long MOD = 1e9 + 7;
long long pw(long long a, long long b) {
    if (b == 0) return 1;                  // cơ sở
    long long h = pw(a, b / 2);
    long long r = h * h % MOD;
    return (b % 2) ? r * (a % MOD) % MOD : r;
}
int main() { long long a, b; cin >> a >> b; cout << pw(a, b) << '\\n'; }'''),
      ('Tháp Hà Nội','Chuyển n đĩa (1 ≤ n ≤ 10) từ cọc 1 sang cọc 3. In số bước rồi in từng bước “từ đến”.','2','3\n1 2\n1 3\n2 3',H+'''vector<pair<int,int>> steps;
void move(int n, int from, int to, int mid) {
    if (n == 0) return;
    move(n - 1, from, mid, to);    // dọn n-1 đĩa sang cọc trung gian
    steps.push_back({from, to});   // chuyển đĩa lớn nhất
    move(n - 1, mid, to, from);    // đưa n-1 đĩa về đích
}
int main() {
    int n; cin >> n;
    move(n, 1, 3, 2);
    cout << steps.size() << '\\n';
    for (auto [a, b] : steps) cout << a << ' ' << b << '\\n';
}'''),
      ('Tổng chữ số (đệ quy)','Tính tổng chữ số của n (n ≤ 10¹⁸) bằng hàm đệ quy.','12345','15',H+'''int s(long long n) { return n == 0 ? 0 : n % 10 + s(n / 10); }
int main() { long long n; cin >> n; cout << s(n) << '\\n'; }''')],
 tn=[('Thiếu trường hợp cơ sở trong hàm đệ quy thường gây ra lỗi gì?',['Sai kiểu dữ liệu','Tràn ngăn xếp (gọi mãi không dừng)','Lỗi chia cho 0','Chương trình chạy nhanh hơn'],1,'Không có điểm dừng thì lời gọi lồng nhau tăng mãi tới khi hết bộ nhớ ngăn xếp.'),
     ('Fibonacci đệ quy thuần (không nhớ) có độ phức tạp khoảng:',['O(n)','O(n log n)','O(2ⁿ)','O(1)'],2,'Mỗi lời gọi sinh hai lời gọi khác, các giá trị bị tính lặp lại rất nhiều lần.'),
     ('Với fact(n) = n * fact(n − 1), trường hợp cơ sở đúng là:',['fact(0) = 0','fact(0) = 1','fact(1) = 0','không cần'],1,'0! = 1; nếu đặt bằng 0 thì mọi kết quả đều bằng 0.'),
     ('Kĩ thuật “nhớ kết quả đã tính” trong đệ quy gọi là:',['Quay lui','Memoization (ghi nhớ)','Hai con trỏ','Tham lam'],1,'Lưu kết quả vào mảng để lần sau dùng lại, không tính lại.')],
 doan=[(H+'''int f(int n) { return n <= 1 ? 1 : n * f(n - 2); }
int main() { cout << f(7) << '\\n'; }''','f(7) = 7·5·3·1 = 105.'),
       (H+'''void g(int n) {
    if (n == 0) return;
    g(n - 1);
    cout << n << ' ';
}
int main() { g(4); cout << '\\n'; }''','Lệnh in đứng sau lời gọi đệ quy nên in theo thứ tự tăng dần.')],
 sua=[('Hàm tính tổng 1 + 2 + … + n chạy mãi không dừng (tràn ngăn xếp).',H+'''long long sum(int n) {
    return n + sum(n - 1);
}
int main() { int n; cin >> n; cout << sum(n) << '\\n'; }''',3,H+'''long long sum(int n) {
    if (n == 0) return 0;          // trường hợp cơ sở
    return n + sum(n - 1);
}
int main() { int n; cin >> n; cout << sum(n) << '\\n'; }''','Không có điểm dừng; cần return 0 khi n = 0.','100','5050'),
      ('Hàm đếm chữ số của n luôn trả về kết quả lớn hơn đúng 1.',H+'''int digits(int n) {
    if (n == 0) return 1;
    return 1 + digits(n / 10);
}
int main() { int n; cin >> n; cout << digits(n) << '\\n'; }''',3,H+'''int digits(int n) {
    if (n < 10) return 1;          // một chữ số
    return 1 + digits(n / 10);
}
int main() { int n; cin >> n; cout << digits(n) << '\\n'; }''','Khi n còn một chữ số đã phải dừng; dừng ở n = 0 làm đếm thừa một lần.','2026','4')]),
dict(n=3, slug='cong_don', t='Mảng cộng dồn', mt='Dùng tổng tiền tố để trả lời tổng đoạn trong O(1); mở rộng sang 2 chiều và mảng hiệu.',
 y=['Đặt p[0] = 0, p[i] = p[i−1] + a[i]. Khi đó tổng a[l..r] = p[r] − p[l−1].',
    'Dựng mảng mất O(n), mỗi truy vấn O(1) – thay cho cộng lại O(n) mỗi lần.',
    'Dùng chỉ số từ 1 để công thức p[l−1] không bị lệch; tổng có thể lớn → long long.',
    'Hai chiều: p[i][j] = a[i][j] + p[i−1][j] + p[i][j−1] − p[i−1][j−1].',
    'Mảng hiệu d[i] = a[i] − a[i−1]: cộng v vào cả đoạn [l, r] chỉ cần d[l] += v, d[r+1] −= v, rồi cộng dồn lại.'],
 mau=H+'''int main() {
    int n, q; cin >> n >> q;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; p[i] = p[i - 1] + x; }
    while (q--) {
        int l, r; cin >> l >> r;
        cout << p[r] - p[l - 1] << '\\n';
    }
}''',
 bai=[('Tổng đoạn','Cho dãy n số và q truy vấn (l, r). Với mỗi truy vấn in tổng a[l] + … + a[r]. (n, q ≤ 2·10⁵)','5 3\n1 2 3 4 5\n1 3\n2 5\n4 4','6\n14\n4',H+'''int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; p[i] = p[i - 1] + x; }
    while (q--) { int l, r; cin >> l >> r; cout << p[r] - p[l - 1] << '\\n'; }
}'''),
      ('Đoạn con có tổng bằng k','Đếm số đoạn con liên tiếp có tổng đúng bằng k (số có thể âm). Dùng tổng tiền tố + đếm bằng map.','5 3\n1 2 1 2 1','4',H+'''int main() {
    int n; long long k; cin >> n >> k;
    map<long long, long long> cnt; cnt[0] = 1;   // tiền tố rỗng
    long long p = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x; p += x;
        ans += cnt[p - k];        // số tiền tố trước đó bằng p - k
        cnt[p]++;
    }
    cout << ans << '\\n';
}'''),
      ('Cộng đoạn (mảng hiệu)','Dãy n số 0. Thực hiện m thao tác “cộng v vào mọi phần tử từ l tới r”, rồi in dãy.','5 2\n1 3 2\n2 5 1','2 3 3 1 1',H+'''int main() {
    int n, m; cin >> n >> m;
    vector<long long> d(n + 2, 0);
    while (m--) { int l, r; long long v; cin >> l >> r >> v; d[l] += v; d[r + 1] -= v; }
    long long cur = 0;
    for (int i = 1; i <= n; i++) { cur += d[i]; cout << cur << (i < n ? ' ' : '\\n'); }
}''')],
 tn=[('Với p[i] = a[1] + … + a[i] và p[0] = 0, tổng a[l..r] bằng:',['p[r] − p[l]','p[r] − p[l − 1]','p[r + 1] − p[l]','p[r] + p[l − 1]'],1,'p[r] gồm a[1..r]; bỏ phần a[1..l−1] = p[l−1].'),
     ('n = 10⁵ phần tử, q = 10⁵ truy vấn tổng đoạn. Dùng tổng tiền tố, độ phức tạp là:',['O(n·q)','O(n + q)','O(q log n)','O(n²)'],1,'Dựng O(n), mỗi truy vấn O(1).'),
     ('Để cộng v vào đoạn [l, r] bằng mảng hiệu d, ta làm:',['d[l] += v; d[r] −= v','d[l] += v; d[r + 1] −= v','d[l − 1] += v; d[r] −= v','cộng v vào từng phần tử'],1,'Sau khi cộng dồn, ảnh hưởng của v bắt đầu ở l và mất đi từ r + 1.'),
     ('Vì sao nên dùng long long cho mảng tiền tố?',['Cho đẹp code','Tổng có thể vượt giới hạn int','Vì chỉ số âm','Bắt buộc trong C++'],1,'n = 2·10⁵ số mỗi số 10⁹ thì tổng tới 2·10¹⁴.')],
 doan=[(H+'''int main() {
    int a[6] = {0, 3, 1, 4, 1, 5};
    int p[6] = {0};
    for (int i = 1; i <= 5; i++) p[i] = p[i - 1] + a[i];
    cout << p[5] << ' ' << p[4] - p[1] << '\\n';
}''','p[5] = 14; a[2..4] = 1 + 4 + 1 = 6.'),
       (H+'''int main() {
    int d[7] = {0};
    d[2] += 3; d[5] -= 3;
    d[1] += 1; d[4] -= 1;
    int cur = 0;
    for (int i = 1; i <= 5; i++) { cur += d[i]; cout << cur << ' '; }
    cout << '\\n';
}''','Cộng 3 vào [2, 4] và 1 vào [1, 3].')],
 sua=[('In tổng đoạn [l, r] nhưng kết quả thiếu mất a[l].',H+'''int main() {
    int n, q; cin >> n >> q;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; p[i] = p[i - 1] + x; }
    while (q--) { int l, r; cin >> l >> r; cout << p[r] - p[l] << '\\n'; }
}''',2,H+'''int main() {
    int n, q; cin >> n >> q;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; p[i] = p[i - 1] + x; }
    while (q--) { int l, r; cin >> l >> r; cout << p[r] - p[l - 1] << '\\n'; }
}''','Phải trừ p[l − 1], không phải p[l].','3 1\n5 6 7\n1 2','11'),
      ('Tổng tiền tố của 2·10⁵ số, mỗi số tới 10⁹, cho kết quả âm.',H+'''int main() {
    int n; cin >> n;
    vector<int> p(n + 1, 0);
    for (int i = 1; i <= n; i++) { int x; cin >> x; p[i] = p[i - 1] + x; }
    cout << p[n] << '\\n';
}''',1,H+'''int main() {
    int n; cin >> n;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; p[i] = p[i - 1] + x; }
    cout << p[n] << '\\n';
}''','Tổng vượt quá int; đổi sang long long.','3\n1000000000 1000000000 1000000000','3000000000')]),
dict(n=4, slug='nhi_phan', t='Tìm kiếm nhị phân', mt='Tìm trên mảng đã sắp xếp và chặt nhị phân theo kết quả; tránh vòng lặp vô hạn.',
 y=['Chỉ dùng được khi mảng đã sắp xếp, hoặc khi điều kiện có dạng “sai…sai đúng…đúng” (đơn điệu).',
    'Mỗi bước chia đôi đoạn tìm → O(log n); 10⁹ phần tử chỉ cần khoảng 30 bước.',
    'Tính mid = lo + (hi − lo) / 2 để tránh tràn số khi lo, hi lớn.',
    'lower_bound(x): vị trí đầu tiên ≥ x; upper_bound(x): vị trí đầu tiên > x. Số lần xuất hiện của x = upper − lower.',
    'Chặt nhị phân theo kết quả: đoán đáp án mid, viết hàm check(mid), thu hẹp về phía còn có thể tốt hơn.',
    'Cập nhật lo = mid + 1 / hi = mid − 1 (hoặc lo = mid với mid làm tròn lên) để vòng lặp chắc chắn dừng.'],
 mau=H+'''int main() {
    vector<int> a = {1, 3, 3, 5, 8, 13};
    int x = 5, lo = 0, hi = a.size() - 1, pos = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { pos = mid; break; }
        if (a[mid] < x) lo = mid + 1; else hi = mid - 1;
    }
    cout << pos << '\\n';                                   // 3
    cout << upper_bound(a.begin(), a.end(), 3) - lower_bound(a.begin(), a.end(), 3) << '\\n';   // 2
}''',
 bai=[('Đếm số trong đoạn','Cho dãy n số và q truy vấn (L, R): đếm số phần tử có giá trị trong [L, R].','5 2\n5 1 9 3 7\n2 7\n10 20','3\n0',H+'''int main() {
    int n, q; cin >> n >> q;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());
    while (q--) {
        int L, R; cin >> L >> R;
        cout << upper_bound(a.begin(), a.end(), R) - lower_bound(a.begin(), a.end(), L) << '\\n';
    }
}'''),
      ('Căn bậc hai nguyên','Cho n (0 ≤ n ≤ 10¹⁸). Tìm số nguyên x lớn nhất mà x² ≤ n (không dùng sqrt).','1000000','1000',H+'''int main() {
    long long n; cin >> n;
    long long lo = 0, hi = 1000000000, ans = 0;      // 10^9 bình phương đã vượt 10^18
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) { ans = mid; lo = mid + 1; } else hi = mid - 1;
    }
    cout << ans << '\\n';
}'''),
      ('Cắt gỗ','Có n khúc gỗ. Cưa ngang ở độ cao H thì lấy được phần (a[i] − H) của mỗi khúc cao hơn H. Tìm H lớn nhất để tổng gỗ lấy được ≥ M.','4 7\n20 15 10 17','15',H+'''int main() {
    int n; long long M; cin >> n >> M;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long lo = 0, hi = *max_element(a.begin(), a.end()), ans = 0;
    while (lo <= hi) {
        long long H = lo + (hi - lo) / 2, got = 0;
        for (auto x : a) if (x > H) got += x - H;
        if (got >= M) { ans = H; lo = H + 1; } else hi = H - 1;   // đủ gỗ thì thử cưa cao hơn
    }
    cout << ans << '\\n';
}''')],
 tn=[('Điều kiện bắt buộc để tìm kiếm nhị phân trên mảng là:',['Mảng có số chẵn phần tử','Mảng đã được sắp xếp','Mảng không có số âm','Mảng không có phần tử trùng'],1,'Phải biết nên bỏ nửa nào, điều này chỉ đúng khi mảng có thứ tự.'),
     ('Tìm trên mảng 10⁶ phần tử cần tối đa khoảng bao nhiêu bước?',['20','1000','10⁶','500 000'],0,'2²⁰ ≈ 10⁶ nên khoảng 20 bước.'),
     ('Vì sao viết mid = lo + (hi − lo) / 2 thay cho (lo + hi) / 2?',['Chạy nhanh hơn','Tránh tràn số khi lo + hi lớn','Để mid luôn lẻ','Không có lí do'],1,'lo + hi có thể vượt int khi lo, hi gần 2·10⁹.'),
     ('Với a = {1, 2, 2, 2, 5}, upper_bound(2) − lower_bound(2) bằng:',['1','2','3','4'],2,'Số 2 xuất hiện 3 lần: lower ở vị trí 1, upper ở vị trí 4.')],
 doan=[(H+'''int main() {
    vector<int> a = {2, 4, 4, 7, 9};
    cout << lower_bound(a.begin(), a.end(), 4) - a.begin() << ' '
         << upper_bound(a.begin(), a.end(), 4) - a.begin() << ' '
         << lower_bound(a.begin(), a.end(), 8) - a.begin() << '\\n';
}''','Đầu tiên ≥ 4 ở vị trí 1; đầu tiên > 4 ở vị trí 3; đầu tiên ≥ 8 là 9 ở vị trí 4.'),
       (H+'''int main() {
    int lo = 1, hi = 100, steps = 0, x = 37;
    while (lo <= hi) {
        int mid = (lo + hi) / 2; steps++;
        if (mid == x) break;
        if (mid < x) lo = mid + 1; else hi = mid - 1;
    }
    cout << steps << '\\n';
}''','mid lần lượt 50, 25, 37 → 3 bước.')],
 sua=[('Tìm căn bậc hai nguyên của n nhưng chương trình treo (lặp vô hạn).',H+'''int main() {
    long long n; cin >> n;
    long long lo = 0, hi = 2000000000LL;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) lo = mid; else hi = mid - 1;
    }
    cout << lo << '\\n';
}''',0,H+'''int main() {
    long long n; cin >> n;
    long long lo = 0, hi = 2000000000LL;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;   // làm tròn lên
        if (mid * mid <= n) lo = mid; else hi = mid - 1;
    }
    cout << lo << '\\n';
}''','Khi hi = lo + 1, mid = lo và lo = mid không đổi → lặp mãi (ví dụ n = 0). Với lo = mid phải làm tròn mid lên.','0','0'),
      ('Tìm vị trí của x trong mảng đã sắp nhưng bỏ sót phần tử cuối cùng.',H+'''int main() {
    int n, x; cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    int lo = 0, hi = n - 1, pos = -1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { pos = mid; break; }
        if (a[mid] < x) lo = mid + 1; else hi = mid - 1;
    }
    cout << pos << '\\n';
}''',0,H+'''int main() {
    int n, x; cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    int lo = 0, hi = n - 1, pos = -1;
    while (lo <= hi) {                    // còn 1 phần tử vẫn phải xét
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { pos = mid; break; }
        if (a[mid] < x) lo = mid + 1; else hi = mid - 1;
    }
    cout << pos << '\\n';
}''','Với kiểu cập nhật lo = mid + 1, hi = mid − 1, điều kiện phải là lo <= hi.','4 9\n1 3 5 9','3')]),
dict(n=5, slug='hai_con_tro', t='Hai con trỏ', mt='Dùng hai chỉ số cùng tiến trên mảng (thường đã sắp) để giải trong O(n) thay vì O(n²).',
 y=['Hai con trỏ l, r chỉ tiến (không lùi) nên tổng số bước tối đa 2n → O(n).',
    'Kiểu “hai đầu”: trên mảng đã sắp, l ở đầu, r ở cuối; tổng nhỏ thì tăng l, lớn thì giảm r (bài 2SUM).',
    'Kiểu “cùng chiều”: r mở rộng, l co lại khi vi phạm điều kiện (gần với cửa sổ trượt).',
    'Trộn hai dãy đã sắp: mỗi bước lấy phần tử nhỏ hơn ở đầu hai dãy.',
    'Thường phải sắp xếp trước (O(n log n)); nếu cần chỉ số gốc thì lưu cặp (giá trị, chỉ số).'],
 mau=H+'''int main() {
    vector<int> a = {1, 2, 4, 7, 11, 15};
    int x = 15, l = 0, r = a.size() - 1;
    while (l < r) {
        int s = a[l] + a[r];
        if (s == x) { cout << a[l] << ' ' << a[r] << '\\n'; break; }
        if (s < x) l++; else r--;
    }
}''',
 bai=[('Đếm cặp có tổng ≤ x','Cho n số và x. Đếm số cặp (i < j) có a[i] + a[j] ≤ x.','5 6\n1 5 2 4 3','6',H+'''int main() {
    int n; long long x; cin >> n >> x;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    long long cnt = 0; int l = 0, r = n - 1;
    while (l < r) {
        if (a[l] + a[r] <= x) { cnt += r - l; l++; }   // a[l] ghép được với mọi a[l+1..r]
        else r--;
    }
    cout << cnt << '\\n';
}'''),
      ('Trộn hai dãy','Cho hai dãy đã sắp tăng (n, m ≤ 10⁵). In dãy trộn tăng dần.','3 4\n1 4 9\n2 3 10 11','1 2 3 4 9 10 11',H+'''int main() {
    int n, m; cin >> n >> m;
    vector<int> a(n), b(m), c;
    for (auto &v : a) cin >> v;
    for (auto &v : b) cin >> v;
    int i = 0, j = 0;
    while (i < n || j < m)
        if (j == m || (i < n && a[i] <= b[j])) c.push_back(a[i++]);
        else c.push_back(b[j++]);
    for (size_t k = 0; k < c.size(); k++) cout << c[k] << (k + 1 < c.size() ? ' ' : '\\n');
}'''),
      ('Ghép đôi khiêu vũ','n bạn nam và m bạn nữ có chiều cao. Ghép một nam với một nữ nếu chênh lệch ≤ k. Tối đa bao nhiêu cặp?','3 3 1\n150 160 170\n151 175 169','2',H+'''int main() {
    int n, m, k; cin >> n >> m >> k;
    vector<int> a(n), b(m);
    for (auto &v : a) cin >> v;
    for (auto &v : b) cin >> v;
    sort(a.begin(), a.end()); sort(b.begin(), b.end());
    int i = 0, j = 0, cnt = 0;
    while (i < n && j < m) {
        if (abs(a[i] - b[j]) <= k) { cnt++; i++; j++; }
        else if (a[i] < b[j]) i++;      // a[i] quá thấp với mọi b còn lại
        else j++;
    }
    cout << cnt << '\\n';
}''')],
 tn=[('Hai con trỏ kiểu “hai đầu” cho bài tìm cặp tổng bằng x yêu cầu mảng:',['Có số phần tử chẵn','Đã được sắp xếp','Không có số âm','Không trùng nhau'],1,'Nhờ thứ tự mới biết tăng l hay giảm r.'),
     ('Khi a[l] + a[r] < x (mảng tăng dần), ta nên:',['Giảm r','Tăng l','Tăng cả hai','Dừng lại'],1,'Cần tổng lớn hơn → thay a[l] bằng số lớn hơn.'),
     ('Độ phức tạp của vòng lặp hai con trỏ (không tính sắp xếp) là:',['O(n²)','O(n)','O(log n)','O(n³)'],1,'Mỗi con trỏ đi tối đa n bước.'),
     ('Trộn hai dãy đã sắp có n và m phần tử mất:',['O(n·m)','O(n + m)','O((n + m) log(n + m))','O(1)'],1,'Mỗi bước lấy ra một phần tử.')],
 doan=[(H+'''int main() {
    vector<int> a = {1, 3, 4, 6, 9};
    int l = 0, r = 4, c = 0;
    while (l < r) {
        if (a[l] + a[r] > 8) r--;
        else { c += r - l; l++; }
    }
    cout << c << '\\n';
}''','Đếm cặp có tổng ≤ 8: (1,3),(1,4),(1,6),(3,4) = 4.'),
       (H+'''int main() {
    vector<int> a = {2, 5, 8}, b = {1, 5, 9};
    int i = 0, j = 0, same = 0;
    while (i < 3 && j < 3) {
        if (a[i] == b[j]) { same++; i++; j++; }
        else if (a[i] < b[j]) i++;
        else j++;
    }
    cout << same << '\\n';
}''','Phần tử chung của hai dãy chỉ có số 5.')],
 sua=[('Tìm cặp có tổng bằng x nhưng in ra cặp dùng cùng một phần tử hai lần (ví dụ x = 8, a = {1, 4, 6}, in “4 4”).',H+'''int main() {
    int n, x; cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    while (l <= r) {
        if (a[l] + a[r] == x) { cout << a[l] << ' ' << a[r] << '\\n'; return 0; }
        if (a[l] + a[r] < x) l++; else r--;
    }
    cout << "NO\\n";
}''',0,H+'''int main() {
    int n, x; cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    while (l < r) {                       // hai phần tử phải khác nhau
        if (a[l] + a[r] == x) { cout << a[l] << ' ' << a[r] << '\\n'; return 0; }
        if (a[l] + a[r] < x) l++; else r--;
    }
    cout << "NO\\n";
}''','Điều kiện l <= r cho phép l == r (cùng một phần tử). Phải là l < r.','3 8\n1 4 6','NO'),
      ('Đếm cặp (i < j) có tổng ≤ x nhưng thiếu một cặp mỗi lần.',H+'''int main() {
    int n, x; cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    long long cnt = 0; int l = 0, r = n - 1;
    while (l < r) {
        if (a[l] + a[r] <= x) { cnt += r - l - 1; l++; }
        else r--;
    }
    cout << cnt << '\\n';
}''',2,H+'''int main() {
    int n, x; cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    long long cnt = 0; int l = 0, r = n - 1;
    while (l < r) {
        if (a[l] + a[r] <= x) { cnt += r - l; l++; }   // các j = l+1..r: có r - l giá trị
        else r--;
    }
    cout << cnt << '\\n';
}''','Số chỉ số j trong (l, r] là r − l, không phải r − l − 1.','4 5\n1 2 3 4','4')]),
]
