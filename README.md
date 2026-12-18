# Kraft Paper UI

A warm, tactile open-source design system and React component library.

- **Docs**: https://kraft-paper-ui.vercel.app
- **npm**: https://www.npmjs.com/package/kraft-paper-ui
- **License**: MIT

## Install

```bash
npm install kraft-paper-ui
```

## Quick start

Import the stylesheet once in your app entry, then use any component:

```tsx
import 'kraft-paper-ui/styles.css';
import { Button } from 'kraft-paper-ui';

export function App() {
  return <Button>Continue</Button>;
}
```

## What's included

- **41 documented components** across Actions, Inputs, Data & display, Navigation, and Feedback & overlays
- **28 typed React components** exported from `kraft-paper-ui` with auto-generated API reference tables
- **Design tokens** (`foundations/`) generated as CSS custom properties and JSON for web, iOS (SwiftUI), and Android (Compose)
- **Framework setup guides** for Next.js (App Router), Vite, iOS (SwiftUI), and Android (Compose)

## Project structure

```text
foundations/   Design tokens (CSS & JSON)
src/           Typed React components (TypeScript + JSX)
web/           Stylesheets, interactive docs, and framework guides
scripts/       Build and API docs generators
tests/         Foundation and behavior tests
```

## Development

```bash
npm run build                        # Compile TypeScript and bundle dist/styles.css
node scripts/generate-api-docs.mjs   # Regenerate API reference data from src/
node --test tests/foundations.test.mjs
```

## License

MIT
