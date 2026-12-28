"""LearnVerse (ELW) tách thành trang riêng, xếp đúng môn; bỏ phần trẻ em (Starters · Movers · Flyers)."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8829','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[];U='http://localhost:8829/index.html'
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
try:
  with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':1280,'height':900});c.route('https://**',lambda r:r.abort())
    pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto(U+'#tong-quan');pg.wait_for_timeout(1200);pg.click('#khbtn');pg.wait_for_timeout(200)
    for grp,href in [('Toán','#lv-math'),('KHTN','#lv-sims'),('Sử – Địa','#lv-war'),('Ngữ văn','#lv-kh-lit'),('Tin học','#lv-code'),('Ôn luyện','#lv-exam')]:
      g=pg.locator('#khmenu .khg',has=pg.locator('.khh',has_text=grp))
      ok(g.locator(f'a[href="{href}"]').count()==1,f'menu {grp} có mục LearnVerse {href}')
    pg.keyboard.press('Escape')
    pg.goto(U+'#lv-kh-chem');pg.wait_for_timeout(4000)
    ok(pg.locator('#lv-kh-chem #lv-root #mod-courses').is_visible(),'mở Khóa học Hóa: LearnVerse nạp vào trang')
    ok(pg.locator('#lv-kh-chem #sc-filt .pill.active[data-f="chem"]').count()==1,'Khóa học Hóa lọc sẵn môn Hóa')
    nav=pg.locator('#lv-kh-chem > nav.ensub');ok(nav.count()==1 and nav.locator('a').count()==8,'hàng chip 8 trang LearnVerse KHTN')
    ok('KHTN' in pg.inner_text('#khbtn'),'nút Khóa học ghi KHTN')
    nav.locator('a[href="#lv-chemistry"]').click();pg.wait_for_timeout(1200)
    ok(pg.locator('#lv-chemistry #lv-root #mod-chemistry').is_visible() and pg.locator('#lv-root').count()==1,'chuyển sang Hóa học tương tác, dùng chung 1 khung LearnVerse')
    ok(pg.locator('#lv-root .modal-bg').count()==0,'không tự bật hộp chọn chủ đề')
    pg.goto(U+'#lv-language');pg.wait_for_timeout(4000)
    ok(pg.locator('#lv-language #mod-language').is_visible(),'trang Từ vựng LearnVerse trong Tiếng Anh')
    ok(pg.evaluate("!window.LV_LANG.starters&&!window.LV_LANG.movers&&!window.LV_LANG.flyers&&!!window.LV_LANG.ket"),'đã bỏ Starters · Movers · Flyers')
    ok(pg.locator('#lv-root #mod-yle').count()==0 and 'Tiểu học' not in pg.inner_text('#lv-language #mod-language'),'không còn phần trẻ em / Tiểu học')
    ok(pg.locator('#lv-language > nav.ensub a[href="#lv-language"]').count()==1,'nằm trong hàng chip Tiếng Anh')
    pg.goto(U+'#lv-exam');pg.wait_for_timeout(4000)
    pg.evaluate("LV.show('ai')");pg.wait_for_timeout(1200)
    ok(pg.evaluate("location.hash")=='#lv-ai' and pg.locator('#lv-ai #mod-ai').is_visible(),'nút trong LearnVerse mở đúng trang Learning (Trợ lý)')
    ok(pg.evaluate("LV.user.email")=='khach@soontap','chưa đăng nhập: dùng tài khoản khách, không chuyển sang trang đăng nhập')
    ok(pg.evaluate("location.pathname").endswith('/index.html'),'vẫn ở Sổ ôn tập')
    pg.set_viewport_size({'width':390,'height':800});pg.goto(U+'#lv-sims');pg.wait_for_timeout(4000)
    ok(pg.evaluate("document.documentElement.scrollWidth<=400"),'điện thoại: không tràn ngang')
    ok(not errs,'không lỗi JS '+str(errs[:3]))
    b.close()
finally:
  srv.terminate()
print('LV:',len(F),'lỗi');sys.exit(1 if F else 0)
