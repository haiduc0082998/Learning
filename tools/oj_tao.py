"""Sinh oj-data.js (bài tập chấm tự động kiểu VNOI/TPBOJ) từ lời giải mẫu Python – test ẩn sinh ngẫu nhiên, hạt giống cố định.
Chạy: python3 tools/oj_tao.py  → ghi oj-data.js. Thêm bài: thêm một mục vào BAI (đề viết HTML đơn giản, do mình soạn)."""
import json,random,math,os
R=random.Random(2026)
def isp(n):
    if n<2:return False
    i=2
    while i*i<=n:
        if n%i==0:return False
        i+=1
    return True
def nd(n):
    c=0;i=1
    while i*i<=n:
        if n%i==0:c+=1 if i*i==n else 2
        i+=1
    return c
BAI=[]
def bai(id,ten,kho,the,de,vao,ra,ham,mau,an,tl=1000,goiy='',lon=()):
    # lon: test lớn sinh trong trình duyệt (g = bộ sinh, n = cỡ, s = hạt giống), đáp án do hàm chuẩn JS trong ui/oj.js (OJ_REF) tính
    T=[{'i':x,'o':ham(x),'m':1} for x in mau]+[{'i':x,'o':ham(x)} for x in an]+list(lon)
    BAI.append(dict(id=id,ten=ten,kho=kho,the=the,de=de,vao=vao,ra=ra,tl=tl,test=T,goiy=goiy))
# 1
bai('tong-hai-so','Tổng hai số',1,['nhập xuất'],'Cho hai số nguyên <i>a</i>, <i>b</i>. Tính <i>a</i> + <i>b</i>.','Một dòng gồm hai số nguyên a, b (|a|, |b| ≤ 10<sup>18</sup>).','In ra a + b.',
 lambda s:str(sum(map(int,s.split())))+'\n',['3 5\n','-7 2\n'],[f'{R.randint(-10**18,10**18)} {R.randint(-10**18,10**18)}\n' for _ in range(6)]+[f'{10**18} {10**18}\n'],goiy='Tổng có thể tới 2·10<sup>18</sup>: trong C++ dùng <code>long long</code> (vẫn vừa).')
bai('chan-le','Chẵn hay lẻ',1,['rẽ nhánh'],'Cho số nguyên <i>n</i>. In <code>CHAN</code> nếu n chẵn, ngược lại in <code>LE</code>.','Một số nguyên n (|n| ≤ 10<sup>9</sup>).','CHAN hoặc LE.',
 lambda s:('CHAN' if int(s)%2==0 else 'LE')+'\n',['4\n','7\n'],['0\n','-3\n','-8\n']+[f'{R.randint(-10**9,10**9)}\n' for _ in range(5)],goiy='Với số âm, trong C++ <code>-3 % 2 == -1</code> (không phải 1) – nên kiểm tra <code>n % 2 == 0</code>.')
bai('max-ba-so','Số lớn nhất trong ba số',1,['rẽ nhánh'],'Cho ba số nguyên <i>a</i>, <i>b</i>, <i>c</i>. In ra số lớn nhất.','Một dòng ba số nguyên (|x| ≤ 10<sup>9</sup>).','Số lớn nhất.',
 lambda s:str(max(map(int,s.split())))+'\n',['1 9 4\n','-5 -2 -9\n'],[' '.join(str(R.randint(-10**9,10**9)) for _ in range(3))+'\n' for _ in range(6)]+['7 7 7\n'],goiy='So sánh lần lượt: m = a; nếu b > m thì m = b; nếu c > m thì m = c. Hoặc dùng <code>max({a, b, c})</code> (C++) / <code>max(a, b, c)</code> (Python). Giá trị tới 10<sup>9</sup>, số âm vẫn đúng.')
