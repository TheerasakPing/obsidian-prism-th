import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const [shaArg, refArg = 'main'] = process.argv.slice(2);
const sha = String(shaArg || '').trim();
const ref = String(refArg || 'main').trim();
if (!/^[0-9a-f]{40}$/i.test(sha) || !ref || ref.length > 255 || ref.startsWith('refs/')) {
  throw new Error('Usage: node scripts/update-upstream-metadata.mjs <40-char-sha> [valid-upstream-ref]');
}
try {
  execFileSync('git', ['check-ref-format', '--branch', ref], { stdio: 'ignore' });
} catch {
  throw new Error('Invalid upstream branch ref; refusing metadata update.');
}
const packagePath = new URL('../package.json', import.meta.url);
const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
const actualSha = execFileSync('git', ['rev-parse', sha], { encoding: 'utf8' }).trim();
if (actualSha !== sha) throw new Error('Git resolved a different upstream SHA; refusing metadata update.');
const tags = execFileSync('git', ['tag', '--points-at', sha], { encoding: 'utf8' })
  .split(/\r?\n/).filter((tag) => /^v?\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(tag));
tags.sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
pkg.upstream = {
  ...(pkg.upstream || {}),
  repository: 'https://github.com/RMvdesi/obsidian-prism',
  ref,
  version: tags[0] ? tags[0].replace(/^v/, '') : (pkg.upstream?.version || 'unknown'),
  commit: sha,
  syncedAt: new Date().toISOString(),
};
fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);
console.log(JSON.stringify({ ref: pkg.upstream.ref, version: pkg.upstream.version, commit: pkg.upstream.commit }, null, 2));
