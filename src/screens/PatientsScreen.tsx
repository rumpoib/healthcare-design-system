import { useMemo, useState, type FormEvent } from 'react';
import { Button, Card, Checkbox, IconButton, Input, Modal, Search, Select, Table, Textarea } from '../index';
import { DocPortalShell } from './DocPortalShell';
import { PatientDetailsModal, PatientNameButton } from './PatientDetails';
import { patients as initialPatients, type Gender, type Patient } from './data';

// Patients + "Register a Patient" form. Figma: Desktop Dashboard › patients, fill up the form,
// missed fill form, dropdown menu, filled form.

const opts = (...values: string[]) => values.map((v) => ({ value: v, label: v }));
const genders = opts('Female', 'Male', 'Other');
const bloodGroups = opts('A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', '0+', '0−');
const countries = opts('Bulgaria', 'Germany', 'Greece', 'Italy', 'Romania', 'United Kingdom');
const cities = opts('Sofia', 'Plovdiv', 'Varna', 'Burgas', 'Berlin', 'Athens', 'Milan', 'London');

type Form = {
  first: string; last: string; gender: string; dob: string; blood: string; insurance: string;
  address: string; country: string; nationality: string; city: string; postal: string;
  flags: string[]; marital: string; phone: string; email: string; note: string;
};
const empty: Form = {
  first: '', last: '', gender: '', dob: '', blood: '', insurance: '', address: '', country: '', nationality: '',
  city: '', postal: '', flags: [], marital: '', phone: '', email: '', note: '',
};
const required: (keyof Form)[] = ['first', 'last', 'gender', 'dob'];

export function PatientsScreen() {
  const [list, setList] = useState<Patient[]>(initialPatients);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [details, setDetails] = useState<string | null>(null);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? list.filter((p) => p.name.toLowerCase().includes(s) || p.reason.toLowerCase().includes(s)) : list;
  }, [list, q]);

  const register = (f: Form) => {
    const today = new Date();
    const admitted = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
    const age = Math.max(0, today.getFullYear() - Number(f.dob.slice(0, 4)));
    setList((l) => [
      { id: `P-new-${Date.now()}`, name: `${f.first} ${f.last}`, gender: (f.gender === 'Male' ? 'Male' : 'Female') as Gender, age, admitted, reason: 'Consultation' },
      ...l,
    ]);
    setOpen(false);
    setAnnouncement(`${f.first} ${f.last} was registered and added to the patient list.`);
  };

  return (
    <DocPortalShell active="patients" title="Patients">
      <Card>
        <div className="flex flex-col gap-sm desktop:flex-row desktop:items-center desktop:justify-between">
          <h2 className="type-heading-semibold-s">Admit Patient List</h2>
          <div className="flex flex-col gap-sm tablet:flex-row tablet:items-center desktop:w-2/3">
            <div className="min-w-0 flex-1">
              <Search aria-label="Search patients by name or reason" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <Button size="lg" icon="add" onClick={() => setOpen(true)}>Add a Patient</Button>
          </div>
        </div>
        <Table<Patient>
          caption="Admitted patients"
          header="plain"
          rows={rows}
          rowKey={(r) => r.id}
          emptyText="No patients match your search."
          columns={[
            { key: 'name', header: 'Name', sortable: true, render: (r) => <PatientNameButton name={r.name} onOpen={setDetails} /> },
            { key: 'gender', header: 'Gender', hideOnMobile: true },
            { key: 'age', header: 'Age', sortable: true, align: 'right' },
            { key: 'admitted', header: 'Date of Admit', hideOnMobile: true },
            { key: 'reason', header: 'Reason', hideOnMobile: true },
            { key: 'id', header: 'Actions', render: (r) => <IconButton icon="more" label={`Details for ${r.name}`} onClick={() => setDetails(r.name)} /> },
          ]}
        />
      </Card>
      <p className="sr-only" role="status">{announcement}</p>
      <PatientDetailsModal name={details} extra={list} onClose={() => setDetails(null)} />
      <RegisterPatientModal open={open} onClose={() => setOpen(false)} onComplete={register} />
    </DocPortalShell>
  );
}

