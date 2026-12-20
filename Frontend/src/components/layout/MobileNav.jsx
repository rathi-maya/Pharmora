import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Pill,
    CalendarClock,
    PackageX
} from 'lucide-react'

function MobileNav() {
    const navClass =({isActive}) =>
      `flex flex-col items-center justify-center gap-1 text-xs font-medium ${
      isActive
        ? 'text-(--primary)'
        : 'text-(--text-secondary)'
    }`   
  return (
      <nav className="fixed bottom-0 left-0 z-30 flex w-full justify-around border-t border-(--border) bg-(--surface) px-2 py-3 md:hidden">

      <NavLink to="/" end className={navClass}>
        <LayoutDashboard size={22} />
        <span>Dashboard</span>
      </NavLink>

      <NavLink to="/medicines" end className={navClass}>
        <Pill size={22} />
        <span>Medicines</span>
      </NavLink>

      <NavLink to="/expiry-alerts" className={navClass}>
        <CalendarClock size={22} />
        <span>Expiry</span>
      </NavLink>

      <NavLink to="/low-stock" className={navClass}>
        <PackageX size={22} />
        <span>Low Stock</span>
      </NavLink>

    </nav>
  )
}

export default MobileNav