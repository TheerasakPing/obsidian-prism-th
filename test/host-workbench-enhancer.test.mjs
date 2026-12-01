import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const enhancer = require('../host-workbench-enhancer.js');
const translate = enhancer.translateThaiRuntimeStatusText;

test('translates Chinese retry status labels to Thai in Thai locale', () => {
  assert.equal(translate('模型自动重试中', 'th-TH'), 'กำลังลองเชื่อมต่อโมเดลใหม่อัตโนมัติ');
  assert.equal(translate('重试连接中', 'th-TH'), 'กำลังลองเชื่อมต่อใหม่');
  assert.equal(translate('正在自动尝试模型连接', 'th-TH'), 'กำลังพยายามเชื่อมต่อโมเดลโดยอัตโนมัติ');
});

test('translates streaming and connection errors while preserving TCP diagnostics', () => {
  const source =
    'stream reading error: read tcp 172.30.60.98:50274 ->172.21.118.4:443: Connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond.';
  const translated = translate(source, 'th-TH');

  assert.ok(translated);
  assert.match(translated, /^เกิดข้อผิดพลาดในการอ่านข้อมูลสตรีม:/);
  assert.match(translated, /172\.30\.60\.98:50274/);
  assert.match(translated, /172\.21\.118\.4:443/);
  assert.match(translated, /ไม่สามารถเชื่อมต่อได้/);
  assert.doesNotMatch(translated, /stream reading error|Connection attempt failed/);
});

test('does not translate host runtime messages outside Thai locale', () => {
  assert.equal(translate('模型自动重试中', 'en'), null);
  assert.equal(translate('stream reading error: read tcp 127.0.0.1:1234', 'zh-CN'), null);
});

test('leaves unrelated runtime diagnostics untouched', () => {
  assert.equal(translate('read tcp 127.0.0.1:1234: connection reset by peer', 'th-TH'), null);
});
