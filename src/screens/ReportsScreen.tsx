import { Card, Icon, type IconName } from '../index';
import { DocPortalShell } from './DocPortalShell';

// Reports. Figma: Desktop Dashboard › reports.

const reports: { title: string; description: string; period: string; icon: IconName }[] = [
  { title: 'Monthly Patient Summary', description: 'Overview of patient admissions and discharges', period: 'Jan 2026', icon: 'group' },
  { title: 'Revenue Report', description: 'Financial performance and billing analytics', period: 'Jan 2026', icon: 'bank' },
  { title: 'Treatment Outcomes', description: 'Success rates and recovery statistics', period: 'Jan 2026', icon: 'vitals' },
  { title: 'Growth Analysis', description: 'Year-over growth metrics', period: 'Q3 2026', icon: 'trending-up' },
];

export function ReportsScreen() {
  return (
    <DocPortalShell active="reports" title="Reports">
      <Card>
        <ul className="grid grid-cols-1 gap-md tablet:grid-cols-2">
          {reports.map((r) => (
            <li key={r.title}>
              <a
                href="#reports"
                onClick={(e) => e.preventDefault()}
                className="flex h-full items-center gap-md rounded-md bg-option-default p-sm transition-colors hover:bg-option-hover"
              >
                <Icon name={r.icon} size={32} className="text-element-button" />
                <span className="flex flex-col gap-xxs">
                  <span className="type-heading-semibold-s">{r.title}</span>
                  <span className="type-body-regular-s">{r.description}</span>
                  <span className="type-body-regular-s text-text-secondary">{r.period}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </DocPortalShell>
  );
}
