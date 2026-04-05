import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, sub, color = '#06b6d4', trend, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="rounded-2xl p-5 relative overflow-hidden"
      style={{
        background: 'rgba(30,41,59,0.8)',
        border: '1px solid #334155',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10" style={{ background: color, transform: 'translate(30%,-30%)' }} />
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm mb-1" style={{ color: '#64748b' }}>{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {sub && <p className="text-xs mt-1" style={{ color: '#475569' }}>{sub}</p>}
        </div>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ml-3" style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
          <Icon size={22} style={{ color }} />
        </div>
      </div>
      {trend !== undefined && (
        <div className="mt-3 flex items-center gap-1">
          <span className={`text-xs font-medium ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
          <span className="text-xs" style={{ color: '#475569' }}>vs last month</span>
        </div>
      )}
    </motion.div>
  )
}
