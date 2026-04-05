import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useOutletContext } from 'react-router-dom'
import { Plus, Search, Filter, Eye, Heart, MapPin, Calendar, Droplets } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'

const ALL_ORGANS = ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas', 'Intestines']
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

function DonorForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({
    name: '', age: '', bloodType: 'O+', organs: [], location: '',
    hlaType: '', medicalHistory: '', contactInfo: ''
  })
  const [errors, setErrors] = useState({})

  const toggle = (organ) => {
    setForm(f => ({
      ...f,
      organs: f.organs.includes(organ) ? f.organs.filter(o => o !== organ) : [...f.organs, organ]
    }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name required'
    if (!form.age || form.age < 1 || form.age > 120) e.age = 'Valid age required'
    if (!form.location.trim()) e.location = 'Location required'
    if (form.organs.length === 0) e.organs = 'Select at least one organ'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit({ ...form, age: parseInt(form.age) })
  }

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none transition-all"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155', color: '#e2e8f0' }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Full Name *</label>
          <input className={inp} style={inpStyle} value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="John Doe" />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Age *</label>
          <input className={inp} style={inpStyle} type="number" value={form.age} onChange={e => setForm(f => ({...f, age: e.target.value}))} placeholder="35" />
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
          <label className="text-xs text-slate-400 mb-1 block">Location *</label>
          <input className={inp} style={inpStyle} value={form.location} onChange={e => setForm(f => ({...f, location: e.target.value}))} placeholder="New York" />
          {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
        </div>
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-2 block">Organs to Donate *</label>
        <div className="flex flex-wrap gap-2">
          {ALL_ORGANS.map(organ => (
            <button key={organ} type="button" onClick={() => toggle(organ)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: form.organs.includes(organ) ? 'rgba(6,182,212,0.2)' : '#0f172a',
                border: form.organs.includes(organ) ? '1px solid #06b6d4' : '1px solid #334155',
                color: form.organs.includes(organ) ? '#22d3ee' : '#64748b',
              }}
            >{organ}</button>
          ))}
        </div>
        {errors.organs && <p className="text-red-400 text-xs mt-1">{errors.organs}</p>}
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">HLA Type</label>
        <input className={inp} style={inpStyle} value={form.hlaType} onChange={e => setForm(f => ({...f, hlaType: e.target.value}))} placeholder="A1-A2-B8-B44-C2-C7" />
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">Medical History</label>
        <textarea className={inp} style={{...inpStyle, resize: 'none'}} rows={2} value={form.medicalHistory} onChange={e => setForm(f => ({...f, medicalHistory: e.target.value}))} placeholder="Relevant medical information..." />
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">Contact Email</label>
        <input className={inp} style={inpStyle} value={form.contactInfo} onChange={e => setForm(f => ({...f, contactInfo: e.target.value}))} placeholder="email@example.com" />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="flex-1 py-2 rounded-lg text-sm font-medium transition-colors" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
        <button type="submit" className="flex-1 py-2 rounded-lg text-sm font-medium text-white transition-all" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>Register Donor + Add to Blockchain</button>
      </div>
    </form>
  )
}

function DonorDetail({ donor, onClose }) {
  if (!donor) return null
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
          {donor.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h4 className="font-semibold text-white text-lg">{donor.name}</h4>
          <p className="text-sm" style={{ color: '#64748b' }}>ID: {donor.id} · Age: {donor.age}</p>
        </div>
        <div className="ml-auto"><Badge label={donor.status} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Droplets, label: 'Blood Type', value: donor.bloodType, color: '#ef4444' },
          { icon: MapPin, label: 'Location', value: donor.location, color: '#06b6d4' },
          { icon: Calendar, label: 'Registered', value: donor.registrationDate, color: '#10b981' },
          { icon: Heart, label: 'HLA Type', value: donor.hlaType || 'Not specified', color: '#f59e0b' },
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
      <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
        <p className="text-xs font-medium text-slate-400 mb-2">Organs Available ({donor.organs?.length || 0})</p>
        <div className="flex flex-wrap gap-2">
          {(donor.organs || []).map(organ => (
            <span key={organ} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)', color: '#22d3ee' }}>
              {organ}
            </span>
          ))}
        </div>
      </div>
      {donor.medicalHistory && (
        <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          <p className="text-xs font-medium text-slate-400 mb-1">Medical History</p>
          <p className="text-sm text-white">{donor.medicalHistory}</p>
        </div>
      )}
    </div>
  )
}

