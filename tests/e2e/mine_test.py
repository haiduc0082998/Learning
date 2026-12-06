"""E2E: nút + “Thêm bài” – thêm, sửa (giữ lịch sử), xoá mềm + hoàn tác, khôi phục, các khóa học khác, tìm kiếm, ảnh, sao lưu IndexedDB."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8769','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8769/index.html#cpp');pg.wait_for_timeout(800)
    ok(pg.locator('#cpp .minesec').count()==1,'mục Bài của bạn trong C++')
    pg.click('#cpp [data-mine-add="cpp"] >> nth=0');ok(pg.is_visible('#minedlg'),'mở hộp thêm bài')
    ok(pg.input_value('#minec')=='cpp' and pg.locator('#minef-sin').count()==1,'mặc định C++, có ô sample')
    pg.click('#minesave');ok(pg.is_visible('#minedlg') and 'Cần đặt tên' in pg.inner_text('#minemsg'),'bắt buộc tên bài')
    pg.fill('#minett','Đếm số chia hết <script>');pg.fill('#minetag','vòng lặp');pg.fill('#minef-de','Cho n, đếm số từ 1..n chia hết cho 3.');pg.fill('#minef-sin','10');pg.fill('#minef-sout','3')
    pg.focus('#minef-code');pg.keyboard.type('int main(){');pg.keyboard.press('Tab');pg.keyboard.type('// x}')
    pg.click('#minesave');pg.wait_for_timeout(300)
    h=pg.evaluate('location.hash');ok(h.startswith('#m-') and pg.is_visible(h),'lưu xong mở trang bài')
    ok('<script>' in pg.inner_text(h+' h1') and pg.locator(h+' h1 script').count()==0,'tên bài được escape')
    ok('    //' in pg.inner_text(h+' .minepre >> nth=-1') and pg.locator(h+' .minepre .kw').count()>=1,'Tab chèn 4 dấu cách, code tô màu')
    ok('C++' in pg.inner_text('#khbtn'),'thuộc khóa C++')
    pg.goto('http://localhost:8769/index.html#cpp');pg.wait_for_timeout(200);ok(pg.locator('#cpp .minecard').count()==1,'thẻ bài trong danh sách')
    pg.reload();pg.wait_for_timeout(800);ok(pg.locator('#cpp .minecard').count()==1,'còn sau tải lại')
    pg.goto('http://localhost:8769/index.html'+h);pg.reload();pg.wait_for_timeout(800);ok(pg.is_visible(h),'mở thẳng bằng liên kết')
    pg.fill(h+' textarea.nvta','bài làm');pg.wait_for_timeout(100);pg.reload();pg.wait_for_timeout(700);ok(pg.input_value(h+' textarea.nvta')=='bài làm','bài làm tự lưu')
    # sửa
    pg.click(h+' [data-mine-edit]');pg.fill('#minett','Đếm số chia hết cho 3');pg.click('#minesave');pg.wait_for_timeout(300)
    ok('Đếm số chia hết cho 3' in pg.inner_text(h+' h1') and 'Lịch sử sửa (1)' in pg.inner_text(h),'sửa giữ lịch sử')
    pg.click(h+' summary:has-text("Lịch sử")');pg.click(h+' [data-mine-rev]');pg.wait_for_timeout(200);ok('<script>' in pg.inner_text(h+' h1'),'dùng lại bản cũ')
    # ảnh
    import base64;png=os.path.join(OUT,'mine-pic.png');open(png,'wb').write(base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='))
    with pg.expect_file_chooser() as fc: pg.click(h+' [data-add]')
    fc.value.set_files(png);pg.wait_for_timeout(1200);ok(pg.locator(h+' [data-th] img').count()==1,'thêm ảnh vào bài tự tạo')
    # xoá + hoàn tác + khôi phục
    pg.click(h+' [data-mine-del]');pg.wait_for_timeout(200);ok(not pg.locator(h).count() and pg.is_visible('.minetoast'),'xoá mềm có hoàn tác')
    pg.click('.minetoast button');pg.wait_for_timeout(200);ok(pg.is_visible(h),'hoàn tác')
    pg.click(h+' [data-mine-del]');pg.goto('http://localhost:8769/index.html#cpp');pg.wait_for_timeout(200);ok('Đã xoá (1)' in pg.inner_text('#cpp'),'danh sách đã xoá')
    pg.click('#cpp summary:has-text("Đã xoá")');pg.click('#cpp [data-mine-restore]');pg.wait_for_timeout(200);ok(pg.is_visible(h),'khôi phục')
    # khóa học khác qua menu Khóa học
    pg.goto('http://localhost:8769/index.html#ngu-van');pg.wait_for_timeout(200);pg.click('#khbtn');pg.click('.khnew');ok(pg.input_value('#minec')=='ngu-van' and pg.locator('#minef-sin').count()==0,'+ trong menu chọn sẵn khóa đang mở')
    pg.select_option('#minek','de');pg.fill('#minett','Đề thử Ngữ văn tự thêm');pg.fill('#minef-de','Đọc đoạn thơ và trả lời');pg.click('#minesave');pg.wait_for_timeout(300)
    pg.goto('http://localhost:8769/index.html#ngu-van');pg.wait_for_timeout(200);ok('Đề thử Ngữ văn tự thêm' in pg.inner_text('#ngu-van .minesec'),'bài hiện trong Ngữ văn')
    pg.keyboard.press('/');pg.keyboard.type('de thu ngu van tu them');pg.wait_for_timeout(400);ok('Đề thử Ngữ văn tự thêm' in pg.inner_text('#cmdl'),'tìm được bài tự thêm');pg.keyboard.press('Escape')
    n=pg.evaluate("new Promise(r=>{const q=indexedDB.open('learning2');q.onsuccess=()=>{const t=q.result.transaction('notes').objectStore('notes').getAll();t.onsuccess=()=>r(t.result.filter(x=>x.kind==='course-item').length)}})")
    ok(n==2,f'có bản trong IndexedDB để sao lưu ({n})')
    # localStorage mất (vd. khôi phục từ bản sao lưu) → lấy lại từ IndexedDB
    pg.evaluate("localStorage.removeItem('tlht-mine')");pg.reload();pg.wait_for_timeout(1500);ok(pg.locator('#cpp .minecard').count()==1,'khôi phục từ IndexedDB')
    pg.set_viewport_size({'width':390,'height':844});pg.goto('http://localhost:8769/index.html#cpp');pg.wait_for_timeout(300);pg.click('#cpp [data-mine-add="cpp"] >> nth=0');pg.wait_for_timeout(200)
    w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {w}');pg.screenshot(path=os.path.join(OUT,'mine-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
