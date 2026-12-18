# Kraft Paper UI · M0 discovery

**15 December 2026 · Partial review · Approval pending**

[Live source](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper) · [Evidence guide](evidence/README.md) · [Variable register](variables.md) · [Component matrix](components.md) · [Contrast screening](contrast.md) · [Architecture proposal](decisions/0001-platforms.md)

## Nested follow-up · 2026-12-15

[Expanded review](nested-review.md) and [category matrix](nested-matrix.md) supersede the direct-only coverage estimates below. All 23 categories have offline coverage. The 551 font differences resolve to Roboto Flex in derived layout data. Active color resolution matches all 186 earlier live samples. Rendered validation remains open.

## Local follow-up · 2026-12-15

The [offline review](local-review.md) covers direct definitions on all 23 category pages. Six previously unknown IDs belong to a soft-deleted collection and affect 994 nodes across 701 component roots. Active equivalents exist for all six. No remapping performed. Verify 551 stored font discrepancies and rendered hover contrast. Expanded instance coverage remains partial.

## Verified inventory

Figma access succeeded. All 34 pages were traversed, including 23 category pages, three whitespace separators and an empty Base Components page (156:656). The cover contains v1.1 (2571:3221) and 1.0 (2571:3220). Visibility and version authority need confirmation. A Princeton URL and Grapheec support address establish neither ownership nor endorsement.

|Scope|Sets|Variant children|Standalone components|
|---|---:|---:|---:|
|23 categories|42|1,001|10|
|Entire file including auxiliary pages|49|1,064|129|

The difference includes Illustrations (102:2217, 27 variants), Sample instances (28:461 and 31:344, eight variants combined) and four Web3 sets (28 variants). Icons contains 112 standalone components including third-party marks. Artboards 2346:836 and 588:6390 measure 1536 × 1040 and 1728 × 1040. These sizes do not establish responsive breakpoints.

## Foundations

|Collection|Mode|Verified values|
|---|---|---|
|Primitives · 2003:21152|Mode 1 · 2003:1|121 literal colors|
|Token X · 2003:21443|light · 2003:6|83 color aliases and 11 literal radii|

All 215 variables use ALL_SCOPES. Alias chains resolve locally. The radii have no explicit unit in the value field. No additional local mode, spacing scale or numeric typography collection was returned. Confirm scope restrictions, intended units and whether further themes are needed. Avoid treating every Token X value as an alias.

Of 131 local paint styles, 61 contain a paint with variable bindings. Reconcile the other 70 against intended gradients, fixed colors and legacy usage before pruning. There are 30 effect styles and one grid style, component_sheet_grid. Its sheet layout is insufficient evidence for product grids.

Typography copy at 2047:6397 describes 16 positions across Display, Heading, Titles, Body, Caption and Overline. Local definitions expand to 96 styles across two tracks and three weights. Primary display uses Manrope (9), remaining primary uses Roboto Flex (39), secondary uses Fraunces (48). The foundation labels 73:1148 and 73:1255 identify Roboto Flex and Fraunces. Confirm Manrope's role before any substitution. Primary medium ranges from Caption 1 at 10/16 to Display 3 at 104/112 px. Preserve letter spacing, variable axes and case from [text records](evidence/text.json). Normalize slash spacing only in a reviewed mapping.

## State and behavior review

|Surface|Observed|Decision or test needed|
|---|---|---|
|Buttons · 2054:12361|224 button and 192 icon button variants. Four sizes, default/hover/focus/disabled. Type includes expring_success and expiring_danger.|Preserve the spelling in source mapping. Confirm intended expiry behavior, press feedback and accessible icon names.|
|Checkboxes, radio, toggle|Explicit focused states. Radio includes indeterminate. Toggle encodes value and interaction together.|Clarify radio semantics, keyboard group navigation, disabled selection and mixed checkbox behavior.|
|Links, navigation, tags|Hover is explicit. No named focus axis value in these sets.|Specify focus appearance, keyboard activation and which tags are interactive.|
|Fields and textarea|Active and danger states. Dropdown also has active_no_focus.|Separate focus, filled value and validation. Specify label, error association and announcements.|
|Date picker, modal, tooltip|Range/single, size and direction respectively.|Define calendar keys and date constraints, modal focus entry/return, Escape and hover/focus dismissal.|
|Alerts and toast|Alerts combine severity and orientation. Toast includes Device.|Define live region priority, dismissal, timeout and pause behavior.|
|Animation and blinker|Eight timed variant roots. Button roots show hover or press triggers.|Document transition targets, duration and reduced motion. Prototype triggers cannot establish runtime behavior.|

See the component matrix for all remaining sets and defaults in the linked JSON. Across the file 136 variant roots expose reactions. Nested reactions and instance overrides need separate review. Do not assume that every Cartesian combination should exist.

## Accessibility and binding checks

Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) for web. This is a design screen. Runtime compliance remains untested.

The deeper scan covered 13 categories. Of 3,579 visible solid paint occurrences, 2,830 had direct color bindings. The 749 remaining occurrences include nested artwork and require classification. Of 682 text occurrences, 655 reported a truthy style ID. Six binding IDs outside the local inventory (846:12860–12864 and 846:12867) were subsequently traced to the old Tokens collection.

