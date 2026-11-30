# Logo

DocPortal logo mark with optional word mark.

**Figma:** [Navigation / logo-text](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=546-8052) · **Code:** `src/components/Logo/` · **Import:** `import { Logo } from './src'`

## When to use
- Top of navigation, login screens.

## Don't use for
- Decoration.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `size` | `24 | 32 | 40 | 48` |  | Default 32. |
| `showText` | `boolean` |  | Default true. |

## Example

```tsx
<Logo size={48} />
```

## Accessibility
- Brand colors are fixed (logos are exempt from contrast rules).
