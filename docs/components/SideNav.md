# SideNav

Vertical app navigation with logo, signed-in user and menu items (active item: teal background + right bar).

**Figma:** [Navigation / menu-nav](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=227-2256) · **Code:** `src/components/SideNav/` · **Import:** `import { SideNav } from './src'`

## When to use
- Inside `AppShell nav`.

## Don't use for
- Tabs or filters inside a page.
- More than ~8 items.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `items` | `SideNavItem[]` | yes | `{ id, label, icon, href }`. |
| `activeId` | `string` | yes | `id` of the current page. |
| `user` | `{ name, role?, avatarSrc? }` |  | Shown under the logo. |
| `footer` | `ReactNode` |  | Bottom area. |
| `onNavigate` | `(item, event) => void` |  | For client-side routing. |

## Example

```tsx
<SideNav activeId="patients" user={{ name: 'Dr. Paolo Rodon', role: 'Nephrologist' }} items={[
  { id: 'home', label: 'Home', icon: 'home', href: '/' },
  { id: 'patients', label: 'Patients', icon: 'person', href: '/patients' },
]} />
```

## Accessibility
- `<nav aria-label="Main">`; the active link has `aria-current="page"`.
