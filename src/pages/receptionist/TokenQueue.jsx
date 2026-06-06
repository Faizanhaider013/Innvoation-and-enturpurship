import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PhoneCall } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import Avatar from '../../components/Avatar'
import Badge from '../../components/Badge'
import { appointments } from '../../data/mockData'

const TOTAL = 12

export default function TokenQueue() {
  const [tokenNum, setTokenNum] = useState(4) // current token = T-04
  const [selected, setSelected] = useState(null)

  const callNext = () => setTokenNum((n) => Math.min(TOTAL, n + 1))
  const current = `T-${String(tokenNum).padStart(2, '0')}`
  const progress = Math.round((tokenNum / TOTAL) * 100)

  // Waiting tokens (chips) after the current one.
  const waitingChips = appointments.filter((a) => a.status === 'Waiting')
  const doneChips = appointments.filter((a) => a.status === 'Done')

  return (
    <PageTransition>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Token Queue</h2>
        <p className="text-sm text-[#64748B]">Live queue display and today's appointments</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* LEFT — live token display */}
        <div className="cf-card flex flex-col items-center text-center">
          <p className="cf-label">Now Serving</p>

          {/* Token number with bounce animation on change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="my-2 text-6xl font-bold text-[#0D9488]"
            >
              {current}
            </motion.div>
          </AnimatePresence>

          <p className="font-medium text-[#1E293B]">Ahmed Khan</p>
          <p className="text-sm text-[#64748B]">Dr. Bilal Ahmed</p>

          {/* Progress bar */}
          <div className="mt-5 w-full">
            <div className="mb-1 flex justify-between text-xs text-[#64748B]">
              <span>Queue progress</span>
              <span>{tokenNum} of {TOTAL}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
              <motion.div
                className="h-full rounded-full bg-[#0D9488]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Token chips */}
          <div className="mt-5 w-full text-left">
            <p className="cf-label">Waiting</p>
            <div className="flex flex-wrap gap-2">
              {waitingChips.map((a) => (
                <span key={a.token} className="cf-badge bg-[#FEF3C7] text-[#92400E]">{a.token}</span>
              ))}
            </div>
            <p className="cf-label mt-3">Done</p>
            <div className="flex flex-wrap gap-2">
              {doneChips.map((a) => (
                <span key={a.token} className="cf-badge bg-[#DCFCE7] text-[#166534]">{a.token}</span>
              ))}
            </div>
          </div>

          <button onClick={callNext} className="cf-btn-accent mt-6 flex w-full items-center justify-center gap-2 py-2.5">
            <PhoneCall size={16} /> Call Next Token
          </button>
        </div>

        {/* RIGHT — appointments list */}
        <div className="cf-card !p-0">
          <div className="border-b border-gray-100 px-5 py-4">
            <h3 className="font-semibold text-[#1E293B]">Today's Appointments</h3>
          </div>
          <div className="cf-scroll max-h-[480px] overflow-y-auto">
            {appointments.map((a) => (
              <button
                key={a.token}
                onClick={() => setSelected(a.token)}
                className={`flex w-full items-center gap-3 border-b border-gray-50 px-5 py-3 text-left
                  transition-colors last:border-0
                  ${selected === a.token ? 'bg-[#CCFBF1]/50' : 'hover:bg-gray-50'}`}
              >
                <Avatar name={a.name} initials={a.initials} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1E293B]">{a.name}</p>
                  <p className="text-xs text-[#64748B]">{a.time} • {a.doctor}</p>
                </div>
                <span className="cf-badge bg-[#1B3A6B] text-white">{a.token}</span>
                <Badge status={a.status} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