function RegisterPatientModal({ open, onClose, onComplete }: { open: boolean; onClose: () => void; onComplete: (f: Form) => void }) {
  const [f, setF] = useState<Form>(empty);
  const [tried, setTried] = useState(false);
  const set = <K extends keyof Form>(k: K) => (v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const text = (k: keyof Form) => ({ value: f[k] as string, onChange: (e: { target: { value: string } }) => set(k)(e.target.value as never) });
  const missing = required.filter((k) => !f[k]);
  const err = (k: keyof Form, msg: string) => (tried && !f[k] ? msg : undefined);
  const close = () => { setF(empty); setTried(false); onClose(); };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (missing.length) return;
    onComplete(f);
    setF(empty);
    setTried(false);
  };
  const toggle = (flag: string) => set('flags')(f.flags.includes(flag) ? f.flags.filter((x) => x !== flag) : [...f.flags, flag]);

  return (
    <Modal open={open} onClose={close} title="Register a Patient" size="lg">
      <form onSubmit={submit} noValidate className="grid grid-cols-1 gap-md desktop:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-md">
          <fieldset className="flex flex-col gap-sm">
            <legend className="mb-sm type-heading-semibold-s">Patient Demographics</legend>
            <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2">
              <Input label="First Name *" placeholder="Name" autoComplete="given-name" {...text('first')} error={err('first', 'Enter the first name.')} />
              <Input label="Last Name *" placeholder="Surname" autoComplete="family-name" {...text('last')} error={err('last', 'Enter the last name.')} />
              <Select label="Gender *" placeholder="Select gender" options={genders} value={f.gender || undefined} onChange={set('gender')} error={err('gender', 'Select a gender.')} />
              <Input label="Date of Birth *" type="date" {...text('dob')} error={err('dob', 'Enter the date of birth.')} />
              <Select label="Blood Group" placeholder="Select blood group" options={bloodGroups} value={f.blood || undefined} onChange={set('blood')} />
              <Input label="Health Insurance ID" placeholder="Enter insurance ID" {...text('insurance')} />
            </div>
          </fieldset>
          <fieldset className="flex flex-col gap-sm">
            <legend className="mb-sm type-heading-semibold-s">Patient Residence</legend>
            <Textarea label="Address" placeholder="Enter full address" rows={3} autoComplete="street-address" {...text('address')} />
            <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2">
              <Select label="Country" placeholder="Select country" options={countries} value={f.country || undefined} onChange={set('country')} />
              <Select label="Nationality" placeholder="Select nationality" options={countries} value={f.nationality || undefined} onChange={set('nationality')} />
              <Select label="City" placeholder="Select city" options={cities} value={f.city || undefined} onChange={set('city')} />
              <Input label="Postal Code" placeholder="Enter postal code" autoComplete="postal-code" {...text('postal')} />
            </div>
          </fieldset>
        </div>

        <aside className="flex flex-col gap-sm rounded-sm bg-option-default p-sm">
          <fieldset className="flex flex-col gap-sm">
            <legend className="mb-sm type-heading-semibold-s">Patient Information</legend>
            <div className="grid grid-cols-2 gap-sm">
              {['International', 'Insurance', 'JCV', 'VIP'].map((flag) => (
                <Checkbox key={flag} label={flag} checked={f.flags.includes(flag)} onChange={() => toggle(flag)} />
              ))}
            </div>
          </fieldset>
          <Input label="Marital Status" placeholder="Enter marital status" {...text('marital')} />
          <Input label="Phone" type="tel" placeholder="Enter phone number" autoComplete="tel" {...text('phone')} />
          <Input label="Email" type="email" placeholder="Enter email address" autoComplete="email" {...text('email')} />
          <Textarea label="Special Note" placeholder="Enter additional notes…" rows={3} {...text('note')} />
          <div className="mt-auto flex flex-col gap-sm pt-sm">
            <Button variant="danger" onClick={() => { setF(empty); setTried(false); }}>Clear</Button>
            <Button type="submit" disabled={tried && missing.length > 0}>Complete</Button>
            <p className="type-caption-s text-text-secondary">* Required fields</p>
          </div>
        </aside>
      </form>
    </Modal>
  );
}
