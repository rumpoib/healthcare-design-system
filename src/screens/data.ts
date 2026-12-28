// Sample data for the DocPortal screens, copied from the Figma Desktop Dashboard.

export type Gender = 'Female' | 'Male';
export type Reason = 'Consultation' | 'Biopsy' | 'Meet-up' | 'Follow-up';

export interface Patient {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  admitted: string; // d/m/yyyy as shown in Figma
  reason: Reason;
}

const rows: [string, Gender, number, string, Reason][] = [
  ['Ellie Jenkins', 'Female', 25, '29/1/2026', 'Consultation'],
  ['Vick Davis', 'Male', 34, '29/1/2026', 'Biopsy'],
  ['Rosa Zaragoza', 'Female', 18, '29/1/2026', 'Meet-up'],
  ['Paul Tom', 'Male', 48, '28/1/2026', 'Consultation'],
  ['Davies Tableaux', 'Male', 98, '28/1/2026', 'Follow-up'],
  ['Claire Wan', 'Female', 48, '28/1/2026', 'Consultation'],
  ['Ellenor Roland', 'Female', 58, '28/1/2026', 'Biopsy'],
  ['Martin Dove', 'Male', 67, '27/1/2026', 'Meet-up'],
  ['Jean Morrison', 'Male', 87, '27/1/2026', 'Follow-up'],
  ['Glory Norris', 'Female', 74, '27/1/2026', 'Consultation'],
  ['Ashley Timberland', 'Female', 24, '27/1/2026', 'Consultation'],
  ['John Davies', 'Male', 67, '26/1/2026', 'Follow-up'],
  ['Florian Tevenier', 'Male', 24, '26/1/2026', 'Consultation'],
  ['Vicky Novak', 'Female', 30, '26/1/2026', 'Meet-up'],
  ['Orlando Collins', 'Male', 41, '26/1/2026', 'Meet-up'],
];

export const patients: Patient[] = rows.map(([name, gender, age, admitted, reason], i) => ({
  id: `P-${String(i + 1).padStart(4, '0')}`,
  name,
  gender,
  age,
  admitted,
  reason,
}));

export type TxnStatus = 'Waiting' | 'Confirmed' | 'Cancelled';
export interface Transaction {
  id: string;
  date: string;
  name: string;
  amount: number;
  status: TxnStatus;
}
export const transactions: Transaction[] = [
  { id: 'TXN-01245', date: '13/2/2026', name: 'Ellie Jenkins', amount: 450, status: 'Waiting' },
  { id: 'TXN-01244', date: '12/2/2026', name: 'Vick Davis', amount: 543, status: 'Confirmed' },
  { id: 'TXN-01243', date: '12/2/2026', name: 'Rosa Zaragoza', amount: 635, status: 'Cancelled' },
  { id: 'TXN-01242', date: '12/2/2026', name: 'Paul Tom', amount: 450, status: 'Confirmed' },
  { id: 'TXN-01241', date: '11/2/2026', name: 'Davies Tableaux', amount: 540, status: 'Cancelled' },
  { id: 'TXN-01240', date: '11/2/2026', name: 'Claire Wan', amount: 120, status: 'Confirmed' },
  { id: 'TXN-01239', date: '10/2/2026', name: 'Ellenor Roland', amount: 200, status: 'Confirmed' },
  { id: 'TXN-01238', date: '10/2/2026', name: 'Martin Dove', amount: 154, status: 'Waiting' },
  { id: 'TXN-01237', date: '9/2/2026', name: 'Jean Morrison', amount: 230, status: 'Waiting' },
  { id: 'TXN-01236', date: '9/2/2026', name: 'Glory Norris', amount: 150, status: 'Cancelled' },
];

export interface MedicationRow {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  weight: number;
  reason: string;
  activeMeds: number;
}
const meds: [string, Gender, number, number, string, number][] = [
  ['Ellie Jenkins', 'Female', 25, 58, 'UTI', 0],
  ['Vick Davis', 'Male', 34, 64, 'Kidney Stones', 2],
  ['Rosa Zaragoza', 'Female', 18, 52, 'CKD Stage 3', 3],
  ['Paul Tom', 'Male', 48, 62, 'UTI', 2],
  ['Davies Tableaux', 'Male', 98, 61, 'Kidney Transplant', 4],
  ['Claire Wan', 'Female', 48, 59, 'Consultation', 3],
  ['Ellenor Roland', 'Female', 58, 70, 'Biopsy', 3],
  ['Martin Dove', 'Male', 67, 63, 'Meet-up', 2],
  ['Jean Morrison', 'Male', 87, 66, 'Follow-up', 0],
  ['Glory Norris', 'Female', 74, 60, 'Consultation', 0],
  ['Ashley Timberland', 'Female', 24, 50, 'Consultation', 2],
  ['John Davies', 'Male', 67, 58, 'Follow-up', 3],
  ['Florian Tevenier', 'Male', 24, 67, 'Consultation', 2],
  ['Vicky Novak', 'Female', 30, 53, 'Meet-up', 3],
  ['Orlando Collins', 'Male', 41, 57, 'Meet-up', 2],
];
export const medications: MedicationRow[] = meds.map(([name, gender, age, weight, reason, activeMeds], i) => ({
  id: `M-${i + 1}`,
  name,
  gender,
  age,
  weight,
  reason,
  activeMeds,
}));


