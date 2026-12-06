import { describe, it, expect } from 'vitest';
import { nodeSha, fakeLS, freshDB } from './setup.js';
const { L2Text, L2Hash, L2DB, L2Migrate, L2Backup } = globalThis;

// ảnh PNG 1×1 thật (67 byte) dạng data URL
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const PNG2 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

describe('Chuẩn hóa tiếng Việt (nhóm test 10)', () => {
  it('bỏ dấu, đ → d, giữ chữ số', () => {
    expect(L2Text.normalize('Đường Kách mệnh – 1927!')).toBe('duong kach menh 1927');
    expect(L2Text.includes('Hội Việt Nam Cách mạng Thanh niên', 'cach mang thanh nien')).toBe(true);
    expect(L2Text.includes('Nguyễn Ái Quốc', 'quoc')).toBe(true);
    expect(L2Text.includes('abc', '')).toBe(false);
  });
  it('tổ hợp dấu kiểu NFD và NFC cho cùng kết quả', () => {
    expect(L2Text.normalize('Tiếng Việt'.normalize('NFD'))).toBe(L2Text.normalize('Tiếng Việt'.normalize('NFC')));
  });
});

describe('SHA-256', () => {
  it('bản JS dự phòng khớp Node crypto', async () => {
    for (const s of ['', 'abc', 'Sổ ôn tập', 'x'.repeat(1000)]) {
      const b = new TextEncoder().encode(s);
      expect(L2Hash.sha256js(b)).toBe(nodeSha(b));
      expect(await L2Hash.sha256Hex(b)).toBe(nodeSha(b));
    }
  });
  it('parseDataURL giải mã đúng byte', () => {
    const p = L2Hash.parseDataURL(PNG);
    expect(p.mime).toBe('image/png');
    expect(p.bytes.length).toBe(Buffer.from(PNG.split(',')[1], 'base64').length);
    expect(L2Hash.parseDataURL('không phải data url')).toBeNull();
  });
});

describe('Schema Dexie v1', () => {
  it('tạo đủ các kho theo đặc tả', async () => {
    const db = freshDB(); await db.open();
    const names = db.tables.map(t => t.name).sort();
    expect(names).toEqual(Object.keys(L2DB.STORES).sort());
    expect(db.verno).toBe(L2DB.SCHEMA_VERSION);
    db.close();
  });
  it('uuid dạng v4', () => { expect(L2DB.uuid()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/); });
  it('phân loại lỗi đầy bộ nhớ', () => {
    expect(L2DB.classify({ name: 'QuotaExceededError' })).toBe('quota');
    expect(L2DB.classify({ name: 'Error', inner: { name: 'QuotaExceededError' } })).toBe('quota');
    expect(L2DB.classify(new Error('x'))).toBe('error');
  });
});

