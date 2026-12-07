import { useEffect, useState } from 'react';
import { ComponentsPage } from './ComponentsPage';
import { ExamplePage } from './ExamplePage';
import { TokensPage } from './TokensPage';
import { AppointmentsScreen } from '../screens/AppointmentsScreen';

const tabs = [
  { id: 'components', label: 'Components' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'example', label: 'Dashboard' },
  { id: 'appointments', label: 'Appointments' },
] as const;
type Tab = (typeof tabs)[number]['id'];
const isTab = (v: string | null): v is Tab => tabs.some((t) => t.id === v);

// Tab from #hash (shareable link) or ?tab=; theme from ?theme=, the host page, or the device.
function initialTab(): Tab {
  const fromHash = location.hash.slice(1);
  const fromQuery = new URLSearchParams(location.search).get('tab');
  return isTab(fromHash) ? fromHash : isTab(fromQuery) ? fromQuery : 'components';
}
function initialDark(): boolean {
  const q = new URLSearchParams(location.search).get('theme');
  if (q) return q === 'dark';
  const host = document.documentElement.dataset.theme;
  if (host === 'dark' || host === 'light') return host === 'dark';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export function App() {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [dark, setDark] = useState(initialDark);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    if (location.hash.slice(1) !== tab) history.replaceState(null, '', `#${tab}`);
    window.scrollTo(0, 0);
  }, [tab]);

  useEffect(() => {
    const onHash = () => {
      const h = location.hash.slice(1);
      if (isTab(h)) setTab(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const isScreen = tab === 'example' || tab === 'appointments';

  return (
    <>
      {isScreen && (
        <div className="bg-background-default pb-[96px]">
          {tab === 'example' ? <ExamplePage /> : <AppointmentsScreen />}
        </div>
      )}
      {!isScreen && (
        <div className="min-h-screen bg-background-default pb-[96px] text-text-primary">
          <main className="ds-container flex flex-col gap-2xl py-2xl">
            <header>
              <p className="type-label-200 text-text-secondary">Healthcare Design System</p>
              <h1 className="type-display">{tab === 'tokens' ? 'Design Tokens' : 'Components'}</h1>
            </header>
            {tab === 'tokens' ? <TokensPage /> : <ComponentsPage />}
          </main>
        </div>
      )}

      {/* Floating preview switcher — documentation only, not part of the design system. */}
      <nav
        aria-label="Preview"
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-sm pb-[max(16px,env(safe-area-inset-bottom,0px))]"
      >
        <div className="flex max-w-full items-center gap-xxs overflow-x-auto rounded-full bg-background-surface p-xxs shadow-lg">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              className={`shrink-0 rounded-full px-sm py-xs type-body-semibold-m ${
                tab === t.id ? 'bg-element-button text-text-on-color' : 'text-text-primary hover:bg-option-default'
              }`}
            >
              {t.label}
            </button>
          ))}
          <button
            onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="shrink-0 rounded-full px-sm py-xs type-body-semibold-m text-text-primary hover:bg-option-default"
          >
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>
    </>
  );
}
