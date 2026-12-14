"""Xuất toàn bộ nội dung chữ của Sổ ôn tập ra các tệp .md (thư mục kb/) để nạp vào Knowledge Base của Botpress (hoặc AI khác).
Chạy: python3 tools/kb/export.py  → kb/*.md (mỗi nhóm môn một tệp, mỗi tệp ≤ ~900 KB)."""
import os,sys,subprocess,time,re,json
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from playwright.sync_api import sync_playwright
OUT=os.path.join(ROOT,'kb');os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8799','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.route('https://**',lambda r:r.abort())
    pg.goto('http://localhost:8799/index.html');pg.wait_for_timeout(2500)
    data=pg.evaluate("""()=>{const out=[];document.querySelectorAll('.view').forEach(v=>{const c=v.cloneNode(true);c.querySelectorAll('script,style,svg,img,button,select,textarea,input,.nhopt b').forEach(x=>x.remove());
      c.querySelectorAll('details').forEach(d=>d.setAttribute('open',''));const t=(c.textContent||'').replace(/[ \\t]+/g,' ').replace(/\\s*\\n\\s*/g,'\\n').replace(/\\n{2,}/g,'\\n').trim();
      if(t.length>80)out.push({id:v.id,tab:v.dataset.tab||'',cat:v.dataset.cat||'',h:((v.querySelector('h1,h2')||{}).textContent||v.id).trim(),t})});return out}""")
    b.close()
finally: srv.kill()
# gộp theo môn → ít tệp để tải lên; bỏ các trang công cụ (Thi thử, Thống kê, Đồng bộ, Thư viện, …) và Ngân hàng (trùng với tab Bài tập)
MAP=[('toan',['bai-hoc','bai','bai-tap','de','de-thi','rg']),('ngu-van',['ngu-van','ngu']),('khtn',['hoa-hoc','hoa','khtn-hoa','khtn-ly','khtn-sinh']),
     ('su-dia-gdcd-gddp-hdtn',['lich','gdcd','gdcd-bai-tap','gddp','gddp-bai-tap','hdtn','hdtn-bai-tap']),('tieng-anh',['tieng-anh','tieng']),('tin-cpp',['cpp','tin','tin-bai-tap']),('bai-hoc-moi',['bai-nhap'])]
WHERE={k:g for g,ks in MAP for k in ks}
groups={}
for d in data:
    k=(d['tab'] or d['id'].split('-')[0] or 'khac');g=WHERE.get(k)
    if g:groups.setdefault(g,[]).append(d)
for f in os.listdir(OUT):
    if f.endswith('.md'):os.remove(os.path.join(OUT,f))
n=0
for k,ds in groups.items():
    buf='';part=1
    def flush():
        global n
        if not buf:return
        fn=f'{k}{"-"+str(part) if part>1 else ""}.md';open(os.path.join(OUT,fn),'w').write(f'# Sổ ôn tập – {k}\nNguồn: https://haiduc0082998.github.io/Learning/ (nội dung ôn tập lớp 9)\n\n'+buf);n+=1
    for d in ds:
        sec=f"## {d['h']}\nLink: https://haiduc0082998.github.io/Learning/#{d['id']}\n\n{d['t']}\n\n"
        if len(buf.encode())+len(sec.encode())>900_000 and buf:
            flush();buf='';part+=1
        buf+=sec
    flush()
tot=sum(os.path.getsize(os.path.join(OUT,f)) for f in os.listdir(OUT))
print(n,'tệp',round(tot/1e6,2),'MB')
