import { useNavigate } from 'react-router-dom'
import { Bell, LogOut } from 'lucide-react'
import Avatar from '../components/Avatar'
import { useAuth } from '../context/AuthContext'
import { formatLongDate } from '../utils/helpers'

export default function Topbar() {
  const { role, userInitials, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-20 flex h-16 items-center justify-between
                       border-b border-gray-200 bg-white px-4 lg:left-[220px] lg:px-6">
      {/* Logo + role badge */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold text-[#1B3A6B]">
          Cliniq<span className="text-[#0D9488]">Flow</span>
        </h1>
        <span className="cf-badge bg-gray-100 text-[#64748B]">{role}</span>
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="hidden text-sm text-[#64748B] sm:inline">{formatLongDate()}</span>

        {/* Notification bell with red dot */}
        <button className="relative text-[#64748B] hover:text-[#1E293B]" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />
        </button>

        <Avatar initials={userInitials} color="bg-[#1B3A6B]" size="sm" />

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-sm text-[#64748B] hover:text-red-600"
        >
          <LogOut size={17} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}
