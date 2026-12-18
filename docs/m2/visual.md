# M2 · Focus and icon contrast

16 December 2026 · Owner for design review is Edu. All changes below are proposals. The baseline is the 15 December local Figma export.

[Compare four static studies](../evidence/m2-focus.html) · [Inspect all icon records](../evidence/m2-icons.json) · [Acceptance plan](acceptance.md)

## Keyboard focus

I recommend a two-unit outer line in `text/high_em` (#100C20) around the existing three-unit halo. Where the halo is absent, leave three units of the host surface visible. This preserves the soft colors while giving keyboard users a distinct edge. The line measures 18.83:1 against `surface/surface_0` (#FDFDFC). Other backgrounds require separate checks. These are design units.

|Combination|Observed layers|Proposed behavior|
|---|---|---|
|Hover and focus|Button 187:2780 and 191:1684 share #FBE9A5. Focus adds a soft shadow with no hard outline.|Keep the line while hovered. A shadow alone is easy to miss.|
|Icon focus|206:1973 has a #D5D4FC halo at 1.41:1 against paper and a white glyph at 1.19:1 against gold.|Keep the lavender halo. Use the dark line and a black glyph.|
|Pending and focus|The pilot action sets lack loading artwork.|Keep focus on the original action, retain its label or icon, show progress alongside and block repeat activation. Progress artwork remains open.|
|Error and focus|Active field 152:640 and danger field 175:893 have halos at 1.15:1 and 1.21:1 against paper. Both have zero stroke weight and no stroke geometry.|Keep the danger fill, pink halo and visible correction message. Add the focus line independently. Active alone does not establish keyboard focus.|
|Mixed and focus|Checked and unchecked focus bases 2530:23141 and 2530:23145 have halos at 1.41:1 and 1.16:1. The checked tick measures 3.06:1 against its base. Mixed mark 2530:23130 measures 2.04:1 against 2530:23129.|Keep the bar shape. Try color/success/800 for 4.77:1. Add the line without changing selection.|
|Disabled and selected|Disabled 343:5007 contains the same check path as checked (2530:23138 and 2530:23134). Indeterminate_disabled 343:5012 matches the mixed bar (2530:23149 and 2530:23130).|Preserve the current mark. For unchecked-disabled, review the gray base without a mark. A distinct unchecked-disabled example is missing in this pilot.|
|Forced colors|The export establishes light-mode artwork only.|Use a system outline and visible marks that survive suppressed shadows. Verify with the host palette.|

### Space around the control

The line extends five units beyond the base. In 152:696 the label ends at 16, the field spans 20–76 and the hint starts at 80. The proposed line enters each adjacent text box by one unit. I recommend testing six-unit gaps, increasing the reference height from 96 to 100. A tighter alternative keeps the height and reduces the inner halo to two units, changing the source treatment and leaving no clearance. Check wrapping and zoom before adopting either.

The 18-unit checkbox base sits inside a 24-unit frame. Allow two units of overflow on each side for the 28-unit focus treatment. Test clipping in dense rows and near viewport edges.

## Icon-only actions

Of 192 variants in [206:1852](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=206-1852), 48 carry a disabled label and 12 further variants need a host background. Of the remaining 132, 80 reach the project’s 3:1 non-text target and 52 fall short. None of these 52 roots are in the M1 icon review map.

|Foreground|Surface under surface/|Count|Source ratio|Proposed foreground|Trial ratio|
|---|---|---:|---:|---|---:|
|text/white|primary|4|1.25:1|text/black|16.55:1|
|text/white|primary_accent_3|8|1.19:1|text/black|17.30:1|
|text/danger_em|danger_accent_2|8|2.56:1|color/danger/700|3.76:1|
|text/success_em|success_accent_2|8|2.04:1|color/success/800|4.77:1|
|text/success_em|success_accent_1|4|2.86:1|color/success/800|6.70:1|
|text/success|success_accent_1|16|2.50:1|color/success/800|6.70:1|
|text/success|surface_0|4|2.68:1|color/success/800|7.17:1|

Limit any approved adjustment to the affected glyphs. Avoid changing shared text roles globally. Check the 12 transparent variants on their actual host surfaces. Review disabled legibility separately.

## Transparent icon buttons and focus on other surfaces

The 12 transparent default variants span three quaternary treatments and four sizes. No direct instance targeted those roots and none appeared in the 3,076 recorded placements. The [host matrix](../evidence/m2-hosts.json) therefore models possible backgrounds. It groups the four sizes by foreground and covers 39 opaque surface roles, including aliases and disabled roles. These 117 comparisons do not establish actual product usage.

|Default icon|Source roles reaching 3:1 out of 39|Trial|Trial roles reaching 3:1 out of 39|
|---|---:|---|---:|
|Neutral|35|Keep text/high_em|35|
|Danger|22|color/danger/700|26|
|Success|4|color/success/800|26|

On surface_0, keep the neutral and danger glyphs at 18.83:1 and 4.00:1. Try success/800 to raise the success glyph from 2.68:1 to 7.17:1. Check hover and focus separately because they introduce their own fills. On surface/black the original success glyph reaches 7.71:1 and the trial drops to 2.88:1. Preserve passing colors where possible. Where both options fall short, review a filled action on the actual host. Use unrounded values for decisions. On secondary_accent_3 the success trial measures 2.9962:1 and falls short.

For the outer focus line, try text/high_em on the 35 passing roles and text/white on the remaining four. White measures 20.63:1 on black and neutral_alt_black, 17.45:1 on surface_high_em and 11.35:1 on disabled_high_em. These measurements concern the background around a focused control. They imply no change to disabled behavior. Verify the line against adjacent halos and test images, gradients and overlays separately.

## Reproduction and limits

Run `python3 -B docs/m2/visual.py` from the project root with the pinned export and discovery tools available. The private evidence files above are generated locally under docs/evidence. Keep them out of distribution.

The script resolves bound variable aliases to rounded 8-bit sRGB and compares the glyph override with the root fill before rounding ratios. It also compares disabled mark paths. The viewer omits soft shadows and surrounding content and approximates spread with strokes. These measurements cannot establish rendered visibility, interactive behavior or accessibility conformance. All 21 UI cases remain pending.
