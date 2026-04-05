const variants = {
  Active:       { bg: 'rgba(16,185,129,0.15)',  border: 'rgba(16,185,129,0.3)',  text: '#34d399' },
  Pending:      { bg: 'rgba(234,179,8,0.15)',   border: 'rgba(234,179,8,0.3)',   text: '#fbbf24' },
  Matched:      { bg: 'rgba(6,182,212,0.15)',   border: 'rgba(6,182,212,0.3)',   text: '#22d3ee' },
  Expired:      { bg: 'rgba(239,68,68,0.15)',   border: 'rgba(239,68,68,0.3)',   text: '#f87171' },
  'Expiring Soon': { bg: 'rgba(234,179,8,0.15)', border: 'rgba(234,179,8,0.3)',  text: '#fbbf24' },
  Critical:     { bg: 'rgba(239,68,68,0.15)',   border: 'rgba(239,68,68,0.3)',   text: '#f87171' },
  High:         { bg: 'rgba(249,115,22,0.15)',  border: 'rgba(249,115,22,0.3)',  text: '#fb923c' },
  Medium:       { bg: 'rgba(234,179,8,0.15)',   border: 'rgba(234,179,8,0.3)',   text: '#fbbf24' },
  Low:          { bg: 'rgba(16,185,129,0.15)',  border: 'rgba(16,185,129,0.3)',  text: '#34d399' },
  APPROVED:     { bg: 'rgba(16,185,129,0.15)',  border: 'rgba(16,185,129,0.3)',  text: '#34d399' },
  PENDING_REVIEW: { bg: 'rgba(234,179,8,0.15)', border: 'rgba(234,179,8,0.3)', text: '#fbbf24' },
}

export default function Badge({ label, size = 'sm' }) {
  const style = variants[label] || { bg: 'rgba(100,116,139,0.15)', border: 'rgba(100,116,139,0.3)', text: '#94a3b8' }
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${padding}`}
      style={{ background: style.bg, border: `1px solid ${style.border}`, color: style.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: style.text }} />
      {label}
    </span>
  )
}
