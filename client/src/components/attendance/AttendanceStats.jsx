import { CalendarIcon, AlertCircleIcon, ClockIcon } from 'lucide-react';
import React from 'react'

const AttendanceStats = ({ history }) => {
  const totalPresent = history.filter(
    (h) => h.status === "PRESENT" || h.status === "LATE"
  ).length;

  const totalLate = history.filter((h) => h.status === "LATE").length;


  const stats = [
    { label: "Days Present", value: totalPresent, icon: CalendarIcon },
    { label: "Late Arrivals", value: totalLate, icon: AlertCircleIcon },
    { label: "Avg. Work Hrs", value: "8.5 hrs", icon: ClockIcon },
  ]

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
      {stats.map((stat, index) => (
        <div
          key={index}
          className='bg-white rounded-xl shadow-sm border-l-4 border-l-indigo-500/50 border-y border-r border-slate-100 p-4 flex items-center gap-3'
        >
          <div className='w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400'>
            <stat.icon size={18} />
          </div>
          <div>
            <p className='text-xs text-slate-500'>{stat.label}</p>
            <p className='text-lg font-semibold text-slate-900 mt-0.5'>{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AttendanceStats