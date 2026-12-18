# Source and foundation checks · 15 December 2026

**Result.** The original and verification copies from Figma Desktop match across all 70 archive entries except the export timestamp in meta.json. The design canvas, thumbnail and artwork bytes match. [Comparison record](evidence/source-check.json). The integration quota prevented a fresh API query. This check compares exported content through the second save at 17:51 Central.

## Typography decisions for the pilot

Preserve explicit font settings even where the name suggests a different value. All 96 definitions matched on exact name, declared face, size, line height, tracking, case and decoration. The [style register](typography.md) pairs integration style IDs with local definition IDs in its linked JSON. Variation axes come from the earlier integration response.

|Source|Finding|Pilot check|
|---|---|---|
|3:888 · Body 2 bold|Roboto Flex ExtraBold, weight 800, 16/24 px. All 56 direct references on the Buttons page belong to large variants.|Include large alongside medium in visual tests. Do not normalize bold to 700.|
|3:873 · Heading 3 bold|ExtraBold 800, 32/40 px, −1% tracking.|Keep the percentage unit.|
|3:885 · Title 1 bold|−1.25 px tracking at 16/24 px, used in eight alerts.|Compare alert titles at normal and enlarged text sizes.|
|3:882 · Title 2 bold|−1.5 px tracking at 18/16 px.|Check clipping and wrapping before changing the tight leading.|
|Secondary track|48 Fraunces definitions. Cached preview metadata names SF Pro for all 48. No explicit text-style references to these definitions were found.|Keep Fraunces declared. Verify with approved font binaries before relying on preview geometry. No SF Pro substitution.|

[Exception records](evidence/type-exceptions.json) list style, page, containing component and text IDs. Direct references exclude instance expansion. No direct links does not establish that a font is unused.

## Zero-radius geometry

The 720 omitted corner fields occur on 241 nodes with independently controlled corners. For 682 fields the stored fill outline ends a segment at the exact corner within 0.001 design units. This supports zero radius even where the node-wide radius is positive. Preserve corner-specific bindings.

The other 38 fields belong to ten frames with no stored fill, stroke geometry or effects. Nine have clipping disabled. The remaining [avatar 31:361](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=31-361) has clipping enabled. Check its two zero-bound corners against rendered child content before approving parity. Do not infer a unit conversion from this geometry.

[Corner evidence](evidence/zero-corners.json) lists node ID, field and result. Run python3 -B docs/discovery/foundations.py from the project root with Python 3.14 and both saved exports in Downloads. The comparison fails if any non-timestamp content differs.
