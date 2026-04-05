import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, Tag, Gift, ShoppingCart, ShieldCheck, Search,
  Hash, TrendingUp, Package, Clock, CheckCircle2,
  ArrowRight, MapPin, Droplets, AlertTriangle, Receipt,
  Building2, Zap, Star, Filter
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'
import StatCard from '../components/UI/StatCard'

// ─── constants ────────────────────────────────────────────────────────────────

const ORGANS = ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas', 'Intestines', 'Corneas']
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const PRESERVATION_METHODS = [
  'Cold Ischemia Storage (4°C)',
  'Hypothermic Machine Perfusion',
  'Normothermic Machine Perfusion',
  'Cryopreservation (-196°C)',
]

const ORGAN_VIABILITY = {
  Heart: '4–6 hrs', Liver: '12–24 hrs', Kidneys: '24–36 hrs',
  Lungs: '4–6 hrs', Pancreas: '12–24 hrs', Intestines: '6–10 hrs', Corneas: '7–14 days',
}

const ORGAN_ICONS = {
  Heart: '🫀', Liver: '🟤', Kidneys: '🫘', Lungs: '🫁',
  Pancreas: '🩷', Intestines: '🔴', Corneas: '👁️',
}

// ─── mock listings ─────────────────────────────────────────────────────────────

