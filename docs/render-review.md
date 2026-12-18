# M1 · Rendering review

15 December 2026 · [Interactive comparison](evidence/render-review.html) · [Node measurements](evidence/render-review.json)

## Title 2 bold needs room below the baseline

**Recommendation for Edu.** Preserve the declared 18/16 style in the shared data. Keep overflow visible around this style and avoid a fixed 16-unit clipping container. Before selecting it for multiline use, review wrapped copy with descenders and accents at default and enlarged text sizes using a verified Roboto Flex file. A revised leading value would be a design change.

|Saved text|Line box|Vertical ink bounds|Result|
|---|---:|---:|---|
|Title 2 bold · 3:882 · Rag 123|16|1.101–18.002|Lowercase g extends 2.002 units below the box|
|Title 2 bold · 73:1097 · Abc|16|0.758–14.407|Fits|
|Title 1 bold · 3:885 · Rag 123|24|5.859–20.883|Fits|
|Title 1 bold · 73:1094 · Abc|24|5.531–17.703|Fits|
|Title 1 bold · eight alert text nodes|24|5.375–17.703|All fit|

The review page uses exported glyph outlines to demonstrate the effect of clipping. Repeating the line and applying a clip are diagnostic simulations. The export does not establish a clipping defect in any deployed component. No verified primary font file was available for browser shaping or real multiline tests.

## Reconciling the eight specimen differences

Each of the 47 explicitly linked primary Abc nodes has a stored box height equal to the declared style line height. This includes Display 3 at 112, Heading 4 at 56 and Title 2 bold at 16. Some raw node fields and cached font line heights disagree with these box heights. Keep all three measurements distinct.

For each adjacent pair, subtract the preceding glyph's advance multiplied by font size from the difference in x positions. Across 94 pairs, the largest absolute difference from declared tracking was 0.0512 design units. This residual may include shaping and rounding. Title 2 bold measured −1.491 and −1.500, and Title 1 bold measured −1.250 and −1.242. Both agree closely with their negative tracking declarations. Keep the linked styles unchanged. The unlinked 73:1092 still has two possible matches.

## Corner scope and masks

The 39 outlines with sampled deviation above 0.5 units reduce to nine source nodes when grouping explicit symbol references. The 30 radius-64 records are one detail_sheet definition and 29 instances. All six radius-48 records are color or type specimen frames. The three radius-32 records represent the cover, a section definition and its instance. Review the sheet and specimen styling independently of product controls. The threshold only prioritizes review. No global radius adjustment or extra rendering dependency is recommended on this evidence.

The viewer compares four saved paths with CSS at one design unit per CSS pixel and a shared diagnostic color. The 11 nodes with no fill outline have no visible fill, stroke or effect in the pinned snapshot. Nine disable clipping, including six organization wrappers and three date wrappers. Two require child clipping.

- **31:346** clips the 30 × 32 group at radius 4. The upper image has a radius of 5 and the tag below has a radius of 2. The tag overlaps the image by two units. Preserve the inner clip separately from the outer wrapper's radius 6. The comparison isolates the child silhouettes and omits the original photo and text.
- **31:361** clips the avatar above its tag. Preserve the upper radii of 6 and lower radii of zero. See the [prior avatar comparison](avatar-check.md).

All 295 positive-radius nodes are accounted for. Only the 284 with paths have numerical outline comparisons. The other 11 were classified by paint and clipping behavior.

## Repeat locally

Use Python 3.14 from the project root with the pinned export and private evidence. Run the following in order.

```sh
python3 -B docs/discovery/primary.py
python3 -B docs/discovery/corners.py
python3 -B docs/discovery/render_review.py
node scripts/foundations.mjs --check
node --test tests/foundations.test.mjs
```

The [review script](discovery/render_review.py) computes extrema of glyph paths in local coordinates and checks the snapshot for changes in overflow, tracking, box heights, symbol grouping and mask behavior. These assertions are separate from the 15 Node tests. Keep generated evidence private.
