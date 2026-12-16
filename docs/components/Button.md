# Button

Primary action button with optional trailing icon. Hover, pressed, focus and disabled states are automatic.

**Figma:** [Buttons / buttons](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=403-731) · **Code:** `src/components/Button/` · **Import:** `import { Button } from './src'`

## Size rule

- `lg` — the main action of a page or list card ("Add a Patient", "Book an appointment"). See AGENTS.md §3.1.
- `md` — form submit buttons, actions in dialogs.
- `sm` — only in tight spots (table rows, dense toolbars). Never the main action: 24px tall with 12px text.

## When to use
- The main action of a card, form or page: "Save", "Add a patient", "Book".

## Don't use for
- Navigation (use `<a href>`).
- Several primary buttons next to each other — only one main action per area.
- Icon-only toolbar actions (use `IconButton`).

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `size` | `'lg' | 'md' | 'sm'` |  | Default `md`. `lg` for hero/forms, `sm` inside cards and tables. |
| `icon` | `IconName` |  | Icon after the label, e.g. `add`. |
| `children` | `ReactNode` |  | Label. Omit only for icon-only, then `aria-label` is required. |
| `…` | `button attributes` |  | `onClick`, `type`, `disabled` … |

## Example

```tsx
<Button size="sm" icon="add" onClick={openForm}>Add a patient</Button>
<Button type="submit">Save</Button>
```

## Accessibility
- Hover text is dark (Figma hover had 1.6:1 contrast — fixed).
- Visible focus ring.
