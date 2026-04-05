import { Router } from 'express'
import { donors, recipients, stemCells, organListings, marketplaceListings, matchHistory, shipments, blockchain } from '../data/store.js'

const router = Router()

router.get('/', (req, res) => {
  const now = new Date()
  const thirtyDaysAgo = new Date(now - 30 * 24 * 60 * 60 * 1000)

  // Monthly trend (last 6 months)
  const monthly = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
    return {
      month: d.toLocaleString('default', { month: 'short' }),
      donors: Math.floor(Math.random() * 8) + 3,
      matches: Math.floor(Math.random() * 5) + 1,
      shipments: Math.floor(Math.random() * 4) + 1,
    }
  })

  // Organ distribution
  const organDist = ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas', 'Corneas'].map(organ => ({
    organ,
    count: donors.filter(d => d.organs.includes(organ)).length,
  }))

  // Blood type distribution
  const bloodTypes = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']
  const bloodDist = bloodTypes.map(bt => ({
    type: bt,
    donors: donors.filter(d => d.bloodType === bt).length,
    recipients: recipients.filter(r => r.bloodType === bt).length,
  }))

  res.json({
    overview: {
      totalDonors: donors.length,
      totalRecipients: recipients.length,
      stemCellSamples: stemCells.length,
      successfulMatches: matchHistory.filter(m => m.status === 'COMPLETED').length,
      pendingMatches: matchHistory.filter(m => m.status === 'PENDING_REVIEW').length,
      activeShipments: shipments.filter(s => s.currentStageKey !== 'DELIVERED').length,
      deliveredShipments: shipments.filter(s => s.currentStageKey === 'DELIVERED').length,
      organListings: organListings.filter(o => o.status === 'Available').length,
      blockchainHeight: blockchain.getChain().length,
      chainValid: blockchain.isChainValid(),
    },
    urgencyBreakdown: {
      critical: recipients.filter(r => r.urgency === 'Critical').length,
      high: recipients.filter(r => r.urgency === 'High').length,
      medium: recipients.filter(r => r.urgency === 'Medium').length,
      low: recipients.filter(r => r.urgency === 'Low').length,
    },
    monthly,
    organDist,
    bloodDist,
    recentBlocks: blockchain.getChain().slice(-5).reverse().map(b => ({
      index: b.index,
      hash: b.hash.slice(0, 16) + '...',
      type: b.data?.type || 'UNKNOWN',
      timestamp: b.timestamp,
    })),
  })
})

export default router
