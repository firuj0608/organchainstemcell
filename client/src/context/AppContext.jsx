import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { io } from 'socket.io-client'
import { Blockchain } from '../utils/blockchain'
import { donorsAPI, recipientsAPI, stemcellsAPI, matchingAPI, blockchainAPI } from '../services/api'

const AppContext = createContext(null)

// Client-side blockchain for instant UI feedback (also synced to server)
const localChain = new Blockchain()

export function AppProvider({ children }) {
  // ── Data state ────────────────────────────────────────────────────────────
  const [donors,       setDonors]       = useState([])
  const [recipients,   setRecipients]   = useState([])
  const [stemCells,    setStemCells]    = useState([])
  const [matchHistory, setMatchHistory] = useState([])
  const [chainBlocks,  setChainBlocks]  = useState([])
  const [toasts,       setToasts]       = useState([])
  const [apiLoading,   setApiLoading]   = useState(true)
  const [onlineUsers,  setOnlineUsers]  = useState([])
  const socketRef = useRef(null)

  // ── Socket.io setup ───────────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('token')
    const user  = JSON.parse(localStorage.getItem('user') || 'null')
    if (!token) return

    const socket = io('http://localhost:3001', { auth: { token } })
    socketRef.current = socket

    socket.on('connect', () => {
      if (user) socket.emit('user:identify', { name: user.name, role: user.role })
    })

    socket.on('users:online',   users  => setOnlineUsers(users))
    socket.on('donor:added',    ({ donor }) => setDonors(prev => prev.find(d => d.id === donor.id) ? prev : [...prev, donor]))
    socket.on('recipient:added',({ recipient }) => setRecipients(prev => prev.find(r => r.id === recipient.id) ? prev : [...prev, recipient]))
    socket.on('stemcell:added', ({ sample }) => setStemCells(prev => prev.find(s => s.id === sample.id) ? prev : [...prev, sample]))
    socket.on('match:initiated',({ match }) => setMatchHistory(prev => prev.find(m => m.matchId === match.matchId) ? prev : [...prev, match]))
    socket.on('block:mined',    () => refreshChainFromServer())
    socket.on('donor:updated',  (donor) => setDonors(prev => prev.map(d => d.id === donor.id ? donor : d)))

    return () => socket.disconnect()
  }, [])

  // ── Fetch initial data from API ───────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { setApiLoading(false); return }

    Promise.allSettled([
      donorsAPI.getAll(),
      recipientsAPI.getAll(),
      stemcellsAPI.getAll(),
      matchingAPI.history(),
      blockchainAPI.getChain({ limit: 50 }),
    ]).then(([d, r, s, m, bc]) => {
      if (d.status === 'fulfilled')  setDonors(d.value.data)
      if (r.status === 'fulfilled')  setRecipients(r.value.data)
      if (s.status === 'fulfilled')  setStemCells(s.value.data)
      if (m.status === 'fulfilled')  setMatchHistory(m.value.data)
      if (bc.status === 'fulfilled') setChainBlocks(bc.value.data.blocks || [])
    }).finally(() => setApiLoading(false))
  }, [])

  // ── Blockchain helpers ────────────────────────────────────────────────────
  const refreshChain = useCallback(() => {
    setChainBlocks([...localChain.getChain()])
  }, [])

  const refreshChainFromServer = useCallback(() => {
    blockchainAPI.getChain({ limit: 50 })
      .then(res => setChainBlocks(res.data.blocks || []))
      .catch(() => {})
  }, [])

  // blockchain object for pages that call blockchain.addBlock() directly
  const blockchain = {
    addBlock: (data) => {
      const block = localChain.addBlock(data)
      // Also sync to server (fire-and-forget)
      const token = localStorage.getItem('token')
      if (token) blockchainAPI.mine(data).then(() => refreshChainFromServer()).catch(() => {})
      return block
    },
    isChainValid: () => localChain.isChainValid(),
    getChain: () => localChain.getChain(),
  }

  // ── Toast ────────────────────────────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  // ── Mutations ─────────────────────────────────────────────────────────────
  const addDonor = useCallback(async (donorData) => {
    try {
      const res = await donorsAPI.create(donorData)
      const { donor } = res.data
      setDonors(prev => [...prev, donor])
      showToast(`Donor ${donor.name} registered on blockchain`)
      refreshChainFromServer()
      return donor
    } catch (e) {
      // Fallback: local only
      const donor = { ...donorData, id: `D${String(donors.length + 1).padStart(3, '0')}`, registrationDate: new Date().toISOString().split('T')[0], status: 'Pending' }
      setDonors(prev => [...prev, donor])
      blockchain.addBlock({ type: 'DONOR_REGISTER', donorId: donor.id, donorName: donor.name, bloodType: donor.bloodType, organs: donor.organs, timestamp: new Date().toISOString() })
      refreshChain()
      showToast(`Donor ${donor.name} registered (offline mode)`)
      return donor
    }
  }, [donors.length, refreshChain, refreshChainFromServer, showToast])

  const addRecipient = useCallback(async (recipientData) => {
    try {
      const res = await recipientsAPI.create(recipientData)
      const { recipient } = res.data
      setRecipients(prev => [...prev, recipient])
      showToast(`Recipient ${recipient.name} registered on blockchain`)
      refreshChainFromServer()
      return recipient
    } catch {
      const recipient = { ...recipientData, id: `R${String(recipients.length + 1).padStart(3, '0')}`, waitingSince: new Date().toISOString().split('T')[0] }
      setRecipients(prev => [...prev, recipient])
      blockchain.addBlock({ type: 'RECIPIENT_REGISTER', recipientId: recipient.id, recipientName: recipient.name, bloodType: recipient.bloodType, neededOrgan: recipient.neededOrgan, urgency: recipient.urgency, timestamp: new Date().toISOString() })
      refreshChain()
      showToast(`Recipient ${recipient.name} registered (offline mode)`)
      return recipient
    }
  }, [recipients.length, refreshChain, refreshChainFromServer, showToast])

  const addStemCell = useCallback(async (sampleData) => {
    try {
      const res = await stemcellsAPI.create(sampleData)
      const { sample } = res.data
      setStemCells(prev => [...prev, sample])
      showToast(`Stem cell sample ${sample.id} added to bank`)
      refreshChainFromServer()
      return sample
    } catch {
      const sample = { ...sampleData, id: `SC${String(stemCells.length + 1).padStart(3, '0')}`, preservationDate: new Date().toISOString().split('T')[0], status: 'Active' }
      setStemCells(prev => [...prev, sample])
      blockchain.addBlock({ type: 'STEM_CELL_ADD', sampleId: sample.id, donorName: sample.donorName, cellType: sample.cellType, bloodType: sample.bloodType, timestamp: new Date().toISOString() })
      refreshChain()
      showToast(`Sample ${sample.id} added (offline mode)`)
      return sample
    }
  }, [stemCells.length, refreshChain, refreshChainFromServer, showToast])

  const initiateMatch = useCallback(async (donor, recipient, organ, score) => {
    try {
      const res = await matchingAPI.confirm({ donorId: donor.id, recipientId: recipient.id, organ, score })
      const { match } = res.data
      setMatchHistory(prev => [...prev, match])
      setDonors(prev => prev.map(d => d.id === donor.id ? { ...d, status: 'Matched' } : d))
      showToast(`Match confirmed: ${donor.name} → ${recipient.name} (${organ})`)
      refreshChainFromServer()
      return match
    } catch {
      const matchRecord = { matchId: `M${String(matchHistory.length + 1).padStart(3, '0')}`, donorId: donor.id, donorName: donor.name, recipientId: recipient.id, recipientName: recipient.name, organ, compatibilityScore: score, timestamp: new Date().toISOString(), status: 'PENDING_REVIEW' }
      setMatchHistory(prev => [...prev, matchRecord])
      setDonors(prev => prev.map(d => d.id === donor.id ? { ...d, status: 'Matched' } : d))
      blockchain.addBlock({ type: 'ORGAN_MATCH', ...matchRecord })
      refreshChain()
      showToast(`Match initiated: ${donor.name} → ${recipient.name} (offline mode)`)
      return matchRecord
    }
  }, [matchHistory.length, donors, refreshChain, refreshChainFromServer, showToast])

  return (
    <AppContext.Provider value={{
      // Data
      donors, recipients, stemCells, matchHistory, chainBlocks, toasts, onlineUsers,
      // State
      apiLoading,
      // Blockchain
      blockchain, refreshChain, refreshChainFromServer,
      isChainValid: () => localChain.isChainValid(),
      // Mutations
      addDonor, addRecipient, addStemCell, initiateMatch,
      // UI
      showToast, dismissToast,
      // Socket
      socket: socketRef,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
