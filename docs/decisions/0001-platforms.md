# ADR 0001 · Portable foundations and platform integrations

**Architecture A accepted by Edu · 2026-12-15 · Tooling and package boundaries open**

Shared foundations and separate platform controls preserve independent adoption while allowing native semantics. The tradeoff is separate parity and behavior checks. Pilot plain HTML and CSS first, compare optional React integration in Request and Admin, and verify native values without committing to a native release. Expiring controls are deferred pending product rules. See the [portability experiment](../token-portability.md).

## Product direction approved by Edu · 2026-12-15

Kraft Paper UI should work across products. Open Courier is the first intended consumer. Shared design decisions and component specifications must be usable without Open Courier services, branding, data models or a particular UI runtime. Keep the original Kraft Paper appearance as the default.

## Proposed acceptance checks

- A team outside Open Courier can apply the foundations to a plain HTML form without installing React, Next.js or Tailwind.
- A second implementation can map the same button states and token aliases to its own platform using the specification alone. Document platform-specific units, interactions and accessibility requirements.
- Open Courier workflows such as courier assignment stay in the application. The shared button only needs the label, state and action.
- List tested integrations and versions separately. Portability does not imply support for every framework at launch.

Options B and C remain alternatives. Any shared renderer under option B must be optional for consumers of the foundations.

## Consumer evidence

Default branch package manifests read through GitHub. Short hashes identify file blobs. Dependency declarations do not establish deployed versions, active usage or support commitments.

|Manifest|Blob|Observed dependencies|
|---|---|---|
|[Admin](https://github.com/Princeton-HCI/opencourier-adminweb/blob/main/package.json)|46dc91db|Next ^13.5.3, React ^18.2.0, Tailwind ^3.3.5, Radix UI|
|[Request](https://github.com/Princeton-HCI/opencourier-request-web/blob/main/package.json)|e3daf1a8|Next ^14.2.32, React ^18.3.1, Tailwind ^3.4.17, Radix UI|
|[Mobile](https://github.com/Princeton-HCI/opencourier-mobile/blob/main/package.json)|0be22931|React Native 0.74.0, React 18.2.0, react-i18next|
|[Web](https://github.com/Princeton-HCI/opencourier-web/blob/main/package.json)|53081926|Parcel ^1.6.1, no declared React dependency|

## Alternatives

|Option|Benefit|Cost or risk|
|---|---|---|
|A. Shared token definitions and separate platform controls|Retains alias traceability and native interaction models. CSS variables can serve Parcel independently.|Requires web and mobile parity tests and explicit unit conversions.|
|B. Shared cross-platform rendering layer|Potential reuse of view logic and props.|Adds migration work for existing DOM and Radix patterns. Still needs platform focus, typography and assistive technology testing.|
|C. Tokens only with controls owned by each app|Lowest initial adoption cost. Useful if clients cannot share runtime dependencies.|Duplicates behavior, accessibility fixes and documentation across products.|

**Selected approach A.** Start with a shared definition for each approved value, retaining collection, mode, variable or style ID, raw value, alias target, units and evidence date. Keep visual exceptions linked to component nodes and approvals. Reject cycles, unresolved references and naming collisions during validation. Compare CSS custom properties and native typed values against the same fixtures. Keep styles usable without an application-wide Tailwind requirement.

For web, evaluate native HTML first and compare existing Radix patterns with alternatives for composite interactions. Test server rendering and hydration in both Next versions. For mobile, validate font scaling, touch behavior, native accessibility and localization independently. Confirm whether Parcel needs only styling. Defer package boundaries, framework choice, tooling, licensing and release channels.

## Approved pilot scope

Use a request form with a primary button, input and checkbox. Compare the same states against Figma in Request and Admin and check token rendering in Mobile. Include keyboard, screen reader, zoom, long translation and error recovery tests. Document the Figma link, supported states, interaction contract, visual baseline and known gaps beside each playground example. Exclude uncleared artwork.

## Review questions

1. Are Request and Admin the first web consumers, and is Mobile required for initial delivery?
2. Is Parcel still supported, and does it need interactive controls?
3. Should design review prioritize the two hover contrasts, Manrope use and expiry naming before token mapping?

Exact supported versions still require consumer verification.

## Source review · 15 December 2026

[Admin Button](https://github.com/Princeton-HCI/opencourier-adminweb/blob/main/src/admin-web-components/components/atoms/Button.tsx) and [Request Button](https://github.com/Princeton-HCI/opencourier-request-web/blob/main/src/admin-web-components/components/atoms/Button.tsx) share Git blob 42bdbe9acf109b0721fe7c09fc569f3c427600a4. Both use React, Radix Slot, variant classes and a native button by default. They accept isLoading but forward it without a dedicated visual or interaction branch. Check caller behavior before declaring a product bug.

[Mobile Button](https://github.com/Princeton-HCI/opencourier-mobile/blob/main/src/components/Button/Button.tsx) at 0d4ce734 renders a spinner instead of the label when loading. Press prevention depends on disabled. [Web index](https://github.com/Princeton-HCI/opencourier-web/blob/main/index.html) at bb375282 provides a plain HTML entry for evaluating the platform-neutral styling path. Deployment status remains unverified.

Local Open Deli exports include Client 504:4158 and Courier 1053:9453 order screens at 393 × 852. Restaurant also has a Screens page at 2:2. Treat these as historical references only until product lineage is confirmed. No current Open Courier product design file has been verified.

### Proposed pilot contract

Use Figma button set 187:2588 and icon_button 206:1852. Test medium default 187:2589, hover 187:2780, focus 191:1684 and disabled 191:1698. Verify icon-only naming at 206:1853. Compare plain HTML with the two web callers. Map native equivalents separately, including touch and screen reader behavior.

The [selected loading behavior](../button-loading.md) preserves the accessible name, announces progress, prevents duplicate submission and restores interaction on completion or error. Obtain approved visuals and test both normal and slotted controls. Keep existing application color enums and framework-specific properties in adapters. No chosen stack or package structure.

## Product verification · 15 December 2026

The [Open Courier project site](https://opencourier.cs.princeton.edu/) links three reference UI applications. Verified destinations are [Admin](https://github.com/Princeton-HCI/opencourier-adminweb), [Request](https://github.com/Princeton-HCI/opencourier-request-web) and [Mobile](https://github.com/Princeton-HCI/opencourier-mobile). Use Request for delivery quote and submission checks, Admin for management and sign-in checks, and Mobile for native mappings. The site also links the backend, outside UI scope.

Keep plain HTML as the independent adoption test. The separate Parcel repository is not among those three linked applications. Its support is optional until active use is confirmed. The public references establish product roles, not adoption of Kraft Paper or guarantees about deployed versions. Historical Open Deli material remains supplementary.
