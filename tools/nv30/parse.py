"""Tách 30 đề Ngữ văn 9 cuối HKI (Quảng Ninh) từ .docx → JSON.
   KHÔNG lấy văn bản đọc hiểu / truyện (còn bản quyền): chỉ lấy tên, nguồn, câu hỏi, đề viết, đáp án (bỏ dòng cách cho điểm)."""
import docx,glob,re,json,sys,os
src=sys.argv[1];out=sys.argv[2]
def clean_ans(t):
  L=[]
  for l in t.split('\n'):
    s=l.strip()
    if not s: continue
    if re.match(r'^[-–+]?\s*HS\b.*\d+([,.]\d+)?\s*(điểm|đ)\b',s): continue
    if re.match(r'^\(?\s*(Không cho điểm|Mỗi lỗi|Trừ|Cho điểm|Lưu ý chấm)',s,re.I): continue
    if re.match(r'^[-–+]?\s*(Mức|Điểm)\s*\d',s): continue
    if re.search(r':\s*[\d,.\s–-]+điểm\.?\)?$',s): continue
    if s.startswith('(') and 'điểm' in s: continue
    s=re.sub(r'\s*\((\d+([,.]\d+)?\s*điểm)\)','',s)
    s=re.sub(r'\s*\(\s*\d+([,.]\d+)?\s*điểm\s*\)','',s)
    L.append(s)
  return '\n'.join(L)
res=[]
for f in sorted(glob.glob(os.path.join(src,'De *.docx'))):
  n=int(re.search(r'De (\d+)',f).group(1))
  name=os.path.basename(f)[:-5]
  d=docx.Document(f)
  P=[p.text.strip() for p in d.paragraphs]
  P=[p for p in P if p]
  i=next(k for k,p in enumerate(P) if p.startswith('PHẦN I'))
  j=next(k for k,p in enumerate(P) if p.startswith('PHẦN II'))
  h=next(k for k,p in enumerate(P) if 'HẾT' in p and k>j)
  r0=next(k for k in range(i,j) if P[k].startswith('Đọc'))
  rtitle=P[r0+1]
  if len(rtitle)>70 or ':' in rtitle[:30]: rtitle=''
  th=next(k for k in range(r0,j) if P[k].startswith('Thực hiện'))
  rsrc=next((P[k] for k in range(th-1,r0,-1) if P[k].startswith('(') and P[k].endswith(')')),'')
  qs=[];cur=None
  for k in range(th+1,j):
    m=re.match(r'^Câu\s*(\d+)\s*\(([^)]*)\)\.?\s*(.*)$',P[k])
    if m: cur={'n':int(m.group(1)),'d':m.group(2),'q':m.group(3)};qs.append(cur)
    elif cur: cur['q']+='\n'+P[k]
  vprompt=P[j+1]
  vtitle=P[j+2] if j+2<h else ''
  vsrc=next((P[k] for k in range(h-1,j,-1) if P[k].startswith('(') and P[k].endswith(')')),'')
  # đáp án
  T=d.tables[-1];ans={};viet=[]
  for row in T.rows[1:]:
    c=[x.text for x in row.cells]
    if c[0].startswith('TỔNG'):continue
    if c[1].strip().isdigit(): ans.setdefault(int(c[1]),[]).append(clean_ans(c[2]))
    elif c[0].strip()=='II' and c[1].strip() not in ('VIẾT',): viet.append(clean_ans(c[2]))
  for q in qs: q['a']='\n'.join(ans.get(q['n'],[]))
  kind='Bi kịch' if 'Bi kich' in name else 'Nghị luận văn học'
  res.append({'n':n,'file':name,'kind':kind,'rtitle':rtitle,'rsrc':rsrc,'qs':qs,'vprompt':vprompt,'vtitle':vtitle,'vsrc':vsrc,'viet':'\n'.join(viet)})
json.dump(res,open(out,'w'),ensure_ascii=False,indent=1)
print(len(res),[ (r['n'],len(r['qs']),len(r['viet'])) for r in res][:30])
