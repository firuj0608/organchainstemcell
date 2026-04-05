import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useOutletContext } from 'react-router-dom'
import { Plus, Microscope, Thermometer, Droplets, Calendar, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { rankStemCellsForRecipient, getStemCellMatchQuality } from '../utils/matching'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'
import CompatibilityBar from '../components/UI/CompatibilityBar'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const CELL_TYPES = ['Hematopoietic Stem Cells (HSC)', 'Mesenchymal Stem Cells (MSC)', 'Induced Pluripotent (iPSC)', 'Neural Stem Cells (NSC)', 'Cardiac Stem Cells', 'Endothelial Progenitor Cells']

function daysUntilExpiry(dateStr) {
  return Math.floor((new Date(dateStr).getTime() - Date.now()) / 86400000)
}

function SampleForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({ donorName: '', cellType: CELL_TYPES[0], hlaType: '', bloodType: 'O+', expiryDate: '', location: '', temperature: '-196°C', volume: '', tncCount: '', viability: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.donorName.trim()) e.donorName = 'Donor name required'
    if (!form.hlaType.trim()) e.hlaType = 'HLA type required'
    if (!form.location.trim()) e.location = 'Facility required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit(form)
  }

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Donor Name *</label>
          <input className={inp} style={inpStyle} value={form.donorName} onChange={e => setForm(f => ({...f, donorName: e.target.value}))} placeholder="Full donor name" />
          {errors.donorName && <p className="text-red-400 text-xs mt-1">{errors.donorName}</p>}
        </div>
        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Cell Type *</label>
          <select className={inp} style={inpStyle} value={form.cellType} onChange={e => setForm(f => ({...f, cellType: e.target.value}))}>
            {CELL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">HLA Type *</label>
          <input className={inp} style={inpStyle} value={form.hlaType} onChange={e => setForm(f => ({...f, hlaType: e.target.value}))} placeholder="A1-A2-B8-B44-C2-C7" />
          {errors.hlaType && <p className="text-red-400 text-xs mt-1">{errors.hlaType}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Blood Type *</label>
          <select className={inp} style={inpStyle} value={form.bloodType} onChange={e => setForm(f => ({...f, bloodType: e.target.value}))}>
            {BLOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Expiry Date</label>
          <input className={inp} style={inpStyle} type="date" value={form.expiryDate} onChange={e => setForm(f => ({...f, expiryDate: e.target.value}))} />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Volume (mL)</label>
          <input className={inp} style={inpStyle} value={form.volume} onChange={e => setForm(f => ({...f, volume: e.target.value}))} placeholder="50mL" />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">TNC Count</label>
          <input className={inp} style={inpStyle} value={form.tncCount} onChange={e => setForm(f => ({...f, tncCount: e.target.value}))} placeholder="2.5×10⁸" />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Viability %</label>
          <input className={inp} style={inpStyle} value={form.viability} onChange={e => setForm(f => ({...f, viability: e.target.value}))} placeholder="97%" />
        </div>
        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Storage Facility *</label>
          <input className={inp} style={inpStyle} value={form.location} onChange={e => setForm(f => ({...f, location: e.target.value}))} placeholder="New York Cord Blood Bank" />
          {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2 rounded-lg text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
        <button type="submit" className="flex-1 py-2 rounded-lg text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg,#10b981,#06b6d4)' }}>Add Sample + Record on Blockchain</button>
      </div>
    </form>
  )
}

const statusGradients = {
  Active: 'linear-gradient(135deg,rgba(16,185,129,0.15),rgba(6,182,212,0.1))',
  'Expiring Soon': 'linear-gradient(135deg,rgba(234,179,8,0.2),rgba(249,115,22,0.15))',
  Expired: 'linear-gradient(135deg,rgba(239,68,68,0.1),rgba(100,116,139,0.1))',
}

export default function StemCellBank() {
  const { stemCells, addStemCell } = useApp()
  const { searchQuery } = useOutletContext() || {}
  const [showAdd, setShowAdd] = useState(false)
  const [statusFilter, setStatusFilter] = useState('All')
  const [hlaSearch, setHlaSearch] = useState('')
  const [hlaResults, setHlaResults] = useState(null)
  const [selected, setSelected] = useState(null)

  const filtered = stemCells.filter(s => {
    const q = (searchQuery || '').toLowerCase()
    const matchSearch = !q || s.donorName.toLowerCase().includes(q) || s.hlaType.toLowerCase().includes(q) || s.cellType.toLowerCase().includes(q)
    const matchStatus = statusFilter === 'All' || s.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleHlaSearch = () => {
    if (!hlaSearch.trim()) return
    const results = rankStemCellsForRecipient(hlaSearch.trim(), stemCells)
    setHlaResults(results)
  }

  const handleAdd = (data) => {
    addStemCell(data)
    setShowAdd(false)
  }

  const filterBtn = (active) => ({
    background: active ? 'rgba(16,185,129,0.15)' : '#1e293b',
    border: active ? '1px solid rgba(16,185,129,0.4)' : '1px solid #334155',
    color: active ? '#34d399' : '#64748b',
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {/* HLA Matching Tool */}
      <div className="p-4 rounded-2xl" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
        <div className="flex items-center gap-3">
          <Microscope size={18} className="text-emerald-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">HLA Compatibility Search</p>
            <p className="text-xs" style={{ color: '#64748b' }}>Enter recipient HLA type to find best-matched samples</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              value={hlaSearch}
              onChange={e => setHlaSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleHlaSearch()}
              placeholder="A1-A2-B8-B44-C2-C7"
              className="px-3 py-2 rounded-lg text-sm text-white outline-none w-52"
              style={{ background: '#0f172a', border: '1px solid #334155', fontFamily: 'monospace' }}
            />
            <button onClick={handleHlaSearch} className="px-4 py-2 rounded-lg text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg,#10b981,#06b6d4)' }}>
              Search
            </button>
            {hlaResults && (
              <button onClick={() => { setHlaResults(null); setHlaSearch('') }} className="px-3 py-2 rounded-lg text-sm" style={{ background: '#1e293b', border: '1px solid #334155', color: '#64748b' }}>
                Clear
              </button>
            )}
          </div>
        </div>

        <AnimatePresence>
          {hlaResults && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 space-y-2">
              <p className="text-xs font-medium" style={{ color: '#64748b' }}>Results for HLA: <span className="text-white font-mono">{hlaSearch}</span></p>
              {hlaResults.slice(0, 5).map((r, i) => {
                const quality = getStemCellMatchQuality(r.hlaScore)
                const qualityColors = { emerald: '#10b981', green: '#22c55e', cyan: '#06b6d4', yellow: '#f59e0b', orange: '#f97316', red: '#ef4444' }
                const color = qualityColors[quality.color] || '#64748b'
                return (
                  <div key={r.sample.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: `${color}20`, color }}>#{i + 1}</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{r.sample.donorName}</p>
                      <p className="text-xs font-mono" style={{ color: '#64748b' }}>{r.sample.hlaType}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold" style={{ color }}>{r.hlaScore}%</p>
                      <p className="text-xs" style={{ color }}>{quality.label}</p>
                    </div>
                    <div className="w-32"><CompatibilityBar score={r.hlaScore} showLabel={false} /></div>
                    <Badge label={r.sample.status} size="xs" />
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filters + Add */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {['All', 'Active', 'Expiring Soon', 'Expired'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={filterBtn(statusFilter === s)}>{s}</button>
          ))}
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg,#10b981,#06b6d4)' }}>
          <Plus size={16} /> Add Sample
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map((sample, i) => {
          const daysLeft = sample.expiryDate ? daysUntilExpiry(sample.expiryDate) : null
          return (
            <motion.div
              key={sample.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}
              onClick={() => setSelected(sample)}
              className="p-4 rounded-2xl cursor-pointer transition-shadow"
              style={{
                background: statusGradients[sample.status] || statusGradients.Active,
                border: '1px solid #334155',
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.2)' }}>
                  <Microscope size={18} className="text-emerald-400" />
                </div>
                <Badge label={sample.status} size="xs" />
              </div>

              <p className="text-sm font-semibold text-white leading-tight mb-1">{sample.donorName}</p>
              <p className="text-xs mb-2" style={{ color: '#64748b' }}>{sample.id}</p>

              <p className="text-xs mb-3" style={{ color: '#94a3b8', lineHeight: '1.4' }}>{sample.cellType}</p>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: '#64748b' }}>HLA Type</span>
                  <span className="font-mono text-white" style={{ fontSize: '10px' }}>{sample.hlaType.split('-').slice(0,4).join('-')}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: '#64748b' }}>Blood Type</span>
                  <span className="font-bold" style={{ color: '#f87171' }}>{sample.bloodType}</span>
                </div>
                {sample.viability && (
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: '#64748b' }}>Viability</span>
                    <span className="text-emerald-400 font-medium">{sample.viability}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: '#64748b' }}>Temp</span>
                  <span className="flex items-center gap-1" style={{ color: '#06b6d4' }}>
                    <Thermometer size={10} />{sample.temperature}
                  </span>
                </div>
              </div>

              {daysLeft !== null && daysLeft >= 0 && (
                <div className="mt-3 flex items-center gap-1.5 text-xs">
                  <Calendar size={11} style={{ color: daysLeft < 180 ? '#f59e0b' : '#475569' }} />
                  <span style={{ color: daysLeft < 180 ? '#f59e0b' : '#475569' }}>
                    {daysLeft > 0 ? `${daysLeft}d until expiry` : 'Expires today'}
                  </span>
                </div>
              )}
              {daysLeft !== null && daysLeft < 0 && (
                <div className="mt-3 flex items-center gap-1.5 text-xs">
                  <span style={{ color: '#ef4444' }}>Expired {Math.abs(daysLeft)} days ago</span>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 text-center rounded-2xl" style={{ border: '1px dashed #334155' }}>
          <Microscope size={32} className="mx-auto mb-2 opacity-30 text-slate-500" />
          <p className="text-sm" style={{ color: '#475569' }}>No stem cell samples found</p>
        </div>
      )}

      {/* Sample Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Stem Cell Sample Details">
        {selected && (
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.2)' }}>
                <Microscope size={22} className="text-emerald-400" />
              </div>
              <div>
                <p className="font-semibold text-white">{selected.donorName}</p>
                <p className="text-xs" style={{ color: '#64748b' }}>{selected.id}</p>
              </div>
              <div className="ml-auto"><Badge label={selected.status} /></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Cell Type', value: selected.cellType },
                { label: 'Blood Type', value: selected.bloodType },
                { label: 'HLA Type', value: selected.hlaType, mono: true },
                { label: 'Temperature', value: selected.temperature },
                { label: 'Volume', value: selected.volume },
                { label: 'TNC Count', value: selected.tncCount },
                { label: 'Viability', value: selected.viability },
                { label: 'Preserved', value: selected.preservationDate },
                { label: 'Expires', value: selected.expiryDate },
              ].filter(f => f.value).map(f => (
                <div key={f.label} className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                  <p className="text-xs mb-1" style={{ color: '#64748b' }}>{f.label}</p>
                  <p className={`text-sm font-medium text-white ${f.mono ? 'font-mono text-xs' : ''}`}>{f.value}</p>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
              <p className="text-xs mb-1" style={{ color: '#64748b' }}>Storage Facility</p>
              <p className="text-sm font-medium text-white">{selected.location}</p>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Stem Cell Sample" maxWidth="max-w-xl">
        <SampleForm onSubmit={handleAdd} onClose={() => setShowAdd(false)} />
      </Modal>
    </motion.div>
  )
}
