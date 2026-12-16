import { useMemo, useState } from 'react';
import { Badge, Card, Search, Table } from '../index';
import { DocPortalShell } from './DocPortalShell';
import { PatientDetailsModal, PatientNameButton } from './PatientDetails';
import { medications, type MedicationRow } from './data';

// Medications. Figma: Desktop Dashboard › medications.

export function MedicationsScreen() {
  const [q, setQ] = useState('');
  const [details, setDetails] = useState<string | null>(null);
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? medications.filter((m) => m.name.toLowerCase().includes(s) || m.reason.toLowerCase().includes(s)) : medications;
  }, [q]);

  return (
    <DocPortalShell active="medications" title="Medications">
      <Card>
        <div className="flex flex-col gap-sm tablet:flex-row tablet:items-center tablet:justify-between">
          <h2 className="type-heading-semibold-s">Patient List</h2>
          <div className="w-full tablet:w-2/3">
            <Search aria-label="Search patients by name or reason" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <Table<MedicationRow>
          caption="Patients and their active medications"
          header="plain"
          rows={rows}
          rowKey={(r) => r.id}
          emptyText="No patients match your search."
          columns={[
            { key: 'name', header: 'Name', sortable: true, render: (r) => <PatientNameButton name={r.name} onOpen={setDetails} /> },
            { key: 'gender', header: 'Gender', hideOnMobile: true },
            { key: 'age', header: 'Age', sortable: true, align: 'right', hideOnMobile: true },
            { key: 'weight', header: 'Weight', align: 'right', hideOnMobile: true, render: (r) => `${r.weight} kg` },
            { key: 'reason', header: 'Reason' },
            {
              key: 'activeMeds',
              header: 'Active Meds',
              sortable: true,
              render: (r) => <Badge tone="success">{r.activeMeds} Active</Badge>,
            },
          ]}
        />
      </Card>
      <PatientDetailsModal name={details} onClose={() => setDetails(null)} />
    </DocPortalShell>
  );
}
