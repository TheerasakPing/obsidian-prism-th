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

## 9. Asset provenance manifest — 2026-12-03

Created `docs/ASSET_PROVENANCE_MANIFEST.json` as a machine-readable inventory of visual/media/binary files under `assets/` and `vendor/`. The current scan found **8 files**, all under `assets/`: the project logo SVG and seven README/social screenshot images. No files with the scanned image/font/audio/video/binary extensions were found under `vendor/` at this revision; procedural JavaScript asset generators and embedded SVG strings are not binary files and still require source-level review.

The manifest records relative path, byte size, media type, SHA-256, and an explicit `UNVERIFIED` provenance state for every asset. A new automated test checks that the manifest exactly covers the current scanned asset set and that sizes and hashes match the working tree. This makes the inventory reproducible and detects additions, removals, and content changes; it does **not** establish copyright ownership, consent for screenshots, trademark permission, or redistribution rights.

The existing macOS, Windows-installer, and Linux-portable packaging code includes `LICENSE`, `NOTICE`, and `THIRD_PARTY_NOTICES.md`; source-contract tests cover macOS packaging and installer legal-file inclusion. Actual release artifacts still need extraction-level verification for each target OS. The source-level checks are not artifact-level proof.

**Open human/legal review:** confirm ownership and redistribution permission for `assets/logo.svg` and each screenshot; inspect embedded SVG/brand artwork and procedural atlas/material generators in vendor code; verify GPL modification notices and corresponding-source obligations; and inspect extracted Windows/macOS/Linux release payloads. Release gate remains `BLOCKED — legal/provenance review incomplete`.

## 10. Verification follow-up — 2026-12-03

### 10.1 Asset history evidence (not ownership proof)

Read-only Git history inspection found:

| Asset | First/visible introduction in current history | Commit author recorded by Git | Interpretation |
|---|---|---|---|
| `assets/logo.svg` | `b2b8106` (2026-11-17) | `RMvdesi` | Repository history identifies the commit author only; it does not independently prove copyright ownership or third-party artwork clearance |
| `assets/screenshots/*.webp` and `social-preview.png` | `cf49681` / `422a12a` / `6843cc1` (2026-11-21) | `RMvdesi` | Screenshots were introduced/preserved in repository history; source capture provenance, depicted third-party marks/content, and redistribution permission remain unverified |

Source inspection reconfirmed that `vendor/sidebar-studio/sidebar-client.js` labels an embedded SVG as the official Gemini brand SVG. This is an explicit trademark/artwork review item, not a conclusion that use is permitted. `vendor/clawd-mascot/octopath-stage-webgl.js` and `tavern-atlas-data.js` use Octopath Traveler / HD-2D naming in their engine/atlas descriptions; inspect the atlas pixel data and source lineage for third-party artwork and avoid implying affiliation. The embedded WebP atlas/material data in `vendor/periodic-picker/pbr-grain-assets.js` is not included in the ordinary file-extension asset scan and requires separate origin/licensing review.

**Disposition:** source-history evidence has been added, but no asset is reclassified as legally cleared. The owner must confirm authorship/permission for logo and screenshots, and legal review must decide trademark/third-party artwork handling. Release remains BLOCKED.

### 10.2 Antigravity Host E2E diagnostic — 2026-12-03

Read-only diagnostics observed:

- Antigravity Host process PID `6867` remained running with `--remote-debugging-port=0`.
- CDP endpoint `http://127.0.0.1:63712/json/version` returned HTTP 200 and identified Antigravity `2.37.0` / Chrome `152.0.7977.167`.
- CDP `/json/list` returned an empty array (`[]`): no page/renderer target was available for a real Sidebar DOM interaction or screenshot assertion.
- Obsidian Prism sidecar PID `7098` remained running; its log contains startup records through `2026-12-03T07:08:54+07:00`, but no Host attach or successful renderer E2E evidence.
- `osascript` read-only System Events window inspection failed with Accessibility permission error (`osascript is not allowed assistive access`, `-1728`).

No Host restart, process termination, ACP/provider test, ACP configuration change, user-data cleanup, or DB/session access was performed during this diagnostic. Sidebar Studio and Thought Translation settings were not changed.

**E2E disposition:** BLOCKED / NOT VERIFIED. A live CDP browser endpoint and running sidecar are not proof of renderer attachment or working Sidebar UI. Resume when Antigravity exposes a page target and the user grants the required Accessibility access; then perform the approved read-only UI acceptance and capture evidence.
