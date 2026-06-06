import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Stethoscope, ClipboardList, Pill, Shield } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// Role options + where each lands after login.
const ROLES = [
  { name: 'Doctor', icon: Stethoscope, route: '/doctor/queue' },
  { name: 'Receptionist', icon: ClipboardList, route: '/receptionist/register' },
  { name: 'Pharmacist', icon: Pill, route: '/pharmacist/incoming' },
  { name: 'Admin', icon: Shield, route: '/admin/overview' },
]

export default function Login() {
  const [selected, setSelected] = useState('Doctor')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    login(selected) // store role in context
    const role = ROLES.find((r) => r.name === selected)
    navigate(role.route)
  }

  return (
    // Full-page navy → teal gradient background
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#1B3A6B] to-[#0D9488] p-4">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-2xl"
      >
        {/* Logo + subtitle */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1B3A6B]">
            Cliniq<span className="text-[#0D9488]">Flow</span>
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">Al-Shifa Medical Clinic, Lahore</p>
        </div>

        <div className="my-6 border-t border-gray-100" />

        <form onSubmit={handleLogin}>
          <label className="cf-label">Select your role</label>

          {/* 2x2 role grid */}
          <div className="grid grid-cols-2 gap-3">
            {ROLES.map(({ name, icon: Icon }) => {
              const active = selected === name
              return (
                <button
                  type="button"
                  key={name}
                  onClick={() => setSelected(name)}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center
                    transition
                    ${active
                      ? 'border-[#1B3A6B] bg-[#1B3A6B]/5 text-[#1B3A6B]'
                      : 'border-gray-200 text-[#64748B] hover:border-gray-300'}`}
                >
                  <Icon size={22} />
                  <span className="text-sm font-medium">{name}</span>
                </button>
              )
            })}
          </div>

          {/* Prefilled credentials (demo) */}
          <div className="mt-5 space-y-3">
            <div>
              <label className="cf-label">Email</label>
              <input className="cf-input" type="email" defaultValue="demo@alshifa.pk" />
            </div>
            <div>
              <label className="cf-label">Password</label>
              <input className="cf-input" type="password" defaultValue="demopass123" />
            </div>
          </div>

          <button type="submit" className="cf-btn-primary mt-6 w-full py-2.5">
            Login to Dashboard
          </button>

          <p className="mt-4 text-center text-xs text-[#94A3B8]">
            Demo mode — select any role and click login
          </p>
        </form>
      </motion.div>
    </div>
  )
}
