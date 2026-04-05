import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Truck, Thermometer, Clock, CheckCircle2, Circle, MapPin,
  AlertTriangle, Heart, Phone, Package, Zap, ShieldCheck,
  ChevronRight, Navigation, Activity, Hash, Plus, ArrowRight,
  Building2, Plane, Ambulance
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'
import StatCard from '../components/UI/StatCard'

// ─── constants ────────────────────────────────────────────────────────────────

const ORGANS = ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas', 'Intestines', 'Corneas']
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const TRANSPORT_MODES = ['Air Ambulance', 'Medical Helicopter', 'Ground Ambulance', 'Commercial Flight + Ground', 'Dedicated Medical Flight']
const COURIERS = ['MedAir Express', 'LifeFlight Network', 'AirMed International', 'Critical Care Transport', 'OrganJet Medical']

const STAGES = [
  { key: 'HARVESTED',    label: 'Organ Harvested',      icon: '🫀', color: '#8b5cf6', desc: 'Organ successfully harvested at donor facility' },
  { key: 'PRESERVED',    label: 'Preservation Started',  icon: '🧊', color: '#06b6d4', desc: 'Organ placed in preservation solution & container' },
  { key: 'DISPATCHED',   label: 'Transport Dispatched',  icon: '🚀', color: '#3b82f6', desc: 'Courier departed donor hospital with organ' },
  { key: 'IN_TRANSIT',   label: 'In Transit',            icon: '✈️', color: '#f59e0b', desc: 'Organ en route to recipient hospital' },
  { key: 'ARRIVED',      label: 'Arrived at Destination', icon: '🏥', color: '#06b6d4', desc: 'Organ arrived at recipient facility' },
  { key: 'VERIFIED',     label: 'Quality Verified',       icon: '✅', color: '#10b981', desc: 'Final viability and quality check passed' },
  { key: 'DELIVERED',    label: 'Transplant Ready',       icon: '💚', color: '#10b981', desc: 'Organ handed to surgical team — ready for transplant' },
]

const STAGE_INDEX = Object.fromEntries(STAGES.map((s, i) => [s.key, i]))

// ─── initial mock shipments ───────────────────────────────────────────────────

