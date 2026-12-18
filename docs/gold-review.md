# Design review · Gold surfaces · 15 December 2026

**Selected by Edu · 15 December 2026 · Option 3, black labels and visible black icons.** Preserve both existing gold surfaces. Use text/black (2003:21498) for the 21 text placements below in place of text/white (2003:21499). Keep both global token values unchanged. Apply black locally to the 36 visible icon instances. Preserve hidden slots.

The medium primary button already uses this pairing in Figma. Default 187:2589 and hover 187:2780 provide direct precedents. Focus 191:1684 retains black. Disabled 191:1698 has a different treatment and is outside this proposal.

|Surface ID|Gold|Current ratio|Selected ratio|Button reference|
|---|---|---:|---:|---|
|2003:21549|#FAE48E|1.246|16.553|187:2592|
|2054:13310|#FBE9A5|1.193|17.301|187:2783|

The proposed ratios come from observed black label pairs on the same backgrounds. They assume unchanged opacity and background. Check the actual rendered label, icon, focus indicator and state distinction before accepting a change. The 21 placements are part of the 295 flagged occurrences. This review covers only this color combination.

## Scope

[Snapshot evidence](evidence/nested.json) filtered by direct foreground and surface IDs. The text path may include nested instances. Inspect shared label overrides before editing a master.

|Category|Variant|Text path|Background|
|---|---|---|---|
|List items|[2107:3758](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=2107-3758)|2107:6982/214:2516|#FAE48E|
|List items|[2107:3767](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=2107-3767)|2107:3773|#FAE48E|
|List items|[2107:3812](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=2107-3812)|2107:6952/214:2532|#FAE48E|
|List items|[2107:3821](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=2107-3821)|2107:3827|#FAE48E|
|List items|[2107:3866](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=2107-3866)|2107:6917/214:2532|#FAE48E|
|List items|[2107:3875](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=2107-3875)|2107:3881|#FAE48E|
|List items|[831:11691](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=831-11691)|831:11697|#FAE48E|
|List items|[831:11700](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=831-11700)|831:11706|#FAE48E|
|List items|[831:11709](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=831-11709)|831:11715|#FAE48E|
|Tags|[214:2514](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=214-2514)|214:2516|#FAE48E|
|Tags|[214:2530](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=214-2530)|214:2532|#FAE48E|
|Tags|[214:2562](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=214-2562)|214:2564|#FBE9A5|
|Tags|[214:2578](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=214-2578)|214:2580|#FBE9A5|
|Top Navigation|[218:2746](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2746)|218:2748|#FAE48E|
|Top Navigation|[218:2762](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2762)|218:2764|#FAE48E|
|Top Navigation|[218:2778](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2778)|218:2780|#FAE48E|
|Top Navigation|[218:2794](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2794)|218:2796|#FBE9A5|
|Top Navigation|[218:2810](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2810)|218:2812|#FBE9A5|
|Top Navigation|[218:2826](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2826)|218:2828|#FBE9A5|
|Top Navigation|[218:2938](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2938)|218:2940|#FAE48E|
|Top Navigation|[218:2954](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2954)|218:2956|#FBE9A5|

## Local comparison · 15 December 2026

[Compare all 21 placements](evidence/gold.html) · [Icon bindings](evidence/gold-icons.json)

The original and text-only alternatives remain in the comparison. Black labels alone leave low-contrast icons. Option 3 keeps gold surfaces and aligns visible icon colors with the labels. This decision covers only the listed placements. It does not authorize changes to global tokens or shared icon masters.

[Scoped mappings](evidence/gold-scope.json) list 18 text nodes and 36 icon instance overrides. Three additional list placements inherit the tag labels with icons hidden. Recheck the source digest, bindings and affected instances before any future edit. Figma is unchanged.

## Validation

Run python3 -B docs/discovery/gold.py from the project root with the pinned snapshot. For an optional offline render check use node docs/discovery/check-gold.cjs with sharp available. The test renders isolated outlines with explicit fills via librsvg, checks expected colors and horizontal edges, and produces a temporary contact sheet. All 63 samples passed after replacing text box widths with glyph advances. The sheet was visually reviewed. Browser layout and in-context Figma parity remain unverified.
