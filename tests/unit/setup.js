import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { createHash } from 'node:crypto';
globalThis.Dexie = Dexie;
await import('../../core/text.js');
await import('../../core/hash.js');
await import('../../core/db.js');
await import('../../core/migrate.js');
await import('../../core/backup-contract.js');
await import('../../core/library.js');
await import('../../core/backup.js');
await import('../../core/ocr.js');
import JSZip from 'jszip';
globalThis.JSZip = JSZip;
export const nodeSha = b => createHash('sha256').update(b).digest('hex');
export function fakeLS(obj) { const m = new Map(Object.entries(obj)); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), _m: m }; }
let n = 0; export const freshDB = () => { const db = globalThis.L2DB.open('test-' + (++n) + '-' + Date.now()); return db; };
