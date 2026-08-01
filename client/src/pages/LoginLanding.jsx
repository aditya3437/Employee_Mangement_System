import React from 'react'
import LoginLeftForm from '../components/LoginLeftForm'
import { Link } from 'react-router-dom'
import { Shield, User, ArrowRight } from 'lucide-react'

const LoginLanding = () => {
  const portalOptions = [
    {
      to: '/login/admin',
      title: 'Admin Portal',
      description: 'Access the administrative dashboard to manage employees, attendance, payroll, and system settings.',
      icon: <Shield className="w-6 h-6" />
    },
    {
      to: '/login/employee',
      title: 'Employee Portal',
      description: 'Access your personal dashboard to view attendance records, leave requests, and other employee-specific information.',
      icon: <User className="w-6 h-6" />
    }
  ]

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <LoginLeftForm />

      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-y-auto min-h-screen bg-white">
        <div className="w-full max-w-md animate-fade-in relative z-10">

          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-semibold text-slate-900">Welcome Back</h2>
            <p className="text-slate-500 mt-1">Select your portal to securely access the system.</p>
          </div>

          <div className="space-y-4">
            {portalOptions.map((portal) => (
              <Link
                key={portal.to}
                to={portal.to}
                className="group flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                    {portal.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{portal.title}</h3>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-300" />
              </Link>
            ))}
          </div>

          <p className="mt-10 text-center md:text-left text-xs text-slate-400">
            © {new Date().getFullYear()} codewithAditya. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginLanding