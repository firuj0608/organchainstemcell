import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  HeartPulse,
  GitMerge,
  Microscope,
  LayoutGrid,
  ShoppingCart,
  Truck,
  Heart,
  Link,
  Wifi,
  CheckCircle2,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard',    label: 'Dashboard',         icon: LayoutDashboard },
  { to: '/donors',       label: 'Donor Registry',    icon: Users },
  { to: '/recipients',   label: 'Recipients',         icon: HeartPulse },
  { to: '/matching',     label: 'Organ Matching',     icon: GitMerge },
  { to: '/organ-market', label: 'Organ Marketplace',  icon: Heart },
  { to: '/supply-chain', label: 'Supply Chain',       icon: Truck },
  { to: '/stemcells',    label: 'Stem Cell Bank',     icon: Microscope },
  { to: '/marketplace',  label: 'Cell Marketplace',   icon: ShoppingCart },
  { to: '/ledger',       label: 'Blockchain Ledger',  icon: LayoutGrid },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 min-h-screen flex flex-col" style={{ background: '#0c1628', borderRight: '1px solid #1e293b' }}>
      {/* Logo */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}>
              <Heart size={20} className="text-white" fill="white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: '#1e293b', border: '1px solid #334155' }}>
              <Link size={8} className="text-cyan-400" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-white text-lg leading-none">OrganChain</h1>
            <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>Blockchain Network v1.0</p>
          </div>
        </div>
      </div>

      <div className="mx-4 mb-4 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1e293b, transparent)' }} />

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
          return (
            <NavLink key={to} to={to}>
              {({ isActive: active }) => (
                <motion.div
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all relative overflow-hidden group"
                  style={{
                    background: active ? 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(16,185,129,0.1))' : 'transparent',
                    border: active ? '1px solid rgba(6,182,212,0.25)' : '1px solid transparent',
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                      style={{ background: 'linear-gradient(180deg, #06b6d4, #10b981)' }}
                    />
                  )}
                  <Icon
                    size={18}
                    style={{ color: active ? '#06b6d4' : '#64748b' }}
                    className="transition-colors group-hover:text-slate-300"
                  />
                  <span
                    className="text-sm font-medium transition-colors"
                    style={{ color: active ? '#e2e8f0' : '#64748b' }}
                  >
                    {label}
                  </span>
                  {active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#06b6d4' }} />
                  )}
                </motion.div>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom Status */}
      <div className="p-4">
        <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">Network Active</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Wifi size={11} style={{ color: '#475569' }} />
                <span className="text-xs" style={{ color: '#475569' }}>Peers</span>
              </div>
              <span className="text-xs text-slate-300">12 nodes</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={11} style={{ color: '#475569' }} />
                <span className="text-xs" style={{ color: '#475569' }}>Chain</span>
              </div>
              <span className="text-xs text-emerald-400">Valid</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