For 498 eligible text occurrences, compare opaque solid text with its nearest filled ancestor inside the component. Skip hidden or translucent ancestry. Deduplicate by page, rounded RGB pair, size and weight. Compute (lighter relative luminance + 0.05) / (darker + 0.05) using linearized sRGB. Of 186 samples, 93 fall below 4.5 to 1. This is a triage count. Large text, inactive controls, sibling overlays, masks, effects and actual rendered backgrounds require separate checks.

**Highest priority** — [Tag 214:2562](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=214-2562) and [navigation item 218:2954](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2954) pair #FDFDFC with #FBE9A5 on hover, approximately 1.19 to 1. Verify effective backgrounds and request design approval for any correction. Check 16 px link bounds against actual target spacing and exceptions. Test non-text contrast, focus visibility and obstruction, zoom/reflow, keyboard order, names and roles, screen readers and motion on approved implementations.

## Remaining work

|Priority|Gap|Closure evidence|
|---|---|---|
|P0|Source and distribution rights|Owner confirmation for design, code, fonts, icons, avatar imagery, illustrations and marks. Separate endorsement and naming review.|
|P0|Consumer scope|Validate active products, supported versions, product designs and pilot flows with Edu. See ADR 0001.|
|P1|Live cross-check|Verify offline results in Date Picker, Dropmenu, Links, List items, Logo, Indicator, Input fields, Pagination, Radio buttons and Switcher. Review 100 unmatched override occurrences and the mixed year styling.|
|P1|Design parity|Inspect rendered states, inherited variables, constraints, overrides and interaction destinations. Validate six proposed radius mappings and log accepted exceptions.|
|P1|Accessibility|Review flagged pairs and author interaction specifications with design owner. Reserve runtime tests for implementation.|
|P2|Documentation|Resolve cover version, mixed naming, scopes, display font and theme requirements.|

The first detailed scan of the ten listed pages encountered mixed font metadata. The Figma Starter call limit blocked the retry. Their component sets, properties and variant IDs are included. No design changes, implementation, license or release decisions were made.

## Review update · 15 December 2026

- [Gold label proposal](gold-review.md) covers 21 placements across three categories including default states. Verify rendering before changing Figma.
- [Provenance register](provenance.md) identifies upstream font notices and unresolved release rights.
- [Consumer source review](decisions/0001-platforms.md) identifies a loading-state specification gap and distinguishes historical product exports from confirmed client code.

- 2026-12-15 · [Gold review](gold-review.md) updated to option 3. Offline rendering verified the isolated samples. Original audit counts still describe the unmodified source.

## Remaining contrast and behavior · 15 December 2026

[Contrast review](contrast-review.md) accounts for 295 flagged placements across the original snapshot. Review 165 foreground trials and verify actual inactivity for 109 placements. The 21 gold placements retain the previous decision. [Button loading](button-loading.md) distinguishes four consumer examples from proposed acceptance tests.

## Local simulation · 15 December 2026

[Label comparison](evidence/labels.html) uses stored glyph outlines on sampled surfaces with normalized padding. Simulating the selected foregrounds raises 186 of the original 295 flagged occurrences to at least 4.5. All 109 remaining occurrences have a disabled variant in their ancestry. [Prototype review](prototype-review.md) flags eight disabled buttons for further inspection. None of the 109 are automatically exempted. No source edits or WCAG claim.

Scope by root and instance path. Text nodes 146:596 and 959:14430 require different colors for different states. Preserve eight already-black chip uses of 214:2532. Avoid changing shared text styles globally.

Run python3 -B docs/discovery/triage.py then python3 -B docs/discovery/label_review.py from the project root. With sharp available, node docs/discovery/check-labels.cjs verifies 330 isolated SVG swatches for matching outlines, foreground pixels and clear edges. This does not test runtime behavior or surrounding layers.

## Interaction review · 15 December 2026

[Source map](expiry-map.md) groups 32 expiring buttons by size and type. [Interaction specification](interactions.md) accounts for all 479 recorded actions. Internal targets omit the direct tracker layer. Behavior remains unverified in presentation mode. See [M0 decisions](m0-review.md).

## Foundation handoff · 15 December 2026

[Portability results](token-portability.md) confirm snapshot agreement for all 215 definitions. The 720 omitted fields on zero-radius bindings remain a visual check. No runtime units or technology stack selected.

## Second export and style verification · 15 December 2026

[Foundation checks](foundation-check.md) found unchanged exported content, 96 matched style definitions and 682 geometrically supported zero-radius fields. The remaining 38 have no fill path. Check clipping on avatar 31:361 and validate Fraunces independently. Include large buttons in the pilot to exercise the 800 weight.

## Scope and clipping · 15 December 2026

The [avatar comparison](avatar-check.md) supports keeping the lower zero bindings. [Product verification](decisions/0001-platforms.md) confirms three reference applications. [Rights evidence](provenance.md) remains incomplete. Do not claim endorsement, publish assets or import third-party code on this evidence.
