# Input

Single-line text field with label, help text, error message and optional trailing icon. Width fills the container.

**Figma:** [Fields / input](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=355-738) · **Code:** `src/components/Input/` · **Import:** `import { Input } from './src'`

## When to use
- Names, numbers, IDs, dates (with `icon="calendar"`), email, phone.

## Don't use for
- Choosing from a list (use `Select`).
- Searching a list (use `Search`).

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `label` | `string` | yes | Visible label. |
| `help` | `string` |  | Hint under the field. |
| `error` | `string` |  | Error message; turns the field red and replaces `help`. |
| `icon` | `IconName` |  | Trailing icon. |
| `…` | `input attributes` |  | `value`, `onChange`, `placeholder`, `type`, `disabled` … |

## Example

```tsx
<Input label="Patient name" placeholder="John Smith" />
<Input label="National ID" value={id} onChange={…} error="Must be 10 digits" />
```

## Accessibility
- Label linked with `htmlFor`; help/error linked with `aria-describedby`; `aria-invalid` on error.
- Error has an icon + text, not color only.
