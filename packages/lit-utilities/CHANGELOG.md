# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.0.0](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.14...@uxland/lit-utilities@1.0.0) (2023-08-16)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.14](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.13...@uxland/lit-utilities@1.0.0-alpha.14) (2023-05-22)


### Bug Fixes

* update typings in dedupe ([00ffc88](https://github.com/uxland/lit/commit/00ffc881f9335ad63cf2c8687cae9426408eadba))





# [1.0.0-alpha.13](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.12...@uxland/lit-utilities@1.0.0-alpha.13) (2023-05-18)


### Bug Fixes

* avoid update 2 times due to propertiesObserver ([95701a6](https://github.com/uxland/lit/commit/95701a684319d9b3d3cfc5b2bdf1c03209116465))





# [1.0.0-alpha.12](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.11...@uxland/lit-utilities@1.0.0-alpha.12) (2023-05-18)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.11](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.10...@uxland/lit-utilities@1.0.0-alpha.11) (2023-05-17)


### Bug Fixes

* dedupe propertiesObserver mixin ([c2629eb](https://github.com/uxland/lit/commit/c2629eb87d13b116353283938f43105783259701))
* solves typings ([4e774aa](https://github.com/uxland/lit/commit/4e774aaaf294d1e39ef1a84c556ba327e0668678))





# [1.0.0-alpha.10](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.9...@uxland/lit-utilities@1.0.0-alpha.10) (2023-05-09)


### Bug Fixes

* update dependencies and fix issues with typing generation ([70fe417](https://github.com/uxland/lit/commit/70fe4175dfe186384898a4e243128f3948fe44c4))
* upgrade libraries ([c968288](https://github.com/uxland/lit/commit/c9682888a3d3fc2e730fdabcda1e84be633cb2c7))
* upgrade lit version ([557a525](https://github.com/uxland/lit/commit/557a525f3ceae6525b2bd2d336ea3feb52e6e26a))





# [1.0.0-alpha.9](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.8...@uxland/lit-utilities@1.0.0-alpha.9) (2021-10-11)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.8](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.7...@uxland/lit-utilities@1.0.0-alpha.8) (2021-10-10)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.7](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.6...@uxland/lit-utilities@1.0.0-alpha.7) (2021-10-10)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.6](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.5...@uxland/lit-utilities@1.0.0-alpha.6) (2021-10-10)


### Bug Fixes

* update for https npm registry ([43caaa7](https://github.com/uxland/lit/commit/43caaa7115605279ee77f92a89113ee8940a4941))





# [1.0.0-alpha.5](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.4...@uxland/lit-utilities@1.0.0-alpha.5) (2021-08-02)


### Bug Fixes

* **lit-utilities:** use constructor typing from @uxland/utilities ([2d17c3f](https://github.com/uxland/lit/commit/2d17c3f2fca8f80f2772c535b4a759fc9787daed))





# [1.0.0-alpha.4](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.3...@uxland/lit-utilities@1.0.0-alpha.4) (2021-07-30)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.3](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.2...@uxland/lit-utilities@1.0.0-alpha.3) (2021-07-30)


### Bug Fixes

* **lit-utilities:** add listen decorator ([da885a1](https://github.com/uxland/lit/commit/da885a152186e7280830449b33ee96655b5f23a4))





# [1.0.0-alpha.2](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.1...@uxland/lit-utilities@1.0.0-alpha.2) (2021-05-27)

**Note:** Version bump only for package @uxland/lit-utilities





# [1.0.0-alpha.1](https://github.com/uxland/lit/compare/@uxland/lit-utilities@1.0.0-alpha.0...@uxland/lit-utilities@1.0.0-alpha.1) (2021-05-25)

**Note:** Version bump only for package @uxland/lit-utilities





## 2.0.1

### Patch Changes

- f1ecb9a: Drop `@uxland/utilities` and `@uxland/browser-utilities`, unmaintained since 2024. `regions` keeps its own `invariant` and `AsyncQueue`, and `lit-utilities` implements `dedupeMixin` and exports the `Constructor` type itself. The behaviour is the same, but `dedupeMixin` no longer shares its registry with the one in `@uxland/utilities`.

## 2.0.0

### Major Changes

- 8ab5f21: Lit 3 support and cleanup.
  
  - `lit` is now a peer dependency (`^3.0.0`) instead of a dependency, so the app's own Lit is used and no second copy is installed.
  - The package no longer imports Lit at runtime.
  - `propertiesObserver` now honours the `hasChanged` declared on each reactive property (it used to read a Lit 1 private field and always fall back to strict inequality) and forwards every `requestUpdate` argument to Lit.
  - `dedupeMixin` delegates to `@uxland/utilities`, so all uxland mixins share the same registry.
  - ESM only, published from `dist/`. Deep imports keep working through the `exports` map.
  - Removed the `ramda` dependency.

# 1.0.0-alpha.0 (2021-05-25)


### Bug Fixes

* build tasks ([ee849bc](https://github.com/uxland/lit/commit/ee849bc2214a849a43d7c77fdefd1d1c43c130cc))
* reorganize exports ([5e08b44](https://github.com/uxland/lit/commit/5e08b44998179d4801ee679d03735eca90bcd9e1))
* update exports and tsconfig ([86d04b1](https://github.com/uxland/lit/commit/86d04b1a86be5bb25ae795a1154dc4de277e0fe7))


### Features

* lit-utilities library ([3dba29b](https://github.com/uxland/lit/commit/3dba29b0d0c1b6f5c1a56e00494a176a94a55299))


### BREAKING CHANGES

* lit-utilities library release
