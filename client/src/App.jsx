import { Toaster } from 'react-hot-toast'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginLanding from './pages/LoginLanding'
import DashBoard from './pages/DashBoard'
import Employees from './pages/Employees'
import Attendance from './pages/Attendance'
import PaySlip from './pages/PaySlip'
import Leave from './pages/Leave'
import Settings from './pages/Settings'
import PrintPaySlip from './pages/PrintPaySlip'
import Layout from './pages/Layout'
import LoginForm from './components/LoginForm'

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginLanding />} />
        <Route path="/login/admin" element={<LoginForm role="admin" title="Admin Login" subtitle="sign in to your admin account" />} />
        <Route path="/login/employee" element={<LoginForm role="employee" title="Employee Login" subtitle="sign in to your employee account" />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/payslip" element={<PaySlip />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="print/payslip/:id" element={<PrintPaySlip />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  )
}
export default App
