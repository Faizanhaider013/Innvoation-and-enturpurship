import { motion } from 'framer-motion'
import {
  Thermometer, Heart, Activity, Baby, Droplet, Smile, Zap, Stethoscope,
} from 'lucide-react'

// Map history icon keys (from mock data) to Lucide icons + dot colors.
const ICONS = {
  thermometer: { Icon: Thermometer, color: 'bg-rose-500' },
  heart: { Icon: Heart, color: 'bg-red-500' },
  activity: { Icon: Activity, color: 'bg-[#0D9488]' },
  baby: { Icon: Baby, color: 'bg-pink-500' },
  droplet: { Icon: Droplet, color: 'bg-blue-500' },
  smile: { Icon: Smile, color: 'bg-amber-500' },
  zap: { Icon: Zap, color: 'bg-purple-500' },
}

// Vertical medical-history timeline. Each entry animates in with a stagger.
export default function Timeline({ entries = [] }) {
  return (
    <div className="relative pl-2">
      {/* Connecting vertical line */}
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gray-200" />

      <ul className="space-y-6">
        {entries.map((e, i) => {
          const { Icon, color } = ICONS[e.icon] ?? { Icon: Stethoscope, color: 'bg-gray-400' }
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.12 }}
              className="relative flex gap-4"
            >
              {/* Colored dot with icon */}
              <div className={`${color} z-10 flex h-9 w-9 shrink-0 items-center
                              justify-center rounded-full text-white shadow-sm`}>
                <Icon size={16} />
              </div>

              {/* Entry content */}
              <div className="pb-1">
                <p className="cf-label !mb-0.5">{e.date}</p>
                <p className="font-semibold text-[#1E293B]">{e.title}</p>
                <p className="mt-0.5 text-sm text-[#64748B]">{e.note}</p>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
