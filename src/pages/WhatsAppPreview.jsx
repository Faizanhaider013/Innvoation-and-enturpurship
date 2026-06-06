import { FileText } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PhoneFrame, { ClinicBubble, PatientBubble } from '../components/PhoneFrame'

// A red PDF attachment card shown inside a WhatsApp bubble.
function PdfAttachment({ name }) {
  return (
    <div className="max-w-[85%] self-start rounded-lg rounded-tl-none bg-white p-2 shadow-sm">
      <div className="flex items-center gap-3 rounded-md bg-gray-50 p-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-red-500 text-white">
          <FileText size={18} />
        </div>
        <div className="leading-tight">
          <p className="text-[13px] font-medium text-gray-800">{name}</p>
          <p className="text-[11px] text-gray-400">PDF • 1 page</p>
        </div>
      </div>
      <p className="mt-1 text-right text-[10px] text-gray-400">10:30</p>
    </div>
  )
}

export default function WhatsAppPreview() {
  return (
    <PageTransition>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-[#1E293B]">
          Patient WhatsApp Notifications — Preview
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          These messages are sent automatically based on clinic actions
        </p>
      </div>

      {/* Three phone mockups */}
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {/* Phone 1 — Appointment reminder */}
        <div>
          <p className="mb-3 text-center text-sm font-medium text-[#64748B]">Appointment Reminder</p>
          <PhoneFrame>
            <ClinicBubble time="09:00">
              Hello Ahmed Khan! Your appointment is confirmed for tomorrow at 10:30 AM with
              Dr. Bilal Ahmed. Token: T-04. Please arrive 15 minutes early.
            </ClinicBubble>
            <PatientBubble time="09:02">1</PatientBubble>
            <ClinicBubble time="09:02">Appointment confirmed! See you tomorrow. ✅</ClinicBubble>
          </PhoneFrame>
        </div>

        {/* Phone 2 — Prescription notification */}
        <div>
          <p className="mb-3 text-center text-sm font-medium text-[#64748B]">Prescription Ready</p>
          <PhoneFrame>
            <ClinicBubble time="10:29">
              Your prescription from Dr. Bilal Ahmed is ready.
            </ClinicBubble>
            <PdfAttachment name="Prescription_AhmedKhan_T04.pdf" />
            <ClinicBubble time="10:30">
              Collect from our pharmacy or reply DELIVERY for home delivery.
            </ClinicBubble>
          </PhoneFrame>
        </div>

        {/* Phone 3 — Payment receipt */}
        <div className="md:col-span-2 md:mx-auto md:max-w-[320px] xl:col-span-1">
          <p className="mb-3 text-center text-sm font-medium text-[#64748B]">Payment Receipt</p>
          <PhoneFrame>
            <ClinicBubble time="12:15">
              {`Payment Receipt:
Consultation: Rs. 1,500
Medicines: Rs. 890
Total paid: Rs. 2,390

Thank you for visiting Al-Shifa Clinic! 🙏`}
            </ClinicBubble>
          </PhoneFrame>
        </div>
      </div>
    </PageTransition>
  )
}
