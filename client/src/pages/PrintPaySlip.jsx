import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PrinterIcon, ArrowLeftIcon } from 'lucide-react'
import Loading from '../components/Loading'
import { apiRequest } from '../lib/api'
import toast from 'react-hot-toast'

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const formatCurrency = (amount) => `$${Number(amount || 0).toLocaleString()}`;

const PrintPaySlip = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [paySlip, setPaySlip] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPaySlip = async () => {
      setLoading(true)
      try {
        const response = await apiRequest(`/payslips/${id}`)
        setPaySlip(response.data)
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPaySlip()
  }, [id])

  if (loading) return <Loading />
  if (!paySlip) return <p className='text-center py-12 text-slate-400'>Payslip not found</p>

  const employee = paySlip.employee;
  const fullName = [employee?.firstName, employee?.lastName].filter(Boolean).join(' ') || employee?.name || '-';
  const period = `${monthNames[paySlip.month - 1]} ${paySlip.year}`;

  return (
    <div className='animate-fade-in max-w-2xl mx-auto'>
      {/* Toolbar - hidden when printing */}
      <div className='flex items-center justify-between mt-5 mb-5 print:hidden'>
        <button
          onClick={() => navigate(-1)}
          className='flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors'
        >
          <ArrowLeftIcon className='w-4 h-4' /> Back
        </button>
        <button
          onClick={() => window.print()}
          className='flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-sm font-medium
                     bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                     shadow-sm transition-colors'
        >
          <PrinterIcon className='w-4 h-4' /> Print / Download
        </button>
      </div>

      {/* Payslip card */}
      <div className='bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden print:shadow-none print:border-0'>
        {/* Header band */}
        <div className='bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6 text-white'>
          <div className='flex items-center justify-between'>
            <div>
              <h1 className='text-xl font-semibold'>Payslip</h1>
              <p className='text-sm text-indigo-100 mt-0.5'>{period}</p>
            </div>
            <div className='text-right'>
              <p className='text-xs text-indigo-100 uppercase tracking-wide'>Payslip ID</p>
              <p className='text-sm font-mono'>{paySlip._id?.slice(-8) || '-'}</p>
            </div>
          </div>
        </div>

        <div className='px-8 py-6'>
          {/* Employee info */}
          <div className='grid grid-cols-2 gap-6 pb-6 mb-6 border-b border-slate-100'>
            <div>
              <p className='text-xs font-medium text-slate-400 uppercase tracking-wide mb-1'>Employee</p>
              <p className='text-sm font-semibold text-slate-900'>{fullName}</p>
              {employee?.position && (
                <p className='text-xs text-slate-500 mt-0.5'>{employee.position}</p>
              )}
            </div>
            <div>
              <p className='text-xs font-medium text-slate-400 uppercase tracking-wide mb-1'>Pay Period</p>
              <p className='text-sm font-semibold text-slate-900'>{period}</p>
              <p className='text-xs text-slate-500 mt-0.5'>
                Issued {new Date(paySlip.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Salary breakdown */}
          <div className='space-y-3 mb-6'>
            <p className='text-xs font-medium text-slate-400 uppercase tracking-wide mb-2'>Earnings & Deductions</p>

            <div className='flex items-center justify-between py-2'>
              <span className='text-sm text-slate-600'>Basic Salary</span>
              <span className='text-sm font-medium text-slate-900'>{formatCurrency(paySlip.basicSalary)}</span>
            </div>
            <div className='flex items-center justify-between py-2'>
              <span className='text-sm text-slate-600'>Allowances</span>
              <span className='text-sm font-medium text-emerald-600'>+ {formatCurrency(paySlip.allowances)}</span>
            </div>
            <div className='flex items-center justify-between py-2'>
              <span className='text-sm text-slate-600'>Deductions</span>
              <span className='text-sm font-medium text-rose-600'>- {formatCurrency(paySlip.deductions)}</span>
            </div>
          </div>

          {/* Net salary */}
          <div className='flex items-center justify-between px-5 py-4 rounded-xl bg-slate-50'>
            <span className='text-sm font-semibold text-slate-700'>Net Salary</span>
            <span className='text-2xl font-bold text-slate-900'>{formatCurrency(paySlip.netSalary)}</span>
          </div>
        </div>

        {/* Footer */}
        <div className='px-8 py-4 border-t border-slate-100 bg-slate-50/50'>
          <p className='text-xs text-slate-400 text-center'>
            This is a system-generated payslip and does not require a signature.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrintPaySlip
