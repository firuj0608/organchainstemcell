import { Router } from 'express'
import { stemCells, marketplaceListings, blockchain } from '../data/store.js'

const router = Router()

router.get('/', (req, res) => {
  const { status, bloodType, cellType } = req.query
  let result = [...stemCells]
  if (status) result = result.filter(s => s.status === status)
  if (bloodType) result = result.filter(s => s.bloodType === bloodType)
  if (cellType) result = result.filter(s => s.cellType === cellType)
  res.json(result)
})

router.post('/', (req, res) => {
  const { donorName, cellType, bloodType, hlaType, volume, viability, location } = req.body
  if (!donorName || !cellType || !bloodType) return res.status(400).json({ error: 'donorName, cellType, bloodType required' })

  const today = new Date()
  const expiry = new Date(today)
  expiry.setFullYear(expiry.getFullYear() + 1)

  const newSample = {
    id: `SC${String(stemCells.length + 1).padStart(3, '0')}`,
    donorName, cellType, bloodType, hlaType: hlaType || '',
    volume: volume || '50mL', viability: viability || '95%',
    location: location || 'Central Cell Bank', status: 'Active',
    preservationDate: today.toISOString().split('T')[0],
    expiryDate: expiry.toISOString().split('T')[0],
  }
  stemCells.push(newSample)

  const block = blockchain.addBlock({ type: 'STEM_CELL_ADD', sampleId: newSample.id, donorName, cellType, bloodType, hlaType, facility: newSample.location, addedBy: req.user.name || req.user.username, timestamp: new Date().toISOString() })
  req.app.get('io').emit('stemcell:added', { sample: newSample, blockIndex: block.index })
  res.status(201).json({ sample: newSample, block })
})

router.get('/marketplace', (req, res) => {
  res.json(marketplaceListings)
})

export default router
