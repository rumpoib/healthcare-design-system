# Search

Pill-shaped search field with a search icon.

**Figma:** [Fields / search](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=327-267) · **Code:** `src/components/Search/` · **Import:** `import { Search } from './src'`

## When to use
- Filtering a table or list.

## Don't use for
- Form fields (use `Input`).

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `aria-label` | `string` | yes | No visible label, so this is required. |
| `…` | `input attributes` |  | `value`, `onChange`, `placeholder`. |

## Example

```tsx
<Search aria-label="Search patients" value={q} onChange={(e) => setQ(e.target.value)} />
```

## Accessibility
- Wrapped in `role="search"`.
