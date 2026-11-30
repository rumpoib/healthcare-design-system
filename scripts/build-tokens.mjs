// Generates src/styles/tokens.css from tokens/tokens.json.
// Run: npm run tokens
//
// Output has three parts:
//   1. :root CSS variables (--ds-*)  — light theme + mobile layout (defaults)
//   2. Dark theme + responsive overrides
//   3. Tailwind v4 @theme + @utility — so classes like bg-background-default,
//      p-md, rounded-sm, shadow-md, type-heading-semibold-m exist.
//      Tailwind's default palette/radius/shadow/font-size scales are removed,
//      so only design-system values can be used.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));

// ---------- helpers ----------
const isToken = (n) => n && typeof n === 'object' && '$value' in n;
const kebab = (path) => path.join('-');

function walk(node, path = [], out = []) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (isToken(v)) out.push({ path: [...path, k], token: v });
    else if (v && typeof v === 'object') walk(v, [...path, k], out);
  }
  return out;
}

// "{primitive.color.primary.100}" -> "var(--ds-primitive-color-primary-100)"
const ref = (value) =>
  typeof value === 'string'
    ? value.replace(/\{([^}]+)\}/g, (_, p) => `var(--ds-${p.split('.').join('-')})`)
    : value;

const cssValue = (v) => {
  if (Array.isArray(v)) return v.map((f) => (/[\s]/.test(f) && !f.startsWith('-') ? `"${f}"` : f)).join(', ');
  if (v && typeof v === 'object' && 'offsetX' in v)
    return `${v.offsetX} ${v.offsetY} ${v.blur} ${v.spread} ${ref(v.color)}`;
  return ref(String(v));
};

const v = (path) => `--ds-${kebab(path)}`;

// ---------- 1 + 2: CSS variables ----------
const rootLines = [];
const darkLines = [];
const tabletLines = [];
const desktopLines = [];

for (const { path, token } of walk(tokens)) {
  if (path[0] === 'typography') continue; // emitted as utilities below
  rootLines.push(`  ${v(path)}: ${cssValue(token.$value)};`);
  const modes = token.$extensions?.mode;
  if (modes?.dark) darkLines.push(`  ${v(path)}: ${cssValue(modes.dark)};`);
  if (modes?.tablet) tabletLines.push(`  ${v(path)}: ${cssValue(modes.tablet)};`);
  if (modes?.desktop) desktopLines.push(`  ${v(path)}: ${cssValue(modes.desktop)};`);
}

const bp = tokens.layout.breakpoint;

// ---------- 3: Tailwind theme ----------
const theme = [];
const t = (name, value) => theme.push(`  --${name}: ${value};`);

// Reset Tailwind defaults so only DS values exist.
theme.push('  --color-*: initial;', '  --radius-*: initial;', '  --shadow-*: initial;',
  '  --text-*: initial;', '  --font-*: initial;', '  --font-weight-*: initial;',
  '  --breakpoint-*: initial;', '  --tracking-*: initial;', '  --leading-*: initial;');

