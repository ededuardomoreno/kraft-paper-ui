# M0 · Nested instance review · 15 December 2026

[Category matrix](nested-matrix.md) · [Observations](evidence/nested.json) · [Earlier direct pass](local-review.md)

## Findings for design review

1. **Hover labels.** [Tag](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=214-2562) and [navigation](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=218-2954) both bind text/white (2003:21499) to surface/primary_accent_3 (2054:13310). The latter resolves to color/primary/400. The 12 and 16 px labels have 1.193 to 1 contrast. Neither sibling icon overlaps the label horizontally. Confirm in a rendered view. Proposed review direction is to retain the gold surface and test an existing darker text role locally on those variants before considering global token edits.
2. **Typography.** All 551 direct family differences have derived layout metadata matching the linked Roboto Flex family. Retain the raw records for traceability. No evidence here requires introducing four extra font dependencies. The range picker 8137:4069 has an actual mixed example at 8137:3293 / 5756:10444 / 146:596. The first ten characters use Roboto Flex SemiBold, the four year digits use Manrope Bold. Both share a color pair. Resolve whether year emphasis is intentional. Stored contrast is 1.948 to 1, active bindings give 16.374 to 1.
3. **Radii.** Across 994 direct nodes, all 3,752 explicit corner fields match their historical values. Each of six old IDs has a matching active candidate. Preserve geometry and review rebinding separately. No changes applied.
4. **Motion.** All 479 non-deleted actions across the file point to existing swap targets. Counts include 456 hover, 11 press and 12 timeout actions. Timed cycles include 45:162 ↔ 45:164 and the sequence beginning at 1445:16315. Specify reduced motion and keyboard equivalents before implementation.

## Coverage and uncertainty

Expanded 3,076 instance placements, including 1,258 nested placements, across all 23 categories. All targets resolved. The traversal joins override paths, derived layout data, visibility assignments and symbol swaps. It leaves 100 unmatched override occurrences in Alerts, Avatars, Date Picker, Dropmenu, Pagination and Modals. Their paths may refer to alternate symbol trees. None directly contained text data. Some affected paints and dimensions, so these six categories warrant visual checks.

The 13 pages previously sampled live match both text counts and eligible pair counts per page. Active token resolution reproduced foreground and background for 186 of 186 earlier samples, versus 181 using stored colors. The other ten pages have offline coverage only. Counts across passes overlap.

Of 848 opaque text and ancestor pairs, 63 changed when resolving bound colors. This moved 25 above the screening cutoff. The remaining 295 below 4.5 include repeated uses, inactive controls and potentially large text. Review against [WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum) with actual geometry and applicability. No runtime verdict. Transparent layers, sibling backgrounds, instance-level effects and untested property combinations need rendered checks. No current live screenshots were obtained in this pass.

## Reproduction

From the project root run python3 -B docs/discovery/inspect_fig.py followed by python3 -B docs/discovery/nested.py with Python 3.14 and the original Downloads snapshot. The shared snapshot reader pins its SHA-256. The second command checks live sample parity, corner values, destinations and label bounds.

Evidence arrays follow the matrix header for summary. Pairs store category, root, text path, background path, stored text and background hex, stored ratio, two binding lists, layout fonts, resolved text and background hex and resolved ratio. Placements store category, root, path, target, override count and visibility/opacity eligibility. Mixed stores category, root, path, style ID and length groups, and fonts. Unused stores category, instance path and unmatched override path. Actions store source, trigger, target, existence, navigation, transition, duration and timeout. Corners store node, legacy ID, field, stored and expected values.
