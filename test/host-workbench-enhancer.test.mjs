import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const cdp = require('../cdp.js');
const ROOT = path.dirname(fileURLToPath(import.meta.url));

test('Thai runtime status localization is isolated in the on-demand host channel', () => {
  const config = { ...cdp.DEFAULT_CONFIG, language: 'th-TH', hostLocalization: 'auto' };
  assert.equal(cdp.shouldEnableHostI18n(config), true);
  assert.equal(cdp.shouldEnableSwarmI18n(config), false);

  const expression = cdp.buildHostI18nExpression(config);
  assert.match(expression, /thai-runtime-status-v1/);
  assert.match(expression, /模型自动重试中/);
  assert.match(expression, /正在自动尝试模型连接/);
  assert.match(expression, /shadowRoot/);
  assert.match(expression, /contentDocument/);
  assert.match(expression, /data-message-content/);
  assert.match(expression, /data-testid="terminal-output"/);
});

test('Thai runtime status localization is not mounted for non-Thai locales or hostLocalization off', () => {
  assert.equal(cdp.buildHostI18nExpression({ ...cdp.DEFAULT_CONFIG, language: 'en' }), '');
  assert.equal(
    cdp.buildHostI18nExpression({ ...cdp.DEFAULT_CONFIG, language: 'th-TH', hostLocalization: 'off' }).includes('thai-runtime-status-v1'),
    false
  );
});

test('Channel 1 no longer contains the on-demand Thai status localization payload', () => {
  const source = fs.readFileSync(path.join(ROOT, '..', 'host-workbench-enhancer.js'), 'utf8');
  assert.equal(source.includes('THAI_RUNTIME_STATUS_REPLACEMENTS'), false);
  assert.equal(source.includes('thaiStatusObserver'), false);
  assert.equal(source.includes('translateThaiRuntimeStatusText'), false);
});
