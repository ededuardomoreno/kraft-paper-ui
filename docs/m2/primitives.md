# M2 · Accessible primitive contracts

16 December 2026 · Specification draft for Edu · [Acceptance cases](acceptance.md) · [Foundation decisions](../m1-review.md)

The initial scope is a labeled action, an icon-only action, a single-line text input and a checkbox. Medium primary actions and the medium square checkbox are proposed comparison points. The full library includes other sizes and treatments. These choices do not change Figma defaults. The input uses the labeled composition. The pilot excludes dropdowns, expiry behavior and toggle buttons.

## Verified visual references

The table records root bounds from the 15 December snapshot in design units. Treat them as comparison sizes. Text, hit targets and error messages may need more space. Follow links to the [button](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=187-2588), [icon button](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=206-1852), [input](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=153-632) and [checkbox](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=343-4966) sets.

|Set|Source state|Node|Bounds|
|---|---|---|---|
|button|default|187:2589|120 × 40|
|button|hover|187:2780|120 × 40|
|button|focus|191:1684|120 × 40|
|button|disabled|191:1698|120 × 40|
|icon_button|default|206:1853|40 × 40|
|icon_button|hover|206:1913|40 × 40|
|icon_button|focus|206:1973|40 × 40|
|icon_button|disabled|206:2033|40 × 40|
|input_field|disabled|152:700|232 × 96|
|input_field|danger|175:891|232 × 96|
|input_field|active|152:696|232 × 96|
|input_field|hover|177:994|232 × 96|
|input_field|filled|5756:10442|232 × 96|
|input_field|default|151:668|232 × 96|
|checkbox|unchecked|343:5042|82 × 42|
|checkbox|hover|343:5032|82 × 42|
|checkbox|unchecked_focused|343:5037|82 × 42|
|checkbox|checked|343:5027|82 × 42|
|checkbox|checked_focused|343:5022|82 × 42|
|checkbox|indeterminate|343:5017|82 × 42|
|checkbox|indeterminate_disabled|343:5012|82 × 42|
|checkbox|disabled|343:5007|82 × 42|

The standard action includes two 18-unit icon layers and text 187:2592. Icon 206:1855 also measures 18 × 18. The default input comprises label 151:653, field 151:654 and hint 151:655. Their heights are 16, 56 and 16. The mixed checkbox has a 24 × 24 mark at 2530:23127 beside content 343:5019. Keep these visual relationships and use the source mappings from [M1](../foundations.md).

## Proposed behavior

See the [executable behavior examples](behavior.md) for proposed transitions and their limits. The following contracts describe observable outcomes. Each bracketed ID maps to a test. Native integrations should provide equivalent names, roles, state and actions through platform controls. HTML details apply only to the web pilot. Product validation, translations, navigation and network requests belong to the host.

### Labeled action

- [B01] Use an ordinary action by default. On the web, choose an explicit button type. Submission requires explicit intent. Keep the visible action text in the accessible name. Hide redundant icon artwork from the accessibility tree.
- [B02] Use native keyboard activation. Enter, Space, pointer and assistive activation each invoke one action. Avoid adding a second key handler to a native button. In a form, route submit clicks and implicit submission through one guarded submit path.
- [B03] An unavailable action exposes disabled state, rejects activation and has no hover response. Use native disabled behavior for ordinary disabled web actions. External instructions must remain readable without focusing that action.
- [B04] Apply the [selected loading direction](../button-loading.md). Accept the first activation synchronously, retain the visible action label and show progress alongside it. Keep the same focus target while pending when the action stays on screen. For the web proposal, expose temporary unavailability with aria-disabled and guard every activation route, including form submission. Announce progress once through a persistent status region outside any busy subtree. Motion is optional.
- [B05] On completion, announce the outcome and recompute availability from current host state. Ignore results belonging to a superseded operation. Preserve focus on failure unless a validation error requires a more useful target. If success removes the action, move focus to the logical destination. Never replay an action on retry without a new activation.

### Icon-only action

