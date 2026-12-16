# Gauge

Half-circle progress gauge 0–100.

**Figma:** [Cards / sales-goal](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=246-11464) · **Import:** `import { Gauge } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `value` | `number` | yes | 0–100 |
| `label` | `string` | yes | Accessible description. |
| `centerText` | `string` | | Default `<value>%`. |

## Example

```tsx
<Gauge value={72} label="Sales goal: 72% reached" />
```
