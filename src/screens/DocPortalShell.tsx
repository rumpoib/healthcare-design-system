import { useEffect, useState, type ReactNode } from 'react';
import { AppShell, Button, Checkbox, Icon, IconButton, Modal, Popover, Select, SideNav, type IconName, type SideNavItem } from '../index';

// Shared frame for every DocPortal screen (Figma: Desktop Dashboard).
// Navigation uses real links (#home, #patients …), so it works without JavaScript routing libraries.
// Header: Notifications (popover), Settings (dialog), Help (dialog) — not in Figma yet.

export type ScreenId = 'home' | 'appointments' | 'patients' | 'balance' | 'medications' | 'reports';

export const docPortalNav: (SideNavItem & { id: ScreenId })[] = [
  { id: 'home', label: 'Home', icon: 'home', href: '#home' },
  { id: 'appointments', label: 'Appointments', icon: 'schedule', href: '#appointments' },
  { id: 'patients', label: 'Patients', icon: 'person', href: '#patients' },
  { id: 'balance', label: 'Balance', icon: 'payment', href: '#balance' },
  { id: 'medications', label: 'Medications', icon: 'pill', href: '#medications' },
  { id: 'reports', label: 'Reports', icon: 'report', href: '#reports' },
];

export const doctor = { name: 'Dr Paolo RODON', role: 'Nephrologist' };

/* ---------- Notifications ---------- */

type Note = { id: string; icon: IconName; text: string; time: string; href: string; unread: boolean };
const initialNotes: Note[] = [
  { id: 'n1', icon: 'person', text: 'New patient registered: Claire Wan', time: '10 min ago', href: '#patients', unread: true },
  { id: 'n2', icon: 'close', text: 'Rosa Zaragoza cancelled the 14:00 Meet-up', time: '35 min ago', href: '#appointments', unread: true },
  { id: 'n3', icon: 'payment', text: 'Payment received from Vick Davis (€ 543)', time: '1 h ago', href: '#balance', unread: true },
  { id: 'n4', icon: 'report', text: 'Monthly Patient Summary for Jan 2026 is ready', time: 'Yesterday', href: '#reports', unread: false },
];

function Notifications() {
  const [notes, setNotes] = useState(initialNotes);
  const unread = notes.filter((n) => n.unread).length;
  return (
    <Popover icon="notify" label="Notifications" badge={unread}>
      {(close) => (
        <>
          <ul className="flex flex-col">
            {notes.map((n) => (
              <li key={n.id}>
                <a
                  href={n.href}
                  onClick={() => { setNotes((l) => l.map((x) => (x.id === n.id ? { ...x, unread: false } : x))); close(); }}
                  className="flex items-start gap-sm rounded-sm p-xs transition-colors hover:bg-option-default"
                >
                  <span className="mt-xxs inline-flex rounded-full bg-option-default p-xxs text-element-button">
                    <Icon name={n.icon} size={16} />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className={n.unread ? 'type-body-semibold-m' : 'type-body-regular-s'}>{n.text}</span>
                    <span className="type-caption-s text-text-secondary">
                      {n.time}
                      {n.unread && ' · Unread'}
                    </span>
                  </span>
                  {n.unread && <span aria-hidden="true" className="mt-xs size-2 shrink-0 rounded-full bg-element-button" />}
                </a>
              </li>
            ))}
          </ul>
          <Button
            size="md"
            className="w-full"
            disabled={unread === 0}
            onClick={() => setNotes((l) => l.map((x) => ({ ...x, unread: false })))}
          >
            Mark all as read
          </Button>
        </>
      )}
    </Popover>
  );
}

/* ---------- Settings ---------- */

