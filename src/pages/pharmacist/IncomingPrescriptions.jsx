import { useState } from 'react'
import { motion } from 'framer-motion'
import { Pill, Clock, Stethoscope, Check } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import { incomingPrescriptions } from '../../data/mockData'

export default function IncomingPrescriptions() {
  // Local copy so "dispensed" state can change on click.
  const [list, setList] = useState(incomingPrescriptions)

  const dispense = (id) =>
    setList((items) =>
      items.map((rx) => (rx.id === id ? { ...rx, dispensed: true, isNew: false } : rx))
    )

  return (
    <PageTransition>
      {/* Header with live indicator */}
      <div className="mb-6 flex items-center gap-3">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Incoming Prescriptions</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-medium text-[#166534]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
          </span>
          Live
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {list.map((rx, i) => (
          <motion.div
            key={rx.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.12 }}
            className={`relative cf-card transition-colors ${rx.dispensed ? 'bg-gray-50' : 'bg-white'}`}
          >
            {/* NEW / Dispensed corner badge */}
            <div className="absolute right-4 top-4">
              {rx.dispensed ? (
                <span className="cf-badge bg-[#DCFCE7] text-[#166534]">Dispensed ✓</span>
              ) : (
                rx.isNew && <span className="cf-badge bg-[#0D9488] text-white">NEW</span>
              )}
            </div>

            {/* Patient + meta */}
            <h3 className="text-lg font-semibold text-[#1E293B]">{rx.patient}</h3>
            <p className="mt-0.5 text-sm font-medium text-[#1B3A6B]">{rx.token}</p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#64748B]">
              <span className="flex items-center gap-1"><Stethoscope size={13} /> {rx.doctor}</span>
              <span className="flex items-center gap-1"><Clock size={13} /> {rx.time}</span>
            </div>
            <p className="mt-2 text-sm text-[#1E293B]">
              <span className="text-[#64748B]">Diagnosis: </span>{rx.diagnosis}
            </p>

            {/* Medicine list */}
            <div className="mt-3 space-y-2">
              {rx.medicines.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CCFBF1] text-[#0D9488]">
                    <Pill size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1E293B]">{m.name}</p>
                    <p className="text-xs text-[#64748B]">{m.dosage} • {m.frequency} • {m.duration}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dispense action */}
            <div className="mt-4">
              {rx.dispensed ? (
                <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#DCFCE7] py-2.5 text-sm font-medium text-[#166534]">
                  <Check size={16} /> Dispensed
                </div>
              ) : (
                <button onClick={() => dispense(rx.id)} className="cf-btn-accent w-full py-2.5">
                  Mark as Dispensed
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  )
}
