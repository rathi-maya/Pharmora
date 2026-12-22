import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Pill,
  PlusCircle,
  CalendarClock,
  PackageX,
  FileSpreadsheet
} from 'lucide-react'

function Sidebar() {
  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200
    ${
      isActive
        ? 'bg-[#2563EB] text-white'
        : 'text-gray-300 hover:bg-white/10 hover:text-white'
    }`

  return (
   <aside className="hidden fixed left-0 top-0 w-64 h-screen shrink-0 bg-(--sidebar) p-5 text-white md:block">
      {/* Logo */}
      <h2 className="text-2xl font-bold tracking-wide mb-6">
        Pharmora
      </h2>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">

  <NavLink to="/" end className={navClass}>
    <LayoutDashboard size={20} />
    <span>Dashboard</span>
  </NavLink>

  <NavLink to="/medicines" end className={navClass}>
    <Pill size={20} />
    <span>All Medicines</span>
  </NavLink>

  <NavLink to="/medicines/add" className={navClass}>
    <PlusCircle size={20} />
    <span>Add Medicine</span>
  </NavLink>

   <NavLink to="/import-csv" className={navClass}>
    <FileSpreadsheet size={20} />
    <span>Import CSV</span>
  </NavLink>

  <NavLink to="/expiry-alerts" className={navClass}>
    <CalendarClock size={20} />
    <span>Expiry Alerts</span>
  </NavLink>

  <NavLink to="/low-stock" className={navClass}>
    <PackageX size={20} />
    <span>Low Stock</span>
  </NavLink>

</nav>
    </aside>
  )
}

export default Sidebar
