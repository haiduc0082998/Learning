"""E2E: Ngữ văn – Đọc hiểu thơ (20 dạng, BPTT, công cụ thể thơ, 7 đề, NLXH), không chép thơ còn bản quyền."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':1000});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html#ngu-van');pg.wait_for_timeout(800)
    ok(pg.locator('#ngu-van .thocard').count()==1,'lối vào trong tab Ngữ văn')
    pg.click('#ngu-van .thocard');pg.wait_for_timeout(300);ok(pg.is_visible('#nv-tho'),'mở trang Đọc hiểu thơ')
    ok(pg.locator('[id^="tho-dang-"]').count()==20,'đủ 20 dạng câu hỏi');ok(pg.locator('[id^="tho-bp-"]').count()==12,'đủ 12 biện pháp tu từ')
    # công cụ thể thơ
    pg.click('#thoex');t=pg.inner_text('#thoout');ok('Song thất lục bát' in t,'nhận diện song thất lục bát: '+t[:60])
    pg.fill('#thoin','Một đời mẹ chẳng nghỉ ngơi\nBao nhiêu vất vả mẹ thời chẳng than\nThương con mẹ chẳng quản gian\nNắng mưa mẹ vẫn lo toan sớm chiều');pg.click('#thogo');t=pg.inner_text('#thoout');ok('Lục bát' in t and 'Vần lưng' in t,'lục bát + vần lưng: '+t[:200].replace('\n',' '))
    pg.fill('#thoin','Em đi học về\nTrời mưa rất to\nMẹ đứng chờ em');pg.click('#thogo');ok('Thơ tự do' in pg.inner_text('#thoout') or 'chữ' in pg.inner_text('#thoout'),'thơ ngắn')
    pg.fill('#thoin','Ao thu lạnh lẽo nước trong veo\nMột chiếc thuyền câu bé tẻo teo');pg.click('#thogo');t=pg.inner_text('#thoout');ok('Thơ 7 chữ' in t and 'veo' in t and 'teo' in t,'thơ 7 chữ + vần liền eo')
    # đề
    for d in ['nv-tho-mh','nv-tho-01','nv-tho-02','nv-tho-03','nv-tho-04','nv-tho-05','nv-tho-06']:
        pg.goto(f'http://localhost:8765/index.html#{d}');pg.wait_for_timeout(200);ok(pg.is_visible('#'+d) and pg.locator(f'#{d} section.cau').count()>=5,f'đề {d}')
    pg.goto('http://localhost:8765/index.html#nv-tho-02');pg.wait_for_timeout(200);ok('Bác Dương thôi đã thôi rồi' in pg.inner_text('#nv-tho-02 .thopoem'),'Khóc Dương Khuê có văn bản')
    pg.goto('http://localhost:8765/index.html#nv-tho-mh');pg.wait_for_timeout(200);body=pg.inner_text('#nv-tho-mh');ok('Rơm vàng bọc tôi' not in body and 'Tôi gõ cửa ngôi nhà tranh' not in body and pg.locator('#nv-tho-mh .thopoem').count()==0,'không chép thơ còn bản quyền')
    pg.fill('#nv-tho-mh textarea[data-k="nv-tho-mh-1"]','Thơ tự do');pg.reload();pg.wait_for_timeout(500);ok(pg.input_value('#nv-tho-mh textarea[data-k="nv-tho-mh-1"]')=='Thơ tự do','bài làm tự lưu')
    pg.fill('#nv-tho-mh .thomine','dòng thơ của tôi');pg.reload();pg.wait_for_timeout(500);ok(pg.input_value('#nv-tho-mh .thomine')=='dòng thơ của tôi','ô văn bản của bạn tự lưu');ok(pg.locator('#nv-tho-02 .thomine').count()==0,'đề có sẵn văn bản không có ô')
    import base64;png=os.path.join(OUT,'tho-pic.png');open(png,'wb').write(base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='))
    with pg.expect_file_chooser() as fc: pg.click('#nv-tho-mh [data-add="nv-tho-mh"]')
    fc.value.set_files(png);pg.wait_for_timeout(1200);ok(pg.locator('#nv-tho-mh [data-th] img').count()==1,'thêm ảnh vào đề')
    pg.reload();pg.wait_for_timeout(1500);ok(pg.locator('#nv-tho-mh [data-th] img').count()==1,'ảnh còn sau khi tải lại')
    pg.select_option('#nv-tho-mh figure select.thopos','c3');pg.wait_for_timeout(200);ok(pg.locator('#nv-tho-mh .thoslot[data-slot="c3"] img').count()==1,'chuyển ảnh xuống dưới câu 3')
    pg.reload();pg.wait_for_timeout(1500);ok(pg.locator('#nv-tho-mh .thoslot[data-slot="c3"] img').count()==1,'vị trí ảnh được nhớ')
    pg.select_option('#nv-tho-mh figure select.thopos','top');pg.wait_for_timeout(200);ok(pg.locator('#nv-tho-mh .thoslot[data-slot="top"] img').count()==1 and pg.locator('#nv-tho-mh .thoslot[data-slot="c3"] img').count()==0,'chuyển ảnh lên đầu bài')
    pg.click('#nv-tho-mh .thoslot[data-slot="top"] [data-rm2]');pg.wait_for_timeout(800);ok(pg.locator('#nv-tho-mh img').count()==0,'xoá ảnh đã dời chỗ')
    pg.click('#nv-tho-mh section.cau >> nth=0 >> summary');ok('Thể thơ tự do' in pg.inner_text('#nv-tho-mh section.cau >> nth=0'),'gợi ý trả lời')
    # tìm kiếm
    pg.keyboard.press('/');pg.keyboard.type('noi giam noi tranh');pg.wait_for_timeout(400);ok('Nói giảm nói tránh' in pg.inner_text('#cmdl'),'tìm thấy qua bảng lệnh');pg.keyboard.press('Escape')
    pg.goto('http://localhost:8765/index.html#ghi-nho');pg.wait_for_timeout(300);ok('Song thất lục bát' in pg.inner_text('#ghi-nho'),'thẻ ghi nhớ')
    pg.set_viewport_size({'width':390,'height':844})
    for v in ['nv-tho','nv-tho-02','nv-tho-04']:
        pg.goto(f'http://localhost:8765/index.html#{v}');pg.reload();pg.wait_for_timeout(500);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {v}={w}')
    pg.goto('http://localhost:8765/index.html#nv-tho');pg.wait_for_timeout(300);pg.screenshot(path=os.path.join(OUT,'tho-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
