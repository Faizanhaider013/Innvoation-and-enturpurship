import { useState } from 'react'
import { CalendarCheck } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import { useToast } from '../../components/Toast'
import { patients, doctors, timeSlots } from '../../data/mockData'

export default function BookAppointment() {
  const { showToast } = useToast()
  const [patient, setPatient] = useState(patients[0].name)
  const [doctor, setDoctor] = useState(doctors[0])
  const [date, setDate] = useState('')
  const [reason, setReason] = useState('')
  const [slot, setSlot] = useState(null)

  const confirm = () => {
    if (!slot) {
      showToast('Please select a time slot')
      return
    }
    showToast('Appointment confirmed! WhatsApp reminder sent.')
  }

  return (
    <PageTransition>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Book Appointment</h2>
        <p className="text-sm text-[#64748B]">Schedule a patient with a doctor</p>
      </div>

      <div className="cf-card max-w-3xl space-y-5">
        {/* Form fields */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="cf-label">Patient</label>
            <select className="cf-input" value={patient} onChange={(e) => setPatient(e.target.value)}>
              {patients.map((p) => <option key={p.id}>{p.name}</option>)}
              <option>New patient...</option>
            </select>
          </div>
          <div>
            <label className="cf-label">Doctor</label>
            <select className="cf-input" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
              {doctors.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="cf-label">Date</label>
            <input type="date" className="cf-input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="cf-label">Reason for Visit</label>
            <input className="cf-input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Follow-up checkup" />
          </div>
        </div>

        {/* Time slot grid */}
        <div>
          <label className="cf-label">Available Time Slots</label>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
            {timeSlots.map((s) => {
              const isSelected = slot === s.time
              if (s.taken) {
                return (
                  <div
                    key={s.time}
                    className="cursor-not-allowed rounded-lg border border-gray-100 bg-gray-100 px-3 py-2 text-center text-sm text-gray-400 line-through"
                  >
                    {s.time}
                  </div>
                )
              }
              return (
                <button
                  key={s.time}
                  onClick={() => setSlot(s.time)}
                  className={`rounded-lg border px-3 py-2 text-center text-sm transition
                    ${isSelected
                      ? 'border-[#0D9488] bg-[#0D9488] text-white'
                      : 'border-gray-200 text-[#1E293B] hover:border-[#0D9488]'}`}
                >
                  {s.time}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button onClick={confirm} className="cf-btn-accent flex items-center gap-2">
            <CalendarCheck size={16} /> Confirm Booking
          </button>
        </div>
      </div>
    </PageTransition>
  )
}
