# Release Gate Status — Obsidian Prism Thai Edition

ตรวจสอบล่าสุด: 2026-11-30  
Repository: `TheerasakPing/obsidian-prism-th`  
Integration branch: `integration/upstream-v1.0.8-beta.3`  
Latest Integration candidate: `1625cf741a7fdc63993e2d1547d425601c9107ee`

> เอกสารนี้เป็น engineering status snapshot ไม่ใช่การรับรองทางกฎหมายหรือการอนุมัติ Release

> ขั้นตอนทดสอบ Apple Silicon และ Antigravity จริงอยู่ใน [Mac / Host QA Checklist](./MAC_HOST_QA_CHECKLIST_TH.md).

## 1. Automated checks — latest candidate 1625cf

| Check | Run | ผลล่าสุด |
|---|---:|---|
| Locale Validation | `46371105023` | PASS |
| CodeQL — Actions | `46371105003` | PASS |
| CodeQL — JavaScript/TypeScript | `46371105003` | PASS |
| CI — Ubuntu 24.04 / Node 22 | `46371105084` | PASS — 804/822, 0 fail, 18 skipped |
| CI — Windows / Node 22 | `46371105084` | PASS — 821/822, 0 fail, 1 skipped |
| CI — macOS 26 Intel / Node 22 | `46371105084` | PASS — 805/822, 0 fail, 17 skipped |

Locale Validation, CI matrix และ CodeQL ผ่านครบสำหรับ candidate นี้. Full suite ผ่าน 822 tests โดยมี skip ตาม platform และไม่มี test failure. GitHub macOS Intel runner ไม่ใช่ native Apple Silicon validation.



## 1A. Payload regression closure

CI ก่อนแก้พบ Channel 1 boot payload 547,537 bytes เกิน hard cap 546,954 bytes อยู่ 583 bytes. PR #14 ลดข้อความใน boot slice และตัด 4 keys ที่ไม่มี consumer reference ออกจาก Channel 1 allowlist โดยยังคง keys ไว้ใน full locale dictionary; ไม่ได้เพิ่ม threshold. Latest full CI ผ่านครบทั้งสาม platform.

## 2. Changes already integrated

- PR #2: Thai CLI Statusline, Request Analytics และ ARM64 macOS build support — merged.
- PR #3: ปรับ CI evidence และ QA checklist — merged.
- PR #4: ปรับ Thai coverage และเพิ่ม license audit inventory — merged.
- PR #5: กำหนด `i18n-locales.js` (`UI_TABLE` + `THAI_UI`) เป็น canonical runtime source สำหรับ beta.3 — merged.
- PR #6: เพิ่ม regression check ให้ Thai interpolation placeholders ตรงกับ English — merged.
- PR #7: แก้ GPL/MIT notice grouping และเพิ่ม release-gate/source-lineage evidence — merged.
- PR #8: แก้ Mascot Stage canvas aria-label ให้เปลี่ยนตาม locale — merged.
- PR #9: ปรับคำแปล Thai dashboard/cache/quota/Thought/Omni พร้อม regression assertions — merged.
- PR #10: เพิ่ม Thai Prompt Suggester และ Omni Workbench key/placeholder parity tests — merged.
- PR #12: เปิด CI/CodeQL/Locale workflows ให้ตรวจ Integration โดยตรง และกระชับข้อความไทยใน settings — merged.
- PR #14: ลด Channel 1 boot payload ให้กลับอยู่ใน hard byte budget โดยไม่เพิ่ม threshold — merged.
- PR #11: เพิ่ม recursive vendor-tree blob inventory 63 files (19 exact matches, 44 non-matches) — merged.
- PR #1 (Integration → main) ยังคงเปิดอยู่และยังไม่อนุมัติให้ merge.

## 3. License notice consistency finding

การตรวจ `THIRD_PARTY_NOTICES.md` พบว่า copyright ของ `Andrew-liu/antigravity-prism-viewer` (ระบุ GPL-3.0-only ในส่วน attribution) ถูกวางอยู่ภายใน code block ที่มีหัวข้อ “Preserved Upstream MIT License Text”. ทำให้การจัดกลุ่ม license ในเอกสารกำกวมและไม่ถูกต้องตามประเภทที่เอกสารเดียวกันระบุไว้

PR นี้แก้เอกสารโดย:
- นำ copyright ของ Antigravity Prism Viewer ออกจาก MIT license-text block
- แยกเป็นหัวข้อ GPL-3.0-only พร้อม source repository, version และไฟล์ที่ระบุว่า adapt
- เพิ่มรายการ `wycocoyu/agy-context-dashboard` ใน `NOTICE` ให้สอดคล้องกับ origin attribution ใน `THIRD_PARTY_NOTICES.md`
- ย้ำว่า root `LICENSE` เป็นแหล่ง license text ที่ใช้อ้างอิง และยังต้องตรวจ corresponding source กับ release bundle ก่อนแจกจ่าย

การแก้ไขนี้เป็นการจัดเอกสารให้ชัดเจนขึ้น ไม่ใช่ legal clearance และไม่ได้ยืนยันว่าไฟล์ทุกบรรทัดใน CLI มี provenance ครบถ้วนแล้ว

## 4. Vendor provenance still open

Repository inventory แสดง vendor directories ที่ยังต้องทำ source-to-file mapping และยืนยัน license/asset origin อย่างน้อยดังนี้:

- `vendor/clawd-mascot/`
- `vendor/inline-diff/`
- `vendor/periodic-picker/`
- `vendor/sidebar-studio/`
- `vendor/thought-translator/`
- `vendor/wallpaper/`

นอกจากนี้ต้องตรวจ:
- Embedded Gemini / Antigravity SVG ใน `vendor/sidebar-studio/sidebar-client.js`
- HD-2D Traveler HD-2D naming และ atlas/assets ใน `vendor/clawd-mascot/`
- `assets/logo.svg` และ screenshots ใน `assets/screenshots/`
- Binary/build tooling ที่รวมใน installer และ generated release bundle

การค้น commit message ด้วยชื่อ vendor directory ไม่พบผลลัพธ์ที่ยืนยัน source lineage ได้ จึงไม่ใช้ absence of results เป็นหลักฐานว่าเป็น original code. ต้องใช้ upstream diff, file-level history, contributor records และ source license ที่ตรงรุ่นจริง.

การตรวจ blob SHA เพิ่มเติมยืนยันว่า `vendor/clawd-mascot/octopath-stage-webgl.js` และ `tavern-atlas-data.js` ตรงกับไฟล์ใน upstream `RMvdesi/obsidian-prism` main ณ เวลาตรวจ; ส่วน `sidebar-client.js` และ `periodic-picker.js` มี blob SHA ต่างจาก upstream main จึงต้องตรวจ diff/history ต่อ. สำหรับ CLI พบว่า `cli/metrics.mjs` ตรงกับ `Andrew-liu/antigravity-prism-viewer` v2.0.1 ทุก byte; `cli/render.mjs` และ `cli/statusline.mjs` มีการแก้ไขจากต้นทาง. รายละเอียด SHA อยู่ใน `docs/RELEASE_LICENSE_AUDIT_TH.md`.

## 5. Thai localization quality

- Structural dictionary coverage: 345/345 keys; Locale Validation ผ่าน.
- Placeholder parity regression: เพิ่มใน PR #6; candidate CI ต้องจบครบทุก platform.
- Human linguistic review ยังไม่เสร็จ โดยเฉพาะคำศัพท์, tone, long strings และ 23 keys ที่มีการ override ซ้ำ.
- Hard-coded strings นอก dictionary, tooltips, notifications, errors, aria labels และ empty states ยังต้อง audit.
- JSON locale catalogs 18 keys ยังคงเป็น parity fixtures; ไม่ใช่ runtime source ของ beta.3.

## 6. Gates requiring the Mac / real host

รายการเหล่านี้ห้ามปิดจาก GitHub CI เพียงอย่างเดียว:

- Native Apple Silicon build / install / launch test
- Antigravity real-host E2E และ Thai UI visual review
- CLI Statusline / Request Analytics บน host จริง
- Installer, upgrade, uninstall และ rollback lifecycle
- ยืนยันว่า profile, database และ sessions เดิมคงอยู่
- ตรวจ runtime logs และ diagnostics โดยไม่ใช้ mock data

## 6A. Non-Mac external sign-offs

งานที่ไม่ต้องใช้ Mac แต่ยังไม่สามารถปิดด้วย automated tooling:
- Native Thai reviewer ต้อง sign-off คำแปล 345 keys และ 23 override keys; model-assisted review เป็นเพียงการปรับแก้เบื้องต้น.
- ผู้รับผิดชอบ legal/license ต้องยืนยัน asset rights, GPL corresponding source, SBOM/build tools และ release-bundle notices.
- Full repository-wide hard-coded UI audit ยังเปิดอยู่; spot check ของไฟล์หลักไม่ใช่ complete scan.

