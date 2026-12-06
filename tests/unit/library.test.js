import { describe, it, expect } from 'vitest';
import { freshDB, nodeSha } from './setup.js';
const { L2Library: L, L2BackupIO: IO, L2OCR: OCR, L2DB, L2Migrate } = globalThis;
const PNG = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'));
const PNG2 = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64'));
const img = (name, bytes = PNG) => ({ name, type: 'image/png', bytes });
const open = async () => { const db = freshDB(); await db.open(); return db; };

describe('Schema v2 và nâng cấp từ v1 (nhóm 9)', () => {
  it('DB tạo bằng schema v1 mở lại bằng v2: giữ dữ liệu, thêm kho jobs', async () => {
    const name = 'mig-' + Date.now();
    const v1 = new Dexie(name); v1.version(1).stores(L2DB.STORES_V1); await v1.open();
    await v1.notes.add({ id: 'n1', text: 'cũ', status: 'active', updatedAt: 'x' }); v1.close();
    const v2 = L2DB.open(name); await v2.open();
    expect(v2.verno).toBe(2); expect((await v2.notes.get('n1')).text).toBe('cũ'); expect(await v2.jobs.count()).toBe(0);
  });
});

describe('Tài liệu: tạo, sửa, phiên bản (nhóm 1, 4)', () => {
  it('tạo tài liệu với tệp; tệp lưu Blob riêng, hash đúng', async () => {
    const db = await open();
    const { doc, version } = await L.createDocument(db, { title: ' Đề cương Sử ', tags: 'sử, ôn thi, sử', text: 'Nội dung', files: [img('a.png')] });
    expect(doc.title).toBe('Đề cương Sử'); expect(doc.tags).toEqual(['sử', 'ôn thi']); expect(version.versionNumber).toBe(1);
    const a = await db.attachments.get(version.attachmentIds[0]); expect(a.sha256).toBe(nodeSha(PNG)); expect(a.ownerId).toBe(doc.id);
    const blob = await L.getBlob(db, a.id); expect(new Uint8Array(await blob.arrayBuffer())).toEqual(PNG);
  });
  it('không cho tạo khi thiếu tiêu đề hoặc sai loại tệp', async () => {
    const db = await open();
    await expect(L.createDocument(db, { title: ' ' })).rejects.toMatchObject({ code: 'no_title' });
    await expect(L.createDocument(db, { title: 'x', files: [{ name: 'a.exe', type: 'application/x-msdownload', bytes: PNG }] })).rejects.toMatchObject({ code: 'bad_type' });
    expect(await db.documents.count()).toBe(0);
  });
  it('đổi chữ → phiên bản mới; chỉ đổi tiêu đề → không tạo phiên bản; bản cũ còn nguyên', async () => {
    const db = await open();
    const { doc } = await L.createDocument(db, { title: 'A', text: 'v1' });
    const r1 = await L.updateDocument(db, doc.id, { title: 'A mới' }); expect(r1.created).toBe(false);
    const r2 = await L.updateDocument(db, doc.id, { text: 'v2', changeNote: 'sửa' }); expect(r2.created).toBe(true); expect(r2.version.versionNumber).toBe(2);
    const r3 = await L.updateDocument(db, doc.id, { text: '  V2 ' }); expect(r3.created).toBe(false); // chuẩn hóa: khoảng trắng/hoa thường không phải thay đổi nội dung
    const h = await L.history(db, doc.id); expect(h.map(v => v.textContent)).toEqual(['v2', 'v1']);
    const back = await L.restoreVersion(db, doc.id, h[1].id); expect(back.version.versionNumber).toBe(3); expect(back.version.textContent).toBe('v1');
    expect((await L.history(db, doc.id)).length).toBe(3);
  });
  it('thêm và gỡ tệp tạo phiên bản mới, phiên bản cũ vẫn trỏ tới tệp cũ', async () => {
    const db = await open();
    const { doc, version } = await L.createDocument(db, { title: 'B', files: [img('a.png')] });
    const r = await L.updateDocument(db, doc.id, { addFiles: [img('b.png', PNG2)], removeAttachmentIds: version.attachmentIds });
    expect(r.created).toBe(true); expect(r.version.attachmentIds).toHaveLength(1); expect(r.version.attachmentIds[0]).not.toBe(version.attachmentIds[0]);
    expect(await db.attachments.get(version.attachmentIds[0])).toBeTruthy();
  });
  it('tạo phẩm AI dựa trên phiên bản cũ bị đánh dấu source_outdated, không tự tạo lại', async () => {
    const db = await open();
    const { doc, version } = await L.createDocument(db, { title: 'C', text: 'x' });
    await db.aiArtifacts.add({ id: 'ai1', artifactType: 'summary', content: 's', sourceReferences: [{ documentId: doc.id, documentVersionId: version.id }], knowledgeLabels: ['source_material'], createdAt: 't', status: 'current' });
    await L.updateDocument(db, doc.id, { text: 'y' });
    const a = await db.aiArtifacts.get('ai1'); expect(a.status).toBe('source_outdated'); expect(a.content).toBe('s');
  });
});