export default function DonorRegistry() {
  const { donors, addDonor } = useApp()
  const { searchQuery } = useOutletContext() || {}
  const [showAdd, setShowAdd] = useState(false)
  const [selectedDonor, setSelectedDonor] = useState(null)
  const [statusFilter, setStatusFilter] = useState('All')
  const [bloodFilter, setBloodFilter] = useState('All')
  const [organFilter, setOrganFilter] = useState('All')

  const filtered = donors.filter(d => {
    const q = (searchQuery || '').toLowerCase()
    const matchSearch = !q || d.name.toLowerCase().includes(q) || d.bloodType.includes(q) || d.location.toLowerCase().includes(q)
    const matchStatus = statusFilter === 'All' || d.status === statusFilter
    const matchBlood = bloodFilter === 'All' || d.bloodType === bloodFilter
    const matchOrgan = organFilter === 'All' || (d.organs && d.organs.includes(organFilter))
    return matchSearch && matchStatus && matchBlood && matchOrgan
  })

  const handleAdd = (data) => {
    addDonor(data)
    setShowAdd(false)
  }

  const filterBtn = (active) => ({
    background: active ? 'rgba(6,182,212,0.15)' : '#1e293b',
    border: active ? '1px solid rgba(6,182,212,0.4)' : '1px solid #334155',
    color: active ? '#22d3ee' : '#64748b',
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          {['All', 'Active', 'Pending', 'Matched'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={filterBtn(statusFilter === s)}>{s}</button>
          ))}
          <div className="w-px h-5 mx-1" style={{ background: '#334155' }} />
          <select value={bloodFilter} onChange={e => setBloodFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs outline-none" style={filterBtn(bloodFilter !== 'All')}>
            <option value="All">All Blood Types</option>
            {BLOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={organFilter} onChange={e => setOrganFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs outline-none" style={filterBtn(organFilter !== 'All')}>
            <option value="All">All Organs</option>
            {ALL_ORGANS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
          <Plus size={16} /> Register Donor
        </button>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #334155' }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: '#1e293b' }}>
              {['Donor', 'Age', 'Blood Type', 'Organs', 'Location', 'Registered', 'Status', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((donor, i) => (
              <motion.tr
                key={donor.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="border-t transition-colors hover:bg-slate-800/30 cursor-pointer"
                style={{ borderColor: '#1e293b' }}
                onClick={() => setSelectedDonor(donor)}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg,#0f2744,#1e3a5f)' }}>
                      {donor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{donor.name}</p>
                      <p className="text-xs" style={{ color: '#475569' }}>{donor.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-slate-300">{donor.age}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-lg text-xs font-bold" style={{ background: 'rgba(239,68,68,0.15)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>{donor.bloodType}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {(donor.organs || []).slice(0, 3).map(o => (
                      <span key={o} className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'rgba(6,182,212,0.1)', color: '#94a3b8' }}>{o}</span>
                    ))}
                    {(donor.organs || []).length > 3 && <span className="text-xs" style={{ color: '#475569' }}>+{donor.organs.length - 3}</span>}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm" style={{ color: '#94a3b8' }}>{donor.location}</td>
                <td className="px-4 py-3 text-sm" style={{ color: '#64748b' }}>{donor.registrationDate}</td>
                <td className="px-4 py-3"><Badge label={donor.status} /></td>
                <td className="px-4 py-3">
                  <button className="p-1.5 rounded-lg transition-colors hover:bg-slate-700" style={{ color: '#64748b' }} onClick={e => { e.stopPropagation(); setSelectedDonor(donor) }}>
                    <Eye size={14} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center" style={{ color: '#475569' }}>
            <Users size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No donors found</p>
          </div>
        )}
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Register New Donor">
        <DonorForm onSubmit={handleAdd} onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!selectedDonor} onClose={() => setSelectedDonor(null)} title="Donor Details">
        <DonorDetail donor={selectedDonor} onClose={() => setSelectedDonor(null)} />
      </Modal>
    </motion.div>
  )
}
