import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Bot, Sparkles, Send, Loader2, Pill, AlertTriangle } from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import MedicineSearch from '../../components/MedicineSearch'
import { useToast } from '../../components/Toast'
import {
  patients, dosageOptions, frequencyOptions, durationOptions,
} from '../../data/mockData'

// Hardcoded AI suggestion shown after a simulated delay.
const AI_RESULT = {
  diagnosis: 'Likely: Acute Upper Respiratory Infection',
  medicines: ['Panadol 500mg TDS × 5 days', 'Augmentin 625mg BD × 7 days'],
  redFlags: 'If fever persists beyond 5 days, rule out typhoid.',
  disclaimer: 'AI suggestion only. Clinical judgment takes priority.',
}

export default function PrescriptionWriter() {
  const { showToast } = useToast()

  // Prescription form state
  const [selectedPatient, setSelectedPatient] = useState(patients[0].id)
  const [diagnosis, setDiagnosis] = useState('')
  const [notes, setNotes] = useState('')
  const [added, setAdded] = useState([]) // list of added medicines

  // New-medicine builder state
  const [medName, setMedName] = useState('')
  const [dosage, setDosage] = useState(dosageOptions[0])
  const [frequency, setFrequency] = useState(frequencyOptions[0])
  const [duration, setDuration] = useState(durationOptions[0])

  // AI panel state
  const [showAI, setShowAI] = useState(false)
  const [symptoms, setSymptoms] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState(null)

  // Add the current builder medicine to the list.
  const addMedicine = () => {
    if (!medName.trim()) return
    setAdded((list) => [
      ...list,
      { id: Date.now(), name: medName, dosage, frequency, duration },
    ])
    setMedName('') // reset search field
  }

  const removeMedicine = (id) => setAdded((list) => list.filter((m) => m.id !== id))

  // Simulate sending the prescription to the pharmacy.
  const sendPrescription = () => {
    if (added.length === 0) {
      showToast('Add at least one medicine first')
      return
    }
    showToast('Prescription sent to pharmacy!')
    // Reset the form (simulates submission)
    setAdded([])
    setDiagnosis('')
    setNotes('')
  }

  // Simulate an AI call with a 1.5s delay.
  const getSuggestion = () => {
    setAiLoading(true)
    setAiResult(null)
    setTimeout(() => {
      setAiResult(AI_RESULT)
      setAiLoading(false)
    }, 1500)
  }

  return (
    <PageTransition>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Prescription Writer</h2>
        <p className="text-sm text-[#64748B]">Compose and send a prescription to the pharmacy</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* MAIN FORM */}
        <div className="space-y-6 lg:col-span-2">
          {/* Patient + diagnosis */}
          <div className="cf-card space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="cf-label">Patient</label>
                <select
                  className="cf-input"
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.token})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="cf-label">Diagnosis</label>
                <input
                  className="cf-input"
                  placeholder="e.g. Acute URI"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Medicine builder */}
          <div className="cf-card space-y-4">
            <h3 className="font-semibold text-[#1E293B]">Add Medicines</h3>

            <div>
              <label className="cf-label">Medicine</label>
              <MedicineSearch value={medName} onChange={setMedName} onSelect={setMedName} />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="cf-label">Dosage</label>
                <select className="cf-input" value={dosage} onChange={(e) => setDosage(e.target.value)}>
                  {dosageOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="cf-label">Frequency</label>
                <select className="cf-input" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                  {frequencyOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="cf-label">Duration</label>
                <select className="cf-input" value={duration} onChange={(e) => setDuration(e.target.value)}>
                  {durationOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>

            <button onClick={addMedicine} className="cf-btn-outline flex items-center gap-2">
              <Plus size={16} /> Add Medicine
            </button>

            {/* Added medicines list */}
            <div className="space-y-2">
              <AnimatePresence>
                {added.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CCFBF1] text-[#0D9488]">
                      <Pill size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#1E293B]">{m.name}</p>
                      <p className="text-xs text-[#64748B]">
                        {m.dosage} • {m.frequency} • {m.duration}
                      </p>
                    </div>
                    <button
                      onClick={() => removeMedicine(m.id)}
                      className="text-gray-400 hover:text-red-500"
                      aria-label="Remove"
                    >
                      <X size={16} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {added.length === 0 && (
                <p className="rounded-lg border border-dashed border-gray-200 py-6 text-center text-sm text-[#94A3B8]">
                  No medicines added yet
                </p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="cf-card">
            <label className="cf-label">Additional Notes (optional)</label>
            <textarea
              className="cf-input min-h-[90px] resize-y"
              placeholder="Special instructions for the patient..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {/* Action bar */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowAI((v) => !v)}
              className="cf-btn-outline flex items-center gap-2"
            >
              <Bot size={17} /> AI Diagnosis Help
            </button>
            <button onClick={sendPrescription} className="cf-btn-accent flex items-center gap-2">
              <Send size={16} /> Send Prescription
            </button>
          </div>
        </div>

        {/* AI PANEL */}
        <div className="lg:col-span-1">
          <AnimatePresence>
            {showAI && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="rounded-xl border border-blue-100 bg-blue-50/70 p-5"
              >
                <div className="flex items-center gap-2 text-[#1B3A6B]">
                  <Sparkles size={18} className="text-[#0D9488]" />
                  <h3 className="font-semibold">AI Diagnosis Assistant</h3>
                </div>

                <label className="cf-label mt-4">Patient Symptoms</label>
                <textarea
                  className="cf-input min-h-[90px] resize-y bg-white"
                  placeholder="e.g. sore throat, fever, dry cough for 3 days"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                />

                <button
                  onClick={getSuggestion}
                  disabled={aiLoading}
                  className="cf-btn-primary mt-3 flex w-full items-center justify-center gap-2"
                >
                  {aiLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} /> Get Suggestion
                    </>
                  )}
                </button>

                {/* AI response — typewriter-style fade-in */}
                <AnimatePresence>
                  {aiResult && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      className="mt-4 space-y-3 rounded-lg border border-blue-100 bg-white p-4"
                    >
                      <div>
                        <p className="cf-label">Diagnosis</p>
                        <p className="text-sm font-medium text-[#1E293B]">{aiResult.diagnosis}</p>
                      </div>
                      <div>
                        <p className="cf-label">Suggested Medicines</p>
                        <ul className="mt-1 space-y-1">
                          {aiResult.medicines.map((m) => (
                            <li key={m} className="flex items-center gap-2 text-sm text-[#1E293B]">
                              <Pill size={13} className="text-[#0D9488]" /> {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-start gap-2 rounded-lg bg-[#FEF3C7] p-2.5">
                        <AlertTriangle size={15} className="mt-0.5 text-[#92400E]" />
                        <p className="text-xs text-[#92400E]">{aiResult.redFlags}</p>
                      </div>
                      <p className="text-[11px] italic text-[#94A3B8]">{aiResult.disclaimer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {!showAI && (
            <div className="cf-card text-center text-sm text-[#94A3B8]">
              <Bot size={28} className="mx-auto mb-2 text-gray-300" />
              Click <span className="font-medium text-[#64748B]">AI Diagnosis Help</span> to get
              AI-assisted suggestions.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
