# M1 · Admin and Request CSS compatibility

15 December 2026 · [Browser checks](evidence/web-review.html) · [Commit and blob records](evidence/web-hosts.json)

**Use Kraft Paper variables directly inside the adopting view.** The two hosts consume space-separated HSL channels. Kraft Paper exports complete sRGB colors. Keep the existing host variables intact. In the pilot, set both foreground and background explicitly when using a light Kraft Paper surface inside a dark host.

```css
/* Proposed integration example for the pilot */
[data-kp-foundations] .review-surface {
  background-color: var(--kp-surface-primary);
  color: var(--kp-text-black);
}
```

Assigning a complete color to the host's `--primary` breaks its existing `hsl(var(--primary))` expression. The invalid background computed to transparent in the isolated browser test. A direct color reference resolved correctly. A scoped primitive override changed its semantic alias inside the marked subtree and left the outer alias unchanged.

## Verified sources

|Consumer|Global declarations|Utility configuration|Candidate workflow|
|---|---|---|---|
|Admin|[globals.css](https://github.com/Princeton-HCI/opencourier-adminweb/blob/7c0c0131455e17caeccecc8eb92008fbf003057e/src/admin-web-components/styles/globals.css)|[Preset](https://github.com/Princeton-HCI/opencourier-adminweb/blob/7c0c0131455e17caeccecc8eb92008fbf003057e/src/tailwind-config/admin.tailwind.config.ts)|[Sign In](https://github.com/Princeton-HCI/opencourier-adminweb/blob/7c0c0131455e17caeccecc8eb92008fbf003057e/src/modules/auth/components/user-auth-email-form.tsx#L98) retains its label alongside progress.|
|Request|[globals.css](https://github.com/Princeton-HCI/opencourier-request-web/blob/134b36d21121e28a8c3f7133b5cadc8103cd18ff/src/admin-web-components/styles/globals.css)|[Configuration](https://github.com/Princeton-HCI/opencourier-request-web/blob/134b36d21121e28a8c3f7133b5cadc8103cd18ff/tailwind.config.ts)|[Get Estimate](https://github.com/Princeton-HCI/opencourier-request-web/blob/134b36d21121e28a8c3f7133b5cadc8103cd18ff/src/modules/manual-request/components/CreateDeliveryForm.tsx#L944) changes to Getting Estimate… alongside progress.|

The app entry points import their respective stylesheets. Both contain the same 20 root properties and 19 dark overrides. Neither inspected stylesheet uses the Kraft Paper prefix. The two button files share a blob. Their callers supply different pending text. Keep product wording with the caller and test accessible naming during transitions.

## Results and limits

The macOS in-app browser passed 24 of 24 combinations across two source snapshots, two host themes, two stylesheet orders and three root font sizes. The theme values are identical across the snapshots, so the two apps exercise the same palette. Each combination checked all 215 Kraft Paper values, host variables before and after inclusion, five computed host colors, scoped alias behavior, the invalid color control and Body 2 Bold sizing.

|Root size|Host medium radius|Kraft Paper Body 2 Bold size / line|
|---|---|---|
|16 px|6 px|16 / 24 px|
|20 px|8 px|20 / 30 px|
|32 px|14 px|32 / 48 px|

The host radius follows half a rem minus two pixels. Matching a single size to a unitless Kraft Paper radius would lose this behavior. Keep the conversion decision local to the adopting view.

Run `node docs/discovery/web-check.mjs` from the project root and open the regenerated browser checks. The [generator](discovery/web-check.mjs) uses selected declarations from the pinned snapshots and the generated pilot CSS. It excludes app scripts, third-party imports, compiled utilities and unrelated global rules. These results establish isolated compatibility only. Full builds, portal inheritance, focus visibility, layout, font fidelity and assistive technology remain unverified. A dark host does not establish a Kraft Paper dark mode.
