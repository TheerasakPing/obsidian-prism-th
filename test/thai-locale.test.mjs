import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const core = require('../i18n-core.js');
const locales = require('../i18n-locales.js');
const cdp = require('../cdp.js');
const settings = require('../settings-panel.js');

function extractPlaceholders(value) {
  return [...String(value).matchAll(/\{(?:\d+|[A-Za-z_][A-Za-z0-9_]*)\}|%[sdif]/g)]
    .map((match) => match[0])
    .sort();
}

test('Thai locale is normalized and exposed without CJK classification', () => {
  assert.equal(core.normalizeLanguage('th'), 'th-TH');
  assert.equal(core.normalizeLanguage('th_TH'), 'th-TH');
  assert.equal(core.normalizeLanguage('th-TH.UTF-8'), 'th-TH');
  assert.equal(core.htmlLangAttr('th-TH'), 'th-TH');
  assert.equal(core.intlLocale('th-TH'), 'th-TH');
  assert.equal(core.isCjkLanguage('th-TH'), false);
  assert.ok(core.LANG_OPTIONS.some((item) => item.id === 'th-TH' && item.label === 'ไทย'));
});

test('Thai locale has complete table shape, translated UI coverage, and Thai dynamic formatters', () => {
  assert.ok(locales.LANG_IDS.includes('th-TH'));
  assert.equal(Object.keys(locales.UI_TABLE).length, 345);
  let translatedThaiKeys = 0;
  for (const [key, row] of Object.entries(locales.UI_TABLE)) {
    assert.equal(row.length, 9, `${key} should have 9 locale slots`);
    assert.ok(row[8].trim(), `${key} Thai/fallback slot must not be empty`);
    assert.deepEqual(
      extractPlaceholders(row[8]),
      extractPlaceholders(row[2]),
      `${key} Thai translation must preserve every interpolation placeholder`
    );
    if (row[8] !== row[2]) translatedThaiKeys++;
  }
  assert.equal(translatedThaiKeys, 345, 'Every Prism UI key must have a Thai-localized value');
  const ui = locales.getUiStrings('th-TH');
  const payloadBytes = Buffer.byteLength(cdp.buildInjectExpression({ ...cdp.DEFAULT_CONFIG, language: 'th-TH' }, { bundleCachePath: '' }), 'utf8');
  assert.ok(payloadBytes <= 546954, `Thai Channel 1 payload must stay <= 546954 bytes, got ${payloadBytes}`);
  assert.equal(ui.setLanguageTitle, 'ภาษาของส่วนติดต่อ');
  assert.equal(ui.tabOverview, 'ภาพรวม');
  assert.equal(ui.kpiSessions, 'แชต');
  assert.equal(ui.kpiDays, 'วัน');
  assert.equal(ui.sessionsUnit, 'แชต');
  assert.equal(ui.quotaLoading, 'กำลังโหลด');
  assert.equal(ui.kpiCalls, 'ข้อความ');
  assert.equal(ui.kpiFavModel, 'โมเดลโปรด');
  assert.equal(ui.noModelUsage, 'ไม่มีข้อมูลโมเดล');
  assert.equal(ui.kpiCacheHit, 'Hit Rate');
  assert.equal(ui.quotaEmptyHint, 'รอโควตา กดรีเฟรช');
  assert.equal(ui.omniOpenBuiltin, 'เปิดในแผงด้านข้าง');
  assert.equal(ui.homeLocalScopeNote, 'นับเฉพาะแชตในเครื่อง');
  assert.equal(ui.swarmBadge, 'กลุ่ม AI');
  assert.equal(ui.optPlaceholderHost, 'โฮสต์');
  assert.equal(ui.thoughtFieldBaseUrl, 'URL พื้นฐาน');
  assert.equal(ui.thoughtFieldApiKey, 'คีย์ API');
  assert.equal(ui.omniInsertMention, 'แทรก @mention');
  assert.equal(ui.omniViewWorkbench, 'หน้าทำงาน');
  assert.equal(ui.swarmSplitSub(60, 40), 'แชตหลัก 60% · เอเจนต์ 40%');
  assert.equal(ui.showMoreN(2), 'แสดงเพิ่มอีก 2 รายการ');
});

