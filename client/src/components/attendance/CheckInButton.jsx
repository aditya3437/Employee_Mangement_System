import { Loader2Icon, LogInIcon, LogOutIcon } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { apiRequest } from '../../lib/api'

const CheckInButton = ({ todayRecord, onAction }) => {
  const [loading, setLoading] = useState(false)

  const handleAttendance = async () => {
    setLoading(true)
    try {
      await apiRequest('/attendance', { method: 'POST' })
      await onAction()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (todayRecord?.checkOut) {
    return (
      <div className='flex flex-col items-center justify-center p-8 bg-slate-50 rounded-2xl border border-slate-200'>
        <h3 className='text-lg font-bold text-slate-900'>
          Work Day Completed
        </h3>
        <p className='text-slate-500 text-sm mt-1'>Great job! see you tomorrow</p>
      </div>
    )
  }

  const isCheckedIn = !!todayRecord?.checkIn && !todayRecord?.checkOut;

  return (
    <div className='absolute bottom-4 right-4 z-10'>
      <button
        onClick={handleAttendance}
        disabled={loading}
        className={`flex items-center gap-4 pl-4 pr-6 py-3 rounded-2xl text-white shadow-lg bg-gradient-to-br transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed ${
          isCheckedIn ? 'from-slate-700 to-slate-900' : 'from-indigo-600 to-indigo-700'
        }`}
      >
        <span className='w-10 h-10 flex items-center justify-center rounded-xl bg-white/15'>
          {loading ? (
            <Loader2Icon className='size-5 animate-spin' />
          ) : isCheckedIn ? (
            <LogOutIcon className='size-5' />
          ) : (
            <LogInIcon className='size-5' />
          )}
        </span>

        <span className='text-left'>
          <h2 className='text-sm font-semibold leading-tight'>
            {loading ? 'Processing...' : isCheckedIn ? 'Clock Out' : 'Clock In'}
          </h2>
          <p className='text-xs text-white/70 leading-tight mt-0.5'>
            {isCheckedIn ? 'click to end your shift' : 'start your work day'}
          </p>
        </span>
      </button>
    </div>
  )
}

export default CheckInButton
