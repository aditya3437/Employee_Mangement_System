import { Plus, X } from 'lucide-react'
import React, { useState } from 'react'

const GenerarePaySlip = ({ employees = [], onSuccess }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const currentDate = new Date();
  const [employeeId, setEmployeeId] = useState('');
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [year, setYear] = useState(currentDate.getFullYear());
  const [basicSalary, setBasicSalary] = useState('');
  const [allowances, setAllowances] = useState('');
  const [deductions, setDeductions] = useState('');

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const netSalary =
    (Number(basicSalary) || 0) + (Number(allowances) || 0) - (Number(deductions) || 0);

  const resetForm = () => {
    setEmployeeId('');
    setBasicSalary('');
    setAllowances('');
    setDeductions('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    setIsOpen(false);
  };

  if (!isOpen) return (
    <button
      onClick={() => setIsOpen(true)}
      className='flex items-center gap-2 w-full sm:w-auto justify-center px-4 py-2.5 rounded-full text-white text-sm font-medium
                 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
                 shadow-sm transition-colors'
    >
      <Plus className='w-4 h-4' /> Generate Payslip
    </button>
  )

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const employee = employees.find((emp) => emp._id === employeeId);

    if (employees.length > 0 && !employee) {
      setError('Please select an employee.');
      return;
    }
    if (!basicSalary || Number(basicSalary) <= 0) {
      setError('Please enter a valid basic salary.');
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with real API call, e.g.
      // await api.post('/payslips', { employeeId, month, year, basicSalary, allowances, deductions, netSalary })
      const newPayslip = {
        _id: Date.now().toString(),
        employeeId: employee?._id,
        employee,
        month,
        year,
        basicSalary: Number(basicSalary),
        allowances: Number(allowances) || 0,
        deductions: Number(deductions) || 0,
        netSalary,
        createdAt: new Date().toISOString(),
      };

      onSuccess?.(newPayslip);
      handleClose();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm' onClick={handleClose}>
      <div
        className='relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex items-center justify-between p-6 pb-0'>
          <div>
            <h2 className='text-lg font-semibold text-slate-800'>Generate Payslip</h2>
            <p className='text-sm text-slate-400 mt-0.5'>Create a new payslip for an employee</p>
          </div>
          <button
            onClick={handleClose}
            className='p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600'
          >
            <X className='w-5 h-5' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-6 space-y-5'>
          {/* employee select */}
          {employees.length > 0 && (
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>Employee</label>
              <select
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
                required
              >
                <option value=''>Select an employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {[emp.firstName, emp.lastName].filter(Boolean).join(' ') || emp.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* period */}
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>Month</label>
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              >
                {monthNames.map((name, i) => (
                  <option key={i} value={i + 1}>{name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>Year</label>
              <input
                type='number'
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              />
            </div>
          </div>

          {/* salary breakdown */}
          <div>
            <label className='block text-sm font-medium text-slate-700 mb-1.5'>Basic Salary</label>
            <input
              type='number'
              min='0'
              value={basicSalary}
              onChange={(e) => setBasicSalary(e.target.value)}
              placeholder='e.g. 2000'
              className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                         focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              required
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>Allowances</label>
              <input
                type='number'
                min='0'
                value={allowances}
                onChange={(e) => setAllowances(e.target.value)}
                placeholder='e.g. 200'
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 mb-1.5'>Deductions</label>
              <input
                type='number'
                min='0'
                value={deductions}
                onChange={(e) => setDeductions(e.target.value)}
                placeholder='e.g. 20'
                className='w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400'
              />
            </div>
          </div>

          {/* net salary preview */}
          <div className='flex items-center justify-between px-4 py-3 rounded-lg bg-slate-50'>
            <span className='text-sm font-medium text-slate-600'>Net Salary</span>
            <span className='text-lg font-semibold text-slate-900'>
              ${netSalary.toLocaleString()}
            </span>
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
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default GenerarePaySlip