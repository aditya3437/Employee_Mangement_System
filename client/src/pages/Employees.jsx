import React, { useCallback, useState, useEffect, useMemo } from 'react'
import { Search, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import { apiRequest } from '../lib/api'

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiRequest('/employees');
      setEmployees(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [])

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees])

  const departments = useMemo(() => {
    const unique = [...new Set(employees.map((emp) => emp.department))];
    return ['All Departments', ...unique];
  }, [employees])

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
      const matchesSearch =
        fullName.includes(searchTerm.toLowerCase()) ||
        emp.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept =
        selectedDept === 'All Departments' || emp.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [employees, searchTerm, selectedDept])

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  }

  return (
    <div className='animate-fade-in'>
      <div className='flex items-center justify-between mb-6'>
        <div className='page-header'>
          <h1 className='text-xl font-semibold text-slate-900'>
            Employees
          </h1>
          <p className='text-sm text-slate-500 mt-0.5'>
            Manage your team members
          </p>
        </div>
        <button className='inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-sm transition-all duration-300'>
          <Plus size={16} />
          Add Employee
        </button>
      </div>

      {/* Search + Filter */}
      <div className='flex flex-col sm:flex-row gap-3 mb-6'>
        <div className='relative flex-1'>
          <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400' />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='Search employees...'
            className='w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors'
          />
        </div>

        <div className='relative'>
          <button
            onClick={() => setDeptDropdownOpen(!deptDropdownOpen)}
            className='px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors min-w-[160px] text-left'
          >
            {selectedDept}
          </button>
          {deptDropdownOpen && (
            <div className='absolute right-0 mt-1 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1'>
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => {
                    setSelectedDept(dept);
                    setDeptDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${
                    selectedDept === dept ? 'text-indigo-600 font-medium' : 'text-slate-700'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cards */}
      {loading ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {[...Array(3)].map((_, i) => (
            <div key={i} className='bg-white rounded-xl border border-slate-100 h-56 animate-pulse' />
          ))}
        </div>
      ) : filteredEmployees.length === 0 ? (
        <div className='text-center py-16 text-slate-400 text-sm'>
          No employees found.
        </div>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {filteredEmployees.map((emp) => (
            <div
              key={emp._id}
              className='bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300'
            >
              <div className='bg-slate-50 px-4 pt-4 pb-6 relative'>
                <span className='inline-block px-2.5 py-1 text-xs font-medium bg-white border border-slate-200 rounded-full text-slate-600'>
                  {emp.department}
                </span>
                <div className='flex justify-center mt-4'>
                  <div className='w-16 h-16 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-semibold text-lg'>
                    {getInitials(emp.firstName, emp.lastName)}
                  </div>
                </div>
              </div>
              <div className='px-4 py-4'>
                <h3 className='text-sm font-semibold text-slate-900'>
                  {emp.firstName} {emp.lastName}
                </h3>
                <p className='text-xs text-indigo-500 mt-0.5'>{emp.position}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Employees
