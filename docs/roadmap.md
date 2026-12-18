# Kraft Paper UI · Project status

**2026-12-16 · M2 web pilot implemented, acceptance in progress · Edu owns design and product approval**

|Stage|Status|Exit evidence|
|---|---|---|
|M0 Discovery|Approved with deferrals|See [accepted deferrals](m0-review.md). [Architecture A](decisions/0001-platforms.md) approved.|
|M1 Foundations|Internal baseline accepted for specification work|Traceable token and style mappings, units, alias validation and parity fixtures.|
|M2 Accessible primitives|[Review decisions](m2/review.md) · [Draft contracts](m2/primitives.md) · [Visual review](m2/visual.md) · [21 acceptance cases](m2/acceptance.md)|Approved semantics, interaction contracts and keyboard and assistive technology tests.|
|M3 Component engineering|[Internal examples in 22 categories](m3.md)|Approved variants, responsive states, visual regression tests and consumer pilot.|
|M4 Documentation|[Implementation guide](../web/guide.html) · [Component index](../web/catalog.html)|Per-component pages, shared shell, live examples, accessibility guidance and implementation snippets.|
|M5 Distribution|Pending|Rights clearance, approved license, contribution policy, versioning and release validation.|
|M6 Integration|Pending|Consumer migration, regression checks, rollout and rollback evidence.|

## Session log

- 2026-12-15 · Preserved starter instructions, expanded the audit, captured Figma metadata and checked four consumer manifests. No Figma edits, production code, asset exports or publication.
- Local workspace initialized in the existing kraft-paper-ui folder. Git initialization was blocked by read-only .git permissions. No repository or commits created.
- Next session · Resume the ten-page detailed scan listed in the audit when Figma quota permits. Handle mixed fonts by run. Inspect both flagged hover states visually, resolve unknown bindings, verify product screens and provenance, then bring open choices to Edu. Keep M1 closed pending explicit approval.

- 2026-12-15 · [Local export review](local-review.md) completed for direct definitions across 23 categories. Six old radius IDs identified. Next check expanded instances and mixed text runs on the ten outstanding pages, confirm effective fonts, corners and contrast in rendered views, and review rights. M0 remains open.

- 2026-12-15 · [Nested review](nested-review.md) completed offline across all 23 categories. Next validate rendered hover pairs, unmatched overrides and mixed year styling. Confirm consumer priorities, rights and architecture with Edu. M0 open.

- 2026-12-15 · Edu approved product independence. Open Courier is the first intended ecosystem. [ADR 0001](decisions/0001-platforms.md) proposes portability checks. Initial integrations, architecture and M0 approval remain open.

- 2026-12-15 · Traced 21 gold label placements to an existing button precedent. Compared four consumer sources and reviewed font notices. Next review [gold labels](gold-review.md), loading semantics and [rights evidence](provenance.md) with Edu. Rendered validation, current product designs, asset permissions and architecture approval remain open.

- 2026-12-15 · [Local gold comparison](gold-review.md) covers 21 placements from 18 text nodes. Verify rendering, review the 36 visible icon placements separately and confirm final scope before source edits. No M1 approval assumed.

- 2026-12-15 · Edu selected option 3 for [gold surfaces](gold-review.md). All 63 offline swatches passed color and edge checks. M0 remains open for full-context validation, loading behavior, rights and architecture review. Figma unchanged.

- 2026-12-15 · [Contrast review](contrast-review.md) classified the full screening set and [loading proposal](button-loading.md) traced four call sites. Edu to review color candidates and loading pattern. In-context rendering, actual inactivity, consumer scope, rights and architecture remain open. M0 only.

- 2026-12-15 · Edu selected the foreground direction and visible-label loading behavior. Offline simulation and isolated rendering completed. Review [32 internal prototype links](prototype-review.md), especially eight disabled buttons. Confirm inactive semantics, rendered states, product scope, architecture and rights before closing M0. No implementation started.

- 2026-12-15 · [M0 decision brief](m0-review.md) ready for Edu. Verified 479 recorded targets and grouped 32 expiry references. Review architecture A, pilot scope and expiry deferral. Remaining validation and rights gates are listed in the brief. M0 remains open.

- 2026-12-15 · Edu approved Architecture A, the web-first pilot and expiry deferral. [Token portability](token-portability.md) verified against both snapshots. Next verify source drift, rendered mappings, product scope and rights. Production work remains gated on discovery approval.

- 2026-12-15 · Second desktop export matched the original except for export time. [Foundation checks](foundation-check.md) and [typography register](typography.md) complete for the current snapshot. Remaining review includes avatar clipping, secondary font parity, product scope, asset rights and explicit discovery sign-off.

- 2026-12-15 · Verified three reference UI repositories, reviewed rights leads and tested [avatar clipping](avatar-check.md). [Sign-off boundary](m0-review.md) proposed for Edu. M1 pending explicit approval. No Figma writes, public release or production implementation.

- 2026-12-15 · Edu authorized closing M0 for internal M1 work. [First foundation build](foundations.md) generated and tested. Browser rendering, platform units and font parity remain open. No production components, Figma edits, license selection or distribution. Git initialization remains blocked by workspace permissions.

