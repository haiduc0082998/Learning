import { describe, it, expect } from 'vitest';
import './setup.js';
await import('../../core/search.js');
const S = globalThis.L2Search;
const idx = () => S.createIndex([
  { id: 'a', kind: 'content', title: 'Phương trình bậc hai', text: 'Công thức nghiệm ax² + bx + c = 0, biệt thức Δ.', cat: 'Toán 9', link: '#a' },
  { id: 'b', kind: 'content', title: 'Hệ thức Vi-ét', text: 'Áp dụng cho phương trình bậc hai có nghiệm.', cat: 'Toán 9', link: '#b' },
  { id: 'c', kind: 'content', title: 'Đường Kách mệnh', text: 'Tác phẩm của Nguyễn Ái Quốc xuất bản năm 1927.', cat: 'Sử – Địa', link: '#c' },
  { id: 'd', kind: 'document', title: 'Ảnh chụp vở', text: 'Ghi chép về điện trở và định luật Ôm.', tags: ['KHTN', 'điện'], link: '#d' },
  { id: 'e', kind: 'content', title: 'Bài 5', text: 'x'.repeat(500) + ' Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên ' + 'y'.repeat(500), link: '#e' },
]);
describe('Chuẩn hóa tiếng Việt cho tìm kiếm (nhóm 10)', () => {
  it('foldKeep giữ nguyên độ dài, bỏ dấu, đ → d, dấu câu → khoảng trắng', () => {
    for (const s of ['Đường Kách mệnh – 1927!', 'Nguyễn Ái Quốc', 'Δ = b² − 4ac', 'Tiếng Việt'.normalize('NFD'), '🙂 vui']) expect(S.foldKeep(s).length).toBe(s.length);
    expect(S.foldKeep('Đường Kách mệnh')).toBe('duong kach menh');
    expect(S.tokens('  Nguyễn  ái QUỐC ')).toEqual(['nguyen', 'ai', 'quoc']);
    expect(S.tokens('Tiếng Việt'.normalize('NFD'))).toEqual(S.tokens('Tiếng Việt'));
  });
});
describe('Xếp hạng và khớp', () => {
  it('mọi từ phải có mặt; tiêu đề xếp trên nội dung', () => {
    const r = S.search(idx(), 'phuong trinh bac hai');
    expect(r.map(x => x.entry.id)).toEqual(['a', 'b']); expect(r[0].where).toBe('title');
    expect(S.search(idx(), 'phuong trinh lop 12')).toEqual([]);
  });
  it('gõ có dấu hay không dấu đều như nhau', () => {
    expect(S.search(idx(), 'Đường Kách mệnh')[0].entry.id).toBe('c');
    expect(S.search(idx(), 'duong kach menh')[0].entry.id).toBe('c');
  });
  it('tìm trong thẻ của tài liệu', () => { expect(S.search(idx(), 'dien')[0].entry.id).toBe('d'); });
  it('đoạn trích nằm quanh chỗ khớp, tô sáng đúng chữ gốc có dấu', () => {
    const r = S.search(idx(), 'cach mang thanh nien').find(x => x.entry.id === 'e');
    expect(r.snippet.text).toContain('Cách mạng Thanh niên'); expect(r.snippet.text.length).toBeLessThan(260);
    const hl = r.snippet.ranges.map(([a, b]) => r.snippet.text.slice(a, b));
    expect(hl).toEqual(expect.arrayContaining(['Cách', 'mạng', 'Thanh', 'niên']));
  });
  it('gõ sai chính tả (thiếu chữ, hoán vị) vẫn tìm được, đánh dấu gần đúng', () => {
    const r = S.search(idx(), 'phuong trnh bac hia'); expect(r[0].entry.id).toBe('a'); expect(r[0].fuzzy).toBe(true); expect(r[0].corrected).toBe('phuong trinh bac hai');
    expect(S.search(idx(), 'kach mennh')[0].entry.id).toBe('c');
  });
  it('khớp ở đầu âm tiết: “hia” không khớp vào giữa “nghia”', () => { const i = S.createIndex([{ id: 'n', kind: 'content', title: 'Ý nghĩa', text: 'nghĩa' }]); expect(S.search(i, 'hia', { fuzzy: false })).toEqual([]); expect(S.search(i, 'nghi')[0].entry.id).toBe('n'); });
  it('khoảng cách Damerau–Levenshtein', () => { expect(S.dl('hia','hai',2)).toBe(1); expect(S.dl('trnh','trinh',2)).toBe(1); expect(S.dl('abc','xyz',1)).toBe(2); });
  it('“vi et” tìm được “Viète”; kí tự IPA không tạo từ giả', () => {
    const i = S.createIndex([{ id: 'v', kind: 'content', title: 'Định lí Viète', text: '' }, { id: 'g', kind: 'content', title: 'Từ vựng', text: 'get rid of /ɡet rɪd ɒv/' }]);
    expect(S.search(i, 'vi et').map(r => r.entry.id)).toEqual(['v']); expect(S.search(i, 'viet')[0].entry.id).toBe('v');
    expect(S.search(i, 'et', { fuzzy: false })).toEqual([]);
  });
  it('lọc theo loại', () => { expect(S.search(idx(), 'nguyen ai quoc', { filter: e => e.kind === 'content' }).map(x => x.entry.id).sort()).toEqual(['c', 'e']); });
  it('thay nguồn động (tài liệu) không ảnh hưởng mục tĩnh', () => {
    const i = idx(); i.replace('document', [{ id: 'z', kind: 'document', title: 'Đề cương mới', text: '' }]);
    expect(S.search(i, 'dien')).toEqual([]); expect(S.search(i, 'de cuong')[0].entry.id).toBe('z'); expect(S.search(i, 'vi et')[0].entry.id).toBe('b');
  });
});
