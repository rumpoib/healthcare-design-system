# Healthcare Design System

Agentic design system for healthcare products. Design tokens and React components are generated from the Figma file **"Rumen's Design System"** and documented so that AI agents can build interfaces from prompts.

**Stack:** React 19 · Tailwind CSS 4 · TypeScript · Vite

## Status

| Stage | What | Status |
|---|---|---|
| A | Design tokens (colors, typography, spacing, radius, shadows, grid) | ✅ |
| B | Core components: Icon, Button, Input, Search, Select, Avatar, Logo | ✅ |
| C | Complex components: Table, SideNav, Card, StatCard, AppointmentCard, Badge | ✅ |
| D | Agent layer: `AGENTS.md`, `CLAUDE.md`, `docs/components/`, `figma-map.json`, `AppShell`, `IconButton` | ✅ |
| E | Validation: an AI agent built the Appointments screen from a prompt using only `AGENTS.md` (`src/screens/AppointmentsScreen.tsx`) | ✅ |

## For AI agents

Start with **[AGENTS.md](./AGENTS.md)** (rules, catalog, tokens, pitfalls, checklist).
Component docs: [`docs/components/`](./docs/components/README.md). Figma → code map: [`figma-map.json`](./figma-map.json).

## Structure

```
tokens/tokens.json          ← source of truth (W3C Design Tokens format, from Figma)
scripts/build-tokens.mjs    ← converts tokens.json → src/styles/tokens.css
src/styles/tokens.css       ← generated CSS variables + Tailwind theme (do not edit)
src/styles/index.css        ← entry stylesheet (import once in your app)
src/preview/                ← visual preview of tokens and components
```

## Run locally

```bash
npm install
npm run dev
```

## Accessibility

Every semantic color pair is checked against **WCAG 2.2 AA** in light and dark theme
(text ≥ 4.5:1, borders/icons/focus ≥ 3:1). The check runs on every build and fails it on a regression:

```bash
npm run check:contrast
```

Every screen and its main states (dialogs, menus, reports) are also checked with **axe** (WCAG 2.2 A/AA),
in light and dark theme, on desktop and phone — 55 checks:

```bash
npm run check:a11y
```

## Components

```tsx
import { Button, Input, Select, Search, Icon, Avatar, Logo } from './src';

<Button size="md" icon="add">New appointment</Button>
<Input label="Patient name" placeholder="John Smith" error="This field is required" />
<Select label="Specialty" options={[{ value: 'cardio', label: 'Cardiology' }]} value={v} onChange={setV} />
<Search aria-label="Search patients" placeholder="Search" />
<Icon name="calendar" size={24} />
<Avatar name="Dr. Maria Ivanova" src="/photo.jpg" />
<Logo size={32} />
```

| Component | Figma source | Notes |
|---|---|---|
| `Icon` | Icons page (24×24) | 26 icons, color = `currentColor`, sizes 16/24/32 |
| `Button` | Buttons / buttons | sizes `lg` `md` `sm`; hover/pressed/focus/disabled automatic |
| `Input` | Fields / input | label, help, error, optional trailing icon; fluid width |
| `Search` | Fields / search | pill field with search icon; needs `aria-label` |
| `Select` | Fields / input + interactive-selection | keyboard accessible listbox (↑ ↓ Enter Esc Home End) |
| `Avatar` | Navigation / avatar | photo or account icon; 32/40/48/64 |
| `Logo` | Navigation / logo-text | sizes 24/32/40/48, optional word mark |
| `Badge` | Cards / Component 1 | status pill: `success` `warning` `error` `info` |
| `Table` | Tables / Header + Cell + Column | sortable columns, custom cells, `hideOnMobile`, horizontal scroll |
| `SideNav` | Navigation / menu-nav | logo, user, items with active state, footer slot |
| `Card` | Cards | base container with optional title + action |
| `StatCard` | Cards / cards-dashboard | KPI with trend (color + arrow) |
| `AppointmentCard` | Cards / patients | upcoming appointment with call / more buttons |

## Using tokens

Only design-system values exist — Tailwind's default palette is removed.

| Need | Class examples |
|---|---|
| Color | `bg-background-default`, `bg-background-surface`, `text-text-primary`, `text-text-secondary`, `border-border-strong` (inputs), `border-border-default` (dividers), `bg-element-button` + `text-text-on-color`, `bg-state-error` + `text-text-on-state` |
| Typography | `type-heading-semibold-m`, `type-body-regular-s`, `type-caption-s`, `type-display` (responsive) |
| Spacing | `p-md`, `gap-sm`, `mt-2xl` (xxs 4 · xs 8 · sm 16 · md 24 · lg 32 · xl 40 · 2xl 48) |
| Radius | `rounded-sm`, `rounded-md`, `rounded-full` |
| Shadow | `shadow-sm`, `shadow-md`, `shadow-lg` |
| Stroke | `border-w-sm`, `border-w-md` |
| Layout | `ds-container`, `ds-grid` (4 / 8 / 12 columns), breakpoints `tablet:` (768px) and `desktop:` (1280px) |
| Dark theme | add `data-theme="dark"` to `<html>` or any container |

## License

Copyright (c) 2026 Rumen I. Poibrenski. **All rights reserved.** The code is public so it can be viewed and evaluated; it may not be copied or reused without written permission. See [LICENSE](./LICENSE).
