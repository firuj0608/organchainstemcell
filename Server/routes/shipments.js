import { Router } from 'express'
import { shipments, blockchain } from '../data/store.js'

const STAGES = ['HARVESTED','PRESERVED','DISPATCHED','IN_TRANSIT','ARRIVED','VERIFIED','DELIVERED']
const STAGE_INDEX = Object.fromEntries(STAGES.map((s, i) => [s, i]))

const router = Router()

router.get('/', (req, res) => {
  const { status, priority } = req.query
  let result = [...shipments]
  if (status === 'active')    result = result.filter(s => s.currentStageKey !== 'DELIVERED')
  if (status === 'delivered') result = result.filter(s => s.currentStageKey === 'DELIVERED')
  if (priority) result = result.filter(s => s.priority === priority)
  res.json(result)
})

router.get('/:id', (req, res) => {
  const shipment = shipments.find(s => s.id === req.params.id)
  if (!shipment) return res.status(404).json({ error: 'Shipment not found' })
  res.json(shipment)
})

router.post('/', (req, res) => {
  const { organType, bloodType, donorName, donorHospital, donorCity, recipientName, recipientHospital, recipientCity, priority, transport, courier, courierContact, temperature, viabilityHours, distance, notes } = req.body
  if (!organType || !donorName || !recipientName)
    return res.status(400).json({ error: 'organType, donorName, recipientName required' })

  const id = `SH${String(shipments.length + 1).padStart(3, '0')}`
  const now = new Date().toISOString()
  const txHash = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`

  const newShipment = {
    id, organType, bloodType, donorName, donorHospital, donorCity,
    recipientName, recipientHospital, recipientCity, priority,
    transport, courier, courierContact, temperature,
    viabilityHours: Number(viabilityHours) || 4,
    elapsedHours: 0, distance, notes,
    currentStageKey: 'HARVESTED',
    currentLocation: donorCity || donorHospital,
    eta: `~${Math.ceil((viabilityHours || 4) * 0.6)}h`,
    startedAt: now,
    steps: STAGES.map((key, i) => ({
      stageKey: key,
      done: i === 0,
      ts: i === 0 ? now : null,
      location: i === 0 ? donorHospital : i >= STAGES.length - 2 ? recipientHospital : null,
      txHash: i === 0 ? txHash : null,
    })),
  }
  shipments.push(newShipment)

  blockchain.addBlock({ type: 'ORGAN_SHIPMENT_INITIATED', shipmentId: id, organType, bloodType, donorName, donorHospital, recipientName, recipientHospital, priority, courier, createdBy: req.user.name || req.user.username, timestamp: now })
  blockchain.addBlock({ type: 'ORGAN_HARVESTED', shipmentId: id, organType, location: donorHospital, txHash, timestamp: now })

  req.app.get('io').emit('shipment:created', newShipment)
  res.status(201).json(newShipment)
})

router.put('/:id/advance', (req, res) => {
  const shipment = shipments.find(s => s.id === req.params.id)
  if (!shipment) return res.status(404).json({ error: 'Shipment not found' })

  const currentIdx = STAGE_INDEX[shipment.currentStageKey] ?? 0
  if (currentIdx >= STAGES.length - 1)
    return res.status(400).json({ error: 'Shipment already at final stage' })

  const nextStage = STAGES[currentIdx + 1]
  const now = new Date().toISOString()
  const txHash = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`

  shipment.currentStageKey = nextStage
  shipment.elapsedHours += 0.5
  shipment.steps = shipment.steps.map(step =>
    step.stageKey === nextStage ? { ...step, done: true, ts: now, txHash } : step
  )

  const block = blockchain.addBlock({ type: `ORGAN_${nextStage}`, shipmentId: shipment.id, organType: shipment.organType, stage: nextStage, location: shipment.steps.find(s => s.stageKey === nextStage)?.location || shipment.currentLocation, updatedBy: req.user.name || req.user.username, timestamp: now })

  req.app.get('io').emit('shipment:updated', { shipment, blockIndex: block.index, newStage: nextStage })
  res.json({ shipment, block })
})

export default router