describe('Trùng lặp theo SHA-256 (nhóm 3)', () => {
  it('phát hiện trùng, không tự gộp; cho phép tạo bản sao có chủ ý', async () => {
    const db = await open();
    const { doc } = await L.createDocument(db, { title: 'A', files: [img('a.png')] });
    const e = await L.createDocument(db, { title: 'B', files: [img('khac-ten.png')] }).catch(x => x);
    expect(e.code).toBe('duplicate'); expect(e.dups[0].ownerId).toBe(doc.id); expect(await db.documents.count()).toBe(1);
    const ok = await L.createDocument(db, { title: 'B', files: [img('khac-ten.png')], allowDuplicate: true });
    expect(ok.version.attachmentIds).toHaveLength(1); expect(await db.attachments.count()).toBe(2);
    const x = await L.inspectFile(db, img('c.png', PNG2)); expect(x.dups).toHaveLength(0);
  });
});

describe('Xóa mềm, mồ côi, xóa hẳn (nhóm 1, 2)', () => {
  it('xóa mềm → ghi chú gắn kèm thành mồ côi; khôi phục → hết mồ côi', async () => {
    const db = await open();
    const { doc } = await L.createDocument(db, { title: 'A' });
    const n = await L.addNote(db, { documentId: doc.id, title: 'ý chính', text: 'abc' });
    await L.softDelete(db, doc.id);
    expect((await L.listDocuments(db)).length).toBe(0); expect((await L.listDocuments(db, { status: 'deleted' })).length).toBe(1);
    expect((await L.orphans(db)).map(x => x.id)).toEqual([n.id]); expect(await db.notes.get(n.id)).toBeTruthy();
    await L.restoreDocument(db, doc.id); expect(await L.orphans(db)).toEqual([]);
  });
  it('xóa hẳn cần xác nhận, chỉ từ thùng rác; ghi chú giữ lại dạng mồ côi; tệp + blob bị xóa; diagnose sạch', async () => {
    const db = await open();
    const { doc } = await L.createDocument(db, { title: 'A', files: [img('a.png')] });
    const n = await L.addNote(db, { documentId: doc.id, text: 'giữ tôi' });
    await expect(L.hardDelete(db, doc.id, { confirm: true })).rejects.toMatchObject({ code: 'not_in_trash' });
    await L.softDelete(db, doc.id);
    await expect(L.hardDelete(db, doc.id)).rejects.toMatchObject({ code: 'need_confirm' });
    const r = await L.hardDelete(db, doc.id, { confirm: true }); expect(r).toEqual({ versions: 1, attachments: 1 });
    expect(await db.documents.count()).toBe(0); expect(await db.attachmentBlobs.count()).toBe(0);
    const note = await db.notes.get(n.id); expect(note.text).toBe('giữ tôi'); expect(note.orphanOf).toBe(doc.id);
    expect((await L.orphans(db)).length).toBe(1);
    expect(await L2DB.diagnose(db)).toEqual({ attachmentsWithoutBlob: [], blobsWithoutAttachment: [], versionsWithoutDocument: [] });
  });
  it('gắn lại / giữ riêng ghi chú mồ côi; không cho gắn vào tài liệu đã xóa (nhóm 6.4)', async () => {
    const db = await open();
    const a = (await L.createDocument(db, { title: 'A' })).doc, b = (await L.createDocument(db, { title: 'B' })).doc;
    const n = await L.addNote(db, { documentId: a.id, text: 'x' }); await L.softDelete(db, a.id);
    await expect(L.relinkNote(db, n.id, a.id)).rejects.toMatchObject({ code: 'bad_ref' });
    await L.relinkNote(db, n.id, b.id); expect(await L.orphans(db)).toEqual([]);
    await expect(L.addNote(db, { documentId: 'khong-co', text: 'x' })).rejects.toMatchObject({ code: 'bad_ref' });
    const m = await L.addNote(db, { documentId: b.id, text: 'y' }); await L.softDelete(db, b.id);
    await L.keepIndependent(db, m.id); expect((await L.orphans(db)).map(x => x.id)).toEqual([n.id]);
  });
});

