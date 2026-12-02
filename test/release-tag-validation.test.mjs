import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateReleaseTag } from '../scripts/validate-release-tag.mjs';
import { isSensitivePackagingEntry } from '../scripts/build-common.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('release tag must exactly match package, runtime, and changelog versions', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const cdpText = fs.readFileSync(path.join(root, 'cdp.js'), 'utf8');
  const pluginVersion = cdpText.match(/PLUGIN_VERSION\s*=\s*['\"]([^'\"]+)['\"]/)?.[1];
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  assert.equal(validateReleaseTag({ tag: `v${pkg.version}`, packageVersion: pkg.version, pluginVersion, changelog }).version, pkg.version);
  assert.throws(() => validateReleaseTag({ tag: 'v9.9.9', packageVersion: pkg.version, pluginVersion, changelog }), /does not match/);
  assert.throws(() => validateReleaseTag({ tag: 'v1.2', packageVersion: pkg.version, pluginVersion, changelog }), /Invalid release tag/);
  assert.throws(() => validateReleaseTag({ tag: `v${pkg.version}`, packageVersion: pkg.version, pluginVersion: '0.0.0', changelog }), /does not match/);
  assert.throws(() => validateReleaseTag({ tag: 'v1.0.8-beta.99', packageVersion: '1.0.8-beta.99', pluginVersion: '1.0.8-beta.99', changelog }), /no release section/);
});

test('native package collector excludes credential, private config, database, and key material files', () => {
  for (const file of [
    '.env', '.env.production', '.npmrc', '.netrc', '.git-credentials',
    'id_rsa', 'id_ed25519', 'service-account.json', 'api-secret.json',
    'private.pem', 'signing.key', 'identity.p12', 'certificate.pfx',
    'conversation.sqlite3', 'state.db', 'daemon.log', 'cache.tmp',
  ]) {
    assert.equal(isSensitivePackagingEntry(file), true, `${file} must not enter release payloads`);
  }
  for (const file of ['main.mjs', 'manifest.json', 'README.md', 'LICENSE', 'redact.mjs']) {
    assert.equal(isSensitivePackagingEntry(file), false, `${file} must remain packageable`);
  }
});