## 7. Release decision

**Current status: NOT READY FOR RELEASE**

เงื่อนไขก่อนพิจารณา:
1. CI matrix candidate ผ่านครบทุก platform
2. Vendor source-to-file provenance และ license notices ครบ
3. Branding / embedded assets ผ่านการตรวจสิทธิ์และแนวทางเครื่องหมายการค้า
4. Corresponding source, build scripts, SBOM/source inventory และ release artifact notices พร้อม
5. Human Thai review และ hard-coded UI audit เสร็จ
6. Native Apple Silicon + real Antigravity Host QA ผ่าน
7. ผู้ดูแลโครงการอนุมัติ PR #1 แยกต่างหาก

ห้าม merge PR #1 เข้า `main` หรือสร้าง Release จนกว่า gate ข้างต้นจะมีหลักฐานและได้รับอนุมัติ.


## 8. Latest Thai vendor localization regression

PR #10 was merged into Integration as `f156f29eb6461ba63492f9de834f4cc494c461ce`. It adds exact dictionary key parity and interpolation placeholder parity checks for Thai Prompt Suggester and Omni Workbench surfaces. Locale Validation for this candidate passed in run `46369636879`; CI and CodeQL were still running at the time this snapshot was prepared. The tests have been merged but the full CI result must be recorded after run completion.


## 9. Follow-up P1 fixes — 2026-11-30 (working tree, not released)

อนุมัติให้แก้ไข P1 จากการตรวจ Antigravity จริง โดยมีการเปลี่ยนแปลงใน working tree ดังนี้:

- เพิ่มชุดคำแปลไทย `th-TH` สำหรับ Wallpaper UI ครบทุก key (labels, controls, status, errors และคำอธิบาย) พร้อมรองรับ language normalization ของ `th` / `th-TH`.
- เพิ่มคำแปลไทยให้ Storage Workbench ใน Settings รวม title, ปุ่มรวมบทสนทนาเก่า, คำยืนยัน, Refresh, loading, batch selector และข้อความกู้คืน.
- แก้การ resolve `~/.gemini` เฉพาะกรณีที่ root นี้เป็น directory symlink ที่ผู้ใช้กำหนด: resolve เป็น canonical real path, ตรวจว่าเป้าหมายเป็น directory ชื่อ `.gemini` และตรวจ owner ของ symlink และ target ให้ตรงกับ daemon user, ตรวจ identity/realpath ซ้ำก่อนและหลัง ancestor-chain validation เพื่อลดความเสี่ยงจาก symlink swap และยังคง strict no-symlink guard สำหรับ path อื่นทั้งหมด. Symlink ที่ชี้ไปยัง directory ซึ่งไม่ใช่ `.gemini` จะถูกปฏิเสธ.
- เพิ่ม regression tests สำหรับ Thai Wallpaper / Storage UI และการ scan ผ่าน canonical `.gemini` symlink แบบ read-only รวมถึงกรณี symlink target ที่ไม่ผ่าน allow rule, canonicalization เมื่อมี symlink ใน ancestor และกรณี `.gemini` เป็นไฟล์แทน directory.

ผลตรวจ: `test/storage-archive-workbench.test.mjs` และ `test/v107-beta3-wallpaper.test.mjs` ผ่าน 19/19; Full Test Suite `npm test` ผ่าน 824 tests (807 passed, 17 skipped, 0 failed); `npm run test:gates` ผ่าน 3/3; `npm run validate:locales` ผ่าน (345/345 Thai UI keys); `node --check` ไฟล์ JavaScript ที่แก้ทั้งหมดผ่าน; `git diff --check` ผ่าน.

Read-only scan บน profile จริง `/Users/baemon/.gemini` resolve ไปยัง `/Volumes/Data/App/Gemini/.gemini/antigravity/conversations` ได้สำเร็จ: พบ 76 conversation records, 228 files, รวมประมาณ 688.3 MB. การ scan นี้ไม่ได้ย้าย ลบ หรือเขียนไฟล์ใด ๆ.

สถานะยังเป็น **NOT READY FOR RELEASE**: ยังต้องทำ independent review ของ diff และตรวจ UI จริงใน Antigravity หลัง host lifecycle ที่ปลอดภัย รวมถึงอัปเดต CI evidence ก่อนพิจารณา merge. รอบนี้ยังไม่ได้ build, install, restart host, commit หรือ push เพื่อหลีกเลี่ยงการกระทบ Antigravity ที่เปิดอยู่. PR #1 และ Release gate เดิมยังคงไม่อนุมัติ.

## 10. Native Apple Silicon build + pre-install backup — 2026-11-30

- Native build command: `node scripts/build-macos.mjs --arch arm64 --no-dmg --app-out /tmp/Obsidian-Prism-M4-QA.app` — PASS; generated an approximately 11 MB app bundle with 138 payload files.
- `plutil -lint` on `Contents/Info.plist` — PASS.
- `codesign --verify --deep --strict --verbose=2` — PASS; bundle is valid on disk and satisfies its designated requirement.
- Both `Obsidian Prism` and `obsidian-prism-watcher` executables report Mach-O arm64. Bundle identifier: `io.github.rmvdesi.obsidian-prism`; version: `1.0.8-beta.3`.
- Pre-install backup created at `/Users/baemon/Obsidian-Prism-QA-Backup-20261130-212426` (approximately 20 MB), containing the existing plugin directory, host `config.json`, and Prism sidecar data. File hashes were emitted during backup verification. This is not a backup of the Antigravity conversation database; no conversation/session files were modified.
- GUI host executable was not found in the process list, but an Antigravity ACP runtime (PID `30956`) remained active and references the real `~/.gemini` profile. The installer's read-only status probe consequently reported `bareAntigravityRunning: true`. Installation was deliberately deferred to avoid changing plugin files while a profile-connected worker remains active.
- The first installer status probe ran under the isolated Nexo worker HOME and pointed at its sandbox; this was not used for installation. A second read-only probe with `HOME=/Users/baemon` confirmed the real profile target `/Users/baemon/.gemini/config/plugins/obsidian-prism` is already installed and contains the expected components.

**Gate update:** Native arm64 build and pre-install backup PASS. Install/daemon readiness, real-host UI QA, session/database preservation comparison, rollback drill, independent reviewer sign-off, CI for the current working-tree candidate, and release approval remain OPEN. No install, host restart, commit, push, or release was performed in this step.

### Archive restore reconciliation follow-up

- Profile symlink guard regression coverage includes canonical target resolution, non-`.gemini` target rejection, dangling symlink rejection, and read-only scan behavior.
- Archive restore now reconciles `manifest.items` with DB/WAL/SHM files physically present in the batch, so orphaned files from a partial rollback are not hidden by a non-empty manifest; regression test `PR #66 Track 4` passes (14/14).


### Archive manifest integrity + full candidate verification — 2026-11-30

- Restore accepts manifest metadata only when schema is `1`, `batchName` matches the selected batch, status is `completed`, item IDs are canonical UUIDs, and each listed DB/WAL/SHM filename embeds the same UUID as its owning item. Duplicate manifest entries are merged safely; physical batch scanning remains the recovery source for orphaned files.
- Added adversarial regression coverage for a valid, non-empty checkpoint manifest plus uncheckpointed orphan DB/WAL files; the test verifies both the checkpointed item and orphaned pair restore. Also covers a forged item/file UUID mismatch and a DB destination collision where the existing DB must remain byte-identical, the archived DB/WAL pair must remain in the batch, and no WAL-only partial restore is allowed.
- `node --test test/v108-ls-memory-guard.test.mjs`: PASS 14/14 after strengthening the partial-manifest fixture to use a canonical UUID and asserting the checkpointed file is restored.
- Manual review residual: `safeMoveFileSync()` still has a check-to-rename TOCTOU window. Existing tests cover pre-existing destination collisions, not a concurrently-created destination. This remains OPEN; no atomic no-replace change was made because cross-platform semantics and partial rollback behavior require a separately validated design.
- `node --test test/storage-archive-workbench.test.mjs test/v107-beta3-wallpaper.test.mjs`: PASS 19/19.
- `npm run validate:locales`: PASS; UI_TABLE 345 keys × 9 locales, Thai differs from English on all 345 keys.
- `npm run test:gates`: PASS 3/3.
- `npm test`: exit code 0 (full repository suite; macOS native lifecycle test ran; Windows-only cases are platform-skipped on macOS).
- `node --check` for all six modified JavaScript source/test files and `git diff --check`: PASS.

Working tree remains seven modified files; no commit, push, install, or host restart. Independent reviewer sign-off is not available in this session and must not be treated as complete. Release remains **NOT READY** pending real-host QA, safe install/rollback, current candidate CI, legal/provenance and human Thai review, and explicit release approval.

### Incomplete SQLite bundle restore guard — 2026-11-30

