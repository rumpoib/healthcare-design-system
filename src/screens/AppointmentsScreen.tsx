import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AppShell, AppointmentCard, Badge, Button, Card, IconButton, Input, Search, Select, SideNav, StatCard, Table,
  type BadgeTone, type SelectOption, type SideNavItem, type TableColumn,
} from '../index';

// Appointments screen for DocPortal (Figma: Desktop Dashboard › Appointments).
// Built only from design-system components and token classes.

/* ---------- Data ---------- */

type AppointmentType = 'Consultation' | 'Follow-up' | 'Biopsy' | 'Meet-up';
type AppointmentStatus = 'Confirmed' | 'Waiting' | 'Cancelled';

type Appointment = {
  id: string;
  patient: string;
  type: AppointmentType;
  /** ISO date, e.g. "2026-11-30" (sorts correctly as text). */
  date: string;
  /** 24-hour time, e.g. "09:30" (sorts correctly as text). */
  time: string;
  /** Price in euro. */
  price: number;
  status: AppointmentStatus;
};

/**
 * Demo clock. The sample data is fixed, so "today" and "now" are fixed too;
 * in the real app these come from the current date and the appointments API.
 */
const TODAY = '2026-11-30';
const NOW = '10:00';

const sampleAppointments: Appointment[] = [
  { id: 'a1', patient: 'Ellie Jenkins', type: 'Consultation', date: TODAY, time: '08:30', price: 40, status: 'Confirmed' },
  { id: 'a2', patient: 'Vick Davis', type: 'Biopsy', date: TODAY, time: '09:15', price: 120, status: 'Cancelled' },
  { id: 'a3', patient: 'Joyce Doe', type: 'Consultation', date: TODAY, time: '11:00', price: 40, status: 'Confirmed' },
  { id: 'a4', patient: 'Marco Bellini', type: 'Follow-up', date: TODAY, time: '12:30', price: 30, status: 'Waiting' },
  { id: 'a5', patient: 'Rosa Zaragoza', type: 'Meet-up', date: TODAY, time: '14:00', price: 25, status: 'Cancelled' },
  { id: 'a6', patient: 'Brad Bouchard', type: 'Meet-up', date: TODAY, time: '16:00', price: 25, status: 'Confirmed' },
  { id: 'a7', patient: 'Amira Haddad', type: 'Follow-up', date: TODAY, time: '17:15', price: 30, status: 'Waiting' },
  { id: 'a8', patient: 'Paul Tom', type: 'Follow-up', date: '2026-12-01', time: '09:00', price: 30, status: 'Confirmed' },
  { id: 'a9', patient: 'Sofia Lindqvist', type: 'Biopsy', date: '2026-12-02', time: '10:30', price: 120, status: 'Waiting' },
  { id: 'a10', patient: 'Kenji Watanabe', type: 'Consultation', date: '2026-12-03', time: '15:45', price: 40, status: 'Confirmed' },
];

/** Table row: an appointment plus a combined date-time key used for sorting. */
type Row = Appointment & { when: string };

const appointmentTypes: AppointmentType[] = ['Consultation', 'Follow-up', 'Biopsy', 'Meet-up'];
const statusTone: Record<AppointmentStatus, BadgeTone> = { Confirmed: 'success', Waiting: 'warning', Cancelled: 'error' };

const statusFilterOptions: SelectOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'Confirmed', label: 'Confirmed' },
  { value: 'Waiting', label: 'Waiting' },
  { value: 'Cancelled', label: 'Cancelled' },
];
const typeOptions: SelectOption[] = appointmentTypes.map((t) => ({ value: t, label: t }));

const navItems: SideNavItem[] = [
  { id: 'home', label: 'Home', icon: 'home', href: '#home' },
  { id: 'appointments', label: 'Appointments', icon: 'schedule', href: '#appointments' },
  { id: 'patients', label: 'Patients', icon: 'person', href: '#patients' },
  { id: 'balance', label: 'Balance', icon: 'payment', href: '#balance' },
  { id: 'medications', label: 'Medications', icon: 'pill', href: '#medications' },
  { id: 'reports', label: 'Reports', icon: 'report', href: '#reports' },
];

