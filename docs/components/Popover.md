# Popover

Panel attached to an icon button (e.g. Notifications). Non-modal: Esc / click outside closes, focus goes in and back. Optional unread `badge`.

**Figma:** not in the design file yet (see the separate "DocPortal – New UI" Figma file) · **Import:** `import { Popover } from './src'`

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `icon` | `IconName` | yes | |
| `label` | `string` | yes | Trigger + panel name. |
| `badge` | `number` | | Unread count; hidden when 0. |
| `children` | `ReactNode \| (close) => ReactNode` | yes | Panel content. |

## Example

```tsx
<Popover icon="notify" label="Notifications" badge={3}>
  {(close) => <ul>…</ul>}
</Popover>
```
