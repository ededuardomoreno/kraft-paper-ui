# Button loading · Selected behavior · 15 December 2026

**Direction selected by Edu on 15 December 2026.** Keep the action label visible, indicate progress beside it and accept only one activation while pending. Preserve the current button dimensions where the label fits. No loading artwork or timing has been approved.

## Source evidence

Figma sets 187:2588 and 206:1852 define default, hover, focus and disabled. Neither set names a loading state. Start with medium primary 187:2589 and icon-only 206:1853. Existing disabled 191:1698 is a separate state. See [consumer component evidence](decisions/0001-platforms.md).

|Caller and Git blob prefix|Observed behavior|
|---|---|
|[Admin sign-in](https://github.com/Princeton-HCI/opencourier-adminweb/blob/main/src/modules/auth/components/user-auth-email-form.tsx#L98) · f033a1d7|Form disables the button and inserts its own spinner during login.|
|[Request delivery](https://github.com/Princeton-HCI/opencourier-request-web/blob/main/src/modules/manual-request/components/CreateDeliveryForm.tsx#L944) · ecab33c3|Quote submission disables the button and inserts a loader while quoting.|
|[Mobile delivery confirmation](https://github.com/Princeton-HCI/opencourier-mobile/blob/main/src/screens/MarkAsDelivered/MarkAsDelivered.tsx#L221) · fd7adc36|Passes pending to isLoading with a translated title and icon. No disabled prop on this button.|
|[Mobile sign-in](https://github.com/Princeton-HCI/opencourier-mobile/blob/main/src/screens/onboarding/LoginInstance/LoginInstance.tsx#L116) · 08238f0b|Passes pending to isLoading without disabled. The shared mobile button hides the label while loading.|

These observations establish inconsistent handling. They do not establish duplicate transactions. Verify action guards and backend behavior independently in a test environment.

## Options

|Pattern|Tradeoff|
|---|---|
|Label with progress indicator · recommended|Keeps the task recognizable. Reserve icon space or replace a decorative leading icon. Test long translations.|
|Spinner alone|Fits narrow controls but removes the visible action name. Consider only for existing icon-only controls with a stable accessible name.|
|Progress message beside the form|Works for long operations or several steps. Still requires activation protection on the original action.|

## Proposed contract and acceptance tests

1. **Ready.** With a valid action, mouse, keyboard, touch and assistive technology each trigger the same operation. Inactive controls remain inactive.
2. **Pending.** Guard the action before starting asynchronous work. Repeated taps, Space, Enter and form submit produce one invocation in a controlled test. Test slotted controls and implicit form submission separately. Keep the guard in the operation owner as well as communicating unavailability to the control.
3. **Presentation.** Keep the accessible name stable. Expose busy and unavailable status through platform semantics. Announce progress once. Preserve a visible focus location and avoid duplicate spinners during migration. Reduced motion gets a static status cue.
4. **Success.** Clear pending once. Respect any independent disabled reason. If the view changes, move focus to the next meaningful destination. Otherwise retain the action location.
5. **Failure or cancellation.** Keep user input. Provide an accessible recovery message and allow a valid retry. Ignore late results from an obsolete attempt. Test cancellation, network failure and a second attempt with deferred test responses.
6. **Visual parity.** Verify each size, icon-only use, translated labels, text scaling and narrow widths with design sign-off. Do not infer the loading design from the disabled palette.

Retain the label and show progress alongside it. For an icon-only action preserve the accessible name and review the progress indicator separately. Confirm geometry, motion and timing before implementation. Runtime tests remain pending.
