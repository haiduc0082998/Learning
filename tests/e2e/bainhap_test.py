"""E2E: Nhập bài từ JSON – lệnh tools/nhap_bai.py (nhiều dạng JSON, báo lỗi, không ghi khi lỗi) + trang Bài học mới (Markdown an toàn, trắc nghiệm, tự luận)."""
import os,sys,subprocess,time,json,tempfile,shutil,re,base64,xml.etree.ElementTree as ET
sys.path.insert(0,os.path.dirname(__file__))
from common import ROOT,OUT
from playwright.sync_api import sync_playwright
F=[]
def ok(c,m):print(('PASS ' if c else 'FAIL ')+m);(None if c else F.append(m))
FX=os.path.join(ROOT,'tests','fixtures','nhap');T=tempfile.mkdtemp()
env=dict(os.environ,L2_BAINHAP_SRC=os.path.join(T,'src'),L2_BAINHAP_OUT=os.path.join(T,'bai-nhap-data.js'))
run=lambda *a:subprocess.run(['python3',os.path.join(ROOT,'tools','nhap_bai.py'),*a],capture_output=True,text=True,env=env)
r=run(os.path.join(FX,'bad.json'));ok(r.returncode==1 and 'CHƯA nhập' in r.stdout and not os.path.exists(env['L2_BAINHAP_OUT']),'JSON lỗi → báo lỗi, không ghi')
r=run(os.path.join(FX,'en.json'),os.path.join(FX,'ab.json'),os.path.join(ROOT,'tools','nhap_bai_mau.json'),'--thu');ok(r.returncode==0 and 'chế độ thử' in r.stdout and not os.path.exists(env['L2_BAINHAP_OUT']),'--thu: chỉ kiểm tra')
r=run(os.path.join(FX,'en.json'),os.path.join(FX,'ab.json'),os.path.join(ROOT,'tools','nhap_bai_mau.json'));ok(r.returncode==0 and 'tổng 4 bài' in r.stdout,'nhập 3 tệp (tiếng Anh, tiếng Việt, khóa A/B) → 4 bài')
js=open(env['L2_BAINHAP_OUT']).read();D=json.loads(js.split('=',1)[1].rstrip(';\n'))
q=[x for B in D for x in B['q']];ok(any(x.get('opts')==['go','goes','going','gone'] and x['ans']==1 for x in q),'đáp án số (0 = A) → goes')
ok(any(x.get('opts')==['2','4','8','16'] and x['ans']==1 for x in q),'khóa A/B/C/D + đáp án “B. 4”')
ok(any(B['mon']=='Tiếng Anh' for B in D) and any(B['mon']=='Toán' for B in D),'chuẩn hóa tên môn (English→Tiếng Anh, toan→Toán)')
# trùng id với nguồn khác → từ chối
shutil.copy(os.path.join(FX,'ab.json'),os.path.join(T,'ab-copy.json'));r=run(os.path.join(T,'ab-copy.json'));ok(r.returncode==1 and 'đã có trong ab.json' in r.stdout,'trùng id với nguồn khác → từ chối, không ghi đè')
# Bài học 17/12: kiểm tra dữ liệu xuất bản, không dựa vào tài khoản Firebase.
with open(os.path.join(ROOT,'bai-nhap-data.js'),encoding='utf-8') as fh:
    published={L['id']:L for L in json.loads(fh.read().split('=',1)[1].rstrip(';\n'))}
en=published['bn-anh9-gs-sample-test-6-20261217']
ok([q.get('so') for q in en['q']]==['Câu '+str(n) for n in range(5,41)],'Sample Test 6: giữ nguyên thứ tự câu 5–40')
ok(all(q.get('sol') for q in en['q']) and sum(q.get('diem',0) for q in en['q'])==9,'Sample Test 6: 36 câu có giải thích, tổng 9 điểm')
ok('Chưa có audio hoặc transcript' in en['c'],'Listening 1–4: báo thiếu dữ liệu, không chấm suy đoán')
ok(en['q'][6]['ans']==0 and en['q'][16]['ans']==1,'Sample Test 6: câu 11 A và câu 21 B')
geo=published['bn-toan9-tiep-tuyen-20261217']
content='\n'.join([geo['c']]+[s['c'] for s in geo['sec']])
encoded=re.findall(r'data:image/svg\+xml;base64,([A-Za-z0-9+/=]+)',content)
ok(len(encoded)==2,'Hình học: có cả hình chính và hình phụ')
if len(encoded)==2:
    names=['toan9-tiep-tuyen-20261217.svg','toan9-tiep-tuyen-20261217-hinh-phu.svg']
    for payload,name in zip(encoded,names):
        raw=base64.b64decode(payload,validate=True)
        with open(os.path.join(ROOT,'assets',name),'rb') as fh:
            ok(raw.strip()==fh.read().strip() and ET.fromstring(raw).tag.endswith('}svg'),'Hình SVG nhúng hợp lệ: '+name)
