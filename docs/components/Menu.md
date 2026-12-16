# Menu

Small action menu opened from an icon button ("⋯"). ARIA menu: ↑ ↓ Home End, Enter/Space, Esc returns focus.

**Figma:** not in the design file yet (see the separate "DocPortal – New UI" Figma file) · **Import:** `import { Menu } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `label` | `string` | yes | Trigger name, e.g. "More options for Joyce Doe". |
| `items` | `{ label, onSelect, icon?, danger? }[]` | yes | `danger` = red (Cancel, Delete). |
| `icon` | `IconName` | | Default `ellipsis`. |
| `align` | `'left' \| 'right'` | | Default `right`. |

## Example

```tsx
<Menu label="More options for Joyce Doe" items={[
  { label: 'View details', icon: 'person', onSelect: openDetails },
  { label: 'Cancel appointment', icon: 'close', danger: true, onSelect: confirmCancel },
]} />
```