- [I01] Apply B01–B05. Require a localized name that describes the action and object, such as “Remove stop 2”. Keep the name available without a tooltip. A missing name blocks acceptance. The icon is decorative within this named action.
- [I02] The whole control is the target. Swapping the icon or its progress artwork must preserve the accessible name and focus. Use a separate status cue for progress. Confirm artwork with Edu.
- [I03] If supplemental hover content exists, expose it on focus, support Escape dismissal, allow pointer movement over it and keep it available until dismissed or no longer relevant.

### Labeled single-line input

- [F01] Associate a persistent visible label with the native input. Associate guidance separately as a description. Preserve unique label, hint and error associations for repeated fields. A placeholder can show an example.
- [F02] Empty and filled follow the current value. Focus, validity and editability are independent. Propose mapping active to editing focus. Preserve native editing, paste, composition, autofill, selection, undo and reset. Defer validation during composition.
- [F03] Indicate required fields visibly and programmatically. On rejected submission retain the value, expose invalid state and an associated message that identifies the problem and suggests a correction. Keep relevant help available. For this pilot, focus the first invalid field. Announce a changed error when focus is already there. Avoid announcing the same message twice.
- [F04] After correction clear obsolete messages and invalid state. Associate asynchronous results with the value and request that produced them. An old response cannot overwrite a newer result.
- [F05] Web read-only fields remain focusable and copyable and submit their value when named. Disabled fields skip editing and ordinary form submission. Preserve that distinction in any platform adaptation.

The default field path 151:668 → 151:654/146:596 has a pending meaning check in the [review map](../../foundations/review-map.json). Confirm whether it conveys example text or a value before adopting the proposed text/low_em foreground. Do not derive disabled semantics from its current paint.

### Checkbox

- [C01] Use a native checkbox with an associated label. Make the mark and label activate one target. Associate its caption as supporting information. Space toggles once. Keep independent links outside the label target.
- [C02] Standard values are checked or unchecked. For an aggregate checkbox derive mixed from partial selection. On the web expose the native indeterminate property. Propose mixed → all eligible children checked → all eligible children unchecked. Leave disabled children unchanged. Derive the display from eligible children only and disable the aggregate when none are eligible.
- [C03] Preserve the selection when disabled. In a web form, submit enabled named checked children only. The aggregate is a summary and carries no submitted name. On form reset restore initial choices and recompute mixed state.
- [C04] Required consent must be checked explicitly. Reject an empty or mixed value, associate its error, and allow correction without losing unrelated form data.

### Shared review criteria

- [X01] Tab and reverse Tab follow reading order. Keep keyboard focus visible, including while hovered, invalid, mixed or pending. Navigation and overlays must not obscure the focused target.
- [X02] Test at 200% text size, 320 CSS pixels of available width, and with long localized strings. Allow wrapping and vertical growth. Avoid clipping descenders or covering labels with icons. Review [measured risks](../render-review.md).
- [X03] Check text, boundaries and state cues on actual surfaces in normal and forced colors. Pair color with text, marks or visible focus indicators. Test reduced motion and the active target independently of glyph size.
- [X04] Verify each action, name, role, state, description and announcement with a screen reader and keyboard. Record the actual output and any repeated or missing announcements.

## Open design decisions

See the [combined states and contrast review](visual.md) for source paths, alternatives and spacing constraints.

|Question|Recommendation for review|
|---|---|
|How should focus combine with danger, mixed or pending?|Preserve keyboard focus feedback alongside the state. Request visual review before defining additional treatments.|
|What happens on mixed activation?|Select all eligible children first. Preserving the prior partial selection remains an alternative.|
|Which disabled checkbox treatments are missing?|The disabled artwork includes a check. Review unchecked-disabled and mixed focus separately.|
|How should pending actions look?|Keep the original label and reserve progress space. Review icon-only progress and whether Request’s changing estimate label should move to status text.|

## Reference guidance

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) is the web accessibility target. The [WAI button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [checkbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) and [form notifications tutorial](https://www.w3.org/WAI/tutorials/forms/notifications/) inform the proposals. The source snapshot establishes visual variants. Runtime verification remains pending.
