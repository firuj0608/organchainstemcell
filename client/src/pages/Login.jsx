import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Lock, User, ShieldCheck, Activity, Heart, Zap, CheckCircle2, AlertCircle, Wifi, WifiOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const DEMO_ROLES = [
  { role: 'Admin',       username: 'admin',       password: 'admin123',  color: '#8b5cf6', desc: 'Full system access',       icon: '🔐' },
  { role: 'Surgeon',     username: 'doctor',      password: 'doctor123', color: '#06b6d4', desc: 'Matching & transplants',    icon: '🩺' },
  { role: 'Coordinator', username: 'coordinator', password: 'coord123',  color: '#10b981', desc: 'Supply chain & logistics',  icon: '📋' },
  { role: 'Nurse',       username: 'nurse',        password: 'nurse123',  color: '#f59e0b', desc: 'Patient care & monitoring', icon: '💊' },
]

// Animated blockchain node grid
function BlockchainViz() {
  const nodes = Array.from({ length: 12 }, (_, i) => ({ id: i, x: (i % 4) * 25 + 12, y: Math.floor(i / 4) * 33 + 16 }))
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
      {nodes.map((node, i) => {
        if (i === nodes.length - 1) return null
        const next = nodes[i + 1]
        return (
          <motion.line key={`l-${i}`} x1={node.x} y1={node.y} x2={next.x} y2={next.y}
            stroke="#06b6d4" strokeWidth="0.3"
            animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 2 + i * 0.2, repeat: Infinity }} />
        )
      })}
      {nodes.map((node) => (
        <motion.circle key={`n-${node.id}`} cx={node.x} cy={node.y} r="1.2"
          fill="#06b6d4"
          animate={{ r: [1.2, 2, 1.2], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5 + node.id * 0.15, repeat: Infinity }} />
      ))}
    </svg>
  )
}

function StatPill({ icon, label, value, color, delay }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}
      className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
        <span style={{ color, fontSize: 16 }}>{icon}</span>
      </div>
      <div>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</p>
        <p className="text-sm font-bold text-white">{value}</p>
      </div>
    </motion.div>
  )
}

