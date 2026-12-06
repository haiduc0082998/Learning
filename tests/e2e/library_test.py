"""E2E Phase 2: Thư viện (tạo/sửa/phiên bản/trùng/thùng rác/mồ côi), ảnh theo bài lưu IndexedDB,
sao lưu xuất → nhập vào hồ sơ trình duyệt mới, OCR thật (Tesseract.js chạy từ node_modules thay cho CDN)."""
import os,sys,subprocess,time,json,base64,re
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
NM=os.path.join(ROOT,'node_modules')
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
def cdn(route):
    u=route.request.url
    m=re.search(r'/npm/tesseract\.js@[^/]+/dist/(.+)$',u) or None
    if m: return route.fulfill(path=os.path.join(NM,'tesseract.js/dist',m.group(1)))
    m=re.search(r'/npm/tesseract\.js-core@[^/]+/(.+)$',u)
    if m: return route.fulfill(path=os.path.join(NM,'tesseract.js-core',m.group(1)))
    m=re.search(r'/npm/@tesseract\.js-data/vie/([^/]+)/(.+)$',u)
    if m: return route.fulfill(path=os.path.join(NM,'@tesseract.js-data/vie',m.group(1),m.group(2)))
    return route.abort()
def png(page,text,w=900,h=160):
    d=page.evaluate("""([t,w,h])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#000';x.font='bold 56px Arial';x.fillText(t,20,100);return c.toDataURL('image/png')}""",[text,w,h])
    return base64.b64decode(d.split(',')[1])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--disable-features=WebAssemblyRelaxedSimd'])
    ctx=b.new_context(accept_downloads=True,viewport={'width':1200,'height':1000});ctx.route('https://cdn.jsdelivr.net/**',cdn);ctx.route('https://fonts.**',lambda r:r.abort())
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/index.html#thu-vien');pg.wait_for_selector('#thu-vien [data-lb="new"]');pg.wait_for_timeout(600)
    ok(pg.locator('#tabs a[data-v="thu-vien"]').count()==1,'có tab Thư viện')
    img1=png(pg,'Xin chao cac ban');img2=png(pg,'Hoc tap cham chi')
    # tạo tài liệu + tệp
    pg.click('[data-lb="new"]');pg.fill('#f-title','Đề cương Sử');pg.fill('#f-tags','sử, ôn thi');pg.fill('#f-text','Phiên bản một')
    pg.click('[data-lb="pick"]');pg.set_input_files('#lbfile',[{'name':'trang1.png','mimeType':'image/png','buffer':img1}]);pg.wait_for_timeout(200)
    pg.click('[data-lb="create"]');pg.wait_for_selector('#thu-vien .att img');ok('Đã lưu' in pg.inner_text('#lbmsg'),'tạo tài liệu có ảnh')
    # sửa → phiên bản 2; sửa tiêu đề → không phiên bản
    pg.fill('#f-text','Phiên bản hai');pg.fill('#f-change','bổ sung');pg.click('[data-lb="save"]');pg.wait_for_timeout(400);ok('phiên bản 2' in pg.inner_text('#lbmsg'),'sửa nội dung → phiên bản 2')
    pg.fill('#f-title','Đề cương Sử 9');pg.click('[data-lb="save"]');pg.wait_for_timeout(400);ok('không tạo phiên bản' in pg.inner_text('#lbmsg'),'chỉ đổi tiêu đề → không phiên bản')
    pg.click('[data-view]');pg.wait_for_timeout(200);ok('Phiên bản một' in pg.inner_text('.hist'),'xem phiên bản cũ')
    pg.click('[data-restore]');pg.wait_for_timeout(400);ok('phiên bản 3' in pg.inner_text('#lbmsg') and pg.input_value('#f-text')=='Phiên bản một','khôi phục → phiên bản 3')
    # OCR thật
    t0=time.time();pg.click('[data-ocr]')
    try:
        pg.wait_for_selector('[data-ocrtext]',timeout=120000);txt=pg.input_value('[data-ocrtext]')
        ok('chao' in txt.lower() or 'xin' in txt.lower(),f'OCR thật nhận dạng: {txt!r} ({time.time()-t0:.0f}s)')
        pg.fill('[data-ocrtext]','Xin chào các bạn');pg.click('[data-ocrsave]');pg.click('[data-ocrins]');ok('Xin chào các bạn' in pg.input_value('#f-text'),'sửa tay + chèn vào nội dung')
    except Exception as e: ok(False,'OCR: '+str(e)[:200]+' | '+pg.inner_text('#lbmsg')[:200])
    # trùng lặp
    pg.click('[data-tab="docs"]');pg.click('[data-lb="new"]');pg.fill('#f-title','Bản trùng');pg.click('[data-lb="pick"]');pg.set_input_files('#lbfile',[{'name':'khac.png','mimeType':'image/png','buffer':img1}]);pg.click('[data-lb="create"]');pg.wait_for_timeout(500)
    ok('giống hệt' in pg.inner_text('#lbmsg'),'phát hiện tệp trùng SHA-256')
    pg.click('[data-dup="skip"]');pg.wait_for_timeout(500);ok(pg.locator('#f-title').input_value()=='Bản trùng' and 'Đã lưu' in pg.inner_text('#lbmsg'),'bỏ qua tệp trùng, vẫn tạo tài liệu')
    pg.fill('#newnote','Ghi chú gắn tài liệu');pg.click('[data-lb="addnote"]');pg.wait_for_timeout(300)
    # thùng rác + mồ côi
    pg.click('[data-lb="del"]');pg.wait_for_timeout(400);ok('Thùng rác' in pg.inner_text('#lbmsg'),'xóa mềm');ok('ghi chú có tài liệu nguồn đã bị xóa' in pg.inner_text('#lbwarn'),'cảnh báo ghi chú mồ côi')
    pg.click('#lbwarn [data-tab="orph"]');pg.click('[data-keep]');pg.wait_for_timeout(300);ok('Không có ghi chú mồ côi' in pg.inner_text('#lbmain'),'giữ ghi chú thành ghi chú riêng')
    pg.click('.lbtabs [data-tab="trash"]');pg.click('[data-hard]');pg.wait_for_timeout(300);ok('không hoàn tác' in pg.inner_text('#lbmain'),'xóa vĩnh viễn cần bấm xác nhận lần 2');pg.click('[data-hardyes]');pg.wait_for_timeout(300);ok('Trống' in pg.inner_text('#lbmain'),'đã xóa vĩnh viễn')
    # ảnh theo bài → IndexedDB
    pg.goto('http://localhost:8765/index.html#bai-tap');pg.wait_for_timeout(500);th=pg.evaluate("[...document.querySelectorAll('[data-th]')].find(x=>document.getElementById(x.dataset.th)).dataset.th")
    pg.evaluate("th=>document.querySelector(`[data-add=\"${th}\"]`).click()",th);pg.set_input_files('#pin',[{'name':'vo.png','mimeType':'image/png','buffer':img2}]);pg.wait_for_timeout(800)
    ok(pg.locator(f'[data-th="{th}"] img').count()==1 and pg.evaluate("localStorage.getItem('tlht-pics')") in (None,'{}'),'ảnh bài lưu vào IndexedDB, không vào localStorage')
    pg.goto(f'http://localhost:8765/index.html#{th}');pg.reload();pg.wait_for_timeout(1500);ok(pg.locator(f'[data-th="{th}"] img').count()==1,'ảnh còn sau khi tải lại')
    pg.click(f'[data-th="{th}"] [data-rm2]');pg.wait_for_timeout(400);ok(pg.locator(f'[data-th="{th}"] img').count()==0,'xóa ảnh bài → thùng rác')
    pg.goto('http://localhost:8765/index.html#thu-vien');pg.wait_for_timeout(500);pg.click('.lbtabs [data-tab="trash"]');pg.click('[data-unphoto]');pg.wait_for_timeout(300)
    pg.goto(f'http://localhost:8765/index.html#{th}');pg.wait_for_timeout(500);ok(pg.locator(f'[data-th="{th}"] img').count()==1,'khôi phục ảnh bài từ thùng rác')
    # sao lưu
    pg.goto('http://localhost:8765/index.html#thu-vien');pg.wait_for_timeout(400);pg.click('.lbtabs [data-tab="backup"]')
    with pg.expect_download() as d: pg.click('[data-lb="export"]')
    path=os.path.join(OUT,'test.l2backup');d.value.save_as(path);pg.wait_for_timeout(300);ok(os.path.getsize(path)>1000 and 'Xong' in pg.inner_text('#expst'),f'xuất sao lưu {os.path.getsize(path)} byte')
    import zipfile;z=zipfile.ZipFile(path);names=z.namelist();ok('manifest.json' in names and any(n.startswith('assets/') for n in names) and b'iVBORw0KGgo' not in z.read('database/records.json'),'ZIP đúng cấu trúc, không Base64')
    # nhập vào hồ sơ mới
    ctx2=b.new_context();ctx2.route('https://**',lambda r:r.abort());p2=ctx2.new_page();e2=[];p2.on('pageerror',lambda e:e2.append(str(e)))
    p2.goto('http://localhost:8765/index.html#thu-vien');p2.wait_for_timeout(1200);p2.click('.lbtabs [data-tab="backup"]');p2.set_input_files('#bkfile',path);p2.wait_for_timeout(1000)
    ok('hợp lệ' in p2.inner_text('#bkprev'),'xem trước bản sao lưu');p2.click('[data-lb="apply"]');p2.wait_for_timeout(800);ok('Đã nhập' in p2.inner_text('#lbmsg'),'áp dụng gộp: '+p2.inner_text('#lbmsg')[:120])
    p2.click('.lbtabs [data-tab="docs"]');p2.wait_for_timeout(300);ok('Đề cương Sử 9' in p2.inner_text('#lbmain'),'tài liệu có trong hồ sơ mới');p2.click('[data-open]');p2.wait_for_selector('#thu-vien .att img');ok(len(p2.locator('.hist li').all())>=3,'đủ lịch sử phiên bản')
    # tệp hỏng
    bad=os.path.join(OUT,'bad.l2backup');zi=zipfile.ZipFile(path);zo=zipfile.ZipFile(bad,'w')
    for n in zi.namelist(): zo.writestr(n, b'xx' if n.startswith('assets/') else zi.read(n))
    zo.close();p2.click('.lbtabs [data-tab="backup"]');p2.set_input_files('#bkfile',bad);p2.wait_for_timeout(800);ok('Không nhập được' in p2.inner_text('#bkprev'),'từ chối bản sao lưu bị sửa')
    pg.screenshot(path=os.path.join(OUT,'library.png'))
    pg.set_viewport_size({'width':390,'height':844});pg.goto('http://localhost:8765/index.html#thu-vien');pg.wait_for_timeout(500);pg.click('.lbtabs [data-tab="docs"]');pg.wait_for_timeout(300);pg.click('[data-open]');pg.wait_for_timeout(500);ok(pg.evaluate('document.documentElement.scrollWidth')==390,'khổ điện thoại');pg.screenshot(path=os.path.join(OUT,'library-phone.png'),full_page=True)
    ok(not errs and not e2,f'errors {errs} {e2}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
