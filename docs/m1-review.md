# M1 · Internal review for Edu

15 December 2026 · Internal baseline carried forward into [M2 specifications](m2/primitives.md) on 16 December 2026. Separate design proposals remain open.

**Recommendation.** Accept the current internal foundation snapshot as the baseline for M2 interaction specifications. Keep public APIs, runtime selection, licensing, distribution and production adoption open. No component implementation is included in this review.

## What can carry forward

- [Foundations](foundations.md) preserve 215 variables and 96 typography styles. The CSS and JSON names remain provisional. The private source evidence is required for rebuilding.
- [Web compatibility](web-review.md) supports direct, scoped color use in Admin and Request. Keep Kraft Paper light-only until a dark palette is designed. Validate both applications before integration.
- [Rendering review](render-review.md) supports retaining declared metrics and per-node corner bindings. Preserve visible text overflow and review Title 2 bold with real fonts before multiline use. Avoid globally changing radii to compensate for smoothing.

## Decisions that can be reviewed separately

|Decision|Recommendation|Consequence|
|---|---|---|
|Fraunces wrapping|Trial the [font-based minimum](native-review.md) only for multiline use. Preserve the shared Figma scale.|The trial removed 32 stress-case collisions. Taller lines may change layout.|
|Mobile sizing|Trial 48 as a minimum with wrapping in the [mobile pilot](mobile-review.md).|11 of 36 simulated cases needed more space. Verify on actual devices.|
|Mobile foregrounds|Review text/high_em on green and danger/700 on the pale red surface as scoped candidates.|Improves sampled ratios to 7.04 and 6.19. A semantic mapping and visual approval remain open.|

## Open evidence

Manrope and Roboto Flex binaries remain unmatched. Native tests used macOS and verified static Fraunces files. iOS, Android, real app builds, screen readers, font redistribution and visual acceptance remain open. No decision above authorizes editing Figma or publishing assets.

If the baseline is accepted, start with framework-independent behavior and acceptance criteria for the labeled input, checkbox, standard button and icon-only action. Preserve the [loading direction](button-loading.md) and defer expiry behavior per [M0](m0-review.md).
