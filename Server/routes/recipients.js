import { Router } from 'express'
import { recipients, blockchain } from '../data/store.js'

const router = Router()

router.get('/', (req, res) => {
  const { urgency, neededOrgan, search } = req.query
  let result = [...recipients]
  if (urgency)     result = result.filter(r => r.urgency === urgency)
  if (neededOrgan) result = result.filter(r => r.neededOrgan === neededOrgan)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(r => r.name.toLowerCase().includes(q) || r.hospital.toLowerCase().includes(q))
  }
  const urgencyOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 }
  result.sort((a, b) => (urgencyOrder[a.urgency] ?? 4) - (urgencyOrder[b.urgency] ?? 4))
  res.json(result)
})

router.get('/:id', (req, res) => {
  const recipient = recipients.find(r => r.id === req.params.id)
  if (!recipient) return res.status(404).json({ error: 'Recipient not found' })
  res.json(recipient)
})

router.post('/', (req, res) => {
  const { name, age, bloodType, neededOrgan, urgency, hospital, location, hlaType, diagnosis } = req.body
  if (!name || !bloodType || !neededOrgan || !urgency)
    return res.status(400).json({ error: 'name, bloodType, neededOrgan, and urgency are required' })

  const newRecipient = {
    id: `R${String(recipients.length + 1).padStart(3, '0')}`,
    name, age: Number(age), bloodType, neededOrgan, urgency,
    hospital, location, hlaType: hlaType || '', diagnosis: diagnosis || '',
    waitingSince: new Date().toISOString().split('T')[0],
  }
  recipients.push(newRecipient)

  const block = blockchain.addBlock({
    type: 'RECIPIENT_REGISTER',
    recipientId: newRecipient.id,
    recipientName: newRecipient.name,
    bloodType: newRecipient.bloodType,
    neededOrgan: newRecipient.neededOrgan,
    urgency: newRecipient.urgency,
    registrar: req.user.name || req.user.username,
    timestamp: new Date().toISOString(),
  })

  req.app.get('io').emit('recipient:added', { recipient: newRecipient, blockIndex: block.index })
  res.status(201).json({ recipient: newRecipient, block })
})

export default router
