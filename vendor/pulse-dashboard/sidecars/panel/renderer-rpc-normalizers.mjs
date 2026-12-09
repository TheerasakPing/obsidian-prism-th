// Host Renderer LS-RPC response normalizers (split from renderer-rpc-adapter.mjs for Law 2 size ratchet)

const GUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const STEP_STATUS_NAMES = Object.freeze({
  0: 'CORTEX_STEP_STATUS_UNSPECIFIED', 1: 'CORTEX_STEP_STATUS_PENDING', 2: 'CORTEX_STEP_STATUS_RUNNING',
  3: 'CORTEX_STEP_STATUS_DONE', 4: 'CORTEX_STEP_STATUS_INVALID', 5: 'CORTEX_STEP_STATUS_CLEARED',
  6: 'CORTEX_STEP_STATUS_CANCELED', 7: 'CORTEX_STEP_STATUS_ERROR', 8: 'CORTEX_STEP_STATUS_GENERATING',
  9: 'CORTEX_STEP_STATUS_WAITING', 11: 'CORTEX_STEP_STATUS_QUEUED', 12: 'CORTEX_STEP_STATUS_INTERRUPTED',
});

function estimateSummaryTextTokens(val) {
  if (typeof val === 'number') return Number.isFinite(val) && val > 0 ? Math.round(val) : 0;
  if (typeof val === 'bigint') { const n = Number(val); return Number.isFinite(n) && n > 0 ? Math.round(n) : 0; }
  if (val && typeof val === 'object' && typeof val.tokens === 'number' && Number.isFinite(val.tokens) && val.tokens > 0) return Math.round(val.tokens);
  if (typeof val !== 'string' || !val) return 0;
  let nonAscii = 0;
  for (let i = 0; i < val.length; i += 1) if (val.charCodeAt(i) > 127) nonAscii += 1;
  return Math.ceil((val.length - nonAscii) / 4 + nonAscii / 1.5);
}

function normalizeStepStatus(rawStatus) {
  if (typeof rawStatus === 'string' && rawStatus.trim()) return rawStatus.trim();
  if (typeof rawStatus === 'number' || typeof rawStatus === 'bigint') {
    const n = Number(rawStatus);
    if (Number.isInteger(n) && n >= 0) return STEP_STATUS_NAMES[n] || `CORTEX_STEP_STATUS_${n}`;
  }
  return undefined;
}

function normalizeContextWindowUsage(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const est = Number(raw.estimatedTokensUsed);
  if (!Number.isSafeInteger(est) || est < 0) return undefined;
  const mx = raw.maxContextTokens !== undefined && raw.maxContextTokens !== null ? Number(raw.maxContextTokens) : undefined;
  const gmIdx = raw.generatorMetadataIndex !== undefined && raw.generatorMetadataIndex !== null ? Number(raw.generatorMetadataIndex) : undefined;
  const lastIdx = raw.lastStepIndex !== undefined && raw.lastStepIndex !== null ? Number(raw.lastStepIndex) : undefined;
  return {
    estimatedTokensUsed: est,
    ...(Number.isSafeInteger(mx) && mx > 0 ? { maxContextTokens: mx } : {}),
    ...(Number.isSafeInteger(gmIdx) && gmIdx >= 0 ? { generatorMetadataIndex: gmIdx } : {}),
    ...(Number.isSafeInteger(lastIdx) && lastIdx >= 0 ? { lastStepIndex: lastIdx } : {}),
    estimatedAfterCompaction: raw.estimatedAfterCompaction === true,
  };
}

function normalizeCompactedIndices(raw) {
  const arr = Array.isArray(raw) ? raw : Array.isArray(raw?.compactedAtStepIndices) ? raw.compactedAtStepIndices : null;
  if (!arr || !arr.length) return undefined;
  const out = [];
  for (const item of arr) { const n = Number(item); if (Number.isSafeInteger(n) && n >= 0) out.push(n); }
  return out.length ? out.slice(-64) : undefined;
}