test('Thai locale updates the mascot stage canvas accessible label', () => {
  const source = fs.readFileSync(new URL('../settings-panel.js', import.meta.url), 'utf8');
  assert.ok(source.includes("sa(cv, 'aria-label', (uiText(getLang()) || {}).mascotStageTitle || 'Mascot Casting Stage')"));
  assert.ok(source.includes("sa(canvas, 'aria-label', u.mascotStageTitle || 'Mascot Casting Stage')"));
});

test('Thai locale is accepted by settings schema and CDP validators', () => {
  assert.equal(cdp.DEFAULT_CONFIG.language, 'th-TH');
  assert.equal(cdp.DEFAULT_CONFIG.lang, 'th-TH');
  assert.equal(cdp.validateConfigEntry('language', 'th-TH'), true);
  assert.equal(cdp.validateConfigEntry('lang', 'th-TH'), true);
  assert.equal(settings.validateImportedConfigJson('{"language":"th-TH"}').settings.language, 'th-TH');
});


test('Thai locale reaches independent vendor surfaces', async () => {
  require('../vendor/prompt-suggester/suggester-settings-ui.js');
  const suggester = globalThis.__agPrismSuggesterSettingsUi;
  assert.equal(suggester.normalizeLang('th_TH'), 'th-TH');
  const suggesterThai = suggester.SUGGESTER_I18N['th-TH'];
  const suggesterEnglish = suggester.SUGGESTER_I18N.en;
  assert.deepEqual(Object.keys(suggesterThai).sort(), Object.keys(suggesterEnglish).sort());
  assert.equal(suggesterThai.title, 'แนะนำพรอมป์ต์ถัดไป (เบตา)');
  for (const key of Object.keys(suggesterEnglish)) {
    assert.deepEqual(
      extractPlaceholders(suggesterThai[key]),
      extractPlaceholders(suggesterEnglish[key]),
      `Suggester Thai ${key} must preserve every interpolation placeholder`
    );
  }

  const omni = await import('../vendor/omni-viewer/workbench-page.mjs');
  assert.equal(Object.keys(omni.WORKBENCH_I18N).length, 46);
  assert.deepEqual(
    Object.keys(omni.THAI_WORKBENCH_I18N).sort(),
    Object.keys(omni.WORKBENCH_I18N).sort(),
    'Omni Workbench Thai keys must match the source locale keys'
  );
  assert.ok(Object.values(omni.THAI_WORKBENCH_I18N).every((value) => typeof value === 'string' && value.length > 0));
  for (const [key, row] of Object.entries(omni.WORKBENCH_I18N)) {
    assert.deepEqual(
      extractPlaceholders(omni.THAI_WORKBENCH_I18N[key]),
      extractPlaceholders(row[3]),
      `Omni Workbench Thai ${key} must preserve every interpolation placeholder`
    );
  }
  const root = path.resolve(import.meta.dirname, '..');
  const omniClient = fs.readFileSync(path.join(root, 'vendor/omni-viewer/omni-client.js'), 'utf8');
  const omniServer = fs.readFileSync(path.join(root, 'vendor/omni-viewer/omni-server.mjs'), 'utf8');
  const effortSlider = fs.readFileSync(path.join(root, 'vendor/effort-slider/upstream-client.js'), 'utf8');
  const hostEnhancer = fs.readFileSync(path.join(root, 'host-workbench-enhancer.js'), 'utf8');
  assert.match(omniClient, /'th-TH': 8/);
  assert.match(omniServer, /'th-TH'/);
  assert.match(effortSlider, /\"th-TH\"/);
  assert.match(hostEnhancer, /'th-TH'/);
});


test('Thai locale reaches the Thought Translator settings workbench', () => {
  const thoughtUi = fs.readFileSync(new URL('../vendor/thought-translator/thought-settings-ui.js', import.meta.url), 'utf8');
  const keyMatch = thoughtUi.match(/const WB_STR_KEYS\s*=\s*'([^']+)'/);
  const thaiRowMatch = thoughtUi.match(/'th-TH': \[\s*'([^']+)'/);
  assert.ok(keyMatch, 'Thought Translator workbench string-key schema must exist');
  assert.ok(thaiRowMatch, 'Thought Translator must define a Thai workbench row');
  const keys = keyMatch[1].split('|');
  const values = thaiRowMatch[1].split('|');
  assert.equal(values.length, keys.length, 'Thai workbench values must cover every declared string key');
  assert.ok(values.every((value) => value.trim().length > 0), 'Thai workbench strings must not be empty');
  assert.ok(thoughtUi.includes("if (/^th(?:-|$)/.test(s) || s === 'thai'"), 'Thai locale codes must normalize to th-TH');
  assert.ok(thoughtUi.includes("'th-TH': {\n      titlesLabel: 'แปลชื่อบทสนทนาอัตโนมัติ'"), 'Thai diagnostics and title strings must be defined');
});

