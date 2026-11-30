# ตรวจสอบใบอนุญาตและที่มาของส่วนประกอบก่อน Release

วันที่ตรวจสอบ: 2026-11-30  
Repository: `TheerasakPing/obsidian-prism-th`  
Branch ที่ตรวจ: `integration/upstream-v1.0.8-beta.3`  
Commit ที่ตรวจ: `68ab944670897305421fac5e630bd308831c4569`

> สถานะเอกสารนี้เป็น engineering inventory ไม่ใช่ legal opinion หรือการรับรองว่าปฏิบัติตามใบอนุญาตครบถ้วนแล้ว

## 1. ผลตรวจเบื้องต้น

| รายการ | สิ่งที่พบ | สถานะ |
|---|---|---|
| Project license | `package.json` ระบุ `GPL-3.0-only`; มี root `LICENSE` | พบหลักฐาน |
| Upstream attribution | `NOTICE` และ `THIRD_PARTY_NOTICES.md` ระบุ RMvdesi / Obsidian Prism | พบหลักฐาน |
| MIT notice | มีการรวบรวม MIT license text และ copyright notice ใน `THIRD_PARTY_NOTICES.md` | พบหลักฐานในเอกสาร |
| GPL-derived code | Antigravity Prism Viewer ระบุ GPL-3.0-only; project package ก็ระบุ GPL-3.0-only | ต้องตรวจ corresponding source และ attribution ใน release bundle |
| npm dependencies | `package.json` ไม่มี `dependencies` หรือ `devDependencies`; ไม่พบ package-lock / npm-shrinkwrap / pnpm-lock / yarn.lock ใน repository tree ที่ตรวจ | ไม่มี npm package dependency ที่ประกาศใน manifest ณ commit นี้ |
| Vendor license files | Repository tree มี root LICENSE/NOTICE/THIRD_PARTY_NOTICES แต่ไม่พบไฟล์ LICENSE แยกภายใน vendor directories | ต้องยืนยันว่า notices ที่รวมไว้ครอบคลุมทุก imported component |
| Binary / release bundle | ยังไม่มีการตรวจ artifact สำหรับ Release Candidate | ยังไม่ผ่าน |

## 2. Third-party sources ที่ NOTICE ระบุ

### Source ที่ระบุว่ามีการนำโค้ดหรือส่วนประกอบมาปรับใช้

| Project | License ตาม NOTICE | Scope ที่ระบุใน NOTICE |
|---|---|---|
| `0DNANCY/agy-claude-style` | MIT | Optical UI / motion foundation และ bundle compiler |
| `ATtacK030130/antigrative-dashboard` | MIT | `vendor/pulse-dashboard/` |
| `LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider` | MIT | `vendor/effort-slider/` |
| `yiheng8023/antigravity-chinese` | MIT | `vendor/host-i18n/` reference and localization source |
| `wycocoyu/agy-context-dashboard` | MIT | CLI metrics origin attribution |
| `Andrew-liu/antigravity-prism-viewer` | GPL-3.0-only | Immediate source for `cli/metrics.mjs`, `cli/render.mjs`, `cli/statusline.mjs` |
| `wp3171216237/dsh-TUI` | MIT | Deepy mascot visual/reference material; exact copied/adapted asset scope should be confirmed |

### Projects ที่ NOTICE ระบุเป็น design / interaction inspiration

- `Nwflower/dsh-claude-style`
- `Microqian2th/dsh-codex-effort-slider`
- `mobius/dsh-performance-slider`
- `claudenoshujin/claude-web`

NOTICE ระบุว่า `claude-web` เป็น clean-room independent implementation with zero source code copied. การจัดประเภทว่าเป็น inspiration หรือ copied/adapted component ต้องตรงกับประวัติจริงของไฟล์และ assets ก่อนเผยแพร่

## 3. Vendor directories ที่ต้องยืนยัน provenance

จาก repository tree ที่ตรวจ พบ vendor directories ต่อไปนี้ แต่ NOTICE ปัจจุบันไม่ได้ให้ mapping ชัดเจนว่าแต่ละ directory เป็น original implementation, adapted upstream code หรือ third-party asset:

- `vendor/clawd-mascot/`
- `vendor/inline-diff/`
- `vendor/periodic-picker/`
- `vendor/sidebar-studio/`
- `vendor/thought-translator/`
- `vendor/wallpaper/`

การไม่มี LICENSE file แยกใน directory ไม่ได้แปลว่าไฟล์เป็น original work หรือไม่มี license obligation โดยอัตโนมัติ ต้องตรวจ commit history, source provenance, asset origin และ author contribution record แล้วเพิ่ม attribution/license notice หากจำเป็น

## 4. Release checks ที่ยังต้องทำ

- [ ] ทำ source-to-vendor mapping ระดับไฟล์หรือ directory ให้ครบทุก vendor module
- [ ] ยืนยัน license ของ source และ assets ที่ใช้ใน mascot, periodic picker, wallpaper, inline diff, sidebar studio และ thought translator
- [ ] ตรวจว่า MIT copyright / permission text ที่ต้องคงไว้ครบถ้วนและตรงกับ upstream versions ที่ใช้จริง
- [ ] ตรวจ GPL-3.0-only obligations สำหรับโค้ดที่มาจาก Antigravity Prism Viewer และการแจกจ่าย combined work
- [ ] ตรวจ corresponding source, build scripts และ notices ที่จะรวมในทุก release artifact
- [ ] ตรวจว่า NOTICE / README / About UI ไม่ทำให้เข้าใจผิดว่าเป็น official upstream release หรือได้รับ endorsement
- [ ] ให้ผู้รับผิดชอบด้านกฎหมาย/ใบอนุญาตตรวจเงื่อนไขเพิ่มเติมใน NOTICE โดยเฉพาะข้อความ attribution, non-endorsement และ downstream restrictions
- [ ] สร้าง SBOM หรือ source inventory สำหรับ release artifact แม้ package.json จะไม่มี npm dependencies
- [ ] ตรวจ license ของเครื่องมือ build, compiler และ binary components ที่ bundle หรือ distribute ไปกับ installer

## 5. ข้อสรุป

ณ วันที่ตรวจ พบว่า repository ประกาศ GPL-3.0-only, มี root license และเอกสาร attribution หลัก รวมทั้งไม่มี npm dependencies ที่ประกาศใน package manifest อย่างไรก็ตาม ยังไม่ควรระบุว่า license audit ผ่านหรือพร้อมแจกจ่าย เพราะ provenance ของ vendor modules และ asset บางกลุ่มยังไม่ได้รับการยืนยัน และยังไม่มี release artifact ให้ตรวจ

**Release gate:** คงสถานะ `BLOCKED — license/provenance review incomplete` จนกว่ารายการในหัวข้อ 4 จะมีหลักฐานครบถ้วน


## 6. Branding and asset provenance checks

The current source tree also contains items that need explicit asset/source review before release:

- `vendor/sidebar-studio/sidebar-client.js` embeds an SVG identified in its source as an official Gemini brand SVG. Confirm the origin, permitted use, attribution/brand guidelines, and whether distribution in the plugin is allowed.
- `vendor/clawd-mascot/octopath-stage-webgl.js` uses the phrase “Octopath Traveler HD-2D” in its engine description. Confirm that the implementation and bundled atlas/assets are original or properly licensed, and avoid implying affiliation with the game publisher.
- Review `assets/logo.svg` and all screenshot assets for ownership, third-party marks, and consent/permission to redistribute.
- The repository tree currently contains these image formats: SVG, WebP and PNG; no font/audio/video/binary installer assets were listed in the inspected tree. Re-run this inventory when release packaging adds generated artifacts.

These are provenance/branding checks, not findings of infringement.


## 7. Source-lineage spot checks — 2026-11-30

The following file-level comparisons were made against the referenced public upstream tags/branches. Blob SHA equality is strong evidence that the file contents are byte-identical at the checked refs; it does not by itself establish rights to any third-party artwork embedded in the code.

