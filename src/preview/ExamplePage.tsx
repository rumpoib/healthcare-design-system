import { useState } from 'react';
import {
  AppShell, AppointmentCard, Badge, Button, Card, IconButton, Search, SideNav, StatCard, Table,
  type BadgeTone, type SideNavItem,
} from '../index';

// Example screen built ONLY from design-system components (Figma: Desktop Dashboard › Home).

const navItems: SideNavItem[] = [
  { id: 'home', label: 'Home', icon: 'home', href: '#home' },
  { id: 'appointments', label: 'Appointments', icon: 'schedule', href: '#appointments' },
  { id: 'patients', label: 'Patients', icon: 'person', href: '#patients' },
  { id: 'balance', label: 'Balance', icon: 'payment', href: '#balance' },
  { id: 'medications', label: 'Medications', icon: 'pill', href: '#medications' },
  { id: 'reports', label: 'Reports', icon: 'report', href: '#reports' },
];

type Patient = { name: string; gender: string; age: number; visit: string; reason: string; status: string };
const patients: Patient[] = [
  { name: 'Ellie Jenkins', gender: 'Female', age: 23, visit: '28/1/2026', reason: 'Consultation', status: 'Confirmed' },
  { name: 'Vick Davis', gender: 'Male', age: 34, visit: '28/1/2026', reason: 'Biopsy', status: 'Waiting' },
  { name: 'Rosa Zaragoza', gender: 'Female', age: 18, visit: '28/1/2026', reason: 'Meet-up', status: 'Cancelled' },
  { name: 'Paul Tom', gender: 'Male', age: 45, visit: '29/1/2026', reason: 'Follow-up', status: 'Confirmed' },
];
const tone: Record<string, BadgeTone> = { Confirmed: 'success', Waiting: 'warning', Cancelled: 'error' };

export function ExamplePage() {
  const [active, setActive] = useState('home');
  return (
    <AppShell
      title="Dashboard"
      nav={
        <SideNav
          items={navItems}
          activeId={active}
          onNavigate={(item, e) => { e.preventDefault(); setActive(item.id); }}
          user={{ name: 'Dr. Paolo Rodon', role: 'Nephrologist' }}
          footer={<p className="type-heading-semibold-xs">Dr. Paolo Rodon’s Dashboard</p>}
        />
      }
      actions={
        <>
          <IconButton icon="notify" label="Notifications" />
          <IconButton icon="settings" label="Settings" />
          <IconButton icon="faq" label="Help" />
        </>
      }
    >
      <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
        <StatCard title="Total patients" value="10,421" change="+15.2%" description="Data obtained for the last 7 days" />
        <StatCard title="New patients" value="1,230" change="+5.2%" description="Data obtained for the last 7 days" />
        <StatCard title="Discharges" value="1,100" change="+15.3%" trend="negative" description="Data obtained for the last 7 days" />
        <StatCard title="Bed occupancy" value="85%" change="+2.2%" description="Data obtained for the last 7 days" />
      </div>
      <div className="grid grid-cols-1 gap-md desktop:grid-cols-3">
        <Card
          title="Admit Patient List"
          className="desktop:col-span-2"
          action={<Button size="sm" icon="add">Add a Patient</Button>}
        >
          <Search aria-label="Search patients" placeholder="Search" />
          <Table<Patient>
            caption="Admitted patients"
            rows={patients}
            rowKey={(r) => r.name}
            columns={[
              { key: 'name', header: 'Name', sortable: true },
              { key: 'gender', header: 'Gender', hideOnMobile: true },
              { key: 'age', header: 'Age', sortable: true, align: 'right' },
              { key: 'visit', header: 'Date of visit', hideOnMobile: true },
              { key: 'reason', header: 'Reason', hideOnMobile: true },
              { key: 'status', header: 'Status', render: (r) => <Badge tone={tone[r.status]}>{r.status}</Badge> },
            ]}
          />
        </Card>
        <Card title="Upcoming Appointments">
          <AppointmentCard patientName="Joyce Doe" type="Consultation" time="11:00 AM" price="€ 40" onCall={() => {}} onMore={() => {}} />
          <AppointmentCard patientName="Brad Bouchard" type="Meet-up" time="4:00 PM" price="€ 40" onCall={() => {}} onMore={() => {}} />
        </Card>
      </div>
    </AppShell>
  );
}
