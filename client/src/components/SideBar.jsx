import React, { useEffect, useState } from 'react'
import {
  User,
  LayoutGrid,
  Calendar,
  FileText,
  DollarSign,
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react'
import { useLocation, NavLink } from 'react-router-dom'
import { apiRequest, clearAuthSession, getSessionUser } from '../lib/api'

const SideBar = () => {
  const { pathname } = useLocation()
  const [userName, setUserName] = useState('')
  const [role, setRole] = useState('EMPLOYEE')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const sessionUser = getSessionUser()
    setRole(sessionUser?.role || 'EMPLOYEE')

    const fetchProfile = async () => {
      try {
        const profile = await apiRequest('/profile')
        const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ')
        setUserName(name || profile.email || 'User')
      } catch {
        setUserName(sessionUser?.email || 'User')
      }
    }

    fetchProfile()
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
    role === 'ADMIN' && { to: '/employees', label: 'Employees', icon: User },
    { to: '/attendance', label: 'Attendance', icon: Calendar },
    { to: '/leave', label: 'Leave', icon: FileText },
    { to: '/payslip', label: 'Payslips', icon: DollarSign },
    { to: '/settings', label: 'Settings', icon: Settings },
  ].filter(Boolean)

  const handleLogout = () => {
    clearAuthSession()
    window.location.href = '/login'
  }

  const initial = userName?.charAt(0)?.toUpperCase() || 'U'

  const sidebarContent = (
    <>
      {/* Brand header */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-5">
        <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400">
          <User size={18} />
        </div>
        <div>
          <h1 className="text-sm font-semibold leading-tight">Employee MS</h1>
          <p className="text-xs text-slate-500">Management System</p>
        </div>
      </div>

      {/* User profile card */}
      <div className="mx-4 mb-6 flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold">
          {initial}
        </div>
        <div>
          <p className="text-sm font-medium leading-tight">{userName}</p>
          <p className="text-xs text-slate-500">
            {role === 'ADMIN' ? 'Administrator' : 'Employee'}
          </p>
        </div>
      </div>

      {/* Section label + Navigation List */}
      <div className="px-4">
        <p className="px-2 mb-2 text-[11px] font-medium tracking-wider text-slate-500">
          NAVIGATION
        </p>
        <nav className="space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors duration-200 ${
                  isActive
                    ? ' bg-indigo-500/20 text-white'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <Icon size={16} />
                    {label}
                  </span>
                  {isActive && <ChevronRight size={14} />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Spacer pushes logout to bottom */}
      <div className="flex-1" />

      {/* Logout */}
      <div className="px-4 pb-6 pt-4 border-t border-white/5">
        <button
          className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white transition-colors duration-200"
          onClick={handleLogout}
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-lg bg-[#0b0f1f] text-white border border-white/10"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:flex h-screen w-64 flex-col bg-[#0b0f1f] border-r border-white/5 text-white">
        {sidebarContent}
      </div>

      {/* Mobile sidebar (slide-in) */}
      <div
        className={`md:hidden fixed top-0 left-0 h-screen w-64 flex flex-col bg-[#0b0f1f] border-r border-white/5 text-white z-50 transform transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
        >
          <X size={18} />
        </button>
        {sidebarContent}
      </div>
    </>
  )
}

export default SideBar
