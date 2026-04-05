import { Router } from 'express'
import { donors, recipients, matchHistory, blockchain } from '../data/store.js'

const BLOOD_COMPAT = {
  'O-': ['O-','O+','A-','A+','B-','B+','AB-','AB+'],
  'O+': ['O+','A+','B+','AB+'],
  'A-': ['A-','A+','AB-','AB+'],
  'A+': ['A+','AB+'],
  'B-': ['B-','B+','AB-','AB+'],
  'B+': ['B+','AB+'],
  'AB-': ['AB-','AB+'],
  'AB+': ['AB+'],
}

function calcScore(donor, recipient) {
  if (!BLOOD_COMPAT[donor.bloodType]?.includes(recipient.bloodType)) return 0
  let score = 60
  // HLA matching (simplified)
  const dHla = donor.hlaType?.split('-') || []
  const rHla = recipient.hlaType?.split('-') || []
  const matches = dHla.filter(a => rHla.includes(a)).length
  score += Math.min(matches * 5, 25)
  // Age proximity
  const ageDiff = Math.abs((donor.age || 35) - (recipient.age || 35))
  if (ageDiff < 10) score += 10
  else if (ageDiff < 20) score += 5
  // Urgency boost
  if (recipient.urgency === 'Critical') score += 5
  return Math.min(score, 100)
}

const router = Router()

router.get('/recipients/:recipientId', (req, res) => {
  const recipient = recipients.find(r => r.id === req.params.recipientId)
  if (!recipient) return res.status(404).json({ error: 'Recipient not found' })

  const matches = donors
    .filter(d => d.status !== 'Matched' && d.organs.includes(recipient.neededOrgan))
    .map(d => ({ donor: d, score: calcScore(d, recipient) }))
    .filter(m => m.score > 0)
    .sort((a, b) => b.score - a.score)

  res.json({ recipient, matches })
})

router.post('/confirm', (req, res) => {
  const { donorId, recipientId, organ, score } = req.body
  const donor = donors.find(d => d.id === donorId)
  const recipient = recipients.find(r => r.id === recipientId)
  if (!donor || !recipient) return res.status(404).json({ error: 'Donor or recipient not found' })

  const matchRecord = {
    matchId: `M${String(matchHistory.length + 1).padStart(3, '0')}`,
    donorId, donorName: donor.name,
    recipientId, recipientName: recipient.name,
    organ, compatibilityScore: score,
    timestamp: new Date().toISOString(),
    status: 'PENDING_REVIEW',
    confirmedBy: req.user.name || req.user.username,
  }
  matchHistory.push(matchRecord)
  donor.status = 'Matched'

  const block = blockchain.addBlock({ type: 'ORGAN_MATCH', ...matchRecord })
  req.app.get('io').emit('match:initiated', { match: matchRecord, blockIndex: block.index })
  res.status(201).json({ match: matchRecord, block })
})

router.get('/', (req, res) => res.json(matchHistory))

export default router
