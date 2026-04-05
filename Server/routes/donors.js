import { Router } from 'express'
import { donors, blockchain } from '../data/store.js'

const router = Router()

router.get('/', (req, res) => {
  const { status, bloodType, search } = req.query
  let result = [...donors]
  if (status) result = result.filter(d => d.status === status)
  if (bloodType) result = result.filter(d => d.bloodType === bloodType)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(d => d.name.toLowerCase().includes(q) || d.hospital.toLowerCase().includes(q) || d.location.toLowerCase().includes(q))
  }
  res.json(result)
})

router.get('/:id', (req, res) => {
  const donor = donors.find(d => d.id === req.params.id)
  if (!donor) return res.status(404).json({ error: 'Donor not found' })
  res.json(donor)
})

router.post('/', (req, res) => {
  const { name, age, bloodType, organs, location, hospital, hlaType } = req.body
  if (!name || !bloodType || !organs?.length)
    return res.status(400).json({ error: 'name, bloodType, and organs are required' })

  const newDonor = {
    id: `D${String(donors.length + 1).padStart(3, '0')}`,
    name, age: Number(age), bloodType, organs, location, hospital,
    hlaType: hlaType || '', status: 'Pending',
    registrationDate: new Date().toISOString().split('T')[0],
  }
  donors.push(newDonor)

  const block = blockchain.addBlock({
    type: 'DONOR_REGISTER',
    donorId: newDonor.id,
    donorName: newDonor.name,
    bloodType: newDonor.bloodType,
    organs: newDonor.organs,
    registrar: req.user.name || req.user.username,
    timestamp: new Date().toISOString(),
  })

  req.app.get('io').emit('donor:added', { donor: newDonor, blockIndex: block.index })
  res.status(201).json({ donor: newDonor, block })
})

router.patch('/:id/status', (req, res) => {
  const donor = donors.find(d => d.id === req.params.id)
  if (!donor) return res.status(404).json({ error: 'Donor not found' })
  donor.status = req.body.status
  req.app.get('io').emit('donor:updated', donor)
  res.json(donor)
})

export default router
