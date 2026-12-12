# Kỹ thuật cơ bản lập trình C++ – chương 6–10 (Claude tự soạn).
H = '#include <bits/stdc++.h>\nusing namespace std;\n'
C2 = [
dict(n=6, slug='cua_so_truot', t='Cửa sổ trượt', mt='Xử lí mọi đoạn liên tiếp độ dài k (hoặc thỏa điều kiện) bằng cách cập nhật khi cửa sổ dịch, không tính lại từ đầu.',
 y=['Cửa sổ cố định độ dài k: tổng mới = tổng cũ + a[i] − a[i − k]; cả dãy chỉ O(n).',
    'Cửa sổ thay đổi: mở rộng r, khi vi phạm điều kiện thì co l (giống hai con trỏ cùng chiều).',
    'Đếm phần tử khác nhau trong cửa sổ: dùng mảng/map đếm, tăng khi thêm, giảm khi bỏ.',
    'Min/max trên cửa sổ: deque giữ chỉ số theo giá trị đơn điệu – mỗi phần tử vào ra một lần.',
    'Bẫy hay gặp: cửa sổ đầu tiên (i < k) chưa đủ phần tử; tổng dùng long long.'],
 mau=H+'''int main() {
    int n = 7, k = 3;
    vector<long long> a = {4, 2, 1, 7, 8, 1, 2};
    long long s = 0, best = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        s += a[i];                       // thêm phần tử mới
        if (i >= k) s -= a[i - k];       // bỏ phần tử rơi khỏi cửa sổ
        if (i >= k - 1) best = max(best, s);
    }
    cout << best << '\\n';               // 16 (1 + 7 + 8)
}''',
 bai=[('Tổng k số liên tiếp lớn nhất','Cho n số (có thể âm) và k. Tìm tổng lớn nhất của k số liên tiếp.','6 2\n-1 4 -2 5 3 -7','8',H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long s = 0, best = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        s += a[i];
        if (i >= k) s -= a[i - k];
        if (i >= k - 1) best = max(best, s);
    }
    cout << best << '\\n';
}'''),
      ('Đoạn ngắn nhất có tổng ≥ S','Cho n số dương và S. Tìm độ dài ngắn nhất của đoạn liên tiếp có tổng ≥ S (không có in 0).','6 7\n2 3 1 2 4 3','2',H+'''int main() {
    int n; long long S; cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long sum = 0; int l = 0, best = INT_MAX;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum >= S) { best = min(best, r - l + 1); sum -= a[l++]; }   // co trái khi đã đủ
    }
    cout << (best == INT_MAX ? 0 : best) << '\\n';
}'''),
      ('Min trên mọi cửa sổ','Cho n số và k. In giá trị nhỏ nhất của mỗi cửa sổ độ dài k (từ trái sang).','8 3\n1 3 -1 -3 5 3 6 7','-1 -3 -3 -3 3 3',H+'''int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    deque<int> dq;                     // chỉ số, a[] tăng dần từ đầu tới cuối deque
    vector<int> res;
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && a[dq.back()] >= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();   // rơi khỏi cửa sổ
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    for (size_t j = 0; j < res.size(); j++) cout << res[j] << (j + 1 < res.size() ? ' ' : '\\n');
}''')],
 tn=[('Khi cửa sổ độ dài k dịch sang phải một ô, tổng mới bằng:',['tổng cũ + a[i]','tổng cũ + a[i] − a[i − k]','tổng cũ − a[i]','tính lại từ đầu'],1,'Thêm phần tử vừa vào, bỏ phần tử vừa ra.'),
     ('Tính tổng mọi cửa sổ độ dài k bằng cửa sổ trượt có độ phức tạp:',['O(n·k)','O(n)','O(k)','O(n²)'],1,'Mỗi bước chỉ một phép cộng và một phép trừ.'),
     ('Cấu trúc nào hay dùng để lấy min của cửa sổ trượt trong O(1) mỗi bước?',['stack','deque đơn điệu','set','queue thường'],1,'deque giữ ứng viên tăng dần, đầu deque là min.'),
     ('Với đoạn có tổng ≥ S và mọi số dương, khi tổng đã ≥ S ta nên:',['Mở rộng r thêm','Co l lại để tìm đoạn ngắn hơn','Dừng chương trình','Đặt tổng về 0'],1,'Số dương nên bỏ bớt bên trái vẫn có thể còn đủ.')],
 doan=[(H+'''int main() {
    int a[6] = {3, 1, 4, 1, 5, 9}, k = 2, s = 0;
    for (int i = 0; i < 6; i++) {
        s += a[i];
        if (i >= k) s -= a[i - k];
        if (i >= k - 1) cout << s << ' ';
    }
    cout << '\\n';
}''','Tổng từng cặp liên tiếp: 3+1, 1+4, 4+1, 1+5, 5+9.'),
       (H+'''int main() {
    string s = "abcabcbb";
    int cnt[256] = {0}, l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        cnt[(unsigned char)s[r]]++;
        while (cnt[(unsigned char)s[r]] > 1) cnt[(unsigned char)s[l++]]--;
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
}''','Xâu con dài nhất không lặp kí tự là “abc”.')],
 sua=[('Tính tổng lớn nhất của k số liên tiếp nhưng cửa sổ đầu tiên bị tính thiếu (khi mọi số âm thì sai).',H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long s = 0, best = 0;
    for (int i = 0; i < n; i++) {
        s += a[i];
        if (i >= k) s -= a[i - k];
        if (i >= k - 1) best = max(best, s);
    }
    cout << best << '\\n';
}''',3,H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long s = 0, best = LLONG_MIN;         // không khởi tạo bằng 0
    for (int i = 0; i < n; i++) {
        s += a[i];
        if (i >= k) s -= a[i - k];
        if (i >= k - 1) best = max(best, s);
    }
    cout << best << '\\n';
}''','best = 0 khiến kết quả không bao giờ âm; phải khởi tạo bằng giá trị rất nhỏ.','3 2\n-5 -2 -9','-7'),
      ('Cửa sổ độ dài k nhưng chương trình trừ sai phần tử (bỏ phần tử còn trong cửa sổ).',H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long s = 0, best = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        s += a[i];
        if (i >= k) s -= a[i - k + 1];
        if (i >= k - 1) best = max(best, s);
    }
    cout << best << '\\n';
}''',2,H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long s = 0, best = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        s += a[i];
        if (i >= k) s -= a[i - k];          // phần tử vừa rời cửa sổ
        if (i >= k - 1) best = max(best, s);
    }
    cout << best << '\\n';
}''','Cửa sổ kết thúc ở i gồm a[i−k+1..i]; phần tử vừa ra là a[i − k].','5 2\n1 2 3 4 5','9')]),
dict(n=7, slug='tham_lam', t='Tham lam', mt='Chọn phương án tốt nhất tại mỗi bước; biết sắp xếp theo tiêu chí đúng và kiểm tra bằng phản ví dụ.',
 y=['Tham lam: mỗi bước chọn cái tốt nhất lúc đó, không quay lại sửa.',
    'Hầu hết bài tham lam bắt đầu bằng sắp xếp theo một tiêu chí – chọn đúng tiêu chí là phần khó.',
    'Chọn nhiều hoạt động không chồng nhau nhất: sắp theo thời điểm kết thúc tăng dần.',
    'Đổi tiền ít tờ nhất bằng tham lam chỉ đúng với hệ tiền “chuẩn” (1, 2, 5, 10…); với {1, 3, 4} và 6 thì sai.',
    'Trước khi tin tham lam, thử vài ví dụ nhỏ hoặc so với vét cạn.'],
 mau=H+'''int main() {
    vector<pair<int,int>> act = {{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}, {5, 9}};   // (bắt đầu, kết thúc)
    sort(act.begin(), act.end(), [](auto &x, auto &y) { return x.second < y.second; });
    int cnt = 0, last = -1;
    for (auto [s, e] : act) if (s >= last) { cnt++; last = e; }
    cout << cnt << '\\n';    // 3
}''',
 bai=[('Xếp hàng mua vé','n người, người i cần t[i] phút. Xếp thứ tự để tổng thời gian chờ (tính từ lúc mở cửa tới khi mỗi người xong) nhỏ nhất. In tổng đó.','4\n3 1 4 2','20',H+'''int main() {
    int n; cin >> n;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());              // người nhanh làm trước
    long long now = 0, total = 0;
    for (auto x : t) { now += x; total += now; }
    cout << total << '\\n';
}'''),
      ('Đổi tiền','Có các mệnh giá 1, 2, 5, 10, 20, 50, 100, 200, 500 (nghìn đồng), mỗi loại không giới hạn. Đổi n nghìn đồng ra ít tờ nhất.','289','7',H+'''int main() {
    long long n; cin >> n;
    int m[] = {500, 200, 100, 50, 20, 10, 5, 2, 1};
    long long cnt = 0;
    for (int v : m) { cnt += n / v; n %= v; }   // lấy tối đa tờ lớn nhất
    cout << cnt << '\\n';
}'''),
      ('Chọn nhiều cuộc họp nhất','n cuộc họp (bắt đầu, kết thúc). Một phòng họp; cuộc sau được bắt đầu đúng lúc cuộc trước kết thúc. Tối đa bao nhiêu cuộc?','4\n1 3\n2 5\n3 6\n6 8','3',H+'''int main() {
    int n; cin >> n;
    vector<pair<long long,long long>> a(n);
    for (auto &[s, e] : a) cin >> s >> e;
    sort(a.begin(), a.end(), [](auto &x, auto &y) { return x.second < y.second; });
    int cnt = 0; long long last = LLONG_MIN;
    for (auto [s, e] : a) if (s >= last) { cnt++; last = e; }
    cout << cnt << '\\n';
}''')],
 tn=[('Để chọn nhiều hoạt động không chồng nhau nhất, nên sắp xếp theo:',['Thời điểm bắt đầu','Thời điểm kết thúc','Độ dài hoạt động','Thứ tự nhập'],1,'Kết thúc sớm nhất để lại nhiều thời gian nhất cho các hoạt động sau.'),
     ('Với mệnh giá {1, 3, 4}, đổi 6 bằng tham lam (lấy tờ lớn nhất trước) được bao nhiêu tờ, tối ưu là bao nhiêu?',['2 và 2','3 và 2','3 và 3','2 và 3'],1,'Tham lam: 4 + 1 + 1 = 3 tờ; tối ưu: 3 + 3 = 2 tờ.'),
     ('Bài “xếp hàng tổng thời gian chờ nhỏ nhất” nên cho ai làm trước?',['Người lâu nhất','Người nhanh nhất','Người đến trước','Bất kì'],1,'Thời gian của người đầu được cộng vào mọi người sau, nên người nhanh nên đi trước.'),
     ('Cách tốt để kiểm tra một ý tưởng tham lam là:',['Nộp luôn','So với vét cạn trên nhiều ví dụ nhỏ','Chỉ thử ví dụ đề cho','Đổi sang Python'],1,'Phản ví dụ nhỏ thường lộ ra ngay khi so với vét cạn.')],
 doan=[(H+'''int main() {
    int n = 63, c = 0;
    int m[] = {25, 10, 5, 1};
    for (int v : m) { c += n / v; n %= v; }
    cout << c << '\\n';
}''','63 = 25 + 25 + 10 + 1 + 1 + 1 → 6 đồng.'),
       (H+'''int main() {
    vector<int> t = {5, 2, 8};
    sort(t.begin(), t.end());
    int now = 0, total = 0;
    for (int x : t) { now += x; total += now; }
    cout << total << '\\n';
}''','Thứ tự 2, 5, 8: các mốc xong 2, 7, 15 → tổng 24.')],
 sua=[('Chọn nhiều cuộc họp nhất nhưng sắp theo thời điểm bắt đầu nên ra kết quả sai.',H+'''int main() {
    int n; cin >> n;
    vector<pair<int,int>> a(n);
    for (auto &[s, e] : a) cin >> s >> e;
    sort(a.begin(), a.end());
    int cnt = 0, last = -1;
    for (auto [s, e] : a) if (s >= last) { cnt++; last = e; }
    cout << cnt << '\\n';
}''',3,H+'''int main() {
    int n; cin >> n;
    vector<pair<int,int>> a(n);
    for (auto &[s, e] : a) cin >> s >> e;
    sort(a.begin(), a.end(), [](auto &x, auto &y) { return x.second < y.second; });   // theo giờ kết thúc
    int cnt = 0, last = -1;
    for (auto [s, e] : a) if (s >= last) { cnt++; last = e; }
    cout << cnt << '\\n';
}''','Sắp theo giờ bắt đầu có thể chọn trúng một cuộc họp rất dài chặn mất các cuộc khác. Phải sắp theo giờ kết thúc.','3\n0 10\n1 2\n3 4','2'),
      ('Tổng thời gian chờ của 10⁵ người, mỗi người tới 10⁹ phút, bị âm.',H+'''int main() {
    int n; cin >> n;
    vector<int> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());
    int now = 0, total = 0;
    for (int x : t) { now += x; total += now; }
    cout << total << '\\n';
}''',1,H+'''int main() {
    int n; cin >> n;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());
    long long now = 0, total = 0;
    for (auto x : t) { now += x; total += now; }
    cout << total << '\\n';
}''','now và total vượt int; dùng long long.','2\n1000000000 1000000000','3000000000')]),
dict(n=8, slug='quy_hoach_dong', t='Quy hoạch động', mt='Chia bài toán thành bài toán con, lưu kết quả, xây dựng từ nhỏ tới lớn.',
 y=['Ba bước: định nghĩa dp[i] (nghĩa là gì) → công thức truy hồi → giá trị cơ sở và thứ tự tính.',
    'Leo cầu thang 1 hoặc 2 bậc: dp[i] = dp[i − 1] + dp[i − 2].',
    'Dãy con tăng dài nhất: dp[i] = 1 + max dp[j] với j < i, a[j] < a[i] (O(n²)).',
    'Cái túi 0/1: dp[w] = max(dp[w], dp[w − c] + v), duyệt w từ lớn xuống để mỗi đồ dùng một lần.',
    'Khác với đệ quy thuần: mỗi trạng thái chỉ tính một lần → nhanh hơn rất nhiều.'],
 mau=H+'''int main() {
    int n = 10;
    vector<long long> dp(n + 1);
    dp[0] = 1; dp[1] = 1;                       // cơ sở
    for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    cout << dp[n] << '\\n';                      // số cách leo 10 bậc = 89
}''',
 bai=[('Dãy con tăng dài nhất','Cho dãy n số (n ≤ 5000). Tìm độ dài dãy con (không cần liên tiếp) tăng ngặt dài nhất.','8\n10 9 2 5 3 7 101 18','4',H+'''int main() {
    int n; cin >> n;
    vector<int> a(n), dp(n, 1);
    for (auto &x : a) cin >> x;
    int best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++)
            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);   // nối a[i] sau dãy kết thúc ở j
        best = max(best, dp[i]);
    }
    cout << best << '\\n';
}'''),
      ('Cái túi','n đồ vật, đồ i nặng w[i], giá trị v[i]. Túi chứa tối đa W. Tổng giá trị lớn nhất? (n ≤ 100, W ≤ 10⁵)','3 5\n2 3\n3 4\n4 5','7',H+'''int main() {
    int n, W; cin >> n >> W;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int w; long long v; cin >> w >> v;
        for (int c = W; c >= w; c--)                 // duyệt ngược: mỗi đồ dùng một lần
            dp[c] = max(dp[c], dp[c - w] + v);
    }
    cout << dp[W] << '\\n';
}'''),
      ('Đường đi trên lưới','Lưới m × n có số tiền ở mỗi ô. Đi từ góc trái trên xuống góc phải dưới, chỉ sang phải hoặc xuống. Tổng tiền lớn nhất?','3 3\n1 3 1\n1 5 1\n4 2 1','12',H+'''int main() {
    int m, n; cin >> m >> n;
    vector<vector<long long>> a(m, vector<long long>(n)), dp(m, vector<long long>(n));
    for (auto &r : a) for (auto &x : r) cin >> x;
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) {
            long long best = LLONG_MIN;
            if (i > 0) best = max(best, dp[i - 1][j]);
            if (j > 0) best = max(best, dp[i][j - 1]);
            dp[i][j] = a[i][j] + (best == LLONG_MIN ? 0 : best);
        }
    cout << dp[m - 1][n - 1] << '\\n';
}''')],
 tn=[('Điểm khác biệt chính của quy hoạch động so với đệ quy thuần là:',['Không dùng mảng','Mỗi bài toán con chỉ tính một lần','Luôn dùng đệ quy','Không cần trường hợp cơ sở'],1,'Lưu lại kết quả bài toán con để dùng lại.'),
     ('Cái túi 0/1 với mảng một chiều dp[c] phải duyệt c theo chiều nào?',['Từ nhỏ tới lớn','Từ lớn xuống nhỏ','Chiều nào cũng được','Ngẫu nhiên'],1,'Duyệt tăng thì dp[c − w] có thể đã dùng đồ i → đồ i bị lấy nhiều lần.'),
     ('Số cách leo 5 bậc (mỗi lần 1 hoặc 2 bậc) là:',['5','8','13','10'],1,'1, 1, 2, 3, 5, 8.'),
     ('Bước đầu tiên khi giải bài quy hoạch động là:',['Viết vòng lặp','Định nghĩa trạng thái dp[...] nghĩa là gì','Khai báo mảng thật lớn','Sắp xếp dữ liệu'],1,'Không rõ dp nghĩa là gì thì không viết được công thức.')],
 doan=[(H+'''int main() {
    int dp[8];
    dp[0] = 1; dp[1] = 1; dp[2] = 2;
    for (int i = 3; i < 8; i++) dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3];
    cout << dp[7] << '\\n';
}''','Leo 1, 2 hoặc 3 bậc: 1, 1, 2, 4, 7, 13, 24, 44.'),
       (H+'''int main() {
    int a[5] = {3, 1, 4, 1, 5}, dp[5], best = 0;
    for (int i = 0; i < 5; i++) {
        dp[i] = a[i];
        if (i >= 2) dp[i] = max(dp[i], dp[i - 2] + a[i]);
        if (i >= 3) dp[i] = max(dp[i], dp[i - 3] + a[i]);
        best = max(best, dp[i]);
    }
    cout << best << '\\n';
}''','Chọn các số không kề nhau có tổng lớn nhất: 3 + 4 + 5 = 12.')],
 sua=[('Cái túi 0/1 nhưng một đồ vật bị lấy nhiều lần (kết quả quá lớn).',H+'''int main() {
    int n, W; cin >> n >> W;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int w; long long v; cin >> w >> v;
        for (int c = w; c <= W; c++)
            dp[c] = max(dp[c], dp[c - w] + v);
    }
    cout << dp[W] << '\\n';
}''',0,H+'''int main() {
    int n, W; cin >> n >> W;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int w; long long v; cin >> w >> v;
        for (int c = W; c >= w; c--)          // duyệt ngược
            dp[c] = max(dp[c], dp[c - w] + v);
    }
    cout << dp[W] << '\\n';
}''','Duyệt c tăng dần thì dp[c − w] đã gồm đồ i, nên đồ i được lấy lại. Phải duyệt từ W xuống.','1 10\n3 5','5'),
      ('Đếm số cách leo n bậc nhưng kết quả luôn bằng 0.',H+'''int main() {
    int n; cin >> n;
    vector<long long> dp(n + 2, 0);
    for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    cout << dp[n] << '\\n';
}''',3,H+'''int main() {
    int n; cin >> n;
    vector<long long> dp(n + 2, 0);
    dp[0] = 1; dp[1] = 1;                  // giá trị cơ sở
    for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    cout << dp[n] << '\\n';
}''','Thiếu giá trị cơ sở dp[0] = dp[1] = 1 nên mọi giá trị đều bằng 0.','6','13')]),
dict(n=9, slug='loang', t='Kỹ thuật loang', mt='Duyệt lưới ô vuông bằng BFS/DFS: đếm vùng liên thông, tìm đường ngắn nhất.',
 y=['Mỗi ô là một đỉnh, kề với 4 ô chung cạnh (dùng mảng dx[] = {1, −1, 0, 0}, dy[] = {0, 0, 1, −1}).',
    'Đếm vùng: duyệt mọi ô, gặp ô chưa thăm thì loang từ đó và tăng biến đếm.',
    'BFS từ một ô cho khoảng cách ngắn nhất (số bước) tới mọi ô khác – đi theo từng lớp.',
    'Luôn kiểm tra ô mới còn trong lưới (0 ≤ x < m, 0 ≤ y < n) trước khi truy cập mảng.',
    'Đánh dấu “đã thăm” ngay khi đưa vào hàng đợi, nếu không một ô có thể vào hàng đợi nhiều lần.',
    'DFS đệ quy trên lưới lớn (10⁶ ô) có thể tràn ngăn xếp – dùng BFS hoặc stack tự quản lí.'],
 mau=H+'''int m, n; vector<string> g;