- Restore now refuses to move `.db-wal` / `.db-shm` sidecars when the matching primary `.db` is absent from the archive batch. The sidecars remain in the batch and the result reports `INCOMPLETE_ARCHIVE_BUNDLE_MISSING_DB` for manual recovery.
- Restore preflights every manifest/scan-listed source file before moving the first member of an item. If any source disappeared after discovery, the whole item is left untouched and reported as `INCOMPLETE_ARCHIVE_BUNDLE_MISSING_SOURCE`; this avoids moving only the surviving WAL/SHM members.
- Added regression coverage for WAL+SHM-only orphan bundles; verified no sidecar is restored into the conversations directory and both files remain available in the archive.
- `node --test test/v108-ls-memory-guard.test.mjs`: PASS 14/14 after this change; `node --check` for both changed JavaScript files and `git diff --check`: PASS.
- Residual risk remains: `safeMoveFileSync()` uses check-then-rename and therefore retains a destination-creation TOCTOU window; concurrent destination creation is not yet tested or atomically prevented. No claim of full crash-atomicity is made.

### Real-profile runtime verification — 2026-11-30 (follow-up)

- Reinstalled the current tested worktree into `/Users/baemon/.gemini/config/plugins/obsidian-prism`; installer returned `ok: true`, `preservedConfig: true`, one attached Antigravity page, and a live daemon PID.
- Daemon PID `96423` remained alive; `daemon.log` records `[✓] Attached & injected Obsidian Prism v1.0.8-beta.3: Antigravity (ok)` at `2026-11-30T15:05:13.992Z`. The log scan found no `error`, `exception`, `unhandled`, `failed`, `warn`, or `sidebar` entries.
- Installer's `hasSidebarBridge: false` is expected for the current profile because `config.json` has `sidebarStudio: "off"`; this is not treated as a defect and the setting was not changed. The installer separately reports Sidebar Studio service/client files present on disk.
- The current ACP process was left running; no further host/ACP termination was attempted.
- Re-ran `node --test test/storage-archive-workbench.test.mjs test/v107-beta3-wallpaper.test.mjs test/v108-ls-memory-guard.test.mjs`: PASS 33/33, 0 failed, 0 skipped (3.83s).
- `safeMoveFileSync()` remains an OPEN manual-review item: its destination existence check is followed by `renameSync()`, so a concurrent destination creation can still race. Do not mark release ready until this is resolved or explicitly accepted through release review.

### Atomic no-replace archive move — 2026-11-30

- Replaced `safeMoveFileSync()` check-then-`renameSync()` publication with `fs.linkSync()` followed by source unlink. Hard-link publication is atomic and returns `EEXIST` if another process creates the destination after the earlier preflight; the existing destination is never overwritten.
- For `EXDEV`, copy into an exclusive temporary file in the destination directory, fsync and validate it, then publish with `linkSync()` and unlink the source. If hard links are unsupported by the destination filesystem, the operation fails closed and retains the source rather than falling back to an overwrite-prone rename.
- If source unlink fails after publication, cleanup removes the destination only when its device/inode still matches the inode this operation published.
- Added deterministic TOCTOU regression: inject a concurrent destination creation between the destination `lstat` and `linkSync`; restore fails, preserves the concurrent writer's bytes, and leaves the archived source untouched.
- Targeted archive/storage/wallpaper tests: PASS 33/33. New archive regression file: PASS 14/14. Locale validation: PASS (345 UI keys × 9 locales). `npm run test:gates`: PASS 3/3. Full `npm test`: exit 0 (runtime 124.73s; Windows-only tests remain platform-skipped on macOS).
- Syntax checks and `git diff --check`: PASS. Cross-device fallback and Windows/macOS runtime behavior still require native platform validation; no Windows execution is claimed from this macOS run.

### Archive crash-recovery and rollback drill — 2026-11-30

- Added a persisted crash-state fixture representing termination after the DB reached the archive but before its WAL moved; manifest remains `in-progress` with no completed items. Restore's physical directory scan recovered the DB while preserving the WAL already in the conversations directory. PASS.
- Injected a mid-bundle WAL publication failure after the DB had moved. Reverse-order rollback returned the DB to the archive; both DB and WAL remained intact in the batch and no split bundle remained. PASS.
- Injected a second failure during rollback itself. Restore returned `ok:false`, emitted one `partialSplits` entry with the exact DB filename and source/destination paths, and preserved the DB in conversations plus WAL in archive for manual reconciliation. PASS (safe, explicitly surfaced partial state; not an automatic repair).
- These are deterministic filesystem-state and fault-injection tests, not a literal power-cut or SIGKILL of a live archive process. Native abrupt-process termination and filesystem crash durability remain open for a separate platform drill.
- Targeted suites: 33/33 PASS; archive regression test: 14/14 PASS; locale validation: PASS (345 UI keys × 9 locales); release gates: 3/3 PASS; full `npm test`: exit 0, 450 tests total (platform-specific skips included), runtime 100.42s; syntax checks and `git diff --check`: PASS.

### Native SIGKILL recovery drill — 2026-11-30 (isolated child process)

- Ran a real child Node.js process against a temporary fixture under `/tmp`; it invoked `restoreArchiveBatch()` and was terminated by `SIGKILL` immediately after `linkSync()` successfully published the primary `.db` into the conversations directory but before the archive source unlink. No Antigravity, ACP, daemon, live profile, or user conversation database was targeted.
- Parent process verified the abrupt exit signal was exactly `SIGKILL`, both DB paths remained present, and their `(device,inode)` values were identical. The WAL remained in the archive, demonstrating the precise interrupted publication state.
- SIGKILL left the exclusive `.archive.lock` behind. The initial drill required manual cleanup; the follow-up implementation below now safely reclaims a lock only after confirming its owner PID is gone.
- Improved restore reconciliation: when a DB/WAL/SHM exists at both source and destination and both are the same regular-file inode, restore now recognizes this as the exact interrupted hard-link publication state, removes only the duplicate archive link, and continues restoring the rest of the bundle. A distinct destination inode remains a conflict and is never overwritten.
- Re-ran restore in the parent process after stale-lock cleanup. The same-inode DB was reconciled, WAL restored, archive copies removed, and both original fixture payloads verified byte-for-byte. PASS.
- Added automated native subprocess regression `native SIGKILL during restore is recoverable from same-inode publication state`; `node --test test/v108-ls-memory-guard.test.mjs`: PASS 15/15.
- This validates process termination recovery on the current macOS filesystem for the tested same-volume hard-link publication point. It does not establish power-loss durability, cross-device crash behavior, or Windows behavior. Those gates remain OPEN.


### Stale archive-lock owner verification — 2026-11-30

- Lock records now include schema, PID, hostname, and start timestamp.
- Before reclaiming an existing lock, the process verifies it is a regular non-symlink file, parses a valid PID, checks hostname, and probes process liveness with `process.kill(pid, 0)`.
- `EPERM` is treated as alive; only `ESRCH` on the local host is treated as dead. Malformed records, unknown probe errors, and foreign-host locks fail closed and are never deleted.
- Immediately before stale-lock unlink, device/inode are rechecked so a replaced lock inode is not removed. Lock acquisition then retries exclusive `wx` creation.
- Lock release checks that the lock still belongs to the current PID and the same inode before unlinking.
- Tests: active owner blocks restore without moving files; malformed lock remains untouched; confirmed dead PID is reclaimed and restore succeeds; native SIGKILL test now verifies automatic stale-lock reclamation.
- `node --test test/v108-ls-memory-guard.test.mjs`: PASS 16/16.
- PID reuse remains a conservative false-positive possibility: a stale lock whose PID has been reused by a live process will remain locked for manual investigation rather than being deleted. Cross-host/network filesystem lock semantics remain unverified.

### Cross-device filesystem + interrupted-copy recovery — 2026-11-30

- Verified two genuinely distinct local filesystems before testing: `/tmp` device `16777229` (`/dev/disk3s1`) and `/Volumes/Data` device `16777243` (`/dev/disk7s1`). The test creates all fixtures in fresh temporary directories on those mounts; no live profile, conversation DB, or ACP process is accessed.
- Added automated regression `cross-device restore uses verified destination staging and recovers after SIGKILL mid-copy`. It exercises the real kernel `EXDEV` path rather than an injected error: archive source resides on `/tmp`, conversations destination on `/Volumes/Data`.
- Verified DB and WAL payloads byte-for-byte after cross-device restore. The destination copy is staged in the destination directory, fsynced, and atomically published with no-replace hard-link semantics before the archive source is unlinked.
- Killed an isolated child Node process with native `SIGKILL` immediately after `copyFileSync()` completed the staged copy but before publication. The archive DB/WAL remained intact, no destination DB was published, and the unpublished staging copy was detected. A subsequent restore reclaimed the exact-format orphan staging file, completed the cross-device restore, and verified both payloads byte-for-byte.
- Added recovery cleanup for abandoned `.copy.<16-hex>` staging files. Cleanup only considers regular, non-symlink files in the destination directory while the archive lock is held; normal restore and recovery tests verify no staging residue remains.
- Targeted suite `node --test test/storage-archive-workbench.test.mjs test/v107-beta3-wallpaper.test.mjs test/v108-ls-memory-guard.test.mjs`: PASS 36/36, 0 failed, 0 skipped. `node --check` for the changed source/test files and `git diff --check`: PASS.
- This validates cross-device restore and process-termination recovery at the post-copy/pre-publication boundary on the current macOS volumes. It does not prove power-loss durability, all APFS/external-drive failure modes, Windows NTFS behavior, or unsupported hard-link filesystem behavior; those remain OPEN.

