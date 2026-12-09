import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('upstream sync automation is scheduled and requires a review PR', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/upstream-sync.yml'), 'utf8');
  assert.match(workflow, /schedule:/);
  assert.match(workflow, /cron: '0 \*\/6 \* \* \*'/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /force_recheck:/);
  assert.match(workflow, /automation\/upstream-blocked-/);
  assert.match(workflow, /if \[ -n \"\$\{UPSTREAM_SHA:-\}\" \]; then/);
  assert.match(workflow, /known-bad candidate forever/);
  assert.match(workflow, /git tag \"\$BLOCK_TAG\" HEAD/);
  assert.match(workflow, /SYNC_CHANGED != 'false'/);
  assert.ok(workflow.indexOf('Already contains upstream commit ${UPSTREAM_SHA}; ignoring any stale conflict block tag.') < workflow.indexOf('if [ "$FORCE_RECHECK" != "true" ]'), 'An already-merged upstream SHA must bypass stale conflict block tags');
  assert.match(workflow, /git check-ref-format --branch/);
  assert.match(workflow, /persist-credentials: false/);
  assert.match(workflow, /actions\/setup-node@v4[\s\S]*?node-version: 22/);
  assert.match(workflow, /git remote set-url --push upstream DISABLED/);
  assert.match(workflow, /git remote get-url --push upstream/);
  assert.match(workflow, /git archive HEAD locales\/th-TH/);
  assert.match(workflow, /cp -R .*prism-thai-preserve/);
  assert.match(workflow, /Capture failed sync diagnostics/);
  assert.match(workflow, /git diff --name-only --diff-filter=U/);
  assert.match(workflow, /actions\/upload-artifact@v4/);
  assert.match(workflow, /contents: read/);
  assert.match(workflow, /AUTH_HEADER=/);
  assert.match(workflow, /GITHUB_TOKEN/);
  assert.match(workflow, /git merge --no-ff --no-edit/);
  assert.match(workflow, /npm run validate:locales/);
  assert.match(workflow, /npm run test:fast/);
  assert.match(workflow, /gh pr create/);
  assert.match(workflow, /Never auto-merged or auto-released/);
  assert.doesNotMatch(workflow, /gh pr merge/i);
});

test('upstream metadata updater pins immutable SHA and preserves repository provenance', () => {
  const script = fs.readFileSync(path.join(root, 'scripts/update-upstream-metadata.mjs'), 'utf8');
  assert.match(script, /\[0-9a-f\]\{40\}/);
  assert.match(script, /https:\/\/github\.com\/RMvdesi\/obsidian-prism/);
  assert.match(script, /commit: sha/);
  assert.match(script, /syncedAt/);
});

test('upstream automation documents Thai localization review and no unsafe fallback', () => {
  const doc = fs.readFileSync(path.join(root, 'docs/UPSTREAM_AUTOMATION_TH.md'), 'utf8');
  assert.match(doc, /localization debt/i);
  assert.match(doc, /human review/i);
  assert.match(doc, /ไม่มี auto-merge/);
  assert.match(doc, /TheerasakPing\/obsidian-prism-th/);
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.repository.url, 'https://github.com/TheerasakPing/obsidian-prism-th.git');
  assert.equal(pkg.edition.releasePolicy, 'independent-fork-only');
  assert.equal(pkg.upstream.repository, 'https://github.com/RMvdesi/obsidian-prism');
});


test('upstream metadata updater rejects unsafe refs and writes immutable provenance in an isolated repo', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'prism-upstream-meta-'));
  try {
    fs.mkdirSync(path.join(temp, 'scripts'), { recursive: true });
    fs.copyFileSync(path.join(root, 'scripts/update-upstream-metadata.mjs'), path.join(temp, 'scripts/update-upstream-metadata.mjs'));
    fs.writeFileSync(path.join(temp, 'package.json'), JSON.stringify({ version: '1.0.0' }, null, 2));
    const git = (args) => {
      const result = spawnSync('git', args, { cwd: temp, encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      return result.stdout.trim();
    };
    git(['init', '-q']);
    git(['config', 'user.name', 'Test']);
    git(['config', 'user.email', 'test@example.invalid']);
    fs.writeFileSync(path.join(temp, 'tracked.txt'), 'fixture\n');
    git(['add', '.']);
    git(['commit', '-qm', 'fixture']);
    const sha = git(['rev-parse', 'HEAD']);
    git(['tag', 'v2.3.4', sha]);
    const scriptPath = path.join(temp, 'scripts/update-upstream-metadata.mjs');
    for (const unsafeRef of ['../../etc/passwd', 'feature\\\\escape', 'bad ref', '-option', 'refs/heads/main']) {
      const bad = spawnSync(process.execPath, [scriptPath, sha, unsafeRef], { cwd: temp, encoding: 'utf8' });
      assert.notEqual(bad.status, 0, `unsafe ref accepted: ${unsafeRef}`);
    }
    const good = spawnSync(process.execPath, [scriptPath, sha, 'main'], { cwd: temp, encoding: 'utf8' });
    assert.equal(good.status, 0, good.stderr);
    const pkg = JSON.parse(fs.readFileSync(path.join(temp, 'package.json'), 'utf8'));
    assert.equal(pkg.upstream.commit, sha);
    assert.equal(pkg.upstream.ref, 'main');
    assert.equal(pkg.upstream.version, '2.3.4');
    assert.equal(pkg.upstream.repository, 'https://github.com/RMvdesi/obsidian-prism');
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