test('Thai locale reaches the Wallpaper settings card', () => {
  const wallpaperUi = fs.readFileSync(new URL('../vendor/wallpaper/wallpaper-settings-ui.js', import.meta.url), 'utf8');
  const keyMatch = wallpaperUi.match(/const I18N_KEYS\s*=\s*'([^']+)'/);
  const thaiRowMatch = wallpaperUi.match(/'th-TH':\s*'([^']+)'/);
  assert.ok(keyMatch, 'Wallpaper settings key schema must exist');
  assert.ok(thaiRowMatch, 'Wallpaper settings must define a Thai row');
  const keys = keyMatch[1].split('|');
  const values = thaiRowMatch[1].split('|');
  assert.equal(values.length, keys.length, 'Thai wallpaper strings must cover every declared key');
  assert.ok(values.every((value) => value.trim().length > 0), 'Thai wallpaper strings must not be empty');
  assert.ok(wallpaperUi.includes("if (/^th(?:-|$)/.test(s) || s === 'thai'"), 'Wallpaper language normalization must accept Thai');
});

test('Thai Thought Translator format strings preserve English interpolation arguments', () => {
  const vm = require('node:vm');
  const source = fs.readFileSync(new URL('../vendor/thought-translator/thought-settings-ui.js', import.meta.url), 'utf8');
  const exposedSource = source.replace('const WORKBENCH_I18N =', 'root.WORKBENCH_I18N =');
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(exposedSource, sandbox, { filename: 'thought-settings-ui.js' });

  const english = sandbox.WORKBENCH_I18N.en;
  const thai = sandbox.WORKBENCH_I18N['th-TH'];
  assert.ok(english && thai, 'English and Thai Thought Translator workbench dictionaries must be available');

  const formatters = [
    ['savedKeyPh', ['__ARG0__'], ['__ARG0__']],
    ['cacheBadge', ['__ARG0__'], ['__ARG0__']],
    ['cacheDetail', ['__ARG0__', '__ARG1__', '__ARG2__'], ['__ARG0__', '__ARG1__', '__ARG2__']],
    ['quickSelect', ['__ARG0__'], ['__ARG0__']],
    ['fetchOk', ['__ARG0__', '__ARG1__'], ['__ARG0__', '__ARG1__']],
    ['saveOk', ['__ARG0__', '__ARG1__'], ['__ARG0__', '__ARG1__']],
    ['testOk', ['__ARG0__', '__ARG1__', '__ARG2__'], ['__ARG0__', '__ARG2__']],
  ];

  const extractArguments = (value) => [...String(value).matchAll(/__ARG(\d+)__/g)].map((match) => match[0]);
  for (const [key, args, expected] of formatters) {
    assert.equal(typeof english[key], 'function', `English ${key} formatter must exist`);
    assert.equal(typeof thai[key], 'function', `Thai ${key} formatter must exist`);
    assert.deepEqual(extractArguments(english[key](...args)), expected, `English ${key} argument contract must remain stable`);
    assert.deepEqual(extractArguments(thai[key](...args)), expected, `Thai ${key} must preserve every expected interpolation argument`);
  }
});
