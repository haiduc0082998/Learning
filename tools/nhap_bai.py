#!/usr/bin/env python3
"""Nhập bài học từ tệp JSON vào Sổ ôn tập.

Cách dùng:
  python3 tools/nhap_bai.py bai.json [bai2.json …] [--mon "Toán"] [--thu]   # --thu = chỉ kiểm tra, không ghi
  python3 tools/nhap_bai.py --lam-lai                                     # dựng lại từ các JSON đã nhập
  python3 tools/nhap_bai.py --xoa <id-bài>                                # bỏ một bài đã nhập
  Đáp án dạng số mặc định đếm từ 0 (0 = A); thêm --dap-an-tu-1 nếu tệp đếm từ 1. Có thể ghi chữ cái ("B") hoặc nguyên văn phương án.

Lệnh sẽ:
  1. Đọc JSON (tự nhận nhiều dạng: mảng bài, {"lessons":[…]}, {"bai":[…]}, một bài đơn, hoặc chỉ danh sách câu hỏi).
  2. Chuẩn hóa tên trường tiếng Anh/tiếng Việt (title/tieu_de/ten, content/noi_dung, questions/cau_hoi, answer/dap_an …).
  3. Kiểm tra: thiếu tiêu đề, trùng id, đáp án sai chỉ số, câu trắc nghiệm thiếu phương án… → báo rõ từng chỗ; lỗi nặng thì dừng, không ghi gì.
  4. Lưu bản chuẩn hóa vào data/bai-nhap/<nguồn>.json (nguồn sự thật) và dựng lại bai-nhap-data.js (trang tải tệp này).
  Không bao giờ ghi đè im lặng: bài có id trùng với bài của NGUỒN KHÁC sẽ bị từ chối (đổi id hoặc --ghi-de).
Định dạng đầy đủ: xem tools/nhap_bai_mau.json và README.md (mục “Nhập bài từ JSON”).
"""
import json, os, re, sys, unicodedata, hashlib, argparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('L2_BAINHAP_SRC') or os.path.join(ROOT, 'data', 'bai-nhap')
OUT = os.environ.get('L2_BAINHAP_OUT') or os.path.join(ROOT, 'bai-nhap-data.js')

MONS = {'toan': 'Toán', 'ngu van': 'Ngữ văn', 'van': 'Ngữ văn', 'khtn': 'KHTN', 'ly': 'KHTN', 'vat ly': 'KHTN', 'hoa': 'KHTN', 'hoa hoc': 'KHTN', 'sinh': 'KHTN', 'sinh hoc': 'KHTN',
        'tieng anh': 'Tiếng Anh', 'anh': 'Tiếng Anh', 'english': 'Tiếng Anh', 'math': 'Toán', 'literature': 'Ngữ văn', 'science': 'KHTN',
        'lich su': 'Lịch sử – Địa lí', 'dia li': 'Lịch sử – Địa lí', 'lich su dia li': 'Lịch sử – Địa lí', 'su dia': 'Lịch sử – Địa lí',
        'tin': 'Tin học', 'tin hoc': 'Tin học', 'c++': 'C++', 'cpp': 'C++', 'gdcd': 'GDCD', 'gddp': 'GDĐP', 'hdtn': 'HĐTN – Hướng nghiệp'}

def fold(s):
    s = unicodedata.normalize('NFD', str(s or '')).replace('đ', 'd').replace('Đ', 'D')
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn').lower().strip()

def slug(s, n=48):
    return re.sub(r'[^a-z0-9]+', '-', fold(s)).strip('-')[:n].strip('-') or 'bai'

def pick(d, *keys, default=None):
    """Lấy giá trị theo nhiều tên trường (không phân biệt hoa thường, dấu, _ - khoảng trắng)."""
    if not isinstance(d, dict): return default
    norm = {re.sub(r'[\s_\-]+', '', fold(k)): v for k, v in d.items()}
    for k in keys:
        v = norm.get(re.sub(r'[\s_\-]+', '', fold(k)))
        if v not in (None, '', [], {}): return v
    return default

def text(v):
    if v is None: return ''
    if isinstance(v, (int, float)): return str(v)
    if isinstance(v, list): return '\n'.join(text(x) for x in v if text(x))
    if isinstance(v, dict):
        t = pick(v, 'text', 'noi dung', 'content', 'value', 'md', 'markdown')
        return text(t) if t is not None else json.dumps(v, ensure_ascii=False)
    return str(v).replace('\r\n', '\n').strip()

