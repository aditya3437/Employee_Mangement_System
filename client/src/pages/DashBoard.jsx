import React, { useEffect } from 'react'
import {useState} from 'react'
import Loading from '../components/Loading'
import EmployeeDashboard from '../components/EmployeeDashboard'
import AdminDashboard from '../components/AdminDashboard'
import { apiRequest } from '../lib/api'
import toast from 'react-hot-toast'

const DashBoard = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetchDashboard = async () => {
      try {
        const response = await apiRequest('/dashboard')
        setData(response)
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  if(loading) return <Loading />
  if(!data) return <p className="text-center text-slate-500 py-12">Failed to load dashboard data.</p>

  if(data.role === 'ADMIN') {
    return <AdminDashboard data={data} />
  }
  else{
    return <EmployeeDashboard data={data} />
  }
    

  return (
    <div>
      <h1>DashBoard</h1>
    </div>
  )
}

export default DashBoard
