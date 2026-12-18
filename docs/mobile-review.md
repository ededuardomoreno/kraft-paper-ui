# Open Courier Mobile · M1 compatibility review

15 December 2026 · [Color and sizing comparisons](evidence/mobile-review.html) · [Pinned source inputs](evidence/mobile-source.json)

## Recommendations for design review

Keep the familiar 48-unit resting height as a minimum in the mobile pilot. Allow the control to grow when its label wraps. Keep the leading icon space available for progress as described in the [loading decision](button-loading.md). The existing mobile implementation hides the label while loading. Validate the new behavior with the full label and a single activation guard. Product copy and action handlers remain with Open Courier.

|Action|Current foreground and surface|Ratio|Candidate on the same surface|Ratio|
|---|---|---:|---|---:|
|Log in and delivery confirmation|#FFFFFF on #64AC77|2.72|text/high_em · #100C20|7.04|
|Report Issue|#DC4C44 on #FCEDEC|3.58|color/danger/700 · #9C3630|6.19|
|Direct handoff|#393938 on #FFFFFF|11.56|Retain existing pair|11.56|

The existing 4.5 screening target applies to these resting text samples. The current text/danger_em reaches only 4.22 on this surface. Review the darker primitive as a candidate for a scoped semantic mapping. No token changes are approved. Check the icon, progress indicator, pressed and disabled states separately before shipping. No compliance finding is implied.

Of 72 individually named mobile color entries, 34 equal at least one resolved Kraft Paper value after 8-bit RGBA conversion. Gradients were excluded. This compares literal channels, including transparent RGB. A match cannot establish semantic equivalence. For example, green1 matches color/success/500, while surface/success references 600. Mobile white is pure white while text/white resolves to #FDFDFC. Avoid a bulk replacement by name or color.

## What the sizing check establishes

The [base styles](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/components/Button/Button.styles.ts) set height 48, radius 12 and type 16/24 at weight 800. These numeric text metrics agree with Body 2 bold (3:888). The [delivery styles](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/screens/MarkAsDelivered/MarkAsDelivered.styles.ts) override weight to 700. The reviewed [button](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/components/Button/Button.tsx) does not set a font family, explicit text scaling cap or line limit.

The model used macOS system bold and heavy as proxies, three control widths (240, 280 and 320) and three proportional scales (100%, 125% and 200%). It reserves 20 units plus 10 spacing for existing icons, and 2 units per edge for the white button's border. The required height is the number of lines multiplied by scaled leading plus borders. No additional padding is modeled. This is a lower-bound estimate under those assumptions. It does not emulate React Native layout, OS font scaling or measured device widths.

- 11 of 36 cases exceeded 48. Six more exactly filled it.
- At width 240 and standard scale, the direct handoff label needed 52. At double scale it needed 148.
- Delivery confirmation needed 96 at double scale at every width.
- The [conditional direct handoff action](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/screens/MarkAsDelivered/MarkAsDelivered.tsx#L231-L239) passes an empty onPress callback in the pinned revision. Confirm intended behavior with the product owner before considering this an integration test. The model uses it only for label length.

[Login](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/screens/onboarding/LoginInstance/LoginInstance.tsx#L116-L123), [English labels](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/localization/en/translations.ts) and [palette](https://github.com/Princeton-HCI/opencourier-mobile/blob/cc629eb8760409acf261d74ff8329962733e47ff/src/styles/colors.ts) were read at the same revision. Only English was registered in the inspected localization configuration.

## Font evidence and repeatability

The [separate website](https://github.com/Princeton-HCI/opencourier-web/blob/b5f8b308ed9a87febd63e827b3148b8bb7992743/index.html) requests Roboto Flex weight 400. It cannot establish parity with the selected 500–800 faces. Indexed source searches in Web, Request, Admin and Mobile did not establish a matching Manrope or Roboto Flex binary. Binary asset coverage is incomplete. No font files were retrieved.

Run from the project root on macOS with the private inputs. The pinned JSON contains selected values and source blob hashes. Review source changes before refreshing the fixtures. The commands work offline.

```sh
swift -module-cache-path /tmp/kp-module-cache docs/discovery/mobile-fit.swift
node docs/discovery/mobile-check.mjs
```

The [layout probe](discovery/mobile-fit.swift) produces [measurements](evidence/mobile-fit.json). The [comparison script](discovery/mobile-check.mjs) checks expected totals and produces [candidate mappings](evidence/mobile-check.json) and the review page. Device tests, actual translations beyond English, and approval of any changed color or sizing behavior remain open.
