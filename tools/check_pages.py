"""Đầu dò triển khai: chờ GitHub Pages dựng xong bản ứng với commit HEAD và báo thành công/thất bại (kèm dòng lỗi).
Chạy sau mỗi lần push:  python3 tools/check_pages.py   (cần gh đã đăng nhập; thoát mã 1 nếu dựng lỗi)."""
import json,subprocess,sys,time
R='haiduc0082998/Learning'
head=subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip()
for _ in range(40):
    out=subprocess.run(['gh','run','list','-R',R,'-L','10','--json','headSha,status,conclusion,databaseId,workflowName,createdAt'],capture_output=True,text=True)
    runs=[r for r in json.loads(out.stdout or '[]') if r['headSha']==head and 'pages' in r['workflowName']]
    if runs and runs[0]['status']=='completed':
        r=runs[0]
        if r['conclusion']=='success':print(f'OK  GitHub Pages đã đăng {head[:7]} (run {r["databaseId"]})');sys.exit(0)
        log=subprocess.run(['gh','run','view',str(r['databaseId']),'-R',R,'--log-failed'],capture_output=True,text=True).stdout
        err=[l for l in log.splitlines() if 'rror' in l][:3]
        print(f'LỖI GitHub Pages dựng thất bại cho {head[:7]}:');print('\n'.join(x[-300:] for x in err));sys.exit(1)
    time.sleep(8)
print('Chưa thấy kết quả dựng trang sau ~5 phút');sys.exit(2)
