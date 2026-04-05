import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar'
import Header from './Header'
import { useApp } from '../../context/AppContext'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

const toastIcons = {
  success: <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />,
  error: <AlertCircle size={16} className="text-red-400 flex-shrink-0" />,
  info: <Info size={16} className="text-cyan-400 flex-shrink-0" />,
}

const toastColors = {
  success: 'rgba(16,185,129,0.15)',
  error: 'rgba(239,68,68,0.15)',
  info: 'rgba(6,182,212,0.15)',
}

export default function Layout() {
  const [searchQuery, setSearchQuery] = useState('')
  const { toasts, dismissToast } = useApp()

  return (
    <div className="flex min-h-screen" style={{ background: '#0f172a' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-1 overflow-auto p-6">
          <Outlet context={{ searchQuery }} />
        </main>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-6 right-6 z-50 space-y-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl pointer-events-auto max-w-sm"
              style={{
                background: toastColors[toast.type] || toastColors.success,
                border: `1px solid rgba(255,255,255,0.1)`,
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              {toastIcons[toast.type] || toastIcons.success}
              <span className="text-sm text-white flex-1">{toast.message}</span>
              <button
                onClick={() => dismissToast(toast.id)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
