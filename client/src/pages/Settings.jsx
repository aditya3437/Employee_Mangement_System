import React, { useCallback, useEffect, useState } from 'react'
import { User, Lock, Save } from 'lucide-react'
import Loading from '../components/Loading';
import ChangePasswordModal from '../components/settings/ChangePasswordModal';
import toast from 'react-hot-toast';
import { apiRequest, getSessionUser } from '../lib/api';

const Settings = () => {
  const isAdmin = getSessionUser()?.role === 'ADMIN';

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [passwordUpdated, setPasswordUpdated] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    position: '',
    bio: '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetchProfile = useCallback(async () => {
    try {
      const data = await apiRequest('/profile');
      setProfile(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  useEffect(() => {
    if (profile) {
      setFormData({
        fullName: [profile.firstName, profile.lastName].filter(Boolean).join(' '),
        email: profile.email || '',
        position: profile.position || '',
        bio: profile.bio || '',
      });
    }
  }, [profile]);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setSaved(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/profile', {
        method: 'PUT',
        body: JSON.stringify({ bio: formData.bio }),
      });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordUpdated = () => {
    setPasswordUpdated(true);
    setTimeout(() => setPasswordUpdated(false), 3000);
  };

  if (loading) return <Loading />

  return (
    <div className='animate-fade-in'>
      <div className='mb-5'>
        <h1 className='text-xl font-semibold text-slate-900'>Settings</h1>
        <p className='text-xs text-slate-500 mt-0.5'>Manage your account and preferences</p>
      </div>

      <div className='bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden'>
        {isAdmin && (
          <div className='p-5'>
            <div className='flex items-center gap-2 pb-3 mb-4 border-b border-slate-100'>
              <User className='w-3.5 h-3.5 text-slate-400' />
              <h2 className='text-sm font-semibold text-slate-800'>Public Profile</h2>
            </div>

            <form onSubmit={handleSave} className='space-y-4'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                <div>
                  <label className='block text-xs font-medium text-slate-700 mb-1'>
                    Full Name
                  </label>
                  <input
                    type='text'
                    value={formData.fullName}
                    onChange={handleChange('fullName')}
                    placeholder='John Doe'
                    className='w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700
                               focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                  />
                </div>
                <div>
                  <label className='block text-xs font-medium text-slate-700 mb-1'>
                    Email
                  </label>
                  <input
                    type='email'
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder='johndoe@example.com'
                    className='w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700
                               focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                  />
                </div>
              </div>

              <div>
                <label className='block text-xs font-medium text-slate-700 mb-1'>
                  Position
                </label>
                <input
                  type='text'
                  value={formData.position}
                  onChange={handleChange('position')}
                  className='w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700
                             focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                />
              </div>

              <div>
                <label className='block text-xs font-medium text-slate-700 mb-1'>
                  Bio
                </label>
                <textarea
                  value={formData.bio}
                  onChange={handleChange('bio')}
                  rows={3}
                  placeholder='Write a brief bio...'
                  className='w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 resize-none
                             focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                />
                <p className='text-xs text-slate-400 mt-1'>
                  This will be displayed on your profile.
                </p>
              </div>

              <div className='flex items-center justify-end gap-3 pt-0.5'>
                {saved && (
                  <span className='text-xs text-emerald-600'>Saved successfully</span>
                )}
                <button
                  type='submit'
                  disabled={saving}
                  className='flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-medium
                             bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                             disabled:opacity-50 transition-colors'
                >
                  <Save className='w-3.5 h-3.5' />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={`px-5 py-4 flex items-center justify-between bg-slate-50/50 ${isAdmin ? 'border-t border-slate-100' : ''}`}>
          <div className='flex items-center gap-2.5'>
            <div className='w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 text-slate-500'>
              <Lock className='w-3.5 h-3.5' />
            </div>
            <div>
              <p className='text-sm font-semibold text-slate-800'>Password</p>
              <p className='text-xs text-slate-400'>Update your account password</p>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            {passwordUpdated && (
              <span className='text-xs text-emerald-600'>Password updated</span>
            )}
            <button
              onClick={() => setShowPasswordModal(true)}
              className='px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors'
            >
              Change
            </button>
          </div>
        </div>
      </div>

      <ChangePasswordModal
        open={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handlePasswordUpdated}
      />
    </div>
  )
}

export default Settings
