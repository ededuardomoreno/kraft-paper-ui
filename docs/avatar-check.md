# Avatar clipping · 15 December 2026

**Preserve the two zero-bound lower corners.** The 30 × 27 frame uses radii 6, 6, 0, 0 clockwise from the top left. Its child has radius 4 on all corners. The dark tag overlaps the final four design units. A uniform radius of 6 leaves a seam at the join.

![Top row shows the isolated base. Bottom row includes the overlaid tag. Columns compare lower radii 0, 4 and 6.](evidence/avatar-check.png)

|Lower radius|Base pixels changed|With tag|Interpretation|
|---|---:|---:|---|
|0|0|0|Source binding and comparison baseline|
|4|0|0|The child outline already rounds these corners. Identical pixels do not establish the intended binding.|
|6|3,824|234|Top radius applied uniformly cuts into both lower edges.|

The [sample symbol 31:360](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=31-360) contains frame 31:361, base 31:362, initials 31:363, tag 31:364 and text 31:365. Variables 2005:21700 and 2005:21692 supply the upper and lower frame radii. The base uses 2005:21698. No direct instance references to this sample symbol were found in the snapshot.

These are controlled offline comparisons at 20× scale using exported child paths, glyphs and simulated circular clips. Counts compare RGBA pixels with the zero-bound baseline. The image is downsampled for reading. This identifies the regression risk without asserting a pixel match to a live Figma render. The other 36 corners without fill paths belong to nine non-clipping frames. No visual reason to replace zero bindings was found.

Reproduce from the project root with python3 -B docs/discovery/avatar.py and node docs/discovery/check-avatar.cjs with sharp available. Keep the generated files local.