export function protoTimestampToIso(val) {
  if (val === undefined || val === null || val === '') return undefined;
  if (typeof val === 'bigint' || typeof val === 'number') {
    const num = Number(val);
    if (!Number.isFinite(num) || num <= 0) return undefined;
    const d = new Date(num > 1e11 ? num : num * 1000);
    return Number.isFinite(d.getTime()) ? d.toISOString() : undefined;
  }
  if (typeof val === 'string') {
    const ms = Date.parse(val);
    return Number.isFinite(ms) ? new Date(ms).toISOString() : undefined;
  }
  if (typeof val === 'object') {
    const sec = Number(val.seconds ?? 0);
    const nanos = Number(val.nanos ?? 0);
    if (!Number.isFinite(sec) || sec <= 0) return undefined;
    const ms = sec * 1000 + (Number.isFinite(nanos) && nanos >= 0 ? Math.floor(nanos / 1e6) : 0);
    if (!Number.isFinite(ms)) return undefined;
    const d = new Date(ms);
    return Number.isFinite(d.getTime()) ? d.toISOString() : undefined;
  }
  return undefined;
}

export function protoDurationToObject(val) {
  if (val === null || val === undefined) return undefined;
  if (typeof val === 'number') return Number.isFinite(val) && val >= 0 ? val : undefined;
  if (typeof val === 'string') return /^\d+(?:\.\d+)?s$/.test(val) ? val : undefined;
  if (typeof val === 'object') {
    if (val.seconds === undefined && val.nanos === undefined) return undefined;
    const sec = Math.trunc(Number(val.seconds ?? 0));
    const nanos = Math.trunc(Number(val.nanos ?? 0));
    if (!Number.isSafeInteger(sec) || sec < 0 || !Number.isInteger(nanos) || nanos < 0 || nanos >= 1e9) {
      return undefined;
    }
    return { seconds: sec, nanos };
  }
  return undefined;
}

export function camelToUpperSnake(str) {
  const s = String(str || '').trim();
  if (!s) return '';
  return s
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toUpperCase();
}

export function normalizeApiProvider(provider, meta = {}) {
  if (typeof provider === 'string' && /GOOGLE_GEMINI|OPENAI|ANTHROPIC/i.test(provider)) {
    return provider;
  }
  const hint = `${meta.modelDisplayName || ''} ${meta.responseModel || ''} ${meta.responseModelFull || ''}`.toLowerCase();
  const custom = meta.customMetadata && typeof meta.customMetadata === 'object' ? meta.customMetadata : {};
  if (custom.used_claude === 'true' || /\bclaude\b|anthropic|\bsonnet\b|\bopus\b|\bhaiku\b/.test(hint) || Number(provider) === 26) {
    return 'API_PROVIDER_ANTHROPIC';
  }
  if (/\bgpt\b|openai|\bo[134]\b/.test(hint)) {
    return 'API_PROVIDER_OPENAI';
  }
  if (/\bgemini\b|neon|carbon|argon|hydrogen|orchestrator/.test(hint) || Number(provider) === 24) {
    return 'API_PROVIDER_GOOGLE_GEMINI';
  }
  return typeof provider === 'string' ? provider : '';
}

export function extractModelLabelMap(userStatusPayload) {
  const map = new Map();
  const configs = userStatusPayload?.userStatus?.cascadeModelConfigData?.clientModelConfigs;
  if (!Array.isArray(configs)) return map;
  for (const cfg of configs) {
    if (!cfg || typeof cfg !== 'object') continue;
    const label = typeof cfg.label === 'string' ? cfg.label.trim() : '';
    if (!label) continue;
    const modelVal = cfg.modelOrAlias?.choice?.value ?? cfg.modelOrAlias?.model;
    if (modelVal !== undefined && modelVal !== null) {
      map.set(String(modelVal), label);
    }
    if (typeof cfg.modelId === 'string' && cfg.modelId.trim()) {
      map.set(cfg.modelId.trim(), label);
    }
  }
  return map;
}

