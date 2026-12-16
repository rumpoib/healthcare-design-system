import { useState } from 'react';
import { AppointmentCard, Button, Card, Gauge, Modal, StatCard } from '../index';
import { cn } from '../lib/cn';
import { DocPortalShell } from './DocPortalShell';
import { PatientDetailsModal } from './PatientDetails';
import { TODAY, phoneOf, sampleAppointments, type Appointment } from './data';

// Home / Dashboard. Figma: Desktop Dashboard › home.
// Upcoming appointments come from the same schedule as the Appointments screen.

const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const days = [0, 1, 2].map((n) => {
  const id = addDays(TODAY, n);
  const d = new Date(`${id}T12:00:00`);
  return {
    id,
    // Figma: today's column shows the full weekday ("Thursday"), the others the short one ("Fri").
    weekday: d.toLocaleDateString('en-US', { weekday: n === 0 ? 'long' : 'short' }),
    date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  };
});
const time12 = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

export function HomeScreen() {
  const [day, setDay] = useState(TODAY);
  const [cancelled, setCancelled] = useState<string[]>([]);
  const [calling, setCalling] = useState<Appointment | null>(null);
  const [confirmCancel, setConfirmCancel] = useState<Appointment | null>(null);
  const [details, setDetails] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const list = sampleAppointments
    .filter((a) => a.date === day && a.status !== 'Cancelled' && !cancelled.includes(a.id))
    .sort((a, b) => a.time.localeCompare(b.time));
  const selected = days.find((d) => d.id === day)!;

  return (
    <DocPortalShell active="home" title="Dashboard">
      <div className="grid grid-cols-1 gap-md desktop:grid-cols-3">
        {/* Left: KPIs + sales goal */}
        <div className="flex flex-col gap-md desktop:col-span-2">
          <div className="grid grid-cols-1 gap-md tablet:grid-cols-2">
            <StatCard title="Total patients" value="10.421" change="+15,2%" description="Data obtained for the last 7 days" />
            <StatCard title="New patients" value="1,230" change="+5,2%" description="Data obtained for the last 1 days" />
            <StatCard title="Discharges" value="1,100" change="+13,2%" trend="negative" description="Data obtained for the last 7 days" />
            <StatCard title="Bed occupancy" value="85%" change="+2,2%" description="Data obtained for the last 1 days" />
          </div>

          <Card>
            <div className="flex items-start justify-between gap-sm">
              <div className="flex flex-col gap-xs">
                <h2 className="type-heading-semibold-s">Sales Goal</h2>
                <p className="type-heading-semibold-s text-state-success">€32,000</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="type-body-regular-m">Remaining</span>
                <span className="type-heading-semibold-s">€7,600</span>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[28rem]">
              <Gauge value={72} label="Sales goal: 72% reached, €7,600 remaining" />
            </div>
            <div className="flex items-center justify-between gap-sm type-heading-semibold-xs">
              <span>Yearly Earnings</span>
              <span>€24,400</span>
            </div>
          </Card>
        </div>

        {/* Right: upcoming appointments */}
        <Card title="Upcoming Appointments">
          <Button size="md" className="w-full" onClick={() => setDay(TODAY)} aria-pressed={day === TODAY}>
            Today
          </Button>
          <div className="grid grid-cols-3 gap-xxs" role="group" aria-label="Choose a day">
            {days.map((d) => {
              const active = d.id === day;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDay(d.id)}
                  className={cn(
                    'flex flex-col items-center rounded-sm px-xxs py-xs type-body-regular-s transition-colors',
                    active ? 'bg-element-button text-text-on-color' : 'text-text-primary hover:bg-option-default',
                  )}
                >
                  <span>{d.weekday}</span>
                  <span>{d.date}</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" role="status">
            {list.length} appointments on {selected.date}. {announcement}
          </p>
          {list.length === 0 ? (
            <p className="py-sm type-body-regular-s text-text-secondary">No appointments on this day.</p>
          ) : (
            <ul className="flex flex-col">
              {list.map((a) => (
                <li key={a.id}>
                  <AppointmentCard
                    patientName={a.patient}
                    type={a.type}
                    time={time12(a.time)}
                    price={`€ ${a.price}`}
                    className="px-0 py-sm"
                    onCall={() => setCalling(a)}
                    actions={[
                      { label: 'View details', icon: 'person', onSelect: () => setDetails(a.patient) },
                      { label: 'Reschedule', icon: 'schedule', onSelect: () => { location.hash = 'appointments'; } },
                      { label: 'Cancel appointment', icon: 'close', danger: true, onSelect: () => setConfirmCancel(a) },
                    ]}
                  />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Call */}
      <Modal open={!!calling} onClose={() => setCalling(null)} title={calling ? `Call ${calling.patient}` : 'Call'}>
        {calling && (
          <div className="flex flex-col gap-md">
            <div className="flex flex-col gap-xxs rounded-sm bg-option-default p-sm">
              <span className="type-caption-s text-text-secondary">Phone</span>
              <span className="type-heading-semibold-m tabular-nums">{phoneOf(calling.patient)}</span>
              <span className="type-body-regular-s text-text-secondary">
                {calling.type} · {time12(calling.time)}
              </span>
            </div>
            <a
              href={`tel:${phoneOf(calling.patient).replace(/\s/g, '')}`}
              className="inline-flex w-full items-center justify-center gap-xs rounded-sm bg-action-primary px-sm py-3 type-body-semibold-m text-text-on-color transition-colors hover:bg-action-primary-hover hover:text-action-primary-hover-text"
            >
              Call now
            </a>
            <p className="type-caption-s text-text-secondary">Opens your phone app. Sample number for demonstration.</p>
          </div>
        )}
      </Modal>

      {/* Cancel confirmation */}
      <Modal open={!!confirmCancel} onClose={() => setConfirmCancel(null)} title="Cancel appointment?">
        {confirmCancel && (
          <div className="flex flex-col gap-md">
            <p className="type-body-regular-m">
              {confirmCancel.type} with <strong>{confirmCancel.patient}</strong> at {time12(confirmCancel.time)} will be cancelled.
              The patient will be notified.
            </p>
            <div className="flex flex-col gap-sm">
              <Button
                variant="danger"
                className="w-full"
                onClick={() => {
                  setCancelled((c) => [...c, confirmCancel.id]);
                  setAnnouncement(`Appointment with ${confirmCancel.patient} cancelled.`);
                  setConfirmCancel(null);
                }}
              >
                Cancel appointment
              </Button>
              <Button className="w-full" onClick={() => setConfirmCancel(null)}>Keep appointment</Button>
            </div>
          </div>
        )}
      </Modal>

      <PatientDetailsModal name={details} onClose={() => setDetails(null)} />
    </DocPortalShell>
  );
}
