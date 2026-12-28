# Avatar

Round photo of a person, or an account icon when there is no photo. The icon has a solid inner disc (`background/default`), so the page never shows through it.

**Figma:** [Navigation / avatar](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=546-8044) · **Code:** `src/components/Avatar/` · **Import:** `import { Avatar } from './src'`

## When to use
- Doctor, patient, user.

## Don't use for
- Logos or icons.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | yes | Alt text. |
| `src` | `string` |  | Photo URL. |
| `size` | `32 | 40 | 48 | 64` |  | Default 64. |

## Example

```tsx
<Avatar name="Dr. Maria Ivanova" src="/img/maria.jpg" size={48} />
```

## Accessibility
- `name` is the alt text.
