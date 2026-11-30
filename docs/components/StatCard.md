# StatCard

KPI card: title, big number, change with trend, description.

**Figma:** [Cards / cards-dashboard](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=255-595) · **Code:** `src/components/Card/` · **Import:** `import { StatCard } from './src'`

## When to use
- Dashboard KPIs: total patients, discharges, revenue.

## Don't use for
- Lists of values.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `title` | `string` | yes |  |
| `value` | `string` | yes | Pre-formatted, e.g. "10,421". |
| `change` | `string` |  | e.g. "+15.2%". |
| `trend` | `'positive' | 'negative'` |  | Good or bad — sets color AND arrow. Default positive. |
| `description` | `string` |  | e.g. "Data obtained for the last 7 days". |

## Example

```tsx
<StatCard title="Total patients" value="10,421" change="+15.2%" description="Data obtained for the last 7 days" />
```

## Accessibility
- Trend shown by color + arrow + hidden text "(increase)/(decrease)".
