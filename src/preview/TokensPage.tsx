import { useState, type ReactNode } from 'react';
import tokens from '../../tokens/tokens.json';

// Visual overview of every token, so designers can compare code with Figma.

type Node = Record<string, unknown>;
const entries = (n: unknown) =>
  Object.entries(n as Node).filter(([k]) => !k.startsWith('$')) as [string, Node][];

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-sm border-t border-border-default pt-lg">
      <div>
        <h2 className="type-heading-semibold-m">{title}</h2>
        {note && <p className="type-caption-m text-text-secondary">{note}</p>}
      </div>
      {children}
    </section>
  );
}

function Swatch({ name, cssVar }: { name: string; cssVar: string }) {
  return (
    <div className="flex flex-col gap-xxs">
      <div
        className="h-16 w-full rounded-sm border border-w-sm border-border-default"
        style={{ background: `var(${cssVar})` }}
      />
      <span className="type-body-semibold-s">{name}</span>
    </div>
  );
}

export function TokensPage() {
  const [dark, setDark] = useState(false);
  const semantic = tokens.color;
  const primitive = tokens.primitive.color;

  return (
    <div data-theme={dark ? 'dark' : 'light'} className="min-h-screen bg-background-default text-text-primary">
      <main className="ds-container flex flex-col gap-2xl py-2xl">
        <header className="flex flex-wrap items-end justify-between gap-sm">
          <div>
            <p className="type-label-200 text-text-secondary">Healthcare Design System · Етап A</p>
            <h1 className="type-display">Design Tokens</h1>
          </div>
          <button
            onClick={() => setDark(!dark)}
            className="rounded-full bg-element-button px-md py-xs type-body-semibold-m text-text-on-color hover:bg-element-hover"
          >
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </header>

        <Section title="Семантични цветове" note="Използвай тези в UI. Сменят се автоматично в Light / Dark.">
          {entries(semantic).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-xs">
              <h3 className="type-heading-semibold-xs capitalize">{group}</h3>
              <div className="grid grid-cols-2 gap-sm tablet:grid-cols-4 desktop:grid-cols-6">
                {entries(items).map(([name]) => (
                  <Swatch key={name} name={`${group}-${name}`} cssVar={`--ds-color-${group}-${name}`} />
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section title="Примитивни цветове" note="Палитра. Не се ползва директно в UI.">
          {entries(primitive)
            .filter(([g]) => g !== 'shadow')
            .map(([group, items]) => (
              <div key={group} className="flex flex-col gap-xs">
                <h3 className="type-heading-semibold-xs capitalize">{group}</h3>
                <div className="grid grid-cols-3 gap-sm tablet:grid-cols-7">
                  {entries(items).map(([name, t]) => (
                    <div key={name} className="flex flex-col gap-xxs">
                      <Swatch name={`${group}-${name}`} cssVar={`--ds-primitive-color-${group}-${name}`} />
                      <span className="type-caption-s text-text-secondary">{String(t.$value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </Section>

        <Section title="Типография" note="Клас: type-<име>">
          <div className="flex flex-col gap-sm">
            {entries(tokens.typography).map(([name, t]) => {
              const v = t.$value as { fontSize: string; lineHeight: string; fontWeight: number };
              return (
                <div key={name} className="grid grid-cols-1 items-baseline gap-xs desktop:grid-cols-[260px_1fr]">
                  <span className="type-caption-s text-text-secondary">
                    type-{name} · {v.fontSize}/{v.lineHeight} · {v.fontWeight}
                  </span>
                  <span className={`type-${name} truncate`}>Пациентски досиета</span>
                </div>
              );
            })}
          </div>
        </Section>

        <Section title="Spacing" note="p-*, m-*, gap-*">
          <div className="flex flex-col gap-xs">
            {entries(tokens.spacing).map(([name, t]) => (
              <div key={name} className="flex items-center gap-sm">
                <span className="w-24 type-body-semibold-s">{name}</span>
                <div className="h-6 bg-element-secondary" style={{ width: `var(--ds-spacing-${name})` }} />
                <span className="type-caption-s text-text-secondary">{String(t.$description ?? '').split(' ')[0] || ''}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Corner radius" note="rounded-*">
          <div className="flex flex-wrap gap-md">
            {entries(tokens.radius).map(([name, t]) => (
              <div key={name} className="flex flex-col items-center gap-xxs">
                <div
                  className="size-20 border border-w-md border-element-button bg-background-surface"
                  style={{ borderRadius: `var(--ds-radius-${name})` }}
                />
                <span className="type-body-semibold-s">{name}</span>
                <span className="type-caption-s text-text-secondary">{String(t.$value)}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Сенки (Elevation)" note="shadow-sm / shadow-md / shadow-lg">
          <div className="flex flex-wrap gap-xl p-sm">
            {(['sm', 'md', 'lg'] as const).map((s) => (
              <div
                key={s}
                className={`flex size-40 items-center justify-center rounded-md bg-background-surface type-heading-semibold-s shadow-${s}`}
              >
                {{ sm: 'Small', md: 'Medium', lg: 'Large' }[s]}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Stroke width" note="border-w-*">
          <div className="flex flex-wrap gap-md">
            {entries(tokens['stroke-width']).map(([name, t]) => (
              <div key={name} className="flex flex-col items-center gap-xxs">
                <div className="h-16 w-24 rounded-xs border-element-button bg-background-surface" style={{ borderWidth: `var(--ds-stroke-width-${name})`, borderStyle: 'solid' }} />
                <span className="type-body-semibold-s">{name}</span>
                <span className="type-caption-s text-text-secondary">{String(t.$value)}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Grid" note="ds-container + ds-grid · Mobile 4 / Tablet 8 / Desktop 12 колони">
          <div className="ds-grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-20 rounded-xs bg-primary-200/50 [&:nth-child(n+5)]:hidden tablet:[&:nth-child(n+5)]:block tablet:[&:nth-child(n+9)]:hidden desktop:[&:nth-child(n+9)]:block" />
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}
