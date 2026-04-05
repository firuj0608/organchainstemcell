import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, Search, CheckCircle2, LogOut, ChevronDown, Users, Wifi } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'

const pageTitles = {
  '/dashboard':    { title: 'Dashboard',          subtitle: 'System Overview & Live Stats' },
  '/donors':       { title: 'Donor Registry',      subtitle: 'Manage registered donors' },
  '/recipients':   { title: 'Recipient Registry',  subtitle: 'Manage transplant recipients' },
  '/matching':     { title: 'Organ Matching',       subtitle: 'AI-powered compatibility matching' },
  '/stemcells':    { title: 'Stem Cell Bank',       subtitle: 'Preserved stem cell inventory' },
  '/marketplace':  { title: 'Cell Marketplace',     subtitle: 'Buy and donate stem cells on-chain' },
  '/organ-market': { title: 'Organ Marketplace',    subtitle: 'Organ listings and allocations' },
  '/supply-chain': { title: 'Organ Supply Chain',   subtitle: 'Real-time transport tracking' },
  '/ledger':       { title: 'Blockchain Ledger',    subtitle: 'Immutable on-chain transaction history' },
}

const roleColors = {
  Admin: '#8b5cf6', Surgeon: '#06b6d4', Coordinator: '#10b981', Nurse: '#f59e0b',
}

export default function Header({ searchQuery, onSearchChange }) {
  const location  = useNavigate ? useLocation() : { pathname: '' }
  const navigate  = useNavigate()
  const { chainBlocks, onlineUsers } = useApp()
  const { user, logout } = useAuth()
  const [showMenu, setShowMenu] = useState(false)
  const [showNotif, setShowNotif] = useState(false)

  const info     = pageTitles[location.pathname] || { title: 'OrganChain', subtitle: '' }
  const roleColor = roleColors[user?.role] || '#06b6d4'

  const handleLogout = async () => {
    setShowMenu(false)
    await logout()
    navigate('/login')
  }

  const notifications = [
    { id: 1, text: 'New organ listing: Heart (O-)', time: '2m ago', color: '#ef4444' },
    { id: 2, text: 'Shipment SH001 stage advanced', time: '8m ago', color: '#06b6d4' },
    { id: 3, text: 'Block #9 mined successfully', time: '15m ago', color: '#10b981' },
  ]

  return (
    <header className="h-16 flex items-center justify-between px-6 relative z-40"
      style={{ background: '#0c1628', borderBottom: '1px solid #1e293b' }}>

      {/* Page Title */}
      <div>
        <h2 className="text-lg font-semibold text-white leading-none">{info.title}</h2>
        <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{info.subtitle}</p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#475569' }} />
          <input
            type="text" placeholder="Search..."
            value={searchQuery || ''}
            onChange={e => onSearchChange?.(e.target.value)}
            className="pl-8 pr-4 py-2 text-sm rounded-lg outline-none w-48 transition-all"
            style={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
            onFocus={e => e.target.style.borderColor = '#06b6d4'}
            onBlur={e => e.target.style.borderColor = '#334155'}
          />
        </div>

        {/* Online users */}
        {onlineUsers.length > 0 && (
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <Users size={12} style={{ color: '#475569' }} />
            <span className="text-xs" style={{ color: '#64748b' }}>{onlineUsers.length} online</span>
          </div>
        )}

        {/* Blockchain Status */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <CheckCircle2 size={12} className="text-emerald-400" />
          <span className="text-xs text-emerald-400 font-medium">Chain</span>
          <span className="text-xs" style={{ color: '#475569' }}>#{chainBlocks.length}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => { setShowNotif(p => !p); setShowMenu(false) }}
            className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-slate-700"
            style={{ background: '#1e293b', border: '1px solid #334155' }}>
            <Bell size={15} style={{ color: '#94a3b8' }} />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold" style={{ background: '#ef4444', fontSize: '9px' }}>
              {notifications.length}
            </span>
          </button>
          <AnimatePresence>
            {showNotif && (
              <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute right-0 top-11 w-72 rounded-2xl overflow-hidden shadow-xl z-50"
                style={{ background: '#1e293b', border: '1px solid #334155' }}>
                <div className="px-4 py-3" style={{ borderBottom: '1px solid #334155' }}>
                  <p className="text-sm font-semibold text-white">Notifications</p>
                </div>
                {notifications.map(n => (
                  <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-slate-700/50 cursor-pointer transition-colors" style={{ borderBottom: '1px solid #1e293b' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: n.color }} />
                    <div>
                      <p className="text-xs text-white">{n.text}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User menu */}
        <div className="relative">
          <button onClick={() => { setShowMenu(p => !p); setShowNotif(false) }}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl transition-all hover:opacity-90"
            style={{ background: '#1e293b', border: '1px solid #334155' }}>
            {/* Avatar */}
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: `linear-gradient(135deg,${roleColor},${roleColor}88)` }}>
              {user?.initials || '?'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-white leading-none">{user?.name?.split(' ').slice(0, 2).join(' ')}</p>
              <p className="text-xs mt-0.5" style={{ color: roleColor, fontSize: '10px' }}>{user?.role}</p>
            </div>
            <ChevronDown size={12} style={{ color: '#475569' }} />
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute right-0 top-11 w-60 rounded-2xl overflow-hidden shadow-xl z-50"
                style={{ background: '#1e293b', border: '1px solid #334155' }}>
                {/* User info */}
                <div className="p-4" style={{ borderBottom: '1px solid #334155' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                      style={{ background: `linear-gradient(135deg,${roleColor},${roleColor}88)` }}>
                      {user?.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{user?.name}</p>
                      <p className="text-xs" style={{ color: '#64748b' }}>{user?.email}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: `${roleColor}20`, color: roleColor, border: `1px solid ${roleColor}40` }}>
                      {user?.role}
                    </span>
                    <span className="text-xs" style={{ color: '#475569' }}>{user?.department}</span>
                  </div>
                </div>

                {/* API Status */}
                <div className="px-4 py-2.5" style={{ borderBottom: '1px solid #334155' }}>
                  <div className="flex items-center gap-2 text-xs">
                    <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }}
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <Wifi size={11} className="text-emerald-400" />
                    <span style={{ color: '#64748b' }}>API Connected · Port 3001</span>
                  </div>
                </div>

                {/* Logout */}
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-red-500/10 text-left"
                  style={{ color: '#f87171' }}>
                  <LogOut size={14} />
                  Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Click outside to close */}
      {(showMenu || showNotif) && (
        <div className="fixed inset-0 z-30" onClick={() => { setShowMenu(false); setShowNotif(false) }} />
      )}
    </header>
  )
}