export function normalizeRendererUserStatus(raw) {
  const us = raw?.userStatus && typeof raw.userStatus === 'object' ? raw.userStatus : {};
  const configs = Array.isArray(us?.cascadeModelConfigData?.clientModelConfigs)
    ? us.cascadeModelConfigData.clientModelConfigs.map((cfg) => ({
        label: typeof cfg?.label === 'string' ? cfg.label : '',
        modelId: typeof cfg?.modelId === 'string' ? cfg.modelId : '',
        modelOrAlias: cfg?.modelOrAlias || undefined,
        quotaInfo: cfg?.quotaInfo
          ? {
              remainingFraction: cfg.quotaInfo.remainingFraction,
              resetTime: protoTimestampToIso(cfg.quotaInfo.resetTime),
            }
          : undefined,
      }))
    : [];
  return {
    userStatus: {
      email: typeof us.email === 'string' ? us.email : undefined,
      name: typeof us.name === 'string' ? us.name : undefined,
      cascadeModelConfigData: { clientModelConfigs: configs },
    },
  };
}

const isObj = (v) => Boolean(v && typeof v === 'object');
const strOr = (v, fb = '') => (typeof v === 'string' ? v : fb);

export function normalizeRendererQuotaSummary(raw) {
  const root = isObj(raw?.response) ? raw.response : isObj(raw) ? raw : {};
  const groups = Array.isArray(root.groups)
    ? root.groups.filter(isObj).map((g) => ({
        displayName: strOr(g.displayName), description: strOr(g.description),
        buckets: Array.isArray(g.buckets) ? g.buckets.filter(isObj).map((b) => {
          const out = { bucketId: strOr(b.bucketId), displayName: strOr(b.displayName), description: strOr(b.description), disabled: b.disabled === true };
          if (typeof b.window === 'string') out.window = b.window;
          if (isObj(b.remaining)) {
            if (b.remaining.case === 'remainingFraction' && b.remaining.value !== undefined) out.remainingFraction = b.remaining.value;
            else if (b.remaining.case === 'remainingAmount' && b.remaining.value !== undefined) out.remainingAmount = b.remaining.value;
            else {
              if (b.remaining.remainingFraction !== undefined) out.remainingFraction = b.remaining.remainingFraction;
              if (b.remaining.remainingAmount !== undefined) out.remainingAmount = b.remaining.remainingAmount;
            }
          }
          if (b.remainingFraction !== undefined) out.remainingFraction = b.remainingFraction;
          if (b.remainingAmount !== undefined) out.remainingAmount = b.remainingAmount;
          const iso = protoTimestampToIso(b.resetTime);
          if (iso) out.resetTime = iso;
          return out;
        }) : [],
      }))
    : [];
  return { response: { groups } };
}

