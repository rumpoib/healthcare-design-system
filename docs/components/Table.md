# Table

Data table with optional sorting and custom cells. Scrolls horizontally inside itself on small screens.

**Figma:** [Tables / Column + Header (378:15797) + Cell (378:15776)](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=378-15814) · **Code:** `src/components/Table/` · **Import:** `import { Table } from './src'`

## When to use
- Lists of records: patients, transactions, medications.

## Don't use for
- Page layout.
- Very wide tables on mobile — mark less important columns `hideOnMobile`.

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `caption` | `string` | yes | Table name for screen readers (`showCaption` to show it). |
| `columns` | `TableColumn[]` | yes | `{ key, header, sortable?, render?, align?, hideOnMobile? }`. |
| `rows` | `Row[]` | yes |  |
| `rowKey` | `(row) => string` | yes | Stable unique key. |
| `emptyText` | `string` |  | Default "No data". |

## Example

```tsx
<Table caption="Transactions" rows={rows} rowKey={(r) => r.id} columns={[
  { key: 'name', header: 'Name', sortable: true },
  { key: 'amount', header: 'Amount', align: 'right', render: (r) => `€ ${r.amount}` },
  { key: 'status', header: 'Status', render: (r) => <Badge tone="success">{r.status}</Badge> },
]} />
```

## Accessibility
- Real `<table>` with `<th scope="col">`; sortable headers are buttons and expose `aria-sort`.
