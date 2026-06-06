import { motion } from 'framer-motion'
import PageTransition from '../../components/PageTransition'
import Badge from '../../components/Badge'
import { dispensingHistory } from '../../data/mockData'
import { formatLongDate } from '../../utils/helpers'

export default function DispensingHistory() {
  return (
    <PageTransition>
      {/* Header with date + count */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-semibold text-[#1E293B]">Dispensing History</h2>
          <p className="text-sm text-[#64748B]">{formatLongDate()}</p>
        </div>
        <span className="cf-badge bg-[#1B3A6B] text-white">
          {dispensingHistory.length} dispensed today
        </span>
      </div>

      <div className="cf-card !p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                {['Patient', 'Token', 'Doctor', 'Medicines', 'Time', 'Status'].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-medium uppercase tracking-wide text-[#64748B]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dispensingHistory.map((row, i) => (
                <motion.tr
                  key={row.token}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70"
                >
                  <td className="px-4 py-3 font-medium text-[#1E293B]">{row.patient}</td>
                  <td className="px-4 py-3">
                    <span className="cf-badge bg-[#1B3A6B] text-white">{row.token}</span>
                  </td>
                  <td className="px-4 py-3 text-[#64748B]">{row.doctor}</td>
                  <td className="px-4 py-3 text-[#1E293B]">{row.medicines}</td>
                  <td className="px-4 py-3 text-[#64748B]">{row.time}</td>
                  <td className="px-4 py-3"><Badge status="Dispensed" /></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageTransition>
  )
}
