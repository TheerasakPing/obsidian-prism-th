# Usage Ledger Implementation Notes

The following implementation rationale was moved out of the runtime module to keep the legacy module within the upstream size ratchet. Runtime behavior is unchanged.

- `usage.mjs:164` — Public queue remains a snapshot barrier for all outstanding writes. Its
- `usage.mjs:165` — setter also preserves the legacy test/caller ability to suspend new work.
- `usage.mjs:169` — Fail explicitly instead of retaining an unbounded number of projected
- `usage.mjs:170` — requests while a disk is slow. Callers can retry on a later refresh.
- `usage.mjs:202` — Keep oversized legacy metadata recoverable without reading/copying
- `usage.mjs:203` — it into memory. New checkpoints are bounded, so this happens once.
- `usage.mjs:215` — Enter the per-conversation queue before the first asynchronous stat.
- `usage.mjs:216` — Otherwise a later disk import could overtake this older observation.
- `usage.mjs:242` — Keep the last same-account/day result as a visibly stale fallback
- `usage.mjs:243` — while a potentially expensive disk-backed summary is rebuilt.
- `usage.mjs:278` — Repeated settled-conversation polls often produce the same bounded row
- `usage.mjs:279` — set. Remember a verified signature for each recently touched SQLite
- `usage.mjs:280` — ledger so those polls neither start workers nor reread large databases.
