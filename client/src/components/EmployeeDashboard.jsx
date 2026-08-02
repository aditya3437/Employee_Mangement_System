import { CalendarIcon, FileTextIcon, DollarSignIcon, ArrowRightIcon } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom';

const EmployeeDashboard = ({ data }) => {
  const emp = data.employee;

  const cards = [
    {
      icon: CalendarIcon,
      value: data.currentMonthAttendance,
      title: "Days Present",
      subtitle: "This Month"
    },
    {
      icon: FileTextIcon,
      value: data.pendingLeaves,
      title: "Pending Leaves",
      subtitle: "Awaiting Approval"
    },
    {
      icon: DollarSignIcon,
      value: data.latestPaySlip ? `$${data.latestPaySlip.netSalary?.toLocaleString()}` : "N/A",
      title: "Latest Payslip",
      subtitle: "Most Recent Payout"
    }
  ]

  return (
    <div className='animate-fade-in'>
      <div className='page-header mb-6'>
        <h1 className='text-xl font-semibold text-slate-900'>
          Welcome, {emp?.firstName || 'Employee'}!
        </h1>
        <p className='text-sm text-slate-500 mt-0.5'>
          
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {cards.map((card, index) => (
          <div
            key={index}
            className='bg-white rounded-xl shadow-sm border-l-4 border-l-indigo-500/50 border-y border-r border-slate-100 p-5 flex items-center justify-between'
          >
            <div>
              <p className='text-sm text-slate-500'>{card.title}</p>
              <p className='text-2xl font-semibold text-slate-900 mt-1'>{card.value}</p>
              <p className='text-xs text-slate-400 mt-0.5'>{card.subtitle}</p>
            </div>
            <div className='w-10 h-10 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400'>
              <card.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row gap-3 mt-6'>
        <Link
          to="/attendance"
          className='inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-sm transition-all duration-300'
        >
          Mark Attendance
          <ArrowRightIcon className='w-4 h-4' />
        </Link>
        <Link
          to="/leave"
          className='inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-sm transition-all duration-300'
        >
          Apply for Leave
        </Link>
      </div>
    </div>
  )
}

export default EmployeeDashboard