ok('2R/5' in geo['tom'],'Hình học: kết quả BM = 2R/5')
srv=subprocess.Popen(['python3','-m','http.server','8809','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U='http://localhost:8809/index.html'
with sync_playwright() as p:
    b=p.chromium.launch()
    real=b.new_page(viewport={'width':390,'height':844});real.route('https://**',lambda r:r.abort())
    real.goto(U+'#bn-anh9-gs-sample-test-6-20261217')
    ev=real.locator('#bn-anh9-gs-sample-test-6-20261217')
    ev.locator('.bnq').first.wait_for(state='visible')
    ok([label.split(' · ')[0] for label in ev.locator('.bnq .k').all_text_contents()]==['Câu '+str(n) for n in range(5,41)],'Web: hiển thị số câu đúng như đề gốc')
    real.goto(U+'#bn-toan9-tiep-tuyen-20261217')
    gv=real.locator('#bn-toan9-tiep-tuyen-20261217')
    gv.locator('img.bnimg').first.wait_for(state='visible')
    images=gv.locator('img.bnimg')
    ok(images.count()==2,'Web: hiển thị đủ 2 hình học')
    for img in images.all():
        img.scroll_into_view_if_needed()
        ok(img.evaluate('(el) => el.decode().then(() => el.naturalWidth > 0)'),'Web: tải hình '+(img.get_attribute('alt') or '')[:30])
    real.close()
    pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('https://**',lambda r:r.abort())
    pg.route(re.compile(r'/bai-nhap-data\.js(?:\?.*)?$'),lambda r:r.fulfill(status=200,content_type='text/javascript',body=js))
    pg.on('dialog',lambda d:(errs.append('dialog '+d.message),d.dismiss()))
    pg.goto(U+'#bai-nhap');pg.wait_for_timeout(1200)
    ok(pg.locator('#bai-nhap .bnc').count()==4,'trang Bài học mới: 4 bài');ok('Tiếng Anh' in pg.inner_text('#bai-nhap') and 'KHTN' in pg.inner_text('#bai-nhap'),'nhóm theo môn')
    eid=[B['id'] for B in D if B['mon']=='Tiếng Anh'][0]
    pg.goto(U+'#'+eid);pg.wait_for_timeout(500);v=pg.locator('#'+eid)
    ok(v.locator('script').count()==0 and '<script>' in v.inner_text(),'không chạy <script> trong JSON (hiện dạng chữ)')
    ok(v.locator('img').count()==0,'bỏ ảnh javascript:');ok(v.locator('.bnbody b:has-text("work")').count()==1 and v.locator('.bnbody li').count()>=2,'Markdown: đậm + danh sách')
    v.locator('.bnopt[data-i="1"]').first.click();pg.wait_for_timeout(200);ok('right' in v.locator('.bnopt[data-i="1"]').first.get_attribute('class'),'trắc nghiệm chấm đúng')
    h=pg.evaluate("JSON.parse(localStorage.getItem('tlht-hist')||'{}')");ok(any(k.startswith('nh-') for k in h),'ghi tiến độ (Thống kê / Ôn câu sai)')
    v.locator('textarea.nvta').fill('Bài làm của tôi');pg.wait_for_timeout(300);ok('Bài làm của tôi' in (pg.evaluate("localStorage.getItem('tlht-nvans')") or ''),'tự luận: ô làm bài tự lưu')
    mid=[B['id'] for B in D if B['mon']=='KHTN'][0];pg.goto(U+'#'+mid);pg.wait_for_timeout(500);v=pg.locator('#'+mid)
    ok(v.locator('table').count()==1 and v.locator('.l2sum').count()>=1,'bảng Markdown + ô Tóm tắt')
    pg.reload();pg.wait_for_timeout(1500);ok(pg.is_visible('#'+mid),'mở thẳng link bài nhập')
    ok(pg.evaluate(f"window.NH_ITEMS.filter(x=>x.nguon&&x.href&&x.href.startsWith('#{mid}')).length")==2,'câu hỏi vào ngân hàng tra cứu')
    w=pg.evaluate('document.documentElement.scrollWidth');ok(w==390,'điện thoại không tràn %d'%w)
    ok(not errs,f'errors {errs}');b.close()
srv.kill();shutil.rmtree(T,ignore_errors=True);print('FAILS',F);sys.exit(1 if F else 0)