export function normalizeRendererSummaries(raw) {
  const out = {};
  const visibleMainIds = Array.isArray(raw?.visibleMainIds)
    ? Array.from(raw.visibleMainIds, (x) => String(x || '').trim().toLowerCase()).filter((x) => GUID_RE.test(x))
    : null;
  const discoveredSubagentIds = [];
  if (Array.isArray(raw?.discoveredSubagentIds)) {
    const seenSub = new Set();
    for (const item of raw.discoveredSubagentIds) {
      const id = String((typeof item === 'string' ? item : item?.id || item?.cascadeId) || '').trim().toLowerCase();
      if (!GUID_RE.test(id) || seenSub.has(id)) continue;
      seenSub.add(id);
      const pid = String((isObj(item) ? item.parentId || item.parentConversationId : '') || '').trim().toLowerCase();
      discoveredSubagentIds.push(GUID_RE.test(pid) && pid !== id ? { id, parentId: pid } : { id });
      if (discoveredSubagentIds.length >= 512) break;
    }
  }
  const extraFields = {
    ...(visibleMainIds?.length ? { visibleMainIds } : {}),
    ...(discoveredSubagentIds.length ? { discoveredSubagentIds } : {}),
  };
  if (raw && isObj(raw.trajectorySummaries) && !Array.isArray(raw.trajectorySummaries)) {
    const strKeys = ['parentConversationId', 'parentId', 'parentCascadeId', 'rootConversationId', 'swarmId', 'subagentName'];
    for (const [id, sum] of Object.entries(raw.trajectorySummaries)) {
      if (!GUID_RE.test(id) || !isObj(sum)) continue;
      const modIso = protoTimestampToIso(sum.lastModifiedTime), createdIso = protoTimestampToIso(sum.createdTime);
      const stepCount = Number(sum.stepCount ?? sum.numTotalSteps ?? 0);
      const row = {
        summary: typeof sum.summary === 'string' ? sum.summary : typeof sum.title === 'string' ? sum.title : 'Untitled Conversation',
        ...(Number.isSafeInteger(stepCount) && stepCount > 0 ? { stepCount } : {}),
        ...(modIso ? { lastModifiedTime: modIso } : {}),
        ...(createdIso ? { createdTime: createdIso } : {}),
        ...(typeof sum.status === 'string' || typeof sum.status === 'number' ? { status: sum.status } : {}),
        ...(Array.isArray(sum.workspaces) ? { workspaces: sum.workspaces } : {}),
        ...(sum.subagent === true ? { subagent: true } : {}),
        ...(sum.isSubagent === true ? { isSubagent: true } : {}),
        ...(isObj(sum.trajectoryMetadata) ? { trajectoryMetadata: sum.trajectoryMetadata } : {}),
      };
      for (const k of strKeys) if (typeof sum[k] === 'string' && sum[k]) row[k] = sum[k];
      out[id.toLowerCase()] = row;
    }
    return { trajectorySummaries: out, ...extraFields };
  }
  for (const item of Array.isArray(raw?.results) ? raw.results : []) {
    const id = strOr(item?.cascadeId).trim();
    if (!GUID_RE.test(id)) continue;
    const modIso = protoTimestampToIso(item.lastModifiedTime), ws = strOr(item.workspaceName).trim();
    out[id.toLowerCase()] = {
      summary: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : 'Untitled Conversation',
      ...(modIso ? { lastModifiedTime: modIso } : {}),
      ...(ws ? { workspaces: [{ workspaceFolderAbsoluteUri: ws }] } : {}),
    };
  }
  return { trajectorySummaries: out, ...extraFields };
}

