# Local export review · 15 December 2026

Read-only snapshot of Kraft Paper.fig in Downloads. [Source observations](evidence/offline.json) include the SHA-256 digest. Run python3 docs/discovery/inspect_fig.py from the project root with Python 3.14 and the same copy to regenerate. The decoder targets this snapshot only.

All 1,064 variant IDs and 215 active variable IDs and names match the earlier inventory. The archive also retains 125 soft-deleted colors and six radii in a soft-deleted collection. Keep these outside the active count.

## Radius bindings

Tokens (844:12856) is marked soft-deleted. Each referenced radius has a same-name, same-value Token X candidate. These are proposed mappings only. Validate effective corners in Figma before any migration. Counts deduplicate repeated corners on each node per variable.

| Old ID | Name | Value | Candidate ID | Nodes |
|---|---|---|---|---|
| 846:12860 | radius/border_radius_6 | 6.0 | 2005:21700 | 210 |
| 846:12861 | radius/border_radius_8 | 8.0 | 2005:21701 | 190 |
| 846:12862 | radius/border_radius_12 | 12.0 | 2005:21694 | 483 |
| 846:12863 | radius/border_radius_16 | 16.0 | 2005:21695 | 4 |
| 846:12864 | radius/border_radius_20 | 20.0 | 2005:21696 | 19 |
| 846:12867 | radius/border_radius_100 | 100.0 | 2005:21693 | 88 |

## Component definitions

Direct traversal of all category variants and standalone components. Instance counts are placements. Nested instance contents, overrides, inherited paints and mixed runs inside instances are outside this pass. The earlier live sample expanded instances, so counts cannot be added. Zero pairs means insufficient evidence.

| Category | Roots | Instances | Text | Family differences | Styled runs (nodes) | Pairs | Below 4.5 |
|---|---|---|---|---|---|---|---|
| Alerts | 8 | 36 | 16 | 16 | 0 | 16 | 0 |
| Avatars | 139 | 80 | 12 | 9 | 0 | 0 | 0 |
| Buttons | 456 | 800 | 224 | 192 | 0 | 200 | 148 |
| Checkboxes | 32 | 0 | 64 | 64 | 0 | 0 | 0 |
| Chips | 40 | 98 | 42 | 42 | 0 | 42 | 10 |
| Date Picker | 2 | 140 | 4 | 1 | 0 | 4 | 0 |
| Dropmenu | 3 | 24 | 0 | 0 | 0 | 0 | 0 |
| Links | 24 | 48 | 24 | 18 | 0 | 0 | 0 |
| List items | 36 | 126 | 54 | 42 | 0 | 42 | 18 |
| Logo | 2 | 1 | 0 | 0 | 0 | 0 | 0 |
| Indicator | 1 | 0 | 1 | 0 | 0 | 1 | 1 |
| Input fields | 32 | 87 | 12 | 8 | 0 | 12 | 3 |
| Pagination | 4 | 46 | 7 | 7 | 0 | 0 | 0 |
| Radio buttons | 14 | 0 | 28 | 28 | 0 | 0 | 0 |
| Switcher | 16 | 60 | 12 | 9 | 0 | 8 | 0 |
| Tags | 30 | 60 | 30 | 30 | 0 | 30 | 22 |
| Textarea | 8 | 18 | 3 | 2 | 0 | 3 | 0 |
| Toast | 10 | 40 | 10 | 4 | 0 | 10 | 0 |
| Toggle | 18 | 0 | 36 | 36 | 0 | 0 | 0 |
| Tooltips | 8 | 16 | 8 | 8 | 0 | 8 | 0 |
| Top Navigation | 44 | 104 | 40 | 30 | 0 | 36 | 16 |
| Modals | 4 | 10 | 2 | 0 | 0 | 0 | 0 |
| Miscellaneous | 80 | 24 | 6 | 5 | 0 | 2 | 0 |
| Total | 1011 | 1818 | 635 | 551 | 0 | 414 | 218 |

## Interpretation

551 text records store a different family from the linked Roboto Flex style. The stored families are General Sans (249), Stabil Grotesk Trial (176), Manrope (122) and Inter (4). A difference could reflect cached data or an override. Confirm rendered type and licensing before shipping any fonts. Tag text 214:2564 references style 3:893.

Pairs use visible opaque solid fills and nearest filled ancestor within the component. Rounded sRGB relative luminance gives 1.193 to 1 for tag 214:2564 and navigation 218:2956, corroborating the original screen. These are stored colors. Review effective aliases, overlays, inactive controls, actual size and runtime behavior before declaring failures.

Evidence rows use page, component ID and node ID first. Font rows append stored family, style ID and linked family. Pair rows append ancestor ID, foreground, background and ratio. References are grouped by old radius ID. No assets were extracted.