- 2026-12-15 · [Browser review](foundations.md#browser-review) passed at five widths after fixing the 320 px heading. Preview now flags font fallback and supports pasted CSS names. Next compare Manrope and Roboto Flex with approved local fonts, verify Fraunces weights and review platform units. M1 remains internal.

- 2026-12-15 · [Text and corner measurements](metrics.md) matched three local Fraunces digests and compared 62 widths. All 15 Node tests passed. Investigate smoothed corner outlines, primary fonts and native rendering before accepting visual parity. Shared units and production outputs unchanged.

- 2026-12-15 · [Corner and primary type review](shape-type-review.md) measured 284 fill outlines, traced 47 linked primary specimens and left one ambiguous. No local primary font digest matches. Prioritize natural-size review of radii 48 and 64 and verify effective Title 2 bold metrics. Eleven outlines, primary font rendering and native behavior remain open. No production or Figma changes.

- 2026-12-15 · [Rendering review](render-review.md) confirmed all 47 linked primary text box heights, demonstrated Title 2 bold clipping risk and classified 11 unpainted nodes including two masks. The snapshot regression checks and 15 Node tests passed. Next verify primary font binaries and real multiline shaping, review the overflow recommendation with Edu and validate native units before claiming platform parity. M1 remains internal.

- 2026-12-15 · [Native review](native-review.md) passed the macOS value comparison. In 576 Fraunces layouts, 32 stress cases had adjacent glyph intersections. The experimental line-height minimum avoided them in this sample. Review spacing with Edu before adoption. iOS simulator unavailable, Android and Open Courier Mobile untested, primary binaries still unverified. No production or Figma changes.

- 2026-12-15 · [Open Courier Mobile compatibility](mobile-review.md) pinned eight source files. Two resting color pairs fall below the screening target and 11 of 36 simulated label layouts exceed the existing height. Review scoped foregrounds and flexible height before adoption. No font binary match established. Device validation remains open. No changes to consumer apps or shared values.

- 2026-12-15 · [Admin and Request review](web-review.md) passed 24 isolated CSS scenarios. Use complete colors directly and retain host theme ownership. [M1 baseline review](m1-review.md) prepared for Edu. Approval remains open. No application or Figma edits.

- 2026-12-16 · Edu’s continuation after the M1 review was interpreted as approval to begin M2 specifications. Verified 22 variant records and 21 case references. All 15 foundation tests passed. Next review mixed checkbox behavior, combined focus states, pending presentation and error recovery. No UI tests ran. Implementation and unresolved M1 design proposals remain open.

- 2026-12-16 · [M2 behavior examples](m2/behavior.md) cover 25 submission-route pairs, stale validation, retry and 64 aggregate configurations. All 13 model examples and 15 foundation tests passed. All 21 UI cases remain pending. Next review visual state combinations and mixed selection with Edu before implementation.

- 2026-12-16 · [M2 visual review](m2/visual.md) adds four static comparisons, checks disabled checkbox paths and screens 192 icon variants. Of 132 solid enabled examples, 52 fell below 3:1. Review the outer line, field spacing, scoped foreground adjustments and mixed activation with Edu. All 21 UI cases remain pending. No mappings or controls changed.

- 2026-12-16 · Screened 12 transparent icon variants across 39 hypothetical surface roles in the [M2 visual review](m2/visual.md#transparent-icon-buttons-and-focus-on-other-surfaces). No matching placements found. Dark and light outer line candidates together cover all 39 flat hosts in calculations. Edu’s visual approval and rendered testing remain open.

- 2026-12-16 · [M2 review](m2/review.md) consolidates five proposals. Screened 390 of 420 placements for focus clearance. Deferred 30 checkbox placements. All 21 UI checks remain pending.

- 2026-12-16 · Edu’s “proceed” authorized the five recommendations for the internal [web pilot](m2/web.md). Four primitives implemented under ADR 0001. 18 browser checks passed. Complete assistive technology, forced colors and design parity review before release.

- 2026-12-16 · Expanded the internal [component catalog](m3.md) to examples in 22 categories. Logo deferred. 23 catalog checks, 18 form checks and 28 Node tests passed. Full variants, parity and assistive technology remain open.

- 2026-12-17 · Added a web implementation guide, runnable quickstart and local installation instructions. Package and release decisions remain open.

- 2026-12-17 · Reworked the guide and component catalog with shared navigation, section outlines, searchable headings, and copyable installation examples.
- 2026-12-17 · Refined checkbox and radio examples from the supplied Figma screenshot. The catalog now uses live preference and delivery groups with soft hover/focus feedback and brief press motion; individual Figma states are documented for implementation rather than laid out as a showcase grid. See [M3 fidelity notes](m3.md).
- 2026-12-17 · Refined checkbox sizing from Edu’s Figma inspector capture: 16-unit base, 2-unit border and inset, 6-unit smoothed radius; 3-unit focus spread retained from the focused source layer. See [M3 fidelity notes](m3.md).
- 2026-12-17 · Replaced the single long component catalog with an overview index and 20 individual component pages in the shared documentation shell. Sidebar “Overview” is a section label; component links open their own pages. Verified the index links and rendered Button detail page. Preview: `web/components/`.
- 2026-12-18 · Restored the four installation-guide cards (Next.js, Vite, iOS, Android) with their logos and direct links. Removed hover-only preview descriptions. Added native token-mapping guides for SwiftUI and Compose; these describe app-owned adapters and do not claim native component packages. Package and native unit mappings remain open.
