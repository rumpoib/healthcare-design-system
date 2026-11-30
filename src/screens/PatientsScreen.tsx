import { useMemo, useRef, useState, type FormEvent, type RefObject } from 'react';
import {
  AppShell, Badge, Button, Card, IconButton, Input, Search, Select, SideNav, StatCard, Table,
  type BadgeTone, type SelectOption, type SideNavItem, type TableColumn,
} from '../index';

// Patients screen for DocPortal: patient table with search/filter and a form to add a new patient.
// Built only from design-system components and token classes.

/* ---------- Data ---------- */

type Sex = 'Female' | 'Male' | 'Other';
type PatientStatus = 'Stable' | 'Monitoring' | 'Critical' | 'New';

type Patient = {
  id: string;
  name: string;
  /** ISO date, e.g. "1958-04-12". */
  birthDate: string;
  sex: Sex;
  phone: string;
  email: string;
  condition: string;
  /** ISO date the patient was registered. */
  registered: string;
  /** ISO date of the last visit, or "" when there has been none yet. */
  lastVisit: string;
  status: PatientStatus;
};

/**
 * Demo clock. The sample data is fixed, so "today" is fixed too;
 * in the real app it comes from the current date and the patients API.
 */
const TODAY = '2026-11-30';

const samplePatients: Patient[] = [
  { id: 'P-1001', name: 'Ellie Jenkins', birthDate: '1958-04-12', sex: 'Female', phone: '+44 20 7946 0101', email: 'ellie.jenkins@example.com', condition: 'Chronic kidney disease, stage 3', registered: '2024-02-14', lastVisit: '2026-11-30', status: 'Stable' },
  { id: 'P-1002', name: 'Vick Davis', birthDate: '1971-09-03', sex: 'Male', phone: '+44 20 7946 0102', email: '', condition: 'Polycystic kidney disease', registered: '2023-06-20', lastVisit: '2026-11-18', status: 'Monitoring' },
  { id: 'P-1003', name: 'Joyce Doe', birthDate: '1983-01-27', sex: 'Female', phone: '+44 20 7946 0103', email: 'joyce.doe@example.com', condition: 'Hypertensive nephropathy', registered: '2025-03-02', lastVisit: '2026-11-25', status: 'Stable' },
  { id: 'P-1004', name: 'Marco Bellini', birthDate: '1949-11-15', sex: 'Male', phone: '+39 06 4891 2210', email: 'm.bellini@example.com', condition: 'End-stage renal disease, on dialysis', registered: '2022-10-11', lastVisit: '2026-11-28', status: 'Critical' },
  { id: 'P-1005', name: 'Rosa Zaragoza', birthDate: '1990-07-08', sex: 'Female', phone: '+34 91 123 4567', email: 'rosa.z@example.com', condition: 'Kidney stones', registered: '2026-11-04', lastVisit: '2026-11-10', status: 'Stable' },
  { id: 'P-1006', name: 'Brad Bouchard', birthDate: '1966-02-21', sex: 'Male', phone: '+1 514 555 0188', email: '', condition: 'Diabetic nephropathy', registered: '2024-08-30', lastVisit: '2026-10-02', status: 'Monitoring' },
  { id: 'P-1007', name: 'Amira Haddad', birthDate: '1977-12-01', sex: 'Female', phone: '+44 20 7946 0107', email: 'amira.haddad@example.com', condition: 'Kidney transplant follow-up', registered: '2021-05-17', lastVisit: '2026-11-21', status: 'Stable' },
  { id: 'P-1008', name: 'Paul Tom', birthDate: '1995-05-30', sex: 'Male', phone: '+44 20 7946 0108', email: 'paul.tom@example.com', condition: 'IgA nephropathy', registered: '2026-11-19', lastVisit: '', status: 'New' },
  { id: 'P-1009', name: 'Sofia Lindqvist', birthDate: '1952-08-19', sex: 'Female', phone: '+46 8 123 456 78', email: '', condition: 'Acute kidney injury', registered: '2026-10-28', lastVisit: '2026-11-29', status: 'Critical' },
  { id: 'P-1010', name: 'Kenji Watanabe', birthDate: '1988-03-14', sex: 'Male', phone: '+81 3 1234 5678', email: 'kenji.w@example.com', condition: 'Nephrotic syndrome', registered: '2025-12-09', lastVisit: '2026-11-12', status: 'Monitoring' },
];

/** Table row: a patient plus the computed age. */
type Row = Patient & { age: number };

const statusTone: Record<PatientStatus, BadgeTone> = { Stable: 'success', Monitoring: 'warning', Critical: 'error', New: 'info' };

