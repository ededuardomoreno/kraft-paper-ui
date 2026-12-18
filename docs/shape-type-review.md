# M1 · Corner and primary type review

15 December 2026 · Internal review against the pinned local export. Recommendations await Edu's design approval.

## Corner geometry

[Toggle the Figma and circular outlines](evidence/corners.html) in 13 representative examples. Each card links to its Figma node. Magnification varies, so use the numerical differences to compare cases.

Of 295 nodes with at least one positive radius binding, 284 contain a fill outline. Eleven remain unmeasured. Among the measured nodes, 39 exceed 0.5 design units of sampled deviation. Of these, 36 exceed one unit, all at radii 48 and 64. Counts include reference artwork and instances. They do not count independent components or defects.

|Example|Radius|Smoothing|Peak difference in design units|
|---|---:|---:|---:|
|8161:9896 · detail_sheet|64|80%|1.384|
|2034:200554|48|80%|1.038|
|11:5534|20|80%|0.433|
|158:1014 · constrained height|20|80%|0.113|
|2034:199508 · pill|100|80%|0.012|
|2034:199510 · pill|100|80%|0.010|

**Recommendation.** Keep the numeric radius and per-node smoothing separate. Use circular curves as the comparison baseline for pills. Prioritize the 48 and 64 examples for a side-by-side review at natural size before adopting a rendering technique. Two nodes with radius 20 and identical smoothing have different curve profiles, so changing a shared radius to compensate would affect unrelated uses. No tolerance or visual exception has been approved.

The [geometry check](discovery/corners.py) samples each cubic at 128 subdivisions and checks path endpoints against a circular rounded rectangle in local coordinates. It accounts for square corners, and caps uniform pills at half the shorter side. The two unbound lower corners of 30:515 are square in its path. Estimates at 64 subdivisions differ by less than 0.002 units per node. Results are one-way sampled distances from stored outlines, excluding strokes, transforms, rasterization and interaction states. [All node measurements](evidence/corners.json) include nulls for missing outlines.

## Primary typography

The 48 primary Abc specimens contain 47 explicit links. All 47 match their linked style's cached font digest. Of those, 39 agree on the checked family, weight, size, line height, tracking and case. The eight differences below concern raw node fields. Figma can resolve inherited values differently. Keep the declared styles as the source for the shared definitions pending a rendered comparison.

|Style nodes|Specimens|Declared style|Stored specimen fields|
|---|---|---|---|
|3:853–855 · Display 3|73:1124–1126|112 px leading|120 px|
|3:868–870 · Heading 4|73:1109–1111|56 px leading|64 px|
|3:882 · Title 2 bold|73:1097|16 px leading, −1.5 px tracking|28 px leading, 0% tracking|
|3:885 · Title 1 bold|73:1094|−1.25 px tracking|0% tracking|

The unlinked specimen [73:1092](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=73-1092) matches both Title 1 semibold (3:884) and Body 2 semibold (3:887). Leave its association unresolved. Separately, 13 linked specimens have cached baseline line heights different from authored leading. These include Display 1–3, Heading 6 and Title 2 bold. Cached line metrics alone cannot establish visible clipping.

The [primary font check](discovery/primary.py) compared SHA-1 digests for 616 readable font files under the macOS user, local and system Fonts directories. No exact match was found. Different containers or versions can have different digests. No files were installed or copied.

|Specimen face|Reference digest|
|---|---|
|Manrope Medium|d80c7192f53d87e312f4fff6cd26334fd1884fc2|
|Manrope SemiBold|df0357b0377f875eab9905865e379242853b8e88|
|Manrope Bold|ee5208fcd9c5192157da398b792e1d2e147e1b29|
|Roboto Flex across four weights|7329de3dfe6bbd2dc6d17245ff041a3198c82862|

Three other Manrope metadata records use a different digest. Keep those separate from the specimen references. The [full evidence](evidence/primary.json) records widths, digests and identifiers for later checks. Prioritize [Title 2 bold](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=73-1097) for multiline review with verified fonts.

## Reproduce locally

From the project root with Python 3.14, the original Kraft Paper.fig in Downloads and the private evidence directory, run both scripts. The viewer works offline. Figma links require access.

```sh
python3 -B docs/discovery/primary.py
python3 -B docs/discovery/corners.py
```

The [rendering review](render-review.md) reconciles the eight raw metric differences with exported glyph positions, groups the larger corner deviations by source and classifies the 11 missing fill paths.
