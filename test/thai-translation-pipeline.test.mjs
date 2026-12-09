import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts/translate-thai-locale.mjs');

test('Thai translation pipeline creates a deterministic queue without changing locale files', () => {
  const target = path.join(root, 'locales/th-TH/messages.json');
  const before = fs.readFileSync(target, 'utf8');
  const result = spawnSync(process.execPath, [script, '--dry-run'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Offline Thai translation:/);
  assert.equal(fs.readFileSync(target, 'utf8'), before);
  const queue = JSON.parse(fs.readFileSync(path.join(root, 'locales/th-TH/translation-queue.json'), 'utf8'));
  assert.equal(queue.sourceLocale, 'en-US');
  assert.equal(queue.targetLocale, 'th-TH');
  assert.ok(Array.isArray(queue.items));
});

test('Thai translation pipeline works offline without any API key', () => {
  const result = spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8', env: { ...process.env, OPENAI_API_KEY: '', OPENAI_TRANSLATION_MODEL: '' } });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Offline Thai translation:/);
});

test('Thai translation pipeline preserves interpolation placeholders', () => {
  const source = fs.readFileSync(script, 'utf8');
  assert.match(source, /placeholders\(translated\)/);
  assert.match(source, /placeholders\(value\)/);
  assert.match(source, /Offline Thai translation/);
  assert.doesNotMatch(source, /api\.openai\.com|OPENAI_API_KEY|fetch\(/);
});


test('Thai translation pipeline handles newly added upstream keys and queues unknown phrases', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'prism-th-locale-'));
  try {
    fs.mkdirSync(path.join(temp, 'scripts'), { recursive: true });
    fs.mkdirSync(path.join(temp, 'locales/en-US'), { recursive: true });
    fs.mkdirSync(path.join(temp, 'locales/th-TH'), { recursive: true });
    fs.copyFileSync(script, path.join(temp, 'scripts/translate-thai-locale.mjs'));
    fs.writeFileSync(path.join(temp, 'locales/en-US/messages.json'), JSON.stringify({
      'button.save': 'Save',
      'new.unknown': 'A newly introduced upstream phrase'
    }));
    fs.writeFileSync(path.join(temp, 'locales/th-TH/messages.json'), JSON.stringify({}));
    fs.writeFileSync(path.join(temp, 'locales/th-TH/glossary.json'), JSON.stringify({}));
    const result = spawnSync(process.execPath, [path.join(temp, 'scripts/translate-thai-locale.mjs')], { cwd: temp, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const translated = JSON.parse(fs.readFileSync(path.join(temp, 'locales/th-TH/messages.json'), 'utf8'));
    assert.equal(translated['button.save'], 'บันทึก');
    assert.equal(translated['new.unknown'], 'A newly introduced upstream phrase');
    const queue = JSON.parse(fs.readFileSync(path.join(temp, 'locales/th-TH/translation-queue.json'), 'utf8'));
    assert.equal(queue.count, 1);
    assert.equal(queue.items[0].key, 'new.unknown');
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