const statusFilterOptions: SelectOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'Stable', label: 'Stable' },
  { value: 'Monitoring', label: 'Monitoring' },
  { value: 'Critical', label: 'Critical' },
  { value: 'New', label: 'New' },
];
const sexOptions: SelectOption[] = [
  { value: 'Female', label: 'Female' },
  { value: 'Male', label: 'Male' },
  { value: 'Other', label: 'Other' },
];
const newStatusOptions: SelectOption[] = statusFilterOptions.filter((o) => o.value !== 'all');

const navItems: SideNavItem[] = [
  { id: 'home', label: 'Home', icon: 'home', href: '#home' },
  { id: 'appointments', label: 'Appointments', icon: 'schedule', href: '#appointments' },
  { id: 'patients', label: 'Patients', icon: 'person', href: '#patients' },
  { id: 'balance', label: 'Balance', icon: 'payment', href: '#balance' },
  { id: 'medications', label: 'Medications', icon: 'pill', href: '#medications' },
  { id: 'reports', label: 'Reports', icon: 'report', href: '#reports' },
];

/* ---------- Helpers ---------- */

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** Age in full years on `onDate` (both ISO dates). */
const ageOn = (birthIso: string, onDate: string) => {
  const [by, bm, bd] = birthIso.split('-').map(Number);
  const [ty, tm, td] = onDate.split('-').map(Number);
  return ty - by - (tm < bm || (tm === bm && td < bd) ? 1 : 0);
};

const nextPatientId = (list: Patient[]) => {
  const max = Math.max(1000, ...list.map((p) => Number(p.id.replace('P-', '')) || 0));
  return `P-${max + 1}`;
};

/* ---------- Screen ---------- */

