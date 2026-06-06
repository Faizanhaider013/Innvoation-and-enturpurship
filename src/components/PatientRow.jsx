import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Avatar from './Avatar'
import Badge from './Badge'

// A single row in the doctor's patient queue table.
// Animates in with a stagger based on `index`.
export default function PatientRow({ patient, index }) {
  const navigate = useNavigate()

  return (
    <motion.tr
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70 transition-colors"
    >
      {/* Token */}
      <td className="px-4 py-3">
        <span className="cf-badge bg-[#1B3A6B] text-white">{patient.token}</span>
      </td>

      {/* Patient name + avatar */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar name={patient.name} size="sm" />
          <span className="font-medium text-[#1E293B]">{patient.name}</span>
        </div>
      </td>

      {/* Age */}
      <td className="px-4 py-3 text-[#64748B]">{patient.age}</td>

      {/* Time */}
      <td className="px-4 py-3 text-[#64748B]">{patient.appointmentTime}</td>

      {/* Status */}
      <td className="px-4 py-3">
        <Badge status={patient.status} />
      </td>

      {/* Action */}
      <td className="px-4 py-3">
        <button
          onClick={() => navigate(`/doctor/patient/${patient.id}`)}
          className="cf-btn-outline !py-1.5"
        >
          View Details
        </button>
      </td>
    </motion.tr>
  )
}
