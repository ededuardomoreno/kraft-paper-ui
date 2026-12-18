# M2 · Executable behavior examples

16 December 2026 · [Draft contracts](primitives.md) · [UI acceptance plan](acceptance.md) · [Test source](behavior.test.mjs)

Run `node --test docs/m2/behavior.test.mjs` with Node 22. The 13 examples use a local test model and require no private Figma files. Reuse their inputs and expected outcomes when testing future adapters. The functions live inside the test file and define no public API.

## Operation and validation boundaries

|Starting condition|Event|Expected observable outcome|
|---|---|---|
|Ready|First activation|One operation starts. All routes to that action share its pending state.|
|Pending|Another activation or availability changes|A second operation cannot start. A different action remains independent.|
|Pending|Current request finishes|End pending. Preserve the latest host availability. Failure never retries automatically.|
|Retry in progress|Previous result arrives|Leave the current request and its status unchanged.|
|Editing or composing|Text changes, composition starts or form resets|Invalidate earlier validation. Wait until composition finishes to start a new check.|
|Same text entered again|Old result arrives|Compare request identity, even when the text is identical. Ignore old results.|
|Form validation|Newer rejection followed by older success|Preserve the current error and make zero action calls. Only a fresh valid attempt can start work.|

The example routes represent pointer, Enter, Space, assistive activation and implicit submission. All 25 ordered pairs are tested against the same pending action. They model events after activation has been dispatched. Actual browser default actions, keyboard timing, status announcements and backend idempotency still require separate checks. Superseding work in the example invalidates the prior local result. It does not cancel a server-side transaction.

## Aggregate selection proposal

Each of three children may be checked or unchecked and enabled or disabled. The 64 combinations produce the following counts. An independent bit mask checks the initial classification. Each case also checks two parent activations, preservation of disabled values and which child names would submit.

|Initial state|Combinations|First activation|Second activation|
|---|---:|---|---|
|No eligible children|8|No change|No change|
|Unchecked|19|Select eligible|Clear eligible|
|Mixed|18|Select eligible|Clear eligible|
|Checked|19|Clear eligible|Select eligible|

When eligibility changes, recompute from the currently enabled choices. Retain disabled child values so that re-enabling a choice restores its selection. Reset uses initial choices even after selecting the entire group. Independent consent requires an explicit checked value. Edu’s review of mixed activation and its visual treatment remains open.

## Verification boundary

13 model examples and 15 foundation tests passed. The 21 UI cases remain pending. No interactive control, screen reader, accessibility tree, network request or production host was exercised by the model.