t('color-transparent', 'transparent');
t('color-current', 'currentColor');
// Semantic colors (preferred)
for (const { path } of walk(tokens.color)) t(`color-${kebab(path)}`, `var(${v(['color', ...path])})`);
// Primitive colors (escape hatch, e.g. charts/illustrations)
// A primitive whose class name equals a semantic one (e.g. state-success) is skipped:
// the semantic token must win, otherwise dark mode breaks for that class.
const semanticNames = new Set(walk(tokens.color).map(({ path }) => kebab(path)));
for (const { path } of walk(tokens.primitive.color)) {
  if (path[0] === 'shadow') continue;
  const name = kebab(path);
  if (semanticNames.has(name)) {
    if (path[0] !== 'state') console.warn(`  ⚠ primitive "${name}" has the same class name as a semantic color — only the semantic one is exposed.`);
    continue;
  }
  t(`color-${name}`, `var(${v(['primitive', 'color', ...path])})`);
}
// Spacing: named steps -> p-md, gap-sm, m-xs ... (numeric p-4 etc. still work on a 4px grid)
t('spacing', '4px');
for (const { path } of walk(tokens.spacing)) t(`spacing-${kebab(path)}`, `var(${v(['spacing', ...path])})`);
for (const { path } of walk(tokens.radius)) t(`radius-${kebab(path)}`, `var(${v(['radius', ...path])})`);
for (const { path } of walk(tokens.shadow)) t(`shadow-${kebab(path)}`, `var(${v(['shadow', ...path])})`);
t('font-main', `var(${v(['font', 'family', 'main'])})`);
t('font-secondary', `var(${v(['font', 'family', 'secondary'])})`);
for (const { path } of walk(tokens.font.weight)) t(`font-weight-${kebab(path)}`, `var(${v(['font', 'weight', ...path])})`);
for (const { path } of walk(tokens.font.size)) {
  t(`text-${kebab(path)}`, `var(${v(['font', 'size', ...path])})`);
  t(`text-${kebab(path)}--line-height`, `var(${v(['font', 'line-height', ...path])})`);
}
t('breakpoint-tablet', bp.tablet.$value);
t('breakpoint-desktop', bp.desktop.$value);

// Utilities
const utilities = [];
for (const { path, token } of walk(tokens.typography)) {
  const s = token.$value;
  utilities.push(
    `@utility type-${kebab(path)} {\n` +
      `  font-family: ${ref(s.fontFamily)};\n` +
      `  font-weight: ${s.fontWeight};\n` +
      `  font-size: ${s.fontSize};\n` +
      `  line-height: ${s.lineHeight};\n` +
      `  letter-spacing: var(--ds-font-letter-spacing-default);\n}`
  );
}
utilities.push(
  `@utility type-display {\n  font-family: var(--ds-font-family-main);\n  font-weight: 700;\n  font-size: var(--ds-layout-display-size);\n  line-height: 1.1;\n}`
);
for (const { path } of walk(tokens['stroke-width'])) {
  utilities.push(`@utility border-w-${kebab(path)} {\n  border-width: var(${v(['stroke-width', ...path])});\n}`);
}
utilities.push(
  `@utility ds-container {\n  width: 100%;\n  max-width: var(--ds-layout-max-width);\n  margin-inline: auto;\n  padding-inline: var(--ds-layout-margin);\n}`,
  `@utility ds-grid {\n  display: grid;\n  grid-template-columns: repeat(var(--ds-layout-columns), minmax(0, 1fr));\n  column-gap: var(--ds-layout-gutter);\n}`
);

const css = `/* AUTO-GENERATED from tokens/tokens.json by scripts/build-tokens.mjs — do not edit by hand. */

:root {
${rootLines.join('\n')}
  color-scheme: light;
}

/* Dark theme: add data-theme="dark" to <html> (or any container). */
[data-theme='dark'] {
${darkLines.join('\n')}
  color-scheme: dark;
}

@media (min-width: ${bp.tablet.$value}) {
  :root {
${tabletLines.map((l) => '  ' + l).join('\n')}
  }
}

@media (min-width: ${bp.desktop.$value}) {
  :root {
${desktopLines.map((l) => '  ' + l).join('\n')}
  }
}

@theme inline {
${theme.join('\n')}
}

${utilities.join('\n\n')}

/* Always generate every design-system utility (also when class names are built dynamically). */
@source inline("type-{${walk(tokens.typography).map(({ path }) => kebab(path)).join(',')},display}");
@source inline("shadow-{${walk(tokens.shadow).map(({ path }) => kebab(path)).join(',')}}");
@source inline("border-w-{${walk(tokens['stroke-width']).map(({ path }) => kebab(path)).join(',')}}");
`;

writeFileSync(join(root, 'src/styles/tokens.css'), css);
console.log(`✓ tokens.css written (${rootLines.length} variables, ${utilities.length} utilities)`);
