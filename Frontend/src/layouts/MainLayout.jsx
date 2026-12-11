import { Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <div>
      <aside>
        Sidebar
      </aside>

      <header>
        Navbar
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout