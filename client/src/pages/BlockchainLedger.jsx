import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutGrid, CheckCircle2, AlertCircle, Copy, Check, ChevronDown, ChevronUp, Hash, Clock, Database, Link2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/UI/Modal'

const txTypeColors = {
  GENESIS:            { bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)', text: '#a78bfa' },
  DONOR_REGISTER:     { bg: 'rgba(6,182,212,0.15)',  border: 'rgba(6,182,212,0.3)',  text: '#22d3ee' },
  RECIPIENT_REGISTER: { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)', text: '#34d399' },
  ORGAN_MATCH:        { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', text: '#fbbf24' },
  STEM_CELL_ADD:      { bg: 'rgba(236,72,153,0.15)', border: 'rgba(236,72,153,0.3)', text: '#f472b6' },
  STEM_CELL_MATCH:    { bg: 'rgba(20,184,166,0.15)', border: 'rgba(20,184,166,0.3)', text: '#2dd4bf' },
}

function TxTypeBadge({ type }) {
  const style = txTypeColors[type] || { bg: 'rgba(100,116,139,0.15)', border: 'rgba(100,116,139,0.3)', text: '#94a3b8' }
  return (
    <span className="px-2 py-0.5 rounded-md text-xs font-mono font-medium" style={{ background: style.bg, border: `1px solid ${style.border}`, color: style.text }}>
      {(type || 'UNKNOWN').replace(/_/g, ' ')}
    </span>
  )
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button onClick={handleCopy} className="p-1 rounded transition-colors hover:bg-slate-700" title="Copy hash">
      {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} style={{ color: '#475569' }} />}
    </button>
  )
}

