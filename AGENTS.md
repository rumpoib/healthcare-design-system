# AGENTS.md — rules for AI agents using the Healthcare Design System

You are building UI (sites, apps, screens) for a **healthcare product** with this design system.
Read this file completely before writing any UI code. Follow the rules exactly — they exist
because users include elderly people, people with low vision, and people using screen readers.

Source of truth: Figma file **"Rumen's Design System"** → `tokens/tokens.json` → `src/`.

---

## 1. Setup

```tsx
import './src/styles/index.css';            // once, at the app entry
import { AppShell, SideNav, Button, … } from './src';   // everything public is in src/index.ts
```

Stack: **React 19 + Tailwind CSS 4 + TypeScript**. Dark theme: `data-theme="dark"` on `<html>`.

---

## 2. Golden rules (MUST)

1. **Use design-system components first.** Check the catalog (section 4) before writing markup.
   Never re-create a Button, Input, Select, Table, Card, Badge … with raw HTML.
2. **Only design tokens — never raw values.**
   - ❌ `#136fc3`, `rgb()`, `bg-[#fff]`, `p-[13px]`, `text-[15px]`, `style={{ color: … }}`
   - ✅ `bg-background-surface`, `text-text-secondary`, `p-md`, `gap-sm`, `type-body-regular-s`
   - Tailwind's default palette is **removed** (`bg-blue-500` does not exist). Do not try it.
3. **Semantic colors, not primitives.** Use `background-*`, `text-*`, `border-*`, `element-*`,
   `action-*`, `state-*`, `option-*`, `nav-*`, `table-*`. Primitives (`primary-300`, `neutral-500` …)
   are allowed only for charts/illustrations. Semantic colors switch automatically in dark theme.
4. **Text only through typography classes** `type-*` (section 5). Never combine `text-xl font-bold` yourself.
5. **Every screen is wrapped in `<AppShell>`** with a `<SideNav>`. The `title` becomes the page `<h1>`.
   Do not add another `<h1>`. Section titles inside cards are `<h2>` (Card does this for you).
6. **Mobile first.** Base classes = phone (375px). Add `tablet:` (≥ 768px) and `desktop:` (≥ 1280px).
   Test mentally at 375, 768, 1280 and 1440px. No horizontal page scroll (tables scroll inside themselves).
7. **Accessibility is not optional** (WCAG 2.2 AA):
   - every `Input` / `Select` has a visible `label`;
   - every icon-only control has a label (`IconButton label`, `Button aria-label`, `Search aria-label`);
   - status is **never color only** → use `<Badge>` with text; trends use `StatCard` (color + arrow);
   - don't remove focus outlines; don't use `div onClick` — use `Button`, `IconButton` or `<a href>`;
   - images need `alt`; `Avatar` needs `name`.
8. **Don't invent components or tokens.** If something is missing (section 7), compose it from existing
   components and tokens, and say clearly in your answer what was missing.
9. **Before finishing, run `npm run build`.** It checks types and all color contrast pairs.
   Do not finish with errors.

---

## 3. Layout skeleton (copy this)

For DocPortal screens use the shared frame `DocPortalShell` (`src/screens/DocPortalShell.tsx`): it adds
`AppShell`, `SideNav` and the header buttons. For a new product use `AppShell` + `SideNav` directly.

```tsx
<DocPortalShell active="patients" title="Patients">
  {/* KPI row */}
  <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
    <StatCard title="Total patients" value="10,421" change="+15.2%" description="Last 7 days" />
  </div>

  {/* List card — the standard list header (see 3.1) */}
  <Card>
    <div className="flex flex-col gap-sm desktop:flex-row desktop:items-center desktop:justify-between">
      <h2 className="type-heading-semibold-s">Admit Patient List</h2>
      <div className="flex flex-col gap-sm tablet:flex-row tablet:items-center desktop:w-2/3">
        <div className="min-w-0 flex-1">
          <Search aria-label="Search patients" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <Button size="lg" icon="add" onClick={openForm}>Add a Patient</Button>
      </div>
    </div>
    <Table caption="Patient list" header="plain" rows={rows} rowKey={(r) => r.id} columns={columns} />
  </Card>
</DocPortalShell>
```

### 3.1 List header rule (MUST)

Every list/table card has the same header, exactly like **Patients › Admit Patient List** (Figma):

