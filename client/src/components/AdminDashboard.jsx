import { CalendarIcon, FileTextIcon, UsersIcon, Building2Icon } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom';

const AdminDashboard = ({ data }) => {


  const stats = [
    {
      icon: UsersIcon,
      value: data.totalEmployees,
      title: "Total Employees",
      subtitle: "Active Staff"
    },
    {
      icon: Building2Icon,
      value: data.totalDepartments,
      title: "Total Departments",
      subtitle: "Active Units"
    },
    {
      icon: CalendarIcon,
      value: data.todayAttendance,
      title: "Today's Attendance",
      subtitle: "Current Day"
    },
    {
      icon: FileTextIcon,
      value: data.pendingLeaves,
      title: "Pending Leaves",
      subtitle: "Awaiting Approval"
    }
  ]

  return (
    <div className='animate-fade-in'>
      <div className='page-header mb-6'>
        <h1 className='text-xl font-semibold text-slate-900'>
          Welcome, Admin!
        </h1>
        <p className='text-sm text-slate-500 mt-0.5'>
          Manage your team and monitor company performance.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        {stats.map((stat, index) => (
          <div
            key={index}
            className='bg-white rounded-xl shadow-sm border-l-4 border-l-indigo-500/50 border-y border-r border-slate-100 p-5 flex items-center justify-between'
          >
            <div>
              <p className='text-sm text-slate-500'>{stat.title}</p>
              <p className='text-2xl font-semibold text-slate-900 mt-1'>{stat.value}</p>
              <p className='text-xs text-slate-400 mt-0.5'>{stat.subtitle}</p>
            </div>
            <div className='w-10 h-10 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400'>
              <stat.icon size={20} />
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default AdminDashboard