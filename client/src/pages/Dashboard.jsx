import { motion } from 'framer-motion'
import {
  Users, HeartPulse, Microscope, GitMerge, ShieldCheck,
  Activity, Heart, AlertTriangle, TrendingUp, Clock
} from 'lucide-react'
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Legend, AreaChart, Area
} from 'recharts'
import { useApp } from '../context/AppContext'
import StatCard from '../components/UI/StatCard'
import Badge from '../components/UI/Badge'

const COLORS = ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

const organData = [
  { name: 'Kidneys', value: 8 },
  { name: 'Liver', value: 6 },
  { name: 'Heart', value: 4 },
  { name: 'Lungs', value: 3 },
  { name: 'Pancreas', value: 2 },
]

const monthlyMatches = [
  { month: 'Aug', matches: 4, stemCell: 2 },
  { month: 'Sep', matches: 6, stemCell: 3 },
  { month: 'Oct', matches: 5, stemCell: 4 },
  { month: 'Nov', matches: 8, stemCell: 5 },
  { month: 'Dec', matches: 7, stemCell: 6 },
  { month: 'Jan', matches: 10, stemCell: 7 },
]

const bloodTypeData = [
  { type: 'O+', donors: 4, recipients: 4 },
  { type: 'O-', donors: 3, recipients: 2 },
  { type: 'A+', donors: 4, recipients: 3 },
  { type: 'A-', donors: 1, recipients: 1 },
  { type: 'B+', donors: 2, recipients: 2 },
  { type: 'B-', donors: 1, recipients: 1 },
  { type: 'AB+', donors: 2, recipients: 2 },
  { type: 'AB-', donors: 1, recipients: 1 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg p-3 text-xs" style={{ background: '#1e293b', border: '1px solid #334155' }}>
      <p className="text-white font-medium mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  )
}

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg p-2 text-xs" style={{ background: '#1e293b', border: '1px solid #334155' }}>
      <p style={{ color: payload[0].payload.fill || COLORS[0] }}>{payload[0].name}: {payload[0].value}</p>
    </div>
  )
}

export default function Dashboard() {
  const { donors, recipients, stemCells, chainBlocks, isChainValid, matchHistory } = useApp()

  const activedonors = donors.filter(d => d.status === 'Active').length
  const criticalRecipients = recipients.filter(r => r.urgency === 'Critical').length
  const activeStemCells = stemCells.filter(s => s.status === 'Active').length
  const chainValid = isChainValid()
  const totalMatches = matchHistory.length + 3 // including pre-existing

  const urgencyBreakdown = [
    { name: 'Critical', value: recipients.filter(r => r.urgency === 'Critical').length, color: '#ef4444' },
    { name: 'High', value: recipients.filter(r => r.urgency === 'High').length, color: '#f97316' },
    { name: 'Medium', value: recipients.filter(r => r.urgency === 'Medium').length, color: '#f59e0b' },
    { name: 'Low', value: recipients.filter(r => r.urgency === 'Low').length, color: '#10b981' },
  ]

  const recentBlocks = [...chainBlocks].reverse().slice(0, 6)

  const transactionTypeColors = {
    GENESIS: '#8b5cf6',
    DONOR_REGISTER: '#06b6d4',
    RECIPIENT_REGISTER: '#10b981',
    ORGAN_MATCH: '#f59e0b',
    STEM_CELL_ADD: '#ec4899',
    STEM_CELL_MATCH: '#14b8a6',
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard icon={Users} label="Total Donors" value={donors.length} sub={`${activedonors} Active`} color="#06b6d4" trend={12} index={0} />
        <StatCard icon={HeartPulse} label="Recipients Waiting" value={recipients.length} sub={`${criticalRecipients} Critical`} color="#ef4444" trend={8} index={1} />
        <StatCard icon={Microscope} label="Stem Cell Samples" value={stemCells.length} sub={`${activeStemCells} Active`} color="#10b981" trend={5} index={2} />
        <StatCard icon={GitMerge} label="Successful Matches" value={totalMatches} sub="All time" color="#f59e0b" trend={22} index={3} />
        <StatCard icon={ShieldCheck} label="Chain Integrity" value={chainValid ? '100%' : 'ERROR'} sub={`${chainBlocks.length} blocks`} color={chainValid ? '#10b981' : '#ef4444'} index={4} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-3 gap-4">
        {/* Monthly Matches */}
        <div className="col-span-2 rounded-2xl p-5" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Monthly Match Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyMatches} barGap={4}>
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} />
              <Bar dataKey="matches" name="Organ Matches" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="stemCell" name="Stem Cell Matches" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Urgency Breakdown */}
        <div className="rounded-2xl p-5" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Recipient Urgency</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={urgencyBreakdown} innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {urgencyBreakdown.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-2">
            {urgencyBreakdown.map(u => (
              <div key={u.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: u.color }} />
                <span className="text-xs" style={{ color: '#94a3b8' }}>{u.name}: <strong className="text-white">{u.value}</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-3 gap-4">
        {/* Blood Type Distribution */}
        <div className="rounded-2xl p-5" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Blood Type Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={bloodTypeData} layout="vertical" barGap={2}>
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="type" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="donors" name="Donors" fill="#06b6d4" radius={[0, 3, 3, 0]} />
              <Bar dataKey="recipients" name="Recipients" fill="#ef4444" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Organ Availability */}
        <div className="rounded-2xl p-5" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Organ Availability</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={organData} innerRadius={40} outerRadius={68} paddingAngle={2} dataKey="value">
                {organData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {organData.map((o, i) => (
              <div key={o.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-xs" style={{ color: '#94a3b8' }}>{o.name}</span>
                </div>
                <span className="text-xs font-medium text-white">{o.value} donors</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Blockchain Activity */}
        <div className="rounded-2xl p-5" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
            <Activity size={14} style={{ color: '#06b6d4' }} />
          </div>
          <div className="space-y-2.5">
            {recentBlocks.map(block => {
              const type = block.data?.type || 'GENESIS'
              const color = transactionTypeColors[type] || '#64748b'
              const label = type.replace(/_/g, ' ')
              return (
                <div key={block.index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{label}</p>
                    <p className="text-xs" style={{ color: '#475569' }}>Block #{block.index}</p>
                  </div>
                  <span className="text-xs font-mono" style={{ color: '#475569' }}>
                    {block.hash.slice(0, 8)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl p-5" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
        <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Register Donor', icon: Users, color: '#06b6d4', href: '/donors' },
            { label: 'Add Recipient', icon: HeartPulse, color: '#ef4444', href: '/recipients' },
            { label: 'Run Matching', icon: GitMerge, color: '#f59e0b', href: '/matching' },
            { label: 'Add Stem Cell', icon: Microscope, color: '#10b981', href: '/stemcells' },
          ].map(({ label, icon: Icon, color, href }) => (
            <a key={label} href={href} className="flex items-center gap-3 p-3 rounded-xl transition-all hover:opacity-80"
              style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <span className="text-sm font-medium" style={{ color }}>{label}</span>
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