| Local file | Compared source | Local blob SHA | Source blob SHA | Finding |
|---|---|---|---|---|
| `cli/metrics.mjs` | [Andrew-liu/antigravity-prism-viewer v2.0.1](https://github.com/Andrew-liu/antigravity-prism-viewer/blob/v2.0.1/cli/metrics.mjs) | `8f26ae71b4747cc8e07ed89a2f37fa4dd4c9f4ae` | `8f26ae71b4747cc8e07ed89a2f37fa4dd4c9f4ae` | Exact blob match |
| `cli/render.mjs` | [Andrew-liu/antigravity-prism-viewer v2.0.1](https://github.com/Andrew-liu/antigravity-prism-viewer/blob/v2.0.1/cli/render.mjs) | `6d86af4fea65a26c4ca238d6e2ef1c8e33dbc3ab` | `e8b89262eec1435660a5dbece653d65bed4a3deb` | Modified relative to source; review complete diff and preserve GPL attribution |
| `cli/statusline.mjs` | [Andrew-liu/antigravity-prism-viewer v2.0.1](https://github.com/Andrew-liu/antigravity-prism-viewer/blob/v2.0.1/cli/statusline.mjs) | `0524b41528a04cfca35471395a7439cc72d3e9ee` | `d808f72211f790f636c41cf2e697059a7cbb4ccd` | Modified relative to source; review complete diff and preserve GPL attribution |
| `vendor/clawd-mascot/octopath-stage-webgl.js` | [RMvdesi/obsidian-prism main](https://github.com/RMvdesi/obsidian-prism/blob/main/vendor/clawd-mascot/octopath-stage-webgl.js) | `11fc7d50bd30846f41b5deba84a748e1aadf734c` | `11fc7d50bd30846f41b5deba84a748e1aadf734c` | Exact upstream blob match |
| `vendor/clawd-mascot/tavern-atlas-data.js` | [RMvdesi/obsidian-prism main](https://github.com/RMvdesi/obsidian-prism/blob/main/vendor/clawd-mascot/tavern-atlas-data.js) | `e1bf60fa33304e67049c3182bfea90c2f6c3a1c7` | `e1bf60fa33304e67049c3182bfea90c2f6c3a1c7` | Exact upstream blob match |
| `vendor/sidebar-studio/sidebar-client.js` | [RMvdesi/obsidian-prism main](https://github.com/RMvdesi/obsidian-prism/blob/main/vendor/sidebar-studio/sidebar-client.js) | `5a933b7754dded929eeeb683c073967ec6111a15` | `23554b0aa42ad09a665c03676f744d958cc6ca6e` | Modified relative to current upstream main; embedded brand SVG rights still open |
| `vendor/periodic-picker/periodic-picker.js` | [RMvdesi/obsidian-prism main](https://github.com/RMvdesi/obsidian-prism/blob/main/vendor/periodic-picker/periodic-picker.js) | `cc5e44e89e193b50bef002c284ffa6ac16ebdab9` | `83ecd0269469357d658055b0b6ac574d600fa439` | Modified relative to current upstream main; review commit lineage and modifications |

The upstream `Andrew-liu/antigravity-prism-viewer` v2.0.1 `LICENSE` was fetched directly and contains the GNU GPL version 3 license text (blob `a0ca524c012903661255db341107ab0cc8230cad`). The three CLI files must therefore be treated as GPL-derived, regardless of the older MIT origin comment in the source headers for the metrics concepts.

MIT license files were also directly checked at the referenced versions for `ATtacK030130/antigrative-dashboard` v0.9.1, `LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider` (main), `yiheng8023/antigravity-chinese` v3.3.63, and `wp3171216237/dsh-TUI` (main). Their LICENSE files declare MIT. This confirms those upstream license declarations, not that every local asset or every file in every vendor directory has been correctly mapped.

**Still required:** inspect full diffs for modified CLI/vendor files, identify the origin and license of every embedded atlas/image/SVG, inspect file-level Git history and contributor records, and confirm corresponding source plus notices in the actual release bundle. Release status remains BLOCKED.


## 8. Complete vendor-tree blob inventory — 2026-11-30

A recursive Git tree comparison was run between local Integration commit `f156f29eb6461ba63492f9de834f4cc494c461ce` and upstream `RMvdesi/obsidian-prism` main commit `98eea61664169d719918ceed71491f00a58cdece`. The comparison covered all 63 regular files under `vendor/` and compared Git blob SHA values, not filenames alone.

- **19/63 files (30.2%)** have a blob SHA identical to the same path in upstream main.
- **44/63 files (69.8%)** have no matching blob SHA anywhere in the inspected upstream main tree. These may be modified files, later additions, or locally authored modules. A non-match is not evidence of independent authorship and does not establish license status.
- The upstream branch can change; this is a snapshot of the exact commit above, not a timeless comparison.

### 8.1 Exact same-path blob matches (19)

- `vendor/clawd-mascot/octopath-stage-webgl.js`
- `vendor/clawd-mascot/tavern-atlas-data.js`
- `vendor/host-i18n/swarm-zh-CN.json`
- `vendor/periodic-picker/model-catalog.js`
- `vendor/pulse-dashboard/compat/platform.mjs`
- `vendor/pulse-dashboard/sidecars/panel/background-statistics.mjs`
- `vendor/pulse-dashboard/sidecars/panel/background-worker.mjs`
- `vendor/pulse-dashboard/sidecars/panel/collection-state.mjs`
- `vendor/pulse-dashboard/sidecars/panel/context.mjs`
- `vendor/pulse-dashboard/sidecars/panel/delegated-usage.mjs`
- `vendor/pulse-dashboard/sidecars/panel/delegation.mjs`
- `vendor/pulse-dashboard/sidecars/panel/disk-statistics.mjs`
- `vendor/pulse-dashboard/sidecars/panel/history.mjs`
- `vendor/pulse-dashboard/sidecars/panel/local-conversations.mjs`
- `vendor/pulse-dashboard/sidecars/panel/rate-quality.mjs`
- `vendor/pulse-dashboard/sidecars/panel/task-usage.mjs`
- `vendor/pulse-dashboard/sidecars/panel/trajectory-json.mjs`
- `vendor/pulse-dashboard/sidecars/panel/transcript.mjs`
- `vendor/sidebar-studio/live-host-adapter.mjs`

### 8.2 No exact blob match anywhere in inspected upstream tree (44)

- `vendor/effort-slider/slider-coexist.js`
- `vendor/effort-slider/upstream-client.js`
- `vendor/host-i18n/host-i18n-runtime.js`
- `vendor/host-i18n/reverse-patterns.js`
- `vendor/host-i18n/swarm-i18n-runtime.js`
- `vendor/host-i18n/zh-CN.json`
- `vendor/inline-diff/inline-diff-client.js`
- `vendor/omni-viewer/omni-client.js`
- `vendor/omni-viewer/omni-server.mjs`
- `vendor/omni-viewer/workbench-page.mjs`
- `vendor/periodic-picker/audio-fx.js`
- `vendor/periodic-picker/bento-ui.js`
- `vendor/periodic-picker/host-bridge.js`
- `vendor/periodic-picker/keyboard-3d-gl.js`
- `vendor/periodic-picker/oled-cyber-screen.js`
- `vendor/periodic-picker/pbr-grain-assets.js`
- `vendor/periodic-picker/periodic-picker.js`
- `vendor/prompt-suggester/suggester-client.js`
- `vendor/prompt-suggester/suggester-service.mjs`
- `vendor/prompt-suggester/suggester-settings-ui.js`
- `vendor/pulse-dashboard/compat/inline-widget.cjs`
- `vendor/pulse-dashboard/compat/runtime-ui.mjs`
- `vendor/pulse-dashboard/compat/usage-ui.cjs`
- `vendor/pulse-dashboard/inline-fallback.js`
- `vendor/pulse-dashboard/sidecars/panel/client.mjs`
- `vendor/pulse-dashboard/sidecars/panel/discovery.mjs`
- `vendor/pulse-dashboard/sidecars/panel/format.mjs`
- `vendor/pulse-dashboard/sidecars/panel/metrics.mjs`
- `vendor/pulse-dashboard/sidecars/panel/renderer-rpc-adapter.mjs`
- `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs`
- `vendor/pulse-dashboard/sidecars/panel/sdk.mjs`
- `vendor/pulse-dashboard/sidecars/panel/store.mjs`
- `vendor/pulse-dashboard/sidecars/panel/trajectory-reader.mjs`
- `vendor/pulse-dashboard/sidecars/panel/usage-disk-worker.mjs`
- `vendor/pulse-dashboard/sidecars/panel/usage.mjs`
- `vendor/sidebar-studio/sidebar-client.js`
- `vendor/sidebar-studio/sidebar-service.mjs`
- `vendor/sidebar-studio/state-machine.mjs`
- `vendor/thought-translator/thought-client.js`
- `vendor/thought-translator/thought-settings-ui.js`
- `vendor/thought-translator/translator-service.mjs`
- `vendor/wallpaper/wallpaper-client.js`
- `vendor/wallpaper/wallpaper-service.mjs`
- `vendor/wallpaper/wallpaper-settings-ui.js`

### 8.3 Provenance work still required

For every one of the 44 non-matching files, classify it using file-level history and source evidence as one of: (a) modified from a named upstream source, (b) independently authored by an identifiable contributor, or (c) unknown/unverified. Record source repository, immutable tag/commit, applicable license, copyright owner, modification date and corresponding-source location. For binary/image/font/atlas/SVG content, record asset-level source and redistribution permission separately. The current NOTICE mappings for pulse-dashboard, effort-slider and host-i18n are directory-level origin statements; they do not by themselves prove the lineage of every individual file or generated asset.

**Release status remains BLOCKED.** The 19 exact matches are source-lineage evidence only; neither those matches nor the 44 non-matches constitute legal clearance.


## 9. Upstream same-path history spot check — 2026-11-30

A second provenance check queried Git commit history for each of the 44 paths listed in §8.2 against the immutable upstream snapshot `RMvdesi/obsidian-prism@98eea61664169d719918ceed71491f00a58cdece` (the same upstream commit used by the §8 tree comparison).

### Result

- **43/44 paths** have at least one commit-history entry for the same path in the pinned upstream repository.
- **1/44 path** has no same-path history entry in that upstream snapshot: `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs`.
- The local repository history for `request-analytics.mjs` shows its first/only path commit as `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de` (2026-11-30, author record: TheerasakPing). This is evidence of local introduction, **not independent proof of original authorship** or absence of borrowed algorithms.

### Representative immutable upstream history references

| Vendor area | Same-path history result | Representative upstream commit(s) |
|---|---:|---|
| `effort-slider` | 2/2 | `7e6089c23313`, `6665ab6b2db4` |
| `host-i18n` | 4/4 | `f9d38654f12d`, `bd0c5ab47544` |
| `inline-diff` | 1/1 | `7902aa823775` |
| `omni-viewer` | 3/3 | `98eea6166416`, `14895f07661d` |
| `periodic-picker` | 7/7 | `57cc68232d6f`, `7a2415d2bce0`, `ebd84b4722db`, `8b0230640ca4`, `213935344a38`, `6665ab6b2db4` |
| `prompt-suggester` | 3/3 | `1414a50fbd0d`, `14895f07661d` |
| `pulse-dashboard` | 14/15 | `b8ef5a6d2c7a`, `2fff38f75adf`, `24203f68d0d1`, `0e7ceaf999b7`, `1d601c3a80e0`, `4531d6f43747` |
| `sidebar-studio` | 3/3 | `6665ab6b2db4`, `8329c4f10abb`, `14895f07661d` |
| `thought-translator` | 3/3 | `54aa25cb0061`, `8329c4f10abb` |
| `wallpaper` | 3/3 | `e0115147c80b` |

The `pulse-dashboard` exception is the request-analytics file named above. The counts are based on per-path Git history queries, not inferred from filenames.

### Interpretation and limitations

1. The 43 history hits establish **same-path upstream lineage evidence**. They do not prove that the local blob is byte-identical to the upstream version, identify the exact source commit from which the local snapshot was copied, or establish that every local modification is license-compliant.
2. The §8 blob comparison remains unchanged: 19/63 vendor files are exact same-path blob matches in the inspected tree; the 44 listed files do not have an exact blob match anywhere in that tree snapshot. A file can have upstream path history and still have no exact blob match because it was modified or because its local snapshot differs.
3. For each of the 43 files, the next required step is a content-level comparison against the correct upstream historical commit at or before the local import point, followed by a complete diff review and license/notice mapping.
4. For `request-analytics.mjs`, preserve the local commit and author metadata, inspect the full implementation history and design references, and document any borrowed algorithms or third-party material before classifying it as original.
5. This check does not address bundled image, SVG, atlas, or other asset rights. Those remain separate release blockers.

**Updated assessment:** the earlier description “44 files with no exact blob match” remains accurate for the §8 blob snapshot. New history evidence narrows the unresolved provenance question: 43 files have same-path upstream history, while one file has no same-path upstream history in the pinned snapshot. None of the 44 files is legally cleared by this check. Release remains **BLOCKED**.


## 10. Tracked visual-asset provenance spot check — 2026-11-30

A recursive tree comparison was run for the eight tracked image assets in the Integration tree against the same pinned upstream snapshot `RMvdesi/obsidian-prism@98eea61664169d719918ceed71491f00a58cdece`.

### Exact image-asset blob matches

All **8/8** tracked assets have the same Git blob SHA at the same path in the local Integration tree and the pinned upstream tree:

| Asset | Blob SHA | Result |
|---|---|---|
| `assets/logo.svg` | `ba86eaa6bcbb0da454bc8e26fd5ca268ddbae954` | Exact match |
| `assets/screenshots/chat-mode.webp` | `fe288775091f0caf5809c520b48c36afec5a3194` | Exact match |
| `assets/screenshots/companions.webp` | `1ce20920d1d0b7b73637de39016630817ee2d501` | Exact match |
| `assets/screenshots/hero-dark.webp` | `e4f9ea25d13ac9fe821f6ee4ba9d049ad25bf9fe` | Exact match |
| `assets/screenshots/hero-light.webp` | `ddec505351058186aded53a5a064618b440f7321` | Exact match |
| `assets/screenshots/optics.webp` | `d8c54fd0f5b86ca2e6c8c68b41a34104d6ce8f57` | Exact match |
| `assets/screenshots/palettes.webp` | `9e3c519a0384654f498ca268733696732cb15d93` | Exact match |
| `assets/screenshots/social-preview.png` | `45e85e4fb04d0ede2715c4d66ee06861cdda23f6` | Exact match |

The local file history attributes the logo to upstream commit `b2b810614cd3` and the screenshot set to `6843cc19f854`; the pinned upstream path histories show the logo at `c440287a94f1` and screenshot assets at `e6c590a77027`. These are source-lineage records, not proof of ownership or third-party permissions.

### Embedded visual assets requiring separate rights review

- `vendor/sidebar-studio/sidebar-client.js` contains inline constants explicitly labelled in its source as the **official Gemini color SVG** and **official Antigravity color SVG**. The Gemini SVG is embedded as a literal SVG string. Confirm Google brand asset usage rights, trademark/brand guidelines, attribution requirements and redistribution permission before release.
- `vendor/clawd-mascot/tavern-atlas-data.js` contains embedded `data:image/webp;base64,` atlas imagery and is an exact blob match to upstream. Its companion `vendor/clawd-mascot/octopath-stage-webgl.js` is also an exact upstream blob match. The source names “Octopath Traveler HD-2D”; confirm the artwork/atlas origin and redistribution rights, and avoid implying affiliation or endorsement by the game publisher.
- The eight tracked image assets being exact upstream copies establishes where these bytes came from in this repository lineage, but does not establish that every depicted logo, application UI element, brand mark or third-party visual may be redistributed in a downstream fork.

### Updated asset assessment

- Tracked image assets: **8/8 exact upstream blob matches**.
- Embedded Gemini / Antigravity SVGs: source identified by inline source comments; rights review still open.
- Embedded Octopath-style atlas: exact upstream source blob identified; underlying artwork rights still open.
- No release clearance is inferred from blob equality or commit authorship.

**Release remains BLOCKED** until asset-level permissions, attribution, trademark presentation and release-bundle notices are confirmed.


## 11. Content-level comparison pass A — 2026-11-30

### Method

Fetched the UTF-8 contents of the local Integration snapshot (`integration/upstream-v1.0.8-beta.3`) and the corresponding upstream file at the latest same-path history commit reachable from the pinned upstream snapshot `98eea61664169d719918ceed71491f00a58cdece`. For each pair, recorded Git blob IDs, line counts, and the number of identical leading and trailing lines before the first/last divergence.

**Important limitation:** the leading/trailing-line scan is a boundary diagnostic, not a full unified diff and not a count of all changed lines. It does not align identical blocks that occur in the middle of files. Therefore it must not be interpreted as a patch-size estimate, a code-origin conclusion, or a license decision. It is useful for prioritizing full semantic diffs.

### Files fetched and compared (43)

| Path | Local lines | Upstream lines | Identical prefix | Identical suffix | Upstream path commit |
|---|---:|---:|---:|---:|---|
| `vendor/effort-slider/slider-coexist.js` | 400 | 427 | 42 | 188 | `7e6089c23313` |
| `vendor/effort-slider/upstream-client.js` | 2526 | 2506 | 1 | 17 | `6665ab6b2db4` |
| `vendor/host-i18n/host-i18n-runtime.js` | 4060 | 3070 | 1 | 1 | `f9d38654f12d` |
| `vendor/host-i18n/reverse-patterns.js` | 529 | 632 | 46 | 3 | `bd0c5ab47544` |
| `vendor/host-i18n/swarm-i18n-runtime.js` | 1117 | 965 | 25 | 2 | `8b9f13fdec44` |
| `vendor/host-i18n/zh-CN.json` | 2 | 2 | 0 | 1 | `bd0c5ab47544` |
| `vendor/omni-viewer/omni-server.mjs` | 1396 | 1410 | 0 | 306 | `98eea6166416` |
| `vendor/omni-viewer/workbench-page.mjs` | 2935 | 2864 | 0 | 73 | `14895f07661d` |
| `vendor/inline-diff/inline-diff-client.js` | 1460 | 644 | 0 | 1 | `7902aa823775` |
| `vendor/omni-viewer/omni-client.js` | 3240 | 2994 | 0 | 64 | `98eea6166416` |
| `vendor/periodic-picker/audio-fx.js` | 715 | 722 | 62 | 638 | `57cc68232d6f` |
| `vendor/periodic-picker/bento-ui.js` | 3138 | 2935 | 0 | 2210 | `7a2415d2bce0` |
| `vendor/periodic-picker/host-bridge.js` | 1761 | 1752 | 1189 | 526 | `ebd84b4722db` |
| `vendor/periodic-picker/keyboard-3d-gl.js` | 12818 | 12520 | 243 | 37 | `8b0230640ca4` |
| `vendor/periodic-picker/oled-cyber-screen.js` | 3174 | 3077 | 1 | 2185 | `213935344a38` |
| `vendor/periodic-picker/pbr-grain-assets.js` | 138 | 135 | 15 | 12 | `213935344a38` |
| `vendor/periodic-picker/periodic-picker.js` | 6931 | 6269 | 0 | 3 | `6665ab6b2db4` |
| `vendor/prompt-suggester/suggester-client.js` | 1409 | 1327 | 0 | 124 | `1414a50fbd0d` |
| `vendor/prompt-suggester/suggester-service.mjs` | 1006 | 1004 | 0 | 617 | `14895f07661d` |
| `vendor/prompt-suggester/suggester-settings-ui.js` | 1077 | 1008 | 0 | 56 | `14895f07661d` |
| `vendor/pulse-dashboard/compat/inline-widget.cjs` | 1547 | 1545 | 19 | 1524 | `b8ef5a6d2c7a` (parent `50712e017489`) |
| `vendor/pulse-dashboard/compat/runtime-ui.mjs` | 367 | 367 | 367 | 0 | `b8ef5a6d2c7a` (parent `50712e017489`) |
| `vendor/pulse-dashboard/compat/usage-ui.cjs` | 434 | 400 | 29 | 140 | `b8ef5a6d2c7a` (parent `50712e017489`) |
| `vendor/pulse-dashboard/inline-fallback.js` | 1319 | 868 | 0 | 2 | `c292d1b48ba5` |
| `vendor/pulse-dashboard/sidecars/panel/client.mjs` | 710 | 796 | 10 | 17 | `2fff38f75adf` |
| `vendor/pulse-dashboard/sidecars/panel/discovery.mjs` | 468 | 391 | 2 | 64 | `24203f68d0d1` |
| `vendor/pulse-dashboard/sidecars/panel/format.mjs` | 30 | 30 | 30 | 0 | `b8ef5a6d2c7a` (parent `50712e017489`) |
| `vendor/pulse-dashboard/sidecars/panel/metrics.mjs` | 593 | 600 | 289 | 295 | `0e7ceaf999b7` |
| `vendor/pulse-dashboard/sidecars/panel/renderer-rpc-adapter.mjs` | 1495 | 1450 | 4 | 2 | `1d601c3a80e0` |
| `vendor/pulse-dashboard/sidecars/panel/sdk.mjs` | 135 | 135 | 135 | 0 | `b8ef5a6d2c7a` (parent `50712e017489`) |
| `vendor/pulse-dashboard/sidecars/panel/store.mjs` | 575 | 600 | 402 | 18 | `1d601c3a80e0` |
| `vendor/pulse-dashboard/sidecars/panel/trajectory-reader.mjs` | 150 | 156 | 16 | 71 | `0e7ceaf999b7` |
| `vendor/pulse-dashboard/sidecars/panel/usage-disk-worker.mjs` | 116 | 114 | 9 | 4 | `4531d6f43747` |
| `vendor/pulse-dashboard/sidecars/panel/usage.mjs` | 836 | 806 | 8 | 401 | `4531d6f43747` |
| `vendor/sidebar-studio/sidebar-client.js` | 5601 | 5524 | 0 | 87 | `6665ab6b2db4` |
| `vendor/sidebar-studio/sidebar-service.mjs` | 4294 | 4240 | 12 | 53 | `8329c4f10abb` |
| `vendor/sidebar-studio/state-machine.mjs` | 2806 | 2893 | 0 | 2527 | `14895f07661d` |
| `vendor/thought-translator/thought-client.js` | 4314 | 3874 | 0 | 0 | `54aa25cb0061` |
| `vendor/thought-translator/thought-settings-ui.js` | 2224 | 1816 | 0 | 2 | `54aa25cb0061` |
| `vendor/thought-translator/translator-service.mjs` | 4453 | 4357 | 18 | 307 | `8329c4f10abb` |
| `vendor/wallpaper/wallpaper-client.js` | 855 | 623 | 0 | 41 | `e0115147c80b` |
| `vendor/wallpaper/wallpaper-service.mjs` | 1796 | 1717 | 0 | 366 | `e0115147c80b` |
| `vendor/wallpaper/wallpaper-settings-ui.js` | 653 | 365 | 0 | 2 | `e0115147c80b` |

### Remaining content fetch gap

One path remains without a content-level upstream comparison:

- `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs`: no same-path history entry exists in the pinned upstream history query, and the path is absent from the pinned upstream tree. Local history shows its introduction in commit `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de`. This is not proof of original authorship; review its complete local history, source references, and implementation independently.

Five Pulse Dashboard paths (`compat/inline-widget.cjs`, `compat/runtime-ui.mjs`, `compat/usage-ui.cjs`, `sidecars/panel/format.mjs`, and `sidecars/panel/sdk.mjs`) were removed by upstream commit `b8ef5a6d2c7a1bc9ab6d5a673a45ba68f4b45808`. The contents were therefore compared against its parent `50712e0174890f77da9a673dfa0a0195eed61473`, the immediately preceding upstream snapshot where those paths existed. This resolved the earlier Contents API 404 rather than treating the paths as unknown.

Three of those five files (`runtime-ui.mjs`, `format.mjs`, and `sdk.mjs`) are exact local/upstream blob matches at that parent commit. `inline-widget.cjs` has a small boundary divergence (19 leading and 1,524 trailing identical lines); `usage-ui.cjs` has a larger divergence (29 leading and 140 trailing identical lines). Full semantic review remains required.

### Triage

The boundary scan shows both small and very large divergence regions. Examples with substantial shared leading/trailing sections include `periodic-picker/audio-fx.js`, `periodic-picker/host-bridge.js`, `pulse-dashboard/sidecars/panel/metrics.mjs`, `store.mjs`, and `sidebar-studio/state-machine.mjs`. Other files have little or no identical boundary text and need priority semantic review, including `host-i18n/host-i18n-runtime.js`, `periodic-picker/periodic-picker.js`, `thought-translator/thought-client.js`, and `wallpaper/wallpaper-settings-ui.js`.

### Required next steps

1. The 43 history-backed paths have content-level upstream comparisons. One path, `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs`, has no same-path history and no corresponding file in the pinned upstream tree; review its local source history and authorship independently rather than treating it as an upstream fetch gap.
2. Complete full semantic diffs for the remaining 38 of 43 history-backed files against the correct upstream revision, not merely the latest same-path commit if a later commit is not the actual import source. Focused full line-level semantic reviews are now recorded for `periodic-picker/audio-fx.js`, `periodic-picker/host-bridge.js`, `pulse-dashboard/sidecars/panel/metrics.mjs`, and `pulse-dashboard/sidecars/panel/store.mjs` (§§14–15), with the inline-widget helper reviewed separately in §13.
3. Review each diff for functional changes, copied code, notices, license headers, and attribution.
4. Review the no-history `request-analytics.mjs` independently for design/source references and author evidence.
5. Keep asset and license release gates blocked until complete review and notice verification.

**Assessment:** this is a content-level comparison pass for 34/44 files, not a completed provenance clearance. All 44 remain legally uncleared; Release remains **BLOCKED**.


## 12. Root license / notice consistency review — 2026-11-30

### Files inspected

- Root `LICENSE`: GNU General Public License version 3.
- Root `NOTICE`: project-specific downstream attribution and redistribution conditions.
- Root `THIRD_PARTY_NOTICES.md`: upstream project credits and preserved MIT license text, plus a separate GPL-3.0-only component entry for `Andrew-liu/antigravity-prism-viewer`.

### Material inconsistency requiring correction

The root `NOTICE` states that modified or derivative distributions MUST remain GPL-3.0 and be made publicly accessible “at no charge.” GPLv3 permits conveying copies for a fee and permits charging any price or no price for copies; its conditions concern license compliance, source availability, notices, and other terms, not a blanket prohibition on charging.

**Finding:** the “at no charge” statement is not an accurate statement of a GPLv3 requirement and appears to impose an additional restriction inconsistent with GPLv3 permissions. Do not use this sentence as a legal summary or distribution condition without correction and qualified legal review. This audit does not edit the root legal files because changing legal terms requires maintainer/legal approval.

### Other wording that requires legal review

1. `NOTICE` describes attribution and modification-marking requirements as obligations under GPLv3 Sections 5 and 7. Verify that each additional condition is validly framed under Section 7 and does not impose a further restriction prohibited by the GPL.
2. `NOTICE` says visible attribution must be preserved in interactive settings/About UI. Confirm the exact source license obligations and the implementation location that satisfies them.
3. `THIRD_PARTY_NOTICES.md` says original notices and permission statements are preserved in full. Verify this claim against each listed upstream repository's actual license file and the shipped bundle, including the separately GPL-licensed CLI source.
4. The current notices list five MIT-origin projects and one GPL CLI source. Map every vendor directory and every embedded asset to a source/license entry or explicitly document that it is an original project module. Do not assume that a `vendor/` path alone proves third-party origin or license.

### Required action before release

- Have the maintainer and/or qualified counsel correct the “at no charge” wording and validate all additional NOTICE conditions.
- Build a per-directory/per-file source and license matrix, with exact upstream repository, revision, license file, copyright notice, modification status, and bundle destination.
- Verify that the release archive contains the full GPL license, required upstream notices, corresponding source and any required license text for each included component.
- Confirm interactive legal attribution placement in the actual application UI; this remains a Mac/runtime acceptance task.

**Assessment:** root GPL-3.0 text is present, but NOTICE accuracy and component-level attribution coverage are not yet verified. License/notice gate remains **BLOCKED**.


## 13. Pulse Dashboard semantic review — focused findings

### 13.1 Inline widget markup helper divergence

Compared `vendor/pulse-dashboard/compat/inline-widget.cjs` against upstream parent commit `50712e0174890f77da9a673dfa0a0195eed61473`:

- The local file is 1,547 lines; upstream parent is 1,545 lines.
- The focused diff shows the local helper assigns `element.innerHTML = markup` when the host surface does not provide `setMarkup`.
- The upstream parent implementation parses the markup with `new DOMParser().parseFromString(markup, 'text/html')` and inserts the parsed head/body child nodes using `replaceChildren`.
- The local file also removes an upstream comment explaining that host-specific discovery stays outside the shared widget and that the IDE must not inherit the desktop conversation fallback.

**Finding:** the local markup helper diverges from the safer upstream implementation pattern by retaining a direct `innerHTML` assignment. Current call sites inspected pass mostly static template markup, with a theme-generated CSS fragment also interpolated. This is a security-hardening concern, not proof of an exploitable XSS vulnerability. Review all interpolated values and align with the upstream DOMParser/replaceChildren implementation where behavior permits. A targeted regression test should guard against reintroducing the direct sink.

### 13.2 Request Log feature is a local functional addition

The local `vendor/pulse-dashboard/compat/usage-ui.cjs` adds a Request Log tab, search/filter controls, bounded pagination, cache anomaly labels, and Thai strings. These elements are absent from the compared upstream parent version. This is an intentional-looking feature divergence that needs its own functional and privacy acceptance review.

Static source inspection of `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs`, `usage.mjs`, and `test/request-analytics.test.mjs` found the following safeguards:

- The analytics module accepts projected usage rows containing hashed request/conversation identifiers, timestamps, model labels, and numeric token/cache counters; it does not accept prompt or response text fields.
- The request log is capped at 500 rows and analysis at 5,000 rows.
- The public request-log projection omits the conversation hash and returns bounded model/token metadata plus optional heuristic anomaly labels.
- `usage.mjs` constructs a one-way hash for the request identity and conversation ID before building the projected row; the source comment states that the local usage ledger does not store prompts, credentials, or raw request IDs.
- `test/request-analytics.test.mjs` includes checks for bounded/newest-first output, omission of conversation hashes and prompt fields, hashed conversation IDs, removal of raw provider response IDs, and parity between JSON and SQLite summaries.

**Limitations:** this is source/test inspection, not an executed test run or runtime disk-forensics result. The tests are evidence of intended safeguards, not proof that every ingestion path or legacy file is free of sensitive content. Keep a runtime privacy smoke test and a review of all persisted record schemas in the release checklist.

### 13.3 Request analytics source status

`vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs` has no same-path history in the pinned upstream snapshot and is absent from the upstream tree. The local introduction commit `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de` adds both this module and `test/request-analytics.test.mjs`. The test coverage is useful evidence, but local commit authorship metadata alone does not establish original authorship. Retain the attribution and provenance investigation as open until source references and implementation ownership are documented.

**Assessment:** the Pulse Dashboard comparison identified one markup-hardening divergence and one substantial local feature addition with explicit privacy tests. Neither finding is a release clearance. The markup helper should be hardened and regression-tested; request-log privacy requires runtime verification. Release remains **BLOCKED**.


### Local-vs-upstream notice comparison

- Root `LICENSE` is an **exact blob match** to the pinned upstream license (`a0ca524c012903661255db341107ab0cc8230cad`). The Thai Edition did not alter the GPLv3 license text.
- Root `NOTICE` differs from the pinned upstream file (local blob `6152aaee332cbda6b86215e7658696df96e9dd27`; upstream blob `3088df7e9a793fafb39d8595d89b294e88f6f89c`), but the specific “at no charge” sentence appears in both versions with the same wording. This is an **inherited upstream wording issue**, not a change introduced by this Thai Edition work.
- Root `THIRD_PARTY_NOTICES.md` differs from upstream (local blob `2e48097be38109fc040481cb23f7fd90f64e3139`; upstream blob `f3fa1233d822c15c4aa455d84a4c2f715647dbb9`). The added and revised component credits still require a complete mapping against the actual release bundle.

The legal wording issue remains a blocker for this derivative because it is retained in the current root notice. Escalate it to the upstream maintainer and obtain qualified legal review; do not silently rewrite upstream legal terms in this audit branch.


## 14. Periodic Picker semantic diff pass B — focused review

A full line-level comparison (not the §11 prefix/suffix boundary scan) was run for two history-backed files against the exact upstream revisions listed in §11.

### 14.1 `vendor/periodic-picker/audio-fx.js`

Compared local Integration file (715 lines) with upstream commit `57cc68232d6f` (722 lines).

- 709 lines are identical; the diff is concentrated in the `isReducedMotion(doc, root)` resolver.
- Upstream resolves a fallback runtime root (`root || window`), checks the optional host hook `__agPrismReducedMotion(doc, root)`, and honors `data-ag-cs-ignore-rm="1"` before consulting `matchMedia('(prefers-reduced-motion: reduce)')`.
- The local version checks the explicit `data-ag-cs-motion="off"` override and then `matchMedia`, but does not retain the upstream host hook or the ignore-reduced-motion attribute behavior.
- The inspected Periodic Picker test file has a `matchMedia` stub, but no targeted assertion was found for either removed host integration branch.

**Semantic assessment:** this is a real behavior divergence, not formatting-only. It may be an intentional Thai Edition motion-policy decision, but the intended precedence between the app-level motion setting, host reduced-motion policy, and OS preference is not documented by the source diff alone. Add explicit tests for the desired precedence and document why the two upstream integration hooks are retained or intentionally omitted. Do not silently restore either branch without checking the product's motion settings contract.

### 14.2 `vendor/periodic-picker/host-bridge.js`

Compared local Integration file (1,761 lines) with upstream commit `ebd84b4722db` (1,752 lines).

- 1,743 lines are identical. All substantive differences found in this focused diff are within `isModelTriggerLocked(triggerBtn, doc)`; the other changes in the hunk are formatting/line-wrapping.
- Upstream combines the model trigger's `aria-label` and `title` into a hint, recognizes the existing “cannot be changed while running” message, and explicitly returns unlocked for hints matching `/btw`, `messages sent after this turn`, or `下一轮`.
- The local implementation checks only `aria-label` for the running lock and does not include the title-based hint or the explicit “after this turn” unlock exception.
- Existing local lock tests cover native `disabled`, `aria-disabled`, and `data-disabled` states, but the inspected tests do not cover title-only hints or the “after this turn” exception.

**Semantic assessment:** the local behavior can differ when the host communicates lock state through a title tooltip or describes a future-turn model change. Whether this is a regression depends on the actual Antigravity host DOM and the intended lock semantics. Add focused tests for title-only running hints, aria-label/title precedence, “messages sent after this turn” and Chinese equivalent, plus the input-cancel-button fallback. Validate against a real host build before changing behavior.

### Pass B conclusion

These two files demonstrate why line-boundary similarity is insufficient: small diffs can change runtime behavior. The findings are recorded as review items, not as proven defects or license conclusions. The source files were not modified in this audit pass. Continue full semantic review of the remaining history-backed files, prioritizing large/low-boundary-similarity files and all runtime/security-sensitive modules. Provenance and legal release gates remain **BLOCKED**.


## 15. Pulse Dashboard semantic diff pass C — metrics and session-store behavior

A full line-level comparison was run for two more history-backed files against the exact upstream revisions recorded in §11.

### 15.1 `vendor/pulse-dashboard/sidecars/panel/metrics.mjs`

Compared local Integration file (593 lines) with upstream commit `0e7ceaf999b7` (600 lines).

- 590 lines are identical.
- Upstream introduces a `cwuSharpDrop` heuristic: when a prior cached-window-usage value is at least 20,000 tokens, the current value drops below 65% of that value, and the absolute drop is at least 10,000 tokens, the metrics logic treats the change as a compaction signal.
- The local version does not include this heuristic and therefore has fewer signals for recognizing a sharp context-window usage drop when the normal compaction markers are absent.
- Existing Request Analytics tests cover explicit compaction markers and cache anomaly summaries, but the inspected tests do not directly exercise this metrics-layer sharp-drop heuristic.

**Semantic assessment:** likely a compaction-detection behavior difference. It may change whether the UI reports context usage as compacted after a large cache-window reset. Add positive/negative boundary tests for the 20,000-token floor, 65% ratio and 10,000-token absolute drop; verify against real Antigravity usage snapshots before adopting the upstream rule.

### 15.2 `vendor/pulse-dashboard/sidecars/panel/store.mjs`

Compared local Integration file (575 lines) with upstream commit `1d601c3a80e0` (600 lines).

- 563 lines are identical.
- The upstream implementation adds a `freshContext` option to `session()` and `snapshot()`, including pending-request coordination so a fresh-context request does not silently reuse an incompatible in-flight request.
- Upstream passes the fresh-context intent through to the trajectory reader and applies the appropriate cooldown behavior.
- Upstream also adds incremental trajectory reads using `lastStepCount` and `lastStepSig`, and recognizes an `unchanged` response to avoid reprocessing and rewriting an unchanged session.
- The local version does not contain these branches. The inspected local tests include a general offline unchanged-steps write guard, but no direct assertions for the upstream `freshContext` request path or the incremental `unchanged` response contract.

**Semantic assessment:** these are functional differences in data freshness, trajectory-read cost and persistence behavior. They are not automatically defects in the Thai Edition; confirm whether the current UI exposes or requires a fresh-context action, and whether the local reader protocol supports the upstream incremental request shape. Add contract tests before cherry-picking or reimplementing.

### Pass C conclusion

The semantic diff identifies three categories of behavior divergence across Pulse Dashboard and Periodic Picker: reduced-motion precedence, model-trigger lock hints, and context/trajectory freshness or compaction detection. These findings should be resolved against the actual Antigravity host contract and the Thai Edition's product requirements, not by blindly copying upstream. No vendor source was modified in this pass. All findings remain review items; provenance, runtime privacy, asset and legal gates remain **BLOCKED**.


## 16. Semantic diff pass D — high-divergence host, picker, translator and wallpaper modules

This pass compared the current Integration snapshots with the exact same-path upstream history commits recorded in §11. Full line-level LCS alignment was used to locate shared blocks; line counts and LCS matches are diagnostics only, not a measure of authorship or legal status. The source files were not modified.

### 16.1 `vendor/host-i18n/host-i18n-runtime.js`

Compared local Integration (4,060 lines) with upstream `f9d38654f12d` (3,070 lines).

- The files share only 16 exact lines under the line-level alignment. This is a major rearchitecture; the raw match count must not be interpreted as “only 16 lines of upstream code” because refactoring, renaming and formatting can defeat line alignment.
- The local runtime explicitly describes four-layer external-localization yielding, a delayed recheck/conflict circuit breaker, reversible `destroy()` using WeakMap snapshots, and Prism-owned UI isolation. The source includes dedicated rollback routines and an `off`-mode sidebar-chrome restoration path.
- The compared upstream runtime has a different detection/scan structure, including model-panel and step-path isolation helpers, Chrome-control matching, performance-mode scheduling and a different mutation/rollback pipeline.
- Local `test/host-i18n.test.mjs` contains targeted tests for lossless `destroy()`, ping-pong conflict breaking, yielded/off state and dynamic attribute restoration. This is useful local evidence, but it does not establish parity with upstream or prove the four-layer behavior against a real Antigravity host.

**Semantic assessment:** treat this as a substantial fork/rearchitecture rather than a small patch. Preserve a function-level design map and identify which upstream MIT dictionary/DOM-localization material remains in the implementation. Require tests for every host ownership boundary, mode transition, rollback conflict and external-localization layer, plus real-host validation. The MIT attribution currently present in the file header is relevant evidence but is not a substitute for a complete source and notice review.

### 16.2 `vendor/periodic-picker/periodic-picker.js`

Compared local Integration (6,931 lines) with upstream `6665ab6b2db4` (6,269 lines).

- The line-level alignment matched 5,557 lines. The local file is a heavily expanded controller/orchestrator shell and resolves seven sibling modules.
- The upstream revision includes optional integration points for `__agPeriodicOrchLiveBadge` and `__agPeriodicI18n9Loc`; these identifiers and the associated resolver paths are absent from the local file.
- The upstream controller also contains named helpers for live orchestrator badge resolution, ultra-performance cache reset, standby-renderer disposal/reclaim and drawer-transition cleanup. Those exact helpers are absent from the local controller. The local version has its own lifecycle/cache-release implementation, so absence of the same helper names does not alone prove missing functionality.
- Local `test/periodic-picker.test.mjs` has extensive lifecycle and teardown coverage, including timers, rAF, observers, listeners and cache release. The inspected test file does not explicitly cover the two upstream optional integration contracts above.

**Semantic assessment:** validate whether live orchestrator badge and 9-locale localization integrations are intentionally excluded or have been replaced elsewhere in the modular sibling architecture. Add contract tests for the intended fallback when those optional modules are unavailable, and compare controller-level cleanup behavior under repeated open/close/destroy cycles. Do not copy upstream helpers without reconciling ownership with the local sibling modules.

### 16.3 `vendor/thought-translator/thought-client.js`

Compared local Integration (4,314 lines) with upstream `54aa25cb0061` (3,874 lines).

- The local file has additional failure-message and trigger-badge helper functions and a local container-collection helper.
- The upstream revision explicitly maps the `mt_ratelimit` reason to dedicated error and badge text indices (23 and 24). The local `ERR_REASON_IDX` and `BADGE_REASON_IDX` maps include proxy, ratelimit, auth, timeout, offline and generic, but do not include `mt_ratelimit`.
- The upstream revision also contains a set of named failure-cooldown, panel-retry and scan-slicing helpers that are not present under those names in the local source. The local client may implement equivalent logic under different names; a name-only comparison is not sufficient to conclude those behaviors are absent.
- The inspected local translator test file did not contain a direct `mt_ratelimit` assertion.

**Semantic assessment:** this is a concrete error-classification divergence. Confirm whether the local service/host can emit `mt_ratelimit`; if yes, add a regression test that verifies both the visible error and trigger badge, and map it to an intentional localized message. Also trace the upstream cooldown/retry/scan-slicing behavior to local equivalents before deciding whether any scheduling safeguards were lost.

### 16.4 `vendor/wallpaper/wallpaper-settings-ui.js`

Compared local Integration (653 lines) with upstream `e0115147c80b` (365 lines).

- The local UI has a substantially expanded five-locale settings/runtime presentation and explicit handle teardown. The local `destroy()` unsubscribes, removes the card and clears the slot handle.
- The upstream revision exposes a conversation-area overlay control (`convOverlay`), computes a theme-dependent default through `isLightTheme()` / `defaultConvOverlay()`, and binds that control into the UI state. The local settings UI contains no `convOverlay` control or binding, although its state still carries `convOverlay: null`.
- The local wallpaper test suite has broad client, security and teardown coverage; the inspected tests did not contain a direct assertion for the upstream conversation-overlay setting.

**Semantic assessment:** confirm whether conversation-area overlay control was intentionally removed from the Thai Edition UI or whether this is an incomplete migration. If intentionally removed, remove or document the unused state contract and ensure the wallpaper client applies a safe default. If retained as a requirement, add a localized control and persistence/render tests, including light/dark theme defaults.

### Pass D conclusion

This pass identifies one conditional error-classification gap (`mt_ratelimit`), one removed wallpaper UI capability (`convOverlay`), two optional Periodic Picker integrations that need explicit product-contract decisions, and a major Host I18n rearchitecture requiring stronger provenance mapping. These are engineering review findings, not proof of defects or license compliance. No vendor source was changed. The remaining semantic review count was 34 of 43 history-backed files at the end of Pass D; Pass E adds four reviewed files, leaving 30 of 43 (13 reviewed). Provenance, embedded-asset rights, legal review and runtime privacy gates remain **BLOCKED**.


## 17. Content-level semantic diff pass E — 2026-12-01

This pass reviewed four additional history-backed files against the exact upstream path commits recorded in §11. These are engineering behavior/provenance findings, not legal conclusions. No vendor source was changed.

### 17.1 `vendor/inline-diff/inline-diff-client.js`

Compared local Integration (1,460 lines; blob `d390c155f30f5c86237a048edc5b994df9fee7ac`) with upstream `7902aa823775` (644 lines; blob `8140020942f0208a64c906ae2ef62d02f599227c`).

- Local has a smaller client-side payload path: JSON `lines`, `unified`, or `oldText/newText`, plus a narrower React-fiber `fileDiff` walk. Upstream additionally supports pair/chunk extraction from nested payloads, bounded recursive React-prop scanning, the optional `__agPrismResolveInlineDiff` resolver, explicit created-file state, and write-preview lines.
- The local `buildPairDiffLines()` finds common prefix/suffix and emits the entire changed old block followed by the entire changed new block. Upstream uses a bounded LCS alignment when the changed region is within its work cap, preserving interleaved context/add/delete ordering. For multiple edits inside one changed region, local output can therefore be less faithful to the actual line alignment.
- Local parser limits are 128 KiB and 160 rendered lines; upstream limits are 192 KiB and up to 1,200 lines before UI-specific focusing/windowing. This is a meaningful product/performance trade-off, not automatically a defect.
- Existing daemon RPC tests exercise real temporary-Git modified/staged/untracked/binary/path-security cases and bounded output. The Channel 6 client test checks compilation, mount/teardown and source hygiene, but the inspected client tests do not directly assert LCS alignment, nested React payload extraction, created-file previews, or the optional resolver contract.

**Semantic assessment:** add focused client tests for two separated edits, nested payload/chunk extraction, created-file rendering and the intended line/byte limits. Decide whether the Thai Edition intentionally uses the simpler extraction/windowing contract; do not import the upstream recursive scanner without reviewing its traversal bounds and data exposure.

### 17.2 `vendor/omni-viewer/omni-client.js`

Compared local Integration (3,240 lines; blob `3422a655f6fa6bdb4cebec3934748a812738ed83`) with upstream `98eea6166416` (2,994 lines; blob `393cb0c28cf02025fd03ebefcdea1a93a274a501`).

- The local context menu appends directly to `document.body` (or `documentElement`). Upstream prefers a Prism-owned overlay portal and sets explicit `pointerEvents` / `contain` styles before placement. This may affect stacking, clipping and hit-testing when Antigravity overlays or transformed ancestors are present.
- The local runtime always installs its own MutationObserver and scans each mutation directly. Upstream first attempts to subscribe to the shared `__agDomBus` at low priority, uses a filtered attribute observer, and batches ignored-node / Aux-pane ancestry checks per mutation batch. The local implementation retains the same broad DOM mutation responsibilities but drops this host-wide coordination and batching path.
- Existing `test/omni-client.test.mjs` covers native browser-tab routing, CSS Highlights and fallback linkification, Aux-pane preview/switching, mutation-driven scanning and teardown. The inspected tests do not directly exercise shared DOM-bus subscription or overlay-portal stacking behavior.

**Semantic assessment:** validate menu stacking/click-through behavior and shared-observer coexistence in the real Antigravity host before deciding whether these upstream integration hooks are required. Add deterministic tests for portal fallback and DOM-bus subscription/disposal if the contracts are retained.

### 17.3 `vendor/sidebar-studio/state-machine.mjs`

Compared local Integration (2,806 lines; blob `3181d6230690d583030ee39cf66f8a6fa1776b43`) with upstream `14895f07661d` (2,893 lines; blob `6bff6c721f2ab795136bee160d3cf70e634c3b6f`).

- The project-permission isolation function `applyProjectPermissionIsolation()` is identical to the upstream revision after whitespace normalization (8,214 normalized characters); this pass found no new divergence in that security-sensitive function.
- Greeting pools are intentionally narrowed from upstream's Chinese/English/Japanese/Korean/Spanish/French/German set plus the separately imported Turkish pool to five local pools: `zh-CN`, `zh-TW`, `yue`, `en`, and `ja`.
- The local normalizer does not recognize `th-TH`; it falls back to `zh-CN`. The current test checks `zh-HK`, `zh-yue`, `en-US` and `ja-JP`, but does not assert Thai greeting selection. Thus a Thai-language UI can receive a Chinese greeting unless another caller overrides the greeting language or the product intentionally uses a separate language source.

**Semantic assessment:** decide whether greeting language should follow the selected UI locale. For this Thai-first edition, add a Thai pool and `th-TH` normalization if that is the intended UX, and test that Thai never silently falls back to Chinese. Keep the permission-isolation parity finding as positive source evidence only; it is not a substitute for the existing runtime host tests.

### 17.4 `vendor/pulse-dashboard/sidecars/panel/renderer-rpc-adapter.mjs`

Compared local Integration (1,495 lines; blob `a91f0f68f4d83834407f8cf8d060c5834a0aecd5`) with upstream `1d601c3a80e0` (1,450 lines; blob `19c3efec6722c5153a7801da13375c80eb3359a9`).

- Upstream's parameter builder supports bounded `lastStepCount` and `lastStepSig` values for `GetCascadeTrajectory`, enabling the reader's incremental/unchanged trajectory protocol. The local parameter builder forwards only the cascade ID for this method; the incremental fields are not accepted or serialized.
- Upstream separates parameter construction from a reusable, version-hashed `__agPrismRendererRpc` dispatcher and provides a lightweight call expression. Local embeds the full async dispatcher in each generated expression. This is a material execution-size / repeated-evaluation difference; whether it is a runtime bottleneck needs measurement.
- The allowlisted methods and read-only projection boundary remain present locally. The inspected repository test tree did not contain a dedicated renderer-RPC-adapter test file, so direct parameter-boundary, dispatcher-cache and generated-expression behavior coverage was not established in this pass.

**Semantic assessment:** treat incremental trajectory support as an optional protocol capability that must be implemented together with the store/trajectory-reader caller; do not pass unsupported fields in isolation. Add adapter-level tests for GUID validation, `lastStepCount` / `lastStepSig` bounds, generated-expression execution, dispatcher version invalidation, and prompt/text exclusion before enabling the incremental path.

### Pass E conclusion

Four more files have now received semantic review: Inline Diff payload/alignment and windowing, Omni Viewer host overlay/DOM-bus integration, Sidebar Studio greeting locale coverage (with permission isolation confirmed identical), and Pulse Dashboard incremental RPC / dispatcher behavior. The cumulative semantic review was **13/43 history-backed files** at the end of Pass E, leaving 30/43 at that point. This is not vendor provenance or license clearance. No vendor source changed. Embedded asset rights, independent authorship review for `request-analytics.mjs`, legal/NOTICE review, runtime privacy verification and Mac/Antigravity host QA remain **BLOCKED**.


## 18. Content-level semantic diff pass F — 2026-12-01

This pass reviewed four additional history-backed files against the exact upstream path commits recorded in §11. Findings distinguish deliberate Thai Edition adaptations from unresolved product/host contracts. No vendor source was changed.

### 18.1 `vendor/omni-viewer/omni-server.mjs`

Compared local Integration (1,396 lines; blob `11b23331d719b4179b75c981e019850ddb1db23a`) with upstream `98eea6166416` (1,410 lines; blob `89d049ed7ea6c571679b0fef5d7705f4348cc109`).

- Local pins `OMNI_VERSION` to `1.0.8-beta.3`; upstream derives the version from the package manifest with a fallback to `1.0.9-beta.1`. The local pin is consistent with the repository's declared upstream base version and avoids silently reporting a newer upstream version.
- Local viewer locale list is `zh-CN`, `zh-TW`, `yue`, `en`, `ja`, `ko`, `es`, `fr`, `de`, and `th-TH`; upstream includes Turkish instead of Cantonese and Thai. This is an intentional locale-scope adaptation supported by the current OmniServer test's ten-locale loop.
- Existing server tests cover loopback binding, token authentication, bounded reads, Range streaming, sensitive-file rejection, UNC blocking, symlink escapes, origin/CSP policy, and the ten supported locales. These are strong automated checks, but they do not replace a real Antigravity host run.

**Semantic assessment:** no new security defect was established in this comparison. Preserve the explicit version pin and Thai/Cantonese locale additions, and keep real-host HTTP/overlay integration in the release QA gate.

### 18.2 `vendor/omni-viewer/workbench-page.mjs`

Compared local Integration (2,935 lines; blob `120e823c691c8577b0492978e055b57e66428007`) with upstream `14895f07661d` (2,864 lines; blob `a46e08941a35912160cc44418f3b1acb7f1a2ef4`).

- Upstream imports a separate Turkish translation module. Local replaces that import with an explicit `THAI_WORKBENCH_I18N` dictionary and a ten-locale index that includes `th-TH`; the render path applies Thai strings directly when `state.lang === 'th-TH'`.
- The local implementation keeps the self-contained/no-CDN workbench and the safe SVG DOM construction/sanitization helpers. The added Thai override is a product localization adaptation, not a source-parity regression.
- The inspected workbench tests cover server rendering and core workbench behavior; OmniServer tests exercise the ten locale options. A dedicated assertion that representative Thai labels are actually rendered was not identified in the inspected tests.

**Semantic assessment:** retain the Thai override and add a small rendered-output test for representative Thai controls (view mode, copy, loading/error) so locale routing cannot pass while the actual labels silently fall back to another language.

### 18.3 `vendor/sidebar-studio/sidebar-service.mjs`

Compared local Integration (4,294 lines; blob `096d28ab4673dbc3ae2c90c14b6f416897be3cd9`) with upstream `8329c4f10abb` (4,240 lines; blob `e5694ac5760f7f0e74d3254e08dba64a013c8ef5`).

- Upstream imports `service-locale.cjs` and `service-messages-core.cjs` for localized service messages and uses `validateSparkBoxName(rawName, lang = 'en')`. Local removes those imports and exposes `validateSparkBoxName(rawName)` with hard-coded Chinese validation messages. Several local RPC error messages are also literal Chinese strings.
- This differs from the Thai-first UI goal: even if the sidebar chrome is translated, service-level validation and error responses can surface Chinese text. The current tests verify validation/security outcomes and picker invocation, but the inspected assertions do not verify Thai service-message selection.
- Local Windows folder picking uses a static encoded PowerShell script and passes the script through an argument array; the test mocks the executable and validates path handling. This is not equivalent to testing the native Windows picker on a real host.

**Semantic assessment:** treat service-message localization as a real product contract gap unless the UI intentionally maps every service error code to localized text before display. Prefer stable error codes plus locale-aware message resolution (or a Thai message adapter) rather than translating arbitrary error strings at the UI boundary. Add tests for Thai validation, picker cancellation/failure, and representative RPC errors. Keep the existing no-shell argument-array and path verification protections.

### 18.4 `vendor/pulse-dashboard/sidecars/panel/discovery.mjs`

Compared local Integration (468 lines; blob `c63a0651758d3b7430a8bfc8787e904ce0bfff9c`) with upstream `24203f68d0d1` (391 lines; blob `f9f07146e2f7d694bfebe1e0b73eda24ae3800ec`).

- Upstream adds a CSV tasklist parser and documents a Windows discovery route based on native tasklist/netstat plus loopback probing, without PowerShell/WMI/Add-Type.
- Local replaces that route with a PowerShell `Add-Type` C# P/Invoke fast path using `NtQueryInformationProcess` (to avoid WMI service hangs), and uses `Get-NetTCPConnection` as a port-discovery fallback after netstat. It also adds TUN fake-IP filtering, uncertain listener-state handling and multi-instance CDP-port lineage selection.
- The local `usage-core.test.mjs` contains a mocked Windows discovery test that explicitly expects one PowerShell fast scan plus netstat for a single instance, and tests multi-instance CDP lineage. This is automated contract coverage, but not proof that the PowerShell/C# path works under real Windows policy, architecture, or constrained-language environments.

**Semantic assessment:** this is a deliberate Windows implementation divergence with a larger PowerShell/.NET execution dependency than upstream, not a confirmed vulnerability. Before enabling it in a Windows release, run on supported x64 and ARM64 hosts with PowerShell constrained-language / AppLocker / endpoint-protection conditions, verify the fallback path and loopback-only port filtering, and document the operational dependency. The current project priority remains Mac QA first; do not claim Windows host validation from mocked tests.

### Pass F conclusion

Four more files have now received semantic review. Pass F records positive Thai localization adaptations in Omni Server and Workbench, a likely Thai service-message localization gap in Sidebar Studio, and a Windows process-discovery implementation divergence requiring real-platform validation. Cumulative semantic review was **17/43 history-backed files** at the end of Pass F, leaving 26/43 at that point. This is engineering review only: no vendor source changed and no provenance/license clearance is implied. Embedded asset rights, independent authorship review for `request-analytics.mjs`, legal/NOTICE review, runtime privacy verification and Mac/Antigravity host QA remain **BLOCKED**.


## 19. Content-level semantic diff pass G — 2026-12-01

This pass reviews four Pulse Dashboard data-acquisition and ledger modules against the exact upstream path commits in §11. No vendor source was changed.

### 19.1 `vendor/pulse-dashboard/sidecars/panel/client.mjs`

Compared local Integration (710 lines; blob `5835b7efd000ee73b8890f1b6c4d5becd530fbbe`) with upstream `2fff38f75adf` (796 lines; blob `d6dd584ca419decc883eed9294715e5d8255ebe7`).

- Local proxy trajectory reads already enforce an 8 MiB limit, but do so by first running `JSON.stringify(data)` and then measuring the resulting string with `Buffer.byteLength`. Upstream adds an iterative, early-exit `estimateJsonBytes()` preflight with a narrow exact-size margin, avoiding construction of a potentially very large serialized string before rejecting an oversized renderer payload.
- Upstream integrates `QuotaForceRefreshGuard` around `RetrieveUserQuotaSummary`, including prepare/cached-result behavior and success recording. The local client has no corresponding guard, so repeated forced quota refresh requests do not receive this guard's deduplication/cooldown behavior.
- Upstream's proxy path also accepts `freshContext`, `lastStepCount` and `lastStepSig`, requests incremental trajectory data where valid, and preserves an `unchanged` response without rebuilding the full cache. Local requests the full trajectory and does not pass those incremental fields.

**Semantic assessment:** the post-serialization 8 MiB check is a real resource-hardening difference, although not proof of a remotely exploitable issue. Add a bounded preflight test using a large synthetic renderer object and verify rejection occurs before full JSON serialization. Decide whether quota force-refresh suppression is required by the local UX; if so, port the guard as a tested contract rather than adding an ad hoc timer. Incremental trajectory support must be treated as a coordinated client/adapter/reader/store feature.

### 19.2 `vendor/pulse-dashboard/sidecars/panel/trajectory-reader.mjs`

Compared local Integration (150 lines; blob `bfd639b22b53b87d96ccc8cae39b5eeaa4d39c26`) with upstream `0e7ceaf999b7` (156 lines; blob `79c5e92f46edf0372a19393f8729801d9d18de74`).

- Local reader supports bounded paginated acquisition, immutable-prefix reuse and retry/backoff. Upstream adds a `freshContext` option to both `summary()` and `read()`; it refreshes summary data on a shorter cadence and reduces the settled-history recheck window to 1.2 seconds when fresh context is explicitly requested.
- Upstream also treats in-progress checkpoint/compaction steps as unresolved work when choosing the incremental restart offset. Local only searches for pending tool operations, so a checkpoint that is still pending/running may not force the reader to reacquire from that earlier point.
- The inspected test tree did not expose a dedicated `TrajectoryReader` contract test for fresh-context refresh or pending-compaction restart behavior.

**Semantic assessment:** this is an optional freshness/correctness contract for callers that need rapid context-window/compaction updates. Add tests with a settled conversation, a pending checkpoint, and a fresh-context refresh before wiring the option through `store.mjs`, `client.mjs`, and the renderer RPC adapter. Do not assume the isolated reader change alone enables the feature.

### 19.3 `vendor/pulse-dashboard/sidecars/panel/usage-disk-worker.mjs`

Compared local Integration (116 lines; blob `0e0d8997a7e282e48b0f03d59f782b1e47a68b7f`) with upstream `4531d6f43747` (114 lines; blob `f59a0bff3f370ce35a42ec279dd771f7373dd258`).

- Local extends merged ledger rows with the optional one-way `conversation` hash and a boolean `compaction` marker, and integrates `buildRequestLog()` into the worker's summary result. Upstream's worker does not include these request-analytics additions.
- The extension remains metadata-oriented in the inspected projection: it does not add prompt or response text fields. Stable hashes still permit correlation within the ledger and therefore remain privacy-relevant metadata.
- The worker still creates the SQLite staging database by calling `new DatabaseSync(file)` before any explicit restrictive chmod/permission verification. This is the same source-level permission-policy gap tracked by Issue #21; no new filesystem-mode evidence was produced by this semantic comparison.

**Semantic assessment:** retain the Request Log extension only with its existing text-free projection, bounded retention and hash-scope tests. Complete Issue #21 with actual POSIX mode/Windows ACL checks for the staging database, journal and published SQLite file; do not infer protection from the JSON writer's `0o600` option.

### 19.4 `vendor/pulse-dashboard/sidecars/panel/usage.mjs`

Compared local Integration (836 lines; blob `79baee7d8f7e4c3f0e7f6461bc2ffee3f36fa780`) with upstream `4531d6f43747` (806 lines; blob `25d53c5702b40d72d289373be8f865806ac51f5f`).

- Local folds quota-model family / quota-group classification and date-key helpers into `usage.mjs` rather than importing the upstream `usage-keys.mjs` module. This is a module-boundary consolidation, not by itself a behavioral defect.
- Local usage rows add the optional one-way conversation hash and compaction flag and use the Request Analytics projection when producing the usage summary. The merge logic preserves those fields across subsequent observations; upstream's row merge only preserves the base usage fields.
- Existing source review and tests cover text-free Request Log projections and bounded records, but the directory/account creation and SQLite staging permission behavior remains as tracked in Issue #21.

**Semantic assessment:** document the extended ledger schema and its hash-based correlation semantics in the privacy inventory. Keep prompt/response text excluded, and verify migrations preserve or safely default the optional fields. Resolve the directory/SQLite permission issue independently; do not treat the added JSON `0o600` mode as SQLite coverage.

### Pass G conclusion

Four more files have now received semantic review. Pass G confirms a proxy payload preflight difference, missing quota force-refresh guard, coordinated fresh-context/incremental trajectory gaps, and the local Request Analytics ledger extension. Cumulative semantic review was **21/43 history-backed files** at the end of Pass G, leaving 22/43 at that point. No vendor source changed; these findings are not legal clearance. Issue #21 filesystem permission verification, request-analytics authorship review, asset rights, legal/NOTICE review, runtime privacy verification and Mac/Antigravity host QA remain **BLOCKED**.


## 20. Content-level semantic diff pass H — 2026-12-01

This pass reviews the prompt-suggestion service/client/settings and Sidebar Studio client against their exact upstream path commits in §11. No vendor source was changed.

### 20.1 `vendor/prompt-suggester/suggester-client.js`

Compared local Integration (1,409 lines; blob `bd06ffee2eaa1da0967b4e258b365efd5f963547`) with upstream `1414a50fbd0d` (1,327 lines; blob `646c832c5119fbef1e9b101ebf9d42446c21be3f`).

- Local client expands the runtime with explicit localization ownership markers and language-aware UI behavior while preserving the same session-scoped isolation, exclusion of /btw and subagent panes, and zero-observer/zero-listener disabled-state contract.
- The settings UI and client support the Thai locale path; the corresponding service-side language generation is reviewed separately below.
- Existing `test/prompt-suggester.test.mjs` covers source hygiene, session isolation, one-shot suggestion lifecycle, Tab insertion safety, disabled-state zero overhead, style teardown and profile synchronization. It does not establish that Thai conversation content produces Thai suggestions.

**Semantic assessment:** preserve the lifecycle and isolation protections. Add an end-to-end Thai-language test spanning client locale resolution through service prompt construction, rather than treating UI translation coverage as proof of output-language coverage.

### 20.2 `vendor/prompt-suggester/suggester-service.mjs`

Compared local Integration (1,006 lines; blob `6deb938edac15aa448512f84eb1b8183503ac995`) with upstream `14895f07661d` (1,004 lines; blob `ff781bf185eac163abeaf269d694eb830b9f3625`).

- Local replaces the upstream Turkish locale in `normalizeSuggesterLang()` with `th-TH`, which is appropriate for the Thai Edition.
- However, local `buildSamplingInstruction()` has no `th-TH` entry in `langLabelMap`; it falls back to English for the normalized Thai language. `detectConversationLang()` also has no Thai-script detector, and the current test explicitly covers eight languages without Thai.
- Therefore the UI can be Thai while the model instruction still requests English, particularly when the conversation is Thai and language detection falls back to the selected locale.

**Semantic assessment:** add a Thai language label and Thai-script detection (with a conservative minimum-letter threshold), then test Thai fallback and explicit `th-TH` selection through the final sampling instruction. Do not mark the feature localized based solely on the settings card.

### 20.3 `vendor/prompt-suggester/suggester-settings-ui.js`

Compared local Integration (1,077 lines; blob `d9a0b6f71c70e9ab9ddc4db225b1794ea3bbbaab`) with upstream `14895f07661d` (1,008 lines; blob `c1c3ae0d4a9dcd6c0c38c81f080d2e33b9cd8e02`).

- Local adds a complete `th-TH` settings dictionary and locale normalization for Thai; the inspected UI resolves the Thai dictionary when the host language is Thai.
- The existing test covers profile synchronization, fail-closed default-off behavior, model fetching, no-`innerHTML` construction, disabled lifecycle and multi-language UI structure. A focused assertion for representative Thai settings labels was not identified in the inspected test section.

**Semantic assessment:** retain the Thai dictionary and add rendered-output assertions for title, enabled/disabled controls, API-key guidance, save/test feedback and TTL labels. Keep the default-off and no-unsafe-HTML guarantees unchanged.

### 20.4 `vendor/sidebar-studio/sidebar-client.js`

Compared local Integration (5,601 lines; blob `5a933b7754dded929eeeb683c073967ec6111a15`) with upstream `6665ab6b2db4` (5,524 lines; blob `23554b0aa42ad09a665c03676f744d958cc6ca6e`).

- Upstream includes a translation resolver (`T()`) with an English minimum fallback, Chinese fallback dictionary, and starter-chip resolver. Local replaces this with a smaller hard-coded five-locale greeting pool and static Chinese starter-chip text; local `normalizeLang()` recognizes only `zh-TW`, `yue`, `ja`, and `en`, and falls back to `zh-CN` for Thai and other languages.
- Local `HERO_GREETINGS` contains `zh-CN`, `zh-TW`, `yue`, `en`, and `ja`, but no Thai pool. A Thai host locale therefore displays Chinese greeting text.
- Upstream also provides `openNewChatDraft()` and a `newChatInFolder` action for creating a new Chat draft inside a Knowledge folder (and a matching Spark workspace action). Those identifiers/actions are absent in the local client; the local context menu does not expose the same Knowledge-folder new-chat shortcut.
- Existing Sidebar Studio tests are extensive for the service state machine, RPC, security and host adapter, but do not establish Thai client rendering or this missing folder-context action.

**Semantic assessment:** this is a material Thai localization and UI-capability divergence. Add `th-TH` normalization and a Thai hero pool, move static labels/starter chips into a locale dictionary with safe fallback, and restore/test the new-chat-in-folder action if it remains a product requirement. Do not change the permission isolation or Code/Chat separation logic while addressing these UI differences.

### Pass H conclusion

Four more files have now received semantic review. Pass H identifies a Thai output-language gap in Prompt Suggester despite a translated settings card, and Thai localization / Knowledge-folder draft-action gaps in Sidebar Studio client; the suggester client lifecycle protections and Thai settings dictionary are positive adaptations. Cumulative semantic review was **25/43 history-backed files** at the end of Pass H, leaving 18/43 at that point. No vendor source changed. These findings are engineering review only, not license clearance; independent Thai linguistic review, vendor provenance/NOTICE/legal review, runtime privacy verification and Mac/Antigravity host QA remain **BLOCKED**.


## 21. Content-level semantic diff pass I — 2026-12-01

This pass reviews the Thought Translator client/settings/service and Wallpaper client against the exact upstream path commits recorded in §11. No vendor source was changed.

### 21.1 `vendor/thought-translator/thought-client.js`

Compared local Integration (4,314 lines; blob `d17b9d2dccc9fbbc14f36c813e4c16e87700d675`) with upstream `54aa25cb0061` (3,874 lines; blob `c052ea12261ecef4e5cca533ed0afe3898892c74`).

- Local client language normalization and `CLIENT_I18N` cover eight languages: `zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `es`, `fr`, and `de`. There is no `th-TH` mapping or Thai UI string pack; a Thai host language is not recognized and falls through the existing default-language path.
- The earlier §16 finding also remains: local `ERR_REASON_IDX` / `BADGE_REASON_IDX` do not map the upstream `mt_ratelimit` reason to its dedicated visible error and badge indices.
- The existing thought-translator suite covers 8-locale switching, cache isolation, lifecycle, XSS-safe DOM construction, proxy/SSRF behavior and stream limits. It explicitly tests the eight target locales but has no Thai target/client locale assertion.

**Semantic assessment:** add a complete Thai client pack and `th-TH` normalization, then verify locale refresh on a live mounted panel without clearing unsaved state or breaking cache isolation. Resolve the existing `mt_ratelimit` classification gap with a dedicated visible-error/badge test.

### 21.2 `vendor/thought-translator/thought-settings-ui.js`

Compared local Integration (2,224 lines; blob `b53dcc9e5e4afa1e4912e3a621137eb9f77f9136`) with upstream `54aa25cb0061` (1,816 lines; blob `873c488a3bf404c198aa6586c3323c3b9b679267`).

- Local settings dictionary contains the same eight locale keys listed above and no `th-TH` entry. The header's local locale-count description is therefore not evidence of Thai support.
- Local adds/expands the workbench and diagnostics presentation, but the visible profile, privacy, proxy, usage and diagnostics copy is not translated into Thai in the inspected dictionary.
- Existing tests cover the eight locale settings UI, proxy controls, live bridge warnings, profile sync and configuration behavior; no Thai settings dictionary or Thai rendered-output assertion exists.

**Semantic assessment:** add a full Thai dictionary for both primary and extra diagnostic strings, ensure all `WB_STR_KEYS` / extra keys have coverage, and test rendered Thai output for profile, privacy, proxy, diagnostics and cache controls. Keep credential masking and local-only configuration protections unchanged.

### 21.3 `vendor/thought-translator/translator-service.mjs`

Compared local Integration (4,453 lines; blob `f357baa496de61d11daa9b0342329b6e71c30201`) with upstream `8329c4f10abb` (4,357 lines; blob `09ba8f6f2e3bbb2cafaba736bee2b3dfd1da93ac`).

- Local `SYSTEM_PROMPTS_BY_LANG`, `GTX_TARGET_LANG_MAP`, and `TOOL_SUMMARY_PROMPTS_BY_LANG` each contain the same eight language keys: `zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `es`, `fr`, and `de`. No Thai prompt or machine-translation target mapping exists.
- Local `normalizeTargetLang('th-TH')` falls through to `zh-CN`. Thus Thai is not merely missing from the settings UI; the service cannot select Thai as the translation target and can translate content into Simplified Chinese instead.
- The test suite explicitly verifies the eight locale mappings and prompt packs, and asserts removal of the legacy Cantonese prompt slot. It does not test Thai; this confirms the current test contract intentionally stops at eight languages, not that Thai works.

**Semantic assessment:** treat Thai target-language support as a release requirement for the Thai Edition. Add Thai system prompts, tool-summary prompt, machine-translation target mapping and normalization, then assert `normalizeTargetLang('th-TH') === 'th-TH'` and that every prompt pack includes Thai. Have a native Thai reviewer validate the prompts before release.

### 21.4 `vendor/wallpaper/wallpaper-client.js`

Compared local Integration (855 lines; blob `15f3358b7b163dc73c43943c7966fc347639c32a`) with upstream `e0115147c80b` (623 lines; blob `37e454cd24db688e2c34fc33bf815cd7791d8eb0`).

- Upstream defines `CONV_SCRIM_VAR`, normalizes `convOverlay` in state/config, applies the conversation-area scrim CSS variable, and removes it during cleanup.
- Local has no `CONV_SCRIM_VAR`, no `convOverlay` state/config field, and no conversation-area scrim application or cleanup. This confirms the §16 wallpaper settings finding is an end-to-end removal in the client, not merely a missing settings control.
- Existing wallpaper client tests cover safe DOM construction, CSP Blob fallback, Browser Hole avoidance, video sleep and complete teardown; the inspected tests do not assert conversation-overlay behavior.

**Semantic assessment:** decide whether the conversation-area overlay is a required Wallpaper capability. If intentionally removed, document the removal and delete stale state/UI references consistently. If retained, restore the config/state/CSS lifecycle with light/dark defaults and tests proving the CSS variable is removed on disable, preview reset and destroy. Do not reintroduce the feature without verifying that it does not tint the main Antigravity content unexpectedly.

### Pass I conclusion

Four more files have now received semantic review. Pass I identifies a consistent Thai-language coverage gap across Thought Translator client, settings and service, plus confirms the Wallpaper conversation-overlay feature is absent from the client as well as its settings UI. The previously recorded `mt_ratelimit` error-classification gap remains open. Cumulative unique-path semantic review was **28/43 history-backed files** at the end of Pass I, leaving 15/43 at that point. Pass I revisits `thought-client.js`, already counted in §16, so that repeat review does not increase the unique-path total. No vendor source changed. This is engineering review, not legal clearance; Thai linguistic review, asset rights, legal/NOTICE review, runtime privacy verification and Mac/Antigravity host QA remain **BLOCKED**.


## 22. Content-level semantic diff pass J — 2026-12-01

This pass reviews Effort Slider coexistence/client and Host I18n reverse/Swarm runtimes against the exact upstream path commits in §11. No vendor source was changed.

### 22.1 `vendor/effort-slider/slider-coexist.js`

Compared local Integration (400 lines; blob `1913929b15b191ed0c68cb07cca0f981ee50bb91`) with upstream `7e6089c23313` (427 lines; blob `dbb129772aa13f343ee7e38ceeb569edb4a74342`).

- Local `isIgnTarget()`, `isIgnRec()` and `touchesModel()` perform repeated ancestor/portal checks without a per-batch cache. Upstream passes a per-batch Map cache through these helpers to avoid repeated DOM ancestry/selector work.
- Upstream `mkThrottledMO()` can subscribe to the shared `__agDomBus` and clean up its subscription; local uses only its private MutationObserver wrapper and has no shared-bus integration.
- The current Effort Slider tests cover remembered effort, locked model selectors and the ten-language injection build budget. They do not directly assert shared DOM-bus subscription/disposal or the per-batch cache behavior.

**Semantic assessment:** this is a host-coordination/performance divergence, not a proven functional defect. Measure observer scan cost with repeated hover-card and model-menu mutations; if the host-wide bus is enabled in Prism, add a coexistence test proving one shared subscription, correct filtering and teardown.

### 22.2 `vendor/effort-slider/upstream-client.js`

Compared local Integration (2,526 lines; blob `5ffd20e31f5dfa8d00744ca090f06a7c801cb48d`) with upstream `6665ab6b2db4` (2,506 lines; blob `d51000b30169bf5d2be723fe2c0a9f595fc22cb5`).

- Local replaces upstream Turkish settings labels with Thai `th-TH` labels for the Effort Slider settings title, heading and fixed option; `_normSliderLang()` recognizes Thai and resolves it from the host language. This is an intentional Thai Edition localization adaptation.
- The existing v2.35 test iterates `th-TH` as one of the supported language values when checking the injected bundle size. It does not assert the actual Thai settings text.

**Semantic assessment:** retain the Thai labels and normalization. Add a small DOM assertion for Thai title, heading and fixed option, and ensure the external effort-i18n pack does not overwrite the Thai strings with English fallback.

### 22.3 `vendor/host-i18n/reverse-patterns.js`

Compared local Integration (529 lines; blob `b99b485356ef91ed17beece633f12ff4645069f9`) with upstream `bd0c5ab47544` (632 lines; blob `df3696436e24f8a3bd2e32ffc625e1ff132abf48`).

- Upstream adds `MODEL_PANEL_MAX_LEN` and a bounded `MODEL_PANEL_RULES` allowlist for fixed model-panel labels, usage/quota copy and safe badges, while explicitly protecting model names and effort values.
- Local has no corresponding model-panel reverse-pattern rules. The local Host I18n runtime contains model-selector isolation checks, and `test/host-i18n.test.mjs` explicitly asserts that model selector content remains untouched.
- This appears to be an intentional policy choice: local isolates the entire model selector rather than selectively translating/restoring a safe subset. The upstream allowlist is not automatically a missing feature if strict model-selector isolation is the desired contract.

**Semantic assessment:** document the policy explicitly. If model selector localization is ever enabled, port the bounded allowlist only with tests proving model names, model IDs, effort values and orchestrator state remain unchanged; otherwise retain the local full-isolation boundary.

### 22.4 `vendor/host-i18n/swarm-i18n-runtime.js`

Compared local Integration (1,117 lines; blob `a1a8c9848a1c1b203b2efb5d6d6a6e738a6a269c`) with upstream `8b9f13fdec44` (965 lines; blob `3e2fce13e10dc7d571cf5aa403f48a0a93815b77`).

- Local adds custom View Copy protection and performs a full subtree walk for each scheduled scan. It rechecks external-localization markers at the beginning of each scan and rolls back/yields if another provider appears.
- Upstream adds a dirty-node queue (`enqueueDirtyNode`, `clearDirtyQueue`) and `scanDirtyBatch()`, allowing mutation-driven incremental subtree work rather than rescanning the full Swarm document. It throttles late external-provider checks to a 1.5-second interval while preserving a forced check for full scans.
- Local therefore retains late external-yield behavior, but lacks the upstream incremental dirty-node batching and throttled check. Existing Swarm tests cover OOPIF isolation, safe select handling, external-provider yield and lossless destroy; the inspected suite does not assert a dirty-node batching/performance budget.

**Semantic assessment:** retain the stronger local View Copy and content-isolation guards. Add a large synthetic Swarm DOM test with repeated small mutations to measure visited-node counts and ensure the full scan does not cause host jank. If needed, port the dirty queue without weakening the dynamic external-provider yield or the strict OOPIF boundary.

### Pass J conclusion

Four more files have now received semantic review. Pass J records the Effort Slider's missing shared DOM-bus/cache optimizations, confirms Thai Effort Slider settings labels, documents the intentional full model-selector isolation choice, and identifies Swarm full-scan versus upstream dirty-batch behavior. Cumulative unique-path semantic review was **32/43 history-backed files** at the end of Pass J, leaving 11/43 at that point. No vendor source changed; this is engineering review only and does not grant provenance or license clearance.


## 23. Content-level semantic diff pass K — 2026-12-01

This pass reviews four Periodic Picker UI, WebGL and asset modules against the exact upstream path commits in §11. No vendor source was changed.

### 23.1 `vendor/periodic-picker/bento-ui.js`

Compared local Integration (3,138 lines; blob `d3986a0122d6e2fa34e8de35c59dcdd15fbc39a3`) with upstream `7a2415d2bce0` (2,935 lines; blob `dab6e3206d5cf286361c1456838e1dcf3f368602`).

- Local expands the bento theme engine and includes the CNC theme/radar/telemetry presentation and theme-profile helpers. The main UI construction and SVG safety helpers remain present.
- Upstream defines `DRAG_SEL` and `RM_SEL` CSS selector groups for drag/reduced-motion styling; these identifiers are absent locally. Local retains a JavaScript `isReducedMotion()` resolver, so reduced-motion behavior is not wholly absent, but the CSS-specific selector behavior is not established by that helper alone.
- The Periodic Picker suite has broad drag, motion, theme, teardown and GPU budget tests. A direct assertion that the removed CSS selectors' intended behavior is preserved by the local CSS/JS path was not identified.

**Semantic assessment:** preserve the local theme additions. Verify drag selection and reduced-motion CSS behavior under OS preference, Prism motion=off and window blur; add a rendered CSS contract test if the selectors are intentionally replaced.

### 23.2 `vendor/periodic-picker/keyboard-3d-gl.js`

Compared local Integration (12,818 lines; blob `8c329eabeb05a720c4f73accfa0afc7a9788b9df`) with upstream `8b0230640ca4` (12,520 lines; blob `25a8255a919d829a3c96e6186905aafc80568cbf`).

- The local renderer removes the upstream `GLSL_FRAME_GLOBALS_UBO` / frame uniform-buffer-object path and its associated buffer/program bookkeeping, and uses a different direct uniform update path. This is a material GPU submission architecture change, not a formatting-only diff.
- Local also lacks upstream `SHADOW_DRAG_THROTTLE_MS` / `shadowDeferredByDrag` identifiers and several drag-settle / performance-mode bookkeeping variables. The local renderer still has target-FPS, shadow-dirty and 0fps sleep contracts, but the exact shadow workload during active chassis drag differs.
- Existing Periodic Picker tests mock WebGL2 allocation, raycast picking, 5 shader programs, one 1024px shadow FBO, target-FPS throttling, static shadow skips, GPU resource disposal and 0fps idle. The inspected tests do not exercise a real GPU driver, context-loss/recovery behavior or comparative frame cost for UBO versus direct uniforms.

**Semantic assessment:** this is a high-impact rendering/performance divergence. Do not infer that direct uniforms are faster or safer from mocked WebGL tests. Profile on the target Mac M4 browser/WebGL2 stack with the same model count, drag interaction, shadow pass and idle transitions; add a context-loss/recovery test and verify all GL resources are deleted on both normal destroy and context loss. Preserve the existing 5-10-4-5-1 resource budget.

### 23.3 `vendor/periodic-picker/oled-cyber-screen.js`

Compared local Integration (3,174 lines; blob `ebbad79e1e14ab0a0332214a2e8f984b9133ee7c`) with upstream `213935344a38` (3,077 lines; blob `675a0be20d3b620f185a36cf90b49894a5ed4caa`).

- Local changes the OLED screen painter's internal cache/geometry helpers (including cached metrics and safe radius calculations) while retaining the public `createOledScreenPainter` entry point used by the renderer.
- The existing Periodic Picker tests verify day/night WebP wallpaper routing, the 200ms transition, 0fps sleep and painter teardown. They also verify the 4-tier OLED effort capsule layout and pick geometry.
- The inspected tests do not directly exercise cache invalidation across DPR/theme/resize changes or prove that the cached geometry is released on repeated mount/destroy cycles.

**Semantic assessment:** the refactor appears aimed at rendering efficiency and geometry safety, but verify cache invalidation on DPR, theme, size and mode changes. Add repeated mount/destroy and resize/theme-switch tests to ensure cached references do not retain old canvases or stale bounds.

### 23.4 `vendor/periodic-picker/pbr-grain-assets.js`

Compared local Integration (138 lines; blob `e8abb910272d45f33e8ed7f79184a8f677955866`) with upstream `213935344a38` (135 lines; blob `fb5f4bd18ab1ab62847b9588d71a01f1a38fba30`).

- This is a static asset/data module rather than a behavior-only source file. The local source text differs materially in length (304,925 JavaScript string code units versus 280,436 upstream code units) and changes the environment texture dimension constant from the upstream `METAL_ENV_WIDTH` to local `ENV_H` while retaining the expected `ENV_W` / `ENV_H` data contract.
- The Periodic Picker tests verify decoded grain dimensions, 128×64 RGB environment texture length (24,576 bytes), wallpaper/novelty key sets, SVG path payload shape and absence of C2PA/JUMBF/EXIF metadata in embedded WebP assets.
- Those tests establish structural and metadata properties, not the origin, authorship or redistribution rights of the changed texture, WebP banners and vector paths.

**Semantic assessment:** retain the structural tests, but add this asset blob to the per-asset provenance matrix with source/creation record, author, source license or original-work declaration, and shipped bundle mapping. A metadata-free WebP is not automatically an original or license-cleared asset.

### Pass K conclusion

Four more files have now received semantic review. Pass K records the bento CSS selector differences, a material WebGL uniform/shadow scheduling change requiring Mac M4 profiling, OLED painter cache changes requiring lifecycle validation, and a materially changed embedded asset payload requiring explicit provenance. Cumulative unique-path semantic review was **36/43 history-backed files** at the end of Pass K, leaving 7/43 at that point. No vendor source changed. Asset rights and GPU host validation remain **BLOCKED**.


## 24. Content-level semantic diff pass L — 2026-12-01

This pass reviews the remaining Host I18n dictionary and three Pulse Dashboard modules whose local blobs were suspected to match the upstream parent. Exact blob IDs were checked rather than inferred from filenames.

### 24.1 `vendor/host-i18n/zh-CN.json`

Compared local Integration blob `318d6c02450e4a0e77040bbe3808931dc4a85e2f` with upstream `bd0c5ab47544` blob `7ac5d9ba3d1590ef80db8fb6593d3f253a07b545`.

- Local exact dictionary contains 4,763 entries versus upstream 4,804: 41 upstream exact keys are absent locally, no exact keys were added, and one shared value changed (`Explored`: local `已浏览`, upstream `已探索`).
- Local regex pattern list contains 405 patterns versus upstream 466. Structural comparison found 66 upstream patterns absent locally and four local patterns not present upstream.
- Removed patterns include Swarm/activity status forms such as `Waiting for user input`, `Read N messages from board`, `Posted X to board`, and compound `Explored / Ran / Edited` summaries, as well as model-panel labels and model-retirement/quota strings. Some may now be handled by the dedicated Swarm runtime or intentionally excluded to protect model selection; that ownership is not established for every removed string by the dictionary diff alone.
- `test/host-i18n.test.mjs` explicitly pins 4,763 exact entries and 405 patterns, validates the local pattern corpus, checks regex safety and exercises performance. It does not provide a full mapping showing where all 41 exact keys and 66 removed patterns are handled or intentionally excluded.

**Semantic assessment:** this is a deliberate dictionary scope reduction, not an accidental file truncation. Keep the model-selector isolation policy, but add a removal disposition list: each removed activity/Swarm/status pattern should be marked as (a) covered by a module-specific translator, (b) intentionally excluded, or (c) missing coverage. Add regression fixtures for the user-visible statuses that remain in scope. Native Chinese review is still required for the changed `Explored` wording and the curated corpus.

### 24.2 `vendor/pulse-dashboard/compat/runtime-ui.mjs`

Local and upstream blobs are byte-identical: `dc724e8737c7fb50a019769b1262c74fa3c32c2d` (367 lines). No content-level semantic divergence exists at the upstream parent revision.

### 24.3 `vendor/pulse-dashboard/sidecars/panel/format.mjs`

Local and upstream blobs are byte-identical: `db10ce920d59ed1a2a26999691e51a7507bfedbc` (30 lines). No content-level semantic divergence exists at the upstream parent revision.

### 24.4 `vendor/pulse-dashboard/sidecars/panel/sdk.mjs`

Local and upstream blobs are byte-identical: `d4c6d6d8475b4bebc2314576955a22fce6c0430c` (135 lines). No content-level semantic divergence exists at the upstream parent revision.

### Pass L conclusion

Four more paths have now been reconciled: the Host I18n dictionary's deliberate reduction is documented, and three Pulse Dashboard modules are confirmed exact upstream-blob matches. Cumulative unique-path semantic review was **40/43 history-backed files** at the end of Pass L, leaving these three paths for Pass M: Pulse Dashboard `compat/usage-ui.cjs`, Pulse Dashboard `inline-fallback.js`, and Wallpaper `wallpaper-service.mjs`. No vendor source changed. This remains engineering review, not license clearance.


## 25. Content-level semantic diff pass M — 2026-12-01

This pass completes the semantic comparison of the final three history-backed paths in §11. No vendor source was changed.

### 25.1 `vendor/pulse-dashboard/compat/usage-ui.cjs`

Compared local Integration (434 lines; blob `1bd4200ce5840ef5fc5501c993a4d2bb7821d584`) with the upstream parent snapshot `50712e0174890f77da9a673dfa0a0195eed61473` (400 lines; blob `fede35fb019284af45864a072d63f6bb78665082`). The path was removed by upstream commit `b8ef5a6d2c7a1bc9ab6d5a673a45ba68f4b45808`, so the parent is the correct comparison point.

- Local adds a Request Log tab, search and anomaly filters, bounded 50-row pagination over a maximum 500-row projection, cache anomaly labels and Thai strings. These features are absent from the upstream parent; they are a local functional addition.
- The rendered table displays timestamp, model label, input tokens, cache-read tokens, output tokens and status. It does not display request/conversation hashes, prompt text or response text. The dynamic model/status/time values are assigned through `textContent`; the only inspected `setMarkup()` use creates a static year-menu span/SVG skeleton and writes the year label separately as text.
- `test/request-analytics.test.mjs` checks the projected log omits prompt fields and conversation identifiers, checks that provider response IDs are not persisted, verifies JSON/SQLite summaries, and asserts the UI does not assign `.innerHTML`. This is strong source/test evidence, but not a real browser visual/accessibility test of the complete Request Log.

**Semantic assessment:** retain the feature with its current text-free projection, 500-record cap, 50-row pagination and textContent-only dynamic rendering. Add a DOM-backed UI test for filtering, pagination, empty/error states, Thai labels, keyboard navigation and focus restoration. Continue to treat one-way hashes in the underlying ledger as privacy-relevant even though the UI does not expose them.

### 25.2 `vendor/pulse-dashboard/inline-fallback.js`

Compared local Integration (1,319 lines; blob `3b706eb70f65b133411175f6896fa13464e4af58`) with upstream `c292d1b48ba5` (868 lines; blob `d3bc10f03f71323f50280172403d3fff83bf746f`).

- Local expands the fallback telemetry controller with per-host / per-conversation snapshots, multi-instance bar reconciliation, active-bar selection, pane-aware request deduplication and host ownership/yield handling. It also adds the Thai `th-TH` labels and normalizer, replacing the upstream Turkish locale mapping.
- The inspected local implementation creates elements through DOM APIs and writes live values with `textContent`; no `.innerHTML` assignment exists in the file. It isolates its own shadow-root status bar, yields to an external telemetry provider in auto mode, and removes owned bars / observers / timers during teardown.
- `test/usage-core.test.mjs` exercises the fallback controller and external-provider behavior, including forced-on takeover and auto-mode rescue of a blocked/parked external bar. The inspected tests also exercise related telemetry snapshots and multiple conversation panes. A focused Thai-label assertion and a real Antigravity multi-pane visual test were not identified.

**Semantic assessment:** the local multi-pane expansion and Thai fallback labels are useful adaptations. Add a Thai rendered-label test and a real-host multi-pane smoke test proving one bar per intended conversation, active-bar routing, external-provider yield, no prompt/response content in the UI, and complete observer/timer cleanup after pane close and application destroy.

### 25.3 `vendor/wallpaper/wallpaper-service.mjs`

Compared local Integration (1,796 lines; blob `1835f9b79f6bd4f4e69981f56d92f9ca5bd0b0b9`) with upstream `e0115147c80b` (1,717 lines; blob `7a4b9a247001fcedd5a756fddaf0816d070d2ceb`).

- Upstream defines `normalizeConvOverlay()`, includes `convOverlay` in the default config, and preserves/clamps it through stored-config sanitization. Local removes the normalizer and config field. This confirms the §16 / §21 client and settings findings: conversation-area overlay was removed across settings, client and service persistence, not just hidden from the UI.
- Local uses a fixed UTF-16LE Base64 PowerShell `OpenFileDialog` script on Windows and passes it through `execFile` arguments with `-EncodedCommand`; it does not interpolate user-supplied path text into the script. The existing wallpaper test checks this parameterized invocation, picker single-flight/disposal, bounded Blob fallback and the path/magic-byte security policy.
- Local retains atomic owner-only config writes, symlink/UNC/device-path checks, sensitive-directory blocks, media extension/magic-byte verification, loopback-only tokenized media serving, Range handling and bounded Blob fallback. No new security regression was established from the inspected service diff.

**Semantic assessment:** explicitly decide whether `convOverlay` is an intentionally retired feature. If retired, document the migration behavior for existing config files and remove stale references consistently. If required, restore the field across service sanitization/defaults, settings UI and client CSS with light/dark defaults and migration tests. Keep the current path, magic-byte, symlink, token and file-size protections unchanged.

### Pass M conclusion — history-backed semantic diff complete

The final three history-backed paths have now been reviewed. The cumulative unique-path semantic review is **43/43 (100%)**. This means all 43 history-backed paths listed in §11 have received a content-level semantic review; it does **not** mean their provenance, authorship, license compatibility or redistribution rights are cleared.

Outstanding non-semantic gates remain:
- `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs` has no matching upstream history/tree in the audited lineage. A public-source search has now found a strong algorithmic similarity to the MIT-licensed `WhiteBr1ck/agy-powertools` cache-anomaly implementation; Issue #22 tracks independent authorship and notice disposition.
- All 44 inventory paths still need complete source/license/NOTICE and redistribution-rights disposition; semantic diff does not replace legal review.
- The changed Periodic Picker embedded asset payload needs per-asset source/author/license records.
- Native Thai linguistic review and repo-wide rendered Thai UI review remain outstanding.
- Issue #21 SQLite directory/staging/final/journal permission tests remain outstanding.
- Mac M4 native install/upgrade/rollback, existing profile/database/session preservation and real Antigravity host E2E remain outstanding.
- PR #1 must remain unmerged and no Release may be created until the release gates pass and the user explicitly approves.

No vendor source changed in this pass.


## 26. Independent authorship / external source-lineage review — Request Analytics

A follow-up public-source search for the unique function name `annotateCacheAnomalies` identified a strong algorithmic match in `WhiteBr1ck/agy-powertools`. This is a provenance lead requiring author confirmation and independent legal review; it is not a finding of misconduct or a legal conclusion.

### Local introduction

- Local file: `vendor/pulse-dashboard/sidecars/panel/request-analytics.mjs`
- Local blob on Integration: `cb83775e19ea443355a739ac02fce87d45291e37`
- Introduced as a new 93-line file in commit `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de`
- Commit date: 2026-11-30 06:06:34Z
- GitHub commit author login: `TheerasakPing`; author name: `3aemon`
- The commit also added `test/request-analytics.test.mjs` and updated the Usage UI / ledger / disk worker to expose the feature.

GitHub commit attribution is useful traceability evidence, but it does not by itself prove who originally devised every algorithm in the new file.

### External source candidate

- Repository: `WhiteBr1ck/agy-powertools`
- File: `lib/dashboard.mjs`
- Source commit: `8c3642d7fbf236dabe43fbe2441a9fb27dec40f6`
- Commit date: 2026-11-21 14:59:06Z
- Commit message: `feat: release v2.13.2 with cache anomaly highlights...`
- License: MIT
- Copyright notice: `Copyright (c) 2026 WhiteBr1ck and contributors`
- The source repository's root `LICENSE` contains the standard MIT permission and notice-retention terms.

A second public repository, `L0user07/agy-toolkit`, contains the same `annotateCacheAnomalies()` lineage and a LICENSE that preserves the WhiteBr1ck copyright plus additional third-party attributions. Its file history contains the same WhiteBr1ck commits, so it is corroborating lineage evidence rather than a clearly independent origin.

### Similarity assessment

The local and external functions share the same default values and decision sequence:

| Rule | External implementation | Local implementation |
|---|---:|---:|
| Maximum request gap | 180,000 ms | 180,000 ms |
| Prior cached tokens | 4,000 | 4,000 |
| Prior cache-hit threshold | 50% | 50% |
| Current input minimum | 4,000 | 4,000 |
| Previous total-input fallback | 16,000 | 16,000 |
| Minimum retained input ratio | 0.6 | 0.6 |
| State-update input floor | 2,000 | 2,000 |

Both implementations sort by conversation/model/time, maintain prior request state, apply the same gap and total-input gates, and classify the same three outcomes: `cleared`, `dropped`, and `missed`. The local version adapts the data model and adds SHA-256 validation, one-way conversation hashes, partial-row rejection, compaction reset handling and a separate bounded Request Log projection. The external version uses `deviceId`, `conversationId`, `timestampMs`, normalized model identity and explicit checkpoint/compaction event kinds.

This is more than a coincidental function-name match; the shared thresholds and control-flow structure are a strong algorithmic similarity. The available evidence does not establish whether the local author independently implemented the same design or adapted the MIT-licensed implementation.

### Notice gap and required disposition

The current `THIRD_PARTY_NOTICES.md` credits `ATtacK030130/antigrative-dashboard` as the Pulse Dashboard baseline but does not list `WhiteBr1ck/agy-powertools` or `L0user07/agy-toolkit`. The local `request-analytics.mjs` has no explicit attribution/source header.

If the algorithm was adapted from the external implementation, the MIT copyright and permission notice must be retained in copies or substantial portions. MIT is compatible with the repository's GPL-3.0-only combined-work license, but that compatibility does not waive the notice requirement.

**Required action:** Issue [#22](https://github.com/TheerasakPing/obsidian-prism-th/issues/22) tracks the author/source confirmation and disposition:
1. Confirm whether `annotateCacheAnomalies()` was independently authored or adapted from `WhiteBr1ck/agy-powertools` / its `agy-toolkit` redistribution.
2. If adapted, add the correct MIT attribution and license text to `THIRD_PARTY_NOTICES.md`, record the exact file/function scope, and verify the packaged notice.
3. If independently authored, preserve design notes or prior work supporting that conclusion and document why the threshold/control-flow similarity arose.
4. Do not rewrite or remove the function to evade the issue; preserve current tests and data behavior while the source decision is pending.

No vendor source or third-party notice was changed during this review. Request Analytics remains **PROVENANCE / NOTICE REVIEW REQUIRED** and Release remains **BLOCKED** until Issue #22 is resolved.
