---
'@uxland/regions': patch
'@uxland/lit-utilities': patch
---

Drop `@uxland/utilities` and `@uxland/browser-utilities`, unmaintained since 2024. `regions` keeps its own `invariant` and `AsyncQueue`, and `lit-utilities` implements `dedupeMixin` and exports the `Constructor` type itself. The behaviour is the same, but `dedupeMixin` no longer shares its registry with the one in `@uxland/utilities`.
