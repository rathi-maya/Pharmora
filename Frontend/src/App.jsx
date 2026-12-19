import { Routes, Route } from 'react-router-dom'
import './App.css'

import MainLayout from './layouts/MainLayout'

import Dashboard from './pages/Dashboard'
import Medicines from './pages/Medicines'
import AddMedicines from './pages/AddMedicine'
import ExpiryAlert from './pages/ExpiryAlerts'
import LowStock from './pages/LowStock'
import ImportCSV from "./pages/ImportCSV"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout/>}>
      <Route path='/' element={<Dashboard />} />
      <Route path='/medicines' element={<Medicines />} />
      <Route path='/medicines/add' element={<AddMedicines />} />
      <Route path='/expiry-alerts' element={<ExpiryAlert />} />
      <Route path='/low-stock' element={<LowStock />} />
      <Route path="/medicines/edit/:id" element={<AddMedicines />} />
      <Route path="/import-csv" element={<ImportCSV />} />
      
      </Route>
    </Routes>
  )
}

export default App