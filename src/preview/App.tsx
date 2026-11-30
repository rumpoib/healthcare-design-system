import { useEffect, useState } from 'react';
import { ComponentsPage } from './ComponentsPage';
import { ExamplePage } from './ExamplePage';
import { TokensPage } from './TokensPage';
import { AppointmentsScreen } from '../screens/AppointmentsScreen';
import { PatientsScreen } from '../screens/PatientsScreen';

type Tab = 'components' | 'tokens' | 'example' | 'appointments' | 'patients';

export function App() {
  const params = new URLSearchParams(location.search);
  const [tab, setTab] = useState<Tab>((params.get('tab') as Tab) || 'components');
  const [dark, setDark] = useState(params.get('theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  if (tab === 'example') return <ExamplePage />;
  if (tab === 'appointments') return <AppointmentsScreen />;
  if (tab === 'patients') return <PatientsScreen />;
  return (
    <div className="min-h-screen bg-background-default text-text-primary">
      <main className="ds-container flex flex-col gap-2xl py-2xl">
        <header className="flex flex-wrap items-end justify-between gap-sm">
          <div>
            <p className="type-label-200 text-text-secondary">Healthcare Design System</p>
            <h1 className="type-display">{tab === 'tokens' ? 'Design Tokens' : 'Components'}</h1>
          </div>
          <nav className="flex flex-wrap gap-xs" aria-label="Preview">
            {(['components', 'tokens', 'example', 'appointments', 'patients'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                aria-current={tab === t ? 'page' : undefined}
                className={`rounded-full px-sm py-xs type-body-semibold-m ${tab === t ? 'bg-element-button text-text-on-color' : 'bg-background-surface text-text-primary'}`}
              >
                {t === 'tokens' ? 'Tokens' : t === 'example' ? 'Example screen' : t === 'appointments' ? 'Appointments' : t === 'patients' ? 'Patients' : 'Components'}
              </button>
            ))}
            <button onClick={() => setDark(!dark)} className="rounded-full bg-background-surface px-sm py-xs type-body-semibold-m">
              {dark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </nav>
        </header>
        {tab === 'tokens' ? <TokensPage /> : <ComponentsPage />}
      </main>
    </div>
  );
}
