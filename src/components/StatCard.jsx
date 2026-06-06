import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState } from 'react'

// Animated count-up for numeric stat values.
function CountUp({ value, prefix = '', suffix = '' }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const controls = animate(count, value, { duration: 1, ease: 'easeOut' })
    const unsub = rounded.on('change', (v) => setDisplay(v))
    return () => {
      controls.stop()
      unsub()
    }
  }, [value])

  return (
    <span>
      {prefix}
      {display.toLocaleString('en-PK')}
      {suffix}
    </span>
  )
}

// Reusable metric card with icon, label, value, optional progress bar.
// `value` can be a number (animated count-up) or a string (shown as-is).
export default function StatCard({
  label,
  value,
  icon: Icon,
  iconColor = 'text-[#1B3A6B]',
  iconBg = 'bg-[#1B3A6B]/10',
  prefix = '',
  suffix = '',
  progress, // { current, target } -> renders a progress bar
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="cf-card hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="cf-label">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-[#1E293B]">
            {typeof value === 'number' ? (
              <CountUp value={value} prefix={prefix} suffix={suffix} />
            ) : (
              value
            )}
          </p>
        </div>
        {Icon && (
          <div className={`${iconBg} ${iconColor} rounded-lg p-2.5`}>
            <Icon size={20} />
          </div>
        )}
      </div>

      {/* Optional progress bar (e.g. revenue vs target) */}
      {progress && (
        <div className="mt-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <motion.div
              className="h-full rounded-full bg-[#0D9488]"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (progress.current / progress.target) * 100)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          <p className="mt-1.5 text-xs text-[#64748B]">
            {Math.round((progress.current / progress.target) * 100)}% of target
          </p>
        </div>
      )}
    </motion.div>
  )
}
