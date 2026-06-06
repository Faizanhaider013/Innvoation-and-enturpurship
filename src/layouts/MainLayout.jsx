import { Navigate, Outlet } from 'react-router-dom'
import Topbar from './Topbar'
import Sidebar, { MobileNav } from './Sidebar'
import { useAuth } from '../context/AuthContext'

// Shell used by every dashboard page: fixed topbar + sidebar + content.
// Also acts as the route guard — redirects to /login when logged out.
export default function MainLayout() {
  const { isAuthed } = useAuth()

  if (!isAuthed) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      <Topbar />
      <MobileNav />

      {/* Content area: offset for sidebar (lg) and topbar height */}
      <main className="px-4 pb-24 pt-20 lg:ml-[220px] lg:px-6 lg:pb-8">
        <Outlet />
      </main>
    </div>
  )
}