class Report:
    def __init__(s): s.err, s.warn = [], []
    def e(s, where, msg): s.err.append(f'  ✗ {where}: {msg}')
    def w(s, where, msg): s.warn.append(f'  ! {where}: {msg}')

LET = 'ABCDEFGH'
ONE_BASED = [False]  # --dap-an-tu-1: đáp án dạng số đếm từ 1

def norm_q(q, where, R):
    if isinstance(q, str): q = {'de': q}
    if not isinstance(q, dict): R.e(where, 'câu hỏi không phải đối tượng/chuỗi'); return None
    de = text(pick(q, 'de', 'question', 'cau hoi', 'cau', 'q', 'prompt', 'noi dung', 'content', 'text'))
    if not de: R.e(where, 'câu hỏi trống'); return None
    opts = pick(q, 'opts', 'options', 'lua chon', 'phuong an', 'choices', 'answers')
    if opts is None and any(k in q for k in ('A', 'B', 'a', 'b')):
        opts = [q.get(L) or q.get(L.lower()) for L in 'ABCD' if (q.get(L) or q.get(L.lower())) is not None]
    if isinstance(opts, dict): opts = [opts[k] for k in sorted(opts)]
    sol = text(pick(q, 'sol', 'solution', 'loi giai', 'giai thich', 'explanation', 'huong dan', 'goi y', 'dap an chi tiet'))
    ans = pick(q, 'ans', 'answer', 'dap an', 'correct', 'key')
    item = {'de': de, 'sol': sol}
    diem = pick(q, 'diem', 'points', 'score')
    if diem is not None:
        try: item['diem'] = float(str(diem).replace(',', '.'))
        except ValueError: R.w(where, f'điểm “{diem}” không phải số – bỏ qua')
    dang = text(pick(q, 'dang', 'type name', 'chu de', 'topic', 'tag'))
    if dang: item['dang'] = dang[:60]
    so = text(pick(q, 'so', 'number', 'question_number'))
    if so: item['so'] = so[:40]
    if opts:
        opts = [text(o) for o in opts]
        opts = [re.sub(r'^\s*[A-Ha-h][.):]\s+', '', o) for o in opts]
        if len(opts) < 2: R.e(where, 'trắc nghiệm cần ít nhất 2 phương án'); return None
        if len(opts) > 8: R.e(where, 'tối đa 8 phương án'); return None
        if ans is None: R.e(where, 'trắc nghiệm thiếu đáp án (ans/answer/dap_an)'); return None
        k = None; one = ONE_BASED[0]
        if isinstance(ans, str) and re.fullmatch(r'\s*\d+\s*', ans): ans = int(ans)
        if isinstance(ans, bool): k = None
        elif isinstance(ans, int):
            n = ans - 1 if one else ans
            if 0 <= n < len(opts): k = n
            elif not one and ans == len(opts): k = ans - 1; R.w(where, f'đáp án {ans} vượt chỉ số – hiểu là đếm từ 1 → {LET[k]} (dùng --dap-an-tu-1 nếu cả tệp đếm từ 1)')
        elif isinstance(ans, str):
            a = ans.strip(); m = re.fullmatch(r'([A-Ha-h])[.)]?', a)
            if m: k = LET.index(m.group(1).upper())
            else:
                hits = [i for i, o in enumerate(opts) if fold(o) == fold(re.sub(r'^\s*[A-Ha-h][.):]\s+', '', a))]
                k = hits[0] if len(hits) == 1 else None
        if k is None or not (0 <= k < len(opts)): R.e(where, f'đáp án “{ans}” không khớp phương án nào'); return None
        item.update(kieu='tn', opts=opts, ans=k)
    else:
        item['kieu'] = 'tl'
        if not sol and ans is not None: item['sol'] = text(ans)
        if not item['sol']: R.w(where, 'tự luận chưa có lời giải/đáp án')
    return item

