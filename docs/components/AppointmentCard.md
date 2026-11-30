# AppointmentCard

One upcoming appointment: patient, type, time, price, call and more buttons.

**Figma:** [Cards / patients](https://www.figma.com/design/Rid2IYX9nMBgOm1paUTCxo/Rumen-s-Design-System?node-id=245-8225) · **Code:** `src/components/Card/` · **Import:** `import { AppointmentCard } from './src'`

## When to use
- "Upcoming Appointments" lists.

## Don't use for
- Appointment history (use `Table`).

## Props

| Prop | Type | Required | Notes |
|---|---|---|---|
| `patientName` | `string` | yes |  |
| `type` | `string` | yes | e.g. "Consultation". |
| `time` | `string` | yes | Pre-formatted. |
| `price` | `string` |  |  |
| `onCall` | `() => void` |  | Shows the call button. |
| `onMore` | `() => void` |  | Shows the … button. |

## Example

```tsx
<AppointmentCard patientName="Joyce Doe" type="Consultation" time="11:00 AM" price="€ 40" onCall={call} />
```

## Accessibility
- Buttons are labelled "Call <name>", "More options for <name>".