int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
void fill(int sx, int sy) {                // loang bằng BFS, đổi '.' thành '#'
    queue<pair<int,int>> q; q.push({sx, sy}); g[sx][sy] = '#';
    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int d = 0; d < 4; d++) {
            int u = x + dx[d], v = y + dy[d];
            if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] == '.') { g[u][v] = '#'; q.push({u, v}); }
        }
    }
}
int main() {
    cin >> m >> n; g.resize(m);
    for (auto &r : g) cin >> r;
    int cnt = 0;
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) if (g[i][j] == '.') { cnt++; fill(i, j); }
    cout << cnt << '\\n';
}''',
 bai=[('Đếm số hồ','Lưới m × n gồm “.” (nước) và “#” (đất). Hai ô nước chung cạnh thuộc cùng một hồ. Đếm số hồ.','4 5\n..#..\n.##..\n#...#\n##.##','2',H+'''int m, n; vector<string> g;
int main() {
    cin >> m >> n; g.resize(m);
    for (auto &r : g) cin >> r;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1}, cnt = 0;
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) if (g[i][j] == '.') {
        cnt++;
        queue<pair<int,int>> q; q.push({i, j}); g[i][j] = '#';
        while (!q.empty()) {
            auto [x, y] = q.front(); q.pop();
            for (int d = 0; d < 4; d++) {
                int u = x + dx[d], v = y + dy[d];
                if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] == '.') { g[u][v] = '#'; q.push({u, v}); }
            }
        }
    }
    cout << cnt << '\\n';
}'''),
      ('Đường ngắn nhất trong mê cung','Lưới gồm “.” (đi được), “#” (tường), một ô S và một ô T. Mỗi bước sang ô kề cạnh. Số bước ít nhất từ S tới T (không tới được in −1).','3 4\nS.#.\n.##.\n...T','5',H+'''int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (auto &r : g) cin >> r;
    vector<vector<int>> d(m, vector<int>(n, -1));
    queue<pair<int,int>> q; int tx = 0, ty = 0;
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) {
        if (g[i][j] == 'S') { d[i][j] = 0; q.push({i, j}); }
        if (g[i][j] == 'T') { tx = i; ty = j; }
    }
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int u = x + dx[k], v = y + dy[k];
            if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] != '#' && d[u][v] < 0) { d[u][v] = d[x][y] + 1; q.push({u, v}); }
        }
    }
    cout << d[tx][ty] << '\\n';
}'''),
      ('Hồ lớn nhất','Lưới như bài đếm hồ. In diện tích (số ô) của hồ lớn nhất (không có hồ in 0).','4 5\n..#..\n.##..\n#...#\n##.##','8',H+'''int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (auto &r : g) cin >> r;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1}, best = 0;
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) if (g[i][j] == '.') {
        int area = 0;
        stack<pair<int,int>> st; st.push({i, j}); g[i][j] = '#';
        while (!st.empty()) {
            auto [x, y] = st.top(); st.pop(); area++;
            for (int d = 0; d < 4; d++) {
                int u = x + dx[d], v = y + dy[d];
                if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] == '.') { g[u][v] = '#'; st.push({u, v}); }
            }
        }
        best = max(best, area);
    }
    cout << best << '\\n';
}''')],
 tn=[('Thuật toán nào cho số bước ít nhất từ một ô tới các ô khác trên lưới (mỗi bước bằng nhau)?',['DFS','BFS','Sắp xếp','Tham lam'],1,'BFS đi theo từng lớp khoảng cách tăng dần.'),
     ('Một ô trên lưới (không ở biên) có bao nhiêu ô kề chung cạnh?',['2','4','6','8'],1,'Trên, dưới, trái, phải.'),
     ('Nên đánh dấu một ô là “đã thăm” khi nào trong BFS?',['Khi lấy ra khỏi hàng đợi','Ngay khi đưa vào hàng đợi','Cuối chương trình','Không cần đánh dấu'],1,'Nếu đợi tới lúc lấy ra, một ô có thể bị đẩy vào hàng đợi nhiều lần.'),
     ('Điều kiện cần kiểm tra trước khi truy cập g[u][v] là:',['u, v là số chẵn','0 ≤ u < m và 0 ≤ v < n','u = v','g[u][v] khác 0'],1,'Ra ngoài lưới sẽ truy cập vùng nhớ không hợp lệ.')],
 doan=[(H+'''int main() {
    vector<string> g = {"#..", ".#.", "..#"};
    int c = 0;
    for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) if (g[i][j] == '.') {
        c++;
        queue<pair<int,int>> q; q.push({i, j}); g[i][j] = '#';
        int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
        while (!q.empty()) {
            auto [x, y] = q.front(); q.pop();
            for (int d = 0; d < 4; d++) {
                int u = x + dx[d], v = y + dy[d];
                if (u >= 0 && u < 3 && v >= 0 && v < 3 && g[u][v] == '.') { g[u][v] = '#'; q.push({u, v}); }
            }
        }
    }
    cout << c << '\\n';
}''','Đường chéo “#” chia lưới thành vùng trên phải và vùng dưới trái.'),
       (H+'''int main() {
    int m = 3, n = 3;
    vector<vector<int>> d(m, vector<int>(n, -1));
    queue<pair<int,int>> q; q.push({0, 0}); d[0][0] = 0;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int u = x + dx[k], v = y + dy[k];
            if (u >= 0 && u < m && v >= 0 && v < n && d[u][v] < 0) { d[u][v] = d[x][y] + 1; q.push({u, v}); }
        }
    }
    cout << d[2][2] << ' ' << d[1][2] << '\\n';
}''','Lưới trống: khoảng cách = |Δhàng| + |Δcột|.')],
 sua=[('Đếm hồ nhưng chương trình lỗi khi hồ chạm mép lưới (truy cập ngoài mảng).',H+'''int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (auto &r : g) cin >> r;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1}, cnt = 0;
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) if (g[i][j] == '.') {
        cnt++;
        queue<pair<int,int>> q; q.push({i, j}); g[i][j] = '#';
        while (!q.empty()) {
            auto [x, y] = q.front(); q.pop();
            for (int d = 0; d < 4; d++) {
                int u = x + dx[d], v = y + dy[d];
                if (u >= 0 && u <= m && v >= 0 && v <= n && g[u][v] == '.') { g[u][v] = '#'; q.push({u, v}); }
            }
        }
    }
    cout << cnt << '\\n';
}''',2,H+'''int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (auto &r : g) cin >> r;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1}, cnt = 0;
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) if (g[i][j] == '.') {
        cnt++;
        queue<pair<int,int>> q; q.push({i, j}); g[i][j] = '#';
        while (!q.empty()) {
            auto [x, y] = q.front(); q.pop();
            for (int d = 0; d < 4; d++) {
                int u = x + dx[d], v = y + dy[d];
                if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] == '.') { g[u][v] = '#'; q.push({u, v}); }
            }
        }
    }
    cout << cnt << '\\n';
}''','Chỉ số hợp lệ là 0..m−1 và 0..n−1; dùng u < m, v < n chứ không phải ≤.','2 2\n..\n..','1'),
      ('Tìm số bước ít nhất từ góc trái trên tới góc phải dưới; khi không tới được phải in −1 nhưng chương trình in 0 (và ô xuất phát bị thăm lại).',H+'''int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (auto &r : g) cin >> r;
    vector<vector<int>> d(m, vector<int>(n, 0));
    queue<pair<int,int>> q; q.push({0, 0});
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int u = x + dx[k], v = y + dy[k];
            if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] == '.' && d[u][v] == 0) { d[u][v] = d[x][y] + 1; q.push({u, v}); }
        }
    }
    cout << d[m - 1][n - 1] << '\\n';
}''',3,H+'''int main() {
    int m, n; cin >> m >> n;
    vector<string> g(m);
    for (auto &r : g) cin >> r;
    vector<vector<int>> d(m, vector<int>(n, -1));   // -1 = chưa thăm
    queue<pair<int,int>> q; q.push({0, 0}); d[0][0] = 0;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int u = x + dx[k], v = y + dy[k];
            if (u >= 0 && u < m && v >= 0 && v < n && g[u][v] == '.' && d[u][v] < 0) { d[u][v] = d[x][y] + 1; q.push({u, v}); }
        }
    }
    cout << d[m - 1][n - 1] << '\\n';
}''','Dùng 0 làm “chưa thăm” nên không phân biệt được “chưa tới được” với “khoảng cách 0”, và ô xuất phát bị thăm lại. Khởi tạo −1 và đánh dấu ô xuất phát.','2 2\n.#\n#.','-1')]),
dict(n=10, slug='tong_hop', t='Bài tập tổng hợp', mt='Nhận ra kĩ thuật phù hợp từ giới hạn đề bài và phối hợp nhiều kĩ thuật trong một bài.',
 y=['Đọc giới hạn để đoán độ phức tạp: n ≤ 20 → vét/bitmask; n ≤ 5000 → O(n²); n ≤ 2·10⁵ → O(n log n); n ≤ 10⁷ → O(n).',
    '“Tổng đoạn”, “nhiều truy vấn” → mảng cộng dồn. “Lớn nhất/nhỏ nhất thỏa điều kiện đơn điệu” → chặt nhị phân theo kết quả.',
    '“Đoạn liên tiếp”, “độ dài k” → cửa sổ trượt / hai con trỏ. “Đếm cách”, “tối ưu từng bước phụ thuộc bước trước” → quy hoạch động.',
    '“Lưới”, “vùng liên thông”, “số bước ít nhất” → loang BFS/DFS.',
    'Luôn kiểm tra: tràn số (long long), biên mảng, trường hợp n = 1, kết quả không tồn tại.'],
 mau=H+'''// Khung chung cho bài thi
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // freopen("BAI.INP", "r", stdin); freopen("BAI.OUT", "w", stdout);  // nếu đề yêu cầu file
    long long n; cin >> n;
    cout << n << '\\n';
}''',
 bai=[('Số nguyên tố trong đoạn','Cho q truy vấn (a, b) với 1 ≤ a ≤ b ≤ 10⁶. Đếm số nguyên tố trong [a, b]. (Sàng + cộng dồn)','3\n1 10\n11 20\n2 2','4\n4\n1',H+'''int main() {
    const int N = 1000000;
    vector<bool> isP(N + 1, true); isP[0] = isP[1] = false;
    for (long long i = 2; i * i <= N; i++) if (isP[i]) for (long long j = i * i; j <= N; j += i) isP[j] = false;
    vector<int> p(N + 1, 0);
    for (int i = 1; i <= N; i++) p[i] = p[i - 1] + isP[i];      // số nguyên tố ≤ i
    int q; cin >> q;
    while (q--) { int a, b; cin >> a >> b; cout << p[b] - p[a - 1] << '\\n'; }
}'''),
      ('Chia dãy thành k đoạn','Chia dãy n số dương thành k đoạn liên tiếp sao cho tổng lớn nhất của một đoạn là nhỏ nhất. (Chặt nhị phân + tham lam)','5 3\n7 2 5 10 8','14',H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    auto ok = [&](long long lim) {       // chia được thành ≤ k đoạn, mỗi đoạn ≤ lim?
        int parts = 1; long long s = 0;
        for (auto x : a) {
            if (x > lim) return false;
            if (s + x > lim) { parts++; s = 0; }
            s += x;
        }
        return parts <= k;
    };
    long long lo = 1, hi = accumulate(a.begin(), a.end(), 0LL), ans = hi;
    while (lo <= hi) { long long mid = lo + (hi - lo) / 2; if (ok(mid)) { ans = mid; hi = mid - 1; } else lo = mid + 1; }
    cout << ans << '\\n';
}'''),
      ('Đoạn dài nhất có tổng ≤ S','Cho n số không âm và S. Tìm độ dài đoạn liên tiếp dài nhất có tổng ≤ S. (Hai con trỏ)','6 7\n3 1 2 1 4 1','4',H+'''int main() {
    int n; long long S; cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long sum = 0; int l = 0, best = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum > S) sum -= a[l++];
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
}''')],
 tn=[('n ≤ 2·10⁵ và cần trả lời 2·10⁵ truy vấn tổng đoạn. Kĩ thuật phù hợp là:',['Vét cạn từng truy vấn','Mảng cộng dồn','Đệ quy','Loang'],1,'O(n + q) thay vì O(n·q) ≈ 4·10¹⁰.'),
     ('“Tìm thời gian nhỏ nhất để làm xong, biết càng nhiều thời gian càng dễ xong” gợi ý kĩ thuật:',['Chặt nhị phân theo kết quả','Quy hoạch động cái túi','Loang','Sàng nguyên tố'],0,'Điều kiện đơn điệu theo đáp án → chặt nhị phân.'),
     ('Bài “số bước ít nhất để thoát mê cung” dùng:',['Tham lam','BFS (loang)','Cộng dồn','Hai con trỏ'],1,'Mỗi bước có giá bằng nhau → BFS.'),
     ('n ≤ 20 và cần thử mọi cách chọn tập con. Số trường hợp khoảng:',['400','10⁶','10¹²','20'],1,'2²⁰ ≈ 10⁶, vét được.')],
 doan=[(H+'''int main() {
    vector<int> a = {2, 7, 1, 8, 2, 8};
    vector<int> p(7, 0);
    for (int i = 1; i <= 6; i++) p[i] = p[i - 1] + a[i - 1];
    int best = 0;
    for (int i = 3; i <= 6; i++) best = max(best, p[i] - p[i - 3]);
    cout << best << '\\n';
}''','Tổng 3 số liên tiếp lớn nhất: 1 + 8 + 2 = 11, 8 + 2 + 8 = 18.'),
       (H+'''int main() {
    int cnt = 0;
    for (int n = 2; n <= 30; n++) {
        bool p = true;
        for (int d = 2; d * d <= n; d++) if (n % d == 0) { p = false; break; }
        if (p) cnt++;
    }
    cout << cnt << '\\n';
}''','Số nguyên tố ≤ 30: 2 3 5 7 11 13 17 19 23 29.')],
 sua=[('Đếm số nguyên tố trong [a, b] nhưng luôn thiếu khi a là số nguyên tố.',H+'''int main() {
    const int N = 100;
    vector<bool> isP(N + 1, true); isP[0] = isP[1] = false;
    for (int i = 2; i * i <= N; i++) if (isP[i]) for (int j = i * i; j <= N; j += i) isP[j] = false;
    vector<int> p(N + 1, 0);
    for (int i = 1; i <= N; i++) p[i] = p[i - 1] + isP[i];
    int a, b; cin >> a >> b;
    cout << p[b] - p[a] << '\\n';
}''',2,H+'''int main() {
    const int N = 100;
    vector<bool> isP(N + 1, true); isP[0] = isP[1] = false;
    for (int i = 2; i * i <= N; i++) if (isP[i]) for (int j = i * i; j <= N; j += i) isP[j] = false;
    vector<int> p(N + 1, 0);
    for (int i = 1; i <= N; i++) p[i] = p[i - 1] + isP[i];
    int a, b; cin >> a >> b;
    cout << p[b] - p[a - 1] << '\\n';       // giữ lại a
}''','Phải trừ p[a − 1] để đoạn [a, b] gồm cả a.','2 10','4'),
      ('Chặt nhị phân tìm giới hạn nhỏ nhất nhưng in ra giá trị lớn hơn đáp án 1 đơn vị.',H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    auto ok = [&](long long lim) {
        int parts = 1; long long s = 0;
        for (auto x : a) { if (x > lim) return false; if (s + x > lim) { parts++; s = 0; } s += x; }
        return parts <= k;
    };
    long long lo = 1, hi = 1e15;
    while (lo <= hi) { long long mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid - 1; else lo = mid + 1; }
    cout << lo + 1 << '\\n';
}''',3,H+'''int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    auto ok = [&](long long lim) {
        int parts = 1; long long s = 0;
        for (auto x : a) { if (x > lim) return false; if (s + x > lim) { parts++; s = 0; } s += x; }
        return parts <= k;
    };
    long long lo = 1, hi = 1e15;
    while (lo <= hi) { long long mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid - 1; else lo = mid + 1; }
    cout << lo << '\\n';                     // lo chính là giá trị nhỏ nhất thỏa
}''','Khi vòng lặp dừng, lo là giá trị nhỏ nhất làm ok() đúng; cộng thêm 1 là sai.','5 3\n7 2 5 10 8','14')]),
]