describe('MigrationService localStorage → IndexedDB (nhóm test 3, 5, 9)', () => {
  const legacy = () => fakeLS({
    'tlht-pics': JSON.stringify({ 'bai-1': [PNG, PNG2, PNG], 'bai-2': [PNG] }),
    'tlht-notes': '03:15 – thầy nhấn mạnh OI ⊥ DE',
    'tlht-nvans': JSON.stringify({ 'kttx3-a-1': 'Lời dẫn…', 'kttx3-a-4': 'Em đồng tình.' }),
    'tlht-trans': JSON.stringify([{ at: '00:01', text: 'xin chào' }]),
  });
  it('chuyển ảnh thành Blob + metadata, phát hiện trùng hash trong cùng bài', async () => {
    const db = freshDB(); const ls = legacy();
    const r = await L2Migrate.migrateLocalStorage(db, ls);
    expect(r.status).toBe('completed');
    expect(r.photos).toEqual({ added: 3, duplicate: 1, failed: 0 });
    const metas = await db.attachments.toArray();
    expect(metas).toHaveLength(3);
    for (const a of metas) {
      const blob = (await db.attachmentBlobs.get(a.id)).blob;
      const bytes = new Uint8Array(await blob.arrayBuffer());
      expect(bytes.length).toBe(a.sizeBytes);
      expect(nodeSha(bytes)).toBe(a.sha256);
      expect(a.mimeType).toBe('image/png');
      expect(JSON.stringify(a)).not.toContain('base64');
    }
    expect(await L2DB.diagnose(db)).toEqual({ attachmentsWithoutBlob: [], blobsWithoutAttachment: [], versionsWithoutDocument: [] });
  });
  it('ghi chú, ghi âm, bài làm được sao đúng và localStorage giữ nguyên', async () => {
    const db = freshDB(); const ls = legacy(); const before = new Map(ls._m);
    await L2Migrate.migrateLocalStorage(db, ls);
    expect((await db.notes.get('legacy:ghi-chu')).text).toBe('03:15 – thầy nhấn mạnh OI ⊥ DE');
    expect((await db.notes.get('legacy:ghi-am')).text).toBe('[00:01] xin chào');
    expect((await db.answers.get('kttx3-a-4')).text).toBe('Em đồng tình.');
    expect(ls._m).toEqual(before);
  });
  it('chạy lại không tạo bản sao; sửa ghi chú thì cập nhật và lưu lịch sử hash', async () => {
    const db = freshDB(); const ls = legacy();
    await L2Migrate.migrateLocalStorage(db, ls);
    const r2 = await L2Migrate.migrateLocalStorage(db, ls);
    expect(r2.photos.added).toBe(0); expect(r2.notes.written).toBe(0); expect(r2.answers.written).toBe(0);
    ls.setItem('tlht-notes', 'ghi chú mới');
    const r3 = await L2Migrate.migrateLocalStorage(db, ls);
    expect(r3.notes.written).toBe(1);
    const n = await db.notes.get('legacy:ghi-chu');
    expect(n.text).toBe('ghi chú mới'); expect(n.revisions).toHaveLength(2);
    expect(await db.attachments.count()).toBe(3);
    expect((await L2Migrate.lastReport(db)).status).toBe('completed');
  });
  it('dữ liệu cũ hỏng thì báo lỗi, không ném ngoại lệ, phần khác vẫn chạy', async () => {
    const db = freshDB();
    const ls = fakeLS({ 'tlht-pics': '{hỏng', 'tlht-nvans': JSON.stringify({ a: 'b' }), 'tlht-notes': '' });
    const r = await L2Migrate.migrateLocalStorage(db, ls);
    expect(r.status).toBe('partial');
    expect(r.errors[0].where).toBe('photos');
    expect((await db.answers.get('a')).text).toBe('b');
  });
  it('không có dữ liệu cũ → hoàn tất, không tạo bản ghi', async () => {
    const db = freshDB(); const r = await L2Migrate.migrateLocalStorage(db, fakeLS({}));
    expect(r.status).toBe('completed'); expect(await db.notes.count()).toBe(0);
  });
});

describe('Hợp đồng sao lưu (nhóm test 8 – phần manifest)', () => {
  const H = 'a'.repeat(64);
  const good = () => L2Backup.buildManifest({ recordCounts: { notes: 2, attachments: 1 }, attachments: [{ id: 'abc-1', mimeType: 'image/png', sizeBytes: 67, sha256: H }], dataFiles: { 'database/records.json': H }, appVersion: '2.0.0' });
  it('manifest hợp lệ được chấp nhận', () => { expect(L2Backup.validateManifest(good())).toEqual({ ok: true, errors: [] }); });
  it('từ chối schemaVersion tương lai', () => { const m = good(); m.schemaVersion = 99; expect(L2Backup.validateManifest(m).ok).toBe(false); });
  it('từ chối đường dẫn nguy hiểm và hash sai', () => {
    const m = good(); m.attachments[0].path = 'assets/../../etc/passwd'; m.attachments[0].sha256 = 'xyz';
    const r = L2Backup.validateManifest(m); expect(r.ok).toBe(false); expect(r.errors.join(' ')).toMatch(/không an toàn/); expect(r.errors.join(' ')).toMatch(/sha256/);
    for (const p of ['/abs', 'C:/x', 'a\\b', 'assets/', 'database/../x', 'assets/a/b']) expect(L2Backup.safePath(p)).toBe(false);
    expect(L2Backup.safePath('assets/abc-1')).toBe(true);
  });
  it('so tệp trong ZIP: thừa, trùng, thiếu đều bị báo', () => {
    const m = good();
    expect(L2Backup.validateEntries(['manifest.json', 'database/records.json', 'assets/abc-1'], m).ok).toBe(true);
    const r = L2Backup.validateEntries(['manifest.json', 'database/records.json', 'assets/la', 'manifest.json', '../evil'], m);
    expect(r.ok).toBe(false); expect(r.errors.join('|')).toMatch(/trùng.*|không có trong manifest|thiếu tệp: assets\/abc-1|không an toàn/);
    expect(r.errors.length).toBeGreaterThanOrEqual(4);
  });
  it('trùng id tệp đính kèm bị từ chối', () => { const m = good(); m.attachments.push({ ...m.attachments[0] }); expect(L2Backup.validateManifest(m).ok).toBe(false); });
});
