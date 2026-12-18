# M1 foundations · Internal pilot

Edu authorized internal foundations following the M0 review on 15 December 2026. The approved scope is shared values and separate platform adapters. This first build is a web pilot. The format and CSS names are provisional.

|File|Purpose|
|---|---|
|[foundations.json](../foundations/foundations.json)|215 tokens and 96 typography definitions with original IDs, source digest, collection and mode data. Internal schema version 1.|
|[foundations.css](../foundations/foundations.css)|121 sRGB literals, 83 semantic references, 11 numeric radii and 96 opt-in typography classes. No resets or font downloads.|
|[review-map.json](../foundations/review-map.json)|186 selected foreground placements and 36 icon overrides. Match root plus path. Leave the 109 inactive candidates unchanged pending validation.|
|[preview.html](../foundations/preview.html)|Standalone searchable specimen with editable text and category filters. Preview typography depends on local font availability.|

## How to use the pilot

Include the CSS once. For a gold surface, use var(--kp-surface-primary) with var(--kp-text-black). Scope primitive overrides to an element with data-kp-foundations so semantic references recalculate there. Consult the review map before implementing a component. These overrides are deliberately separate from the raw source values and are not applied globally.

The generator preserves raw Figma paths and adds lowercase hyphenated names. Color data uses sRGB channels and retains alpha. Other targets should follow reference IDs to the literal token. Numeric radii carry no source unit. Only the diagnostic preview multiplies them by one CSS pixel.

Typography assumes a 16 px root for rem conversion, unitless line height, em for percentage tracking and rem for pixel tracking. For example, kp-type-primary-body-2-bold uses weight 800. Six overline styles use uppercase. For 16 Fraunces Medium records with no axis setting, the web mapping uses weight 500 based on the face name. The shared data leaves absent axes unspecified. No fonts are bundled. Check wrapping and optical sizing with approved binaries before accepting parity.

## Validation and limits

The [generator](../scripts/foundations.mjs) and [tests](../tests/foundations.test.mjs) use Node standard libraries. Tests cover deterministic output, source fidelity, review coverage, sampled contrast, naming collisions, invalid values, aliases, unsupported modes and units. A separate local smoke test used Happy DOM for interaction and PostCSS for syntax. Neither is a project dependency. All 15 Node tests passed on 15 December 2026.

### Browser review

Run `python3 -m http.server 48671 --bind 127.0.0.1 --directory foundations` from the project root and open [the local checks](http://127.0.0.1:48671/check.html). The [test page](../foundations/check.html) needs same-origin access to the preview. The preview itself opens offline.

The macOS in-app browser passed at 320, 390, 768, 1280 and 1440 CSS pixels after correcting headline overflow at 320. The checks compare computed swatches against 204 resolved colors, check all 11 radius mappings and verify size, line height, weight, tracking and case across 96 text styles. They also exercise search, group filtering, long text and a 32 px root size. The narrow header was visually inspected.

The local width probe detected Fraunces and indicated fallbacks for Manrope and Roboto Flex. The Typography panel reports these estimates per browser. This cannot identify font versions or prove weight and glyph fidelity. See [text and corner measurements](metrics.md) for the local Fraunces comparison. Repeat with approved fonts and compare line breaks against Figma. Physical devices, other browser engines, browser zoom and screen readers remain untested.

M0 deferrals remain active. Verify additional browsers and native sizing, font parity, inherited instance behavior and consumer compatibility. Clear asset rights before distribution. Expiring controls remain outside the pilot.

The [macOS native experiment](native-review.md) checked all 215 token values and measured 576 Fraunces layouts. Its optional multiline spacing experiment remains under review.
