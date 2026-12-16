import { useMemo, useState } from 'react';
import { Badge, Card, IconButton, Search, StatCard, Table, type BadgeTone } from '../index';
import { DocPortalShell } from './DocPortalShell';
import { PatientDetailsModal, PatientNameButton } from './PatientDetails';
import { transactions, type Transaction, type TxnStatus } from './data';

// My Balance. Figma: Desktop Dashboard › balance.

const tone: Record<TxnStatus, BadgeTone> = { Waiting: 'warning', Confirmed: 'success', Cancelled: 'error' };

export function BalanceScreen() {
  const [q, setQ] = useState('');
  const [details, setDetails] = useState<string | null>(null);
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? transactions.filter((t) => t.name.toLowerCase().includes(s) || t.id.toLowerCase().includes(s)) : transactions;
  }, [q]);

  return (
    <DocPortalShell active="balance" title="My Balance">
      <Card>
        <Search aria-label="Search transactions by name or ID" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-3">
          <StatCard className="shadow-sm" title="Total Revenue" value="10,421" change="+15,2%" description="From last month" />
          <StatCard className="shadow-sm" title="Pending" value="1,230" change="-2.1%" trend="negative" description="From last month" />
          <StatCard className="shadow-sm" title="Overdue" value="540" change="+1.5%" description="From last month" />
        </div>
        <Table<Transaction>
          caption="Transaction List"
          showCaption
          header="plain"
          rows={rows}
          rowKey={(r) => r.id}
          emptyText="No transactions match your search."
          columns={[
            { key: 'id', header: 'Transaction ID', sortable: true },
            { key: 'date', header: 'Date', hideOnMobile: true },
            { key: 'name', header: 'Name', sortable: true, render: (r) => <PatientNameButton name={r.name} onOpen={setDetails} /> },
            { key: 'amount', header: 'Amount', sortable: true, align: 'right', render: (r) => `€ ${r.amount}` },
            { key: 'status', header: 'Status', render: (r) => <Badge tone={tone[r.status]}>{r.status}</Badge> },
            { key: 'id', header: 'Actions', hideOnMobile: true, render: (r) => <IconButton icon="more" label={`Details for ${r.name}`} onClick={() => setDetails(r.name)} /> },
          ]}
        />
      </Card>
      <PatientDetailsModal name={details} onClose={() => setDetails(null)} />
    </DocPortalShell>
  );
}
