import { useState, type ReactNode } from 'react';
import { Avatar, Button, Icon, iconNames, Input, Logo, Search, Select } from '../index';

// Visual overview of every component and state, to compare with Figma.

function Section({ title, figma, children }: { title: string; figma: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-sm border-t border-border-default pt-lg">
      <div>
        <h2 className="type-heading-semibold-m">{title}</h2>
        <p className="type-caption-m text-text-secondary">Figma: {figma}</p>
      </div>
      {children}
    </section>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <span className="type-caption-s text-text-secondary">{children}</span>
);

const specialties = [
  { value: 'cardio', label: 'Кардиология' },
  { value: 'derma', label: 'Дерматология' },
  { value: 'neuro', label: 'Неврология' },
  { value: 'pedia', label: 'Педиатрия' },
  { value: 'ortho', label: 'Ортопедия', disabled: true },
];

export function ComponentsPage() {
  const [spec, setSpec] = useState('derma');
  return (
    <div className="flex flex-col gap-2xl">
      <Section title="Icon" figma="Icons (24×24) · <Icon name size label>">
        <div className="grid grid-cols-4 gap-sm tablet:grid-cols-8 desktop:grid-cols-[repeat(13,minmax(0,1fr))]">
          {iconNames.map((n) => (
            <div key={n} className="flex flex-col items-center gap-xxs rounded-sm bg-background-surface p-xs">
              <Icon name={n} />
              <Label>{n}</Label>
            </div>
          ))}
        </div>
        <div className="flex items-end gap-sm">
          <Icon name="home" size={16} /> <Icon name="home" size={24} /> <Icon name="home" size={32} />
          <Icon name="error" className="text-state-error" /> <Icon name="check-filled" className="text-state-success" />
          <Label>16 / 24 / 32 · цвят чрез text-*</Label>
        </div>
      </Section>

      <Section title="Button" figma="Buttons / buttons · size LG / MD / SM">
        <div className="flex flex-col gap-sm">
          {(['lg', 'md', 'sm'] as const).map((s) => (
            <div key={s} className="flex flex-wrap items-center gap-md">
              <span className="w-8 type-body-semibold-s uppercase">{s}</span>
              <Button size={s} icon="add">Button</Button>
              <Button size={s} icon="add" data-preview="hover">Hover</Button>
              <Button size={s} icon="add" data-preview="pressed">Pressed</Button>
              <Button size={s} icon="add" data-preview="focus">Focus</Button>
              <Button size={s} icon="add" disabled>Disabled</Button>
              <Button size={s} icon="add" aria-label="Добави" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Input" figma="Fields / input">
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
          <Input label="Име на пациента" placeholder="Иван Петров" />
          <Input label="Дата на раждане" placeholder="дд.мм.гггг" icon="calendar" help="Формат: ден.месец.година" />
          <Input label="ЕГН" defaultValue="12345" error="ЕГН трябва да е 10 цифри" />
          <Input label="Пациентски номер" defaultValue="P-00421" disabled />
        </div>
      </Section>

      <Section title="Search" figma="Fields / search">
        <div className="w-full tablet:w-1/2 desktop:w-1/3">
          <Search aria-label="Търсене на пациенти" placeholder="Търсене на пациенти" />
        </div>
      </Section>

      <Section title="Select" figma="Fields / input (поле) + interactive-selection (опции)">
        <div className="grid grid-cols-1 gap-md tablet:grid-cols-2 desktop:grid-cols-4">
          <Select label="Специалност" options={specialties} value={spec} onChange={setSpec} />
          <Select label="Лекар" options={specialties} placeholder="Изберете лекар" help="Само свободни лекари" />
          <Select label="Кабинет" options={specialties} error="Задължително поле" />
          <Select label="Смяна" options={specialties} disabled />
        </div>
      </Section>

      <Section title="Avatar" figma="Navigation / avatar">
        <div className="flex items-center gap-md">
          {([32, 40, 48, 64] as const).map((s) => <Avatar key={s} name="Д-р Мария Иванова" size={s} />)}
          <Label>без снимка · 32 / 40 / 48 / 64 · със снимка: src=&quot;…&quot;</Label>
        </div>
      </Section>

      <Section title="Logo" figma="Navigation / logo-text">
        <div className="flex flex-wrap items-center gap-lg">
          {([24, 32, 40, 48] as const).map((s) => <Logo key={s} size={s} />)}
          <Logo size={48} showText={false} />
        </div>
      </Section>
    </div>
  );
}