bai('tong-1-den-n','Tổng từ 1 đến n',1,['công thức','vòng lặp'],'Tính S = 1 + 2 + … + <i>n</i>.','Một số nguyên n (1 ≤ n ≤ 10<sup>9</sup>).','Giá trị S.',
 lambda s:str(int(s)*(int(s)+1)//2)+'\n',['5\n','1\n'],['1000000000\n']+[f'{R.randint(1,10**9)}\n' for _ in range(6)],goiy='n tới 10<sup>9</sup> thì vòng lặp vẫn chạy kịp nhưng sát giờ; dùng công thức n(n+1)/2 với <code>long long</code>.')
bai('chu-so','Đếm và cộng chữ số',1,['vòng lặp'],'Cho số nguyên dương <i>n</i>. In số chữ số của n và tổng các chữ số của n.','Một số nguyên n (1 ≤ n ≤ 10<sup>18</sup>).','Hai số trên một dòng: số chữ số, tổng chữ số.',
 lambda s:f'{len(s.strip())} {sum(map(int,s.strip()))}\n',['2026\n','7\n'],['1000000000000000000\n']+[f'{R.randint(1,10**18)}\n' for _ in range(6)],goiy='n tới 10<sup>18</sup> nên đọc n dưới dạng <b>xâu</b>: số chữ số = độ dài xâu; tổng = cộng (kí tự − \'0\'). Hoặc dùng <code>long long</code>/<code>unsigned long long</code> rồi lặp: lấy n % 10, chia n cho 10.')
bai('nguyen-to','Kiểm tra số nguyên tố',2,['số học'],'Cho số nguyên <i>n</i>. In <code>YES</code> nếu n là số nguyên tố, ngược lại in <code>NO</code>.','Một số nguyên n (1 ≤ n ≤ 10<sup>9</sup>).','YES hoặc NO.',
 lambda s:('YES' if isp(int(s)) else 'NO')+'\n',['7\n','1\n'],['2\n','999999937\n','1000000000\n','999999929\n','961\n']+[f'{R.randint(1,10**9)}\n' for _ in range(3)],goiy='Chỉ cần thử ước tới √n (khoảng 31623 lần) – thử tới n sẽ quá thời gian.')
bai('dem-uoc','Đếm ước',2,['số học'],'Cho số nguyên dương <i>n</i>. Đếm số ước dương của n.','Một số nguyên n (1 ≤ n ≤ 10<sup>12</sup>).','Số ước của n.',
 lambda s:str(nd(int(s)))+'\n',['12\n','1\n'],['963761198400\n','999999999989\n','1000000000000\n']+[f'{R.randint(1,10**12)}\n' for _ in range(4)],goiy='Duyệt i từ 1 tới √n: mỗi i chia hết cho n cho ra cặp ước (i, n/i); nếu i·i = n thì chỉ đếm 1.')
bai('ucln-bcnn','ƯCLN và BCNN',2,['số học'],'Cho hai số nguyên dương <i>a</i>, <i>b</i>. In ƯCLN(a, b) và BCNN(a, b).','Một dòng hai số a, b (1 ≤ a, b ≤ 10<sup>9</sup>).','Hai số trên một dòng: ƯCLN, BCNN.',
 lambda s:(lambda a,b:f'{math.gcd(a,b)} {a*b//math.gcd(a,b)}\n')(*map(int,s.split())),['12 18\n','7 5\n'],['1000000000 999999999\n','1 1\n']+[f'{R.randint(1,10**9)} {R.randint(1,10**9)}\n' for _ in range(5)],goiy='Thuật toán Euclid; BCNN = a / ƯCLN · b (chia trước để khỏi tràn, kết quả cần <code>long long</code>).')
def ds(s):
    a=list(map(int,s.split()))[1:];return f'{sum(a)} {max(a)} {min(a)}\n'
def gen_ds(n):return f'{n}\n'+' '.join(str(R.randint(-10**9,10**9)) for _ in range(n))+'\n'
bai('day-so','Tổng, lớn nhất, nhỏ nhất',1,['mảng'],'Cho dãy <i>n</i> số nguyên. In tổng, giá trị lớn nhất và nhỏ nhất của dãy.','Dòng 1: n (1 ≤ n ≤ 10<sup>5</sup>). Dòng 2: n số nguyên (|x| ≤ 10<sup>9</sup>).','Ba số trên một dòng: tổng, lớn nhất, nhỏ nhất.',
 ds,['5\n3 -1 4 1 5\n','1\n-7\n'],[gen_ds(n) for n in (3,10,1000)],lon=[{'g':'day','n':100000,'s':11},{'g':'day','n':100000,'s':12}],goiy='Duyệt một lượt: cộng dồn vào tổng, cập nhật lớn nhất/nhỏ nhất (khởi tạo bằng phần tử đầu tiên, không phải 0). Tổng tới 10<sup>5</sup>·10<sup>9</sup> = 10<sup>14</sup> nên dùng <code>long long</code>.')
def sx(s):
    a=sorted(map(int,s.split()[1:]));return ' '.join(map(str,a))+'\n'
bai('sap-xep','Sắp xếp dãy',2,['mảng','sắp xếp'],'Cho dãy <i>n</i> số nguyên. In dãy theo thứ tự không giảm.','Dòng 1: n (1 ≤ n ≤ 10<sup>5</sup>). Dòng 2: n số nguyên (|x| ≤ 10<sup>9</sup>).','Dãy đã sắp xếp, các số cách nhau một dấu cách.',
 sx,['5\n3 1 4 1 5\n','3\n-2 -9 0\n'],[gen_ds(n) for n in (1,20,2000)],lon=[{'g':'day','n':100000,'s':21},{'g':'day','n':100000,'s':22}],goiy='n = 10<sup>5</sup>: sắp xếp nổi bọt O(n²) quá chậm; dùng <code>sort</code> (C++) hoặc <code>sorted</code> (Python).')
def fib(s):
    n=int(s);a,b=0,1
    for _ in range(n):a,b=b,(a+b)%1000000007
    return f'{a}\n'
bai('fibonacci','Số Fibonacci thứ n',2,['vòng lặp'],'Dãy Fibonacci: F<sub>0</sub> = 0, F<sub>1</sub> = 1, F<sub>n</sub> = F<sub>n−1</sub> + F<sub>n−2</sub>. Tính F<sub>n</sub> chia lấy dư cho 10<sup>9</sup> + 7.','Một số nguyên n (0 ≤ n ≤ 10<sup>6</sup>).','F<sub>n</sub> mod (10<sup>9</sup> + 7).',
 fib,['10\n','0\n'],['1\n','2\n','90\n','1000000\n',f'{R.randint(1000,10**6)}\n'],goiy='Lấy dư sau mỗi phép cộng để số không tràn.')
def ht(s):
    n=int(s);t=sum(i+(n//i if i*i!=n and i!=1 else 0) for i in range(1,int(math.isqrt(n))+1) if n%i==0) if n>1 else 0
    return ('YES' if t==n else 'NO')+'\n'
bai('so-hoan-hao','Số hoàn hảo',2,['số học'],'Số hoàn hảo là số nguyên dương bằng tổng các ước dương nhỏ hơn nó (ví dụ 6 = 1 + 2 + 3). Cho <i>n</i>, in <code>YES</code> nếu n là số hoàn hảo, ngược lại <code>NO</code>.','Một số nguyên n (1 ≤ n ≤ 10<sup>12</sup>).','YES hoặc NO.',
 ht,['6\n','12\n'],['1\n','28\n','496\n','8128\n','33550336\n','8589869056\n','999999999999\n'],goiy='Tính tổng các ước nhỏ hơn n bằng cách duyệt i từ 1 tới √n: nếu n % i == 0 thì cộng i và n/i (trừ khi n/i == n hoặc i·i == n). Chú ý n = 1 không phải số hoàn hảo; n tới 10<sup>12</sup> nên dùng <code>long long</code>.')
def dn(s):return s.strip()[::-1]+'\n'
bai('dao-chuoi','Đảo ngược chuỗi',1,['xâu'],'Cho một xâu <i>s</i> gồm chữ cái và chữ số, không có dấu cách. In xâu đảo ngược.','Một dòng là xâu s (1 ≤ độ dài ≤ 10<sup>5</sup>).','Xâu đảo ngược.',
 dn,['abc123\n','x\n'],[''.join(R.choice('abcxyzABC0123456789') for _ in range(n))+'\n' for n in (2,50,1000)],lon=[{'g':'xau','n':100000,'s':31}],goiy='Đọc cả dòng thành xâu rồi in từ cuối về đầu: C++ <code>reverse(s.begin(), s.end())</code>; Python <code>s[::-1]</code>. Độ dài tới 10<sup>5</sup> nên dùng nhập/xuất nhanh, không cộng xâu từng kí tự trong vòng lặp (Python).')
src='/* Sinh tự động bởi tools/oj_tao.py – đừng sửa tay (sửa trong tools/oj_tao.py rồi chạy lại). Bài tập chấm tự động (#oj). */\nwindow.OJ_BAI='+json.dumps(BAI,ensure_ascii=False,separators=(',',':'))+';\n'
out=os.path.join(os.path.dirname(__file__),'..','oj-data.js');open(out,'w').write(src)
print(len(BAI),'bài',sum(len(b['test']) for b in BAI),'test',len(src)//1024,'KB')
