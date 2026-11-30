# Card

White surface (12px radius, 24px padding) that groups content, with optional title and action.

**Figma:** [Cards page](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=197-1715) · **Code:** `src/components/Card/` · **Import:** `import { Card } from './src'`

## When to use
- Every content block on a dashboard: lists, forms, tables.

## Don't use for
- Card inside Card.
- Whole pages.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `title` | `string` |  | Rendered as `<h2>`. |
| `action` | `ReactNode` |  | Right of the title, e.g. a small `Button`. |
| `children` | `ReactNode` |  |  |

## Example

```tsx
<Card title="Admit Patient List" action={<Button size="sm" icon="add">Add a Patient</Button>}>…</Card>
```

## Accessibility
- Rendered as `<section>` with a heading.
