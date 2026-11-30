# IconButton

Button that shows only an icon.

**Figma:** [Dashboard header icons · Cards / patients (phone)](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=227-2216) · **Code:** `src/components/IconButton/` · **Import:** `import { IconButton } from './src'`

## When to use
- Header tools (notifications, settings, help), call, more, close.

## Don't use for
- Main actions — use `Button` with text.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `icon` | `IconName` | yes |  |
| `label` | `string` | yes | Accessible name, also shown as tooltip. |
| `variant` | `'ghost' | 'filled'` |  | Default `ghost`. `filled` = round blue. |
| `size` | `24 | 32` |  | Icon size, default 24. |

## Example

```tsx
<IconButton icon="settings" label="Settings" />
<IconButton icon="phone" label="Call Joyce Doe" variant="filled" />
```

## Accessibility
- `label` is required.