export function normalizeRendererTrajectory(raw, cascadeId, modelLabelMap = null) {
  if (raw && raw.unchanged === true) {
    const rs = raw.status, st = typeof rs === 'string' && rs ? rs : rs != null ? `CASCADE_RUN_STATUS_${String(rs)}` : null;
    const ns = Number(raw.numTotalSteps), ng = Number(raw.numTotalGeneratorMetadata);
    const cwu = normalizeContextWindowUsage(raw.contextWindowUsage), cmp = normalizeCompactedIndices(raw.compactedAtStepIndices ?? raw.compactionInfo);
    return {
      unchanged: true, status: st, cascadeId: String(cascadeId || '').toLowerCase(),
      ...(Number.isSafeInteger(ns) && ns >= 0 ? { numTotalSteps: ns } : {}),
      ...(Number.isSafeInteger(ng) && ng >= 0 ? { numTotalGeneratorMetadata: ng } : {}),
      ...(typeof raw.lastStepSig === 'string' && raw.lastStepSig ? { lastStepSig: raw.lastStepSig } : {}),
      ...(cwu ? { contextWindowUsage: cwu } : {}), ...(cmp ? { compactedAtStepIndices: cmp } : {}),
    };
  }
  const traj = raw?.trajectory && typeof raw.trajectory === 'object' ? raw.trajectory : {};
  const rawSteps = Array.isArray(traj.steps) ? traj.steps : [];
  const rawGms = Array.isArray(traj.generatorMetadata) ? traj.generatorMetadata : [];

  const steps = rawSteps.map((s) => {
    const stepCase = typeof s?.stepCase === 'string' ? s.stepCase : typeof s?.step?.case === 'string' ? s.step.case : '';
    let typeStr = typeof s?.type === 'string' && s.type ? s.type : '';
    if (!typeStr && stepCase) {
      typeStr = `CORTEX_STEP_TYPE_${camelToUpperSnake(stepCase)}`;
    }
    if (!typeStr && s?.type !== undefined) {
      typeStr = `CORTEX_STEP_TYPE_${String(s.type)}`;
    }
    const meta = s?.metadata && typeof s.metadata === 'object' ? s.metadata : {};
    const normMeta = {};
    const createdAt = protoTimestampToIso(meta.createdAt);
    const startedAt = protoTimestampToIso(meta.startedAt);
    const completedAt = protoTimestampToIso(meta.completedAt);
    if (createdAt) normMeta.createdAt = createdAt;
    if (startedAt) normMeta.startedAt = startedAt;
    if (completedAt) normMeta.completedAt = completedAt;
    if (meta.hasToolCall || meta.toolCall) normMeta.toolCall = { id: '1' };

    const stepOut = { type: typeStr, metadata: normMeta };
    const normStatus = normalizeStepStatus(s?.status);
    if (normStatus) stepOut.status = normStatus;
    if (stepCase === 'plannerResponse' || s?.hasToolCalls || s?.plannerResponse) {
      const hasCalls = Boolean(s?.hasToolCalls || s?.plannerResponse?.toolCalls?.length);
      const hasResp = Boolean(s?.hasResponseText || (typeof s?.plannerResponse?.response === 'string' && s.plannerResponse.response.trim()));
      if (hasCalls || hasResp) {
        stepOut.plannerResponse = {
          toolCalls: hasCalls ? [{}] : [],
          response: hasResp ? 'x' : '',
        };
      }
    }
    const inv = s?.invokeSubagent || (stepCase === 'invokeSubagent' ? s?.step?.value : null);
    if (inv && typeof inv === 'object') {
      const cid = typeof inv.conversationId === 'string' && GUID_RE.test(inv.conversationId) ? inv.conversationId.toLowerCase() : null;
      const resIds = Array.isArray(inv.results)
        ? inv.results
            .map((r) => (typeof r?.conversationId === 'string' && GUID_RE.test(r.conversationId) ? { conversationId: r.conversationId.toLowerCase() } : null))
            .filter(Boolean)
        : [];
      if (cid || resIds.length) {
        stepOut.invokeSubagent = { ...(cid ? { conversationId: cid } : {}), ...(resIds.length ? { results: resIds } : {}) };
      }
    }
    const cp = s?.checkpoint || (stepCase === 'checkpoint' ? s?.step?.value : null);
    if (cp && typeof cp === 'object') {
      const cpIndex = cp.checkpointIndex !== undefined && cp.checkpointIndex !== null ? Number(cp.checkpointIndex) : undefined;
      const incStart = cp.includedStepIndexStart !== undefined && cp.includedStepIndexStart !== null ? Number(cp.includedStepIndexStart) : undefined;
      const incEnd = cp.includedStepIndexEnd !== undefined && cp.includedStepIndexEnd !== null ? Number(cp.includedStepIndexEnd) : undefined;
      const explicitSumTok = cp.summaryTokens !== undefined && cp.summaryTokens !== null ? Number(cp.summaryTokens) : undefined;
      const computedSumTok =
        estimateSummaryTextTokens(cp.userIntent) +
        estimateSummaryTextTokens(cp.sessionSummary) +
        estimateSummaryTextTokens(cp.codeChangeSummary) +
        estimateSummaryTextTokens(cp.memorySummary);
      const summaryTokens =
        Number.isSafeInteger(explicitSumTok) && explicitSumTok > 0
          ? explicitSumTok
          : computedSumTok > 0
            ? computedSumTok
            : undefined;
      const cpCw = cp.contextWindowMetadata && typeof cp.contextWindowMetadata === 'object' ? cp.contextWindowMetadata : null;
      const cpCwEst = cpCw ? Number(cpCw.estimatedTokensUsed ?? cpCw.tokenBreakdown?.totalTokens) : NaN;
      const cpCwMax = cpCw && cpCw.maxContextTokens !== undefined && cpCw.maxContextTokens !== null ? Number(cpCw.maxContextTokens) : NaN;
      stepOut.checkpoint = {
        ...(Number.isSafeInteger(cpIndex) && cpIndex >= 0 ? { checkpointIndex: cpIndex } : {}),
        intentOnly: cp.intentOnly === true,
        ...(Number.isSafeInteger(incStart) && incStart >= 0 ? { includedStepIndexStart: incStart } : {}),
        ...(Number.isSafeInteger(incEnd) && incEnd >= 0 ? { includedStepIndexEnd: incEnd } : {}),
        ...(cp.renderLatestCheckpoint !== undefined ? { renderLatestCheckpoint: Boolean(cp.renderLatestCheckpoint) } : {}),
        ...(cp.modelSummarizationFailed !== undefined ? { modelSummarizationFailed: Boolean(cp.modelSummarizationFailed) } : {}),
        ...(cp.usedFallbackSummary !== undefined ? { usedFallbackSummary: Boolean(cp.usedFallbackSummary) } : {}),
        ...(summaryTokens !== undefined ? { summaryTokens } : {}),
        ...(Number.isSafeInteger(cpCwEst) && cpCwEst >= 0
          ? {
              contextWindowMetadata: {
                estimatedTokensUsed: cpCwEst,
                ...(Number.isSafeInteger(cpCwMax) && cpCwMax > 0 ? { maxContextTokens: cpCwMax } : {}),
              },
            }
          : {}),
      };
    }
    return stepOut;
  });

  const generatorMetadata = [];
  const safeIdx = (v) => (v != null && Number.isSafeInteger(Number(v)) && Number(v) >= 0 ? Number(v) : undefined);
  for (const g of rawGms) {
    if (!g || typeof g !== 'object') continue;
    const cm = g.chatModel || (g.metadata?.case === 'chatModel' ? g.metadata.value : null);
    const u = cm && typeof cm === 'object' && cm.usage && typeof cm.usage === 'object' ? cm.usage : null;
    if (!u) continue;
    const modelKey = cm.model != null ? String(cm.model) : u.model != null ? String(u.model) : '';
    const displayName = (typeof cm.modelDisplayName === 'string' && cm.modelDisplayName.trim()) || (modelLabelMap && modelKey && modelLabelMap.get(modelKey)) || (modelLabelMap && typeof cm.responseModel === 'string' && modelLabelMap.get(cm.responseModel)) || '';
    const provider = normalizeApiProvider(u.apiProvider, { modelDisplayName: displayName, responseModel: cm.responseModel, responseModelFull: cm.responseModelFull, customMetadata: cm.customMetadata });
    const normUsage = {
      model: u.model, inputTokens: u.inputTokens, outputTokens: u.outputTokens, apiProvider: provider,
      ...(u.thinkingOutputTokens !== undefined ? { thinkingOutputTokens: u.thinkingOutputTokens } : {}),
      ...(u.responseOutputTokens !== undefined ? { responseOutputTokens: u.responseOutputTokens } : {}),
      ...(u.cacheWriteTokens !== undefined ? { cacheWriteTokens: u.cacheWriteTokens } : {}),
      ...(u.cacheReadTokens !== undefined ? { cacheReadTokens: u.cacheReadTokens } : {}),
      ...(typeof u.messageId === 'string' && u.messageId ? { messageId: u.messageId } : {}),
      ...(typeof u.responseId === 'string' && u.responseId ? { responseId: u.responseId } : {}),
    };
    const retryInfos = Array.isArray(cm.retryInfos)
      ? cm.retryInfos.filter((ri) => ri && ri.usage && typeof ri.usage === 'object').map((ri) => ({
          usage: {
            outputTokens: ri.usage.outputTokens,
            ...(ri.usage.responseOutputTokens !== undefined ? { responseOutputTokens: ri.usage.responseOutputTokens } : {}),
            ...(ri.usage.thinkingOutputTokens !== undefined ? { thinkingOutputTokens: ri.usage.thinkingOutputTokens } : {}),
          },
        }))
      : [];
    const csm = cm.chatStartMetadata && typeof cm.chatStartMetadata === 'object' ? cm.chatStartMetadata : null;
    const cw = csm?.contextWindowMetadata && typeof csm.contextWindowMetadata === 'object' ? csm.contextWindowMetadata : null;
    const csmCreated = protoTimestampToIso(csm?.createdAt);
    const csmStartIdx = safeIdx(csm?.startStepIndex), csmCpIdx = safeIdx(csm?.checkpointIndex), csmStepsCov = safeIdx(csm?.stepsCoveredByCheckpoint);
    const chatStartMetadata = csm ? {
      ...(csmCreated ? { createdAt: csmCreated } : {}),
      ...(csmStartIdx !== undefined ? { startStepIndex: csmStartIdx } : {}),
      ...(csmCpIdx !== undefined ? { checkpointIndex: csmCpIdx } : {}),
      ...(csmStepsCov !== undefined ? { stepsCoveredByCheckpoint: csmStepsCov } : {}),
      ...(cw ? { contextWindowMetadata: { estimatedTokensUsed: cw.estimatedTokensUsed ?? cw.tokenBreakdown?.totalTokens, maxContextTokens: cw.maxContextTokens } } : {}),
    } : undefined;
    const ttft = protoDurationToObject(cm.timeToFirstToken), streamDur = protoDurationToObject(cm.streamingDuration);
    const stepIndices = Array.isArray(g.stepIndices) ? g.stepIndices.map(Number).filter((idx) => Number.isInteger(idx) && idx >= 0) : [];
    generatorMetadata.push({
      stepIndices,
      chatModel: {
        model: cm.model, usage: normUsage,
        ...(displayName ? { modelDisplayName: displayName } : {}),
        ...(typeof cm.responseModel === 'string' && cm.responseModel ? { responseModel: cm.responseModel } : {}),
        ...(typeof cm.responseModelFull === 'string' && cm.responseModelFull ? { responseModelFull: cm.responseModelFull } : {}),
        ...(retryInfos.length ? { retryInfos } : {}),
        ...(chatStartMetadata ? { chatStartMetadata } : {}),
        ...(ttft !== undefined ? { timeToFirstToken: ttft } : {}),
        ...(streamDur !== undefined ? { streamingDuration: streamDur } : {}),
      },
    });
  }

  const rawStatus = raw?.status;
  const status =
    typeof rawStatus === 'string' && rawStatus
      ? rawStatus
      : rawStatus !== undefined && rawStatus !== null
        ? `CASCADE_RUN_STATUS_${String(rawStatus)}`
        : null;

  const numSteps = Number(raw?.numTotalSteps);
  const numGm = Number(raw?.numTotalGeneratorMetadata);
  const contextWindowUsage = normalizeContextWindowUsage(raw?.contextWindowUsage ?? traj?.contextWindowUsage);
  const compactedAtStepIndices = normalizeCompactedIndices(
    raw?.compactedAtStepIndices ?? raw?.compactionInfo ?? traj?.compactedAtStepIndices ?? traj?.compactionInfo
  );
  return {
    status,
    numTotalSteps: Number.isSafeInteger(numSteps) && numSteps >= 0 ? numSteps : steps.length,
    numTotalGeneratorMetadata: Number.isSafeInteger(numGm) && numGm >= 0 ? numGm : generatorMetadata.length,
    ...(contextWindowUsage ? { contextWindowUsage } : {}),
    ...(compactedAtStepIndices ? { compactedAtStepIndices } : {}),
    ...(typeof raw?.lastStepSig === 'string' && raw.lastStepSig ? { lastStepSig: raw.lastStepSig } : {}),
    trajectory: {
      cascadeId: String(traj.cascadeId || cascadeId || '').toLowerCase(),
      steps,
      generatorMetadata,
    },
  };
}
