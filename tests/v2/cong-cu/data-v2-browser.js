(function (global) {
  'use strict';
  // Test-only browser adapter. Never imported by index.html.
  const DB_NAME = 'cubong-saoluu';
  const STORE = 'snapshots';
  const GROUPS = {
    cb_px: ['shushi_en_v1','shushi_scores','shushi_hist','shushi_dst','shushi_bdg','shushi_bdgw','shushi_fun','shushi_funs'],
    cb_kn: ['shushi_mst','shushi_alog','shushi_err'],
    cb_tm: ['shushi_mins']
  };
  const SENSITIVE = new Set(['shushi_fam','shushi_pw','shushi_role','shushi_name','shushi_name_t']);
  const DEVICE_LOCAL = new Set(['cb_may','cb_ms','cb_mt','cb_g','cb_snap','cb_ak']);

  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IDB_OPEN_FAILED'));
      req.onblocked = () => reject(new Error('IDB_BLOCKED'));
    });
  }
  function request(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IDB_REQUEST_FAILED'));
    });
  }
  function transactionDone(tx) {
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error || new Error('IDB_TX_ABORTED'));
      tx.onerror = () => reject(tx.error || new Error('IDB_TX_FAILED'));
    });
  }
  function allLocal() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      out[key] = localStorage.getItem(key);
    }
    return out;
  }
  async function digest(value) {
    const bytes = new TextEncoder().encode(String(value));
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function prepare() {
    const storage = allLocal(), source = {};
    for (const key of Object.keys(storage).sort()) {
      if (!key.startsWith('shushi_') || SENSITIVE.has(key) || DEVICE_LOCAL.has(key)) continue;
      source[key] = { sha256: await digest(storage[key]), length: String(storage[key]).length };
    }
    const grouped = group => Object.fromEntries(GROUPS[group].filter(k => source[k]).map(k => [k, source[k]]));
    const unclassified = Object.keys(source).filter(k => !Object.values(GROUPS).some(a => a.includes(k)));
    return {
      cb_meta: { schema: 2, migration: { id: 'legacy-to-v2-shadow-browser-1', state: 'prepared', sourceKeys: Object.keys(source), unclassifiedKeys: unclassified, sourceSha256: await digest(JSON.stringify(source)) } },
      cb_px: { schema: 2, mode: 'legacy-reference-only', keys: grouped('cb_px') },
      cb_kn: { schema: 2, mode: 'legacy-reference-only', keys: grouped('cb_kn') },
      cb_tm: { schema: 2, mode: 'legacy-reference-only', keys: grouped('cb_tm') }
    };
  }
  async function snapshot() {
    const values = allLocal();
    const previous = await listSnapshots();
    const createdAt = Math.max(Date.now(), previous.reduce((m, row) => Math.max(m, row.createdAt + 1), 0));
    const record = { id: crypto.randomUUID(), createdAt, values };
    const db = await openDb();
    try {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      store.put(record);
      await transactionDone(tx);
      const readTx = db.transaction(STORE, 'readonly');
      const rows = await request(readTx.objectStore(STORE).getAll());
      rows.sort((a,b) => a.createdAt - b.createdAt);
      const excess = rows.slice(0, Math.max(0, rows.length - 7));
      if (excess.length) {
        const trim = db.transaction(STORE, 'readwrite');
        for (const row of excess) trim.objectStore(STORE).delete(row.id);
        await transactionDone(trim);
      }
      return record.id;
    } finally { db.close(); }
  }
  async function listSnapshots() {
    const db = await openDb();
    try {
      const tx = db.transaction(STORE, 'readonly');
      const rows = await request(tx.objectStore(STORE).getAll());
      return rows.sort((a,b) => a.createdAt - b.createdAt);
    } finally { db.close(); }
  }
  async function restore(id) {
    const rows = await listSnapshots(), record = rows.find(x => x.id === id);
    if (!record) throw new Error('SNAPSHOT_NOT_FOUND');
    const before = allLocal();
    try {
      localStorage.clear();
      for (const [key,value] of Object.entries(record.values)) localStorage.setItem(key, value);
      const after = allLocal();
      if (JSON.stringify(after) !== JSON.stringify(record.values)) throw new Error('RESTORE_VERIFY_FAILED');
      return true;
    } catch (error) {
      localStorage.clear();
      for (const [key,value] of Object.entries(before)) localStorage.setItem(key, value);
      throw error;
    }
  }
  async function migrateShadow(options) {
    options = options || {};
    const before = allLocal();
    const backupId = await snapshot();
    const plan = await prepare();
    const writes = {};
    for (const [key,value] of Object.entries(plan)) {
      if (Object.prototype.hasOwnProperty.call(before, key)) {
        let current;
        try { current = JSON.parse(before[key]); } catch (_) { throw new Error('V2_KEY_INVALID:' + key); }
        if (current.schema !== 2) throw new Error('V2_SCHEMA_CONFLICT:' + key);
        writes[key] = before[key];
      } else writes[key] = JSON.stringify(value);
    }
    let count = 0;
    try {
      for (const [key,value] of Object.entries(writes)) {
        if (Object.prototype.hasOwnProperty.call(before, key)) continue;
        if (count >= (options.failAfter ?? Infinity)) throw new Error('QUOTA_EXCEEDED');
        localStorage.setItem(key, value);
        if (localStorage.getItem(key) !== value) throw new Error('WRITE_VERIFY_FAILED');
        count++;
      }
      return { committed: true, written: count, backupId };
    } catch (error) {
      localStorage.clear();
      for (const [key,value] of Object.entries(before)) localStorage.setItem(key, value);
      const restored = allLocal();
      if (JSON.stringify(restored) !== JSON.stringify(before)) throw new Error('ROLLBACK_VERIFY_FAILED');
      return { committed: false, written: count, error: error.message, backupId };
    }
  }
  global.CBDataV2Test = { prepare, snapshot, listSnapshots, restore, migrateShadow };
})(window);
