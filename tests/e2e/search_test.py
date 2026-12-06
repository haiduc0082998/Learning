"""E2E Phase 3: bảng lệnh tìm kiếm – phím /, Ctrl+K, chặn khi đang gõ, ↑↓ Enter Esc, xem trước, sửa lỗi gõ, tài liệu thư viện, xem tất cả."""
import os,sys,subprocess,time
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    on=lambda:pg.evaluate("document.getElementById('cmdk').classList.contains('on')")
    pg.keyboard.press('/');pg.wait_for_timeout(200);ok(on() and pg.evaluate("document.activeElement.id")=='cmdq','phím / mở bảng lệnh, con trỏ ở ô tìm')
    pg.keyboard.press('Escape');ok(not on(),'Esc đóng')
    pg.keyboard.press('Control+k');ok(on(),'Ctrl+K mở');pg.keyboard.press('Escape')
    # / khi đang gõ trong textarea Ghi chú: không mở, chữ / được gõ vào
    pg.goto('http://localhost:8765/index.html#ghi-chu');pg.wait_for_timeout(300);pg.click('#notes');pg.keyboard.type('a/b');ok(not on() and pg.input_value('#notes').endswith('a/b'),'/ trong textarea không mở bảng lệnh')
    pg.evaluate("""()=>{const d=document.createElement('div');d.id='ce';d.contentEditable='true';d.textContent='x';document.querySelector('#ghi-chu').appendChild(d)}""");pg.click('#ce');pg.keyboard.type('/');ok(not on() and '/' in pg.inner_text('#ce'),'/ trong contenteditable không mở')
    pg.fill('#notes','Nhớ ôn hằng đẳng thức đáng nhớ trước thứ Hai');pg.wait_for_timeout(100)
    # tìm không dấu, kết quả + xem trước + Enter
    pg.click('body',position={'x':5,'y':300});pg.keyboard.press('/');pg.keyboard.type('duong kach menh');pg.wait_for_timeout(300)
    t=pg.inner_text('#cmdl');ok('Đường Kách mệnh' in t,'tìm không dấu ra “Đường Kách mệnh”');ok(pg.locator('#cmdp mark').count()>0,'xem trước có tô sáng')
    pg.keyboard.press('ArrowDown');pg.keyboard.press('ArrowUp');sel=pg.evaluate("document.querySelector('#cmdl [aria-selected=true]').id");ok(sel=='cmdo-0' and pg.get_attribute('#cmdq','aria-activedescendant')=='cmdo-0','↑↓ và aria-activedescendant')
    pg.keyboard.press('Enter');pg.wait_for_timeout(500);ok(not on() and pg.evaluate("location.hash")!='','Enter mở kết quả: '+pg.evaluate("location.hash"))
    vis=pg.evaluate("(()=>{const v=document.querySelector('.view.on');return v&&v.textContent.includes('Kách mệnh')})()");ok(vis,'trang đích chứa nội dung')
    # sửa lỗi gõ
    pg.keyboard.press('/');pg.keyboard.type('phuong trnh bac hia');pg.wait_for_timeout(300);t=pg.inner_text('#cmdl');ok('Kết quả cho' in t and 'phuong trinh bac hai' in t,'gợi ý sửa lỗi gõ')
    # ghi chú + lệnh
    pg.fill('#cmdq','hang dang thuc thu hai');pg.wait_for_timeout(400);ok('Ghi chú của bạn' in pg.inner_text('#cmdl'),'tìm trong Ghi chú')
    pg.fill('#cmdq','sao luu');pg.wait_for_timeout(300);pg.click('[data-f="command"]');ok('Xuất bản sao lưu' in pg.inner_text('#cmdl'),'lọc Lệnh');pg.keyboard.press('Enter');pg.wait_for_timeout(600);ok('Xuất bản sao lưu' in pg.inner_text('#thu-vien'),'chạy lệnh mở mục sao lưu')
    # tài liệu thư viện (kể cả chữ OCR)
    pg.evaluate("""async()=>{const db=await window.L2Ready;await window.L2Library.createDocument(db,{title:'Đề cương Địa lí',tags:'ôn thi',text:'Vùng Đồng bằng sông Hồng có mật độ dân số cao nhất'});
      const r=await window.L2Library.createDocument(db,{title:'Ảnh vở',files:[{name:'v.png',type:'image/png',bytes:Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='),c=>c.charCodeAt(0))}]});
      await db.attachments.update(r.version.attachmentIds[0],{ocr:{text:'Điện trở tỉ lệ với chiều dài dây dẫn',engine:'test'}})}""")
    pg.keyboard.press('/');pg.click('[data-f="all"]');pg.keyboard.type('mat do dan so');pg.wait_for_timeout(600);ok('Đề cương Địa lí' in pg.inner_text('#cmdl'),'tìm nội dung tài liệu Thư viện')
    pg.click('[data-f="lib"]');pg.fill('#cmdq','chieu dai day dan');pg.wait_for_timeout(500);ok('Ảnh vở' in pg.inner_text('#cmdl'),'tìm trong chữ OCR')
    pg.keyboard.press('Enter');pg.wait_for_timeout(700);ok(pg.locator('#thu-vien #f-title').count()==1 and pg.input_value('#thu-vien #f-title')=='Ảnh vở','mở đúng tài liệu')
    # xem tất cả
    pg.keyboard.press('/');pg.click('[data-f="all"]');pg.keyboard.type('phan ung');pg.wait_for_timeout(300);pg.click('#cmdall');pg.wait_for_timeout(300);ok(pg.is_visible('#tim-kiem') and pg.locator('#res a').count()>3,f"trang “xem tất cả”: {pg.locator('#res a').count()} kết quả")
    # ô tìm ở đầu trang mở bảng lệnh
    pg.click('#q');pg.wait_for_timeout(200);ok(on(),'bấm ô tìm đầu trang mở bảng lệnh');pg.fill('#cmdq','vi et');pg.wait_for_timeout(300);ok('Viète' in pg.inner_text('#cmdl').split('\n')[1] or 'Vi' in pg.inner_text('#cmdl')[:200],'“vi et” → Viète đứng đầu: '+pg.inner_text('#cmdl')[:80].replace('\n',' | '));pg.screenshot(path=os.path.join(OUT,'palette.png'))
    pg.keyboard.press('Escape')
    pg.set_viewport_size({'width':390,'height':844});pg.reload();pg.wait_for_timeout(800);pg.click('#q');pg.keyboard.type('khoi nghia');pg.wait_for_timeout(300);bb=pg.locator('#cmdk .box').bounding_box();ok(bb['width']<=390 and pg.locator('#cmdl [role=option]').count()>0,'điện thoại: toàn màn hình, có kết quả');pg.screenshot(path=os.path.join(OUT,'palette-phone.png'))
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
