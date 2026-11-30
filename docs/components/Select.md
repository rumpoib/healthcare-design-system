# Select

Dropdown to choose one option. Custom listbox, fully keyboard accessible.

**Figma:** [Fields / input (trigger) + interactive-selection (options, node 420:1845)](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=355-738) · **Code:** `src/components/Select/` · **Import:** `import { Select } from './src'`

## When to use
- Choosing one of ≥ 4 known options: specialty, doctor, room.

## Don't use for
- 2–3 options (radio buttons would be better — not in the system yet).
- Free text.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `label` | `string` | yes |  |
| `options` | `{ value, label, disabled? }[]` | yes |  |
| `value` | `string` |  | Selected value (controlled). |
| `onChange` | `(value: string) => void` |  |  |
| `placeholder` | `string` |  | Default "Select…". |
| `help / error / disabled` |  |  | Same as `Input`. |

## Example

```tsx
const [spec, setSpec] = useState<string>();
<Select label="Specialty" value={spec} onChange={setSpec}
  options={[{ value: 'cardio', label: 'Cardiology' }, { value: 'neuro', label: 'Neurology' }]} />
```

## Accessibility
- ARIA combobox + listbox. Keys: ↑ ↓ Home End, Enter/Space select, Esc close, type a letter to jump.
- Selected option has a check mark, not only color.
