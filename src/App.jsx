import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ToastProvider } from './components/Toast'
import MainLayout from './layouts/MainLayout'

// Pages
import Login from './pages/Login'
import PatientQueue from './pages/doctor/PatientQueue'
import PatientDetail from './pages/doctor/PatientDetail'
import PrescriptionWriter from './pages/doctor/PrescriptionWriter'
import RegisterPatient from './pages/receptionist/RegisterPatient'
import BookAppointment from './pages/receptionist/BookAppointment'
import TokenQueue from './pages/receptionist/TokenQueue'
import IncomingPrescriptions from './pages/pharmacist/IncomingPrescriptions'
import DispensingHistory from './pages/pharmacist/DispensingHistory'
import Overview from './pages/admin/Overview'
import WhatsAppPreview from './pages/WhatsAppPreview'

export default function App() {
  const location = useLocation()

  return (
    <ToastProvider>
      {/* AnimatePresence drives page fade/slide transitions between routes */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Root redirects to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* All dashboard routes share MainLayout (which guards auth) */}
          <Route element={<MainLayout />}>
            {/* Doctor */}
            <Route path="/doctor/queue" element={<PatientQueue />} />
            <Route path="/doctor/patient/:id" element={<PatientDetail />} />
            <Route path="/doctor/prescription" element={<PrescriptionWriter />} />

            {/* Receptionist */}
            <Route path="/receptionist/register" element={<RegisterPatient />} />
            <Route path="/receptionist/appointments" element={<BookAppointment />} />
            <Route path="/receptionist/queue" element={<TokenQueue />} />

            {/* Pharmacist */}
            <Route path="/pharmacist/incoming" element={<IncomingPrescriptions />} />
            <Route path="/pharmacist/history" element={<DispensingHistory />} />

            {/* Admin */}
            <Route path="/admin/overview" element={<Overview />} />

            {/* Shared */}
            <Route path="/whatsapp-preview" element={<WhatsAppPreview />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AnimatePresence>
    </ToastProvider>
  )
}
