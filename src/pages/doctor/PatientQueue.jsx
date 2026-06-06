import { Users, Ticket, CheckCircle2, Clock } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import StatCard from '../../components/StatCard'
import PatientRow from '../../components/PatientRow'
import { patients, doctorStats } from '../../data/mockData'

export default function PatientQueue() {
  return (
    <PageTransition>
      {/* Page heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Patient Queue</h2>
        <p className="text-sm text-[#64748B]">Today's scheduled patients and live token status</p>
      </div>

      {/* Top stat row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Today's Patients" value={doctorStats.todayPatients} icon={Users} delay={0} />
        <StatCard
          label="Current Token"
          value={doctorStats.currentToken}
          icon={Ticket}
          iconColor="text-[#0D9488]"
          iconBg="bg-[#0D9488]/10"
          delay={0.05}
        />
        <StatCard
          label="Patients Seen"
          value={doctorStats.patientsSeen}
          icon={CheckCircle2}
          iconColor="text-[#166534]"
          iconBg="bg-[#DCFCE7]"
          delay={0.1}
        />
        <StatCard
          label="Waiting"
          value={doctorStats.waiting}
          icon={Clock}
          iconColor="text-[#92400E]"
          iconBg="bg-[#FEF3C7]"
          delay={0.15}
        />
      </div>

      {/* Queue table */}
      <div className="mt-6 cf-card !p-0 overflow-hidden">
        <div className="border-b border-gray-100 px-5 py-4">
          <h3 className="font-semibold text-[#1E293B]">Today's Patient Queue</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                {['Token', 'Patient', 'Age', 'Time', 'Status', 'Action'].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-medium uppercase tracking-wide text-[#64748B]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {patients.map((p, i) => (
                <PatientRow key={p.id} patient={p} index={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageTransition>
  )
}