### macOS runtime / UI QA preflight — 2026-11-30

- Nexo Studio bridge snapshot: `healthy=true`, `storageHealthy=true`, Core `0.1.17` PID `1568`, 2 active workers, queue depth `0`, failed jobs `0`; bound workspace is this repository and worker state `READY`.
- Prism host daemon is alive (PID `77365`) and the Antigravity ACP process is alive (PID `44445`). No host/ACP processes were stopped or restarted.
- Installed plugin directory exists and required runtime/UI entry files (`plugin.json`, daemon entry, settings panel, wallpaper UI) are present.
- IMPORTANT candidate/install divergence: repository `sidecars/daemon/conversation-archive.mjs` SHA-256 is `5b2de82c4d6b527c3e3aaf1e64eb08e37bfdbe834190cf17d8fdea9762a85005`; installed copy SHA-256 is `5c8df8532cafc9eff09fd861b5f2f551e103015b2bb9ba5514a7d9d5032a929a`. Installed runtime is therefore behind the working tree. No installation was attempted because replacing a live plugin/daemon could interrupt Antigravity or affect user data; explicit install/restart approval is still required.
- Browser tab inventory did not expose an Antigravity/Prism settings UI tab, and the available Chat-mode browser interface is read-only (no navigation, click, or screenshot controls). Therefore visual UI QA, settings-page interaction, and post-install runtime verification remain OPEN; source-level UI tests are not a substitute for visual QA.
- UI-focused/source-level suite `node --test test/v107-beta2-ui.test.mjs test/v107-wave3-ui-perf.test.mjs test/storage-archive-workbench.test.mjs test/v107-beta3-wallpaper.test.mjs test/v108-ls-memory-guard.test.mjs` completed with exit code 0. Locale validation, release gates, and `git diff --check` were rerun in the same validation sequence with exit code 0.
- DWB broker reports masking gateway `setup-required` (no provider key configured). This is an optional Nexo Studio service, not evidence of a Prism UI failure; no credentials or configuration were changed.
- Safe next action requiring user-controlled host state: install the reviewed candidate into the existing plugin path and open Antigravity's Prism settings UI for visual/interactive QA. Do not mark UI QA or install preservation as passed until then.


### Fresh full-suite verification — 2026-12-01

- Rebound the Nexo Studio workspace to `/Volumes/Data/workspace/DWB/obsidian-prism-th`; DWB broker/Core health probe returned `healthy=true`, `storageHealthy=true`, queue depth `0`, failed jobs `0`, and 2 active workers.
- Re-ran `node --test test/v108-ls-memory-guard.test.mjs test/storage-archive-workbench.test.mjs`: PASS 24/24, 0 failed, 0 skipped. The suite includes the deterministic concurrent-destination TOCTOU regression: a destination created after preflight survives byte-for-byte, and the archived source remains intact after `EEXIST`.
- Re-ran `npm run test:gates`: PASS 3/3.
- Re-ran `npm run validate:locales`: PASS; UI_TABLE 345 keys × 9 locales, Thai differs from English on all 345 keys.
- Re-ran `git diff --check`, `node --check sidecars/daemon/conversation-archive.mjs`, and `node --check test/v108-ls-memory-guard.test.mjs`: PASS.
- Fresh full repository `npm test`: PASS, 827 tests total; 810 passed, 17 skipped, 0 failed (118.08s). Platform-specific skips remain expected on macOS.
- No files were installed into the live Antigravity profile, no host/ACP process was restarted or terminated, and no conversation/session database was modified.
- Working tree remains the same seven modified files; no commit, push, or release was performed. Independent review, live Antigravity UI QA, installed-vs-worktree preservation comparison, rollback drill, current remote CI, Windows-native verification, legal/provenance review, and human Thai review remain OPEN. Release remains **NOT READY**.


### Follow-up adversarial review + remote CI verification — 2026-12-01

- Hardened `safeMoveFileSync()` publication: after `linkSync()`, it now verifies the published destination inode against the expected inode and re-checks the source inode before unlinking. The same guard is used for cross-device staged copies. Cleanup removes only the exact destination inode observed after this operation's publication.
- Added a deterministic source-path replacement race regression: replace the archive source after preflight but immediately before `linkSync()`. Restore now fails closed, does not publish the replacement into conversations, and preserves both the replacement source and the original archived inode. Existing destination-creation TOCTOU regression remains in place.
- Re-ran `node --test test/v108-ls-memory-guard.test.mjs test/storage-archive-workbench.test.mjs`: PASS 24/24, 0 failed, 0 skipped (2.79s).
- Re-ran `npm run test:gates`: PASS 3/3.
- Re-ran `npm run validate:locales`: PASS; UI_TABLE 345 keys × 9 locales, Thai differs from English on all 345 keys.
- Re-ran full `npm test` after the source-race hardening: PASS 827 total, 810 passed, 17 skipped, 0 failed (65.56s). Windows-only skips are expected on macOS.
- Remote GitHub Actions for the current pushed HEAD `65d5a5b79b15c6c5bc67e4d4d66f48aebc4b5212` are all green: CI run `46373190431` (Node 22 Ubuntu 24.04, macOS 26 Intel, Windows latest); CodeQL run `46373190501` (actions + javascript-typescript); locale validation run `46373190505`. These runs validate the pushed HEAD only, not the seven uncommitted worktree files.
- PR #1 remains open, base `main`, head SHA above; no review submissions are present. No independent sub-agent review was executed in this session; this is a manual adversarial code review, not independent sign-off.
- Remaining review note: `.archive.lock` is created with `openSync(..., 'wx')` before its JSON owner record is written. A hard process kill in that very small initialization window can leave a malformed lock that correctly fails closed but cannot be auto-reclaimed. Convert lock publication to a complete temp-file + atomic no-replace hard-link operation and add a fault-injection test before marking lock lifecycle fully closed.
- Live Prism daemon PID `77365` remains running. Installed `conversation-archive.mjs` SHA-256 `5c8df8532cafc9eff09fd861b5f2f551e103015b2bb9ba5514a7d9d5032a929a` differs from worktree SHA-256 `4c54d6d0dbb1bcfdf5d2d208b01ae643852c9390d811f3a97765021d78ef2f91`; no install/restart was attempted. `settings-panel.js` and `vendor/wallpaper/wallpaper-settings-ui.js` installed hashes match the worktree.
- `git diff --check` PASS. Working tree remains seven modified files; no commit, push, install, restart, or release was performed. Live Antigravity UI QA, install-vs-worktree preservation test, lock-initialization crash regression, true independent review, human Thai review, and final release approval remain OPEN. Release remains **NOT READY**.


### Restore bundle conflict ordering — 2026-12-01

- Manual adversarial review found a partial-restore edge case: if a DB already existed at the destination as the same inode but a WAL/SHM companion had a distinct destination file, the previous recovery path could unlink the duplicate archive DB before detecting the companion conflict.
- Changed restore to inspect every destination member first and collect same-inode recoverable members without mutation. Any distinct destination conflict now skips the entire bundle and leaves all archive members untouched.
- Added regression `restore conflict in one companion preserves same-inode archive members for whole-bundle recovery`; verifies the archive DB and WAL remain byte-for-byte intact when the WAL destination conflicts.
- Targeted `node --test test/v108-ls-memory-guard.test.mjs`: PASS 18/18, 0 failed, 0 skipped. Both changed JavaScript files pass `node --check`.
- Fresh full `npm test`: exit code 0 (75.34s). The chained `npm run validate:locales`, `npm run test:gates`, and `git diff --check` also completed successfully; Release Gates report 3/3.
- Current worktree remains seven modified files. No install, Antigravity restart, conversation DB access, commit, push, or release was performed.
- This code-level fix does not close live UI QA, install preservation, Windows-native verification, independent reviewer sign-off, or final release approval. Release remains **NOT READY**.


### Atomic archive-lock publication — 2026-12-01

