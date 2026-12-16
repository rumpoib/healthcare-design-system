import type { ReactNode } from 'react';
import { AppShell, IconButton, SideNav, type SideNavItem } from '../index';

// Shared frame for every DocPortal screen (Figma: Desktop Dashboard).
// Navigation uses real links (#home, #patients …), so it works without JavaScript routing libraries.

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

export function DocPortalShell({ active, title, children }: { active: ScreenId; title: string; children: ReactNode }) {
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
          <IconButton icon="notify" label="Notifications" variant="raised" size={32} />
          <IconButton icon="settings" label="Settings" variant="raised" size={32} />
          <IconButton icon="faq" label="Help" variant="raised" size={32} />
        </>
      }
    >
      {children}
    </AppShell>
  );
}
