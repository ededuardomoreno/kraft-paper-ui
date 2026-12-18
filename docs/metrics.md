# M1 · Text and corner measurements

15 December 2026 · Internal evidence for Architecture A. No font files are included.

## Which text should reviewers compare?

Use the Fraunces specimens on the canvas. The 48 secondary style definitions declare Fraunces but their cached previews name SF Pro. Separately, 62 single-line records contain Fraunces metadata. The local static files have SHA-1 values identical to the corresponding Figma font digests.

|Face|Weight|Records|Digest|
|---|---:|---:|---|
|Medium|500|18|150243ddf761a60eec879f034b445ffc2d064f2c|
|SemiBold|600|28|cce8af5f3b035b3b72ba8b06b0f9480f1329d0d1|
|Bold|700|16|54933aaf71e38cec736f85ee0541d06ed276292a|

Matching digests establish local candidates. They do not establish redistribution rights or prove which file the browser selected. The static files cannot verify variable-axis adjustments.

The [measurement script](discovery/metrics.py) pairs each Abc specimen with exactly one secondary class by declared face, size, tracking and case. This is a metric match, independent of explicit style links. The remaining 14 records use their own metrics. The macOS in-app browser measured intrinsic single-line widths with font synthesis disabled against the export's baseline widths.

|Sample|Within 0.5 CSS px raw|Largest absolute difference|Largest after removing one trailing spacing interval|
|---|---:|---:|---:|
|48 specimens|33|2.1525 px at 73:1335|0.0725 px|
|14 other labels|9|2.0278 px at 2034:199517|0.2180 px|

Both auto and geometricPrecision gave the same summary. Subtracting one signed letter-spacing interval explains most of the width difference here. Keep the original tracking in CSS. Use raw widths for layout and the adjusted value only to diagnose differences. These measurements do not establish wrapping, baseline alignment or glyph parity.

Run `python3 -B docs/discovery/metrics.py` from the project root with Python 3.14, the pinned local export and the generated foundations. Check all three file matches before opening [metrics.html](evidence/metrics.html) locally. The report will still measure fallback text if fonts are unavailable. Manrope and Roboto Flex remain unverified.

## Sizing recommendation for review

Keep dimensions in the shared record independent of platform scaling. The [test suite](../tests/foundations.test.mjs) compares CSS declarations for 96 styles with a proportional logical-unit model at 100%, 125% and 200%. At each scale, multiply the base size and line height once. Convert percentage tracking against the scaled size and scale pixel tracking once. This is an arithmetic comparison. A native renderer still needs testing with its own accessibility settings.

Among 295 nodes with a positive radius binding, 267 store 80% corner smoothing, one stores 72% and 27 have zero or absent smoothing. Keep smoothing as node-level evidence. A radius token alone cannot specify the full curve.

|Node|Box in design units|Bound value on all corners|Stored outline starts at|
|---|---|---:|---|
|2034:199508 · details|354 × 88|100|(0, 44)|
|2034:199510 · items|163 × 72|100|(0, 36)|

For these two uniform pills, the observed start matches the smaller of the token and half the shorter side. Preserve 100 in shared data. Let the renderer fit the box and compare actual outlines before accepting a platform. Do not apply the uniform formula to mixed corners. Keep one CSS pixel per radius unit provisional and test one logical unit per design unit in a future native fixture. Review smoothed shapes separately before approving any approximation.

See the [corner and primary type review](shape-type-review.md) for measured outline deviations, the primary font scan and specimen discrepancies.
