import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'
import { createContext, useCallback, useContext, useState } from 'react'

// ------------------------------------------------------------
// Toast system: a provider + useToast() hook.
// Toasts slide in from the top-right and auto-dismiss after 3s.
// ------------------------------------------------------------

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = (message) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message }])
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 3000)
  }

  const dismiss = (id) => setToasts((t) => t.filter((x) => x.id !== id))

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast viewport, fixed top-right */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white
                         px-4 py-3 shadow-lg max-w-sm"
            >
              <CheckCircle2 className="text-[#0D9488] shrink-0" size={20} />
              <span className="text-sm font-medium text-[#1E293B]">{t.message}</span>
              <button
                onClick={() => dismiss(t.id)}
                className="ml-auto text-gray-400 hover:text-gray-600"
                aria-label="Dismiss"
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
