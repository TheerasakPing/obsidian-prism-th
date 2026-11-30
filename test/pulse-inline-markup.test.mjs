import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Pulse inline widget markup helper avoids direct innerHTML assignment', async () => {
  const source = await readFile(new URL('../vendor/pulse-dashboard/compat/inline-widget.cjs', import.meta.url), 'utf8');
  const start = source.indexOf('const setMarkup=');
  const end = source.indexOf('const instances=', start);
  assert.notEqual(start, -1, 'setMarkup helper must exist');
  assert.ok(end > start, 'setMarkup helper must end before widget instance state');
  const helper = source.slice(start, end);
  assert.match(helper, /new DOMParser\(\)\.parseFromString\(markup,'text\/html'\)/);
  assert.match(helper, /element\.replaceChildren\(\.\.\.parsed\.head\.childNodes,\.\.\.parsed\.body\.childNodes\)/);
  assert.doesNotMatch(helper, /\.innerHTML\s*=/);
});
