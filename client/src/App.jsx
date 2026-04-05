import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import ProtectedRoute from './components/UI/ProtectedRoute'
import Layout from './components/Layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DonorRegistry from './pages/DonorRegistry'
import RecipientRegistry from './pages/RecipientRegistry'
import OrganMatching from './pages/OrganMatching'
import StemCellBank from './pages/StemCellBank'
import StemCellMarketplace from './pages/StemCellMarketplace'
import OrganSupplyChain from './pages/OrganSupplyChain'
import OrganMarketplace from './pages/OrganMarketplace'
import BlockchainLedger from './pages/BlockchainLedger'

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard"    element={<Dashboard />} />
              <Route path="donors"       element={<DonorRegistry />} />
              <Route path="recipients"   element={<RecipientRegistry />} />
              <Route path="matching"     element={<OrganMatching />} />
              <Route path="stemcells"    element={<StemCellBank />} />
              <Route path="marketplace"  element={<StemCellMarketplace />} />
              <Route path="organ-market" element={<OrganMarketplace />} />
              <Route path="supply-chain" element={<OrganSupplyChain />} />
              <Route path="ledger"       element={<BlockchainLedger />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  )
}
