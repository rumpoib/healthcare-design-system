# Textarea

Multi-line text field with label, help and error — same look as `Input`.

**Figma:** [Register a Patient › Address, Special Note](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=771-11822) · **Import:** `import { Textarea } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `label` | `string` | yes | |
| `help` / `error` | `string` | | |
| `rows` | `number` | | Default 4. |

## Example

```tsx
<Textarea label="Address" placeholder="Enter full address" rows={3} />
```
