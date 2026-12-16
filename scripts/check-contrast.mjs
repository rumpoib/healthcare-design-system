// WCAG 2.2 AA contrast check for semantic color pairs, in light AND dark theme.
// Run: npm run check:contrast   (also runs automatically in `npm run build`)
// Fails (exit 1) if any pair is below its minimum. When you add a new
// semantic color that is meant to be used together with another, add the pair here.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));

const TEXT = 4.5; // WCAG 1.4.3 normal text
const UI = 3; //     WCAG 1.4.11 non-text (borders, icons, focus) and large text

// [foreground, background, minimum, why]
const PAIRS = [
  ['text.primary', 'background.default', TEXT, 'body text on page'],
  ['text.primary', 'background.surface', TEXT, 'body text on card'],
  ['text.secondary', 'background.default', TEXT, 'helper text on page'],
  ['text.secondary', 'background.surface', TEXT, 'helper text on card'],
  ['text.link', 'background.default', TEXT, 'link on page'],
  ['text.link', 'background.surface', TEXT, 'link on card'],
  ['text.on-color', 'element.button', TEXT, 'primary button label'],
  ['text.on-color', 'element.hover', TEXT, 'hovered button label'],
  ['text.on-secondary', 'element.secondary', TEXT, 'label on teal fill'],
  ['element.icon', 'element.button', UI, 'icon on primary button'],
  ['text.on-color', 'action.primary', TEXT, 'Button label'],
  ['action.primary-hover-text', 'action.primary-hover', TEXT, 'Button label, hover'],
  ['text.on-color', 'action.primary-pressed', TEXT, 'Button label, pressed'],
  ['text.on-color', 'action.disabled', TEXT, 'Button label, disabled'],
  ['text.primary', 'option.default', TEXT, 'Dropdown option'],
  ['text.primary', 'option.hover', TEXT, 'Dropdown option, hover'],
  ['text.on-color', 'option.selected', TEXT, 'Dropdown option, selected'],
  ['text.secondary', 'background.disabled', 0, 'Disabled input text (exempt from WCAG)'],
  ['text.secondary', 'background.surface', TEXT, 'Placeholder / field label'],
  ['nav.active-text', 'nav.active', TEXT, 'Active navigation item'],
  ['nav.active-indicator', 'background.surface', UI, 'Active navigation bar'],
  ['text.on-color', 'action.danger', TEXT, 'Danger button label'],
  ['element.logo-text', 'background.surface', UI, 'Logo word mark (large bold text, 3:1)'],
  ['element.logo-text', 'background.default', TEXT, 'Logo word mark, small sizes'],
  ['chart.fill', 'chart.track', UI, 'Gauge fill vs track'],
  ['chart.fill', 'background.surface', UI, 'Gauge fill on card'],
  ['text.primary', 'table.header', TEXT, 'Table header text'],
  ['text.primary', 'table.row-hover', TEXT, 'Table row, hover'],
  ['state.success', 'background.surface', TEXT, 'Positive trend on card'],
  ['border.strong', 'background.default', UI, 'input border on page'],
  ['border.strong', 'background.surface', UI, 'input border on card'],
  ['border.focus', 'background.default', UI, 'focus ring on page'],
  ['border.focus', 'background.surface', UI, 'focus ring on card'],
  ['element.active', 'background.surface', UI, 'active nav indicator'],
  ...['success', 'warning', 'error', 'info'].flatMap((s) => [
    [`state.${s}`, 'background.surface', TEXT, `${s} text on card`],
    [`state.${s}`, 'background.default', TEXT, `${s} text on page`],
    ['text.on-state', `state.${s}`, TEXT, `label on ${s} badge`],
  ]),
];

const get = (path) => path.split('.').reduce((n, k) => n?.[k], tokens);
function resolve(ref, mode) {
  const node = get(ref);
  if (!node) throw new Error(`Unknown token: ${ref}`);
  const raw = mode === 'dark' && node.$extensions?.mode?.dark ? node.$extensions.mode.dark : node.$value;
  const m = /^\{(.+)\}$/.exec(raw);
  if (!m && raw.length === 9) return raw.slice(0, 7); // ignore alpha for #rrggbbaa
  return m ? resolve(m[1], 'light') : raw;
}
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failures = 0;
for (const mode of ['light', 'dark']) {
  console.log(`\n${mode.toUpperCase()}`);
  for (const [fg, bg, min, why] of PAIRS) {
    const a = resolve(`color.${fg}`, mode);
    const b = resolve(`color.${bg}`, mode);
    const r = ratio(a, b);
    const ok = r >= min; // min 0 = informational only
    if (!ok) failures++;
    console.log(`  ${ok ? '✓' : '✗'} ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg} — ${why}`);
  }
}
console.log(failures ? `\n✗ ${failures} contrast failure(s)` : '\n✓ All pairs pass WCAG 2.2 AA');
process.exit(failures ? 1 : 0);