/* ---------- Formatting ---------- */

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
/** Compact date for the table, e.g. "Mon, 30 Nov" (the full date is in the cell's <time dateTime>). */
const formatShortDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const formatPrice = (euro: number) => `€ ${euro}`;

/* ---------- Screen ---------- */

export function AppointmentsScreen() {
  const [activeNav, setActiveNav] = useState('appointments');
  const [appointments, setAppointments] = useState<Appointment[]>(sampleAppointments);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const today = appointments.filter((a) => a.date === TODAY);
  const countToday = (s: AppointmentStatus) => today.filter((a) => a.status === s).length;

  const upcoming = today
    .filter((a) => a.status !== 'Cancelled' && a.time >= NOW)
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 3);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments
      .filter((a) => statusFilter === 'all' || a.status === statusFilter)
      .filter((a) => !q || a.patient.toLowerCase().includes(q))
      .map((a): Row => ({ ...a, when: `${a.date}T${a.time}` }))
      .sort((a, b) => a.when.localeCompare(b.when));
  }, [appointments, query, statusFilter]);

  // Four compact columns so the table fits next to the side card without scrolling:
  // type sits under the patient name, time under the date. On phones price and status
  // columns are hidden and the status badge moves under the patient name.
  const columns: TableColumn<Row>[] = [
    {
      key: 'patient',
      header: 'Patient',
      sortable: true,
      render: (r) => (
        <span className="flex flex-col items-start gap-xxs">
          <span className="tablet:whitespace-nowrap">{r.patient}</span>
          <span className="type-caption-s text-text-secondary">{r.type}</span>
          <Badge tone={statusTone[r.status]} className="tablet:hidden">{r.status}</Badge>
        </span>
      ),
    },
    {
      key: 'when',
      header: 'Date & time',
      sortable: true,
      render: (r) => (
        <span className="flex flex-col whitespace-nowrap">
          <time dateTime={r.date} title={formatDate(r.date)}>{formatShortDate(r.date)}</time>
          <span className="type-caption-s text-text-secondary">{formatTime(r.time)}</span>
        </span>
      ),
    },
    { key: 'price', header: 'Price', align: 'right', hideOnMobile: true, render: (r) => formatPrice(r.price) },
    { key: 'status', header: 'Status', hideOnMobile: true, render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
  ];

  const book = (a: Omit<Appointment, 'id' | 'status'>) => {
    setAppointments((list) => [...list, { ...a, id: `new-${Date.now()}`, status: 'Waiting' }]);
    setBookingOpen(false);
    setAnnouncement(`Appointment booked for ${a.patient} on ${formatDate(a.date)} at ${formatTime(a.time)}.`);
  };

  return (
    <AppShell
      title="Appointments"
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
      {/* Today's key numbers */}
      <section aria-labelledby="today-heading" className="flex flex-col gap-sm">
        <h2 id="today-heading" className="type-heading-semibold-s">
          Today, <time dateTime={TODAY}>{formatDate(TODAY)}</time>
        </h2>
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
          <StatCard title="Appointments today" value={String(today.length)} description="All appointments scheduled for today" />
          <StatCard title="Confirmed" value={String(countToday('Confirmed'))} description="Patient confirmed attendance" />
          <StatCard title="Waiting" value={String(countToday('Waiting'))} description="Waiting for patient confirmation" />
          <StatCard title="Cancelled" value={String(countToday('Cancelled'))} description="Cancelled by patient or clinic" />
        </div>
      </section>

      {/* List + upcoming */}
      <div className="grid grid-cols-1 gap-md desktop:grid-cols-3">
        <Card
          title="Appointment list"
          className="min-w-0 desktop:col-span-2"
          action={<Button size="sm" icon="add" onClick={() => setBookingOpen(true)}>Book appointment</Button>}
        >
          <div className="flex flex-col gap-sm tablet:flex-row tablet:items-end">
            <Search
              aria-label="Search appointments by patient name"
              placeholder="Search by patient name"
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
            Showing {visible.length} of {appointments.length} appointments
          </p>
          <Table<Row>
            caption="Appointments"
            rows={visible}
            rowKey={(r) => r.id}
            columns={columns}
            emptyText="No appointments match your search or filter."
          />
        </Card>

        <Card title="Next appointments today">
          {upcoming.length === 0 ? (
            <p className="type-body-regular-s text-text-secondary">No more appointments today.</p>
          ) : (
            <ol className="flex flex-col divide-y divide-border-default">
              {upcoming.map((a) => (
                <li key={a.id}>
                  <AppointmentCard
                    patientName={a.patient}
                    type={a.type}
                    time={formatTime(a.time)}
                    price={formatPrice(a.price)}
                    className="px-0"
                  />
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <p className="sr-only" role="status">{announcement}</p>

      <BookingDialog open={bookingOpen} onClose={() => setBookingOpen(false)} onBook={book} />
    </AppShell>
  );
}

/* ---------- Booking dialog ----------
 * The design system has no Modal/Dialog yet (AGENTS.md §7), so this is the smallest version:
 * a native <dialog> (focus trap, Esc to close, inert background) styled with tokens,
 * containing design-system Input, Select and Button.
 */

type BookingDialogProps = {
  open: boolean;
  onClose: () => void;
  onBook: (a: Omit<Appointment, 'id' | 'status'>) => void;
};

type Draft = { patient: string; type: string; date: string; time: string; price: string };
const emptyDraft: Draft = { patient: '', type: 'Consultation', date: TODAY, time: '', price: '40' };

function BookingDialog({ open, onClose, onBook }: BookingDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setDraft(emptyDraft);
      setErrors({});
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const set = (field: keyof Draft) => (value: string) => setDraft((d) => ({ ...d, [field]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!draft.patient.trim()) next.patient = 'Enter the patient name.';
    if (!draft.date) next.date = 'Choose a date.';
    if (!draft.time) next.time = 'Choose a time.';
    const price = Number(draft.price);
    if (draft.price === '' || Number.isNaN(price) || price < 0) next.price = 'Enter a price of 0 or more.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onBook({
      patient: draft.patient.trim(),
      type: draft.type as AppointmentType,
      date: draft.date,
      time: draft.time,
      price,
    });
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-[32rem] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-md bg-background-surface p-md text-text-primary shadow-lg backdrop:bg-primary-900/50"
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-sm">
        <div className="flex items-center justify-between gap-sm">
          <h2 id={titleId} className="type-heading-semibold-s">Book an appointment</h2>
          <IconButton icon="close" label="Close" onClick={onClose} />
        </div>
        <Input
          label="Patient name"
          placeholder="e.g. John Smith"
          autoComplete="off"
          value={draft.patient}
          onChange={(e) => set('patient')(e.target.value)}
          error={errors.patient}
        />
        <Select label="Appointment type" options={typeOptions} value={draft.type} onChange={set('type')} />
        <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2">
          <Input label="Date" type="date" value={draft.date} onChange={(e) => set('date')(e.target.value)} error={errors.date} />
          <Input label="Time" type="time" value={draft.time} onChange={(e) => set('time')(e.target.value)} error={errors.time} />
        </div>
        <Input
          label="Price (€)"
          type="number"
          inputMode="decimal"
          min={0}
          value={draft.price}
          onChange={(e) => set('price')(e.target.value)}
          error={errors.price}
        />
        <p className="type-caption-s text-text-secondary">New appointments start as “Waiting” until the patient confirms.</p>
        <div className="flex justify-end">
          <Button type="submit">Book appointment</Button>
        </div>
      </form>
    </dialog>
  );
}
