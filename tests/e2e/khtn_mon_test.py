"""E2E: KHTN chia Vật lí · Hóa học · Sinh học; mỗi bài lớp 6 – 9 một trang."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8773','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8773/index.html#hoa-hoc');pg.wait_for_timeout(800)
    ok(pg.locator('#khtn-mon a').count()==3,'3 mục Lý – Hóa – Sinh trong KHTN')
    N=pg.evaluate('window.KHTN_MON_N');ok(N['l']>=60 and N['h']>=40 and N['s']>=75,f'đủ bài mỗi môn {N}')
    for mid,k in (('khtn-ly','l'),('khtn-hoa','h'),('khtn-sinh','s')):
        pg.goto(f'http://localhost:8773/index.html#{mid}');pg.wait_for_timeout(250)
        ok(pg.is_visible('#'+mid) and pg.locator(f'#{mid} .kls a').count()>=N[k],f'{mid}: danh sách bài')
        ok(all(pg.locator(f'#{mid}-l{l}').count()==1 for l in (6,7,8,9)),f'{mid}: đủ lớp 6 – 9')
    pg.click('#khbtn');ok(pg.locator('#khmenu a[data-v="khtn-ly"]').count()==1,'Khóa học có mục Vật lí');pg.click('#khmenu a[data-v="khtn-ly"]');pg.wait_for_timeout(200);ok('Vật lí' in pg.inner_text('#khbtn'),'nhãn Khóa học: KHTN · Vật lí')
    # mọi bài Vật lí đều có lý thuyết đầy đủ
    miss=pg.evaluate("window.KHTN_MON.ALL.filter(x=>!window.KHTN_X[x.lop+'-'+x.b.n]).length");ok(miss==0,f'mọi bài đủ nội dung (thiếu {miss})')
    pg.goto('http://localhost:8773/index.html#kb-9-12');pg.reload();pg.wait_for_timeout(800)
    ok(pg.is_visible('#kb-9-12') and 'Đoạn mạch nối tiếp' in pg.inner_text('#kb-9-12 .klt'),'mở thẳng trang bài, có lý thuyết')
    pg.click('#kb-9-12 .kvd >> nth=0 >> summary');ok('0,4 A' in pg.inner_text('#kb-9-12 .kvd >> nth=0'),'lời giải ví dụ')
    pg.fill('#kb-9-12 textarea[data-k="kb-9-12-1"]','song song');pg.reload();pg.wait_for_timeout(700);ok(pg.input_value('#kb-9-12 textarea[data-k="kb-9-12-1"]')=='song song','câu trả lời tự lưu')
    ok(pg.locator('#kb-9-12 .kpn a').count()==2,'bài trước / bài sau')
    pg.goto('http://localhost:8773/index.html#kb-8-3');pg.wait_for_timeout(300);ok('24,79' in pg.inner_text('#kb-8-3') and 'Hóa học' in pg.inner_text('#khbtn'),'trang Hóa học: Mol, nằm trong mục Hóa học')
    pg.goto('http://localhost:8773/index.html#kb-9-37');pg.wait_for_timeout(300);ok('9 vàng trơn' in pg.inner_text('#kb-9-37') and 'Sinh học' in pg.inner_text('#khbtn'),'trang Sinh học: Mendel')
    pg.goto('http://localhost:8773/index.html#kb-6-2');pg.wait_for_timeout(300);ok(pg.is_visible('#kb-6-2') and 'Tam giác' in pg.inner_text('#kb-6-2'),'bài Mở đầu chung')
    pg.goto('http://localhost:8773/index.html#khtn-lop-9');pg.wait_for_timeout(200);ok(pg.locator('#khtn-lop-9 .kopen').count()>=50,'danh sách theo lớp có nút mở bài')
    pg.keyboard.press('/');pg.keyboard.type('luc day archimedes');pg.wait_for_timeout(400);ok('Archimedes' in pg.inner_text('#cmdl'),'tìm kiếm thấy bài');pg.keyboard.press('Escape')
    pg.set_viewport_size({'width':390,'height':844})
    for v in ('khtn-ly','kb-8-17'):
        pg.goto(f'http://localhost:8773/index.html#{v}');pg.reload();pg.wait_for_timeout(600);w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,f'điện thoại {v}={w}')
    pg.screenshot(path=os.path.join(OUT,'khtn-bai-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
