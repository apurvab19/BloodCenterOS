import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import styles from './ScreeningForm.module.css'

const RESULTS = ['Eligible', 'Deferred']

const toDateInput = (val) => {
  if (!val) return ''
  return val.toString().substring(0, 10)
}

export default function ScreeningForm({ initial = {}, donors = [], onSubmit, loading }) {
  const [form, setForm] = useState({
    donorId:         initial.donorId ?? '',
    visitDate:       toDateInput(initial.visitDate),
    weightKg:        initial.weightKg ?? '',
    temperature:     initial.temperature ?? '',
    bloodPressure:   initial.bloodPressure ?? '',
    hemoglobin:      initial.hemoglobin ?? '',
    pulseRate:       initial.pulseRate ?? '',
    result:          initial.result ?? 'Eligible',
    deferralUntil:   toDateInput(initial.deferralUntil),
    remarks:         initial.remarks ?? '',
  })

  const set = (e) =>
    setForm(f => ({
      ...f,
      [e.target.name]: e.target.value
    }))

  const handleSubmit = (e) => {
    e.preventDefault()

    const data = {}

    Object.keys(form).forEach(k => {
      data[k] = form[k] === '' ? null : form[k]
    })

    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>

      <p className={styles.section}>Donor Information</p>

      <div className={styles.group}>
        <label className={styles.label}>
          Donor <span className={styles.req}>*</span>
        </label>

        <select
          name="donorId"
          className={styles.select}
          value={form.donorId}
          onChange={set}
          required
        >
          <option value="">Select donor</option>

          {donors.map(d => (
            <option key={d.donorId} value={d.donorId}>
              {d.firstName} {d.lastName} ({d.bloodGroup})
            </option>
          ))}
        </select>
      </div>

      <div className={styles.grid2}>
        <Input
          name="visitDate"
          label="Visit Date"
          type="date"
          value={form.visitDate}
          onChange={set}
          required
        />

        <div className={styles.group}>
          <label className={styles.label}>
            Result <span className={styles.req}>*</span>
          </label>

          <select
            name="result"
            className={styles.select}
            value={form.result}
            onChange={set}
            required
          >
            {RESULTS.map(r => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className={styles.section}>Vitals</p>

      <div className={styles.grid3}>
        <Input
          name="weightKg"
          label="Weight (kg)"
          type="number"
          placeholder="Enter weight"
          value={form.weightKg}
          onChange={set}
        />

        <Input
          name="temperature"
          label="Temperature"
          type="number"
          placeholder="Enter temperature"
          value={form.temperature}
          onChange={set}
        />

        <Input
          name="pulseRate"
          label="Pulse Rate"
          type="number"
          placeholder="Enter pulse"
          value={form.pulseRate}
          onChange={set}
        />
      </div>

      <div className={styles.grid2}>
        <Input
          name="bloodPressure"
          label="Blood Pressure"
          placeholder="120/80"
          value={form.bloodPressure}
          onChange={set}
        />

        <Input
          name="hemoglobin"
          label="Hemoglobin"
          type="number"
          placeholder="Enter hemoglobin"
          value={form.hemoglobin}
          onChange={set}
        />
      </div>

      {form.result === 'Deferred' && (
        <>
          <p className={styles.section}>Deferral Information</p>

          <Input
            name="deferralUntil"
            label="Deferral Until"
            type="date"
            value={form.deferralUntil}
            onChange={set}
          />
        </>
      )}

      <p className={styles.section}>Remarks</p>

      <div className={styles.group}>
        <label className={styles.label}>Remarks</label>

        <textarea
          name="remarks"
          className={styles.textarea}
          rows="4"
          placeholder="Enter remarks"
          value={form.remarks}
          onChange={set}
        />
      </div>

      <div className={styles.actions}>
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? 'Saving...' : 'Save Screening'}
        </Button>
      </div>
    </form>
  )
}