# Modal

Dialog on top of the page with a title and close button. Native `<dialog>`: focus is trapped, Esc and backdrop click close it.

**Figma:** [Desktop Dashboard › Register a Patient](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=771-11822) · **Import:** `import { Modal } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `open` | `boolean` | yes | |
| `onClose` | `() => void` | yes | Close button, Esc, backdrop. |
| `title` | `string` | yes | Rendered as `<h2>`. |
| `size` | `'md' \| 'lg'` | | 560px / 920px. |

## Example

```tsx
<Modal open={open} onClose={() => setOpen(false)} title="Register a Patient" size="lg">
  <form>…</form>
</Modal>
```
