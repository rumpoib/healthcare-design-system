# AppShell

The frame of every screen: navigation on the left (desktop) or in a drawer (tablet/mobile), page header with title and actions, and the content area.

**Figma:** [UI Kit / Desktop Dashboard](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=227-2216) · **Code:** `src/components/AppShell/` · **Import:** `import { AppShell } from './src'`

## When to use
- Wrap every screen of the app in it.

## Don't use for
- Nest AppShells.
- Add your own `<h1>` — `title` is the page heading.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `nav` | `ReactNode` | yes | Normally `<SideNav>`. |
| `title` | `string` | yes | Page title, rendered as `<h1>`. |
| `actions` | `ReactNode` |  | Right side of the header, usually `IconButton`s. |
| `children` | `ReactNode` | yes | Page content. |

## Example

```tsx
<AppShell title="Appointments" nav={<SideNav items={navItems} activeId="appointments" />}
  actions={<IconButton icon="notify" label="Notifications" />}>
  <Card title="Today">…</Card>
</AppShell>
```

## Accessibility
- Drawer is a modal dialog: focus moves in on open, Esc / backdrop closes, focus returns to the menu button.
- Content is in `<main>`.
