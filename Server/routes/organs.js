import { Router } from 'express'
import { organListings, blockchain } from '../data/store.js'

const router = Router()

router.get('/', (req, res) => {
  const { organType, bloodType, urgency, status = 'Available', search } = req.query
  let result = [...organListings]
  if (status !== 'all') result = result.filter(o => o.status === status)
  if (organType) result = result.filter(o => o.organType === organType)
  if (bloodType) result = result.filter(o => o.bloodType === bloodType)
  if (urgency) result = result.filter(o => o.urgency === urgency)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(o => o.donorName.toLowerCase().includes(q) || o.organType.toLowerCase().includes(q) || o.hospital.toLowerCase().includes(q))
  }
  res.json(result)
})

router.get('/:id', (req, res) => {
  const organ = organListings.find(o => o.id === req.params.id)
  if (!organ) return res.status(404).json({ error: 'Listing not found' })
  res.json(organ)
})

router.post('/', (req, res) => {
  const { organType, bloodType, donorName, donorAge, hospital, location, preservation, hlaType, urgency, certifiedBy, description, matchRequirements } = req.body
  if (!organType || !bloodType || !donorName) return res.status(400).json({ error: 'organType, bloodType, donorName required' })

  const VIABILITY = { Heart: '4–6 hrs', Liver: '12–24 hrs', Kidneys: '24–36 hrs', Lungs: '4–6 hrs', Pancreas: '12–24 hrs', Intestines: '6–10 hrs', Corneas: '7–14 days' }
  const newListing = {
    id: `OM${String(organListings.length + 1).padStart(3, '0')}`,
    organType, bloodType, donorName, donorAge: Number(donorAge), hospital, location, preservation,
    hlaType: hlaType || '', urgency, certifiedBy, description, matchRequirements: matchRequirements || '',
    listingType: 'Donation', price: 0, status: 'Available',
    viabilityWindow: VIABILITY[organType] || '—',
    listedDate: new Date().toISOString().split('T')[0],
    txHash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
  }
  organListings.push(newListing)

  const block = blockchain.addBlock({ type: 'ORGAN_DONATION_LISTING', listingId: newListing.id, organType, bloodType, donorName, hospital, hlaType, urgency, listedBy: req.user.name || req.user.username, timestamp: new Date().toISOString() })
  req.app.get('io').emit('organ:listed', { listing: newListing, blockIndex: block.index })
  res.status(201).json({ listing: newListing, block })
})

router.post('/:id/allocate', (req, res) => {
  const listing = organListings.find(o => o.id === req.params.id)
  if (!listing) return res.status(404).json({ error: 'Listing not found' })
  if (listing.status !== 'Available') return res.status(400).json({ error: 'Organ is not available' })

  const { recipientName, hospital: recHospital, surgeon, purpose } = req.body
  listing.status = 'Reserved'

  const block = blockchain.addBlock({ type: 'ORGAN_ALLOCATION_REQUEST', listingId: listing.id, organType: listing.organType, donorName: listing.donorName, recipientName, recipientHospital: recHospital, surgeon, bloodType: listing.bloodType, hlaType: listing.hlaType, allocatedBy: req.user.name || req.user.username, timestamp: new Date().toISOString() })
  req.app.get('io').emit('organ:allocated', { listingId: listing.id, organType: listing.organType, recipientName, blockIndex: block.index })
  res.json({ listing, block })
})

export default router