const INITIAL_LISTINGS = [
  {
    id: 'OM001', organType: 'Heart', bloodType: 'O-', listingType: 'Donation',
    price: 0, donorName: 'James Harrison', donorAge: 34,
    hospital: 'Mount Sinai Medical Center', location: 'New York, NY',
    preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '4–6 hrs',
    hlaType: 'A2-A3-B7-B44-C1-C2', urgency: 'Critical',
    status: 'Available', listedDate: '2026-03-29',
    description: 'Type O-negative heart. Universal donor. Full serological screening completed. UNOS-registered.',
    txHash: '0x3f4a...b12c', certifiedBy: 'Dr. Sarah Mitchell',
    matchRequirements: 'Blood type compatibility required. Echocardiogram confirmation needed.',
  },
  {
    id: 'OM002', organType: 'Liver', bloodType: 'A+', listingType: 'Donation',
    price: 0, donorName: 'Maria Santos', donorAge: 28,
    hospital: 'UCLA Medical Center', location: 'Los Angeles, CA',
    preservation: 'Cold Ischemia Storage (4°C)', viabilityWindow: '12–24 hrs',
    hlaType: 'A1-A2-B8-B15-C3-C4', urgency: 'High',
    status: 'Available', listedDate: '2026-03-28',
    description: 'Healthy liver from 28-year-old non-smoker. Excellent function. Biopsy < 5% steatosis.',
    txHash: '0x7c1d...e45f', certifiedBy: 'Dr. James Rodriguez',
    matchRequirements: 'ABO compatible. CMV status matched. Size matching required.',
  },
  {
    id: 'OM003', organType: 'Kidneys', bloodType: 'B+', listingType: 'Donation',
    price: 0, donorName: 'Robert Chen', donorAge: 45,
    hospital: 'Northwestern Memorial', location: 'Chicago, IL',
    preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '24–36 hrs',
    hlaType: 'A3-A11-B7-B27-C2-C7', urgency: 'High',
    status: 'Available', listedDate: '2026-03-27',
    description: 'Kidney pair. Machine perfusion parameters excellent. CIT < 12 hours. Both fully screened.',
    txHash: '0xab2e...9f30', certifiedBy: 'Dr. Patricia Lee',
    matchRequirements: 'HLA crossmatch required. PRA < 80% preferred. DSA testing mandatory.',
  },
  {
    id: 'OM004', organType: 'Lungs', bloodType: 'AB+', listingType: 'Donation',
    price: 0, donorName: 'Emily Johnson', donorAge: 22,
    hospital: 'Houston Methodist', location: 'Houston, TX',
    preservation: 'Normothermic Machine Perfusion', viabilityWindow: '4–6 hrs',
    hlaType: 'A1-A24-B8-B51-C1-C15', urgency: 'Critical',
    status: 'Reserved', listedDate: '2026-03-29',
    description: 'Bilateral lung donation from 22-year-old. PF ratio >300. Bronchoscopy clear. EVLP-evaluated.',
    txHash: '0x5b3a...c78d', certifiedBy: 'Dr. Michael Wang',
    matchRequirements: 'Size match critical. Crossmatch negative required. Center must have ECMO capability.',
  },
  {
    id: 'OM005', organType: 'Heart', bloodType: 'O+', listingType: 'Donation',
    price: 0, donorName: 'Lisa Martinez', donorAge: 27,
    hospital: 'Jackson Memorial Hospital', location: 'Miami, FL',
    preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '4–6 hrs',
    hlaType: 'A1-A2-B8-B40-C2-C7', urgency: 'Critical',
    status: 'Available', listedDate: '2026-03-29',
    description: 'Heart from marathon runner. EF > 65%. Coronary angiography normal. Exceptional cardiac function.',
    txHash: '0xd4f1...1a7e', certifiedBy: 'Dr. Amanda Chen',
    matchRequirements: 'PGD risk assessment. Donor-recipient weight ratio 0.8–1.2. Ischemic time < 5h.',
  },
  {
    id: 'OM006', organType: 'Pancreas', bloodType: 'O+', listingType: 'Donation',
    price: 0, donorName: 'Michael Brown', donorAge: 38,
    hospital: 'Texas Heart Institute', location: 'Houston, TX',
    preservation: 'Cold Ischemia Storage (4°C)', viabilityWindow: '12–24 hrs',
    hlaType: 'A2-A23-B44-B60-C5-C6', urgency: 'Medium',
    status: 'Available', listedDate: '2026-03-26',
    description: 'Pancreas with excellent exocrine function. No history of diabetes. Amylase within normal limits.',
    txHash: '0x9e2c...5b1a', certifiedBy: 'Dr. Kevin Patel',
    matchRequirements: 'HLA-DR matching strongly preferred. Insulin independence target. BMI donor < 30.',
  },
  {
    id: 'OM007', organType: 'Corneas', bloodType: 'A-', listingType: 'Donation',
    price: 0, donorName: 'Sarah Kim', donorAge: 31,
    hospital: "New York-Presbyterian", location: 'New York, NY',
    preservation: 'Cold Ischemia Storage (4°C)', viabilityWindow: '7–14 days',
    hlaType: 'A2-A26-B38-B44-C7-C12', urgency: 'Low',
    status: 'Available', listedDate: '2026-03-25',
    description: 'Cornea pair. Endothelial cell count >2800/mm². No anterior segment pathology. Full serology negative.',
    txHash: '0xf7a3...2d9c', certifiedBy: 'Dr. Rachel Torres',
    matchRequirements: 'No blood type matching required for corneas. Age and cause of death evaluation needed.',
  },
  {
    id: 'OM008', organType: 'Liver', bloodType: 'AB-', listingType: 'Donation',
    price: 0, donorName: 'Jennifer Lee', donorAge: 35,
    hospital: 'UCSF Medical Center', location: 'San Francisco, CA',
    preservation: 'Normothermic Machine Perfusion', viabilityWindow: '12–24 hrs',
    hlaType: 'A11-A24-B27-B51-C1-C3', urgency: 'Medium',
    status: 'Available', listedDate: '2026-03-28',
    description: 'Excellent-quality liver on NMP. Lactate normalizing. Bile production confirmed. DCD-optimized.',
    txHash: '0x1b8e...4f62', certifiedBy: 'Dr. Samuel Grant',
    matchRequirements: 'ABO compatible. MELD score > 15 preferred. Center must have split-liver capability.',
  },
  {
    id: 'OM009', organType: 'Kidneys', bloodType: 'O-', listingType: 'Donation',
    price: 0, donorName: 'Carlos Mendez', donorAge: 29,
    hospital: 'University of Miami Health', location: 'Miami, FL',
    preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '24–36 hrs',
    hlaType: 'A1-A3-B7-B8-C2-C4', urgency: 'High',
    status: 'Sold', listedDate: '2026-03-20',
    description: 'O-negative kidney pair. Ideal for sensitized recipients. Machine perfusion metrics excellent.',
    txHash: '0x6c5d...8e21', certifiedBy: 'Dr. Elena Vasquez',
    matchRequirements: 'Highest PRA patients prioritized. Full crossmatch required.',
  },
  {
    id: 'OM010', organType: 'Lungs', bloodType: 'O+', listingType: 'Donation',
    price: 0, donorName: 'Rachel Davis', donorAge: 24,
    hospital: 'Cleveland Clinic', location: 'Cleveland, OH',
    preservation: 'Normothermic Machine Perfusion', viabilityWindow: '4–6 hrs',
    hlaType: 'A2-A29-B44-B57-C5-C6', urgency: 'Critical',
    status: 'Available', listedDate: '2026-03-29',
    description: 'Single left lung. PF ratio excellent at 420. EVLP-confirmed. Pediatric or small adult recipient.',
    txHash: '0xe3f9...7a15', certifiedBy: 'Dr. Brian Matthews',
    matchRequirements: 'Size-matched only. Center capability for single-lung transplant. Accept criteria pre-cleared.',
  },
]