function BlockCard({ block, index, onSelect }) {
  const [expanded, setExpanded] = useState(false)
  const type = block.data?.type || 'GENESIS'
  const typeStyle = txTypeColors[type] || txTypeColors.GENESIS

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.06, 0.6) }}
      className="rounded-2xl overflow-hidden"
      style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}
    >
      {/* Block Header */}
      <div
        className="p-4 cursor-pointer flex items-start gap-4"
        onClick={() => setExpanded(e => !e)}
      >
        {/* Block Number */}
        <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm"
          style={{ background: `${typeStyle.bg}`, border: `1px solid ${typeStyle.border}`, color: typeStyle.text }}>
          #{block.index}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <TxTypeBadge type={type} />
            <span className="text-xs" style={{ color: '#475569' }}>Nonce: {block.nonce}</span>
          </div>
          <div className="flex items-center gap-1.5 mb-1">
            <Hash size={11} style={{ color: '#475569' }} />
            <span className="font-mono text-xs text-white">{block.hash.slice(0, 20)}...</span>
            <CopyButton text={block.hash} />
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={11} style={{ color: '#475569' }} />
            <span className="text-xs" style={{ color: '#64748b' }}>
              {new Date(block.timestamp).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={e => { e.stopPropagation(); onSelect(block) }}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
            style={{ background: '#0f172a', border: '1px solid #1e293b', color: '#94a3b8' }}
          >
            Details
          </button>
          {expanded ? <ChevronUp size={14} style={{ color: '#475569' }} /> : <ChevronDown size={14} style={{ color: '#475569' }} />}
        </div>
      </div>

      {/* Expanded */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ borderTop: '1px solid #1e293b' }}
          >
            <div className="p-4 space-y-3">
              {/* Hashes */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Hash size={11} className="text-cyan-400" />
                    <span className="text-xs font-medium text-cyan-400">Block Hash</span>
                    <CopyButton text={block.hash} />
                  </div>
                  <p className="font-mono text-xs break-all" style={{ color: '#94a3b8' }}>{block.hash}</p>
                </div>
                <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Link2 size={11} style={{ color: '#475569' }} />
                    <span className="text-xs font-medium" style={{ color: '#64748b' }}>Previous Hash</span>
                    <CopyButton text={block.previousHash} />
                  </div>
                  <p className="font-mono text-xs break-all" style={{ color: '#64748b' }}>{block.previousHash}</p>
                </div>
              </div>

              {/* Transaction Data */}
              <div className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                <div className="flex items-center gap-1.5 mb-2">
                  <Database size={11} style={{ color: '#475569' }} />
                  <span className="text-xs font-medium" style={{ color: '#64748b' }}>Transaction Data</span>
                </div>
                <pre className="text-xs font-mono overflow-x-auto" style={{ color: '#94a3b8', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                  {JSON.stringify(block.data, null, 2)}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function BlockchainLedger() {
  const { chainBlocks, isChainValid } = useApp()
  const [selectedBlock, setSelectedBlock] = useState(null)
  const [txTypeFilter, setTxTypeFilter] = useState('All')

  const chainValid = isChainValid()
  const allBlocks = [...chainBlocks].reverse()

  const filtered = allBlocks.filter(b => {
    if (txTypeFilter === 'All') return true
    return b.data?.type === txTypeFilter
  })

  const txTypes = ['All', 'GENESIS', 'DONOR_REGISTER', 'RECIPIENT_REGISTER', 'ORGAN_MATCH', 'STEM_CELL_ADD', 'STEM_CELL_MATCH']

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {/* Chain Status */}
      <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid #334155' }}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${chainValid ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
          {chainValid
            ? <CheckCircle2 size={22} className="text-emerald-400" />
            : <AlertCircle size={22} className="text-red-400" />
          }
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-lg font-bold ${chainValid ? 'text-emerald-400' : 'text-red-400'}`}>
              {chainValid ? 'Chain Integrity: Valid' : 'Chain Integrity: INVALID'}
            </span>
          </div>
          <p className="text-sm" style={{ color: '#64748b' }}>
            {chainBlocks.length} total blocks · All hashes verified · PoW difficulty: 2
          </p>
        </div>
        <div className="ml-auto grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'Total Blocks', value: chainBlocks.length },
            { label: 'Transactions', value: chainBlocks.length - 1 },
            { label: 'Chain Size', value: `${(JSON.stringify(chainBlocks).length / 1024).toFixed(1)} KB` },
          ].map(s => (
            <div key={s.label}>
              <p className="text-lg font-bold text-white">{s.value}</p>
              <p className="text-xs" style={{ color: '#475569' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {txTypes.map(t => {
          const style = t !== 'All' ? (txTypeColors[t] || {}) : {}
          const isActive = txTypeFilter === t
          return (
            <button key={t} onClick={() => setTxTypeFilter(t)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all"
              style={{
                background: isActive ? (style.bg || 'rgba(6,182,212,0.15)') : '#1e293b',
                border: isActive ? `1px solid ${style.border || 'rgba(6,182,212,0.4)'}` : '1px solid #334155',
                color: isActive ? (style.text || '#22d3ee') : '#64748b',
              }}
            >{t.replace(/_/g, ' ')}</button>
          )
        })}
      </div>

      {/* Chain Visualization */}
      <div className="space-y-2">
        {filtered.map((block, i) => (
          <div key={block.index}>
            <BlockCard block={block} index={i} onSelect={setSelectedBlock} />
            {i < filtered.length - 1 && (
              <div className="flex justify-center my-1">
                <div className="w-0.5 h-4" style={{ background: 'linear-gradient(180deg,#334155,transparent)' }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 text-center rounded-2xl" style={{ border: '1px dashed #334155' }}>
          <LayoutGrid size={32} className="mx-auto mb-2 text-slate-600 opacity-50" />
          <p className="text-sm" style={{ color: '#475569' }}>No transactions of this type</p>
        </div>
      )}

      {/* Block Detail Modal */}
      <Modal isOpen={!!selectedBlock} onClose={() => setSelectedBlock(null)} title={`Block #${selectedBlock?.index} — Full Details`} maxWidth="max-w-2xl">
        {selectedBlock && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { label: 'Block Index', value: `#${selectedBlock.index}` },
                { label: 'Nonce', value: selectedBlock.nonce },
                { label: 'Timestamp', value: new Date(selectedBlock.timestamp).toLocaleString() },
                { label: 'Transaction Type', value: selectedBlock.data?.type || 'GENESIS' },
              ].map(f => (
                <div key={f.label} className="p-3 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
                  <p className="text-xs mb-1" style={{ color: '#64748b' }}>{f.label}</p>
                  <p className="font-medium text-white">{String(f.value)}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-cyan-400">Block Hash</span>
                <CopyButton text={selectedBlock.hash} />
              </div>
              <p className="font-mono text-xs break-all" style={{ color: '#94a3b8' }}>{selectedBlock.hash}</p>
            </div>

            <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium" style={{ color: '#64748b' }}>Previous Hash</span>
                <CopyButton text={selectedBlock.previousHash} />
              </div>
              <p className="font-mono text-xs break-all" style={{ color: '#64748b' }}>{selectedBlock.previousHash}</p>
            </div>

            <div className="p-4 rounded-xl" style={{ background: '#0f172a', border: '1px solid #1e293b' }}>
              <p className="text-xs font-medium mb-3" style={{ color: '#64748b' }}>Full Transaction Data</p>
              <pre className="text-xs font-mono overflow-auto max-h-64" style={{ color: '#94a3b8', whiteSpace: 'pre-wrap' }}>
                {JSON.stringify(selectedBlock.data, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  )
}
