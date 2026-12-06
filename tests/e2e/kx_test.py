import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':1000});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html#kttx3-c');pg.wait_for_timeout(800)
    S='#kttx3-c'
    ta=lambda n:pg.locator(f'{S} textarea[data-k="kttx3-c-{n}"]')
    # Q1 good answer
    ta(1).fill('Lời dẫn trực tiếp: “Hôm nay, ngày 15 tháng 11 năm 1967, trong các cuộc oanh tạc… khoảng một trăm người đã bị thương và thiệt mạng.” Chuyển: Tác phẩm ghi lại rằng hôm đó, ngày 15 tháng 11 năm 1967, trong các cuộc oanh tạc, khoảng một trăm người đã bị thương và thiệt mạng.')
    pg.click(f'{S} [data-kx-q="1"]');t=pg.inner_text(f'{S} section.cau >> nth=0');ok(t.count('✓')>=3 and '✗' not in t,'Q1 good: '+t[-300:].replace('\n',' | '))
    ta(1).fill('“Hôm nay ngày 15 tháng 11 năm 1967 trời đẹp” Chuyển: nó nói hôm nay trời đẹp')
    pg.click(f'{S} [data-kx-q="1"]');t=pg.inner_text(f'{S} section.cau >> nth=0');ok('✗' in t,'Q1 bad quote flagged')
    ta(1).fill('“Hôm nay, ngày 15 tháng 11 năm 1967, trong các cuộc oanh tạc… khoảng một trăm người đã bị thương và thiệt mạng.” Chuyển: Tác giả cho rằng hôm nay, ngày 15 tháng 11 năm 1967, trong các cuộc oanh tạc khoảng một trăm người đã bị thương và thiệt mạng.')
    pg.click(f'{S} [data-kx-q="1"]');t=pg.inner_text(f'{S} section.cau >> nth=0');ok('hôm đó' in t,'Q1 warns hôm nay')
    ta(2).fill('Sự lạnh lùng tàn bạo là một thuộc tính của chiến tranh và vì vậy chiến tranh dù bất luận vì lý do gì đều gieo rắc chết chóc đau thương cho nhân loại')
    pg.click(f'{S} [data-kx-q="2"]');ok('Đúng ý' in pg.inner_text(f'{S} section.cau >> nth=1'),'Q2 good')
    ta(2).fill('chiến tranh rất buồn');pg.click(f'{S} [data-kx-q="2"]');ok('Chưa đúng' in pg.inner_text(f'{S} section.cau >> nth=1'),'Q2 bad')
    ta(3).fill('Luận điểm: ... Lí lẽ: ... Bằng chứng: ...');pg.click(f'{S} [data-kx-q="3"]');ok('Thiếu phần “Nhận xét' in pg.inner_text(f'{S} section.cau >> nth=2'),'Q3 missing part')
    ta(4).fill('Em đồng tình với nhận định. Hòa bình rất quý. Cha ông đã hi sinh.');t=pg.inner_text(f'{S} .kxcount');ok('3/6' in t and 'thiếu' in t,'Q4 counter: '+t)
    ta(4).fill('Em đồng tình với nhận định. Hòa bình rất quý giá. Cha ông đã hi sinh rất nhiều. Vì vậy chúng ta phải biết ơn.');ok('4/6' in pg.inner_text(f'{S} .kxcount') and 'ok' in pg.get_attribute(f'{S} .kxcount','class'),'Q4 ok 4 sentences')
    ok(pg.locator('#nv-kttx3 .nvnav a[href="#kttx3-c"] .kxd.done').count()==1,'nav ✓ after 4 answers')
    # rubric
    pg.click(f'{S} section.cau >> nth=2 >> details.qz > summary');pg.locator(f'{S} section.cau >> nth=2 >> .kxrub input').nth(0).check();pg.locator(f'{S} section.cau >> nth=2 >> .kxrub input').nth(1).check()
    pg.click(f'{S} section.cau >> nth=3 >> details.qz > summary');pg.locator(f'{S} section.cau >> nth=3 >> .kxrub input').nth(2).check()
    ok('2,5/10' in pg.inner_text(f'{S} .kxscore'),'score 1.0+1.5: '+pg.inner_text(f'{S} .kxscore'))
    # highlight
    pg.evaluate("""()=>{const p=document.querySelector('#kttx3-c .nvtext > p');const t=p.firstChild;const r=document.createRange();r.setStart(t,5);r.setEnd(t,40);const s=getSelection();s.removeAllRanges();s.addRange(r)}""")
    pg.click(f'{S} [data-kx-hl="ld"]');ok(pg.locator(f'{S} mark.hl-ld').count()==1,'highlight applied')
    # persistence after reload
    pg.reload();pg.wait_for_timeout(800);ok(pg.locator(f'{S} mark.hl-ld').count()==1 and '2,5/10' in pg.inner_text(f'{S} .kxscore') and 'Em đồng tình' in ta(4).input_value(),'persist after F5')
    # exam
    pg.select_option(f'[data-kx-min="kttx3-c"]','15');pg.click(f'{S} [data-kx-exam]');pg.wait_for_timeout(1300)
    ok(pg.is_visible('.kxtimer') and not pg.is_visible('#kttx3-gn') and not pg.is_visible('#kttx3-a'),'exam hides memo & other đề')
    pg.click(f'{S} section.cau >> nth=0 >> details.qz > summary');ok(not pg.locator(f'{S} section.cau >> nth=0 >> details.qz').evaluate('d=>d.open'),'answers locked')
    pg.reload();pg.wait_for_timeout(900);ok(pg.is_visible('.kxtimer'),'exam survives F5')
    pg.click('[data-kx-submit]');pg.wait_for_timeout(300);ok(not pg.is_visible('.kxtimer') and pg.locator(f'{S} details.qz[open]').count()==4,'submit opens answers')
    pg.goto('http://localhost:8765/index.html#ghi-chu');pg.wait_for_timeout(300);ok('KTTX 3' in pg.input_value('#notes'),'saved to notes')
    # bank insert
    pg.goto('http://localhost:8765/index.html#kttx3-a');pg.wait_for_timeout(400);pg.click('#kttx3-a textarea[data-k="kttx3-a-4"]');pg.fill('#kttx3-a textarea[data-k="kttx3-a-4"]','');pg.click('[data-kx-ins="Trước hết, …"]');ok('Trước hết,' in pg.input_value('#kttx3-a textarea[data-k="kttx3-a-4"]'),'bank insert')
    # flashcards
    pg.click('#kttx3-a [data-kx-the]');pg.wait_for_timeout(500);n=pg.locator('#gngrid .flip:not([hidden])').count();ok(n>=4 and 'Đề A' in pg.inner_text('.gnflt'),f'flash filter {n}')
    pg.set_viewport_size({'width':390,'height':844});pg.goto('http://localhost:8765/index.html#kttx3-b');pg.reload();pg.wait_for_timeout(700);ok(pg.evaluate('document.documentElement.scrollWidth')==390,'phone width');pg.screenshot(path=os.path.join(OUT,'kx-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
