import { X } from 'lucide-react'
import React, { useState } from 'react'
import { apiRequest } from '../../lib/api';

const ChangePasswordModal = ({ open, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const resetForm = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentPassword) {
      setError('Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }
    if (newPassword === currentPassword) {
      setError('New password must be different from current password.');
      return;
    }

    setLoading(true);
    try {
      await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      onSuccess?.();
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
        className='relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-fade-in'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex items-center justify-between p-6 pb-0'>
          <div>
            <h2 className='text-lg font-semibold text-slate-800'>Change Password</h2>
            <p className='text-sm text-slate-400 mt-0.5'>Update your account password</p>
          </div>
          <button
            onClick={handleClose}
            className='p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600'
          >
            <X className='w-5 h-5' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-6 space-y-4'>
          <div>
            <label className='block text-sm font-medium text-slate-700 mb-1.5'>
              Current Password
            </label>
            <input
              type='password'
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                         focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              required
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-slate-700 mb-1.5'>
              New Password
            </label>
            <input
              type='password'
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder='At least 8 characters'
              className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                         focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              required
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-slate-700 mb-1.5'>
              Confirm New Password
            </label>
            <input
              type='password'
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                         focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              required
            />
          </div>

          {error && (
            <p className='text-sm text-rose-500'>{error}</p>
          )}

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
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ChangePasswordModal
