# Button interaction specification · M0

15 December 2026 · Draft for Edu · [Source map](expiry-map.md) · [Loading decision](button-loading.md)

## What the export establishes

The [479 recorded actions](evidence/nested.json) divide into five non-overlapping groups. These checks establish targets and names. They cannot establish live behavior.

|Count|Source and result|
|---:|---|
|335|Placed button instances point from default to hover with matching variant properties.|
|96|Button and icon button roots match default to hover in their own sets. Two XS variants (612:6577 and 7637:5023) use press. Test them alongside the other sizes.|
|32|Expiring button roots point to four internal symbols. All 16 success sources target danger artwork. None of the four targets contains the source’s direct expiring_tracker layer.|
|12|Timeout actions. These include animation and cursor behavior. They establish no button expiry duration.|
|4|Internal canvas sources pointing to other internal symbols. Excluded from the 32 current variant roots.|

## Proposed treatment for the 32 links

|Source state|Count|Behavior to review|Acceptance test|
|---|---:|---|---|
|Default|8|Use the matching local hover visual for the same size and type on hover-capable pointers.|Enter and leave each control. Keep the tracker, semantic color and dimensions. No action fires on entry.|
|Hover|8|Avoid swapping to a second hover target. Restore the current enabled state on exit.|Move across the icon, text and boundary. No repeated transitions or progress resets.|
|Focus|8|Keep keyboard focus visible during pointer movement. Request a combined state if existing artwork is insufficient.|Tab to the control, enter and leave with a pointer, then use Enter or Space. One activation per deliberate action.|
|Disabled|8|Suppress hover and press swaps. Keep the unavailable appearance and prevent activation.|Test pointer, touch, keyboard and programmatic form submission. Verify no operation starts.|

The eight XS expiry links use press, including two disabled sources. Validate touch separately. Size alone should not determine input modality. Never turn a press into a persistent hover state.

## Timing and operation ownership

The tracker name does not specify a deadline, undo window or automatic action. Preserve the layer in the design reference. Defer expiry behavior from the initial pilot until the product owner defines the triggering event, time source, expiration outcome and recovery path. Do not treat a timeout as permission to submit an action.

The selected loading direction retains the action label and exposes progress. While pending, block duplicate work. When a response arrives, recompute availability using the current operation and product state. Test a late response after cancellation and a deadline passing during a pending action. A stale response must not re-enable an unavailable action. Keep an accessible status cue with reduced motion.

## Remaining verification

The offline scan cannot confirm how Figma resolves internal targets in presentation mode. Exercise one variant per size and type, then all eight disabled sources. Verify any proposed correction in a separately authorized design pass. The remaining 101 disabled-name placements still need runtime inactivity checks. No Figma connections have been changed.