export default function Login() {
  const navigate  = useNavigate()
  const { login, user, apiOnline } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState(false)

  // Redirect if already logged in
  useEffect(() => { if (user) navigate('/dashboard', { replace: true }) }, [user, navigate])

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!username || !password) { setError('Enter username and password'); return }
    setLoading(true)
    setError('')
    try {
      const u = await login(username, password)
      setSuccess(true)
      setTimeout(() => navigate('/dashboard', { replace: true }), 900)
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Check credentials or ensure the server is running.')
      setLoading(false)
    }
  }

  const fillDemo = (creds) => {
    setUsername(creds.username)
    setPassword(creds.password)
    setError('')
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#0f172a' }}>

      {/* ── Left panel ── */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#0c1628 0%,#0f172a 50%,#0a1220 100%)', borderRight: '1px solid #1e293b' }}>

        <BlockchainViz />

        {/* Logo */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)', boxShadow: '0 0 30px rgba(6,182,212,0.4)' }}>
              <Heart size={22} className="text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">OrganChain</h1>
              <p className="text-xs" style={{ color: '#64748b' }}>Blockchain Medical Platform</p>
            </div>
          </div>
        </motion.div>

        {/* Hero text */}
        <div className="relative z-10 my-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#06b6d4' }}>Saving Lives Through Technology</p>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Immutable.<br />
              <span style={{ background: 'linear-gradient(90deg,#06b6d4,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Transparent.
              </span><br />
              Life-Saving.
            </h2>
            <p className="text-base leading-relaxed" style={{ color: '#64748b' }}>
              Every organ donation, stem cell match, and transplant is permanently recorded on an immutable blockchain — ensuring accountability, transparency, and trust across the entire medical supply chain.
            </p>
          </motion.div>

          {/* Live stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 grid grid-cols-2 gap-3">
            <StatPill icon="🫀" label="Organs Listed"      value="10 Active"     color="#ef4444" delay={0.5} />
            <StatPill icon="🧬" label="Stem Cell Samples"  value="6 Preserved"   color="#8b5cf6" delay={0.6} />
            <StatPill icon="🚚" label="Active Shipments"   value="2 In Transit"  color="#06b6d4" delay={0.7} />
            <StatPill icon="⛓️" label="Blockchain Blocks"  value="8+ Mined"      color="#10b981" delay={0.8} />
          </motion.div>
        </div>

        {/* Bottom chain status */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="relative z-10 flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2 }}
            className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
          <ShieldCheck size={13} className="text-cyan-400" />
          <span className="text-xs" style={{ color: '#94a3b8' }}>Chain integrity verified · All records immutable · HIPAA compliant</span>
        </motion.div>
      </div>

      {/* ── Right panel (login form) ── */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
            <Heart size={18} className="text-white" fill="white" />
          </div>
          <span className="text-xl font-bold text-white">OrganChain</span>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="w-full max-w-md">

          {/* API Status */}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg mb-6 text-xs ${apiOnline ? 'text-emerald-400' : 'text-amber-400'}`}
            style={{ background: apiOnline ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.08)', border: `1px solid ${apiOnline ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
            {apiOnline ? <Wifi size={12} /> : <WifiOff size={12} />}
            {apiOnline ? 'API Connected — http://localhost:3001' : 'API Offline — start the server with: npm run dev'}
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-sm" style={{ color: '#64748b' }}>Sign in to access the OrganChain platform</p>
          </div>

          {/* Demo credential buttons */}
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#475569' }}>Quick Demo Login</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ROLES.map(r => (
                <motion.button key={r.role} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => fillDemo(r)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl text-left transition-all"
                  style={{ background: 'rgba(30,41,59,0.8)', border: `1px solid ${username === r.username ? r.color : '#334155'}` }}>
                  <span className="text-lg">{r.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">{r.role}</p>
                    <p className="text-xs truncate" style={{ color: '#475569' }}>{r.desc}</p>
                  </div>
                  {username === r.username && <CheckCircle2 size={12} className="ml-auto flex-shrink-0" style={{ color: r.color }} />}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: '#1e293b' }} />
            <span className="text-xs" style={{ color: '#334155' }}>or sign in manually</span>
            <div className="flex-1 h-px" style={{ background: '#1e293b' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Username */}
            <div className="relative">
              <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#475569' }} />
              <input
                type="text" autoComplete="username"
                placeholder="Username"
                value={username}
                onChange={e => { setUsername(e.target.value); setError('') }}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                style={{ background: '#1e293b', border: `1px solid ${error ? '#ef4444' : '#334155'}` }}
                onFocus={e => e.target.style.borderColor = '#06b6d4'}
                onBlur={e => e.target.style.borderColor = error ? '#ef4444' : '#334155'}
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#475569' }} />
              <input
                type={showPw ? 'text' : 'password'} autoComplete="current-password"
                placeholder="Password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                className="w-full pl-10 pr-10 py-3 rounded-xl text-sm text-white outline-none transition-all"
                style={{ background: '#1e293b', border: `1px solid ${error ? '#ef4444' : '#334155'}` }}
                onFocus={e => e.target.style.borderColor = '#06b6d4'}
                onBlur={e => e.target.style.borderColor = error ? '#ef4444' : '#334155'}
              />
              <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors" style={{ color: '#475569' }}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 p-3 rounded-xl text-sm"
                  style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171' }}>
                  <AlertCircle size={14} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit" disabled={loading || success}
              whileHover={!loading && !success ? { scale: 1.01 } : {}}
              whileTap={!loading && !success ? { scale: 0.99 } : {}}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all"
              style={{
                background: success
                  ? 'linear-gradient(135deg,#10b981,#10b981)'
                  : loading
                    ? 'rgba(6,182,212,0.5)'
                    : 'linear-gradient(135deg,#06b6d4,#10b981)',
                opacity: loading ? 0.9 : 1,
                boxShadow: !loading && !success ? '0 0 20px rgba(6,182,212,0.3)' : 'none',
              }}
            >
              {success ? (
                <><CheckCircle2 size={16} /> Access Granted</>
              ) : loading ? (
                <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.7 }}><Zap size={16} /></motion.div> Authenticating...</>
              ) : (
                <><ShieldCheck size={16} /> Sign In to OrganChain</>
              )}
            </motion.button>
          </form>

          {/* Credentials hint */}
          <p className="text-center text-xs mt-6" style={{ color: '#334155' }}>
            Demo passwords follow the pattern: <span style={{ color: '#475569' }}>[role]123</span>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
