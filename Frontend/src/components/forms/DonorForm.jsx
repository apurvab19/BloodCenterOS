import { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import styles from './DonorForm.module.css'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']
const GENDERS      = ['Male', 'Female', 'Other']
const LANGUAGES    = ['English', 'Hindi', 'Marathi', 'Gujarati', 'Tamil', 'Telugu', 'Kannada', 'Bengali']

const toDateInput = (val) => {
  if (!val) return ''
  // handles both "1990-05-15T00:00:00" and "1990-05-15"
  return val.toString().substring(0, 10)
}

export default function DonorForm({ initial = {}, onSubmit, loading }) {
  const [form, setForm] = useState({
    firstName:         initial.firstName         ?? '',
    lastName:          initial.lastName          ?? '',
    gender:            initial.gender            ?? '',
    dateOfBirth:       toDateInput(initial.dateOfBirth),
    bloodGroup:        initial.bloodGroup        ?? '',
    phone:             initial.phone             ?? '',
    email:             initial.email             ?? '',
    aadhaarNumber:     initial.aadhaarNumber     ?? '',
    addressLine1:      initial.addressLine1      ?? '',
    addressLine2:      initial.addressLine2      ?? '',
    city:              initial.city              ?? '',
    pincode:           initial.pincode           ?? '',
    occupation:        initial.occupation        ?? '',
    preferredLanguage: initial.preferredLanguage ?? '',
  })

  const set = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // convert empty strings to null before sending
    const data = {}
    Object.keys(form).forEach(k => {
      data[k] = form[k] === '' ? null : form[k]
    })
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <p className={styles.section}>Personal Information</p>
      <div className={styles.grid2}>
        <Input name="firstName"  label="First Name"  placeholder="Enter first name"
          value={form.firstName}  onChange={set} required />
        <Input name="lastName"   label="Last Name"   placeholder="Enter last name"
          value={form.lastName}   onChange={set} />
      </div>
      <div className={styles.grid3}>
        <div className={styles.group}>
          <label className={styles.label}>Gender</label>
          <select name="gender" className={styles.select} value={form.gender} onChange={set}>
            <option value="">Select gender</option>
            {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <Input name="dateOfBirth" label="Date of Birth" type="date"
          value={form.dateOfBirth} onChange={set} />
        <div className={styles.group}>
          <label className={styles.label}>Blood Group <span className={styles.req}>*</span></label>
          <select name="bloodGroup" className={styles.select} value={form.bloodGroup} onChange={set} required>
            <option value="">Select blood group</option>
            {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
          </select>
        </div>
      </div>

      <p className={styles.section}>Contact Information</p>
      <div className={styles.grid2}>
        <Input name="phone" label="Phone" placeholder="Enter phone number"
          value={form.phone} onChange={set} />
        <Input name="email" label="Email" type="email" placeholder="Enter email"
          value={form.email} onChange={set} />
      </div>
      <div className={styles.grid2}>
        <Input name="aadhaarNumber" label="Aadhaar Number" placeholder="XXXX XXXX XXXX"
          value={form.aadhaarNumber} onChange={set} />
        <Input name="occupation" label="Occupation" placeholder="Enter occupation"
          value={form.occupation} onChange={set} />
      </div>

      <p className={styles.section}>Address</p>
      <Input name="addressLine1" label="Address Line 1" placeholder="House / Flat / Street"
        value={form.addressLine1} onChange={set} />
      <Input name="addressLine2" label="Address Line 2" placeholder="Area / Locality"
        value={form.addressLine2} onChange={set} />
      <div className={styles.grid2}>
        <Input name="city"    label="City"    placeholder="Enter city"
          value={form.city}    onChange={set} />
        <Input name="pincode" label="Pincode" placeholder="Enter pincode"
          value={form.pincode} onChange={set} />
      </div>

      <p className={styles.section}>Preferences</p>
      <div className={styles.grid2}>
        <div className={styles.group}>
          <label className={styles.label}>Preferred Language</label>
          <select name="preferredLanguage" className={styles.select}
            value={form.preferredLanguage} onChange={set}>
            <option value="">Select language</option>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? 'Saving...' : 'Save Donor'}
        </Button>
      </div>
    </form>
  )
}
