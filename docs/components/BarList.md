# BarList

Horizontal bar chart for comparing a few named values (up to ~10). Every value is also written as text, so the chart works without seeing the bars.

**Figma:** not in Figma yet (added for the Reports screen) · **Import:** `import { BarList } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `label` | `string` | yes | Chart description for screen readers. |
| `items` | `{ label, value, display? }[]` | yes | `display` = text at the end of the bar (default: value). |
| `max` | `number` | | Value of a full bar. Default: the largest value. Use `100` for percentages. |

## Example

```tsx
<BarList label="Success rate by diagnosis" max={100}
  items={[{ label: 'UTI', value: 96, display: '96%' }, { label: 'CKD Stage 3', value: 78, display: '78%' }]} />
```
