import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart, Gift, Microscope, Droplets, Thermometer,
  CheckCircle2, Search, Filter, Tag, Zap, Clock,
  ArrowRight, ShieldCheck, Hash, TrendingUp, Package,
  ChevronDown, Star, AlertCircle, Wallet, Receipt
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'
import StatCard from '../components/UI/StatCard'
import CompatibilityBar from '../components/UI/CompatibilityBar'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const CELL_TYPES = [
  'Hematopoietic Stem Cells (HSC)',
  'Mesenchymal Stem Cells (MSC)',
  'Induced Pluripotent (iPSC)',
  'Neural Stem Cells (NSC)',
  'Cardiac Stem Cells',
  'Endothelial Progenitor Cells',
]

const INITIAL_LISTINGS = [
  { id: 'ML001', donorName: 'Alex Turner', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A2-B8-B44-C2-C7', bloodType: 'O-', viability: '97%', volume: '50mL', tncCount: '2.5×10⁸', listingType: 'Donation', price: 0, status: 'Available', listedDate: '2024-01-15', location: 'New York Cord Blood Bank', description: 'High-viability HSC sample from healthy 28-year-old. Full medical screening completed.', txHash: '0x3f4a...b12c' },
  { id: 'ML002', donorName: 'Sophie Williams', cellType: 'Mesenchymal Stem Cells (MSC)', hlaType: 'A2-A3-B7-B35-C1-C4', bloodType: 'A+', viability: '95%', volume: '35mL', tncCount: '1.8×10⁸', listingType: 'Sale', price: 12500, status: 'Available', listedDate: '2024-02-20', location: 'National Cord Blood Program', description: 'Premium MSC sample with excellent differentiation potential. Ideal for regenerative therapies.', txHash: '0x7c1d...e45f' },
  { id: 'ML003', donorName: 'Marcus Johnson', cellType: 'Induced Pluripotent (iPSC)', hlaType: 'A1-A24-B51-B57-C4-C6', bloodType: 'B+', viability: '98%', volume: '45mL', tncCount: '3.1×10⁸', listingType: 'Sale', price: 28000, status: 'Available', listedDate: '2023-11-10', location: 'Mayo Clinic Cell Bank', description: 'Research-grade iPSC with verified pluripotency markers. IRB-approved collection protocol.', txHash: '0xab2e...9f30' },
  { id: 'ML004', donorName: 'Emma Richardson', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A3-A11-B7-B27-C2-C7', bloodType: 'AB+', viability: '99%', volume: '60mL', tncCount: '4.2×10⁸', listingType: 'Donation', price: 0, status: 'Available', listedDate: '2024-03-05', location: 'Johns Hopkins Cell Bank', description: 'Exceptional purity and viability. Universal recipient compatibility for AB+ blood type.', txHash: '0x5b3a...c78d' },
  { id: 'ML005', donorName: 'Daniel Park', cellType: 'Neural Stem Cells (NSC)', hlaType: 'A2-A29-B44-B57-C5-C6', bloodType: 'O+', viability: '93%', volume: '25mL', tncCount: '1.2×10⁸', listingType: 'Sale', price: 45000, status: 'Available', listedDate: '2024-04-12', location: 'Stanford Stem Cell Institute', description: 'Rare neural stem cell preparation. Suitable for neurological disorder research and therapy.', txHash: '0xd4f1...1a7e' },
  { id: 'ML006', donorName: 'Ryan Martinez', cellType: 'Endothelial Progenitor Cells', hlaType: 'A2-A23-B44-B60-C5-C6', bloodType: 'O+', viability: '96%', volume: '30mL', tncCount: '1.5×10⁸', listingType: 'Donation', price: 0, status: 'Available', listedDate: '2024-05-20', location: 'Texas Medical Center', description: 'Cardiovascular research-focused EPC donation. Excellent angiogenic capacity confirmed.', txHash: '0x9e2c...5b1a' },
  { id: 'ML007', donorName: 'Isabella Garcia', cellType: 'Mesenchymal Stem Cells (MSC)', hlaType: 'A11-A24-B27-B51-C1-C3', bloodType: 'B-', viability: '97%', volume: '55mL', tncCount: '3.8×10⁸', listingType: 'Sale', price: 18750, status: 'Reserved', listedDate: '2024-06-08', location: 'Miami Transplant Institute', description: 'High-yield MSC from young healthy donor. Strong immunomodulatory properties.', txHash: '0xf7a3...2d9c' },
  { id: 'ML008', donorName: 'Ava Wilson', cellType: 'Cardiac Stem Cells', hlaType: 'A2-A30-B13-B44-C6-C7', bloodType: 'O+', viability: '94%', volume: '20mL', tncCount: '0.9×10⁸', listingType: 'Sale', price: 52000, status: 'Available', listedDate: '2024-07-30', location: 'Cleveland Clinic Cell Bank', description: 'Rare cardiac-derived stem cells. Critical supply for myocardial infarction treatment research.', txHash: '0x1b8e...4f62' },
  { id: 'ML009', donorName: 'Ethan Brown', cellType: 'Induced Pluripotent (iPSC)', hlaType: 'A24-A33-B58-B62-C3-C9', bloodType: 'A+', viability: '98%', volume: '38mL', tncCount: '2.2×10⁸', listingType: 'Donation', price: 0, status: 'Sold', listedDate: '2024-08-15', location: 'Harvard Stem Cell Institute', description: 'Research-quality iPSC donated to advance gene therapy studies.', txHash: '0x6c5d...8e21' },
  { id: 'ML010', donorName: 'Charlotte Davis', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A11-B8-B57-C4-C7', bloodType: 'B+', viability: '96%', volume: '48mL', tncCount: '3.5×10⁸', listingType: 'Sale', price: 15200, status: 'Available', listedDate: '2024-09-02', location: 'Chicago Cord Blood Center', description: 'Standard HSC sample with comprehensive HLA typing. Ready for transplant consideration.', txHash: '0xe3f9...7a15' },
]

function formatPrice(price) {
  if (price === 0) return 'Free'
  return `$${price.toLocaleString()}`
}

function TxHashBadge({ hash }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-md" style={{ background: 'rgba(6,182,212,0.1)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.2)' }}>
      <Hash size={9} />{hash}
    </span>
  )
}

function ListingCard({ listing, index, onAction }) {
  const isAvailable = listing.status === 'Available'
  const isSale = listing.listingType === 'Sale'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'rgba(30,41,59,0.8)',
        border: `1px solid ${isAvailable ? '#334155' : 'rgba(100,116,139,0.3)'}`,
        opacity: listing.status === 'Sold' ? 0.6 : 1,
      }}
    >
      {/* Top gradient bar */}
      <div className="h-1 w-full" style={{ background: isSale ? 'linear-gradient(90deg,#f59e0b,#f97316)' : 'linear-gradient(90deg,#10b981,#06b6d4)' }} />

      <div className="p-4 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: isSale ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)' }}>
              {isSale ? <Tag size={16} style={{ color: '#f59e0b' }} /> : <Gift size={16} className="text-emerald-400" />}
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-tight">{listing.donorName}</p>
              <p className="text-xs" style={{ color: '#64748b' }}>{listing.id}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge label={listing.status} size="xs" />
            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{
              background: isSale ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
              color: isSale ? '#f59e0b' : '#34d399',
              border: `1px solid ${isSale ? 'rgba(245,158,11,0.25)' : 'rgba(16,185,129,0.25)'}`,
            }}>
              {listing.listingType}
            </span>
          </div>
        </div>

        {/* Cell Type */}
        <div className="p-2.5 rounded-xl mb-3" style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid #1e293b' }}>
          <div className="flex items-center gap-2">
            <Microscope size={13} className="text-cyan-400 flex-shrink-0" />
            <p className="text-xs text-white font-medium leading-tight">{listing.cellType}</p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[
            { label: 'Blood Type', value: listing.bloodType, color: '#f87171' },
            { label: 'Viability', value: listing.viability, color: '#34d399' },
            { label: 'Volume', value: listing.volume, color: '#94a3b8' },
            { label: 'TNC Count', value: listing.tncCount, color: '#94a3b8' },
          ].map(s => (
            <div key={s.label} className="p-2 rounded-lg" style={{ background: '#0f172a' }}>
              <p className="text-xs mb-0.5" style={{ color: '#475569' }}>{s.label}</p>
              <p className="text-xs font-semibold" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* HLA */}
        <div className="flex items-center justify-between text-xs mb-3 px-1">
          <span style={{ color: '#64748b' }}>HLA Type</span>
          <span className="font-mono" style={{ color: '#94a3b8', fontSize: '10px' }}>{listing.hlaType}</span>
        </div>

        {/* Description */}
        <p className="text-xs mb-3 flex-1" style={{ color: '#64748b', lineHeight: '1.5' }}>{listing.description}</p>

        {/* Tx Hash */}
        <div className="mb-3">
          <TxHashBadge hash={listing.txHash} />
        </div>

        {/* Price + Action */}
        <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid #1e293b' }}>
          <div>
            <p className="text-xs" style={{ color: '#64748b' }}>{isSale ? 'Listed Price' : 'Donation'}</p>
            <p className="text-xl font-bold" style={{ color: isSale ? '#f59e0b' : '#10b981' }}>
              {formatPrice(listing.price)}
            </p>
          </div>
          <button
            disabled={!isAvailable}
            onClick={() => isAvailable && onAction(listing)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: !isAvailable ? '#1e293b' : isSale
                ? 'linear-gradient(135deg,#f59e0b,#f97316)'
                : 'linear-gradient(135deg,#10b981,#06b6d4)',
              border: !isAvailable ? '1px solid #334155' : 'none',
              color: !isAvailable ? '#475569' : 'white',
            }}
          >
            {listing.status === 'Sold' ? 'Sold' : listing.status === 'Reserved' ? 'Reserved' : isSale ? (
              <><ShoppingCart size={14} /> Buy</>
            ) : (
              <><Gift size={14} /> Claim</>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function ListingForm({ onSubmit, onClose }) {
  const [form, setForm] = useState({
    donorName: '', cellType: CELL_TYPES[0], hlaType: '', bloodType: 'O+',
    viability: '', volume: '', tncCount: '', location: '', description: '',
    listingType: 'Donation', price: '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.donorName.trim()) e.donorName = 'Required'
    if (!form.hlaType.trim()) e.hlaType = 'Required'
    if (!form.location.trim()) e.location = 'Required'
    if (!form.description.trim()) e.description = 'Required'
    if (form.listingType === 'Sale' && (!form.price || isNaN(Number(form.price)))) e.price = 'Valid price required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit({ ...form, price: form.listingType === 'Sale' ? Number(form.price) : 0 })
  }

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none focus:ring-1 focus:ring-cyan-500"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-5">
      {/* Listing type toggle */}
      <div className="flex gap-2 p-1 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
        {['Donation', 'Sale'].map(t => (
          <button
            key={t} type="button"
            onClick={() => setForm(f => ({ ...f, listingType: t }))}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: form.listingType === t
                ? t === 'Sale' ? 'linear-gradient(135deg,#f59e0b,#f97316)' : 'linear-gradient(135deg,#10b981,#06b6d4)'
                : 'transparent',
              color: form.listingType === t ? 'white' : '#475569',
            }}
          >
            {t === 'Sale' ? <Tag size={14} /> : <Gift size={14} />} {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Donor / Seller Name *</label>
          <input className={inp} style={inpStyle} value={form.donorName} onChange={e => setForm(f => ({ ...f, donorName: e.target.value }))} placeholder="Full name" />
          {errors.donorName && <p className="text-red-400 text-xs mt-1">{errors.donorName}</p>}
        </div>

        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Cell Type *</label>
          <select className={inp} style={inpStyle} value={form.cellType} onChange={e => setForm(f => ({ ...f, cellType: e.target.value }))}>
            {CELL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1 block">HLA Type *</label>
          <input className={inp} style={{ ...inpStyle, fontFamily: 'monospace' }} value={form.hlaType} onChange={e => setForm(f => ({ ...f, hlaType: e.target.value }))} placeholder="A1-A2-B8-B44-C2-C7" />
          {errors.hlaType && <p className="text-red-400 text-xs mt-1">{errors.hlaType}</p>}
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1 block">Blood Type *</label>
          <select className={inp} style={inpStyle} value={form.bloodType} onChange={e => setForm(f => ({ ...f, bloodType: e.target.value }))}>
            {BLOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1 block">Viability %</label>
          <input className={inp} style={inpStyle} value={form.viability} onChange={e => setForm(f => ({ ...f, viability: e.target.value }))} placeholder="97%" />
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1 block">Volume (mL)</label>
          <input className={inp} style={inpStyle} value={form.volume} onChange={e => setForm(f => ({ ...f, volume: e.target.value }))} placeholder="50mL" />
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1 block">TNC Count</label>
          <input className={inp} style={inpStyle} value={form.tncCount} onChange={e => setForm(f => ({ ...f, tncCount: e.target.value }))} placeholder="2.5×10⁸" />
        </div>

        {form.listingType === 'Sale' && (
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Price (USD) *</label>
            <input className={inp} style={inpStyle} type="number" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="15000" />
            {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price}</p>}
          </div>
        )}

        <div className={form.listingType === 'Sale' ? '' : 'col-span-2'}>
          <label className="text-xs text-slate-400 mb-1 block">Storage Facility *</label>
          <input className={inp} style={inpStyle} value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="New York Cord Blood Bank" />
          {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
        </div>

        <div className="col-span-2">
          <label className="text-xs text-slate-400 mb-1 block">Description *</label>
          <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the sample quality, collection protocol, intended use..." />
          {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
        </div>
      </div>

      {/* Blockchain notice */}
      <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
        <ShieldCheck size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs" style={{ color: '#94a3b8' }}>
          This listing will be permanently recorded on the blockchain as a <strong style={{ color: '#22d3ee' }}>{form.listingType === 'Sale' ? 'STEM_CELL_SALE_LISTING' : 'STEM_CELL_DONATION_LISTING'}</strong> transaction. The record is immutable and publicly verifiable.
        </p>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
        <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: form.listingType === 'Sale' ? 'linear-gradient(135deg,#f59e0b,#f97316)' : 'linear-gradient(135deg,#10b981,#06b6d4)' }}>
          {form.listingType === 'Sale' ? <Tag size={14} /> : <Gift size={14} />}
          {form.listingType === 'Sale' ? 'List for Sale' : 'List as Donation'} + Record on Chain
        </button>
      </div>
    </form>
  )
}

function PurchaseModal({ listing, onConfirm, onClose }) {
  const [buyerName, setBuyerName] = useState('')
  const [institution, setInstitution] = useState('')
  const [purpose, setPurpose] = useState('')
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(1) // 1 = details, 2 = confirm, 3 = success

  const isSale = listing?.listingType === 'Sale'

  const handleNext = () => {
    const e = {}
    if (!buyerName.trim()) e.buyerName = 'Required'
    if (!institution.trim()) e.institution = 'Required'
    if (!purpose.trim()) e.purpose = 'Required'
    setErrors(e)
    if (Object.keys(e).length === 0) setStep(2)
  }

  const handleConfirm = () => {
    onConfirm(listing, { buyerName, institution, purpose })
    setStep(3)
  }

  if (!listing) return null

  const inp = "w-full px-3 py-2 rounded-lg text-sm text-white outline-none"
  const inpStyle = { background: '#0f172a', border: '1px solid #334155' }

  return (
    <div className="p-6">
      {step === 1 && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl" style={{ background: isSale ? 'rgba(245,158,11,0.08)' : 'rgba(16,185,129,0.08)', border: `1px solid ${isSale ? 'rgba(245,158,11,0.2)' : 'rgba(16,185,129,0.2)'}` }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-white">{listing.cellType}</p>
              <span className="text-xl font-bold" style={{ color: isSale ? '#f59e0b' : '#10b981' }}>{formatPrice(listing.price)}</span>
            </div>
            <p className="text-xs" style={{ color: '#64748b' }}>Donor: {listing.donorName} · {listing.bloodType} · Viability {listing.viability}</p>
          </div>

          <p className="text-sm font-medium text-white">{isSale ? 'Buyer' : 'Recipient'} Information</p>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">{isSale ? 'Buyer' : 'Recipient'} Name *</label>
              <input className={inp} style={inpStyle} value={buyerName} onChange={e => setBuyerName(e.target.value)} placeholder="Dr. John Smith" />
              {errors.buyerName && <p className="text-red-400 text-xs mt-1">{errors.buyerName}</p>}
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Institution / Hospital *</label>
              <input className={inp} style={inpStyle} value={institution} onChange={e => setInstitution(e.target.value)} placeholder="Mayo Clinic" />
              {errors.institution && <p className="text-red-400 text-xs mt-1">{errors.institution}</p>}
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Intended Use / Purpose *</label>
              <textarea className={inp} style={{ ...inpStyle, resize: 'none' }} rows={2} value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="Bone marrow transplant for leukemia patient..." />
              {errors.purpose && <p className="text-red-400 text-xs mt-1">{errors.purpose}</p>}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
            <button onClick={handleNext} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: isSale ? 'linear-gradient(135deg,#f59e0b,#f97316)' : 'linear-gradient(135deg,#10b981,#06b6d4)' }}>
              Continue <ArrowRight size={14} className="inline ml-1" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-white font-medium">Confirm Blockchain Transaction</p>

          <div className="space-y-2">
            {[
              { label: 'Transaction Type', value: isSale ? 'STEM_CELL_PURCHASE' : 'STEM_CELL_CLAIM', mono: true },
              { label: 'Sample', value: `${listing.cellType} (${listing.id})` },
              { label: 'Donor', value: listing.donorName },
              { label: isSale ? 'Buyer' : 'Recipient', value: buyerName },
              { label: 'Institution', value: institution },
              { label: 'Amount', value: formatPrice(listing.price), highlight: true },
              { label: 'Storage Facility', value: listing.location },
            ].map(f => (
              <div key={f.label} className="flex items-center justify-between p-2.5 rounded-lg" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                <span className="text-xs" style={{ color: '#64748b' }}>{f.label}</span>
                <span className={`text-xs font-medium ${f.mono ? 'font-mono' : ''}`} style={{ color: f.highlight ? (isSale ? '#f59e0b' : '#34d399') : '#e2e8f0' }}>{f.value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
            <ShieldCheck size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs" style={{ color: '#94a3b8' }}>
              This transaction will be mined and permanently added to the OrganChain blockchain. Once confirmed, this record cannot be altered.
            </p>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Back</button>
            <button onClick={handleConfirm} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: isSale ? 'linear-gradient(135deg,#f59e0b,#f97316)' : 'linear-gradient(135deg,#10b981,#06b6d4)' }}>
              <ShieldCheck size={14} /> Confirm + Mine Block
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style={{ background: isSale ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)', border: `2px solid ${isSale ? '#f59e0b' : '#10b981'}` }}>
            <CheckCircle2 size={30} style={{ color: isSale ? '#f59e0b' : '#10b981' }} />
          </div>
          <div>
            <p className="text-lg font-bold text-white mb-1">{isSale ? 'Purchase' : 'Claim'} Successful!</p>
            <p className="text-sm" style={{ color: '#94a3b8' }}>Transaction mined and recorded on the blockchain.</p>
          </div>
          <div className="p-3 rounded-xl text-left" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
            <p className="text-xs mb-2" style={{ color: '#64748b' }}>Blockchain Receipt</p>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: '#64748b' }}>Type</span>
                <span className="font-mono" style={{ color: '#22d3ee' }}>{isSale ? 'STEM_CELL_PURCHASE' : 'STEM_CELL_CLAIM'}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span style={{ color: '#64748b' }}>Block</span>
                <span className="text-white font-mono">mined ✓</span>
              </div>
              <div className="flex justify-between text-xs">
                <span style={{ color: '#64748b' }}>Status</span>
                <span className="text-emerald-400 font-medium">CONFIRMED</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-full py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg,#10b981,#06b6d4)' }}>
            Done
          </button>
        </motion.div>
      )}
    </div>
  )
}

export default function StemCellMarketplace() {
  const { blockchain, refreshChain, showToast, chainBlocks } = useApp()
  const [tab, setTab] = useState('browse')
  const [listings, setListings] = useState(INITIAL_LISTINGS)
  const [typeFilter, setTypeFilter] = useState('All')
  const [bloodFilter, setBloodFilter] = useState('All')
  const [listingTypeFilter, setListingTypeFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showListForm, setShowListForm] = useState(false)
  const [actionListing, setActionListing] = useState(null)
  const [transactions, setTransactions] = useState([
    { id: 'TX001', type: 'STEM_CELL_PURCHASE', listingId: 'ML009', sample: 'Induced Pluripotent (iPSC)', buyer: 'Dr. Aisha Patel', institution: 'Johns Hopkins', amount: 0, date: '2024-08-20', txHash: '0x2f1a...9c4b', status: 'CONFIRMED' },
    { id: 'TX002', type: 'STEM_CELL_SALE_LISTING', listingId: 'ML007', sample: 'Mesenchymal Stem Cells (MSC)', seller: 'Isabella Garcia', institution: 'Miami Transplant Institute', amount: 18750, date: '2024-06-08', txHash: '0xf7a3...2d9c', status: 'CONFIRMED' },
  ])

  const filtered = useMemo(() => listings.filter(l => {
    const q = search.toLowerCase()
    const matchQ = !q || l.donorName.toLowerCase().includes(q) || l.cellType.toLowerCase().includes(q) || l.hlaType.toLowerCase().includes(q)
    const matchType = typeFilter === 'All' || l.cellType === typeFilter
    const matchBlood = bloodFilter === 'All' || l.bloodType === bloodFilter
    const matchListing = listingTypeFilter === 'All' || l.listingType === listingTypeFilter
    return matchQ && matchType && matchBlood && matchListing
  }), [listings, search, typeFilter, bloodFilter, listingTypeFilter])

  const stats = useMemo(() => ({
    total: listings.length,
    available: listings.filter(l => l.status === 'Available').length,
    donations: listings.filter(l => l.listingType === 'Donation').length,
    sales: listings.filter(l => l.listingType === 'Sale').length,
    sold: listings.filter(l => l.status === 'Sold').length,
    totalValue: listings.filter(l => l.listingType === 'Sale').reduce((s, l) => s + l.price, 0),
  }), [listings])

  const handleList = (data) => {
    const newListing = {
      ...data,
      id: `ML${String(listings.length + 1).padStart(3, '0')}`,
      status: 'Available',
      listedDate: new Date().toISOString().split('T')[0],
      txHash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
    }
    setListings(prev => [newListing, ...prev])
    blockchain.addBlock({
      type: data.listingType === 'Sale' ? 'STEM_CELL_SALE_LISTING' : 'STEM_CELL_DONATION_LISTING',
      listingId: newListing.id,
      donorName: data.donorName,
      cellType: data.cellType,
      bloodType: data.bloodType,
      hlaType: data.hlaType,
      price: data.price,
      location: data.location,
      timestamp: new Date().toISOString(),
    })
    refreshChain()
    showToast(`${data.listingType === 'Sale' ? 'Sale listing' : 'Donation'} recorded on blockchain — ${newListing.id}`)
    setShowListForm(false)
    setTab('browse')
  }

  const handlePurchase = (listing, buyerInfo) => {
    setListings(prev => prev.map(l => l.id === listing.id ? { ...l, status: 'Sold' } : l))
    const txType = listing.listingType === 'Sale' ? 'STEM_CELL_PURCHASE' : 'STEM_CELL_CLAIM'
    const newTx = {
      id: `TX${String(transactions.length + 1).padStart(3, '0')}`,
      type: txType,
      listingId: listing.id,
      sample: listing.cellType,
      buyer: buyerInfo.buyerName,
      institution: buyerInfo.institution,
      purpose: buyerInfo.purpose,
      amount: listing.price,
      date: new Date().toISOString().split('T')[0],
      txHash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
      status: 'CONFIRMED',
    }
    setTransactions(prev => [newTx, ...prev])
    blockchain.addBlock({
      type: txType,
      ...newTx,
      donorName: listing.donorName,
      bloodType: listing.bloodType,
      hlaType: listing.hlaType,
      timestamp: new Date().toISOString(),
    })
    refreshChain()
    showToast(`${listing.listingType === 'Sale' ? 'Purchase' : 'Claim'} confirmed — transaction mined on blockchain`)
  }

  const tabStyle = (active) => ({
    background: active ? 'rgba(6,182,212,0.15)' : 'transparent',
    border: active ? '1px solid rgba(6,182,212,0.3)' : '1px solid transparent',
    color: active ? '#22d3ee' : '#64748b',
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Package} label="Total Listings" value={stats.total} sub={`${stats.available} available`} color="#06b6d4" index={0} />
        <StatCard icon={Gift} label="Donations" value={stats.donations} sub="Free to claim" color="#10b981" index={1} />
        <StatCard icon={Tag} label="For Sale" value={stats.sales} sub={`${stats.sold} sold`} color="#f59e0b" index={2} />
        <StatCard icon={TrendingUp} label="Market Value" value={`$${(stats.totalValue / 1000).toFixed(0)}K`} sub="Listed sale value" color="#8b5cf6" index={3} />
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
          {[
            { id: 'browse', label: 'Browse Market', icon: ShoppingCart },
            { id: 'transactions', label: 'Transactions', icon: Receipt },
          ].map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all" style={tabStyle(tab === id)}>
              <Icon size={14} /> {label}
              {id === 'transactions' && transactions.length > 0 && (
                <span className="ml-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold" style={{ background: 'rgba(6,182,212,0.2)', color: '#22d3ee' }}>{transactions.length}</span>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowListForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg,#10b981,#06b6d4)' }}
        >
          <Gift size={15} /> Donate / List
        </button>
      </div>

      {/* Browse Tab */}
      {tab === 'browse' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl" style={{ background: 'rgba(30,41,59,0.6)', border: '1px solid #334155' }}>
            {/* Search */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-48" style={{ background: '#0f172a', border: '1px solid #334155' }}>
              <Search size={13} style={{ color: '#475569' }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search donor, cell type, HLA..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-slate-600" />
            </div>

            {/* Listing type */}
            <div className="flex gap-1">
              {['All', 'Donation', 'Sale'].map(t => (
                <button key={t} onClick={() => setListingTypeFilter(t)} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={{
                  background: listingTypeFilter === t ? (t === 'Sale' ? 'rgba(245,158,11,0.15)' : t === 'Donation' ? 'rgba(16,185,129,0.15)' : 'rgba(6,182,212,0.15)') : '#0f172a',
                  border: listingTypeFilter === t ? (t === 'Sale' ? '1px solid rgba(245,158,11,0.3)' : t === 'Donation' ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(6,182,212,0.3)') : '1px solid #1e293b',
                  color: listingTypeFilter === t ? (t === 'Sale' ? '#f59e0b' : t === 'Donation' ? '#34d399' : '#22d3ee') : '#64748b',
                }}>{t === 'All' ? 'All Types' : t}</button>
              ))}
            </div>

            {/* Blood type */}
            <select value={bloodFilter} onChange={e => setBloodFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs text-white outline-none" style={{ background: '#0f172a', border: '1px solid #334155' }}>
              <option value="All">All Blood Types</option>
              {BLOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            {/* Cell type */}
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="px-3 py-1.5 rounded-lg text-xs text-white outline-none" style={{ background: '#0f172a', border: '1px solid #334155' }}>
              <option value="All">All Cell Types</option>
              {CELL_TYPES.map(t => <option key={t} value={t}>{t.replace(' (', ' \u2013 ').replace(')', '')}</option>)}
            </select>

            <span className="text-xs ml-auto" style={{ color: '#475569' }}>{filtered.length} listing{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="py-20 text-center rounded-2xl" style={{ border: '1px dashed #334155' }}>
              <Microscope size={32} className="mx-auto mb-3 opacity-30 text-slate-500" />
              <p className="text-sm" style={{ color: '#475569' }}>No listings match your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((listing, i) => (
                <ListingCard key={listing.id} listing={listing} index={i} onAction={setActionListing} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Transactions Tab */}
      {tab === 'transactions' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)' }}>
            <ShieldCheck size={14} className="text-cyan-400" />
            <p className="text-xs" style={{ color: '#94a3b8' }}>All transactions below are immutably recorded on the OrganChain blockchain. Hashes are verifiable on-chain.</p>
          </div>

          {transactions.length === 0 ? (
            <div className="py-20 text-center rounded-2xl" style={{ border: '1px dashed #334155' }}>
              <Receipt size={32} className="mx-auto mb-3 opacity-30 text-slate-500" />
              <p className="text-sm" style={{ color: '#475569' }}>No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((tx, i) => {
                const isSale = tx.type === 'STEM_CELL_PURCHASE'
                const isListing = tx.type.includes('LISTING')
                return (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 rounded-2xl flex items-center gap-4"
                    style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{
                      background: isSale ? 'rgba(245,158,11,0.15)' : isListing ? 'rgba(139,92,246,0.15)' : 'rgba(16,185,129,0.15)',
                    }}>
                      {isSale ? <ShoppingCart size={16} style={{ color: '#f59e0b' }} /> : isListing ? <Tag size={16} style={{ color: '#a78bfa' }} /> : <Gift size={16} className="text-emerald-400" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(6,182,212,0.1)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.2)' }}>{tx.type}</span>
                        <span className="text-xs" style={{ color: '#475569' }}>{tx.id}</span>
                      </div>
                      <p className="text-sm font-medium text-white truncate">{tx.sample}</p>
                      <p className="text-xs" style={{ color: '#64748b' }}>
                        {tx.buyer ? `${tx.buyer} · ${tx.institution}` : tx.seller ? `Listed by ${tx.seller}` : ''}
                      </p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold" style={{ color: tx.amount > 0 ? '#f59e0b' : '#34d399' }}>{formatPrice(tx.amount)}</p>
                      <p className="text-xs" style={{ color: '#475569' }}>{tx.date}</p>
                      <TxHashBadge hash={tx.txHash} />
                    </div>

                    <div className="flex-shrink-0">
                      <Badge label="APPROVED" size="xs" />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* List / Donate Modal */}
      <Modal isOpen={showListForm} onClose={() => setShowListForm(false)} title="List Stem Cell — Donate or Sell" maxWidth="max-w-2xl">
        <ListingForm onSubmit={handleList} onClose={() => setShowListForm(false)} />
      </Modal>

      {/* Purchase / Claim Modal */}
      <Modal
        isOpen={!!actionListing}
        onClose={() => setActionListing(null)}
        title={actionListing?.listingType === 'Sale' ? 'Purchase Stem Cell Sample' : 'Claim Donated Sample'}
        maxWidth="max-w-md"
      >
        <PurchaseModal
          listing={actionListing}
          onConfirm={handlePurchase}
          onClose={() => setActionListing(null)}
        />
      </Modal>
    </motion.div>
  )
}
