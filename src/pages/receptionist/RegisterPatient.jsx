import { useState } from 'react'
import { UserPlus, RotateCcw } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import { useToast } from '../../components/Toast'

const EMPTY = {
  name: '', cnic: '', phone: '', dob: '', gender: 'Male', blood: 'A+', history: '',
}

const BLOOD_GROUPS = ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-']

export default function RegisterPatient() {
  const { showToast } = useToast()
  const [form, setForm] = useState(EMPTY)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate registration: toast + assigned token, then clear form.
    showToast('Patient registered! Token assigned: T-09')
    setForm(EMPTY)
  }

  return (
    <PageTransition>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Register Patient</h2>
        <p className="text-sm text-[#64748B]">Add a new patient to the clinic records</p>
      </div>

      <form onSubmit={handleSubmit} className="cf-card max-w-3xl space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="cf-label">Full Name</label>
            <input className="cf-input" required value={form.name} onChange={update('name')} placeholder="e.g. Ahmed Khan" />
          </div>

          <div>
            <label className="cf-label">CNIC</label>
            <input className="cf-input" value={form.cnic} onChange={update('cnic')} placeholder="42101-XXXXXXX-X" />
          </div>
          <div>
            <label className="cf-label">Mobile Number</label>
            <input className="cf-input" value={form.phone} onChange={update('phone')} placeholder="0321-XXXXXXX" />
          </div>

          <div>
            <label className="cf-label">Date of Birth</label>
            <input type="date" className="cf-input" value={form.dob} onChange={update('dob')} />
          </div>
          <div>
            <label className="cf-label">Gender</label>
            <select className="cf-input" value={form.gender} onChange={update('gender')}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="cf-label">Blood Group</label>
            <select className="cf-input" value={form.blood} onChange={update('blood')}>
              {BLOOD_GROUPS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="cf-label">Medical History</label>
            <textarea
              className="cf-input min-h-[90px] resize-y"
              value={form.history}
              onChange={update('history')}
              placeholder="Known conditions, allergies, ongoing medication..."
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={() => setForm(EMPTY)} className="cf-btn-outline flex items-center gap-2">
            <RotateCcw size={16} /> Reset
          </button>
          <button type="submit" className="cf-btn-accent flex items-center gap-2">
            <UserPlus size={16} /> Register Patient
          </button>
        </div>
      </form>
    </PageTransition>
  )
}
