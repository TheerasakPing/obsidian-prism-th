import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { normalize } from '../cli/metrics.mjs';
import { render } from '../cli/render.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const BIN = path.join(ROOT, 'cli', 'statusline.mjs');
const sample = {
  version: '1.5.9',
  model: { id: 'claude-opus-4.6-thinking', display_name: 'Claude Opus 4.6 (Thinking)' },
  agent_state: 'working', terminal_width: 120,
  context_window: { used_percentage: 45, context_window_size: 200000,
    current_usage: { input_tokens: 2000, output_tokens: 1000, cache_read_input_tokens: 48000 } },
  quota: { '3p-5h': { remaining_fraction: 0.82, reset_in_seconds: 7200 },
    '3p-weekly': { remaining_fraction: 0.91, reset_in_seconds: 172800 } },
};

test('Thai CLI statusline renders Token, Cache, Context and quota with Thai labels', () => {
  const metrics = normalize(sample);
  assert.equal(metrics.context.usedPercentage, 45);
  assert.equal(metrics.cacheRate.percentage, 96);
  const out = render(metrics, { language: 'th-TH', color: false, width: 120, details: true });
  for (const label of ['โทเคน', 'แคช', 'บริบท', 'คงเหลือ', 'สัปดาห์']) assert.ok(out.includes(label), `Missing ${label}:\n${out}`);
  assert.ok(out.includes('45%'));
  assert.ok(out.includes('Claude'));
});

test('CLI accepts Thai preview and stdin JSON without changing other languages', () => {
  const preview = execFileSync(process.execPath, [BIN, '--preview', '--language', 'th-TH', '--no-color'], { encoding: 'utf8' });
  assert.ok(preview.includes('โทเคน') && preview.includes('แคช') && preview.includes('บริบท'));
  const en = render(normalize(sample), { language: 'en', color: false, width: 120 });
  assert.ok(en.includes('Tok') && en.includes('Cache') && en.includes('Ctx'));
  const stdin = execFileSync(process.execPath, [BIN, '--language', 'th-TH', '--no-color'], {
    input: JSON.stringify(sample), encoding: 'utf8',
  });
  assert.ok(stdin.includes('โทเคน') && stdin.includes('คงเหลือ'));
});