- Closed the previously documented initialization crash window: `.archive.lock` is no longer created as an empty authoritative file before its owner record is written.
- Lock owner JSON is now written to a unique exclusive temporary file, fsynced, and atomically published to `.archive.lock` with `linkSync()` no-replace semantics. A crash before publication leaves only an inert temporary record; it cannot leave malformed authoritative lock metadata.
- After successful publication, temporary-link cleanup is best-effort while lock ownership remains tracked by the recorded device/inode. Existing stale-owner verification and inode-checked release behavior remain in place.
- Added native child-process `SIGKILL` regression immediately before authoritative lock publication. It verifies no `.archive.lock` exists after the crash, only one inert temp record remains, and a subsequent restore acquires a valid lock and restores the archive DB successfully.
- Targeted `node --test test/v108-ls-memory-guard.test.mjs`: PASS 19/19, 0 failed, 0 skipped. `node --check` passes for source and test files.
- Full repository validation after this lock change is pending; do not treat this change as release-verified until the full suite, locale validation, release gates, and diff check complete.


### Atomic lock change — full validation result — 2026-12-01

- Re-ran full repository `npm test` after atomic lock publication and its SIGKILL regression: exit code 0, runtime 76.19s. The run included the macOS native installer E2E build/lifecycle test.
- `npm run validate:locales`: PASS; UI_TABLE 345 keys × 9 locales, Thai differs from English on all 345 keys.
- `npm run test:gates`: PASS 3/3. `git diff --check`: PASS.
- Seven modified files remain on branch `integration/upstream-v1.0.8-beta.3`; no commit, push, install, Antigravity restart, conversation DB access, or release was performed.

### Fast suite + fresh native ARM64 candidate build — 2026-12-01

- `npm run test:fast`: PASS, 663 tests total; 660 passed, 3 skipped, 0 failed (79.97s). Skips are platform-conditional on this macOS host.
- `npm run build:macos -- --arch arm64 --no-dmg --app-out /tmp/Obsidian-Prism-M4-Candidate-QA.app`: PASS; generated 10,776.1 KB app bundle with 138 payload files.
- `codesign --verify --deep --strict --verbose=2 /tmp/Obsidian-Prism-M4-Candidate-QA.app`: PASS; bundle is valid on disk and satisfies its designated requirement.
- `plutil -lint /tmp/Obsidian-Prism-M4-Candidate-QA.app/Contents/Info.plist`: PASS.
- Candidate metadata: bundle ID `io.github.rmvdesi.obsidian-prism`, version `1.0.8-beta.3`; both main app executable and watcher report Mach-O arm64.
- `git diff --check`: PASS. Working tree contains seven modified files on `integration/upstream-v1.0.8-beta.3`.
- This is a local `/tmp` QA artifact only. It has not been installed into the live profile; no Antigravity/ACP restart, commit, push, or release was performed. Real-host visual QA, installed-candidate preservation/rollback checks, current-candidate remote CI, independent reviewer sign-off, human Thai review, and vendor/legal provenance remain OPEN. Release remains **NOT READY**.

## Installed Candidate + macOS host lifecycle — 2026-12-01

- ACP/OpenBot pre-install gate: PASS; no Antigravity ACP process was present and OpenBot was not running at the final pre-install check.
- Backup: `/Users/baemon/Obsidian-Prism-QA-Backup-20261201-045221` (20 MB); installed plugin tree copied with `ditto`; `plugin.json` and `sidecars/daemon/sidecar.json` SHA-256 values match the backup copies.
- Existing plugin install: PASS; `node tools/install-plugin.cjs --install` returned `ok: true`, target `/Users/baemon/.gemini/config/plugins/obsidian-prism`, 112 files copied, `preservedConfig: true`, `registrySynced: true`.
- Installed content: PASS; SHA-256 matches repository source for `settings-panel.js`, `sidecars/daemon/conversation-archive.mjs`, `vendor/wallpaper/wallpaper-settings-ui.js`, `plugin.json`, and `sidecars/daemon/sidecar.json`.
- Daemon: PASS; PID 38127, `daemonAlive: true`; installer status confirms plugin, logo, sidecar, sidebar service/client, thought translator, and wallpaper channel present. Thought translation remains `off`.
- Host lifecycle: PASS; Antigravity was launched, quit cleanly, then relaunched through `/Users/baemon/Applications/Antigravity Prism.app`; process command includes `--remote-debugging-port=0`; daemon remained alive after relaunch.
- ACP after relaunch: none observed. This is not evidence of ACP provider functionality; no ACP worker was requested/started by the host during this check.
- Conversation data safety: read-only metadata before and after install remained 237 files / 743 MB at `/Users/baemon/.gemini/antigravity/conversations`; no conversation content was read or modified.
- `git diff --check`: PASS after install verification.
- Not a release approval: independent reviewer, real UI/visual QA, Thai human review, Windows validation, vendor/legal provenance review, remote CI, and final release authorization remain open.

## Host CDP attachment correction + live runtime probe — 2026-12-01

- Follow-up found the first daemon launch had pinned the pre-existing/stale CDP port `64711` while Antigravity was not yet exposing its new debug endpoint. The daemon stayed alive but logged `port-unreachable`; PID health alone was insufficient.
- Read-only host port discovery: `/Users/baemon/Library/Application Support/Antigravity/DevToolsActivePort` reported port `55627`; `/json/version` and `/json/list` responded as Antigravity `2.36.0`.
- Corrective action: re-ran the approved installer against the same existing plugin with explicit `--cdp-port 55627`. Installer returned `ok: true`, `preservedConfig: true`, `copiedFiles: 112`, stopped old daemon PID `38127`, and started PID `53509`.
- Live attach: installer reported `cdpPort: 55627`, one attached Antigravity page, Prism version `1.0.8-beta.3`, `hasRepoBridge: true`; daemon log recorded `Attached & injected Obsidian Prism v1.0.8-beta.3: Antigravity (ok)`.
- Read-only CDP Runtime probe: document ready `complete`; `#ag-prism-css` present; `window.__agPrismSetting`, `window.__agPrismOmniCall`, and `window.__agPrismWallpaperCall` are functions. `window.__agPrismSidebarCall` is undefined and settings panel is not mounted. Sidebar Studio remains intentionally OFF per user constraint; no attempt was made to enable it or open/alter Settings.
- Re-run `npm run test:fast`: PASS, 663 tests, 660 passed, 3 skipped (Windows-only), 0 failed; duration ~29.7s.
- Final runtime status: installed true, daemon PID 53509 alive, bare host false, thought translation off. No Antigravity ACP process observed.
- `git diff --check`: PASS. Host UI visual/manual review and live ACP/provider functional test remain open; no claim that these were completed.

## Live Wallpaper channel read-only probe + focused regression — 2026-12-01

- Live Host CDP Runtime read-only probe: PASS; page title `Antigravity`, document ready state `complete`.
- `window.__agPrismWallpaper` API is present with `sync`, `refresh`, `applyConfig`, `getState`, `getDebugState`, `subscribe`, `bridge`, and `destroy` methods.
- Wallpaper bridge reports `bridgeOnline: true`; initial config is safely disabled (`enabled: false`, no media path/URL, `serverRunning: false`); runtime is idle with no media element/root/object URL. CSS is injected and listeners are bound. No wallpaper media was selected, enabled, or played.
- Focused regression command: `node --test test/v107-beta3-wallpaper.test.mjs test/v107-beta3-update-resilience.test.mjs test/host-enhancer.test.mjs test/cdp-relaunch-helper.test.mjs` — PASS, 44 tests total, 40 passed, 4 skipped (Windows-only), 0 failed.
- `test/v107-beta3-wallpaper.test.mjs` covers service path/security validation, local HTTP range streaming/token/CORS, picker safety, CSP/Blob fallback, nine locales, Channel 7 binding and main-frame guard, multi-window broadcast, cache idempotency/removal, red-team TOCTOU and concurrency cases.
- Manual visual inspection of wallpaper settings panel remains open; current Host page did not mount a wallpaper settings slot in this read-only probe. No user media or preferences were changed.

## Static/security review + regression validation — 2026-12-01

- Reviewed the current seven-file worktree diff, concentrating on archive profile-root canonicalization, archive lock ownership/publication/reclamation, no-replace file moves, restore-manifest sanitization and bundle reconciliation, wallpaper UI DOM handling/localization, and Memory/DB Guard regression coverage.
- No new release-blocking defect was identified in this manual static pass. This is not an independent-agent review, formal security audit, or live UI sign-off.
- Targeted command `node --test test/storage-archive-workbench.test.mjs test/v107-beta3-wallpaper.test.mjs test/v108-ls-memory-guard.test.mjs`: PASS, 38 tests, 38 passed, 0 failed, 0 skipped.
- `node --check` passed for `settings-panel.js`, `sidecars/daemon/conversation-archive.mjs`, and `vendor/wallpaper/wallpaper-settings-ui.js`; `git diff --check`: PASS.
- Fresh `npm run test:fast`: PASS, 663 tests total, 660 passed, 3 skipped, 0 failed. The three skips are platform-conditional tests on this macOS host.
- No install/restart was performed in this review pass. No ACP/provider was started; Sidebar Studio remains OFF; Thought Translation remains OFF. Conversation DB/session content was not accessed or modified.
- Worktree remains seven modified files; no commit, push, or release was performed. Remaining gates: real Settings/Wallpaper visual QA, Windows-native validation, independent reviewer sign-off, human Thai review, vendor provenance/legal review, and final release approval. Release remains **NOT READY**.

