import React, { useCallback, useEffect, useState } from 'react'
import Loading from '../components/Loading';
import PaySlipHistory from '../components/payslip/PaySlipHistory';
import GenratedPaySlip from '../components/payslip/GenratedPaySlip';
import toast from 'react-hot-toast';
import { apiRequest, getSessionUser } from '../lib/api';

const Payslip = () => {
  const [payslips, setPayslips] = useState([]);
  const [employees, setEmployee] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleted, setIsDeleted] = useState(false);

  const isAdmin = getSessionUser()?.role === 'ADMIN';

  const fetchPayslips = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiRequest('/payslips');
      setPayslips(response.data || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPayslips()
  }, [fetchPayslips]);

  useEffect(() => {
    const fetchEmployees = async () => {
      if (!isAdmin) return;
      try {
        const data = await apiRequest('/employees');
        setEmployee(data);
      } catch (error) {
        toast.error(error.message);
      }
    };

    fetchEmployees();
  }, [isAdmin]);

  const handleNewPayslip = (newPayslip) => {
    setPayslips((prev) => [newPayslip, ...prev]);
  };

  if (loading) return <Loading />

  return (
    <div className='animate-fade-in'>
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8'>
        <div>
          <h1 className='text-2xl font-semibold text-slate-900'>
            Payslips
          </h1>
          <p className='text-sm text-slate-500 mt-1'>
            {isAdmin ? 'Generate and manage employee payslips' : 'Your payslip history'}
          </p>
        </div>
        {isAdmin && !isDeleted && (
          <GenratedPaySlip employees={employees} onSuccess={handleNewPayslip} />
        )}
      </div>

      <PaySlipHistory payslips={payslips} isAdmin={isAdmin} />
    </div>
  )
}

export default Payslip
