import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXTENSIONS = new Set(['.svg', '.png', '.webp', '.jpg', '.jpeg', '.gif', '.woff', '.woff2', '.ttf', '.otf', '.mp3', '.wav', '.ogg', '.mp4', '.webm', '.bin']);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : entry.isFile() && EXTENSIONS.has(path.extname(entry.name).toLowerCase()) ? [full] : [];
  });
}

test('asset provenance manifest covers every tracked visual/media/binary asset with current SHA-256 and explicit review status', () => {
  const manifestPath = path.join(ROOT, 'docs', 'ASSET_PROVENANCE_MANIFEST.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.schema_version, 1);
  assert.equal(manifest.legal_status, 'inventory_only_not_legal_clearance');
  const listed = new Map(manifest.assets.map((item) => [item.path, item]));
  assert.equal(listed.size, manifest.assets.length, 'manifest paths must be unique');
  const actual = [...walk(path.join(ROOT, 'assets')), ...walk(path.join(ROOT, 'vendor'))]
    .map((full) => path.relative(ROOT, full).split(path.sep).join('/'))
    .sort();
  assert.deepEqual([...listed.keys()].sort(), actual, 'manifest must exactly cover current assets/ and vendor/ media/binary files');
  for (const item of manifest.assets) {
    const bytes = fs.readFileSync(path.join(ROOT, item.path));
    assert.equal(item.bytes, bytes.length, `${item.path} byte size must be current`);
    assert.equal(item.sha256, crypto.createHash('sha256').update(bytes).digest('hex'), `${item.path} SHA-256 must be current`);
    assert.match(item.provenance, /^UNVERIFIED — human ownership\/source and redistribution-permission review required$/);
  }
});