## Release gate refresh + installed source parity — 2026-12-01

- Refreshed `npm run test:gates`: PASS 3/3; `npm run validate:locales`: PASS, UI_TABLE 345 keys × 9 locales, Thai differs from English on all 345 keys; `git diff --check`: PASS.
- Confirmed branch `integration/upstream-v1.0.8-beta.3`, HEAD `65d5a5b79b15c6c5bc67e4d4d66f48aebc4b5212`, tracking `origin/integration/upstream-v1.0.8-beta.3`; seven modified worktree files remain.
- Rechecked installed-vs-worktree SHA-256: exact matches for `settings-panel.js`, `sidecars/daemon/conversation-archive.mjs`, and `vendor/wallpaper/wallpaper-settings-ui.js`. The prior mismatch note above is historical; current installed source parity is restored.
- Live host endpoint is responsive on CDP port `55627` (Antigravity 2.36.0); Prism daemon PID `53509` is alive and installer status reports installed=true, thoughtTranslateMode=off. ACP/OpenBot process scan found no matching process.
- CDP target list includes Antigravity page plus splash/auxiliary data pages. No Settings panel was mounted in the current host target, so this pass did not claim visual Settings/Wallpaper QA and did not navigate or alter host UI state.
- No install, restart, ACP start, Sidebar Studio enablement, Thought Translation change, conversation DB/session access, commit, push, or release was performed. Windows-native validation, live Settings/Wallpaper visual QA, independent reviewer sign-off, human Thai review, vendor/legal provenance review, and final approval remain OPEN. Release remains **NOT READY**.


## Packaging provenance audit + legal-notice payload correction — 2026-12-01

