# M2 · Acceptance plan

16 December 2026 · [Behavior and source map](primitives.md) · [Browser results](web.md) · Pending means full acceptance remains open even where browser checks passed.

Use a product-neutral form with a required “Reference” field, an independent consent checkbox, a “Save” submit action and a “Remove stop 2” icon action. Add an aggregate with three child choices in a separate fixture. Use a controllable asynchronous operation with a call counter. Run action tests on both button forms wherever applicable. Repeat shared checks on all four controls.

|ID|Exercise|Expected observation|Status|
|---|---|---|---|
|B01|Activate the ordinary action in a form, then the submit action.|Only the second submits. The visible label is included in the accessible name. Decorative icons are silent.|Pending|
|B02|Activate separately with Enter, Space, click, touch and assistive technology. Press Enter in a valid text field.|One invocation per deliberate activation. Implicit submit follows the same path as explicit submit.|Pending|
|B03|Disable the action. Tab through, hover, click and try keyboard activation.|Ordinary disabled action is skipped by Tab, has no hover treatment and makes zero calls. Its explanation remains available.|Pending|
|B04|Hold the first response. Double-click, press Space and attempt implicit submit while pending.|Exactly one request. Label remains visible, focus is retained if already on the action, progress is exposed once and the control reports temporary unavailability.|Pending|
|B05|Reject, retry, supersede the request, change availability and deliver the stale response. Also test a success that removes the action.|Retry requires explicit activation. Stale completion does not unlock or overwrite newer state. Relevant outcome is announced and focus has a logical destination.|Pending|
|I01|Inspect two icon actions for different stops. Remove one name in a negative fixture.|Names distinguish their objects. The unnamed case fails review. No duplicate icon names are announced.|Pending|
|I02|Activate at the edge of the target outside the glyph, then swap to progress artwork.|Whole target works once. Name and focus stay stable while progress is announced.|Pending|
|I03|When extra hover content exists, focus, hover, enter the content, then dismiss with Escape.|Content is reachable on focus, stays available under the pointer and closes without stealing focus or invoking the action.|Pending|
|F01|Render two fields with the same visible label and different hints. Activate each label and inspect associations.|Each label focuses its own field. Hints describe the correct field. Typing preserves the label.|Pending|
|F02|Compose text with an IME, paste, undo, autofill, clear and reset. Inspect focus and value throughout.|No premature composition errors, intercepted editing keys or lost text. Filled state reflects the displayed value.|Pending|
|F03|Submit empty required fields, then submit invalid text while the first field has focus.|First invalid field receives or retains focus. Error identifies the correction, is associated and announced once. Other values and useful guidance remain.|Pending|
|F04|Correct the value and return validation responses in reverse order.|The newest result wins. Old errors disappear from the display and accessible description.|Pending|
|F05|Tab to a read-only field, copy its text, and submit it with a disabled named field.|Read-only value can be copied and is submitted. Disabled field skips Tab and is absent from submitted data.|Pending|
|C01|Click the mark, click the label, then use Space while focused.|Exactly three changes. The label names the checkbox and the caption is a description. Focus remains visible.|Pending|
|C02|Select one eligible child, keep one child disabled, then activate the mixed parent twice. Disable all children.|Parent exposes mixed, then selects and clears eligible children. Disabled choice stays unchanged. Parent becomes unavailable when no children are eligible.|Pending|
|C03|Submit checked, unchecked and disabled choices. Reset after changing several children.|Only named enabled checked children contribute values. Reset restores initial values and recalculates the aggregate.|Pending|
|C04|Submit with consent unchecked. Correct it through the label.|Submission is blocked with an associated error until checked. Other data survives correction.|Pending|
|X01|Tab forward and backward across each state, including hover plus keyboard focus and a sticky header.|Focus stays visible and unobscured in reading order. There is no keyboard trap.|Pending|
|X02|Use long strings, a 320 CSS pixel viewport, 200% text sizing and 400% browser zoom from 1280 CSS pixels.|Labels, hints and errors remain readable without two-dimensional page scrolling. Text can scroll inside a single-line input. Icons do not cover text.|Pending|
|X03|Inspect contrast, forced colors, reduced motion, pointer target bounds and adjacent hit areas.|Screen ordinary text at 4.5:1, applicable large text at 3:1 and required non-text cues at 3:1. Aim for at least 24 × 24 CSS pixels per target. Document applicable WCAG exceptions. State and progress remain perceivable without motion or color alone.|Pending|
|X04|Run the form with keyboard and screen reader, including error, pending, retry and success paths.|Name, role, value, checked or mixed state, required state, guidance and changes are conveyed in context. No duplicate status or missing result.|Pending|

Use the [clearance examples](review.md#focus-clearance-evidence) for X01 and X03.

## Logic checks before UI testing

The [13 behavior examples](behavior.md) exercise parts of B02–B05, F02–F04 and C02–C04. They leave all UI statuses pending. Run them separately with `node --test docs/m2/behavior.test.mjs`.

## Recording evidence

For each run, capture the case ID, source variant, build revision, OS, browser, assistive technology and version, input method, viewport, scale, actual result and evidence location. Record blocked combinations separately. For a failure, retain reproduction steps and retest the corrected build. Proposed first pairings are VoiceOver with Safari and NVDA with Firefox, subject to environment availability.

Run `node docs/m2/check.mjs` from the project root with the private snapshot. It verifies the documented state names, IDs and bounds plus the test references. Passing that check says nothing about UI execution or WCAG conformance.
