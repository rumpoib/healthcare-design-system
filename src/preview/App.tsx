import { useEffect, useState, type ReactNode } from 'react';
import { ComponentsPage } from './ComponentsPage';
import { TokensPage } from './TokensPage';
import { AppointmentsScreen } from '../screens/AppointmentsScreen';
import { BalanceScreen } from '../screens/BalanceScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MedicationsScreen } from '../screens/MedicationsScreen';
import { PatientsScreen } from '../screens/PatientsScreen';
import { ReportsScreen } from '../screens/ReportsScreen';
import type { ScreenId } from '../screens/DocPortalShell';

// Preview app. Routes by #hash so links are shareable:
//   #components, #tokens  → design-system documentation
//   #home, #appointments, #patients, #balance, #medications, #reports → DocPortal app screens

const screens: Record<ScreenId, () => ReactNode> = {
  home: () => <HomeScreen />,
  appointments: () => <AppointmentsScreen />,
  patients: () => <PatientsScreen />,
  balance: () => <BalanceScreen />,
  medications: () => <MedicationsScreen />,
  reports: () => <ReportsScreen />,
};
type Route = 'components' | 'tokens' | ScreenId;
const isScreen = (r: string): r is ScreenId => r in screens;
const isRoute = (r: string | null): r is Route => !!r && (r === 'components' || r === 'tokens' || isScreen(r));

function currentRoute(): Route {
  const h = location.hash.slice(1);
  const q = new URLSearchParams(location.search).get('tab');
  if (isRoute(h)) return h;
  if (q === 'example') return 'home';
  return isRoute(q) ? q : 'components';
}
function initialDark(): boolean {
  const q = new URLSearchParams(location.search).get('theme');
  if (q) return q === 'dark';
  const host = document.documentElement.dataset.theme;
  if (host === 'dark' || host === 'light') return host === 'dark';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export function App() {
  const [route, setRoute] = useState<Route>(currentRoute);
  const [dark, setDark] = useState(initialDark);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    const el = document.documentElement;
    const mo = new MutationObserver(() => setDark(el.dataset.theme === 'dark'));
    mo.observe(el, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    if (location.hash.slice(1) !== route) history.replaceState(null, '', `#${route}`);
    return () => window.removeEventListener('hashchange', onHash);
  }, [route]);

  const go = (r: Route) => { location.hash = r; };
  const inApp = isScreen(route);

  return (
    <>
      {inApp ? (
        <div className="[&_main]:pb-[96px]">{screens[route]()}</div>
      ) : (
        <div className="min-h-screen bg-background-default pb-[96px] text-text-primary">
          <main className="ds-container flex flex-col gap-2xl py-2xl">
            <header>
              <p className="type-label-200 text-text-secondary">Healthcare Design System</p>
              <h1 className="type-display">{route === 'tokens' ? 'Design Tokens' : 'Components'}</h1>
            </header>
            {route === 'tokens' ? <TokensPage /> : <ComponentsPage />}
          </main>
        </div>
      )}

      {/* Floating preview switcher — documentation only, not part of the design system. */}
      <nav aria-label="Preview" className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-sm pb-[max(16px,env(safe-area-inset-bottom,0px))]">
        <div className="flex max-w-full items-center gap-xxs overflow-x-auto rounded-full bg-background-surface p-xxs shadow-lg">
          {([['components', 'Components'], ['tokens', 'Tokens'], ['home', 'DocPortal app']] as const).map(([r, label]) => {
            const active = r === 'home' ? inApp : route === r;
            return (
              <button
                key={r}
                onClick={() => go(r)}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 rounded-full px-sm py-xs type-body-semibold-m ${active ? 'bg-element-button text-text-on-color' : 'text-text-primary hover:bg-option-default'}`}
              >
                {label}
              </button>
            );
          })}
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
