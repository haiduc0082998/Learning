"""E2E: dữ liệu cũ trong localStorage (ảnh Base64, ghi chú, bài làm) được sao sang IndexedDB khi mở trang,
giao diện cũ vẫn hiện ảnh/ghi chú, localStorage giữ nguyên, mở lại trang không nhân bản."""
import os,sys,subprocess,time,json
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
PNG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
srv=subprocess.Popen(['python3','-m','http.server','8765','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(300)
    th=pg.evaluate("document.querySelector('[data-th]')?.dataset.th")
    ok(bool(th),f'có ô ảnh theo bài: {th}')
    pg.evaluate("""([th,png])=>{localStorage.setItem('tlht-pics',JSON.stringify({[th]:[png,png]}));localStorage.setItem('tlht-notes','Ghi chú thử nghiệm');localStorage.setItem('tlht-nvans',JSON.stringify({'kttx3-a-1':'trả lời thử'}))}""",[th,PNG])
    before=pg.evaluate("JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])))")
    pg.reload();pg.wait_for_function("window.L2&&window.L2.lastMigration",timeout=15000)
    r=pg.evaluate("window.L2.lastMigration");ok(r['status']=='completed' and r['photos']['added']==1 and r['photos']['duplicate']==1,f"migration report {r['status']} {r['photos']}")
    c=pg.evaluate("""async()=>{const db=window.L2.db;const a=await db.attachments.toArray();const b=await db.attachmentBlobs.get(a[0].id);return{n:a.length,size:a[0].sizeBytes,blob:b.blob.size,type:b.blob.type,note:(await db.notes.get('legacy:ghi-chu')).text,ans:(await db.answers.get('kttx3-a-1')).text}}""")
    ok(c['n']==1 and c['size']==c['blob'] and c['type']=='image/png','ảnh lưu dạng Blob, đúng kích thước');ok(c['note']=='Ghi chú thử nghiệm' and c['ans']=='trả lời thử','ghi chú + bài làm đã sao')
    after=pg.evaluate("JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('tlht-pics')||k.startsWith('tlht-notes')||k.startsWith('tlht-nvans')).map(k=>[k,localStorage.getItem(k)])))")
    ok(all(json.loads(after)[k]==json.loads(before)[k] for k in json.loads(after)),'localStorage giữ nguyên')
    pg.goto('http://localhost:8765/index.html#ghi-chu');pg.wait_for_timeout(500);ok(pg.input_value('#notes')=='Ghi chú thử nghiệm','giao diện cũ vẫn đọc ghi chú');ok('IndexedDB' in pg.inner_text('#l2stat'),'trạng thái hiện ở Ghi chú: '+pg.inner_text('#l2stat'))
    pg.reload();pg.wait_for_function("window.L2&&window.L2.lastMigration",timeout=15000);ok(pg.evaluate("window.L2.db.attachments.count()")==1,'mở lại không nhân bản ảnh')
    # tính năng cũ vẫn chạy khi IndexedDB bị tắt
    pg2=b.new_page();pg2.add_init_script("Object.defineProperty(window,'indexedDB',{get(){return undefined}})");e2=[];pg2.on('pageerror',lambda e:e2.append(str(e)));pg2.route('https://**',lambda r:r.abort())
    pg2.goto('http://localhost:8765/index.html#ghi-chu');pg2.wait_for_timeout(1500);ok('không khả dụng' in pg2.inner_text('#l2stat') and not e2,'không có IndexedDB → báo nhẹ, không lỗi')
    ok(not errs,f'errors {errs}')
    b.close()
srv.kill();print('FAILS',F);sys.exit(1 if F else 0)
