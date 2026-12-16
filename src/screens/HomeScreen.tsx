import { useState } from 'react';
import { AppointmentCard, Button, Card, Gauge, StatCard } from '../index';
import { cn } from '../lib/cn';
import { DocPortalShell } from './DocPortalShell';
import { upcomingByDay } from './data';

// Home / Dashboard. Figma: Desktop Dashboard › home.

const days = [
  { id: '2025-12-03', weekday: 'Fri', date: 'Dec 3, 2025' },
  { id: '2025-12-04', weekday: 'Thursday', date: 'Dec 4, 2025' },
  { id: '2025-12-05', weekday: 'Sat', date: 'Dec 5, 2025' },
];
const TODAY = '2025-12-04';

export function HomeScreen() {
  const [day, setDay] = useState(TODAY);
  const list = upcomingByDay[day] ?? [];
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
            {list.length} appointments on {selected.date}
          </p>
          <ul className="flex flex-col">
            {list.map((a) => (
              <li key={a.patientName + a.time}>
                <AppointmentCard {...a} className="px-0 py-sm" onCall={() => {}} onMore={() => {}} />
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </DocPortalShell>
  );
}