describe('Tìm kiếm thư viện không dấu (nhóm 10)', () => {
  it('tìm theo tiêu đề, thẻ, nội dung, không phân biệt dấu', async () => {
    const db = await open();
    await L.createDocument(db, { title: 'Cách mạng tháng Tám', tags: 'lịch sử', text: 'Tổng khởi nghĩa' });
    await L.createDocument(db, { title: 'Hóa học', text: 'Phản ứng oxi hóa' });
    expect((await L.listDocuments(db, { q: 'cach mang' })).length).toBe(1);
    expect((await L.listDocuments(db, { q: 'LICH SU' })).length).toBe(1);
    expect((await L.listDocuments(db, { q: 'khoi nghia' })).length).toBe(1);
    expect((await L.listDocuments(db, { q: 'oxi' }))[0].title).toBe('Hóa học');
  });
});

describe('OCR pipeline (nhóm 6)', () => {
  it('pending → completed, lưu kết quả có công cụ/phiên bản, sửa tay giữ bản gốc', async () => {
    const db = await open();
    const { version } = await L.createDocument(db, { title: 'A', files: [img('a.png')] });
    const aid = version.attachmentIds[0];
    const j = await OCR.enqueue(db, aid); expect(j.status).toBe('pending');
    expect((await OCR.enqueue(db, aid)).id).toBe(j.id);
    const r = await OCR.run(db, j.id, { engine: async () => ({ text: ' Xin chào ', confidence: 88, version: 'giả lập' }) });
    expect(r.text).toBe('Xin chào');
    const a = await db.attachments.get(aid); expect(a.ocr).toMatchObject({ text: 'Xin chào', engine: 'giả lập', edited: false });
    await OCR.saveCorrection(db, aid, 'Xin chào bạn'); const b = await db.attachments.get(aid);
    expect(b.ocr.text).toBe('Xin chào bạn'); expect(b.ocr.originalText).toBe('Xin chào'); expect(b.ocr.edited).toBe(true);
  });
  it('lỗi → failed có thông báo; việc bị bỏ dở lâu được phát hiện để chạy lại', async () => {
    const db = await open();
    const { version } = await L.createDocument(db, { title: 'A', files: [img('a.png')] });
    const j = await OCR.enqueue(db, version.attachmentIds[0]);
    await expect(OCR.run(db, j.id, { engine: async () => { throw new Error('mất mạng'); } })).rejects.toThrow('mất mạng');
    expect((await db.jobs.get(j.id))).toMatchObject({ status: 'failed', error: 'mất mạng' });
    await db.jobs.update(j.id, { status: 'processing', updatedAt: new Date(Date.now() - 11 * 60000).toISOString() });
    expect((await OCR.stale(db)).map(x => x.id)).toEqual([j.id]);
    const r = await OCR.run(db, j.id, { engine: async () => ({ text: 'ok' }) }); expect(r.text).toBe('ok');
    expect(await OCR.stale(db)).toEqual([]);
  });
});