const INITIAL_SHIPMENTS = [
  {
    id: 'SH001', organType: 'Heart', bloodType: 'O+', donorName: 'James Harrison',
    donorHospital: 'Mount Sinai Medical Center', donorCity: 'New York, NY',
    recipientName: 'Patricia Adams', recipientHospital: 'Johns Hopkins Hospital',
    recipientCity: 'Baltimore, MD', matchId: 'M001', priority: 'Critical',
    currentStageKey: 'IN_TRANSIT', temperature: '-4°C', viabilityHours: 4,
    elapsedHours: 2.5, distance: '185 mi', transport: 'Air Ambulance',
    courier: 'MedAir Express', courierContact: '+1-555-0182',
    currentLocation: 'Airspace — JFK to BWI', eta: '1h 30m',
    startedAt: '2026-03-29T08:00:00Z',
    notes: 'Critical priority. Handle with extreme care. Ischemia time must not exceed 4 hours.',
    steps: [
      { stageKey: 'HARVESTED',  done: true,  ts: '2026-03-29T08:00:00Z', location: 'Mount Sinai, New York',    txHash: '0x3a1f...b7c2' },
      { stageKey: 'PRESERVED',  done: true,  ts: '2026-03-29T08:20:00Z', location: 'Mount Sinai, New York',    txHash: '0x9d4e...1a3f' },
      { stageKey: 'DISPATCHED', done: true,  ts: '2026-03-29T09:10:00Z', location: 'JFK Airport, New York',    txHash: '0xc7b2...8e91' },
      { stageKey: 'IN_TRANSIT', done: true,  ts: '2026-03-29T09:45:00Z', location: 'Airspace — JFK to BWI',    txHash: '0xf3a8...5d14' },
      { stageKey: 'ARRIVED',    done: false, ts: null,                    location: 'BWI Airport, Baltimore',   txHash: null },
      { stageKey: 'VERIFIED',   done: false, ts: null,                    location: 'Johns Hopkins Hospital',   txHash: null },
      { stageKey: 'DELIVERED',  done: false, ts: null,                    location: 'Johns Hopkins Hospital',   txHash: null },
    ],
  },
  {
    id: 'SH002', organType: 'Liver', bloodType: 'A+', donorName: 'Maria Santos',
    donorHospital: 'UCLA Medical Center', donorCity: 'Los Angeles, CA',
    recipientName: 'George Thompson', recipientHospital: 'Northwestern Memorial',
    recipientCity: 'Chicago, IL', matchId: 'M002', priority: 'High',
    currentStageKey: 'VERIFIED', temperature: '2°C', viabilityHours: 12,
    elapsedHours: 9, distance: '1,745 mi', transport: 'Commercial Flight + Ground',
    courier: 'LifeFlight Network', courierContact: '+1-555-0247',
    currentLocation: 'Northwestern Memorial Hospital', eta: '30m',
    startedAt: '2026-03-29T00:00:00Z',
    notes: 'Liver for acute hepatocellular carcinoma patient. Secondary transport team on standby.',
    steps: [
      { stageKey: 'HARVESTED',  done: true,  ts: '2026-03-29T00:00:00Z', location: 'UCLA Medical Center',        txHash: '0x1b2c...a4d5' },
      { stageKey: 'PRESERVED',  done: true,  ts: '2026-03-29T00:30:00Z', location: 'UCLA Medical Center',        txHash: '0x4e7f...3c12' },
      { stageKey: 'DISPATCHED', done: true,  ts: '2026-03-29T01:15:00Z', location: 'LAX Airport',                txHash: '0x8a3d...7e45' },
      { stageKey: 'IN_TRANSIT', done: true,  ts: '2026-03-29T02:00:00Z', location: 'Airspace — LAX to ORD',      txHash: '0xd2b1...9f63' },
      { stageKey: 'ARRIVED',    done: true,  ts: '2026-03-29T07:30:00Z', location: "O'Hare Int'l, Chicago",      txHash: '0xe5c4...2a87' },
      { stageKey: 'VERIFIED',   done: true,  ts: '2026-03-29T08:50:00Z', location: 'Northwestern Memorial',      txHash: '0x6f19...b3c0' },
      { stageKey: 'DELIVERED',  done: false, ts: null,                    location: 'Northwestern Memorial',      txHash: null },
    ],
  },
  {
    id: 'SH003', organType: 'Kidneys', bloodType: 'B+', donorName: 'Robert Chen',
    donorHospital: 'Northwestern Memorial', donorCity: 'Chicago, IL',
    recipientName: 'Helen Clark', recipientHospital: 'Cedars-Sinai Medical',
    recipientCity: 'Los Angeles, CA', matchId: 'M003', priority: 'High',
    currentStageKey: 'DELIVERED', temperature: '4°C', viabilityHours: 24,
    elapsedHours: 18, distance: '1,745 mi', transport: 'Dedicated Medical Flight',
    courier: 'AirMed International', courierContact: '+1-555-0319',
    currentLocation: 'Cedars-Sinai Medical Center', eta: 'Delivered',
    startedAt: '2026-03-28T12:00:00Z',
    notes: 'Kidney pair for end-stage renal disease. Both kidneys delivered successfully.',
    steps: [
      { stageKey: 'HARVESTED',  done: true, ts: '2026-03-28T12:00:00Z', location: 'Northwestern Memorial',       txHash: '0x2c3d...e5f6' },
      { stageKey: 'PRESERVED',  done: true, ts: '2026-03-28T12:25:00Z', location: 'Northwestern Memorial',       txHash: '0x7g8h...i9j0' },
      { stageKey: 'DISPATCHED', done: true, ts: '2026-03-28T13:00:00Z', location: "O'Hare Int'l, Chicago",       txHash: '0xk1l2...m3n4' },
      { stageKey: 'IN_TRANSIT', done: true, ts: '2026-03-28T14:00:00Z', location: 'Airspace — ORD to LAX',       txHash: '0xo5p6...q7r8' },
      { stageKey: 'ARRIVED',    done: true, ts: '2026-03-28T19:30:00Z', location: 'LAX Airport',                 txHash: '0xs9t0...u1v2' },
      { stageKey: 'VERIFIED',   done: true, ts: '2026-03-28T20:45:00Z', location: 'Cedars-Sinai Medical',        txHash: '0xw3x4...y5z6' },
      { stageKey: 'DELIVERED',  done: true, ts: '2026-03-28T21:15:00Z', location: 'Cedars-Sinai Surgical Suite', txHash: '0xa1b2...c3d4' },
    ],
  },
  {
    id: 'SH004', organType: 'Lungs', bloodType: 'AB+', donorName: 'Emily Johnson',
    donorHospital: 'Houston Methodist', donorCity: 'Houston, TX',
    recipientName: 'Frank Robinson', recipientHospital: 'Mayo Clinic',
    recipientCity: 'Rochester, MN', matchId: 'M004', priority: 'Critical',
    currentStageKey: 'DISPATCHED', temperature: '-2°C', viabilityHours: 6,
    elapsedHours: 0.8, distance: '1,120 mi', transport: 'Medical Helicopter',
    courier: 'Critical Care Transport', courierContact: '+1-555-0461',
    currentLocation: 'Houston, TX — Departing',
    eta: '3h 15m',
    startedAt: '2026-03-29T10:30:00Z',
    notes: 'Bilateral lung transplant. Ischemia clock started. Time is critical.',
    steps: [
      { stageKey: 'HARVESTED',  done: true,  ts: '2026-03-29T10:30:00Z', location: 'Houston Methodist',          txHash: '0xe7f8...g9h0' },
      { stageKey: 'PRESERVED',  done: true,  ts: '2026-03-29T10:50:00Z', location: 'Houston Methodist',          txHash: '0xi1j2...k3l4' },
      { stageKey: 'DISPATCHED', done: true,  ts: '2026-03-29T11:20:00Z', location: 'Houston, TX',                txHash: '0xm5n6...o7p8' },
      { stageKey: 'IN_TRANSIT', done: false, ts: null,                    location: 'Airspace — IAH to MSP',      txHash: null },
      { stageKey: 'ARRIVED',    done: false, ts: null,                    location: 'MSP Airport, Minneapolis',   txHash: null },
      { stageKey: 'VERIFIED',   done: false, ts: null,                    location: 'Mayo Clinic',                txHash: null },
      { stageKey: 'DELIVERED',  done: false, ts: null,                    location: 'Mayo Clinic',                txHash: null },
    ],
  },
]

