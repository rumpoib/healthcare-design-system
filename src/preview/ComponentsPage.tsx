import { useState, type ReactNode } from 'react';
import {
  AppointmentCard, Avatar, Badge, Button, Card, Icon, iconNames, Input, Logo, Search, Select, SideNav, StatCard, Table,
  type BadgeTone, type SideNavItem,
} from '../index';

// Visual overview of every component and state, to compare with Figma.

function Section({ title, figma, children }: { title: string; figma: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-sm border-t border-border-default pt-lg">
      <div>
        <h2 className="type-heading-semibold-m">{title}</h2>
        <p className="type-caption-m text-text-secondary">Figma: {figma}</p>
      </div>
      {children}
    </section>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <span className="type-caption-s text-text-secondary">{children}</span>
);

const specialties = [
  { value: 'cardio', label: 'Cardiology' },
  { value: 'derma', label: 'Dermatology' },
  { value: 'neuro', label: 'Neurology' },
  { value: 'pedia', label: 'Pediatrics' },
  { value: 'ortho', label: 'Orthopedics', disabled: true },
];

type Txn = { id: string; date: string; name: string; amount: number; status: 'Waiting' | 'Confirmed' | 'Cancelled' };
const txns: Txn[] = [
  { id: 'TXN-01245', date: '12/2/2026', name: 'Ellie Jenkins', amount: 450, status: 'Waiting' },
  { id: 'TXN-01244', date: '12/2/2026', name: 'Vick Davis', amount: 543, status: 'Confirmed' },
  { id: 'TXN-01243', date: '12/2/2026', name: 'Rosa Zaragoza', amount: 325, status: 'Cancelled' },
  { id: 'TXN-01242', date: '12/2/2026', name: 'Paul Tom', amount: 450, status: 'Confirmed' },
  { id: 'TXN-01241', date: '11/2/2026', name: 'Daniel Tallessie', amount: 240, status: 'Cancelled' },
];
const statusTone: Record<Txn['status'], BadgeTone> = { Waiting: 'warning', Confirmed: 'success', Cancelled: 'error' };

const navItems: SideNavItem[] = [
  { id: 'home', label: 'Home', icon: 'home', href: '#home' },
  { id: 'appointments', label: 'Appointments', icon: 'schedule', href: '#appointments' },
  { id: 'patients', label: 'Patients', icon: 'person', href: '#patients' },
  { id: 'balance', label: 'Balance', icon: 'payment', href: '#balance' },
  { id: 'medications', label: 'Medications', icon: 'pill', href: '#medications' },
  { id: 'reports', label: 'Reports', icon: 'report', href: '#reports' },
];

export function ComponentsPage() {
  const [nav, setNav] = useState('home');
  const [spec, setSpec] = useState('derma');
  return (
    <div className="flex flex-col gap-2xl">
      <Section title="Icon" figma="Icons (24×24) · <Icon name size label>">
        <div className="grid grid-cols-4 gap-sm tablet:grid-cols-8 desktop:grid-cols-[repeat(13,minmax(0,1fr))]">
          {iconNames.map((n) => (
            <div key={n} className="flex flex-col items-center gap-xxs rounded-sm bg-background-surface p-xs">
              <Icon name={n} />
              <Label>{n}</Label>
            </div>
          ))}
        </div>
        <div className="flex items-end gap-sm">
          <Icon name="home" size={16} /> <Icon name="home" size={24} /> <Icon name="home" size={32} />
          <Icon name="error" className="text-state-error" /> <Icon name="checkbox-checked" className="text-state-success" />
          <Label>16 / 24 / 32 · color via text-*</Label>
        </div>
      </Section>

      <Section title="Button" figma="Buttons / buttons · size LG / MD / SM">
        <div className="flex flex-col gap-sm">
          {(['lg', 'md', 'sm'] as const).map((s) => (
            <div key={s} className="flex flex-wrap items-center gap-md">
              <span className="w-8 type-body-semibold-s uppercase">{s}</span>
              <Button size={s} icon="add">Button</Button>
              <Button size={s} icon="add" data-preview="hover">Hover</Button>
              <Button size={s} icon="add" data-preview="pressed">Pressed</Button>
              <Button size={s} icon="add" data-preview="focus">Focus</Button>
              <Button size={s} icon="add" disabled>Disabled</Button>
              <Button size={s} icon="add" aria-label="Add" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Input" figma="Fields / input">
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
          <Input label="Patient name" placeholder="John Smith" />
          <Input label="Date of birth" placeholder="dd.mm.yyyy" icon="calendar" help="Format: day.month.year" />
          <Input label="National ID" defaultValue="12345" error="National ID must be 10 digits" />
          <Input label="Patient number" defaultValue="P-00421" disabled />
        </div>
      </Section>

      <Section title="Search" figma="Fields / search">
        <div className="w-full tablet:w-1/2 desktop:w-1/3">
          <Search aria-label="Search patients" placeholder="Search patients" />
        </div>
      </Section>

      <Section title="Select" figma="Fields / input (field) + interactive-selection (options)">
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
          <Select label="Specialty" options={specialties} value={spec} onChange={setSpec} />
          <Select label="Doctor" options={specialties} placeholder="Select a doctor" help="Available doctors only" />
          <Select label="Room" options={specialties} error="This field is required" />
          <Select label="Shift" options={specialties} disabled />
        </div>
      </Section>

      <Section title="Avatar" figma="Navigation / avatar">
        <div className="flex items-center gap-md">
          {([32, 40, 48, 64] as const).map((s) => <Avatar key={s} name="Dr. Maria Ivanova" size={s} />)}
          <Label>no photo · 32 / 40 / 48 / 64 · with photo: src=&quot;…&quot;</Label>
        </div>
      </Section>

      <Section title="Badge" figma="Cards / Component 1 (status = wait / conf / canc)">
        <div className="flex flex-wrap items-center gap-sm">
          <Badge tone="warning">Waiting</Badge>
          <Badge tone="success">Confirmed</Badge>
          <Badge tone="error">Cancelled</Badge>
          <Badge tone="info">Info</Badge>
        </div>
      </Section>

      <Section title="Table" figma="Tables / Header + Cell + Column (Dashboard › Balance)">
        <Table<Txn>
          caption="Transaction List"
          showCaption
          rows={txns}
          rowKey={(r) => r.id}
          columns={[
            { key: 'id', header: 'Transaction ID', sortable: true },
            { key: 'date', header: 'Date', sortable: true, hideOnMobile: true },
            { key: 'name', header: 'Name', sortable: true },
            { key: 'amount', header: 'Amount', sortable: true, align: 'right', render: (r) => `€ ${r.amount}` },
            { key: 'status', header: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          ]}
        />
      </Section>

      <Section title="Cards" figma="Cards / cards-dashboard · patients">
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
          <StatCard title="Total patients" value="10,421" change="+15.2%" trend="positive" description="Data obtained for the last 7 days" />
          <StatCard title="Discharges" value="1,100" change="+12.3%" trend="negative" description="Data obtained for the last 7 days" />
          <Card title="Upcoming Appointments" className="desktop:col-span-2">
            <AppointmentCard patientName="Joyce Doe" type="Consultation" time="11:00 AM" price="€ 40" onCall={() => {}} actions={[{ label: 'View details', icon: 'person', onSelect: () => {} }, { label: 'Cancel appointment', icon: 'close', danger: true, onSelect: () => {} }]} />
          </Card>
        </div>
      </Section>

      <Section title="SideNav" figma="Navigation / menu-nav">
        <div className="h-[720px] overflow-hidden rounded-md">
          <SideNav
            items={navItems}
            activeId={nav}
            onNavigate={(item, e) => { e.preventDefault(); setNav(item.id); }}
            user={{ name: 'Dr. Paolo Rodon', role: 'Nephrologist' }}
            footer={<p className="type-heading-semibold-xs">Dr. Paolo Rodon’s Dashboard</p>}
          />
        </div>
      </Section>

      <Section title="Logo" figma="Navigation / logo-text">
        <div className="flex flex-wrap items-center gap-lg">
          {([24, 32, 40, 48] as const).map((s) => <Logo key={s} size={s} />)}
          <Logo size={48} showText={false} />
        </div>
      </Section>
    </div>
  );
}
