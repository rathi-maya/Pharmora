import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import MobileNav from '../components/layout/MobileNav'


function MainLayout() {
  return (
    <div className='flex min-h-screen bg-(--background)'>
        <Sidebar/>

<main className="flex-1 min-w-0 p-8 pb-20 md:ml-64 md:pb-8">

        <Outlet />
      </main>
      <MobileNav />
    </div>
  
  )
}

export default MainLayout