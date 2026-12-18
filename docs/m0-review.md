# Kraft Paper UI · M0 decision brief

15 December 2026 · Owner Edu · Approved for internal M1 work · Public release on hold

## Accepted direction · Edu · 15 December 2026

Adopt **shared design tokens and interaction specifications with separate platform controls**. Start with a small web pilot and validate the same token values in a native example. This keeps ordinary HTML available to teams outside Open Courier and allows each platform to use its own accessibility semantics.

|Approach|Independent adoption|Main cost|Recommendation|
|---|---|---|---|
|A. Shared foundations, separate controls|A product can use only values, web styles or an optional integration.|Parity testing across platforms.|Preferred for a reusable system.|
|B. Shared renderer|A single component surface helps teams using the same runtime.|Runtime adoption and migration costs. Native behavior still needs platform checks.|Revisit if clients converge on a runtime.|
|C. Tokens alone|Minimal runtime dependencies.|Every consumer must own behavior, accessibility and fixes.|Fallback if maintenance capacity is limited.|

See [ADR 0001](decisions/0001-platforms.md) for repository evidence. The choices below are proposals, with no dependency installation or package structure implied.

## Pilot scope

1. **Foundations.** Use versioned, platform-neutral token records retaining Figma IDs, aliases, modes, units and source dates. Evaluate a standard token interchange format against a small custom schema using the 83 aliases and 11 unitless radius records. Require lossless round trips before choosing tooling. Preserve historical radius references in the audit.
2. **Pilot.** Test a labeled input, checkbox, standard button and icon-only action in plain HTML and CSS. Compare with Request and Admin through an optional React integration. Verify native color, radius and type mappings in Mobile. Defer a full native component release until this pilot has evidence. No framework, Tailwind or Open Courier service should be mandatory for the foundations.
3. **Interaction scope.** Keep visible labels during loading. Apply the [draft interaction rules](interactions.md) to the pilot. Defer the expiry feature until its business meaning is confirmed. Preserve all source variants and their IDs.

## Evidence and acceptance gates

|Gate|Evidence today|Before progressing|
|---|---|---|
|Visual identity|[215 variables](variables.md), [component matrix](components.md), [offline review](nested-review.md)|Recheck source drift, inherited overrides and rendered states. Record exceptions with owner approval.|
|Accessibility|[Gold direction](gold-review.md) and [label simulation](evidence/labels.html) bring 186 sampled placements to the screening threshold.|Review the 109 inactive candidates. Verify keyboard, screen reader, targets, focus, reduced motion and reflow in the pilot before compliance claims.|
|Prototype behavior|[32 expiring sources](expiry-map.md) traced to four internal targets.|Confirm live presentation behavior. Expiry is deferred pending a defined product use case.|
|Product fit|Two identical web button sources, native loading differences and a plain HTML entry.|Confirm supported products, versions and current product screens. Historical Open Deli files remain reference-only.|
|Rights|[Provenance register](provenance.md) identifies upstream font notices and unresolved ownership.|Obtain design and media rights evidence. Keep all uncleared assets, institutional claims and local evidence out of public artifacts.|

## Decision record

Product independence, the foreground review direction and visible-label loading are recorded. Edu approved Architecture A, the web-first pilot and the expiry deferral on 15 December 2026. The [token experiment](token-portability.md) validates the data handoff. M0 closed for internal work. Neither choosing an architecture nor accepting this report changes the Figma source, selects a license or authorizes publication. The staged checks below carry into the relevant milestones.

## Sign-off boundary · 15 December 2026

**Accepted by Edu on 15 December 2026** — proceed with internal M1 foundations. Architecture A and the web-first pilot are already selected. The following staged checks are deferred to their respective checkpoints.

|Checkpoint|Work retained|
|---|---|
|M1 foundations|Preserve aliases, axes, corner-specific values and original IDs. Confirm unit conversions and secondary type parity. Recheck source changes.|
|Before component acceptance|Verify supported product versions, live interaction behavior, remaining nested overrides, contextual contrast and inactive states. Expiry stays excluded.|
|Before distribution|Confirm design ownership, code and media permissions, institutional naming, release license and attribution. Keep private evidence and uncleared assets out of packages.|

The three reference applications are confirmed by the project site. [Avatar simulation](avatar-check.md) supports the source geometry. These results support internal planning. They do not establish full parity, legal clearance or accessibility compliance.