export function PatientsScreen() {
  const [activeNav, setActiveNav] = useState('patients');
  const [patients, setPatients] = useState<Patient[]>(samplePatients);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [announcement, setAnnouncement] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const count = (s: PatientStatus) => patients.filter((p) => p.status === s).length;
  const newThisMonth = patients.filter((p) => p.registered.slice(0, 7) === TODAY.slice(0, 7)).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return patients
      .filter((p) => statusFilter === 'all' || p.status === statusFilter)
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.condition.toLowerCase().includes(q))
      .map((p): Row => ({ ...p, age: ageOn(p.birthDate, TODAY) }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [patients, query, statusFilter]);

  // Four compact columns so the table fits next to the form without scrolling: ID, age and sex sit
  // under the patient name. On phones condition and status are hidden and the badge moves under the name.
  const columns: TableColumn<Row>[] = [
    {
      key: 'name',
      header: 'Patient',
      sortable: true,
      render: (r) => (
        <span className="flex flex-col items-start gap-xxs">
          <span className="tablet:whitespace-nowrap">{r.name}</span>
          <span className="type-caption-s text-text-secondary">{r.id} · {r.age} y, {r.sex}</span>
          <Badge tone={statusTone[r.status]} className="tablet:hidden">{r.status}</Badge>
        </span>
      ),
    },
    { key: 'condition', header: 'Condition', hideOnMobile: true },
    {
      key: 'lastVisit',
      header: 'Last visit',
      sortable: true,
      render: (r) =>
        r.lastVisit ? (
          <time dateTime={r.lastVisit} className="whitespace-nowrap">{formatDate(r.lastVisit)}</time>
        ) : (
          <span className="text-text-secondary">No visits yet</span>
        ),
    },
    { key: 'status', header: 'Status', hideOnMobile: true, render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
  ];

  const addPatient = (p: Omit<Patient, 'id' | 'registered' | 'lastVisit'>) => {
    const id = nextPatientId(patients);
    setPatients((list) => [...list, { ...p, id, registered: TODAY, lastVisit: '' }]);
    // Make sure the new patient is visible in the table.
    setQuery('');
    setStatusFilter('all');
    setAnnouncement(`${p.name} was added to the patient list with ID ${id}.`);
  };

  const goToForm = () => formRef.current?.querySelector<HTMLElement>('input')?.focus();

  return (
    <AppShell
      title="Patients"
      nav={
        <SideNav
          items={navItems}
          activeId={activeNav}
          onNavigate={(item, e) => { e.preventDefault(); setActiveNav(item.id); }}
          user={{ name: 'Dr. Paolo Rodon', role: 'Nephrologist' }}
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
      {/* Key numbers */}
      <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
        <StatCard title="Total patients" value={String(patients.length)} description="All registered patients" />
        <StatCard title="New this month" value={String(newThisMonth)} description="Registered in November 2026" />
        <StatCard title="Monitoring" value={String(count('Monitoring'))} description="Need regular check-ups" />
        <StatCard title="Critical" value={String(count('Critical'))} description="Need immediate attention" />
      </div>

      {/* List + add form */}
      <div className="grid grid-cols-1 gap-md desktop:grid-cols-3">
        <Card
          title="Patient list"
          className="min-w-0 desktop:col-span-2"
          action={<Button size="sm" icon="add" onClick={goToForm}>Add a patient</Button>}
        >
          <div className="flex flex-col gap-sm tablet:flex-row tablet:items-end">
            <Search
              aria-label="Search patients by name, ID or condition"
              placeholder="Search by name, ID or condition"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="tablet:flex-1"
            />
            <Select
              label="Status"
              options={statusFilterOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="tablet:w-1/3"
            />
          </div>
          <p className="type-caption-s text-text-secondary" aria-live="polite">
            Showing {visible.length} of {patients.length} patients
          </p>
          <Table<Row>
            caption="Patients"
            rows={visible}
            rowKey={(r) => r.id}
            columns={columns}
            emptyText="No patients match your search or filter."
          />
        </Card>

        <Card title="Add a new patient" className="self-start">
          <AddPatientForm formRef={formRef} onAdd={addPatient} />
        </Card>
      </div>

      <p className="sr-only" role="status">{announcement}</p>
    </AppShell>
  );
}

/* ---------- Add patient form ---------- */

type Draft = {
  name: string; birthDate: string; sex: string; phone: string; email: string; condition: string; status: string;
};
const emptyDraft: Draft = { name: '', birthDate: '', sex: '', phone: '', email: '', condition: '', status: 'New' };

type AddPatientFormProps = {
  formRef: RefObject<HTMLFormElement | null>;
  onAdd: (p: Omit<Patient, 'id' | 'registered' | 'lastVisit'>) => void;
};

function AddPatientForm({ formRef, onAdd }: AddPatientFormProps) {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});
  const [saved, setSaved] = useState('');

  const set = (field: keyof Draft) => (value: string) => {
    setDraft((d) => ({ ...d, [field]: value }));
    setSaved('');
  };

  const validate = (d: Draft) => {
    const next: typeof errors = {};
    if (!d.name.trim()) next.name = 'Enter the patient’s full name.';
    if (!d.birthDate) next.birthDate = 'Enter the date of birth.';
    else if (d.birthDate > TODAY) next.birthDate = 'Date of birth cannot be in the future.';
    if (!d.sex) next.sex = 'Choose the patient’s sex.';
    if (!d.phone.trim()) next.phone = 'Enter a phone number.';
    else if (!/^\+?[\d\s()-]{6,}$/.test(d.phone.trim())) next.phone = 'Use digits only, e.g. +44 20 7946 0000.';
    if (d.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) next.email = 'Enter an email like name@example.com.';
    if (!d.condition.trim()) next.condition = 'Enter the main condition or reason for care.';
    return next;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate(draft);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Move focus to the first invalid field so keyboard and screen-reader users land on the problem.
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    const name = draft.name.trim();
    onAdd({
      name,
      birthDate: draft.birthDate,
      sex: draft.sex as Sex,
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      condition: draft.condition.trim(),
      status: draft.status as PatientStatus,
    });
    setDraft(emptyDraft);
    setSaved(`${name} was added to the patient list.`);
  };

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-sm" aria-label="Add a new patient">
      <Input
        label="Full name"
        placeholder="e.g. John Smith"
        autoComplete="off"
        value={draft.name}
        onChange={(e) => set('name')(e.target.value)}
        error={errors.name}
      />
      <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2 desktop:grid-cols-1">
        <Input
          label="Date of birth"
          type="date"
          max={TODAY}
          value={draft.birthDate}
          onChange={(e) => set('birthDate')(e.target.value)}
          error={errors.birthDate}
        />
        <Select label="Sex" options={sexOptions} value={draft.sex} onChange={set('sex')} error={errors.sex} />
      </div>
      <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2 desktop:grid-cols-1">
        <Input
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          placeholder="+44 20 7946 0000"
          value={draft.phone}
          onChange={(e) => set('phone')(e.target.value)}
          error={errors.phone}
        />
        <Input
          label="Email (optional)"
          type="email"
          autoComplete="off"
          placeholder="name@example.com"
          value={draft.email}
          onChange={(e) => set('email')(e.target.value)}
          error={errors.email}
        />
      </div>
      <Input
        label="Main condition"
        placeholder="e.g. Chronic kidney disease"
        autoComplete="off"
        value={draft.condition}
        onChange={(e) => set('condition')(e.target.value)}
        error={errors.condition}
      />
      <Select
        label="Status"
        options={newStatusOptions}
        value={draft.status}
        onChange={set('status')}
        help="Use “New” until the first visit."
      />
      <p className="type-caption-s text-text-secondary">All fields are required unless marked optional.</p>
      {saved && <p className="type-body-semibold-s text-state-success">{saved}</p>}
      <div className="flex justify-end">
        <Button type="submit" icon="add">Add patient</Button>
      </div>
    </form>
  );
}