// ─── helpers ──────────────────────────────────────────────────────────────────

function viabilityColor(pct) {
  if (pct > 60) return '#10b981'
  if (pct > 30) return '#f59e0b'
  return '#ef4444'
}

function ViabilityRing({ hours, elapsed }) {
  const pct = Math.max(0, Math.min(100, ((hours - elapsed) / hours) * 100))
  const color = viabilityColor(pct)
  const r = 28, circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <svg width="80" height="80" className="rotate-[-90deg]">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#1e293b" strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm font-bold leading-none" style={{ color }}>{Math.round(pct)}%</span>
        <span className="text-xs mt-0.5" style={{ color: '#475569' }}>viable</span>
      </div>
    </div>
  )
}

function TempBadge({ temp }) {
  const val = parseFloat(temp)
  const isGood = val >= -5 && val <= 6
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: isGood ? 'rgba(6,182,212,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${isGood ? 'rgba(6,182,212,0.25)' : 'rgba(239,68,68,0.3)'}` }}>
      <Thermometer size={13} style={{ color: isGood ? '#06b6d4' : '#ef4444' }} />
      <span className="text-xs font-semibold" style={{ color: isGood ? '#22d3ee' : '#f87171' }}>{temp}</span>
    </div>
  )
}

function ShipmentTimeline({ shipment }) {
  const currentIdx = STAGE_INDEX[shipment.currentStageKey] ?? 0
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-6 bottom-6 w-px" style={{ background: 'linear-gradient(180deg,#334155,#1e293b)' }} />

      <div className="space-y-1">
        {STAGES.map((stage, i) => {
          const step = shipment.steps.find(s => s.stageKey === stage.key)
          const done = step?.done ?? false
          const isCurrent = stage.key === shipment.currentStageKey
          const isPending = !done && !isCurrent

          return (
            <motion.div
              key={stage.key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex gap-4 relative z-10"
            >
              {/* Node */}
              <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-base"
                style={{
                  background: done ? `${stage.color}20` : isCurrent ? `${stage.color}15` : '#0f172a',
                  border: `2px solid ${done ? stage.color : isCurrent ? stage.color : '#1e293b'}`,
                  boxShadow: isCurrent ? `0 0 12px ${stage.color}50` : 'none',
                }}>
                {done
                  ? <CheckCircle2 size={16} style={{ color: stage.color }} />
                  : isCurrent
                    ? <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        <Activity size={14} style={{ color: stage.color }} />
                      </motion.div>
                    : <Circle size={14} style={{ color: '#334155' }} />
                }
              </div>

              {/* Content */}
              <div className={`flex-1 pb-4 ${i === STAGES.length - 1 ? 'pb-0' : ''}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold" style={{ color: done ? '#e2e8f0' : isCurrent ? stage.color : '#475569' }}>
                      {stage.label}
                      {isCurrent && (
                        <span className="ml-2 text-xs px-2 py-0.5 rounded-full animate-pulse" style={{ background: `${stage.color}20`, color: stage.color }}>
                          LIVE
                        </span>
                      )}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{stage.desc}</p>
                    {step?.location && (
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin size={10} style={{ color: '#475569' }} />
                        <span className="text-xs" style={{ color: '#64748b' }}>{step.location}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    {step?.ts && (
                      <p className="text-xs" style={{ color: '#475569' }}>
                        {new Date(step.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    )}
                    {step?.txHash && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono mt-1 px-1.5 py-0.5 rounded" style={{ background: 'rgba(6,182,212,0.08)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.15)' }}>
                        <Hash size={9} />{step.txHash}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

function NewShipmentForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({
    organType: 'Heart', bloodType: 'O+',
    donorName: '', donorHospital: '', donorCity: '',
    recipientName: '', recipientHospital: '', recipientCity: '',
    priority: 'Critical', transport: TRANSPORT_MODES[0], courier: COURIERS[0],
    courierContact: '', temperature: '-4°C', viabilityHours: 4,
    distance: '', notes: '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.donorName.trim()) e.donorName = 'Required'
    if (!form.donorHospital.trim()) e.donorHospital = 'Required'
    if (!form.recipientName.trim()) e.recipientName = 'Required'
    if (!form.recipientHospital.trim()) e.recipientHospital = 'Required'
    if (!form.courierContact.trim()) e.courierContact = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none focus:ring-1 focus:ring-cyan-500"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }

  const priorityColors = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }

  return (
    <form onSubmit={e => { e.preventDefault(); if (validate()) onSubmit(form) }} className="p-6 space-y-5 overflow-y-auto" style={{ maxHeight: '75vh' }}>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Organ Type *</label>
          <select className={inp} style={inpStyle} value={form.organType} onChange={e => setForm(f => ({ ...f, organType: e.target.value }))}>
            {ORGANS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Blood Type *</label>
          <select className={inp} style={inpStyle} value={form.bloodType} onChange={e => setForm(f => ({ ...f, bloodType: e.target.value }))}>
            {BLOOD_TYPES.map(b => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Priority</label>
          <div className="flex gap-1.5 flex-wrap">
            {['Critical', 'High', 'Medium', 'Low'].map(p => (
              <button key={p} type="button" onClick={() => setForm(f => ({ ...f, priority: p }))}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{ background: form.priority === p ? `${priorityColors[p]}20` : '#0f172a', border: `1px solid ${form.priority === p ? priorityColors[p] : '#1e293b'}`, color: form.priority === p ? priorityColors[p] : '#475569' }}>
                {p}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Viability Window (hours)</label>
          <input className={inp} style={inpStyle} type="number" min="1" max="72" value={form.viabilityHours} onChange={e => setForm(f => ({ ...f, viabilityHours: Number(e.target.value) }))} />
        </div>
      </div>

      <div className="h-px" style={{ background: '#1e293b' }} />
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Donor Details</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Donor Name *</label>
          <input className={inp} style={inpStyle} value={form.donorName} onChange={e => setForm(f => ({ ...f, donorName: e.target.value }))} placeholder="Full name" />
          {errors.donorName && <p className="text-red-400 text-xs mt-1">{errors.donorName}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Donor Hospital *</label>
          <input className={inp} style={inpStyle} value={form.donorHospital} onChange={e => setForm(f => ({ ...f, donorHospital: e.target.value }))} placeholder="Hospital name" />
          {errors.donorHospital && <p className="text-red-400 text-xs mt-1">{errors.donorHospital}</p>}
        </div>
        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Donor City</label>
          <input className={inp} style={inpStyle} value={form.donorCity} onChange={e => setForm(f => ({ ...f, donorCity: e.target.value }))} placeholder="New York, NY" />
        </div>
      </div>

      <div className="h-px" style={{ background: '#1e293b' }} />
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recipient Details</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Recipient Name *</label>
          <input className={inp} style={inpStyle} value={form.recipientName} onChange={e => setForm(f => ({ ...f, recipientName: e.target.value }))} placeholder="Full name" />
          {errors.recipientName && <p className="text-red-400 text-xs mt-1">{errors.recipientName}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Recipient Hospital *</label>
          <input className={inp} style={inpStyle} value={form.recipientHospital} onChange={e => setForm(f => ({ ...f, recipientHospital: e.target.value }))} placeholder="Hospital name" />
          {errors.recipientHospital && <p className="text-red-400 text-xs mt-1">{errors.recipientHospital}</p>}
        </div>
        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Recipient City</label>
          <input className={inp} style={inpStyle} value={form.recipientCity} onChange={e => setForm(f => ({ ...f, recipientCity: e.target.value }))} placeholder="Baltimore, MD" />
        </div>
      </div>

      <div className="h-px" style={{ background: '#1e293b' }} />
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Transport Details</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Transport Mode</label>
          <select className={inp} style={inpStyle} value={form.transport} onChange={e => setForm(f => ({ ...f, transport: e.target.value }))}>
            {TRANSPORT_MODES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Courier Service</label>
          <select className={inp} style={inpStyle} value={form.courier} onChange={e => setForm(f => ({ ...f, courier: e.target.value }))}>
            {COURIERS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Courier Contact *</label>
          <input className={inp} style={inpStyle} value={form.courierContact} onChange={e => setForm(f => ({ ...f, courierContact: e.target.value }))} placeholder="+1-555-0000" />
          {errors.courierContact && <p className="text-red-400 text-xs mt-1">{errors.courierContact}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Distance</label>
          <input className={inp} style={inpStyle} value={form.distance} onChange={e => setForm(f => ({ ...f, distance: e.target.value }))} placeholder="185 mi" />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Storage Temp</label>
          <input className={inp} style={inpStyle} value={form.temperature} onChange={e => setForm(f => ({ ...f, temperature: e.target.value }))} placeholder="-4°C" />
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-400 mb-1 block">Special Notes</label>
        <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={2} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Critical handling instructions..." />
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.07)', border: '1px solid rgba(6,182,212,0.2)' }}>
        <ShieldCheck size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs" style={{ color: '#94a3b8' }}>
          Creating this shipment will mine an <strong style={{ color: '#22d3ee' }}>ORGAN_SHIPMENT_INITIATED</strong> block on the OrganChain blockchain, followed by an <strong style={{ color: '#22d3ee' }}>ORGAN_HARVESTED</strong> block to start the supply chain.
        </p>
      </div>

      <div className="flex gap-3 pt-1">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
        <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
          <Truck size={14} /> Initiate Shipment + Mine Block
        </button>
      </div>
    </form>
  )
}

// ─── main component ────────────────────────────────────────────────────────────

export default function OrganSupplyChain() {
  const { blockchain, refreshChain, showToast } = useApp()
  const [shipments, setShipments] = useState(INITIAL_SHIPMENTS)
  const [selected, setSelected] = useState(INITIAL_SHIPMENTS[0])
  const [statusFilter, setStatusFilter] = useState('All')
  const [showNew, setShowNew] = useState(false)
  const [advancing, setAdvancing] = useState(false)

  // Keep selected in sync after updates
  useEffect(() => {
    if (selected) {
      const fresh = shipments.find(s => s.id === selected.id)
      if (fresh) setSelected(fresh)
    }
  }, [shipments])

  const filtered = useMemo(() => shipments.filter(s => {
    if (statusFilter === 'All') return true
    if (statusFilter === 'Active') return s.currentStageKey !== 'DELIVERED'
    if (statusFilter === 'Delivered') return s.currentStageKey === 'DELIVERED'
    if (statusFilter === 'Critical') return s.priority === 'Critical'
    return true
  }), [shipments, statusFilter])

  const stats = useMemo(() => ({
    active: shipments.filter(s => s.currentStageKey !== 'DELIVERED').length,
    delivered: shipments.filter(s => s.currentStageKey === 'DELIVERED').length,
    critical: shipments.filter(s => s.priority === 'Critical').length,
    total: shipments.length,
  }), [shipments])

  const handleAdvanceStage = () => {
    if (!selected) return
    const currentIdx = STAGE_INDEX[selected.currentStageKey]
    if (currentIdx >= STAGES.length - 1) return
    const nextStage = STAGES[currentIdx + 1]
    const now = new Date().toISOString()
    const txHash = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`

    setAdvancing(true)
    setTimeout(() => {
      setShipments(prev => prev.map(s => {
        if (s.id !== selected.id) return s
        return {
          ...s,
          currentStageKey: nextStage.key,
          elapsedHours: s.elapsedHours + 0.5,
          steps: s.steps.map(step =>
            step.stageKey === nextStage.key
              ? { ...step, done: true, ts: now, txHash }
              : step
          ),
        }
      }))
      blockchain.addBlock({
        type: `ORGAN_${nextStage.key}`,
        shipmentId: selected.id,
        organType: selected.organType,
        stage: nextStage.key,
        stageLabel: nextStage.label,
        location: selected.steps.find(s => s.stageKey === nextStage.key)?.location || selected.currentLocation,
        donorName: selected.donorName,
        recipientName: selected.recipientName,
        courier: selected.courier,
        timestamp: now,
        txHash,
      })
      refreshChain()
      showToast(`Stage updated: ${nextStage.label} — Block mined on OrganChain`)
      setAdvancing(false)
    }, 600)
  }

  const handleNewShipment = (form) => {
    const id = `SH${String(shipments.length + 1).padStart(3, '0')}`
    const now = new Date().toISOString()
    const txHash1 = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`
    const txHash2 = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`

    const newShipment = {
      id, ...form,
      currentStageKey: 'HARVESTED',
      elapsedHours: 0,
      currentLocation: `${form.donorCity || form.donorHospital}`,
      eta: `~${Math.ceil(form.viabilityHours * 0.6)}h`,
      startedAt: now,
      steps: STAGES.map((stage, i) => ({
        stageKey: stage.key,
        done: i === 0,
        ts: i === 0 ? now : null,
        location: i === 0 ? form.donorHospital : i >= STAGES.length - 2 ? form.recipientHospital : null,
        txHash: i === 0 ? txHash1 : null,
      })),
    }

    setShipments(prev => [newShipment, ...prev])
    blockchain.addBlock({
      type: 'ORGAN_SHIPMENT_INITIATED',
      shipmentId: id,
      organType: form.organType,
      bloodType: form.bloodType,
      donorName: form.donorName,
      donorHospital: form.donorHospital,
      recipientName: form.recipientName,
      recipientHospital: form.recipientHospital,
      priority: form.priority,
      courier: form.courier,
      timestamp: now,
    })
    blockchain.addBlock({
      type: 'ORGAN_HARVESTED',
      shipmentId: id,
      organType: form.organType,
      location: form.donorHospital,
      txHash: txHash2,
      timestamp: now,
    })
    refreshChain()
    showToast(`Shipment ${id} initiated — 2 blocks mined on OrganChain`)
    setShowNew(false)
    setSelected(newShipment)
  }

  const currentStageIdx = selected ? STAGE_INDEX[selected.currentStageKey] ?? 0 : 0
  const canAdvance = selected && currentStageIdx < STAGES.length - 1

  const priorityColor = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }
  const filterBtnStyle = (active, color = '#06b6d4') => ({
    background: active ? `${color}20` : '#1e293b',
    border: active ? `1px solid ${color}50` : '1px solid #334155',
    color: active ? color : '#64748b',
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Truck}         label="Active Shipments"  value={stats.active}     sub="In progress"       color="#06b6d4" index={0} />
        <StatCard icon={CheckCircle2}  label="Delivered"         value={stats.delivered}  sub="Successfully"      color="#10b981" index={1} />
        <StatCard icon={AlertTriangle} label="Critical Priority" value={stats.critical}   sub="Urgent transport"  color="#ef4444" index={2} />
        <StatCard icon={Package}       label="Total Shipments"   value={stats.total}      sub="All time"          color="#8b5cf6" index={3} />
      </div>

      {/* Main content */}
      <div className="flex gap-4" style={{ minHeight: '70vh' }}>

        {/* ── Left: shipment list ── */}
        <div className="w-80 flex-shrink-0 flex flex-col gap-3">
          {/* Filters + new */}
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { label: 'All', color: '#06b6d4' },
              { label: 'Active', color: '#10b981' },
              { label: 'Critical', color: '#ef4444' },
              { label: 'Delivered', color: '#475569' },
            ].map(({ label, color }) => (
              <button key={label} onClick={() => setStatusFilter(label)}
                className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
                style={filterBtnStyle(statusFilter === label, color)}>
                {label}
              </button>
            ))}
            <button onClick={() => setShowNew(true)}
              className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
              style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
              <Plus size={12} /> New
            </button>
          </div>

          {/* Shipment cards */}
          <div className="space-y-2 overflow-y-auto pr-1" style={{ maxHeight: 'calc(100vh - 280px)' }}>
            {filtered.map(sh => {
              const isSelected = selected?.id === sh.id
              const pColor = priorityColor[sh.priority] || '#64748b'
              const stageInfo = STAGES.find(s => s.key === sh.currentStageKey)
              const isDelivered = sh.currentStageKey === 'DELIVERED'

              return (
                <motion.div key={sh.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                  onClick={() => setSelected(sh)}
                  className="p-3 rounded-xl cursor-pointer transition-all"
                  style={{
                    background: isSelected ? 'rgba(6,182,212,0.08)' : 'rgba(30,41,59,0.7)',
                    border: isSelected ? '1px solid rgba(6,182,212,0.3)' : '1px solid #334155',
                    borderLeft: `3px solid ${pColor}`,
                  }}>

                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{sh.organType}</span>
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171' }}>{sh.bloodType}</span>
                      </div>
                      <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{sh.id}</p>
                    </div>
                    <Badge label={sh.priority} size="xs" />
                  </div>

                  <div className="text-xs space-y-1" style={{ color: '#64748b' }}>
                    <div className="flex items-center gap-1.5">
                      <Building2 size={10} />
                      <span className="truncate">{sh.donorHospital}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ArrowRight size={10} style={{ color: '#334155' }} />
                      <span className="truncate">{sh.recipientHospital}</span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: isDelivered ? '#10b981' : stageInfo?.color || '#475569' }} />
                      <span className="text-xs font-medium" style={{ color: isDelivered ? '#34d399' : stageInfo?.color || '#64748b' }}>
                        {stageInfo?.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs" style={{ color: '#475569' }}>
                      <Clock size={10} />
                      <span>{sh.eta}</span>
                    </div>
                  </div>

                  {/* Mini progress bar */}
                  <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: '#1e293b' }}>
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${((STAGE_INDEX[sh.currentStageKey] + 1) / STAGES.length) * 100}%`, background: isDelivered ? '#10b981' : `linear-gradient(90deg,#06b6d4,${stageInfo?.color || '#06b6d4'})` }} />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* ── Right: detail panel ── */}
        <div className="flex-1 min-w-0">
          {!selected ? (
            <div className="h-full flex flex-col items-center justify-center" style={{ color: '#334155' }}>
              <Truck size={48} className="mb-4 opacity-40" />
              <p className="text-lg font-medium" style={{ color: '#475569' }}>Select a shipment to track</p>
            </div>
          ) : (
            <div className="space-y-4">

              {/* Header card */}
              <div className="p-5 rounded-2xl" style={{ background: 'rgba(30,41,59,0.9)', border: '1px solid #334155' }}>
                <div className="flex items-start gap-5">
                  <ViabilityRing hours={selected.viabilityHours} elapsed={selected.elapsedHours} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h2 className="text-2xl font-bold text-white">{selected.organType} Transport</h2>
                      <Badge label={selected.priority} />
                      <span className="text-sm font-mono px-2 py-0.5 rounded" style={{ background: '#0f172a', color: '#64748b', border: '1px solid #1e293b' }}>{selected.id}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs mb-3">
                      <div className="flex items-center gap-2">
                        <Building2 size={11} style={{ color: '#475569' }} />
                        <span style={{ color: '#64748b' }}>From:</span>
                        <span className="text-white font-medium truncate">{selected.donorHospital}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 size={11} style={{ color: '#10b981' }} />
                        <span style={{ color: '#64748b' }}>To:</span>
                        <span className="text-white font-medium truncate">{selected.recipientHospital}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation size={11} style={{ color: '#475569' }} />
                        <span style={{ color: '#64748b' }}>Location:</span>
                        <span className="text-white truncate">{selected.currentLocation}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Truck size={11} style={{ color: '#475569' }} />
                        <span style={{ color: '#64748b' }}>Courier:</span>
                        <span className="text-white truncate">{selected.courier}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                      <TempBadge temp={selected.temperature} />
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs" style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
                        <Plane size={12} style={{ color: '#a78bfa' }} />
                        <span style={{ color: '#a78bfa' }}>{selected.transport}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs" style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
                        <Clock size={12} style={{ color: '#22d3ee' }} />
                        <span style={{ color: '#22d3ee' }}>ETA: {selected.eta}</span>
                      </div>
                      <a href={`tel:${selected.courierContact}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all hover:opacity-80" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                        <Phone size={12} style={{ color: '#34d399' }} />
                        <span style={{ color: '#34d399' }}>{selected.courierContact}</span>
                      </a>
                    </div>
                  </div>

                  {/* Advance stage button */}
                  {canAdvance && (
                    <button onClick={handleAdvanceStage} disabled={advancing}
                      className="flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2 transition-all disabled:opacity-60"
                      style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)', boxShadow: '0 0 20px rgba(6,182,212,0.3)' }}>
                      {advancing
                        ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8 }}><Zap size={14} /></motion.div>
                        : <Zap size={14} />}
                      {advancing ? 'Mining...' : 'Advance Stage'}
                    </button>
                  )}
                  {!canAdvance && selected.currentStageKey === 'DELIVERED' && (
                    <div className="flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2" style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#34d399' }}>
                      <CheckCircle2 size={14} /> Delivered
                    </div>
                  )}
                </div>

                {selected.notes && (
                  <div className="mt-4 flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.2)' }}>
                    <AlertTriangle size={13} style={{ color: '#f59e0b', flexShrink: 0, marginTop: 1 }} />
                    <p className="text-xs" style={{ color: '#94a3b8' }}>{selected.notes}</p>
                  </div>
                )}
              </div>

              {/* Route visualization */}
              <div className="p-4 rounded-2xl" style={{ background: 'rgba(30,41,59,0.7)', border: '1px solid #334155' }}>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Transport Route</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 rounded-xl text-center" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                    <Building2 size={16} className="mx-auto mb-1 text-cyan-400" />
                    <p className="text-xs font-semibold text-white">{selected.donorHospital}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{selected.donorCity}</p>
                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{selected.donorName}</p>
                  </div>

                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                          className="w-2 h-2 rounded-full" style={{ background: '#06b6d4' }} />
                      ))}
                    </div>
                    <div className="px-2 py-1 rounded text-xs font-medium" style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)' }}>
                      {selected.distance || '—'}
                    </div>
                  </div>

                  <div className="flex-1 p-3 rounded-xl text-center" style={{ background: '#0f172a', border: '1px solid rgba(16,185,129,0.2)' }}>
                    <Building2 size={16} className="mx-auto mb-1 text-emerald-400" />
                    <p className="text-xs font-semibold text-white">{selected.recipientHospital}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{selected.recipientCity}</p>
                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{selected.recipientName}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="p-5 rounded-2xl" style={{ background: 'rgba(30,41,59,0.7)', border: '1px solid #334155' }}>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-white">Blockchain-Verified Supply Chain</p>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: '#10b981' }}>
                    <ShieldCheck size={12} />
                    <span>All steps on-chain</span>
                  </div>
                </div>
                <ShipmentTimeline shipment={selected} />
              </div>

            </div>
          )}
        </div>
      </div>

      {/* New Shipment Modal */}
      <Modal isOpen={showNew} onClose={() => setShowNew(false)} title="Initiate New Organ Shipment" maxWidth="max-w-2xl">
        <NewShipmentForm onSubmit={handleNewShipment} onClose={() => setShowNew(false)} />
      </Modal>
    </motion.div>
  )
}