describe('Sao lưu .l2backup: khứ hồi và từ chối tệp hỏng (nhóm 7, 8)', () => {
  const seed = async () => {
    const db = await open();
    const { doc } = await L.createDocument(db, { title: 'Đề cương', text: 'abc', files: [img('a.png'), img('b.png', PNG2)] });
    await L.addNote(db, { documentId: doc.id, text: 'ghi chú' }); await db.answers.put({ key: 'k1', text: 'đáp', updatedAt: 't' });
    return { db, doc };
  };
  it('xuất rồi nhập vào DB trống: khôi phục đủ bản ghi và tệp, đúng từng byte', async () => {
    const { db, doc } = await seed();
    const { bytes, manifest } = await IO.exportBackup(db);
    expect(manifest.attachments).toHaveLength(2); expect(new TextDecoder().decode(bytes)).not.toMatch(/iVBORw0KGgo/);
    const db2 = await open(); const st = await IO.readBackup(bytes, db2); expect(st.ok).toBe(true);
    const r = await IO.applyBackup(db2, st, { mode: 'merge' }); expect(r.added.documents).toBe(1); expect(r.added.attachments).toBe(2);
    const g2 = await L.getDocument(db2, doc.id); expect(g2.version.textContent).toBe('abc');
    for (const id of g2.version.attachmentIds) { const a = await db2.attachments.get(id); const b = await L.getBlob(db2, id); expect(nodeSha(new Uint8Array(await b.arrayBuffer()))).toBe(a.sha256); }
    expect((await db2.answers.get('k1')).text).toBe('đáp');
  });
  it('gộp không ghi đè bản ghi đang có; thay thế cần xác nhận', async () => {
    const { db } = await seed(); const { bytes } = await IO.exportBackup(db);
    await db.answers.put({ key: 'k1', text: 'đã sửa sau', updatedAt: 't2' });
    const st = await IO.readBackup(bytes, db); const r = await IO.applyBackup(db, st, { mode: 'merge' });
    expect(r.added.answers).toBe(0); expect(r.skipped.answers).toBe(1); expect((await db.answers.get('k1')).text).toBe('đã sửa sau');
    await expect(IO.applyBackup(db, st, { mode: 'replace' })).rejects.toThrow(/xác nhận/);
    await IO.applyBackup(db, st, { mode: 'replace', confirmReplace: true }); expect((await db.answers.get('k1')).text).toBe('đáp');
  });
  const tamper = async (fn) => { const { db } = await seed(); const { bytes } = await IO.exportBackup(db); const z = await JSZip.loadAsync(bytes); await fn(z); const out = await z.generateAsync({ type: 'uint8array' }); const db2 = await open(); return { st: await IO.readBackup(out, db2), db2 }; };
  it('từ chối: ảnh bị sửa (sai hash)', async () => { const { st, db2 } = await tamper(async z => { const n = Object.keys(z.files).find(k => k.startsWith('assets/') && !z.files[k].dir); z.file(n, new Uint8Array([1, 2, 3])); }); expect(st.ok).toBe(false); expect(st.errors.join()).toMatch(/kích thước|SHA/); expect(await db2.documents.count()).toBe(0); });
  it('từ chối: records.json bị sửa (sai checksum)', async () => { const { st } = await tamper(async z => { const t = await z.file('database/records.json').async('string'); z.file('database/records.json', t.replace('abc', 'xyz')); }); expect(st.ok).toBe(false); expect(st.errors.join()).toMatch(/checksum/); });
  it('từ chối: tệp lạ / path traversal', async () => { const { st } = await tamper(async z => { z.file('../../evil.js', 'x'); }); expect(st.ok).toBe(false); });
  it('từ chối: schema tương lai và tệp không phải ZIP', async () => {
    const { st } = await tamper(async z => { const m = JSON.parse(await z.file('manifest.json').async('string')); m.schemaVersion = 7; z.file('manifest.json', JSON.stringify(m)); });
    expect(st.ok).toBe(false); expect(st.errors.join()).toMatch(/mới hơn/);
    const db = await open(); expect((await IO.readBackup(new Uint8Array([1, 2, 3]), db)).ok).toBe(false);
  });
  it('nhập bản sao lưu thất bại không làm thay đổi dữ liệu hiện có', async () => {
    const { db } = await seed(); const before = await db.documents.toArray();
    const { st } = await tamper(async z => { z.remove(Object.keys(z.files).find(k => k.startsWith('assets/') && !z.files[k].dir)); });
    expect(st.ok).toBe(false); await expect(IO.applyBackup(db, st)).rejects.toThrow();
    expect(await db.documents.toArray()).toEqual(before);
  });
});
