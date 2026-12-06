"""E2E: tab C++ – bài cắt đoạn (chặt nhị phân), chạy thử, chép code, tự lưu."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
import random;random.seed(3)
srv=subprocess.Popen(['python3','-m','http.server','8766','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
def brute(K,a):
    R=min(max(a),sum(a)//K);r=0
    for x in range(1,R+1):
        if sum(v//x for v in a)>=K:r=x
    return r
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':1000});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8766/index.html#tong-quan');pg.wait_for_timeout(800)
    ok(pg.locator('nav a[href="#cpp"]').count()>=1,'có tab C++')
    pg.click('#khbtn');ok(pg.is_visible('#khmenu'),'mở cửa sổ Khóa học');pg.click('#khmenu a[data-v="cpp"]');pg.wait_for_timeout(300);ok(pg.is_visible('#cpp') and not pg.is_visible('#khmenu') and 'C++' in pg.inner_text('#khbtn'),'chọn C++ từ Khóa học')
    pg.click('#khbtn');pg.keyboard.press('Escape');ok(not pg.is_visible('#khmenu'),'Esc đóng cửa sổ')
    pg.goto('http://localhost:8766/index.html#cpp');pg.wait_for_timeout(300);ok(pg.is_visible('#cpp') and 'Cắt dây điện' in pg.inner_text('#cpp'),'mở tab C++')
    pg.click('#cpp a.cppcard[href="#cpp-cat-day-dien"]');pg.wait_for_timeout(300);ok(pg.is_visible('#cpp-cat-day-dien') and 'Cắt dây điện' in pg.inner_text('#cpp-cat-day-dien h1'),'mở trang bài Cắt dây điện');ok('C++' in pg.inner_text('#khbtn'),'vẫn ở khóa C++')
    ok(pg.locator('#cpp-cat-day-dien .cppcode .kw').count()>10,'tô màu code');ok('Check(long long x)' in pg.inner_text('#cpp-cat-day-dien-ban'),'có code của bạn');ok('547' in pg.inner_text('#cpp-cat-day-dien-de'),'đề đúng ví dụ 547')
    pg.click('#cpp-cat-day-dien-go');t=pg.inner_text('#cpp-cat-day-dien-out');ok('x = 200' in t,'ví dụ 802 743 547 539, K=11 → 200')
    pg.click('#cpp-cat-day-dien-ex');t=pg.inner_text('#cpp-cat-day-dien-out');ok('x = 5' in t and pg.locator('#cpp-cat-day-dien .cppstrip i').count()==6,'ví dụ nhỏ → 5, dải 6 ô')
    bad=0
    for _ in range(60):
        a=[random.randint(1,300) for _ in range(random.randint(1,8))];K=random.randint(1,40)
        got=pg.evaluate('([K,a])=>{const h=window.CPP_run(K,a);return +(/Đáp án: x = (\\d+)/.exec(h.replace(/<[^>]+>/g,""))[1])}',[K,a])
        if got!=brute(K,a):bad+=1;print('  sai',K,a,got,brute(K,a))
    ok(bad==0,'60 bộ ngẫu nhiên khớp vét cạn')
    pg.fill('#cpp-cat-day-dien-K','5');pg.fill('#cpp-cat-day-dien-A','1 1');pg.click('#cpp-cat-day-dien-go');ok('x = 0' in pg.inner_text('#cpp-cat-day-dien-out'),'tổng < K → 0')
    pg.fill('#cpp-cat-day-dien-K','3');pg.fill('#cpp-cat-day-dien-A','1000000000 999999999 123456789');pg.click('#cpp-cat-day-dien-go');t=pg.inner_text('#cpp-cat-day-dien-out');ok('quá nhiều' in t and 'x = 500000000' in t,'số lớn: chỉ chạy chặt nhị phân')
    # bài 2: xếp trứng
    pg.goto('http://localhost:8766/index.html#cpp');pg.wait_for_timeout(200);ok(pg.locator('#cpp a.cppcard').count()==4,'danh sách có 4 bài')
    pg.click('#cpp a.cppcard[href="#cpp-xep-trung"]');pg.wait_for_timeout(300);ok(pg.is_visible('#cpp-xep-trung') and 'Bài 2' in pg.inner_text('#cpp-xep-trung .eyebrow'),'mở bài Xếp trứng')
    ok('if (Check(x))' in pg.inner_text('#cpp-xep-trung-ban') and '6' in pg.inner_text('#cpp-xep-trung-de pre'),'đề + code của bạn')
    ok(pg.locator('#cpp-xep-trung-code-ban2').count()==1 and 'break;' in pg.inner_text('#cpp-xep-trung-code-ban2') and 'Quá thời gian' in pg.inner_text('#cpp-xep-trung-ban'),'có cách vét của bạn + nhận xét')
    pg.click('#cpp-xep-trung-go');t=pg.inner_text('#cpp-xep-trung-out');ok('K = 12' in t and '6 + 5 = 11' in t and '4 + 8 = 12' in t,'ví dụ → 12, vẽ thùng')
    ok(pg.locator('#cpp-xep-trung-out .egg.over').count()==1,'K = 11 thừa một thùng tô đỏ')
    bad=0
    def cnt(a,K):
        c,cur=1,0
        for v in a:
            if cur+v>K:c+=1;cur=v
            else:cur+=v
        return c
    for _ in range(60):
        a=[random.randint(1,50) for _ in range(random.randint(1,9))];M=random.randint(1,6);K=max(a)
        while cnt(a,K)>M:K+=1
        got=pg.evaluate('([M,a])=>{const h=window.CPP_run2(M,a);return +(/Đáp án: K = (\\d+)/.exec(h.replace(/<[^>]+>/g,""))[1])}',[M,a])
        if got!=K:bad+=1;print('  sai',M,a,got,K)
    ok(bad==0,'xếp trứng: 60 bộ ngẫu nhiên khớp vét cạn')
    pg.click('#cpp-xep-trung-ex');ok('Đáp án: K' in pg.inner_text('#cpp-xep-trung-out'),'ví dụ khác')
    # bài 3: đếm cặp
    pg.goto('http://localhost:8766/index.html#cpp-cap-chia-het');pg.wait_for_timeout(300);ok(pg.is_visible('#cpp-cap-chia-het') and pg.locator('#cpp-cap-chia-het .nvnav a').count()==9,'bài 3: trang + 9 mục (không có Code của bạn)')
    ok('chan * (chan - 1) / 2' in pg.inner_text('#cpp-cap-chia-het-c2') and 'dem += cnt[can]' in pg.inner_text('#cpp-cap-chia-het-c3') and pg.locator('#cpp-cap-chia-het-c4').count()==1,'code 2 slide + cách đếm nhóm')
    pg.click('#cpp-cap-chia-het-go');t=pg.inner_text('#cpp-cap-chia-het-out');ok('Số cặp: 4' in t and 'khớp' in t,'ví dụ 1..5, k=2 → 4')
    pg.click('#cpp-cap-chia-het-ex');ok('Số cặp: 5' in pg.inner_text('#cpp-cap-chia-het-out'),'k=3, 1..6 → 5')
    bad=0
    for _ in range(80):
        k=random.choice([1,2,3,4,5,6,7,10]);a=[random.randint(-30,30) for _ in range(random.randint(1,12))]
        e=sum(1 for i in range(len(a)) for j in range(i+1,len(a)) if (a[i]+a[j])%k==0)
        got=pg.evaluate('([k,a])=>{const h=window.CPP_run3(k,a);return +(/Số cặp: (\\d+)/.exec(h.replace(/<[^>]+>/g,""))[1])}',[k,a])
        if got!=e:bad+=1;print('  sai',k,a,got,e)
    ok(bad==0,'đếm cặp: 80 bộ ngẫu nhiên (có số âm) khớp vét')
    # bài 4: trạm quan trắc
    pg.goto('http://localhost:8766/index.html#cpp-tram-quan-trac');pg.wait_for_timeout(300);pg.click('#cpp-tram-quan-trac-go');t=pg.inner_text('#cpp-tram-quan-trac-out')
    ok('M = 13' in t and '4 + 2 + 7 = 13' in t and 'robot' in t and 'thùng' not in t,'trạm quan trắc ví dụ 1 → 13, chữ “robot”')
    pg.click('#cpp-tram-quan-trac-ex');ok('M = 9' in pg.inner_text('#cpp-tram-quan-trac-out'),'ví dụ 2 → 9')
    ok('Xếp trứng' in pg.inner_text('#cpp-tram-quan-trac-c1'),'chỉ ra cùng dạng Xếp trứng')
    pg.goto('http://localhost:8766/index.html#cpp-cat-day-dien');pg.wait_for_timeout(200)
    pg.fill('#cpp-cat-day-dien textarea[data-k="cpp-cat-day-dien-1"]','true');pg.reload();pg.wait_for_timeout(500);ok(pg.input_value('#cpp-cat-day-dien textarea[data-k="cpp-cat-day-dien-1"]')=='true','câu trả lời tự lưu')
    pg.keyboard.press('/');pg.keyboard.type('chat nhi phan');pg.wait_for_timeout(400);ok('nhị phân' in pg.inner_text('#cmdl'),'tìm qua bảng lệnh');pg.keyboard.press('Escape')
    pg.goto('http://localhost:8766/index.html#ghi-nho');pg.wait_for_timeout(300);ok('mid an toàn' in pg.inner_text('#ghi-nho'),'thẻ ghi nhớ C++')
    pg.set_viewport_size({'width':390,'height':844});pg.goto('http://localhost:8766/index.html#cpp-cat-day-dien');pg.reload();pg.wait_for_timeout(500);pg.click('#cpp-cat-day-dien-go');w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'cpp-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
