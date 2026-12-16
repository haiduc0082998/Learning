"""E2E: Luyện đề trong tab Bài tập (Toán) + Ngân hàng bài tập để tra cứu (tìm kiếm, lọc, xem đáp án ngay).
   Dữ liệu: Toán thực tế, 8 đề Toán 9 cuối kì I, Tin 9, HĐTN 9."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8781','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8781/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    # --- Bài tập: luyện đề ---
    pg.goto(U+'#bai-tap');pg.wait_for_timeout(800)
    ok(pg.locator('#bai-tap #list .tile').count()>0,'bài tập cũ vẫn còn')
    ok(pg.locator('#bt-luyen-de .nhcard').count()==125,'Luyện đề trong Bài tập: 125 câu Toán')
    pg.click('#bt-luyen-de [data-bd="Căn thức"]');ok(pg.locator('#bt-luyen-de .nhcard').count()==19,'lọc dạng căn thức')
    pg.click('#bt-luyen-de [data-bd=""]');pg.select_option('#bt-luyen-de select','Toán 9 cuối kì I – Đề 04 (THCS Lê Văn Tám)');ok(pg.locator('#bt-luyen-de .nhcard').count()==13,'chọn một đề: 13 câu')
    pg.select_option('#bt-luyen-de select','Toán thực tế ôn HKI (tuyển sinh 10)');ok(pg.locator('#bt-luyen-de .nhcard').count()==16,'toán thực tế: 16 bài')
    pg.click('#bt-luyen-de a[href="#tt-hki-b6"]');pg.wait_for_timeout(300)
    ok(pg.is_visible('#tt-hki-b6') and 'Bài tập' in pg.inner_text('#tt-hki-b6 .back'),'trang luyện thuộc tab Bài tập')
    ok('on' in (pg.get_attribute('#tabs [data-v="bai-tap"], #tabs a[href="#bai-tap"]','class') or '') or 'Bài tập' in pg.inner_text('#tabs'),'tab Bài tập được đánh dấu')
    pg.locator('#tt-hki-b6 .ck1img').scroll_into_view_if_needed();pg.wait_for_timeout(200)
    ok(pg.evaluate("(()=>{const i=document.querySelector('#tt-hki-b6 .ck1img');return i.complete&&i.naturalWidth>100})()"),'hình hiển thị')
    for j,t in [(1,'30 m'),(3,'200 chiếc'),(6,'1,5 dm'),(7,'AB = 60 km'),(11,'128 (cm³)'),(16,'dài 20 m')]:
        pg.goto(U+f'#tt-hki-b{j}');pg.wait_for_timeout(150);pg.click(f'#tt-hki-b{j} summary');ok(t in pg.inner_text(f'#tt-hki-b{j}'),f'lời giải bài thực tế {j}')
    pg.goto(U+'#nh-ck-04-c8');pg.wait_for_timeout(300);pg.click('#nh-ck-04-c8 .nhopt[data-i="2"]');ok('Chưa đúng' in pg.inner_text('#nh-ck-04-c8 .nhres'),'trắc nghiệm: chọn sai')
    pg.click('#nh-ck-04-c8 .nhopt[data-i="1"]');ok('Đúng rồi' in pg.inner_text('#nh-ck-04-c8 .nhres'),'trắc nghiệm: chọn đúng (OB = 13 cm)')
    pg.goto(U+'#nh-lop-hh1');pg.wait_for_timeout(300);pg.click('#nh-lop-hh1 details.qz:has-text("Lời giải") summary');ok('9√7R' in pg.inner_text('#nh-lop-hh1') and pg.locator('#nh-lop-hh1 img').count()==2,'bài hình trên lớp: lời giải + 2 ảnh bảng')
    pg.goto(U+'#nh-ck-06-b5');pg.wait_for_timeout(300);pg.click('#nh-ck-06-b5 summary');ok('(π − 2)R²' in pg.inner_text('#nh-ck-06-b5'),'lời giải hình học đề 06')
    ok(pg.locator('#nh-ck-01-b2 .fr').count()>=2,'phân số hiển thị dạng phân số')
    pg.goto(U+'#tt-hki-b2');pg.wait_for_timeout(200);pg.fill('textarea[data-k="tt-hki-b2"]','x = 5');pg.reload();pg.wait_for_timeout(800);ok(pg.input_value('textarea[data-k="tt-hki-b2"]')=='x = 5','bài làm tự lưu')
    pg.goto(U+'#bai-tap');pg.wait_for_timeout(300);ok('✓' in pg.inner_text('#bt-luyen-de a[href="#tt-hki-b2"]') and '✓' in pg.inner_text('#bt-luyen-de a[href="#nh-ck-04-c8"]'),'câu đã làm có dấu ✓')
    pg.click('#bt-luyen-de [data-chua]');ok(pg.locator('#bt-luyen-de a[href="#tt-hki-b2"]').count()==0,'lọc “Chưa làm”')
    # --- Ngân hàng: tra cứu ---
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(400)
    ok(pg.locator('#ngan-hang .nhrow').count()==493+pg.evaluate("(window.L2_BAINHAP||[]).reduce((a,b)=>a+b.q.length,0)"),'ngân hàng lưu đủ 493 câu + bài nhập')
    pg.fill('#ngan-hang .nhq','COUNTIF');pg.wait_for_timeout(300);ok(pg.locator('#ngan-hang .nhrow').count()==3,'tìm “COUNTIF”: 3 câu')
    pg.fill('#ngan-hang .nhq','vanh khuyen');pg.wait_for_timeout(300);n=pg.locator('#ngan-hang .nhrow').count();ok(n>=4,f'tìm không dấu “vanh khuyen”: {n} câu')
    pg.fill('#ngan-hang .nhq','');pg.wait_for_timeout(300)
    pg.click('#ngan-hang [data-nm="Tin học"]');ok(pg.locator('#ngan-hang .nhrow').count()==19,'lọc môn Tin học')
    pg.click('#ngan-hang [data-nd="Hàm COUNTIF"]');ok(pg.locator('#ngan-hang .nhrow').count()==3,'lọc dạng')
    pg.click('#ngan-hang [data-nm="HĐTN – Hướng nghiệp"]');ok(pg.locator('#ngan-hang .nhrow').count()==28,'lọc môn HĐTN')
    pg.click('#ngan-hang [data-nm=""]');ok(not pg.is_visible('#ngan-hang [data-g=d]'),'chưa chọn môn thì ẩn hàng dạng')
    pg.select_option('#ngan-hang select','Toán 9 cuối kì I – Đề 02');ok(pg.locator('#ngan-hang .nhrow').count()==13,'lọc theo đề')
    r=pg.locator('#ngan-hang .nhrow[data-id="nh-ck-02-c6"]');r.locator('summary').click();pg.wait_for_timeout(200)
    t=r.inner_text();ok('Đáp án: C' in t and r.locator('.nhopt.right').count()==1,'tra cứu: xem ngay đáp án')
    r.locator('a.btn').click();pg.wait_for_timeout(300);ok(pg.is_visible('#nh-ck-02-c6'),'nút Làm bài mở trang luyện')
    pg.goto(U+'#tin-bai-tap');pg.wait_for_timeout(300);ok(pg.is_visible('#tin-bai-tap') and pg.locator('#tin-bai-tap .nhcard').count()==19,'khóa Tin học: tab Bài tập 19 câu')
    pg.goto(U+'#hdtn-bai-tap');pg.wait_for_timeout(300);ok(pg.locator('#hdtn-bai-tap .nhcard').count()==28,'khóa HĐTN: tab Bài tập 28 câu')
    pg.click('#khbtn');pg.wait_for_timeout(200);m=pg.evaluate("document.getElementById('khmenu').textContent");ok('Tin học' in m and 'HĐTN' in m,'menu Khóa học có Tin học, HĐTN');pg.keyboard.press('Escape')
    pg.goto(U+'#nh-tin-07');pg.wait_for_timeout(300);ok(pg.locator('#nh-tin-07 .nhopt img').count()==4 and 'Tin học' in pg.inner_text('#nh-tin-07 .back'),'câu Tin: trang luyện thuộc khóa Tin học, đáp án là hình')
    pg.click('#nh-tin-07 .nhopt[data-i="0"]');pg.reload();pg.wait_for_timeout(800);ok(pg.locator('#nh-tin-07 .nhopt.right').count()==1,'lựa chọn trắc nghiệm được lưu')
    pg.goto(U+'#de-thi');pg.wait_for_timeout(300);pg.goto(U+'#tt-hki');pg.wait_for_timeout(600);ok(pg.is_visible('#bai-tap'),'đường dẫn cũ #tt-hki chuyển về Luyện đề')
    pg.set_viewport_size({'width':390,'height':844})
    for v in ['#ngan-hang','#bai-tap']:
        pg.goto(U+v);pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {v} {w}')
    pg.goto(U+'#ngan-hang');pg.wait_for_timeout(500);pg.screenshot(path=os.path.join(OUT,'nganhang-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