def norm_lesson(L, i, src, mon_default, R):
    where = f'{src} › bài {i+1}'
    if isinstance(L, list): L = {'cau_hoi': L}
    if not isinstance(L, dict): R.e(where, 'không phải đối tượng JSON'); return None
    t = text(pick(L, 'title', 'tieu de', 'ten', 'ten bai', 'name', 't', 'bai'))
    mon_raw = text(pick(L, 'mon', 'subject', 'mon hoc', 'course')) or mon_default or ''
    mon = MONS.get(fold(mon_raw), mon_raw) or 'Khác'
    qs_raw = pick(L, 'questions', 'cau hoi', 'bai tap', 'exercises', 'quiz', 'qs', 'luyen tap') or []
    if isinstance(qs_raw, dict): qs_raw = list(qs_raw.values())
    content = text(pick(L, 'content', 'noi dung', 'ly thuyet', 'body', 'markdown', 'md', 'text', 'kien thuc', 'theory'))
    secs = pick(L, 'sections', 'muc', 'phan', 'parts')
    sections = []
    if isinstance(secs, list):
        for j, s in enumerate(secs):
            if isinstance(s, str): sections.append({'h': '', 'c': s.strip()}); continue
            h = text(pick(s, 'title', 'tieu de', 'heading', 'h', 'ten'))
            c = text(pick(s, 'content', 'noi dung', 'body', 'text', 'c', 'md'))
            sq = pick(s, 'questions', 'cau hoi', 'bai tap')
            if isinstance(sq, list): qs_raw = list(qs_raw) + sq
            if h or c: sections.append({'h': h[:120], 'c': c})
    if not t:
        if content or sections or qs_raw: t = f'Bài {i+1}'; R.w(where, f'không có tiêu đề – đặt tạm “{t}”')
        else: R.e(where, 'bài trống (không tiêu đề, nội dung, câu hỏi)'); return None
    tom = text(pick(L, 'tom tat', 'summary', 'y chinh', 'key points', 'ghi nho'))
    lesson = {'id': '', 'mon': mon, 't': t[:150], 'lop': text(pick(L, 'lop', 'grade', 'class'))[:10], 'nguon': text(pick(L, 'nguon', 'source', 'tac gia', 'author'))[:120],
              'tom': tom, 'c': content, 'sec': sections, 'q': []}
    raw_id = text(pick(L, 'id', 'ma', 'code', 'slug'))
    lesson['id'] = 'bn-' + (slug(raw_id) if raw_id else slug(f'{mon}-{t}'))
    for j, q in enumerate(qs_raw if isinstance(qs_raw, list) else []):
        it = norm_q(q, f'{where} “{t[:30]}” › câu {j+1}', R)
        if it: lesson['q'].append(it)
    if not (lesson['c'] or lesson['sec'] or lesson['q']): R.w(where, f'“{t[:40]}” chỉ có tiêu đề')
    return lesson

def split_lessons(data):
    if isinstance(data, dict):
        for k in ('lessons', 'bai', 'bai hoc', 'baihoc', 'items', 'data', 'chuong', 'chapters'):
            v = pick(data, k)
            if isinstance(v, list): return v, text(pick(data, 'mon', 'subject'))
        if pick(data, 'questions', 'cau hoi', 'bai tap') is not None and not pick(data, 'title', 'tieu de', 'ten'):
            return [data], text(pick(data, 'mon', 'subject'))
        return [data], ''
    if isinstance(data, list):
        if data and all(isinstance(x, dict) and pick(x, 'de', 'question', 'cau hoi', 'q') and not pick(x, 'title', 'tieu de', 'ten') for x in data):
            return [{'title': 'Bài tập nhập', 'cau_hoi': data}], ''
        return data, ''
    return [], ''

def load_existing():
    out = {}
    if os.path.isdir(SRC):
        for f in sorted(os.listdir(SRC)):
            if f.endswith('.json'):
                with open(os.path.join(SRC, f), encoding='utf-8') as fh: out[f] = json.load(fh)
    return out

