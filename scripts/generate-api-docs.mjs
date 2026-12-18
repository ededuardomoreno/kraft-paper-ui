import fs from 'node:fs';
import path from 'node:path';

const MAP = {
  'alerts.html': ['Alert.tsx'],
  'avatar.html': ['Avatar.tsx'],
  'banner.html': ['Banner.tsx'],
  'bottom-sheet.html': ['BottomSheet.tsx'],
  'button.html': ['Button.tsx'],
  'icon-button.html': ['Button.tsx'],
  'card.html': ['Card.tsx'],
  'checkbox.html': ['Checkbox.tsx'],
  'dock.html': ['Dock.tsx'],
  'expiring-button.html': ['ExpiringButton.tsx'],
  'feedback.html': ['Feedback.tsx'],
  'floating-input.html': ['FloatingInput.tsx'],
  'multiselect.html': ['Multiselect.tsx'],
  'org-switcher.html': ['OrgSwitcher.tsx'],
  'otp.html': ['OtpInput.tsx'],
  'poptart.html': ['Poptart.tsx'],
  'radio.html': ['Radio.tsx'],
  'rolling-number.html': ['RollingNumber.tsx'],
  'segmented-control.html': ['SegmentedControl.tsx'],
  'select.html': ['Select.tsx'],
  'slide-action.html': ['SlideAction.tsx'],
  'spotlight.html': ['Spotlight.tsx'],
  'switch.html': ['Switch.tsx'],
  'tabs.html': ['Tabs.tsx'],
  'text-input.html': ['TextInput.tsx'],
  'textarea.html': ['Textarea.tsx'],
  'timeline.html': ['Timeline.tsx'],
  'toolbar.html': ['Toolbar.tsx'],
};

function parseInterfaces(src) {
  const out = [];
  const re = /export\s+interface\s+(\w+Props)(?:\s+extends\s+([^{]+))?\s*\{([\s\S]*?)\n\}/g;
  let m;
  while ((m = re.exec(src))) {
    const [, name, ext, body] = m;
    const props = [];
    for (const rawLine of body.split('\n')) {
      const line = rawLine.trim();
      if (!line || line.startsWith('//') || line.startsWith('*') || line.startsWith('/*')) continue;
      const pm = line.match(/^(\w+)(\?)?:\s*(.+?);?\s*(?:\/\/.*)?$/);
      if (!pm) continue;
      props.push({
        name: pm[1],
        required: !pm[2],
        type: pm[3].replace(/;$/, '').trim(),
      });
    }
    out.push({
      name,
      extends: ext ? ext.trim() : null,
      props,
    });
  }
  return out;
}

const api = {};
for (const [page, files] of Object.entries(MAP)) {
  const entries = [];
  for (const file of files) {
    const src = fs.readFileSync(path.join('src', file), 'utf8');
    for (const iface of parseInterfaces(src)) {
      entries.push({ ...iface, source: `src/${file}` });
    }
  }
  if (entries.length) api[page] = entries;
}

const banner = '// Generated from src/*.tsx by scripts/generate-api-docs.mjs. Do not edit by hand.\n';
fs.writeFileSync('web/api-data.js', `${banner}window.KP_API = ${JSON.stringify(api, null, 2)};\n`, 'utf8');
console.log(`Wrote web/api-data.js for ${Object.keys(api).length} component pages.`);
