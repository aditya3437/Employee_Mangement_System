import { X } from 'lucide-react';
import React, { useState } from 'react'

const LEAVE_TYPES = [
  { value: 'SICK', label: 'Sick Leave' },
  { value: 'CASUAL', label: 'Casual Leave' },
  { value: 'ANNUAL', label: 'Annual Leave' },
];

const ApplyLeaveModal = ({ open, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [type, setType] = useState('SICK');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const resetForm = () => {
    setType('SICK');
    setStartDate('');
    setEndDate('');
    setReason('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!startDate || !endDate) {
      setError('Please select both start and end dates.');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be before start date.');
      return;
    }
    if (!reason.trim()) {
      setError('Please provide a reason for your leave.');
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with real API call, e.g.
      // await api.post('/leaves', { type, startDate, endDate, reason })
      const newLeave = {
        _id: Date.now().toString(),
        type,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        reason: reason.trim(),
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      };

      onSuccess?.(newLeave);
      resetForm();
      onClose();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm'
      onClick={handleClose}
    >
      <div
        className='relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex items-center justify-between p-6 pb-0'>
          <div>
            <h2 className='text-lg font-semibold text-slate-800'>Apply for leave</h2>
            <p className='text-sm text-slate-400 mt-0.5'>Submit your leave request for approval</p>
          </div>
          <button
            onClick={handleClose}
            className='p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600'
          >
            <X className='w-5 h-5' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-6 space-y-5'>
          {/* leave type */}
          <div>
            <label className='block text-sm font-medium text-slate-700 mb-1.5'>
              Leave Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                         focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
            >
              {LEAVE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* duration */}
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>
                Start Date
              </label>
              <input
                type='date'
                min={minDate}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                required
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>
                End Date
              </label>
              <input
                type='date'
                min={startDate || minDate}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                required
              />
            </div>
          </div>

          {/* reason */}
          <div>
            <label className='block text-sm font-medium text-slate-700 mb-1.5'>
              Reason
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder='Briefly describe your reason for leave'
              className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700 resize-none
                         focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              required
            />
          </div>

          {error && (
            <p className='text-sm text-rose-500'>{error}</p>
          )}

          {/* buttons */}
          <div className='flex items-center justify-end gap-3 pt-2'>
            <button
              type='button'
              onClick={handleClose}
              className='px-4 py-2.5 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors'
            >
              Cancel
            </button>
            <button
              type='submit'
              disabled={loading}
              className='px-5 py-2.5 rounded-full text-white text-sm font-medium
                         bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                         disabled:opacity-50 transition-colors'
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplyLeaveModal