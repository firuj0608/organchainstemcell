import { useState } from 'react'
import { motion } from 'framer-motion'
import { useOutletContext } from 'react-router-dom'
import { Plus, Eye, Clock, Building2, Droplets, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const ORGANS = ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas', 'Intestines']
const URGENCY_LEVELS = ['Critical', 'High', 'Medium', 'Low']

function daysSince(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  return Math.floor(diff / 86400000)
}

function RecipientForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({ name: '', age: '', bloodType: 'O+', neededOrgan: 'Heart', urgency: 'High', location: '', hlaType: '', diagnosis: '', hospital: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name required'
    if (!form.age || form.age < 1) e.age = 'Valid age required'
    if (!form.location.trim()) e.location = 'Location required'
    if (!form.diagnosis.trim()) e.diagnosis = 'Diagnosis required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit({ ...form, age: parseInt(form.age) })
  }

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Full Name *</label>
          <input className={inp} style={inpStyle} value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Jane Doe" />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Age *</label>
          <input className={inp} style={inpStyle} type="number" value={form.age} onChange={e => setForm(f => ({...f, age: e.target.value}))} placeholder="45" />
          {errors.age && <p className="text-red-400 text-xs mt-1">{errors.age}</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Blood Type *</label>
          <select className={inp} style={inpStyle} value={form.bloodType} onChange={e => setForm(f => ({...f, bloodType: e.target.value}))}>
            {BLOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Needed Organ *</label>
          <select className={inp} style={inpStyle} value={form.neededOrgan} onChange={e => setForm(f => ({...f, neededOrgan: e.target.value}))}>
            {ORGANS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Urgency Level *</label>
          <select className={inp} style={inpStyle} value={form.urgency} onChange={e => setForm(f => ({...f, urgency: e.target.value}))}>
            {URGENCY_LEVELS.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Location *</label>
          <input className={inp} style={inpStyle} value={form.location} onChange={e => setForm(f => ({...f, location: e.target.value}))} placeholder="Chicago" />
          {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
        </div>
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">Diagnosis *</label>
        <input className={inp} style={inpStyle} value={form.diagnosis} onChange={e => setForm(f => ({...f, diagnosis: e.target.value}))} placeholder="Primary diagnosis" />
        {errors.diagnosis && <p className="text-red-400 text-xs mt-1">{errors.diagnosis}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Hospital</label>
          <input className={inp} style={inpStyle} value={form.hospital} onChange={e => setForm(f => ({...f, hospital: e.target.value}))} placeholder="Hospital name" />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">HLA Type</label>
          <input className={inp} style={inpStyle} value={form.hlaType} onChange={e => setForm(f => ({...f, hlaType: e.target.value}))} placeholder="A1-A2-B8-B44-C2-C7" />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2 rounded-lg text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
        <button type="submit" className="flex-1 py-2 rounded-lg text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>Register + Add to Blockchain</button>
      </div>
    </form>
  )
}

function RecipientDetail({ recipient, onClose }) {
  if (!recipient) return null
  const urgencyColors = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }
  const urgColor = urgencyColors[recipient.urgency] || '#64748b'
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold" style={{ background: `linear-gradient(135deg,${urgColor}33,${urgColor}55)`, border: `2px solid ${urgColor}44` }}>
          {recipient.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h4 className="font-semibold text-white text-lg">{recipient.name}</h4>
          <p className="text-sm" style={{ color: '#64748b' }}>ID: {recipient.id} · Age: {recipient.age}</p>
        </div>
        <div className="ml-auto"><Badge label={recipient.urgency} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Droplets, label: 'Blood Type', value: recipient.bloodType, color: '#ef4444' },
          { icon: Building2, label: 'Needed Organ', value: recipient.neededOrgan, color: '#06b6d4' },
          { icon: MapPin, label: 'Location', value: recipient.location, color: '#10b981' },
          { icon: Clock, label: 'Waiting', value: `${daysSince(recipient.waitingSince)} days`, color: urgColor },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="p-3 rounded-xl flex items-center gap-3" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
              <Icon size={14} style={{ color }} />
            </div>
            <div>
              <p className="text-xs" style={{ color: '#64748b' }}>{label}</p>
              <p className="text-sm font-medium text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>
      {recipient.diagnosis && (
        <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <p className="text-xs font-medium text-slate-400 mb-1">Diagnosis</p>
          <p className="text-sm text-white">{recipient.diagnosis}</p>
        </div>
      )}
      {recipient.hospital && (
        <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <p className="text-xs font-medium text-slate-400 mb-1">Hospital</p>
          <p className="text-sm text-white">{recipient.hospital}</p>
        </div>
      )}
      {recipient.hlaType && (
        <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <p className="text-xs font-medium text-slate-400 mb-1">HLA Type</p>
          <p className="text-sm font-mono text-white">{recipient.hlaType}</p>
        </div>
      )}
    </div>
  )
}

export default function RecipientRegistry() {
  const { recipients, addRecipient } = useApp()
  const { searchQuery } = useOutletContext() || {}
  const [showAdd, setShowAdd] = useState(false)
  const [selected, setSelected] = useState(null)
  const [urgencyFilter, setUrgencyFilter] = useState('All')
  const [organFilter, setOrganFilter] = useState('All')

  const urgencyColors = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }

  const filtered = recipients.filter(r => {
    const q = (searchQuery || '').toLowerCase()
    const matchSearch = !q || r.name.toLowerCase().includes(q) || r.bloodType.includes(q) || r.neededOrgan.toLowerCase().includes(q)
    const matchUrgency = urgencyFilter === 'All' || r.urgency === urgencyFilter
    const matchOrgan = organFilter === 'All' || r.neededOrgan === organFilter
    return matchSearch && matchUrgency && matchOrgan
  })

  const sortedByUrgency = [...filtered].sort((a, b) => {
    const order = { Critical: 0, High: 1, Medium: 2, Low: 3 }
    return order[a.urgency] - order[b.urgency]
  })

  const handleAdd = (data) => {
    addRecipient(data)
    setShowAdd(false)
  }

  const filterBtn = (active) => ({
    background: active ? 'rgba(6,182,212,0.15)' : '#1e293b',
    border: active ? '1px solid rgba(6,182,212,0.4)' : '1px solid #334155',
    color: active ? '#22d3ee' : '#64748b',
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          {['All', ...URGENCY_LEVELS].map(u => (
            <button key={u} onClick={() => setUrgencyFilter(u)} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={filterBtn(urgencyFilter === u)}>{u}</button>
          ))}
          <div className="w-px h-5 mx-1" style={{ background: '#334155' }} />
          <select value={organFilter} onChange={e => setOrganFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs outline-none" style={filterBtn(organFilter !== 'All')}>
            <option value="All">All Organs</option>
            {ORGANS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
          <Plus size={16} /> Add Recipient
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #334155' }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: '#1e293b' }}>
              {['Recipient', 'Age', 'Blood Type', 'Needed Organ', 'Location', 'Waiting', 'Urgency', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedByUrgency.map((r, i) => {
              const urgColor = urgencyColors[r.urgency] || '#64748b'
              return (
                <motion.tr
                  key={r.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-t transition-colors hover:bg-slate-800/30 cursor-pointer"
                  style={{ borderColor: '#1e293b', borderLeft: r.urgency === 'Critical' ? `3px solid ${urgColor}` : '3px solid transparent' }}
                  onClick={() => setSelected(r)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: `${urgColor}20`, border: `1px solid ${urgColor}30` }}>
                        {r.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{r.name}</p>
                        <p className="text-xs" style={{ color: '#475569' }}>{r.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">{r.age}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-lg text-xs font-bold" style={{ background: 'rgba(239,68,68,0.15)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>{r.bloodType}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium" style={{ color: '#06b6d4' }}>{r.neededOrgan}</span>
                  </td>
                  <td className="px-4 py-3 text-sm" style={{ color: '#94a3b8' }}>{r.location}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} style={{ color: urgColor }} />
                      <span className="text-sm font-medium" style={{ color: urgColor }}>{daysSince(r.waitingSince)}d</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge label={r.urgency} /></td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 rounded-lg transition-colors hover:bg-slate-700" style={{ color: '#64748b' }} onClick={e => { e.stopPropagation(); setSelected(r) }}>
                      <Eye size={14} />
                    </button>
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
        {sortedByUrgency.length === 0 && (
          <div className="py-12 text-center" style={{ color: '#475569' }}>
            <p className="text-sm">No recipients found</p>
          </div>
        )}
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Register New Recipient">
        <RecipientForm onSubmit={handleAdd} onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Recipient Details">
        <RecipientDetail recipient={selected} onClose={() => setSelected(null)} />
      </Modal>
    </motion.div>
  )
}
