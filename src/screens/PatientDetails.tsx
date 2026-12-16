import { Avatar, Badge, Button, Modal, Table, type BadgeTone } from '../index';
import { medications, patients, transactions, type Patient, type Transaction, type TxnStatus } from './data';

// Patient details opened from any table (Patients, Balance, Medications).
// Combines what the sample data knows about one person.

const tone: Record<TxnStatus, BadgeTone> = { Waiting: 'warning', Confirmed: 'success', Cancelled: 'error' };

/** Patient name inside a table cell: looks like a link, works as a button (mouse, keyboard, screen reader). */
export function PatientNameButton({ name, onOpen }: { name: string; onOpen: (name: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(name)}
      aria-haspopup="dialog"
      className="rounded-xs text-left text-text-link underline decoration-1 underline-offset-4 hover:decoration-2"
    >
      {name}
    </button>
  );
}

function Field({ label, value }: { label: string; value: string | number | undefined }) {
  return (
    <div className="flex flex-col">
      <dt className="type-caption-s text-text-secondary">{label}</dt>
      <dd className="type-body-semibold-m">{value ?? '—'}</dd>
    </div>
  );
}

export interface PatientDetailsModalProps {
  /** Name of the patient to show, or null when closed. */
  name: string | null;
  /** Extra patients not in the sample data (e.g. just registered). */
  extra?: Patient[];
  onClose: () => void;
}

export function PatientDetailsModal({ name, extra = [], onClose }: PatientDetailsModalProps) {
  const p = name ? [...extra, ...patients].find((x) => x.name === name) : undefined;
  const med = name ? medications.find((m) => m.name === name) : undefined;
  const txns = name ? transactions.filter((t) => t.name === name) : [];
  const total = txns.filter((t) => t.status !== 'Cancelled').reduce((s, t) => s + t.amount, 0);

  return (
    <Modal open={!!name} onClose={onClose} title="Patient details">
      {name && (
        <div className="flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <Avatar name={name} size={64} />
            <div className="flex flex-col">
              <p className="type-heading-semibold-m">{name}</p>
              <p className="type-body-regular-s text-text-secondary">{p ? `Patient ID ${p.id}` : 'Patient'}</p>
            </div>
          </div>

          <section aria-labelledby="pd-info" className="flex flex-col gap-xs">
            <h3 id="pd-info" className="type-heading-semibold-xs">Information</h3>
            <dl className="grid grid-cols-2 gap-sm rounded-sm bg-option-default p-sm tablet:grid-cols-3">
              <Field label="Gender" value={p?.gender ?? med?.gender} />
              <Field label="Age" value={p?.age ?? med?.age} />
              <Field label="Weight" value={med ? `${med.weight} kg` : undefined} />
              <Field label="Date of admit" value={p?.admitted} />
              <Field label="Reason" value={p?.reason ?? med?.reason} />
              <Field label="Diagnosis" value={med?.reason} />
            </dl>
          </section>

          <section aria-labelledby="pd-meds" className="flex flex-wrap items-center justify-between gap-sm">
            <h3 id="pd-meds" className="type-heading-semibold-xs">Medications</h3>
            {med ? <Badge tone="success">{med.activeMeds} Active</Badge> : <span className="type-body-regular-s text-text-secondary">No data</span>}
          </section>

          <section aria-labelledby="pd-pay" className="flex flex-col gap-xs">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h3 id="pd-pay" className="type-heading-semibold-xs">Payments</h3>
              {txns.length > 0 && <span className="type-body-regular-s">Paid or pending: <strong>€ {total}</strong></span>}
            </div>
            {txns.length > 0 ? (
              <Table<Transaction>
                caption={`Payments of ${name}`}
                header="plain"
                rows={txns}
                rowKey={(t) => t.id}
                columns={[
                  { key: 'id', header: 'Transaction ID' },
                  { key: 'date', header: 'Date' },
                  { key: 'amount', header: 'Amount', align: 'right', render: (t) => `€ ${t.amount}` },
                  { key: 'status', header: 'Status', render: (t) => <Badge tone={tone[t.status]}>{t.status}</Badge> },
                ]}
              />
            ) : (
              <p className="type-body-regular-s text-text-secondary">No payments yet.</p>
            )}
          </section>

          <div className="flex flex-wrap justify-end gap-sm">
            <a
              href="#appointments"
              onClick={onClose}
              className="inline-flex items-center gap-xs rounded-sm bg-action-primary px-sm py-3 type-body-semibold-m text-text-on-color transition-colors hover:bg-action-primary-hover hover:text-action-primary-hover-text"
            >
              Book appointment
            </a>
          </div>
        </div>
      )}
    </Modal>
  );
}