def build(all_src):
    lessons = []
    for f, doc in sorted(all_src.items()):
        for L in doc['lessons']:
            L = dict(L); L['src'] = f; lessons.append(L)
    js = ('/* SINH TỰ ĐỘNG bởi tools/nhap_bai.py – KHÔNG SỬA TAY. Nguồn: data/bai-nhap/*.json */\n'
          'window.L2_BAINHAP=' + json.dumps(lessons, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n')
    with open(OUT, 'w', encoding='utf-8') as fh: fh.write(js)
    return lessons

def main():
    ap = argparse.ArgumentParser(description='Nhập bài học từ JSON vào Sổ ôn tập')
    ap.add_argument('files', nargs='*'); ap.add_argument('--mon', default=''); ap.add_argument('--thu', action='store_true', help='chỉ kiểm tra, không ghi')
    ap.add_argument('--ghi-de', action='store_true', help='cho phép thay bài trùng id của nguồn khác'); ap.add_argument('--lam-lai', action='store_true'); ap.add_argument('--dap-an-tu-1', action='store_true', help='đáp án dạng số đếm từ 1 (1 = A)'); ap.add_argument('--xoa')
    a = ap.parse_args(); ONE_BASED[0] = a.dap_an_tu_1
    existing = load_existing()
    if a.xoa:
        hit = False
        for f, doc in existing.items():
            n = len(doc['lessons']); doc['lessons'] = [L for L in doc['lessons'] if L['id'] != a.xoa]
            if len(doc['lessons']) != n:
                hit = True; p = os.path.join(SRC, f)
                if doc['lessons']: json.dump(doc, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
                else: os.remove(p)
        if not hit: print('Không có bài', a.xoa); sys.exit(1)
        build(load_existing()); print('Đã bỏ', a.xoa); return
    if a.lam_lai or not a.files:
        ls = build(existing); print(f'Dựng lại bai-nhap-data.js: {len(ls)} bài'); return
    R = Report(); new = {}
    for path in a.files:
        name = slug(os.path.splitext(os.path.basename(path))[0], 40) + '.json'
        try:
            raw = open(path, encoding='utf-8-sig').read()
            data = json.loads(raw)
        except FileNotFoundError: R.e(path, 'không tìm thấy tệp'); continue
        except json.JSONDecodeError as ex: R.e(path, f'JSON lỗi ở dòng {ex.lineno} cột {ex.colno}: {ex.msg}'); continue
        if len(raw) > 20_000_000: R.e(path, 'tệp quá lớn (> 20 MB)'); continue
        arr, mon_file = split_lessons(data)
        ls = [x for x in (norm_lesson(L, i, os.path.basename(path), a.mon or mon_file, R) for i, L in enumerate(arr)) if x]
        seen = {}
        for L in ls:
            base = L['id']; k = 2
            while L['id'] in seen: L['id'] = f'{base}-{k}'; k += 1
            if L['id'] != base: R.w(os.path.basename(path), f'id trùng trong tệp “{base}” → đổi thành “{L["id"]}”')
            seen[L['id']] = 1
            for j, q in enumerate(L['q']): q['id'] = f"nh-{L['id'][3:]}-{j+1}"
        new[name] = {'from': os.path.basename(path), 'lessons': ls}
    # trùng id với nguồn khác
    owner = {L['id']: f for f, doc in existing.items() for L in doc['lessons']}
    for f, doc in new.items():
        for L in doc['lessons']:
            o = owner.get(L['id'])
            if o and o != f and not a.ghi_de: R.e(f, f'id “{L["id"]}” đã có trong {o} (đổi id trong JSON, hoặc chạy với --ghi-de)')
    for m in R.warn: print(m)
    for m in R.err: print(m)
    tot = sum(len(d['lessons']) for d in new.values()); tq = sum(len(L['q']) for d in new.values() for L in d['lessons'])
    if R.err:
        print(f'\n✗ {len(R.err)} lỗi – CHƯA nhập gì. Sửa JSON rồi chạy lại.'); sys.exit(1)
    by = {}
    for d in new.values():
        for L in d['lessons']: by[L['mon']] = by.get(L['mon'], 0) + 1
    print(f'\n✓ Hợp lệ: {tot} bài, {tq} câu hỏi ({", ".join(f"{k}: {v}" for k, v in by.items())}), {len(R.warn)} lưu ý.')
    if a.thu: print('(chế độ thử – không ghi gì)'); return
    os.makedirs(SRC, exist_ok=True)
    if a.ghi_de:
        ids = {L['id'] for d in new.values() for L in d['lessons']}
        for f, doc in existing.items():
            if f in new: continue
            keep = [L for L in doc['lessons'] if L['id'] not in ids]
            if len(keep) != len(doc['lessons']):
                p = os.path.join(SRC, f)
                if keep: doc['lessons'] = keep; json.dump(doc, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
                else: os.remove(p)
    for f, doc in new.items():
        if f in existing: print(f'  (thay bản nhập trước của {f})')
        json.dump(doc, open(os.path.join(SRC, f), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    ls = build(load_existing())
    print(f'Đã ghi data/bai-nhap/ và dựng bai-nhap-data.js: tổng {len(ls)} bài. Mở trang › Khóa học › “Bài học mới”.')

if __name__ == '__main__':
    main()