const themeOptions = [
  { value: 'system', label: 'Same as device' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
function applyTheme(t: string) {
  const dark = t === 'dark' || (t === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'system');
  const [large, setLarge] = useState(() => store.get('ds-large-text') === '1');
  const [email, setEmail] = useState(true);
  useEffect(() => { (document.documentElement.style as CSSStyleDeclaration & { zoom: string }).zoom = large ? '1.15' : ''; }, [large]);
  return (
    <Modal open={open} onClose={onClose} title="Settings">
      <div className="flex flex-col gap-md">
        <Select label="Theme" options={themeOptions} value={theme} onChange={(t) => { setTheme(t); applyTheme(t); }} />
        <fieldset className="flex flex-col gap-sm">
          <legend className="mb-xs type-heading-semibold-xs">Display and alerts</legend>
          <Checkbox label="Larger text (115%)" checked={large} onChange={(e) => { setLarge(e.target.checked); store.set('ds-large-text', e.target.checked ? '1' : '0'); }} />
          <Checkbox label="Email me when an appointment is cancelled" checked={email} onChange={(e) => setEmail(e.target.checked)} />
        </fieldset>
        <p className="type-caption-m text-text-secondary">Changes are applied immediately.</p>
        <Button className="w-full" onClick={onClose}>Done</Button>
      </div>
    </Modal>
  );
}

/* ---------- Help ---------- */

const faq = [
  ['How do I add a patient?', 'Open Patients and press "Add a Patient". Fields marked * are required.'],
  ['How do I book an appointment?', 'Open Appointments and press "Book an appointment", or use "Make an appointment" in the menu.'],
  ['How do I see a patient’s details?', 'Click the patient’s name in any table, or choose "View details" in the ⋯ menu.'],
  ['Can I use the app with the keyboard only?', 'Yes. Use Tab to move, Enter or Space to activate, arrow keys in menus and lists, and Esc to close.'],
];

function HelpDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Help">
      <div className="flex flex-col gap-md">
        <section className="flex flex-col gap-xs">
          <h3 className="type-heading-semibold-xs">Frequently asked questions</h3>
          <div className="flex flex-col divide-y divide-border-default rounded-sm bg-option-default px-sm">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-xs">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-sm rounded-xs type-body-semibold-m [&::-webkit-details-marker]:hidden">
                  {q}
                  <Icon name="arrow-down" size={24} className="transition-transform group-open:rotate-180" />
                </summary>
                <p className="pt-xs type-body-regular-s">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-xxs">
          <h3 className="type-heading-semibold-xs">Contact support</h3>
          <p className="type-body-regular-s">Email: support@docportal.example · Phone: +359 2 555 0100</p>
          <p className="type-body-regular-s text-text-secondary">Monday–Friday, 8:00–18:00</p>
        </section>
        <Button className="w-full" onClick={onClose}>Close</Button>
      </div>
    </Modal>
  );
}

/* ---------- Shell ---------- */

export function DocPortalShell({ active, title, children }: { active: ScreenId; title: string; children: ReactNode }) {
  const [dialog, setDialog] = useState<'settings' | 'help' | null>(null);
  return (
    <AppShell
      title={title}
      nav={
        <SideNav
          items={docPortalNav}
          activeId={active}
          user={doctor}
          footer={
            <div className="flex flex-col items-center gap-lg text-center">
              <a href="#appointments" className="type-body-regular-m text-text-link underline-offset-4 hover:underline">
                Make an appointment
              </a>
              <p className="type-heading-semibold-xs">Dr. Paolo Rodon Dashboard</p>
            </div>
          }
        />
      }
      actions={
        <>
          <Notifications />
          <IconButton icon="settings" label="Settings" variant="raised" size={32} aria-haspopup="dialog" onClick={() => setDialog('settings')} />
          <IconButton icon="faq" label="Help" variant="raised" size={32} aria-haspopup="dialog" onClick={() => setDialog('help')} />
          <SettingsDialog open={dialog === 'settings'} onClose={() => setDialog(null)} />
          <HelpDialog open={dialog === 'help'} onClose={() => setDialog(null)} />
        </>
      }
    >
      {children}
    </AppShell>
  );
}
