// Privacy-preserving request history and conservative cache anomaly detection.
// Inputs are projected numeric usage rows only; prompt/response text is never accepted.
const HASH = /^[a-f0-9]{64}$/;
const MAX_LOG_ROWS = 500;
const MAX_ANALYSIS_ROWS = 5000;
const cleanModel = value => String(value || 'Unknown').replace(/[\x00-\x1f\x7f]/g, '').slice(0, 120);

/**
 * Detect cache resets/drops using same-conversation, same-model request rows.
 * This is a heuristic: it reports evidence, not a provider-side diagnosis.
 */
export function annotateCacheAnomalies(rows = [], options = {}) {
  const {
    maxGapMs = 180_000,
    minPreviousCache = 4_000,
    minPreviousHit = 50,
    minCurrentInput = 4_000,
    minMissedInput = 16_000,
    minKeepRatio = 0.6,
  } = options;
  const anomalies = new Map();
  if (!Array.isArray(rows) || rows.length === 0) return anomalies;
  const ordered = rows
    .filter(row => row && HASH.test(row.id || '') && HASH.test(row.conversation || '') &&
      Number.isSafeInteger(row.at) && row.at >= 0 && typeof row.model === 'string')
    .slice()
    .sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
  const modelsWithCache = new Set(ordered.filter(row => (row.cacheRead || 0) > 0).map(row => row.model.toLowerCase()));
  const previousByKey = new Map();
  for (const row of ordered) {
    const key = `${row.conversation}:${row.model.toLowerCase()}`;
    if (row.compaction === true) {
      previousByKey.delete(key);
      continue;
    }
    if (row.partial === true || !Number.isSafeInteger(row.uncached) || row.uncached < 0 ||
      !Number.isSafeInteger(row.cacheRead) || row.cacheRead < 0) continue;
    const input = row.uncached;
    const cache = row.cacheRead;
    const total = input + cache;
    const hit = total > 0 ? cache / total * 100 : null;
    const previous = previousByKey.get(key);
    if (previous && hit !== null && total >= minCurrentInput && total >= previous.total * minKeepRatio) {
      const gap = row.at - previous.at;
      if (gap >= 0 && gap <= maxGapMs) {
        if (previous.cache >= minPreviousCache && previous.hit >= minPreviousHit && cache === 0) {
          anomalies.set(row.id, { kind: 'cleared', gapMs: gap, previousHit: previous.hit, currentHit: 0, previousCache: previous.cache, currentCache: 0 });
        } else if (previous.cache >= minPreviousCache && previous.hit >= minPreviousHit &&
          previous.hit - hit >= 40 && hit < 20 && cache < previous.cache * 0.5) {
          anomalies.set(row.id, { kind: 'dropped', gapMs: gap, previousHit: previous.hit, currentHit: Number(hit.toFixed(1)), previousCache: previous.cache, currentCache: cache });
        } else if (cache === 0 && modelsWithCache.has(row.model.toLowerCase()) &&
          (previous.anomalous || previous.total >= minMissedInput)) {
          anomalies.set(row.id, { kind: 'missed', gapMs: gap, previousHit: previous.hit, currentHit: 0, previousCache: previous.cache, currentCache: 0 });
        }
      }
    }
    if (total >= 2_000 && hit !== null) previousByKey.set(key, {
      at: row.at, cache, hit, total, anomalous: anomalies.has(row.id),
    });
  }
  return anomalies;
}

/** Return a bounded, text-free request log from numeric Usage Ledger rows. */
export function buildRequestLog(rows = [], { limit = MAX_LOG_ROWS, analysisLimit = MAX_ANALYSIS_ROWS } = {}) {
  if (!Array.isArray(rows)) return [];
  const safeLimit = Number.isInteger(limit) ? Math.max(0, Math.min(MAX_LOG_ROWS, limit)) : MAX_LOG_ROWS;
  const safeAnalysisLimit = Number.isInteger(analysisLimit) ? Math.max(safeLimit, Math.min(MAX_ANALYSIS_ROWS, analysisLimit)) : MAX_ANALYSIS_ROWS;
  const validCount = value => value === null || Number.isSafeInteger(value) && value >= 0;
  const valid = rows.filter(row => row && HASH.test(row.id || '') && HASH.test(row.conversation || '') &&
    (row.at === null || Number.isSafeInteger(row.at) && row.at >= 0) && typeof row.model === 'string' &&
    ['uncached', 'cacheRead', 'cacheWrite', 'output'].every(key => validCount(row[key])));
  const ordered = valid.sort((a, b) => (a.at ?? -1) - (b.at ?? -1) || a.id.localeCompare(b.id));
  const analysis = ordered.slice(-safeAnalysisLimit);
  const anomalies = annotateCacheAnomalies(analysis);
  return ordered.slice(-safeLimit).reverse().map(row => {
    const anomaly = anomalies.get(row.id) || null;
    return {
      id: row.id,
      at: row.at,
      model: cleanModel(row.model),
      uncached: row.uncached,
      cacheRead: row.cacheRead,
      cacheWrite: row.cacheWrite,
      output: row.output,
      partial: row.partial === true,
      timeBasis: ['request-start', 'planner-created', 'unknown'].includes(row.timeBasis) ? row.timeBasis : 'unknown',
      ...(anomaly ? { anomaly } : {}),
    };
  });
}

export const REQUEST_LOG_LIMIT = MAX_LOG_ROWS;
