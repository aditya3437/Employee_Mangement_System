import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import SideBar from '../components/SideBar'
import { getToken } from '../lib/api'

const Layout = () => {
  if (!getToken()) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className='flex h-screen bg-linear-to-br from-slate-50 via-white to-indigo-50/30'>
       <SideBar />
       <main className='flex-1 overflow-y-auto'>
         <div className='p-4 pt-16 sm:pt-6 lg:p-8 max-w-400 mx-auto'>
           <Outlet />
         </div>
       </main>
    </div>
  )
}

export default Layout