1. **One row:** title (left) · `Search` (grows) · **main action button** (right).
2. The main action button is **`<Button size="lg" icon="add">`** — never `sm` (24px tall, 12px text: too small
   to read and to tap). Use `md` only when there is truly no room. Label = verb + object: "Add a Patient",
   "Book an appointment".
3. **Filters** (status `Select` etc.) go on a **second row**, under the header — never squeezed into the first row.
4. **Phone:** the row stacks (title → search → button) and the button is full width (this is automatic with the
   classes above). Tap targets are at least 44px tall.
5. The table uses `header="plain"`.

Reference implementations: `src/screens/PatientsScreen.tsx`, `src/screens/AppointmentsScreen.tsx`.

Standard navigation items (DocPortal): Home `home`, Appointments `schedule`, Patients `person`,
Balance `payment`, Medications `pill`, Reports `report`.

---

## 4. Component catalog

| Component | Use for | Don't use for |
|---|---|---|
| `AppShell` | The frame of every screen (nav + header + content), responsive with mobile drawer | Nested inside another layout |
| `SideNav` | Main app navigation (inside `AppShell nav`) | Tabs, in-page filters |
| `Button` | The main action of an area ("Save", "Add a patient"). Sizes `lg` `md` `sm`; `variant="danger"` for Clear/Delete | Navigation to another page (use `<a>`), icon-only toolbars (use `IconButton`) |
| `IconButton` | Icon-only actions: header tools (`variant="raised"`), call (`"filled"`), more (`"ghost"`) | Primary actions with text |
| `Input` | Single-line text, numbers, dates. `label`, `help`, `error`, optional `icon` | Choosing from a fixed list (use `Select`) |
| `Search` | Filtering lists/tables | Forms |
| `Select` | Choose one option from a list (≥ 4 options) | Free text |
| `Table` | Lists of records: patients, transactions, medications. Sortable, `render` for custom cells; `header="plain"` on app screens | Layout |
| `Badge` | Status text: Confirmed `success`, Waiting/Pending `warning`, Cancelled `error`, Info `info` | Buttons, counters |
| `Card` | Group related content with an optional title + action | Whole pages |
| `StatCard` | One KPI number with trend | Lists |
| `AppointmentCard` | One upcoming appointment (patient, type, time, price, `onCall`, `actions` menu) | Appointment history tables |
| `Modal` | Forms and confirmations on top of the page (`size="md"` / `"lg"`) | Long multi-step flows (use a page) |
| `Checkbox` | Yes/no options, multiple choice | One choice from a list (use `Select`) |
| `Textarea` | Multi-line text: address, notes | Single line (use `Input`) |
| `Gauge` | One progress value 0–100 (goal reached) | Comparing several values |
| `BarList` | Comparing a few named values (≤ 10) with horizontal bars; value always written as text | Time series / trends over many points |
| `Menu` | "⋯" action menu on a row/card: View details, Reschedule, Cancel (`danger`) | Navigation (use links) |
| `Popover` | Small panel attached to a header icon (Notifications), with optional `badge` count | Forms (use `Modal`) |
| `Avatar` | Person photo or placeholder (32/40/48/64) | Logos |
| `Logo` | DocPortal brand (24/32/40/48) | Decorative icons |
| `Icon` | Icons from the set (16/24/32), color = current text color | Images/illustrations |

Complete example app (6 screens, use as reference): `src/screens/` — `DocPortalShell.tsx` is the shared frame.
Full props and examples: `docs/components/<Name>.md`. Live preview: `npm run dev`.

**Working from a Figma design?** Look up the Figma node / main component id in [`figma-map.json`](./figma-map.json)
and use the mapped component with the listed prop mapping. Never re-create a mapped component from Figma's generated code.

**Icons available** (`<Icon name=…>`): add, arrow-down, arrow-left, arrow-right, arrow-up, calendar,
checkbox (empty box), checkbox-checked, close, ellipsis, error, faq, home, menu, more, notify, payment, person, phone,
pill, report, schedule, search, settings, time, trash, warning, group, bank, vitals, trending-up.

---

## 5. Token cheat sheet

**Colors** (use with `bg-`, `text-`, `border-`):

