import React from 'react'
import {useState,useEffect,useCallback} from 'react'
import toast from 'react-hot-toast'
import Loading from '../components/Loading'
import CheckInButton from '../components/attendance/CheckInButton'
import AttendanceStats from '../components/attendance/AttendanceStats'
import AttendanceHistory from '../components/attendance/AttendanceHistory'
import { apiRequest } from '../lib/api'
const Attendance = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleted, setIsDeleted] = useState(false);

  const fetchData =useCallback(async ()=>{
    setLoading(true);
    try {
      const data = await apiRequest('/attendance');
      setHistory(data.data || []);
      setIsDeleted(Boolean(data.employee?.isDeleted));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [])

  useEffect(()=>{
    fetchData();
  }, [fetchData])

 if(loading) return <Loading />

 const today = new Date()
 today.setHours(0, 0, 0, 0);
 const todayRecord = history.find(record => {
  return new Date(record.date).toDateString() === today.toDateString()
 });

  return (
    <div className='animate-fade-in'>
      <div className='page-header'>
       <h1 className='page-title'>Attendance</h1>
       <p className='page-subtitle'>Track your work hours and daily check-ins</p>
      </div>

      <div className='mt-8'>
        <AttendanceStats history={history} />
      </div>
      <div className='mt-8'>
        <AttendanceHistory history={history} />
      </div>

      {isDeleted ? (
        <div className='flex flex-col items-center justify-center mt-10'>
          <p className='text-lg font-medium text-slate-900'>Attendance record deleted successfully!</p>
          <p className='text-sm text-slate-500 mt-1'>You can restore it from the trash.</p>
          </div>
      ) : (
        <div className='mb-8'>
        <CheckInButton todayRecord={todayRecord} onAction={fetchData} />
        
         
        </div>
      )}
    </div>
  )
}

export default Attendance
