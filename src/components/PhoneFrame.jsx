import { Phone, Video, MoreVertical, ArrowLeft } from 'lucide-react'

// A WhatsApp-style phone mockup frame.
// `title` is the contact name shown in the green header,
// children are the chat bubbles.
export default function PhoneFrame({ title = 'Al-Shifa Clinic', children }) {
  return (
    <div className="mx-auto w-full max-w-[320px]">
      {/* Phone body */}
      <div className="overflow-hidden rounded-[2.5rem] border-[10px] border-gray-900 bg-gray-900 shadow-2xl">
        {/* Status bar / notch */}
        <div className="relative flex items-center justify-center bg-[#075E54] pt-2 pb-1">
          <div className="absolute top-1.5 h-1.5 w-20 rounded-full bg-black/30" />
        </div>

        {/* WhatsApp header */}
        <div className="flex items-center gap-3 bg-[#075E54] px-3 py-2.5 text-white">
          <ArrowLeft size={18} className="opacity-80" />
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">
            AS
          </div>
          <div className="flex-1 leading-tight">
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-[11px] text-white/70">online</p>
          </div>
          <Video size={17} className="opacity-80" />
          <Phone size={16} className="opacity-80" />
          <MoreVertical size={17} className="opacity-80" />
        </div>

        {/* Chat area — classic WhatsApp wallpaper tint */}
        <div
          className="cf-scroll flex h-[420px] flex-col gap-2 overflow-y-auto px-3 py-3"
          style={{ backgroundColor: '#ECE5DD' }}
        >
          {children}
        </div>

        {/* Home indicator */}
        <div className="flex justify-center bg-gray-900 py-2">
          <div className="h-1 w-28 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  )
}

// Incoming (clinic) chat bubble — left aligned, white.
export function ClinicBubble({ children, time = '10:24' }) {
  return (
    <div className="max-w-[85%] self-start rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">
      <p className="whitespace-pre-line text-[13px] leading-snug text-gray-800">{children}</p>
      <p className="mt-1 text-right text-[10px] text-gray-400">{time}</p>
    </div>
  )
}

// Outgoing (patient) chat bubble — right aligned, green.
export function PatientBubble({ children, time = '10:25' }) {
  return (
    <div
      className="max-w-[85%] self-end rounded-lg rounded-tr-none px-3 py-2 shadow-sm"
      style={{ backgroundColor: '#DCF8C6' }}
    >
      <p className="whitespace-pre-line text-[13px] leading-snug text-gray-800">{children}</p>
      <p className="mt-1 text-right text-[10px] text-gray-500">{time} ✓✓</p>
    </div>
  )
}
