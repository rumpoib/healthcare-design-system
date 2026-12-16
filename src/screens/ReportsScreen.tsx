import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Badge, BarList, Card, Gauge, Icon, StatCard, Table, type BadgeTone, type IconName } from '../index';
import { DocPortalShell } from './DocPortalShell';
import { medications, patients, transactions, type Transaction, type TxnStatus } from './data';

// Reports. Figma: Desktop Dashboard › reports (list). Clicking a report opens it.
// Numbers are derived from the same sample data as the other screens where possible.

type ReportId = 'patients' | 'revenue' | 'outcomes' | 'growth';

const reports: { id: ReportId; title: string; description: string; period: string; icon: IconName }[] = [
  { id: 'patients', title: 'Monthly Patient Summary', description: 'Overview of patient admissions and discharges', period: 'Jan 2026', icon: 'group' },
  { id: 'revenue', title: 'Revenue Report', description: 'Financial performance and billing analytics', period: 'Jan 2026', icon: 'bank' },
  { id: 'outcomes', title: 'Treatment Outcomes', description: 'Success rates and recovery statistics', period: 'Jan 2026', icon: 'vitals' },
  { id: 'growth', title: 'Growth Analysis', description: 'Year-over growth metrics', period: 'Q3 2026', icon: 'trending-up' },
];

const euro = (n: number) => `€ ${n.toLocaleString('en-US')}`;
const countBy = <T,>(rows: T[], key: (r: T) => string) =>
  Object.entries(rows.reduce<Record<string, number>>((acc, r) => ((acc[key(r)] = (acc[key(r)] ?? 0) + 1), acc), {}))
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

