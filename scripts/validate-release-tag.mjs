#!/usr/bin/env node
// Fail closed unless the pushed release tag exactly matches all checked-in version sources.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

export function validateReleaseTag({ tag, packageVersion, pluginVersion, changelog }) {
  if (typeof tag !== 'string' || !/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(tag)) {
    throw new Error(`Invalid release tag: ${String(tag)}`);
  }
  const version = tag.slice(1);
  if (version !== packageVersion || version !== pluginVersion) {
    throw new Error(`Release tag ${tag} does not match package/plugin version (${packageVersion}/${pluginVersion})`);
  }
  const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const heading = new RegExp(`^## \\[v?${escaped}\\](?:\\s|$)`, 'm');
  if (!heading.test(changelog)) {
    throw new Error(`CHANGELOG.md has no release section for ${version}`);
  }
  return { tag, version };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const tag = process.env.TAG_NAME || process.argv[2] || '';
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const plugin = require(path.join(root, 'cdp.js'));
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  const result = validateReleaseTag({ tag, packageVersion: pkg.version, pluginVersion: plugin.PLUGIN_VERSION, changelog });
  console.log(`Release tag validated: ${result.tag} (${result.version})`);
}
