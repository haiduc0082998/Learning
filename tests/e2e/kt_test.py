"""E2E: C++ · Kỹ thuật cơ bản – 10 chương, trắc nghiệm, đoán kết quả, sửa lỗi, điểm lưu lại, điện thoại."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8789','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
U='http://localhost:8789/index.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto(U+'#cpp');pg.wait_for_timeout(800)
    ok(pg.locator('#ktcb .ktcard').count()==10,'10 chương Kỹ thuật cơ bản trong tab C++')
    ok(pg.locator('#cph a.cphcard').count()==30 and pg.locator('#cpp .cppcard').count()>=4,'Sổ tay LTTĐ và bài trên lớp vẫn còn')
    ok('0/80' in pg.inner_text('#ktcb'),'tổng điểm 0/80')
    pg.click('#ktcb a[href="#kt-04"]');pg.wait_for_timeout(300)
    ok(pg.is_visible('#kt-04') and 'Tìm kiếm nhị phân' in pg.inner_text('#kt-04 h1'),'mở chương 4')
    ok(pg.locator('#kt-04 #kt-04-bai .ktq').count()==3 and pg.locator('#kt-04 .cppcode .kw').count()>10,'3 bài toán, code tô màu')
    q=pg.locator('#kt-04 .ktq[data-ktk="kt-04-tn1"]');q.locator('.ktopt[data-i="0"]').click();ok('Chưa đúng' in q.inner_text(),'trắc nghiệm chọn sai')
    q.locator('.ktopt[data-i="1"]').click();ok('Đúng' in q.locator('.ktres').inner_text(),'chọn lại đúng (không được điểm)')
    q2=pg.locator('#kt-04 .ktq[data-ktk="kt-04-tn2"]');q2.locator('.ktopt[data-i="0"]').click()
    d=pg.locator('#kt-04 .ktq[data-ktk="kt-04-do1"]');d.locator('textarea').fill('1 3 4');d.locator('[data-ktdoan]').click();ok('Đúng' in d.locator('.ktres').inner_text(),'đoán kết quả đúng')
    s=pg.locator('#kt-04 .ktq[data-ktk="kt-04-su1"]');s.locator('.ktopt[data-i="0"]').click();ok('Đúng' in s.locator('.ktres').inner_text(),'sửa lỗi: chọn đúng loại lỗi')
    ok('Điểm chương: 3/8' in pg.inner_text('#kt-04 .dh'),'điểm chương 3/8')
    pg.reload();pg.wait_for_timeout(800);ok('Điểm chương: 3/8' in pg.inner_text('#kt-04 .dh') and pg.locator('#kt-04 .ktopt.right').count()>=3,'điểm và lựa chọn được lưu')
    pg.goto(U+'#ktcb');pg.wait_for_timeout(400);ok('3/80' in pg.inner_text('#ktcb'),'tổng điểm cập nhật')
    pg.goto(U+'#kt-10');pg.wait_for_timeout(300);ok(pg.is_visible('#kt-10') and 'Chương 9' in pg.inner_text('#kt-10 .pn'),'chương 10')
    pg.keyboard.press('/');pg.keyboard.type('cửa sổ trượt');pg.wait_for_timeout(500);ok('Cửa sổ trượt' in pg.inner_text('#cmdl'),'tìm kiếm thấy chương');pg.keyboard.press('Escape')
    pg.set_viewport_size({'width':390,'height':844});pg.goto(U+'#kt-06');pg.reload();pg.wait_for_timeout(700);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}')
    pg.screenshot(path=os.path.join(OUT,'kt-phone.png'),full_page=False)
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