export function ReportsScreen() {
  const [open, setOpen] = useState<ReportId | null>(null);
  const [lastOpened, setLastOpened] = useState<ReportId | null>(null);
  const tileRefs = useRef<Partial<Record<ReportId, HTMLButtonElement | null>>>({});

  // Back to the list: return focus to the report that was opened.
  useEffect(() => {
    if (!open && lastOpened) tileRefs.current[lastOpened]?.focus();
  }, [open, lastOpened]);

  const report = reports.find((r) => r.id === open);

  return (
    <DocPortalShell active="reports" title="Reports">
      {report ? (
        <ReportView title={report.title} period={report.period} icon={report.icon} onBack={() => setOpen(null)}>
          {report.id === 'patients' && <PatientSummary />}
          {report.id === 'revenue' && <RevenueReport />}
          {report.id === 'outcomes' && <TreatmentOutcomes />}
          {report.id === 'growth' && <GrowthAnalysis />}
        </ReportView>
      ) : (
        <Card>
          <ul className="grid grid-cols-1 gap-md tablet:grid-cols-2">
            {reports.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  ref={(el) => { tileRefs.current[r.id] = el; }}
                  onClick={() => { setLastOpened(r.id); setOpen(r.id); window.scrollTo(0, 0); }}
                  className="flex h-full w-full items-center gap-md rounded-md bg-option-default p-sm text-left transition-colors hover:bg-option-hover"
                >
                  <Icon name={r.icon} size={32} className="text-element-button" />
                  <span className="flex flex-1 flex-col gap-xxs">
                    <span className="type-heading-semibold-s">{r.title}</span>
                    <span className="type-body-regular-s">{r.description}</span>
                    <span className="type-body-regular-s text-text-secondary">{r.period}</span>
                  </span>
                  <Icon name="arrow-right" size={24} />
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </DocPortalShell>
  );
}

function ReportView({ title, period, icon, onBack, children }: { title: string; period: string; icon: IconName; onBack: () => void; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="flex flex-col gap-md">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex w-fit items-center gap-xxs rounded-sm px-xs py-xxs type-body-semibold-m text-text-link transition-colors hover:bg-option-hover hover:text-text-primary"
      >
        <Icon name="arrow-left" size={24} />
        Back to reports
      </button>
      <div className="flex flex-wrap items-center gap-sm">
        <Icon name={icon} size={32} className="text-element-button" />
        <h2 ref={heading} tabIndex={-1} className="type-heading-semibold-m outline-none">{title}</h2>
        <Badge tone="info">{period}</Badge>
      </div>
      {children}
      <p className="type-caption-s text-text-secondary">Sample data for demonstration.</p>
    </div>
  );
}

/* ---------- 1. Monthly Patient Summary ---------- */

function PatientSummary() {
  const byReason = countBy(patients, (p) => p.reason);
  const byAge = countBy(patients, (p) => (p.age < 30 ? 'Under 30' : p.age < 50 ? '30–49' : p.age < 70 ? '50–69' : '70 and over'));
  const female = patients.filter((p) => p.gender === 'Female').length;
  const avgAge = Math.round(patients.reduce((s, p) => s + p.age, 0) / patients.length);
  return (
    <>
      <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
        <StatCard title="Admissions" value={String(patients.length)} change="+8.0%" description="Compared with Dec 2025" />
        <StatCard title="Discharges" value="11" change="+3.5%" description="Compared with Dec 2025" />
        <StatCard title="Average age" value={String(avgAge)} description="Years" />
        <StatCard title="Women / men" value={`${female} / ${patients.length - female}`} description="Admitted patients" />
      </div>
      <div className="grid grid-cols-1 gap-md desktop:grid-cols-2">
        <Card title="Admissions by reason">
          <BarList label="Admissions by reason" items={byReason} />
        </Card>
        <Card title="Admissions by age group">
          <BarList label="Admissions by age group" items={byAge} />
        </Card>
      </div>
    </>
  );
}

/* ---------- 2. Revenue Report ---------- */

const tone: Record<TxnStatus, BadgeTone> = { Waiting: 'warning', Confirmed: 'success', Cancelled: 'error' };

function RevenueReport() {
  const sum = (s: TxnStatus) => transactions.filter((t) => t.status === s).reduce((a, t) => a + t.amount, 0);
  const confirmed = sum('Confirmed');
  const waiting = sum('Waiting');
  const cancelled = sum('Cancelled');
  const total = confirmed + waiting + cancelled;
  return (
    <>
      <div className="grid grid-cols-1 gap-md tablet:grid-cols-3">
        <StatCard title="Received" value={euro(confirmed)} change="+15.2%" description="Confirmed payments" />
        <StatCard title="Pending" value={euro(waiting)} change="-2.1%" trend="negative" description="Waiting for payment" />
        <StatCard title="Cancelled" value={euro(cancelled)} description="Not charged" />
      </div>
      <Card title="Billing by status">
        <BarList
          label="Billing by status"
          max={total}
          items={[
            { label: 'Confirmed', value: confirmed, display: `${euro(confirmed)} · ${Math.round((confirmed / total) * 100)}%` },
            { label: 'Waiting', value: waiting, display: `${euro(waiting)} · ${Math.round((waiting / total) * 100)}%` },
            { label: 'Cancelled', value: cancelled, display: `${euro(cancelled)} · ${Math.round((cancelled / total) * 100)}%` },
          ]}
        />
      </Card>
      <Card title="Largest payments">
        <Table<Transaction>
          caption="Largest payments"
          header="plain"
          rows={[...transactions].sort((a, b) => b.amount - a.amount).slice(0, 5)}
          rowKey={(t) => t.id}
          columns={[
            { key: 'id', header: 'Transaction ID' },
            { key: 'date', header: 'Date', hideOnMobile: true },
            { key: 'name', header: 'Name' },
            { key: 'amount', header: 'Amount', align: 'right', render: (t) => euro(t.amount) },
            { key: 'status', header: 'Status', render: (t) => <Badge tone={tone[t.status]}>{t.status}</Badge> },
          ]}
        />
      </Card>
    </>
  );
}

/* ---------- 3. Treatment Outcomes ---------- */

const outcomes = [
  { label: 'UTI', value: 96 },
  { label: 'Kidney Stones', value: 91 },
  { label: 'Biopsy', value: 89 },
  { label: 'CKD Stage 3', value: 78 },
  { label: 'Kidney Transplant', value: 84 },
];

function TreatmentOutcomes() {
  const onTherapy = medications.filter((m) => m.activeMeds > 0).length;
  return (
    <>
      <div className="grid grid-cols-1 gap-md desktop:grid-cols-3">
        <Card title="Overall success rate">
          <div className="mx-auto w-full max-w-[20rem]">
            <Gauge value={87} label="Overall treatment success rate: 87%" />
          </div>
          <p className="text-center type-body-regular-s text-text-secondary">Goal: 85%</p>
        </Card>
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:col-span-2">
          <StatCard title="Recovered" value="41" change="+6.0%" description="Patients this month" />
          <StatCard title="Readmissions" value="3" description="Within 30 days · 1 fewer than last month" />
          <StatCard title="Average stay" value="4.2 days" description="0.3 days shorter than last month" />
          <StatCard title="On active therapy" value={`${onTherapy} / ${medications.length}`} description="Patients with active medications" />
        </div>
      </div>
      <Card title="Success rate by diagnosis">
        <BarList label="Treatment success rate by diagnosis" max={100} items={outcomes.map((o) => ({ ...o, display: `${o.value}%` }))} />
      </Card>
    </>
  );
}

/* ---------- 4. Growth Analysis ---------- */

const growth = [
  { metric: 'New patients', q3_2025: 312, q3_2026: 361 },
  { metric: 'Appointments', q3_2025: 1240, q3_2026: 1398 },
  { metric: 'Revenue (€)', q3_2025: 86400, q3_2026: 93900 },
  { metric: 'Telemedicine visits', q3_2025: 120, q3_2026: 188 },
];

function GrowthAnalysis() {
  type Row = (typeof growth)[number] & { id: string };
  const rows: Row[] = growth.map((g) => ({ ...g, id: g.metric }));
  const pct = (r: Row) => ((r.q3_2026 - r.q3_2025) / r.q3_2025) * 100;
  return (
    <>
      <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
        {rows.map((r) => (
          <StatCard
            key={r.id}
            title={r.metric}
            value={r.q3_2026.toLocaleString('en-US')}
            change={`+${pct(r).toFixed(1)}%`}
            description="Q3 2026 vs Q3 2025"
          />
        ))}
      </div>
      <Card title="Year-over-year growth">
        <BarList label="Year-over-year growth by metric" items={rows.map((r) => ({ label: r.metric, value: pct(r), display: `+${pct(r).toFixed(1)}%` }))} />
      </Card>
      <Card title="Details">
        <Table<Row>
          caption="Growth details"
          header="plain"
          rows={rows}
          rowKey={(r) => r.id}
          columns={[
            { key: 'metric', header: 'Metric' },
            { key: 'q3_2025', header: 'Q3 2025', align: 'right', render: (r) => r.q3_2025.toLocaleString('en-US') },
            { key: 'q3_2026', header: 'Q3 2026', align: 'right', render: (r) => r.q3_2026.toLocaleString('en-US') },
            { key: 'id', header: 'Change', align: 'right', render: (r) => <span className="text-state-success">+{pct(r).toFixed(1)}%</span> },
          ]}
        />
      </Card>
    </>
  );
}
