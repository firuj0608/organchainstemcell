import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useOutletContext } from 'react-router-dom'
import { GitMerge, ChevronRight, CheckCircle2, XCircle, MapPin, Clock, Heart, AlertTriangle, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { rankDonorsForRecipient } from '../utils/matching'
import Modal from '../components/UI/Modal'
import Badge from '../components/UI/Badge'
import CompatibilityBar from '../components/UI/CompatibilityBar'

const urgencyOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 }
const urgencyColors = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#10b981' }

function MatchFactors({ breakdown, donor, recipient }) {
  const factors = [
    { label: 'Blood Type', score: breakdown.bloodType?.score || 0, compatible: breakdown.bloodType?.compatible, icon: '🩸' },
    { label: 'HLA Matching', score: breakdown.hla?.score || 0, icon: '🧬' },
    { label: 'Location', score: breakdown.location?.score || 0, icon: '📍' },
    { label: 'Age Compatibility', score: breakdown.age?.score || 0, icon: '👤' },
  ]
  return (
    <div className="space-y-2">
      {factors.map(f => (
        <div key={f.label} className="flex items-center gap-3">
          <span className="text-sm w-5">{f.icon}</span>
          <span className="text-xs w-32 flex-shrink-0" style={{ color: '#94a3b8' }}>{f.label}</span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: '#1e293b' }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${f.score}%`, background: f.score >= 70 ? '#10b981' : f.score >= 40 ? '#f59e0b' : '#ef4444' }} />
          </div>
          <span className="text-xs w-10 text-right font-medium" style={{ color: f.score >= 70 ? '#34d399' : f.score >= 40 ? '#fbbf24' : '#f87171' }}>{f.score}%</span>
          {f.compatible !== undefined && (
            f.compatible
              ? <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />
              : <XCircle size={14} className="text-red-400 flex-shrink-0" />
          )}
        </div>
      ))}
    </div>
  )
}

export default function OrganMatching() {
  const { recipients, donors, initiateMatch } = useApp()
  const { searchQuery } = useOutletContext() || {}
  const [selectedRecipient, setSelectedRecipient] = useState(null)
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [confirmMatch, setConfirmMatch] = useState(null)
  const [urgencyFilter, setUrgencyFilter] = useState('All')
  const [matchesExpanded, setMatchesExpanded] = useState(null)

  const sortedRecipients = [...recipients]
    .filter(r => {
      const q = (searchQuery || '').toLowerCase()
      const matchSearch = !q || r.name.toLowerCase().includes(q) || r.neededOrgan.toLowerCase().includes(q)
      const matchUrgency = urgencyFilter === 'All' || r.urgency === urgencyFilter
      return matchSearch && matchUrgency
    })
    .sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency])

  const matches = selectedRecipient ? rankDonorsForRecipient(selectedRecipient, donors) : []

  const handleInitiateMatch = () => {
    if (!confirmMatch) return
    initiateMatch(confirmMatch.donor, selectedRecipient, selectedRecipient.neededOrgan, confirmMatch.score)
    setConfirmMatch(null)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 h-full">
      {/* Recipients Panel */}
      <div className="w-80 flex-shrink-0 flex flex-col gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {['All', 'Critical', 'High', 'Medium', 'Low'].map(u => (
            <button key={u} onClick={() => setUrgencyFilter(u)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
              style={{
                background: urgencyFilter === u ? `${urgencyColors[u] || 'rgba(6,182,212,1)'}22` : '#1e293b',
                border: urgencyFilter === u ? `1px solid ${urgencyColors[u] || '#06b6d4'}55` : '1px solid #334155',
                color: urgencyFilter === u ? (urgencyColors[u] || '#22d3ee') : '#64748b',
              }}>{u}</button>
          ))}
        </div>

        <div className="space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 220px)' }}>
          {sortedRecipients.map(r => {
            const urgColor = urgencyColors[r.urgency] || '#64748b'
            const isSelected = selectedRecipient?.id === r.id
            return (
              <motion.div
                key={r.id}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedRecipient(r)}
                className="p-3 rounded-xl cursor-pointer transition-all"
                style={{
                  background: isSelected ? `${urgColor}18` : 'rgba(30,41,59,0.7)',
                  border: isSelected ? `1px solid ${urgColor}55` : '1px solid #334155',
                  boxShadow: isSelected ? `0 0 20px ${urgColor}15` : 'none',
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold" style={{ background: `${urgColor}25`, color: urgColor }}>
                      {r.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white leading-none">{r.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#475569' }}>{r.id}</p>
                    </div>
                  </div>
                  <Badge label={r.urgency} size="xs" />
                </div>
                <div className="flex items-center gap-3 text-xs" style={{ color: '#64748b' }}>
                  <span className="font-semibold" style={{ color: '#06b6d4' }}>{r.neededOrgan}</span>
                  <span>·</span>
                  <span>{r.bloodType}</span>
                  <span>·</span>
                  <span>{r.location}</span>
                </div>
                {isSelected && (
                  <div className="mt-2 flex items-center gap-1 text-xs" style={{ color: urgColor }}>
                    <Zap size={11} />
                    <span>{matches.length} potential match{matches.length !== 1 ? 'es' : ''}</span>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Matches Panel */}
      <div className="flex-1">
        {!selectedRecipient ? (
          <div className="h-full flex flex-col items-center justify-center" style={{ color: '#334155' }}>
            <GitMerge size={48} className="mb-4 opacity-40" />
            <p className="text-lg font-medium" style={{ color: '#475569' }}>Select a recipient to view matches</p>
            <p className="text-sm mt-1" style={{ color: '#334155' }}>Click any recipient from the left panel</p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Recipient Summary */}
            <div className="p-4 rounded-2xl flex items-center gap-4" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
              <div>
                <p className="text-xs" style={{ color: '#64748b' }}>Finding matches for</p>
                <p className="text-lg font-bold text-white">{selectedRecipient.name}</p>
                <p className="text-sm" style={{ color: '#94a3b8' }}>{selectedRecipient.neededOrgan} · {selectedRecipient.bloodType} · {selectedRecipient.urgency} urgency</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-3xl font-bold" style={{ color: matches.length > 0 ? '#10b981' : '#ef4444' }}>{matches.length}</p>
                <p className="text-xs" style={{ color: '#64748b' }}>Compatible matches</p>
              </div>
            </div>

            {/* Match Cards */}
            <div className="space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 320px)' }}>
              {matches.length === 0 && (
                <div className="py-12 text-center rounded-2xl" style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid #334155' }}>
                  <AlertTriangle size={32} className="mx-auto mb-2 text-yellow-500 opacity-60" />
                  <p className="text-sm" style={{ color: '#64748b' }}>No compatible donors found for {selectedRecipient.neededOrgan} with blood type {selectedRecipient.bloodType}</p>
                </div>
              )}
              {matches.map((m, i) => {
                const scoreColor = m.score >= 80 ? '#10b981' : m.score >= 60 ? '#06b6d4' : m.score >= 40 ? '#f59e0b' : '#ef4444'
                const expanded = matchesExpanded === m.donor.id
                return (
                  <motion.div
                    key={m.donor.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl overflow-hidden"
                    style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}
                  >
                    <div className="p-4 flex items-center gap-4 cursor-pointer" onClick={() => setMatchesExpanded(expanded ? null : m.donor.id)}>
                      {/* Rank */}
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: i === 0 ? 'rgba(16,185,129,0.2)' : '#0f172a', color: i === 0 ? '#34d399' : '#475569', border: `1px solid ${i === 0 ? 'rgba(16,185,129,0.4)' : '#1e293b'}` }}>
                        #{i + 1}
                      </div>
                      {/* Donor Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-white">{m.donor.name}</p>
                          <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171' }}>{m.donor.bloodType}</span>
                          <Badge label={m.donor.status} size="xs" />
                        </div>
                        <div className="flex items-center gap-3 text-xs" style={{ color: '#64748b' }}>
                          <span className="flex items-center gap-1"><MapPin size={10} /> {m.donor.location}</span>
                          <span>Age {m.donor.age}</span>
                        </div>
                        <div className="mt-2">
                          <CompatibilityBar score={m.score} showLabel={false} />
                        </div>
                      </div>
                      {/* Score */}
                      <div className="text-right flex-shrink-0">
                        <div className="text-2xl font-bold" style={{ color: scoreColor }}>{m.score}%</div>
                        <div className="text-xs" style={{ color: scoreColor }}>{m.matchQuality}</div>
                      </div>
                      <ChevronRight size={16} style={{ color: '#475569', transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ borderTop: '1px solid #334155' }}
                        >
                          <div className="p-4 space-y-4">
                            <MatchFactors breakdown={m.breakdown} donor={m.donor} recipient={selectedRecipient} />
                            <div className="grid grid-cols-2 gap-2 text-xs" style={{ color: '#64748b' }}>
                              <div className="p-2 rounded-lg" style={{ background: '#0f172a' }}>
                                <p className="mb-0.5">HLA Type (Donor)</p>
                                <p className="font-mono text-white text-xs">{m.donor.hlaType || 'N/A'}</p>
                              </div>
                              <div className="p-2 rounded-lg" style={{ background: '#0f172a' }}>
                                <p className="mb-0.5">HLA Type (Recipient)</p>
                                <p className="font-mono text-white text-xs">{selectedRecipient.hlaType || 'N/A'}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => setConfirmMatch(m)}
                              disabled={m.donor.status === 'Matched'}
                              className="w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                              style={{ background: m.donor.status !== 'Matched' ? 'linear-gradient(135deg,#06b6d4,#10b981)' : '#334155' }}
                            >
                              <GitMerge size={15} />
                              {m.donor.status === 'Matched' ? 'Already Matched' : 'Initiate Match — Add to Blockchain'}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      <Modal isOpen={!!confirmMatch} onClose={() => setConfirmMatch(null)} title="Confirm Match Initiation">
        {confirmMatch && (
          <div className="p-6 space-y-4">
            <div className="p-4 rounded-xl text-center" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <div className="text-3xl font-bold mb-1" style={{ color: '#10b981' }}>{confirmMatch.score}%</div>
              <div className="text-sm text-white">{confirmMatch.matchQuality} Compatibility</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                <p className="text-xs mb-1" style={{ color: '#64748b' }}>Donor</p>
                <p className="text-sm font-semibold text-white">{confirmMatch.donor.name}</p>
                <p className="text-xs" style={{ color: '#94a3b8' }}>{confirmMatch.donor.bloodType} · {confirmMatch.donor.location}</p>
              </div>
              <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                <p className="text-xs mb-1" style={{ color: '#64748b' }}>Recipient</p>
                <p className="text-sm font-semibold text-white">{selectedRecipient?.name}</p>
                <p className="text-xs" style={{ color: '#94a3b8' }}>{selectedRecipient?.bloodType} · {selectedRecipient?.location}</p>
              </div>
            </div>
            <p className="text-sm" style={{ color: '#94a3b8' }}>
              This will create a new blockchain transaction recording this organ match. The donor will be marked as "Matched".
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmMatch(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium" style={{ background: '#1e293b', border: '1px solid #334155', color: '#94a3b8' }}>Cancel</button>
              <button onClick={handleInitiateMatch} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#10b981)' }}>Confirm + Record on Blockchain</button>
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  )
}
