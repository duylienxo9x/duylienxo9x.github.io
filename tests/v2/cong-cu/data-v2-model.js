'use strict';
// Mô hình hợp đồng dữ liệu V2 dùng riêng cho kiểm thử Node.
// Không được import vào app production trước khi có cổng nghiệm thu và review riêng.
const crypto = require('crypto');

const GROUPS = {
  cb_px: ['shushi_en_v1','shushi_scores','shushi_hist','shushi_dst','shushi_bdg','shushi_bdgw','shushi_fun','shushi_funs'],
  cb_kn: ['shushi_mst','shushi_alog','shushi_err'],
  cb_tm: ['shushi_mins']
};
const SENSITIVE_LEGACY = new Set(['shushi_fam','shushi_pw','shushi_role','shushi_name','shushi_name_t']);
const DEVICE_LOCAL = new Set(['cb_may','cb_ms','cb_mt','cb_g','cb_snap','cb_ak']);
const KNOWN_LEGACY_KEYS = ['shushi_alog','shushi_amic','shushi_anx','shushi_bdg','shushi_bdgw','shushi_dst','shushi_en_v1','shushi_engrp','shushi_err','shushi_fam','shushi_fg','shushi_fun','shushi_funs','shushi_hist','shushi_inst_x','shushi_log','shushi_mins','shushi_mst','shushi_name','shushi_name_t','shushi_pw','shushi_place','shushi_plan','shushi_prz','shushi_rec','shushi_role','shushi_scores','shushi_scr','shushi_sub','shushi_synct','shushi_v_','shushi_x'];
const stable = value => Array.isArray(value) ? '[' + value.map(stable).join(',') + ']' : value && typeof value === 'object' ? '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + stable(value[k])).join(',') + '}' : JSON.stringify(value);
const sha256 = value => crypto.createHash('sha256').update(String(value), 'utf8').digest('hex');

function prepareMigration(storage, now = 0) {
  const source = {};
  for (const key of Object.keys(storage).sort()) {
    if (DEVICE_LOCAL.has(key) || SENSITIVE_LEGACY.has(key) || key.startsWith('cb_') || key.startsWith('_')) continue;
    if (key.startsWith('shushi_')) source[key] = { sha256: sha256(storage[key]), length: String(storage[key]).length };
  }
  const refs = group => Object.fromEntries(GROUPS[group].filter(k => Object.hasOwn(source,k)).map(k => [k, source[k]]));
  const plan = {
    cb_meta: { schema: 2, migration: { id: 'legacy-to-v2-shadow-1', state: 'prepared', preparedAt: now, sourceKeys: Object.keys(source), unclassifiedKeys: Object.keys(source).filter(k => !Object.values(GROUPS).some(a => a.includes(k))), sourceSha256: sha256(JSON.stringify(source)) }, deviceLocalExcluded: [...DEVICE_LOCAL].sort(), sensitiveLegacyExcluded: [...SENSITIVE_LEGACY].sort() },
    cb_px: { schema: 2, mode: 'legacy-reference-only', keys: refs('cb_px') },
    cb_kn: { schema: 2, mode: 'legacy-reference-only', keys: refs('cb_kn') },
    cb_tm: { schema: 2, mode: 'legacy-reference-only', keys: refs('cb_tm') }
  };
  return plan;
}
function applyShadowMigration(storage, now = 0) {
  const plan = prepareMigration(storage, now);
  // Never overwrite existing V2 data: only create missing shadow manifests.
  const writes = {};
  for (const [key, value] of Object.entries(plan)) {
    if (Object.hasOwn(storage, key)) {
      let current;
      try { current = JSON.parse(storage[key]); } catch (_) { throw new Error('V2_KEY_INVALID:' + key); }
      if (current.schema !== 2) throw new Error('V2_SCHEMA_CONFLICT:' + key);
      writes[key] = storage[key];
    } else writes[key] = JSON.stringify(value);
  }
  return { writes, plan, legacyUnchanged: true };
}
function commitShadowMigration(map, now = 0, failAfter = Infinity) {
  if (!(map instanceof Map)) throw new Error('MAP_REQUIRED');
  const before = new Map(map), input = Object.fromEntries(map);
  const { writes, plan } = applyShadowMigration(input, now);
  let written = 0;
  try {
    for (const [key, value] of Object.entries(writes)) {
      if (map.has(key)) continue;
      if (written >= failAfter) throw new Error('QUOTA_EXCEEDED');
      map.set(key, value); written++;
      if (map.get(key) !== value) throw new Error('WRITE_VERIFY_FAILED');
    }
    return { committed: true, written, plan };
  } catch (error) {
    map.clear();
    for (const [key, value] of before) map.set(key, value);
    return { committed: false, written, error: error.message, plan };
  }
}
function mergeEvents(...batches) {
  const merged = new Map();
  for (const event of batches.flat()) {
    if (!event || typeof event.id !== 'string' || !event.id || !Number.isFinite(event.minutes) || event.minutes < 0) throw new Error('INVALID_EVENT');
    const digest = sha256(stable(event));
    const prior = merged.get(event.id);
    if (prior && prior.digest !== digest) throw new Error('EVENT_ID_COLLISION:' + event.id);
    if (!prior) merged.set(event.id, { digest, event: structuredClone(event) });
  }
  return [...merged.values()].map(x => x.event).sort((a,b) => a.id.localeCompare(b.id));
}
function aggregateMinutes(events) {
  const sessions = mergeEvents(events);
  const totals = {};
  for (const e of sessions) {
    if (!e.deviceId || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || !e.subject) throw new Error('INVALID_MINUTE_DIMENSION');
    const key = [e.deviceId,e.date,e.subject].join('|');
    totals[key] = (totals[key] || 0) + e.minutes;
  }
  return totals;
}
function mergeProgress(records, tombstones, currentGeneration) {
  const deleted = new Map();
  for (const t of tombstones) {
    if (!t || !t.key || !Number.isInteger(t.generation)) throw new Error('INVALID_TOMBSTONE');
    deleted.set(t.key, Math.max(deleted.get(t.key) || 0, t.generation));
  }
  const byKey = new Map();
  for (const r of records) {
    if (!r || !r.key || !Number.isInteger(r.generation)) throw new Error('INVALID_PROGRESS');
    if (r.generation !== currentGeneration) continue;
    if ((deleted.get(r.key) || -1) >= r.generation) continue; // deletion wins ties
    const old = byKey.get(r.key);
    if (!old || (r.revision || 0) > (old.revision || 0)) byKey.set(r.key, structuredClone(r));
    else if ((r.revision || 0) === (old.revision || 0) && stable(r) !== stable(old)) throw new Error('PROGRESS_CONFLICT:' + r.key);
  }
  return [...byKey.values()].sort((a,b) => a.key.localeCompare(b.key));
}
module.exports = { GROUPS, DEVICE_LOCAL, SENSITIVE_LEGACY, KNOWN_LEGACY_KEYS, sha256, prepareMigration, applyShadowMigration, commitShadowMigration, mergeEvents, aggregateMinutes, mergeProgress };
