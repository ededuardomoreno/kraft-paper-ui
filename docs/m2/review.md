# M2 review · 16 December 2026

Edu’s “proceed” on 16 December 2026 was taken as approval to trial these five recommendations in the [internal web pilot](web.md). Figma, public APIs, implementation and distribution remain unchanged.

|Decision|Recommendation|
|---|---|
|Keyboard focus|Use the two-unit outer line beyond the three-unit halo where space allows. In joined controls, trial a two-unit inset line on the focused item, preserving dimensions. Check contrast against the control fill and avoid covering the label or icon.|
|Field spacing|Trial six-unit label and hint gaps for the labeled field, increasing the reference height from 96 to 100. Keep compact field compositions separate.|
|Foregrounds|Apply the [scoped trials](visual.md) only where the source fails and the candidate passes. Preserve passing colors. Check the surrounding surface for outer lines.|
|Mixed checkbox|Activate to select all eligible children, then clear eligible children. Preserve disabled selections. Keep the mixed mark visible on focus.|
|Pending actions|Retain the label or accessible icon name, keep focus and guard all activation routes. Announce progress once. Progress artwork remains open.|

## Focus clearance evidence

The 15 December export contains 420 visible placements of the four component families across the recorded compositions. These include different sizes, treatments and repeated examples. Of 390 screened placements, 309 touch a sibling box, 10 have two units of space, eight already overlap a sibling box and 63 have room under this check. The eight overlaps in Alerts need layer inspection before drawing conclusions about obstruction.

|Composition|Screened|Neighbor inside proposed clearance|Potential clipping edge|
|---|---:|---:|---:|
|Buttons|160|160|0|
|Date Picker|139|126|0|
|Pagination|37|23|0|
|Alerts|16|8|0|
|Toast|10|10|5|
|Tooltips|16|0|0|
|List items|12|0|0|

For X01 and X03, compare joined buttons 7359:1300 and 7359:1301, pagination action 963:24417 and calendar cell 8137:2494 with the spaced actions in 964:23499. Toast action 57:4822 has two units to its neighbors and four to the edge of 57:4814. Test a one-unit increase in edge clearance together with larger sibling gaps, or the inset option. Verify that the visible focus treatment follows one target through every transition.

Run `python3 -B docs/m2/clearance.py` after the nested audit to recreate [placement records](../evidence/m2-clearance.json). The screen expands instance bounds by five design units, or two around a 24-unit checkbox frame. It compares visible sibling bounding boxes at each ancestor through the composition root and flags nearby frame edges with frameMaskDisabled set to zero. A bounding box can include empty space or decoration. Only a rendered check can confirm obstruction. Six 20-unit checkboxes and 24 nested Dropmenu placements are deferred because their internal geometry needs separate verification.

[Contracts](primitives.md) · [Behavior examples](behavior.md) · [Visual comparisons](../evidence/m2-focus.html) · [21 pending UI cases](acceptance.md)
