import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { annotateCacheAnomalies, buildRequestLog } from '../vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs';
import { usageRecords } from '../vendor/pulse-dashboard/sidecars/panel/usage.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const row = (id, conversation, at, uncached, cacheRead, extra = {}) => ({
  id: hash(id), conversation: hash(conversation), at, model: 'Claude Opus 4.6',
  uncached, cacheRead, cacheWrite: 0, output: 500, partial: false, ...extra,
});

test('cache anomaly analyzer detects clear, drop, missed and resets at compaction', () => {
  const rows = [
    row('a', 'conv-1', 1_000_000, 2_000, 18_000),
    row('b', 'conv-1', 1_030_000, 20_000, 0),
    row('c', 'conv-1', 1_050_000, 18_000, 0),
    row('d', 'conv-1', 1_070_000, 2_000, 18_000),
    row('compact', 'conv-1', 1_080_000, 10_000, 0, { compaction: true }),
    row('post-compact', 'conv-1', 1_090_000, 20_000, 0),
    row('e', 'conv-1', 1_110_000, 2_000, 18_000),
    row('f', 'conv-1', 1_130_000, 18_000, 2_000),
  ];
  const result = annotateCacheAnomalies(rows);
  assert.equal(result.get(hash('b'))?.kind, 'cleared');
  assert.equal(result.get(hash('c'))?.kind, 'missed');
  assert.equal(result.has(hash('post-compact')), false);
  assert.equal(result.get(hash('f'))?.kind, 'dropped');
});

test('cache anomaly analyzer ignores partial/missing counters instead of treating them as cache clears', () => {
  const rows = [
    row('complete', 'conv-2', 2_000_000, 2_000, 18_000),
    row('partial', 'conv-2', 2_030_000, null, null, { partial: true }),
    row('missing', 'conv-2', 2_050_000, null, null),
  ];
  const result = annotateCacheAnomalies(rows);
  assert.equal(result.size, 0);
});

test('request log is bounded, newest-first, sanitized and never exposes conversation hashes', () => {
  const rows = Array.from({ length: 620 }, (_, i) => row(`req-${i}`, 'private-conversation-id', 1_000_000 + i * 1000, 1000 + i, 500));
  const log = buildRequestLog(rows);
  assert.equal(log.length, 500);
  assert.ok(log[0].at > log.at(-1).at);
  assert.equal(Object.hasOwn(log[0], 'conversation'), false);
  assert.equal(JSON.stringify(log).includes('private-conversation-id'), false);
  assert.equal(Object.hasOwn(log[0], 'prompt'), false);
});

test('request log ignores invalid IDs and conversations but can retain undated usage rows', () => {
  const log = buildRequestLog([
    { id: 'raw-id', conversation: hash('c'), at: 1, model: 'M' },
    { id: hash('valid'), conversation: 'not-a-hash', at: 2, model: 'M' },
    { id: hash('undated'), conversation: hash('c'), at: null, model: 'M', uncached: 10, cacheRead: 0, cacheWrite: 0, output: 2 },
  ]);
  assert.equal(log.length, 1);
  assert.equal(log[0].at, null);
  assert.equal(log[0].timeBasis, 'unknown');
});

test('usageRecords stores only a one-way conversation hash and compaction marker', () => {
  const cid = '123e4567-e89b-12d3-a456-426614174000';
  const raw = { trajectory: {
    steps: [{ type: 'PLANNER_RESPONSE', metadata: { createdAt: '2026-11-29T10:00:00.000Z' } }],
    compactedAtStepIndices: [0],
    generatorMetadata: [{ stepIndices: [0], chatModel: {
      modelDisplayName: 'Claude Opus 4.6',
      chatStartMetadata: { createdAt: '2026-11-29T10:00:00.000Z' },
      usage: { responseId: 'provider-response-secret', inputTokens: 10000, cacheReadTokens: 5000, outputTokens: 1000 },
    } }],
  } };
  const records = usageRecords(raw, cid);
  assert.equal(records.length, 1);
  assert.equal(records[0].conversation, hash(cid.toLowerCase()));
  assert.equal(records[0].compaction, true);
  assert.equal(JSON.stringify(records).includes(cid), false);
  assert.equal(JSON.stringify(records).includes('provider-response-secret'), false);
});

import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { UsageLedger } from '../vendor/pulse-dashboard/sidecars/panel/usage.mjs';

test('UsageLedger JSON and SQLite summaries expose the same bounded request log', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'prism-request-log-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const ledger = new UsageLedger(directory, { timeZone: 'Asia/Bangkok' });
  const scope = hash('test-account');
  const conversation = hash('test-conversation');
  const conversationId = '123e4567-e89b-12d3-a456-426614174000';
  const records = [
    { id: hash('one'), conversation, at: Date.parse('2026-11-29T10:00:00Z'), model: 'Claude Opus 4.6', uncached: 2000, cacheRead: 18000, cacheWrite: 0, output: 500, partial: false, compaction: false, timeBasis: 'request-start' },
    { id: hash('two'), conversation, at: Date.parse('2026-11-29T10:00:30Z'), model: 'Claude Opus 4.6', uncached: 20000, cacheRead: 0, cacheWrite: 0, output: 600, partial: false, compaction: false, timeBasis: 'request-start' },
  ];
  await ledger.ingestRows(scope, conversationId, records);
  const jsonSummary = await ledger.summary(scope, Date.parse('2026-11-29T12:00:00Z'));
  assert.equal(jsonSummary.requestLog.length, 2);
  assert.equal(jsonSummary.requestLog[0].anomaly.kind, 'cleared');
  assert.equal(Object.hasOwn(jsonSummary.requestLog[0], 'conversation'), false);
  ledger.caches.clear(); ledger.revision++;
  await ledger.ingestDiskRows(scope, conversationId, { records });
  const pendingSummary = await ledger.summary(scope, Date.parse('2026-11-29T12:00:00Z'));
  assert.equal(pendingSummary.summaryStale, true);
  await ledger.diskSummaryPending;
  const sqliteSummary = await ledger.summary(scope, Date.parse('2026-11-29T12:00:00Z'));
  assert.equal(sqliteSummary.requestLog.length, 2);
  assert.equal(sqliteSummary.requestLog[0].anomaly.kind, 'cleared');
  assert.equal(sqliteSummary.requests, 2);
});


test('Usage Dashboard exposes the Thai Request Log tab with bounded filters and safe text rendering', async () => {
  const ui = await readFile(new URL('../vendor/pulse-dashboard/compat/usage-ui.cjs', import.meta.url), 'utf8');
  for (const token of ['id="request-tab"', 'id="request-log"', 'id="request-search"', 'id="request-filter"', 'id="request-more"', 'ประวัติคำขอ', 'แคชถูกล้าง', 'แคชลดลง', 'แคชไม่ถูกใช้']) {
    assert.ok(ui.includes(token), `Missing Request Log UI contract: ${token}`);
  }
  assert.match(ui, /model\.textContent=String\(row\.model\|\|'Unknown'\)/);
  assert.doesNotMatch(ui, /\.innerHTML\s*=/);
  assert.match(ui, /requestPage\+1/);
});