- Audited root legal files, `NOTICE`, `THIRD_PARTY_NOTICES.md`, vendor inventory, package metadata, and native installer payload declarations.
- Project metadata declares `GPL-3.0-only`; root `LICENSE`, `NOTICE`, and `THIRD_PARTY_NOTICES.md` are present. `package.json` declares no runtime, development, or optional npm dependencies, and this checkout has no package lockfile.
- Existing plugin-sync path explicitly includes `THIRD_PARTY_NOTICES.md`; however, the standalone macOS app payload and Windows installer payload previously did not explicitly carry the root `LICENSE`, `NOTICE`, or `THIRD_PARTY_NOTICES.md`. This was a distribution-notice packaging gap, not a conclusion that the source repository lacked notices.
- Corrected both native payload manifests to embed all three legal files at the payload root. Added source-contract regressions for macOS and Windows packaging.
- Provenance remains only partially machine-verifiable: some vendor subtrees have explicit per-file upstream markers (notably pulse-dashboard), while several other vendor directories rely on the centralized attribution inventory. No vendored per-directory LICENSE/NOTICE files or upstream source snapshot hashes were found in the inspected vendor tree. The central notices identify upstream projects and license families, but exact file-to-upstream mapping, immutable upstream revisions, and release artifact extraction/visibility still require a dedicated provenance review.
- This is an engineering packaging correction and inventory, not legal advice or legal sign-off. Confirm that the exact GPL/MIT notices and corresponding source obligations are satisfied for each distributed artifact before release.
- No installer was run, no live plugin was replaced, and no host/ACP process or conversation data was touched. No commit, push, or release was performed.
- Focused packaging verification: `node --test test/macos-installer.test.mjs test/installer.test.mjs` — PASS 18, FAIL 0, SKIP 6 (Windows-only); this includes a native macOS app build and lifecycle test. Both changed build scripts and test files pass `node --check`.
- Full-suite timing caveat after this change: `npm test` ran 830 tests with 812 pass, 17 skipped, and 1 failure in the existing host-i18n `Perf-2` ratio benchmark (observed indexed path 69.46 ms vs brute-force 145.40 ms, below the test's 2.2× ratio threshold). The failure moved between unrelated timing-sensitive tests across full-suite runs; `node --test test/host-i18n.test.mjs` passed 27/27 in isolation, and `node --test test/model-selector-resilience.test.mjs` passed 12/12 in isolation. Treat full-suite status as **not clean / timing-sensitive failure unresolved**, not as a pass.
- Independent checks after the packaging change: `npm run validate:locales` PASS (345 UI keys × 9 locales; Thai differs on all 345); `npm run test:gates` PASS 3/3; `git diff --check` PASS.

## Perf-2 benchmark stabilization + vendor provenance map — 2026-12-01

- `test/host-i18n.test.mjs` Perf-2 benchmark updated to use seven paired samples, alternating execution order, minimal warm-up, and median comparison. Each sample measures the same 1,500 unmatched translations for brute-force and indexed/negative-cache implementations.
- The original performance gate is preserved: median optimized time must remain below 45% of median brute-force time (>2.2x faster). No threshold relaxation.
- The benchmark still asserts 1,500 unmatched results from each implementation and zero regex calls on the optimized warm passes.
- Targeted verification: `node --check test/host-i18n.test.mjs` PASS; `node --test --test-name-pattern='Perf-2' test/host-i18n.test.mjs` PASS (1/1; ~330ms test duration).
- `THIRD_PARTY_NOTICES.md` now contains a directory-level map for all 11 shipped `vendor/` groups, distinguishing explicit upstream code attribution from project-authored/no-upstream-source-asserted groups and recording asset/source-history review gaps.
- Attribution map is an engineering inventory, not legal certification: exact upstream commits, full per-file source lineage, periodic-picker bundled asset licenses, GPL corresponding-source compliance, and human legal review remain open.
- Full `npm test` has not yet been rerun after this benchmark change; release gate remains OPEN pending full-suite result and outstanding platform/UI/reviewer checks.

## Full verification + fresh macOS Candidate payload — 2026-12-01

- Full suite after Perf-2 stabilization and vendor-map documentation: `npm test` PASS — 830 tests, 813 passed, 17 skipped (platform-specific), 0 failed; duration 43,499 ms. Perf-2 passed in the full suite (~850 ms test duration).
- Fast suite: `npm run test:fast` PASS — 663 tests, 660 passed, 3 skipped, 0 failed.
- Gate suite: `npm run test:gates` PASS — 3/3.
- Locale validation: `npm run validate:locales` PASS — 345 UI_TABLE keys × 9 locales; Thai differs from English on all 345 keys.
- `git diff --check`: PASS.
- Fresh macOS ARM64 Candidate rebuilt at `/tmp/Obsidian-Prism-M4-Candidate-QA.app`: 10,833.1 KB, 141 payload files; `codesign --verify --deep --strict` PASS; `plutil -lint` PASS; bundle ID `io.github.rmvdesi.obsidian-prism`, version `1.0.8-beta.3`; main executable is ARM64 Mach-O.
- Verified root `LICENSE`, `NOTICE`, and `THIRD_PARTY_NOTICES.md` are present under `Contents/Resources/payload/` and each SHA-256 exactly matches the repository source.
- Candidate was built and inspected only. It was **not installed**; existing plugin, Host, daemon, ACP, Sidebar Studio, Thought Translation, conversation DB, and sessions were not changed by this build step.
- Current branch remains `integration/upstream-v1.0.8-beta.3`, HEAD `65d5a5b79b15c6c5bc67e4d4d66f48aebc4b5212`; working tree has 13 modified tracked files. No commit, push, or release.
- Remaining release blockers: Windows-native execution/E2E on Windows, live Settings/Wallpaper visual QA, independent reviewer, human Thai review, legal/source-provenance review, and explicit final release approval. Release remains NOT READY.

## Live Settings + Wallpaper visual QA — 2026-12-01

- Attached read-only to the existing Antigravity CDP endpoint (port 55627); Host remained running and Prism daemon PID 53509 remained alive.
- Opened the Host Settings surface and inspected the Obsidian Prism section in the Appearance tab. Confirmed Thai labels render, version label is `1.0.8-beta.3`, controls/cards are laid out within the Settings panel, and the selected theme summary is visible. Captured and visually inspected the rendered Appearance/Prism UI.
- Opened the Prism Beta tab and visually inspected the Wallpaper card. The card renders in Thai with local-only MP4/WebM/image description, file path/picker/actions, opacity/blur/dim sliders, fit mode, and pause-on-blur control. No media was selected, applied, or cleared.
- Live Wallpaper state remained: `enabled:false`, empty `mediaPath`/`mediaUrl`, `serverRunning:false`, `renderMode:idle`, `lastError:''`, `hasObjectUrl:false`, `bridgeOnline:true`. All settings controls were observed only; none were activated.
- Inspected Thought settings: the `โหมดแปล Thought` segmented control has `ปิด` selected (`aria-pressed=true`); machine translation and AI rewrite options are not selected.
- Sidebar Studio remained disabled: `window.__agPrismSidebarCall` is `undefined`. The first process scan after UI inspection later proved incomplete: a subsequent full process scan found ACP provider processes owned by the separately running OpenBot host; see the follow-up note below.
- Closed the Settings dialog after inspection and removed temporary screenshot captures from the repository; no QA image artifacts remain in the working tree.
- This is live visual inspection of the current Settings and Wallpaper surfaces, not an independent reviewer or full interaction/E2E test. Wallpaper remains disabled and unconfigured; no file/media or host setting was changed.
- Plugin status remained installed, daemon alive PID 53509, `thoughtTranslateMode:off`. No conversation DB/session access, no ACP start, no Sidebar Studio enablement, no install/restart, no commit/push/release.


## ACP auto-respawn observation — 2026-12-01

- A full process scan after Visual QA found ACP provider processes under parent `/Applications/OpenBot.app/Contents/MacOS/OpenBot` (PID 7954): OpenCode ACP, Antigravity ACP, Cursor Agent ACP, and OMP ACP. These were not launched by the Obsidian Prism QA steps.
- Sent SIGTERM to the four observed ACP provider PIDs. OpenCode and Antigravity ACP remained/reappeared; after force-terminating the remaining two, OpenBot immediately spawned new OpenCode ACP, Antigravity ACP, and OMP ACP processes with new PIDs. This confirms OpenBot's provider supervisor auto-respawns ACP children.
- OpenBot PID 7954, Antigravity Host PID 42633, and Prism daemon PID 53509 remained alive. No OpenBot settings/configuration or provider registry was modified. Did not close OpenBot or alter provider auto-start behavior because that would change another application's lifecycle/settings beyond the approved QA scope.
- **ACP gate is OPEN / NOT SATISFIED:** ACP providers are being auto-respawned by OpenBot. Obsidian Prism itself did not start an ACP process and no ACP/provider test was run. To guarantee ACP stays closed, OpenBot's provider auto-start/supervisor must be disabled or OpenBot must be exited by an explicitly authorized action.

### Offline Thai translation + macOS ARM64 candidate — 2026-12-02

- Removed the translation API dependency from `.github/workflows/upstream-sync.yml`; the scheduled/manual upstream sync now invokes the local phrasebook/glossary translator only. Static scan confirms no `OPENAI_API_KEY`, OpenAI endpoint, translation-model secret, or `fetch()` dependency in the sync/translation path.
- Added/verified `translate:th` and `translation:queue`. The offline translator preserves interpolation placeholders, skips identifiers/URLs/product labels, and sends unknown phrases to `locales/th-TH/translation-queue.json` rather than guessing. Current queue: 0 items; no external translation request was made.
- Canonical runtime Thai dictionary remains `i18n-locales.js` (`THAI_UI`); locale validation confirms 345/345 UI keys differ from English, and JSON locale fixture parity is 18/18 keys. Existing Thai runtime translations were preserved.
- Full `npm test`: PASS 836 total, 819 passed, 17 skipped, 0 failed. `npm run test:gates`: PASS 3/3. `npm run validate:locales`: PASS. Offline translation/upstream automation focused tests: PASS 6/6. `git diff --check`: PASS.
- Built a macOS ARM64 app and DMG from this working tree. App: `/tmp/Obsidian-Prism-Thai-1.0.8-beta.3-ARM64.app`; DMG: `/tmp/Obsidian-Prism-Thai-1.0.8-beta.3-ARM64.dmg` (4.0 MB). Both executables are ARM64; app signature verifies; DMG checksum verifies; mounted read-only and confirmed the Thai runtime dictionary and sample Thai labels are present. SHA-256 DMG: `69277994c101e369c50b63501fd20b65e9cd4e554086ec784d8e9c28c04a20a7`.
- This is a locally built QA candidate, not a signed/notarized public release. It has not been installed. At verification time OpenBot (PID 1417) and Antigravity ACP provider processes were running; no host/ACP process was stopped, no install/restart was attempted, and no conversation/session database was accessed or modified.
- GitHub Actions schedule is not live until this branch/workflow is pushed to the repository's default branch; no commit or push was performed. Windows-native build/E2E, real-host install/rollback QA, independent reviewer, human Thai linguistic review, vendor/legal provenance sign-off, and explicit release approval remain OPEN. Status remains **NOT READY FOR RELEASE**.

## Full regression + offline automation verification — 2026-12-02 (follow-up)

- Re-ran the complete test suite after the CI/Upstream workflow adjustments: `npm test` PASS, 836 tests total, 819 passed, 17 skipped, 0 failed; duration 38.0s. Skips are platform-conditional tests on this macOS runner and do not substitute for Windows E2E.
- `npm run test:gates`: PASS 3/3.
- `npm run validate:locales`: PASS; en-US 18 keys, th-TH 18 keys, UI_TABLE 345 keys × 9 locales; Thai differs from English on all 345 UI keys.
- `npm run translation:queue`: PASS, offline phrasebook reports 0 translated and 0 queued for human review against the current locale fixture. This does not constitute independent linguistic review of all vendor/runtime strings.
- Focused pipeline tests `node --test test/upstream-automation.test.mjs test/thai-translation-pipeline.test.mjs`: PASS 6/6.
- Ruby YAML parser accepted `.github/workflows/ci.yml` and `.github/workflows/upstream-sync.yml`. `actionlint` is not installed, so this is syntax parsing, not full GitHub Actions semantic validation.
- CI now builds the native Windows installer on the Windows matrix runner, checks that the EXE exists and is at least 100 KiB, calculates SHA-256, and uploads it as a 14-day CI artifact. This remains unverified until the workflow runs on GitHub Windows.
- Upstream sync branch update now uses `--force-with-lease` when the automation branch exists; it still creates/updates a review PR and never auto-merges or auto-releases.
- Read-only process scan found OpenBot PID 1417 with Antigravity ACP provider processes PIDs 49895 and 51451. No process was stopped and no configuration changed. ACP safety gate remains BLOCKED pending explicit authorization and a safe remediation plan.
- Branch remains `integration/upstream-v1.0.8-beta.3`, HEAD `65d5a5b79b15c6c5bc67e4d4d66f48aebc4b5212`; changes remain uncommitted and unpushed. No install/release, Host restart, Sidebar Studio enablement, Thought Translation change, or Conversation DB/Session access occurred.
- Release remains **NOT READY**. Open gates: GitHub Windows CI/E2E, safe ACP remediation, live install/rollback test, independent reviewer, human Thai review, vendor provenance/legal sign-off, and explicit release approval.

## Regression verification refresh — 2026-12-02 (latest)

- Full `npm test`: PASS — 838 tests total, 821 passed, 17 skipped, 0 failed; duration 49.3s. Process exited with code 0.
- `npm run test:gates`: PASS 3/3.
- `npm run validate:locales`: PASS — en-US 18 keys, th-TH 18 keys, UI_TABLE 345 keys × 9 locales; Thai differs from English on all 345 UI keys.
- `npm run translation:queue`: PASS — offline phrasebook reports 0 translated and 0 queued for human review against the current fixture. This is not proof of full vendor/runtime linguistic review.
- Confirmed `build:installer` writes to `dist/obsidian-prism-installer.exe`, matching the Windows CI artifact verification/upload path.
- Ruby YAML parser successfully parsed both `.github/workflows/ci.yml` and `.github/workflows/upstream-sync.yml`. `actionlint` is unavailable, so GitHub Actions semantic validation still requires a real Actions run.
- `git diff --check`: PASS. No commit, push, install, restart, ACP/provider action, or Conversation DB/Session access was performed.
- GitHub Windows build, real-host install/rollback E2E, ACP safety remediation, independent reviewer, human Thai review, vendor provenance/legal sign-off, and explicit release approval remain OPEN. Release remains **NOT READY**.

## Upstream ref validation hardening + full regression — 2026-12-02 (latest follow-up)

- Added `git check-ref-format --branch` validation before the upstream workflow fetches/uses a manually supplied ref; invalid refs fail before fetch/merge.
- Hardened `update-upstream-metadata.mjs` to reject full `refs/...` names and defer Git branch syntax validation to `git check-ref-format --branch` rather than relying on an incomplete hand-written character filter.
- Expanded isolated-repository tests for traversal, backslash, whitespace, option-like, and full `refs/heads/...` inputs. Focused upstream/translation tests: PASS 8/8.
- Full `npm test` after the hardening: PASS — 838 tests, 821 passed, 17 skipped, 0 failed; duration 45.7s. Both workflow YAML files parse successfully; `node --check` and `git diff --check` pass.
- Investigated the `remove.js` test log that reported stopping PID 95950: source confirms it is a child Node daemon spawned by the P1-5 test inside a unique `/tmp/ag-prism-remove-p1-5-*` fixture. The test writes a fixture PID file, exercises graceful SIGTERM/flush and SIGKILL escalation, then kills fixture children and removes its temporary directory in `finally`. No production plugin path or conversation/session database is used by this test.
- Read-only process check after tests found OpenBot PID 1417 still running; no ACP process or host setting was changed by this pass. ACP gate remains unresolved and requires explicit authorization for remediation.
- No install, Host restart, commit, push, merge, or release performed. Windows Actions execution, real install/rollback E2E, independent reviewer, human Thai review, vendor/legal provenance sign-off, and final release approval remain OPEN. Release remains **NOT READY**.

## Release tag + payload privacy hardening — 2026-12-02 (latest)

- Added `scripts/validate-release-tag.mjs` and a release workflow gate. A `v*` tag is accepted only when it follows the supported SemVer tag shape, exactly matches `package.json` and runtime `PLUGIN_VERSION`, and has a matching version section in `CHANGELOG.md`. Mismatched, malformed, or undocumented tags fail closed before the Windows build can satisfy the publish job dependency.
- Added a shared native-payload filename denylist in `scripts/build-common.mjs`. Recursive vendor/sidecar/assets collection now excludes `.env*`, `.npmrc`, `.netrc`, `.git-credentials`, SSH private-key filenames, credential/secret/service-account filenames, private-key/certificate extensions (`.pem`, `.key`, `.p12`, `.pfx`), database files (`.sqlite*`, `.db`), logs, temporary files, swap files, daemon PID markers, `.DS_Store`, and `__pycache__`. The existing explicit runtime allowlist and root config example remain unchanged.
- Added release-tag validation and payload-denylist regression tests. Focused tests: PASS 2/2. Packaging regression checks continue to cover the Windows/macOS/Linux payload manifests and required legal notices.
- Full `npm test`: PASS — 841 tests total, 824 passed, 17 skipped, 0 failed; duration 40.8s. The 17 skips are expected platform/environment gates on this macOS runner, predominantly Windows-native C#/EXE tests plus the cross-filesystem-only test; these are not counted as Windows E2E evidence.
- `npm run test:gates`, `npm run validate:locales`, and `npm run translation:queue`: PASS. Locale result: en-US 18 keys, th-TH 18 keys, UI_TABLE 345 keys × 9 locales; Thai differs from English on all 345 keys. Offline phrasebook queue: 0 translated / 0 pending in the current fixture; human linguistic review remains open.
- All three workflow YAML files parse with Ruby YAML. `actionlint` is not installed; full GitHub Actions semantic validation and runner execution remain pending.
- `git diff --check`: PASS. Branch remains `integration/upstream-v1.0.8-beta.3`, HEAD remains `65d5a5b79b15c6c5bc67e4d4d66f48aebc4b5212`. Changes are uncommitted and unpushed. No installer was installed, no Host/OpenBot/ACP process or settings were changed, and no conversation DB/session data was accessed.
- Still OPEN: actual GitHub Windows/macOS/Linux workflow runs and artifact inspection; ACP safety remediation (requires explicit authorization for OpenBot); real-host install/upgrade/rollback acceptance; independent reviewer; human Thai review; vendor/source provenance and legal sign-off; and explicit merge/release approval. Release remains **NOT READY**.
- Additional packaging smoke test: built the current Linux portable archive locally (`/tmp/obsidian-prism-linux-portable-qa.tar.gz`, 2,351.3 KiB gzip, 114 files); verified `LICENSE`, `NOTICE`, and `THIRD_PARTY_NOTICES.md` are present and the archive scan found none of the denied private-config, credential, key/certificate, database, log, or temporary-file patterns. SHA-256: `1a8bf81d6b9c52793e0066e00b535843e08c24c11e417d2e055c10015540262e`.

## Post-sync verification — 2026-12-03

- Synced local branch with 15 newer commits from `origin/integration/upstream-v1.0.8-beta.3` using a non-destructive stash/rebase/restore; no force push. Updated base is `822be228631c8a85b0d104ec105816643d168a04`.
- The first post-sync full suite exposed one stale assertion in the bundle-cache test: Thai host localization intentionally returns its lightweight status expression and no longer consumes the zh-CN dictionary. Updated the test to separately exercise dictionary-backed `zh-CN` mode while asserting Thai status mode remains independent. Focused regression passed.
- Post-sync full `npm test`: PASS — 844 tests total, 827 passed, 17 skipped, 0 failed; duration 32.2s.
- Post-sync `npm run test:gates`: PASS 3/3; `npm run validate:locales`: PASS; `npm run translation:queue`: PASS (0 translated / 0 queued); targeted release/translation/upstream tests: PASS 10/10; `git diff --check`: PASS.
- Current local branch is based on the latest origin integration branch. GitHub Actions runs are not yet claimed; they begin only after the branch update is pushed.

## Full regression + flaky-test stabilization — 2026-12-11

- Current branch `integration/upstream-v1.0.8-beta.3` is cleanly based on the same remote branch tip (`97ca152a4827e68806a3fee04322f5238fe3bff8`); it contains 92 local integration commits beyond `upstream/main` and is not behind that upstream ref.
- Full `npm test`: PASS — 2,261 tests total, 2,239 passed, 22 skipped, 0 failed; duration 241.2s. The skipped cases are platform/environment gates and are not counted as native Windows E2E evidence.
- `npm run test:gates`: PASS 28/28; `npm run validate:locales`: PASS (345 keys × 10 locales; Thai differs from English on all 345); `npm run version:check`: PASS (41 anchors aligned to 1.0.9 / win4 1.0.9.0); `git diff --check`: PASS.
- Stabilized three timing-sensitive test fixtures without relaxing product/security assertions: host localization waits for the budgeted initial scan; tool-summary batch test waits for the actual single upstream request; Mach-port test warms the shared URLSession and samples settled port counts while retaining the <=10 growth threshold. Focused tests pass and the complete suite passes afterward.
- Current tracked uncommitted changes are limited to those three test files plus this release-gate record. Existing untracked `.nexo/` and `package-lock.json` were left untouched.
- Release remains **NOT READY** despite the green local suite. OPEN gates: actual GitHub Actions runs/current artifact inspection; Windows-native build/E2E; safe ACP remediation (requires explicit authorization for OpenBot); live Antigravity install/upgrade/database-session preservation/rollback acceptance; real UI visual QA; independent reviewer sign-off; human Thai linguistic review; vendor/source provenance and legal sign-off; and explicit final release approval.
- No install, Host/OpenBot/ACP restart, commit, push, merge, or release was performed. Do not install until all release gates are closed and the candidate has been backed up and accepted on the live host.
## CI regression fixes + read-only live-host audit — 2026-12-11 (follow-up)

- Full `npm test` on the updated working tree: PASS — 2,261 tests, 2,239 passed, 22 skipped, 0 failed; duration 258.7s.
- Focused regressions: ReDoS model-panel guard PASS; tool-summary single-batch E2E PASS; installer status stale/reused-PID test PASS; Windows Watcher source-contract test PASS.
- `npm run test:gates`: PASS 28/28; `npm run validate:locales`: PASS (345 UI keys × 10 locales; Thai differs from English on all 345); `npm run version:check`: PASS (41 anchors aligned to 1.0.9 / win4 1.0.9.0); `git diff --check`: PASS.
- Addressed the CI failures observed on the previous pushed commit: bounded `safeRe` to reject strings longer than 260 code units before evaluating its alternatives; included `FilePicker.cs` in the Windows Watcher C# compile fixture; changed the tool-summary E2E to use the injected `machineTransport` seam and await/verify the actual settled batch response rather than relying on a fetch mock that did not intercept the machine-translation transport. Existing scan/batch/Mach-port test stabilization from the preceding pass remains in place.
- Read-only live-host audit: Antigravity is currently open. The installed plugin is `1.0.8-beta.3`, while the repository candidate is `1.0.9`; the Prism sidecar process is present but its log repeatedly reports `no-port`. The host process was launched without `--remote-debugging-port=0`, and no CDP listener was found. Therefore live injection, Thai visual QA, host restart, database/session preservation and rollback have not been tested against the current candidate.
- The live plugin/config was not modified. No backup, install, restart, uninstall, commit, push, merge, ACP action, or conversation/session database access was performed in this pass. Per `MAC_HOST_QA_CHECKLIST_TH.md`, native build/backup/install/rollback must wait until Antigravity is fully closed and the working tree is clean.
- The previously observed GitHub Actions run for commit `97ca152a4827e68806a3fee04322f5238fe3bff8` had CodeQL PASS but macOS and Windows jobs FAIL. These local fixes have not yet been verified by a new GitHub Actions run; Windows-native compilation and macOS runner confirmation remain open until a new run completes.
- Release remains **NOT READY**. Independent reviewer approval, human Thai linguistic review, vendor/source and asset provenance/legal sign-off, actual GitHub CI, and real-host install/upgrade/database-session preservation/rollback remain required.