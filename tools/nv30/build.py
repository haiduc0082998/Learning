"""Sinh nv30-data.js từ tools/nv30/de.json. Rút gọn trích dẫn dài từ văn bản còn bản quyền trong câu hỏi/đáp án:
   – dòng thơ đứng riêng (≥ 2 dòng ngắn liên tiếp) → thay bằng ghi chú;  – câu trích đứng riêng dài > 25 chữ → giữ 10 chữ đầu + “…”."""
import json,re,os
here=os.path.dirname(os.path.abspath(__file__));root=os.path.abspath(os.path.join(here,'..','..'))
R=json.load(open(os.path.join(here,'de.json')))
def trim(t,keep_first=True,prose=True):
  L=t.split('\n');out=[];i=0
  while i<len(L):
    l=L[i]
    if i==0 and keep_first: out.append(l);i+=1;continue
    plain=not re.match(r'^\s*[-–+*•]|^\s*[a-e]\.|^\s*\d+\)',l)
    if plain and len(l.split())<=12:
      j=i
      while j<len(L) and len(L[j].split())<=12 and not re.match(r'^\s*[-–+*•]',L[j]): j+=1
      if j-i>=2: out.append(f'[{j-i} dòng thơ trích trong văn bản – xem văn bản đã dán]');i=j;continue
    if prose and plain and len(l.split())>25:
      w=l.split();out.append(' '.join(w[:10])+' … (câu văn trong văn bản – xem văn bản đã dán)');i+=1;continue
    out.append(l);i+=1
  return '\n'.join(out)
D=[]
for r in R:
  D.append({'n':r['n'],'kind':r['kind'],'rt':r['rtitle'],'rs':r['rsrc'],'vp':r['vprompt'],'vt':r['vtitle'],'vs':r['vsrc'],'viet':trim(r['viet'],False,False),
   'qs':[{'n':q['n'],'d':q['d'],'q':trim(q['q']),'a':trim(q['a'],False,False)} for q in r['qs']]})
open(os.path.join(root,'nv30-data.js'),'w').write('/* Sinh tự động bởi tools/nv30/build.py từ “Bộ đề kiểm tra cuối HKI Ngữ văn 9 Quảng Ninh – 30 đề” (file học sinh gửi).\n   KHÔNG chứa văn bản đọc hiểu / truyện (còn bản quyền): chỉ tên văn bản, nguồn, câu hỏi, đề viết, đáp án và dàn ý theo hướng dẫn chấm (đã bỏ phần biểu điểm). */\nwindow.NV30='+json.dumps(D,ensure_ascii=False)+';\n')
n=sum('xem văn bản đã dán' in q['q'] for d in D for q in d['qs'])
print('ok',len(D),'câu rút gọn trích dẫn:',n,os.path.getsize(os.path.join(root,'nv30-data.js')))
