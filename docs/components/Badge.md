# Badge

Status pill with text.

**Figma:** [Cards / Component 1 (status = wait / conf / canc)](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=616-5420) · **Code:** `src/components/Badge/` · **Import:** `import { Badge } from './src'`

## When to use
- Status of an appointment, payment, prescription.

## Don't use for
- Buttons or links.
- Numbers/counters.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `tone` | `'success' | 'warning' | 'error' | 'info'` | yes | Confirmed → success, Waiting/Pending → warning, Cancelled → error. |
| `children` | `ReactNode` | yes | The status text. |

## Example

```tsx
<Badge tone="warning">Waiting</Badge>
```

## Accessibility
- Meaning is in the text, color is extra.