| Need | Class |
|---|---|
| Page background | `bg-background-default` |
| Card / table / input surface | `bg-background-surface` |
| Main text | `text-text-primary` |
| Secondary text (help, meta, placeholder) | `text-text-secondary` |
| Link | `text-text-link` |
| Divider / card outline (decorative) | `border-border-default` |
| Visible control border (inputs, checkboxes) | `border-border-strong` |
| Primary fill + its text | `bg-action-primary` + `text-text-on-color` |
| Teal accent + its text | `bg-element-secondary` + `text-text-on-secondary` |
| Status text on a surface | `text-state-success` / `-warning` / `-error` / `-info` |
| Status fill + its text | `bg-state-*` + `text-text-on-state` (or just use `Badge`) |

Always pair a fill with its matching "on" text color — never put white text on a light fill.

**Typography** (`type-*`): `display` (responsive hero) · `display-300/200/100` ·
`heading-semibold-2xl/xl/l/m/s/xs` · `heading-regular-*` · `body-regular-l/m/s` · `body-semibold-l/m/s` ·
`body-bold-m` · `label-300/200/100` · `caption-l/m/s`.
Defaults: page title → AppShell; section/card title `type-heading-semibold-s`; body `type-body-regular-s`;
meta/help `type-caption-s` + `text-text-secondary`.

**Spacing** (`p-`, `m-`, `gap-`): `xxs` 4 · `xs` 8 · `sm` 16 · `md` 24 · `lg` 32 · `xl` 40 · `2xl` 48.
Inside cards `gap-sm`; between cards `gap-md`; between page sections `gap-lg`.

**Radius** `rounded-xs/sm/md/lg/xl/full` · **Shadow** `shadow-sm/md/lg` · **Border width** `border-w-sm/md`.

**Grid**: `ds-grid` = 4 / 8 / 12 columns with responsive gutter; `ds-container` = centered max 1440px.

---

## 6. Pitfalls (known traps)

- ⚠ `w-md`, `max-w-md`, `max-w-sm`, `w-lg` … mean **spacing** here (24px, 16px, 32px), not container widths.
  For widths use fractions (`w-1/2`, `desktop:w-1/3`), `w-full`, grids, or `max-w-[28rem]` when unavoidable.
- The color utility for text color is `text-text-primary` (prefix `text-` + token `text-primary`). That's correct.
- `Select` is controlled: pass `value` and `onChange`.
- `Table` needs `caption` (for screen readers) and a stable `rowKey`.
- `Button` default `type="button"`. Use `type="submit"` inside forms.
- Don't put `Card` inside `Card`. Don't put buttons inside table headers.
- Don't use emojis as icons. Use `Icon`.
- Buttons at the bottom of a `Modal` (Got it, Complete, Clear …) fill the width: `className="w-full"`.
  Several of them stack vertically, one per row (see Register a Patient). No half-empty footer rows.
- ⚠ `Button size="sm"` is only for tight spots (inside a table row, a dense toolbar). The main action of a page or
  card is `lg` (or `md`). Putting the main action in `Card action={…}` next to the title is wrong for list cards — use 3.1.

---

## 7. Not in the system yet (don't invent — compose and report)

Secondary / ghost button variants, Radio, Toggle, Date picker (use `Input type="date"`),
Tabs, Filter chips, Toast, Tooltip, Pagination, line/area charts, Carousel, page subtitle slot in `AppShell`,
two-line table cells (compose them in `render`).
A plain tick/check-mark icon does not exist — `checkbox` is an empty box.
If a screen needs one: build the smallest version from tokens + existing components,
put it in the screen file (not in `src/components`), and list it under "Missing from design system" in your answer.

---

## 8. Final checklist

- [ ] Wrapped in `AppShell`; one `h1` (the title)
- [ ] Only components from `src/index.ts` + token classes; no hex, no arbitrary px
- [ ] Works at 375 / 768 / 1280px; tables don't break the page width
- [ ] Every field has a label; every icon-only button has a label; statuses have text
- [ ] List cards follow 3.1: title · search · `lg` main button in one row; filters on the next row
- [ ] Looks right in dark theme (`data-theme="dark"`)
- [ ] `npm run build` passes (types + WCAG contrast)
- [ ] `npm run check:a11y` passes (axe, WCAG 2.2 A/AA on every screen, light/dark, desktop/phone).
      If you add a new screen, add it to `scripts/check-a11y.cjs`.
