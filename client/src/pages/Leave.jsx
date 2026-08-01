import React, { useCallback, useEffect, useState } from 'react'
import Loading from '../components/Loading';
import { PalmtreeIcon, PlusIcon, ThermometerIcon, UmbrellaIcon } from 'lucide-react';
import { dummyLeaveData } from '../assets/assets/assets'
import LeaveHistory from '../components/leave/LeaveHistory';
import ApplyLeaveModal from '../components/leave/ApplyLeaveModal';

const Leave = () => {
  const [leaves, setLeave] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const isAdmin = false;

  const fetchLeaves = useCallback(() => {
    setLeave(dummyLeaveData)
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [])

  useEffect(() => {
    fetchLeaves()
  }, [fetchLeaves]);

  const handleLeaveUpdate = async (id, status) => {
    setLeave((prev) =>
      prev.map((l) => (l._id === id ? { ...l, status } : l))
    );
  };

  const handleNewLeave = (newLeave) => {
    setLeave((prev) => [newLeave, ...prev]);
    setShowModal(false);
  };

  if (loading) return <Loading />

  const approvedLeaves = leaves.filter((l) => l.status === "APPROVED")
  const sickCount = approvedLeaves.filter((l) => l.type === "SICK").length;
  const casualCount = approvedLeaves.filter((l) => l.type === "CASUAL").length;
  const annualCount = approvedLeaves.filter((l) => l.type === "ANNUAL").length;

  const leaveStats = [
    { label: "Sick Leave", value: sickCount, icon: ThermometerIcon },
    { label: "Casual Leave", value: casualCount, icon: UmbrellaIcon },
    { label: "Annual Leave", value: annualCount, icon: PalmtreeIcon }
  ]

  return (
    <div className='animate-fade-in'>
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8'>
        <div>
          <h1 className='text-2xl font-semibold text-slate-900'>
            Leave Management
          </h1>
          <p className='text-sm text-slate-500 mt-1'>
            {isAdmin ? 'Manage leave application' : 'Your leave history and requests'}
          </p>
        </div>
        {!isAdmin && !isDeleted && (
          <button
            onClick={() => setShowModal(true)}
            className='flex items-center gap-2 w-full sm:w-auto justify-center px-4 py-2.5 rounded-full text-white text-sm font-medium
                       bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                       shadow-sm transition-colors'
          >
            <PlusIcon className='w-4 h-4' /> Apply for Leave
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
          {leaveStats.map((leave, index) => (
            <div
              key={index}
              className='bg-white rounded-xl shadow-sm border-l-4 border-l-slate-300 border-y border-r border-slate-100 p-5 flex items-center justify-between'
            >
              <div>
                <p className='text-sm text-slate-500'>{leave.label}</p>
                <p className='text-2xl font-semibold text-slate-900 mt-1'>
                  {leave.value}{' '}
                  <span className='text-sm font-normal text-slate-400'>taken</span>
                </p>
              </div>
              <div className='w-10 h-10 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400'>
                <leave.icon size={20} />
              </div>
            </div>
          ))}
        </div>
      )}

      <LeaveHistory leaves={leaves} isAdmin={isAdmin} onUpdate={handleLeaveUpdate} />
      <ApplyLeaveModal open={showModal} onClose={()=>setShowModal(false)} onSuccess={handleNewLeave} />
    </div>
  )
}

export default Leave