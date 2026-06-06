import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { ArrowLeft, FileText, CreditCard, Phone, Droplet, HeartPulse } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import Avatar from '../../components/Avatar'
import Badge from '../../components/Badge'
import Timeline from '../../components/Timeline'
import { patients } from '../../data/mockData'

// A labelled info row used in the patient info card.
function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <Icon size={16} className="mt-0.5 text-[#0D9488]" />
      <div>
        <p className="text-xs uppercase tracking-wide text-[#64748B]">{label}</p>
        <p className="text-sm font-medium text-[#1E293B]">{value}</p>
      </div>
    </div>
  )
}

export default function PatientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const patient = patients.find((p) => p.id === id)

  // Guard against an unknown id.
  if (!patient) return <Navigate to="/doctor/queue" replace />

  return (
    <PageTransition>
      {/* Back + heading */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => navigate('/doctor/queue')}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </button>
        <h2 className="text-2xl font-semibold text-[#1E293B]">{patient.name}</h2>
        <span className="cf-badge bg-[#1B3A6B] text-white">{patient.token}</span>
        <Badge status={patient.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT — patient info */}
        <div className="cf-card lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <Avatar name={patient.name} size="xl" />
            <h3 className="mt-3 text-lg font-semibold text-[#1E293B]">{patient.name}</h3>
            <p className="text-sm text-[#64748B]">
              {patient.age} years • {patient.gender}
            </p>
          </div>

          <div className="my-4 border-t border-gray-100" />

          <div className="divide-y divide-gray-50">
            <InfoRow icon={CreditCard} label="CNIC" value={patient.cnic} />
            <InfoRow icon={Phone} label="Phone" value={patient.phone} />
            <InfoRow icon={Droplet} label="Blood Group" value={patient.bloodGroup} />
            <InfoRow icon={HeartPulse} label="Medical History" value={patient.medicalHistory} />
          </div>

          <button
            onClick={() => navigate('/doctor/prescription')}
            className="cf-btn-accent mt-5 flex w-full items-center justify-center gap-2 py-2.5"
          >
            <FileText size={17} /> Write Prescription
          </button>
        </div>

        {/* RIGHT — medical history timeline */}
        <div className="cf-card lg:col-span-2">
          <h3 className="mb-5 font-semibold text-[#1E293B]">Medical History</h3>
          <Timeline entries={patient.history} />
        </div>
      </div>
    </PageTransition>
  )
}
