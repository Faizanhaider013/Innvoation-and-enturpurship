import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Users, ClipboardList, FileText, UserPlus, CalendarPlus, ListOrdered,
  Inbox, History, LayoutDashboard, MessageCircle, Sparkles,
} from 'lucide-react'
import Avatar from '../components/Avatar'
import { useAuth } from '../context/AuthContext'

// Navigation config per role. WhatsApp Preview is appended for everyone.
const NAV_BY_ROLE = {
  Doctor: [
    { to: '/doctor/queue', label: 'Patient Queue', icon: Users },
    { to: '/doctor/prescription', label: 'Prescription', icon: FileText },
  ],
  Receptionist: [
    { to: '/receptionist/register', label: 'Register Patient', icon: UserPlus },
    { to: '/receptionist/appointments', label: 'Appointments', icon: CalendarPlus },
    { to: '/receptionist/queue', label: 'Token Queue', icon: ListOrdered },
  ],
  Pharmacist: [
    { to: '/pharmacist/incoming', label: 'Incoming Rx', icon: Inbox },
    { to: '/pharmacist/history', label: 'Dispensing History', icon: History },
  ],
  Admin: [{ to: '/admin/overview', label: 'Overview', icon: LayoutDashboard }],
}

export default function Sidebar() {
  const { role, userName, userInitials } = useAuth()
  const navItems = [
    ...(NAV_BY_ROLE[role] ?? []),
    { to: '/whatsapp-preview', label: 'WhatsApp Preview', icon: MessageCircle },
  ]

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[220px] flex-col bg-[#1B3A6B] lg:flex">
      {/* User profile block */}
      <div className="flex flex-col items-center gap-2 border-b border-white/10 px-4 py-6 text-center">
        <Avatar initials={userInitials} color="bg-[#0D9488]" size="lg" />
        <div>
          <p className="font-semibold text-white">{userName}</p>
          <p className="text-xs text-white/60">{role}</p>
          <p className="mt-1 text-[11px] text-white/40">Al-Shifa Medical Clinic</p>
        </div>
      </div>

      {/* Navigation items */}
      <nav className="cf-scroll flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className="block">
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 2 }}
                className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm
                  transition-colors
                  ${isActive
                    ? 'bg-[#0D9488]/15 font-medium text-[#5EEAD4]'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
              >
                {/* Active left border indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#0D9488]"
                  />
                )}
                <Icon size={18} />
                {label}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom version block */}
      <div className="border-t border-white/10 px-4 py-4">
        <p className="text-[11px] text-white/40">CliniqFlow v1.0</p>
        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#0D9488]/20 px-2.5 py-1 text-[11px] font-medium text-[#5EEAD4]">
          <Sparkles size={11} /> Powered by AI
        </span>
      </div>
    </aside>
  )
}

// Bottom navigation bar shown on mobile (< lg).
export function MobileNav() {
  const { role } = useAuth()
  const navItems = [
    ...(NAV_BY_ROLE[role] ?? []),
    { to: '/whatsapp-preview', label: 'WhatsApp', icon: MessageCircle },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around border-t
                    border-gray-200 bg-white px-1 py-1.5 lg:hidden">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-[10px]
             ${isActive ? 'text-[#0D9488]' : 'text-[#64748B]'}`
          }
        >
          <Icon size={20} />
          <span className="truncate">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