/* ---------- Active medications (sample data, typical nephrology prescriptions by diagnosis) ---------- */

export interface Medication {
  name: string;
  dose: string;
  frequency: string;
}
const m = (name: string, dose: string, frequency: string): Medication => ({ name, dose, frequency });
const byDiagnosis: Record<string, Medication[]> = {
  UTI: [m('Nitrofurantoin', '100 mg', 'Twice daily'), m('Ciprofloxacin', '500 mg', 'Twice daily')],
  'Kidney Stones': [m('Tamsulosin', '0.4 mg', 'Once daily'), m('Potassium citrate', '10 mEq', 'Three times daily'), m('Ibuprofen', '400 mg', 'As needed')],
  'CKD Stage 3': [m('Ramipril', '5 mg', 'Once daily'), m('Furosemide', '40 mg', 'Once daily'), m('Calcium carbonate', '500 mg', 'With meals'), m('Atorvastatin', '20 mg', 'Once daily')],
  'Kidney Transplant': [m('Tacrolimus', '2 mg', 'Twice daily'), m('Mycophenolate mofetil', '500 mg', 'Twice daily'), m('Prednisone', '5 mg', 'Once daily'), m('Valganciclovir', '450 mg', 'Once daily')],
  Consultation: [m('Lisinopril', '10 mg', 'Once daily'), m('Amlodipine', '5 mg', 'Once daily'), m('Atorvastatin', '20 mg', 'Once daily')],
  Biopsy: [m('Paracetamol', '500 mg', 'As needed'), m('Omeprazole', '20 mg', 'Once daily'), m('Furosemide', '40 mg', 'Once daily')],
  'Meet-up': [m('Losartan', '50 mg', 'Once daily'), m('Hydrochlorothiazide', '12.5 mg', 'Once daily'), m('Metformin', '500 mg', 'Twice daily')],
  'Follow-up': [m('Ramipril', '5 mg', 'Once daily'), m('Sodium bicarbonate', '500 mg', 'Twice daily'), m('Vitamin D3', '1000 IU', 'Once daily')],
};
/** The patient's active medications: the first N typical ones for their diagnosis. */
export const activeMedications = (row: MedicationRow): Medication[] =>
  (byDiagnosis[row.reason] ?? byDiagnosis.Consultation).slice(0, row.activeMeds);

/* ---------- Appointments (shared by Home and Appointments) ---------- */

export type AppointmentType = 'Consultation' | 'Follow-up' | 'Biopsy' | 'Meet-up';
export type AppointmentStatus = 'Confirmed' | 'Waiting' | 'Cancelled';

export type Appointment = {
  id: string;
  patient: string;
  type: AppointmentType;
  /** ISO date, e.g. "2026-11-30" (sorts correctly as text). */
  date: string;
  /** 24-hour time, e.g. "09:30" (sorts correctly as text). */
  time: string;
  /** Price in euro. */
  price: number;
  status: AppointmentStatus;
};

/**
 * Demo clock. The sample data is fixed, so "today" and "now" are fixed too;
 * in the real app these come from the current date and the appointments API.
 */
export const TODAY = '2026-11-30';
export const NOW = '10:00';

export const sampleAppointments: Appointment[] = [
  { id: 'a1', patient: 'Ellie Jenkins', type: 'Consultation', date: TODAY, time: '08:30', price: 40, status: 'Confirmed' },
  { id: 'a2', patient: 'Vick Davis', type: 'Biopsy', date: TODAY, time: '09:15', price: 120, status: 'Cancelled' },
  { id: 'a3', patient: 'Joyce Doe', type: 'Consultation', date: TODAY, time: '11:00', price: 40, status: 'Confirmed' },
  { id: 'a4', patient: 'Marco Bellini', type: 'Follow-up', date: TODAY, time: '12:30', price: 30, status: 'Waiting' },
  { id: 'a5', patient: 'Rosa Zaragoza', type: 'Meet-up', date: TODAY, time: '14:00', price: 25, status: 'Cancelled' },
  { id: 'a6', patient: 'Brad Bouchard', type: 'Meet-up', date: TODAY, time: '16:00', price: 25, status: 'Confirmed' },
  { id: 'a7', patient: 'Amira Haddad', type: 'Follow-up', date: TODAY, time: '17:15', price: 30, status: 'Waiting' },
  { id: 'a8', patient: 'Paul Tom', type: 'Follow-up', date: '2026-12-01', time: '09:00', price: 30, status: 'Confirmed' },
  { id: 'a9', patient: 'Sofia Lindqvist', type: 'Biopsy', date: '2026-12-02', time: '10:30', price: 120, status: 'Waiting' },
  { id: 'a10', patient: 'Kenji Watanabe', type: 'Consultation', date: '2026-12-03', time: '15:45', price: 40, status: 'Confirmed' },
];

/** Fictional Belgian-style sample numbers for the Call dialog (the 0400 mobile block is not in use). */
export const phoneOf = (name: string) => {
  const n = [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 10000, 7);
  const d = String(n).padStart(4, '0');
  return `+32 400 55 ${d.slice(0, 2)} ${d.slice(2)}`;
};
