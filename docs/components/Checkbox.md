# Checkbox

Real checkbox with a visible label, drawn with the `checkbox` icons.

**Figma:** [Register a Patient › Patient Information](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=771-11822) · **Import:** `import { Checkbox } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `label` | `string` | yes | |
| `checked` / `onChange` | | | Controlled like a normal input. |
| `disabled` | `boolean` | | |

## Example

```tsx
<Checkbox label="VIP" checked={vip} onChange={(e) => setVip(e.target.checked)} />
```
