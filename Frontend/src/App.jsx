import { Routes, Route } from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import Medicines from './pages/Medicines'
import AddMedicines from './pages/AddMedicine'
import ExpiryAlert from './pages/ExpiryAlerts'
import LowStock from './pages/LowStock'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Dashboard />} />
      <Route path='/medicines' element={<Medicines />} />
      <Route path='/medicines/add' element={<AddMedicines />} />
      <Route path='/expiry-alerts' element={<ExpiryAlert />} />
      <Route path='/low-stock' element={<LowStock />} />
    </Routes>
  )
}

export default App