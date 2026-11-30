# Icon

SVG icon from the design-system set. Color follows the text color.

**Figma:** [Icons page (24×24 variants)](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=201-875) · **Code:** `src/components/Icon/` · **Import:** `import { Icon } from './src'`

## When to use
- Inside buttons, fields, lists, next to text.

## Don't use for
- Illustrations or photos.
- Emojis instead of icons.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `name` | `IconName` | yes | See the list in AGENTS.md. |
| `size` | `16 | 24 | 32` |  | Default 24. |
| `label` | `string` |  | Only if the icon alone carries meaning; otherwise it is hidden from screen readers. |

## Example

```tsx
<Icon name="calendar" />
<Icon name="error" className="text-state-error" label="Error" />
```

## Accessibility
- Decorative by default (`aria-hidden`).