// ─── sub-components ────────────────────────────────────────────────────────────

function TxHashBadge({ hash }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-md" style={{ background: 'rgba(6,182,212,0.1)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.2)' }}>
      <Hash size={9} />{hash}
    </span>
  )
}

const urgencyColors = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }
const urgencyBg    = { Critical: 'rgba(239,68,68,0.08)', High: 'rgba(249,115,22,0.08)', Medium: 'rgba(245,158,11,0.08)', Low: 'rgba(16,185,129,0.08)' }

function OrganCard({ listing, index, onAction }) {
  const isAvailable = listing.status === 'Available'
  const urgColor = urgencyColors[listing.urgency] || '#64748b'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'rgba(30,41,59,0.85)',
        border: `1px solid ${isAvailable ? '#334155' : 'rgba(100,116,139,0.25)'}`,
        opacity: listing.status === 'Sold' ? 0.55 : 1,
      }}
    >
      {/* Urgency top bar */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg,${urgColor},${urgColor}80)` }} />

      <div className="p-4 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="text-2xl">{ORGAN_ICONS[listing.organType] || '🫀'}</div>
            <div>
              <p className="text-base font-bold text-white">{listing.organType}</p>
              <p className="text-xs" style={{ color: '#64748b' }}>{listing.id}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <Badge label={listing.status} size="xs" />
            <Badge label={listing.urgency} size="xs" />
          </div>
        </div>

        {/* Blood type + preservation */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="p-2.5 rounded-xl flex items-center gap-2" style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)' }}>
            <Droplets size={13} style={{ color: '#f87171' }} />
            <div>
              <p className="text-xs" style={{ color: '#64748b' }}>Blood Type</p>
              <p className="text-sm font-bold" style={{ color: '#f87171' }}>{listing.bloodType}</p>
            </div>
          </div>
          <div className="p-2.5 rounded-xl flex items-center gap-2" style={{ background: 'rgba(6,182,212,0.07)', border: '1px solid rgba(6,182,212,0.15)' }}>
            <Clock size={13} style={{ color: '#22d3ee' }} />
            <div>
              <p className="text-xs" style={{ color: '#64748b' }}>Viability</p>
              <p className="text-xs font-semibold" style={{ color: '#22d3ee' }}>{listing.viabilityWindow}</p>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="space-y-1.5 mb-3 text-xs">
          <div className="flex items-center justify-between">
            <span style={{ color: '#64748b' }}>Donor</span>
            <span className="text-white font-medium">{listing.donorName}, {listing.donorAge}y</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ color: '#64748b' }}>Hospital</span>
            <span className="text-white truncate ml-4 text-right">{listing.hospital}</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ color: '#64748b' }}>Location</span>
            <div className="flex items-center gap-1">
              <MapPin size={10} style={{ color: '#475569' }} />
              <span className="text-white">{listing.location}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ color: '#64748b' }}>Preservation</span>
            <span className="text-white text-right ml-4" style={{ fontSize: '10px' }}>{listing.preservation}</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ color: '#64748b' }}>Certified By</span>
            <span className="text-white">{listing.certifiedBy}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs mb-3 flex-1" style={{ color: '#64748b', lineHeight: '1.5' }}>{listing.description}</p>

        {/* Match requirements */}
        <div className="p-2.5 rounded-xl mb-3" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
          <div className="flex items-center gap-1.5 mb-1">
            <AlertTriangle size={11} style={{ color: '#f59e0b' }} />
            <span className="text-xs font-medium" style={{ color: '#f59e0b' }}>Match Requirements</span>
          </div>
          <p className="text-xs" style={{ color: '#94a3b8', lineHeight: '1.4' }}>{listing.matchRequirements}</p>
        </div>

        {/* Tx hash */}
        <div className="mb-3"><TxHashBadge hash={listing.txHash} /></div>

        {/* HLA */}
        <div className="flex items-center justify-between text-xs mb-3 px-0.5">
          <span style={{ color: '#64748b' }}>HLA</span>
          <span className="font-mono" style={{ color: '#94a3b8', fontSize: '10px' }}>{listing.hlaType}</span>
        </div>

        {/* Action */}
        <button
          disabled={!isAvailable}
          onClick={() => isAvailable && onAction(listing)}
          className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: !isAvailable ? '#1e293b' : `linear-gradient(135deg,${urgColor},${urgColor}cc)`,
            border: !isAvailable ? '1px solid #334155' : 'none',
            color: !isAvailable ? '#475569' : 'white',
          }}
        >
          {listing.status === 'Sold' ? 'Allocated' :
           listing.status === 'Reserved' ? 'Reserved' : (
            <><Heart size={14} /> Request Organ</>
          )}
        </button>
      </div>
    </motion.div>
  )
}

function RequestModal({ listing, onConfirm, onClose }) {
  const [form, setForm] = useState({ recipientName: '', hospital: '', surgeon: '', urgency: 'High', purpose: '', contact: '' })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(1)

  const validate = () => {
    const e = {}
    if (!form.recipientName.trim()) e.recipientName = 'Required'
    if (!form.hospital.trim()) e.hospital = 'Required'
    if (!form.surgeon.trim()) e.surgeon = 'Required'
    if (!form.purpose.trim()) e.purpose = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  if (!listing) return null

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }
  const urgColor = urgencyColors[listing.urgency] || '#64748b'

  return (
    <div className="p-6">
      {step === 1 && (
        <div className="space-y-4">
          {/* Organ summary */}
          <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: urgencyBg[listing.urgency], border: `1px solid ${urgColor}30` }}>
            <div className="text-3xl">{ORGAN_ICONS[listing.organType]}</div>
            <div className="flex-1">
              <p className="text-base font-bold text-white">{listing.organType}</p>
              <p className="text-xs" style={{ color: '#94a3b8' }}>{listing.bloodType} · {listing.viabilityWindow} viability · {listing.location}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold" style={{ color: '#10b981' }}>Free</p>
              <p className="text-xs" style={{ color: '#475569' }}>Donation</p>
            </div>
          </div>

          <p className="text-sm font-semibold text-white">Recipient & Surgical Team</p>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Recipient Name *</label>
                <input className={inp} style={inpStyle} value={form.recipientName} onChange={e => setForm(f => ({ ...f, recipientName: e.target.value }))} placeholder="Patient full name" />
                {errors.recipientName && <p className="text-red-400 text-xs mt-1">{errors.recipientName}</p>}
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Lead Surgeon *</label>
                <input className={inp} style={inpStyle} value={form.surgeon} onChange={e => setForm(f => ({ ...f, surgeon: e.target.value }))} placeholder="Dr. Smith" />
                {errors.surgeon && <p className="text-red-400 text-xs mt-1">{errors.surgeon}</p>}
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Receiving Hospital *</label>
              <input className={inp} style={inpStyle} value={form.hospital} onChange={e => setForm(f => ({ ...f, hospital: e.target.value }))} placeholder="Hospital name and city" />
              {errors.hospital && <p className="text-red-400 text-xs mt-1">{errors.hospital}</p>}
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Contact Number</label>
              <input className={inp} style={inpStyle} value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} placeholder="+1-555-0000" />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Clinical Justification *</label>
              <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={3} value={form.purpose} onChange={e => setForm(f => ({ ...f, purpose: e.target.value }))} placeholder="MELD score, diagnosis, urgency rationale..." />
              {errors.purpose && <p className="text-red-400 text-xs mt-1">{errors.purpose}</p>}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
            <button onClick={() => { if (validate()) setStep(2) }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: `linear-gradient(135deg,${urgColor},${urgColor}cc)` }}>
              Review Request <ArrowRight size={14} className="inline ml-1" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-sm font-semibold text-white">Confirm Blockchain Transaction</p>

          <div className="space-y-2">
            {[
              { label: 'Transaction Type',  value: 'ORGAN_ALLOCATION_REQUEST', mono: true },
              { label: 'Organ',             value: `${listing.organType} (${listing.id})` },
              { label: 'Blood Type',        value: listing.bloodType },
              { label: 'Donor',             value: listing.donorName },
              { label: 'Donor Hospital',    value: listing.hospital },
              { label: 'Recipient',         value: form.recipientName },
              { label: 'Receiving Hospital', value: form.hospital },
              { label: 'Lead Surgeon',      value: form.surgeon },
              { label: 'Allocation Type',   value: 'Donation (No Cost)' },
            ].map(f => (
              <div key={f.label} className="flex items-center justify-between p-2.5 rounded-lg" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                <span className="text-xs" style={{ color: '#64748b' }}>{f.label}</span>
                <span className={`text-xs font-medium ${f.mono ? 'font-mono' : ''}`} style={{ color: f.mono ? '#22d3ee' : '#e2e8f0' }}>{f.value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
            <ShieldCheck size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs" style={{ color: '#94a3b8' }}>
              This allocation request will be permanently mined on the OrganChain blockchain as an immutable record. The organ will be marked as <strong style={{ color: '#22d3ee' }}>Reserved</strong> pending surgical team confirmation.
            </p>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Back</button>
            <button onClick={() => { onConfirm(listing, form); setStep(3) }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>
              <ShieldCheck size={14} /> Confirm + Mine Block
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style={{ background: 'rgba(16,185,129,0.15)', border: '2px solid #10b981' }}>
            <CheckCircle2 size={30} className="text-emerald-400" />
          </div>
          <div>
            <p className="text-lg font-bold text-white mb-1">Allocation Request Confirmed</p>
            <p className="text-sm" style={{ color: '#94a3b8' }}>Transaction mined. Organ marked as Reserved. Surgical team notified.</p>
          </div>
          <div className="p-3 rounded-xl text-left space-y-2" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
            <p className="text-xs font-medium text-slate-400">Blockchain Receipt</p>
            <div className="space-y-1.5">
              {[
                { label: 'Type', value: 'ORGAN_ALLOCATION_REQUEST', mono: true },
                { label: 'Organ', value: `${listing.organType} — ${listing.id}` },
                { label: 'Recipient', value: form.recipientName },
                { label: 'Status', value: 'CONFIRMED', green: true },
              ].map(r => (
                <div key={r.label} className="flex justify-between text-xs">
                  <span style={{ color: '#64748b' }}>{r.label}</span>
                  <span className={r.mono ? 'font-mono text-cyan-400' : r.green ? 'text-emerald-400 font-medium' : 'text-white'}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs" style={{ color: '#64748b' }}>A supply chain shipment can now be initiated from the <strong className="text-white">Organ Supply Chain</strong> page.</p>
          <button onClick={onClose} className="w-full py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg,#10b981,#06b6d4)' }}>Done</button>
        </motion.div>
      )}
    </div>
  )
}

function ListOrganForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({
    organType: 'Heart', bloodType: 'O+', donorName: '', donorAge: '',
    hospital: '', location: '', preservation: PRESERVATION_METHODS[0],
    hlaType: '', urgency: 'High', certifiedBy: '', description: '', matchRequirements: '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.donorName.trim()) e.donorName = 'Required'
    if (!form.hospital.trim()) e.hospital = 'Required'
    if (!form.hlaType.trim()) e.hlaType = 'Required'
    if (!form.description.trim()) e.description = 'Required'
    if (!form.certifiedBy.trim()) e.certifiedBy = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none focus:ring-1 focus:ring-cyan-500"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }
  const urgColors = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }

  return (
    <form onSubmit={e => { e.preventDefault(); if (validate()) onSubmit(form) }} className="p-6 space-y-5 overflow-y-auto" style={{ maxHeight: '75vh' }}>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Organ Type *</label>
          <select className={inp} style={inpStyle} value={form.organType} onChange={e => setForm(f => ({ ...f, organType: e.target.value, viabilityWindow: ORGAN_VIABILITY[e.target.value] || '' }))}>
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
          <label className="text-xs text-slate-400 mb-1 block">Urgency *</label>
          <div className="flex gap-1.5">
            {['Critical', 'High', 'Medium', 'Low'].map(u => (
              <button key={u} type="button" onClick={() => setForm(f => ({ ...f, urgency: u }))}
                className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{ background: form.urgency === u ? `${urgColors[u]}20` : '#0f172a', border: `1px solid ${form.urgency === u ? urgColors[u] : '#1e293b'}`, color: form.urgency === u ? urgColors[u] : '#475569' }}>
                {u}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Preservation Method *</label>
          <select className={inp} style={inpStyle} value={form.preservation} onChange={e => setForm(f => ({ ...f, preservation: e.target.value }))}>
            {PRESERVATION_METHODS.map(p => <option key={p}>{p}</option>)}
          </select>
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
          <label className="text-xs text-slate-400 mb-1 block">Donor Age</label>
          <input className={inp} style={inpStyle} type="number" value={form.donorAge} onChange={e => setForm(f => ({ ...f, donorAge: e.target.value }))} placeholder="34" />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Hospital *</label>
          <input className={inp} style={inpStyle} value={form.hospital} onChange={e => setForm(f => ({ ...f, hospital: e.target.value }))} placeholder="Mount Sinai Medical Center" />
          {errors.hospital && <p className="text-red-400 text-xs mt-1">{errors.hospital}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">City, State</label>
          <input className={inp} style={inpStyle} value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="New York, NY" />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">HLA Type *</label>
          <input className={inp} style={{ ...inpStyle, fontFamily: 'monospace' }} value={form.hlaType} onChange={e => setForm(f => ({ ...f, hlaType: e.target.value }))} placeholder="A1-A2-B8-B44-C2-C7" />
          {errors.hlaType && <p className="text-red-400 text-xs mt-1">{errors.hlaType}</p>}
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Certified By *</label>
          <input className={inp} style={inpStyle} value={form.certifiedBy} onChange={e => setForm(f => ({ ...f, certifiedBy: e.target.value }))} placeholder="Dr. Sarah Mitchell" />
          {errors.certifiedBy && <p className="text-red-400 text-xs mt-1">{errors.certifiedBy}</p>}
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-400 mb-1 block">Organ Description & Quality *</label>
        <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Organ quality, screening results, function tests..." />
        {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">Match Requirements</label>
        <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={2} value={form.matchRequirements} onChange={e => setForm(f => ({ ...f, matchRequirements: e.target.value }))} placeholder="HLA crossmatch required. PRA <80%. Weight ratio 0.8–1.2..." />
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.07)', border: '1px solid rgba(6,182,212,0.2)' }}>
        <ShieldCheck size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs" style={{ color: '#94a3b8' }}>
          This listing will be mined as an <strong style={{ color: '#22d3ee' }}>ORGAN_DONATION_LISTING</strong> transaction on the OrganChain blockchain — permanent, immutable, and verifiable.
        </p>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
        <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg,#ef4444,#f97316)' }}>
          <Heart size={14} /> List Organ + Record on Chain
        </button>
      </div>
    </form>
  )
}

// ─── main component ────────────────────────────────────────────────────────────

export default function OrganMarketplace() {
  const { blockchain, refreshChain, showToast } = useApp()
  const [listings, setListings] = useState(INITIAL_LISTINGS)
  const [tab, setTab] = useState('browse')
  const [organFilter, setOrganFilter] = useState('All')
  const [bloodFilter, setBloodFilter] = useState('All')
  const [urgencyFilter, setUrgencyFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('Available')
  const [search, setSearch] = useState('')
  const [showListForm, setShowListForm] = useState(false)
  const [actionListing, setActionListing] = useState(null)
  const [transactions, setTransactions] = useState([
    { id: 'OT001', type: 'ORGAN_ALLOCATION_REQUEST', listingId: 'OM009', organ: 'Kidneys', recipient: 'Helen Clark', hospital: 'Cedars-Sinai Medical', date: '2026-03-25', txHash: '0xa3b4...c5d6', status: 'CONFIRMED' },
  ])

  const filtered = useMemo(() => listings.filter(l => {
    const q = search.toLowerCase()
    const matchQ = !q || l.donorName.toLowerCase().includes(q) || l.organType.toLowerCase().includes(q) || l.hospital.toLowerCase().includes(q) || l.bloodType.toLowerCase().includes(q)
    const matchOrgan = organFilter === 'All' || l.organType === organFilter
    const matchBlood = bloodFilter === 'All' || l.bloodType === bloodFilter
    const matchUrgency = urgencyFilter === 'All' || l.urgency === urgencyFilter
    const matchStatus = statusFilter === 'All' || l.status === statusFilter
    return matchQ && matchOrgan && matchBlood && matchUrgency && matchStatus
  }), [listings, search, organFilter, bloodFilter, urgencyFilter, statusFilter])

  const stats = useMemo(() => ({
    total: listings.length,
    available: listings.filter(l => l.status === 'Available').length,
    critical: listings.filter(l => l.urgency === 'Critical').length,
    allocated: listings.filter(l => l.status === 'Sold' || l.status === 'Reserved').length,
  }), [listings])

  const handleRequest = (listing, formData) => {
    setListings(prev => prev.map(l => l.id === listing.id ? { ...l, status: 'Reserved' } : l))
    const newTx = {
      id: `OT${String(transactions.length + 1).padStart(3, '0')}`,
      type: 'ORGAN_ALLOCATION_REQUEST',
      listingId: listing.id,
      organ: listing.organType,
      recipient: formData.recipientName,
      hospital: formData.hospital,
      surgeon: formData.surgeon,
      date: new Date().toISOString().split('T')[0],
      txHash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
      status: 'CONFIRMED',
    }
    setTransactions(prev => [newTx, ...prev])
    blockchain.addBlock({
      type: 'ORGAN_ALLOCATION_REQUEST',
      ...newTx,
      donorName: listing.donorName,
      bloodType: listing.bloodType,
      organHospital: listing.hospital,
      hlaType: listing.hlaType,
      timestamp: new Date().toISOString(),
    })
    refreshChain()
    showToast(`Organ allocation recorded on blockchain — ${listing.organType} for ${formData.recipientName}`)
  }

  const handleList = (data) => {
    const newListing = {
      ...data,
      id: `OM${String(listings.length + 1).padStart(3, '0')}`,
      listingType: 'Donation',
      price: 0,
      status: 'Available',
      listedDate: new Date().toISOString().split('T')[0],
      viabilityWindow: ORGAN_VIABILITY[data.organType] || '—',
      txHash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
      donorAge: Number(data.donorAge) || 0,
    }
    setListings(prev => [newListing, ...prev])
    blockchain.addBlock({
      type: 'ORGAN_DONATION_LISTING',
      listingId: newListing.id,
      organType: data.organType,
      bloodType: data.bloodType,
      donorName: data.donorName,
      hospital: data.hospital,
      hlaType: data.hlaType,
      urgency: data.urgency,
      preservation: data.preservation,
      certifiedBy: data.certifiedBy,
      timestamp: new Date().toISOString(),
    })
    refreshChain()
    showToast(`${data.organType} listing added and mined on OrganChain`)
    setShowListForm(false)
  }

  const tabStyle = (active) => ({
    background: active ? 'rgba(239,68,68,0.15)' : 'transparent',
    border: active ? '1px solid rgba(239,68,68,0.3)' : '1px solid transparent',
    color: active ? '#f87171' : '#64748b',
  })

  const filterBtnStyle = (active, color = '#06b6d4') => ({
    background: active ? `${color}18` : '#1e293b',
    border: active ? `1px solid ${color}45` : '1px solid #334155',
    color: active ? color : '#64748b',
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Heart}         label="Total Organs"       value={stats.total}     sub="Listed"                 color="#ef4444" index={0} />
        <StatCard icon={Gift}          label="Available Now"      value={stats.available} sub="Ready for allocation"   color="#10b981" index={1} />
        <StatCard icon={AlertTriangle} label="Critical Urgency"   value={stats.critical}  sub="Immediate need"         color="#f97316" index={2} />
        <StatCard icon={CheckCircle2}  label="Allocated"          value={stats.allocated} sub="Reserved or matched"    color="#8b5cf6" index={3} />
      </div>

      {/* Tabs + List button */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          {[
            { id: 'browse', label: 'Browse Organs', icon: Heart },
            { id: 'transactions', label: 'Allocation Records', icon: Receipt },
          ].map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={tabStyle(tab === id)}>
              <Icon size={14} /> {label}
              {id === 'transactions' && transactions.length > 0 && (
                <span className="ml-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold" style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171' }}>{transactions.length}</span>
              )}
            </button>
          ))}
        </div>

        <button onClick={() => setShowListForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg,#ef4444,#f97316)' }}>
          <Heart size={15} /> List Organ Donation
        </button>
      </div>

      {/* Browse */}
      {tab === 'browse' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl" style={{ background: 'rgba(30,41,59,0.6)', border: '1px solid #334155' }}>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-48" style={{ background: '#0f172a', border: '1px solid #334155' }}>
              <Search size={13} style={{ color: '#475569' }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search organ, blood type, hospital..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-slate-600" />
            </div>

            <select value={organFilter} onChange={e => setOrganFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs text-white outline-none" style={{ background: '#0f172a', border: '1px solid #334155' }}>
              <option value="All">All Organs</option>
              {ORGANS.map(o => <option key={o}>{o}</option>)}
            </select>

            <select value={bloodFilter} onChange={e => setBloodFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs text-white outline-none" style={{ background: '#0f172a', border: '1px solid #334155' }}>
              <option value="All">All Blood Types</option>
              {BLOOD_TYPES.map(b => <option key={b}>{b}</option>)}
            </select>

            <div className="flex gap-1">
              {['All', 'Critical', 'High', 'Medium', 'Low'].map(u => (
                <button key={u} onClick={() => setUrgencyFilter(u)} className="px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all" style={filterBtnStyle(urgencyFilter === u, urgencyColors[u] || '#06b6d4')}>
                  {u}
                </button>
              ))}
            </div>

            <div className="flex gap-1">
              {['Available', 'All'].map(s => (
                <button key={s} onClick={() => setStatusFilter(s)} className="px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all" style={filterBtnStyle(statusFilter === s, '#10b981')}>
                  {s === 'Available' ? 'Available Only' : 'Show All'}
                </button>
              ))}
            </div>

            <span className="text-xs ml-auto" style={{ color: '#475569' }}>{filtered.length} organ{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center rounded-2xl" style={{ border: '1px dashed #334155' }}>
              <Heart size={32} className="mx-auto mb-3 opacity-30 text-slate-500" />
              <p className="text-sm" style={{ color: '#475569' }}>No organs match your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((listing, i) => (
                <OrganCard key={listing.id} listing={listing} index={i} onAction={setActionListing} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Transactions / Allocation Records */}
      {tab === 'transactions' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)' }}>
            <ShieldCheck size={14} className="text-cyan-400" />
            <p className="text-xs" style={{ color: '#94a3b8' }}>All organ allocation requests are permanently recorded on the OrganChain blockchain. Each record is immutable and verifiable.</p>
          </div>

          {transactions.length === 0 ? (
            <div className="py-20 text-center rounded-2xl" style={{ border: '1px dashed #334155' }}>
              <Receipt size={32} className="mx-auto mb-3 opacity-30 text-slate-500" />
              <p className="text-sm" style={{ color: '#475569' }}>No allocation records yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((tx, i) => (
                <motion.div key={tx.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-2xl flex items-center gap-4"
                  style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg">
                    {ORGAN_ICONS[tx.organ] || '🫀'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>{tx.type}</span>
                      <span className="text-xs" style={{ color: '#475569' }}>{tx.id}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">{tx.organ} → {tx.recipient}</p>
                    <p className="text-xs" style={{ color: '#64748b' }}>{tx.hospital}{tx.surgeon ? ` · Dr. ${tx.surgeon}` : ''}</p>
                  </div>
                  <div className="text-right flex-shrink-0 space-y-1">
                    <p className="text-sm font-bold text-emerald-400">Donated</p>
                    <p className="text-xs" style={{ color: '#475569' }}>{tx.date}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-mono px-1.5 py-0.5 rounded" style={{ background: 'rgba(6,182,212,0.08)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.15)' }}>
                      <Hash size={9} />{tx.txHash}
                    </span>
                  </div>
                  <Badge label="APPROVED" size="xs" />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* List modal */}
      <Modal isOpen={showListForm} onClose={() => setShowListForm(false)} title="List Organ for Donation" maxWidth="max-w-2xl">
        <ListOrganForm onSubmit={handleList} onClose={() => setShowListForm(false)} />
      </Modal>

      {/* Request modal */}
      <Modal isOpen={!!actionListing} onClose={() => setActionListing(null)} title="Request Organ Allocation" maxWidth="max-w-lg">
        <RequestModal listing={actionListing} onConfirm={handleRequest} onClose={() => setActionListing(null)} />
      </Modal>
    </motion.div>
  )
}
