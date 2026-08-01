import React, { useCallback, useEffect, useState } from 'react'
import { PlusIcon } from 'lucide-react';
import Loading from '../components/Loading';
import { dummyEmployeeData, dummyPayslipData } from '../assets/assets/assets'
import PaySlipHistory from '../components/payslip/PaySlipHistory';
import GenratedPaySlip from '../components/payslip/GenratedPaySlip';

const Payslip = () => {
  const [payslips, setPayslips] = useState([]);
  const [employees, setEmployee] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleted, setIsDeleted] = useState(false);

  const isAdmin = true;

  const fetchPayslips = useCallback(() => {
    setPayslips(dummyPayslipData)
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    fetchPayslips()
  }, [fetchPayslips]);

  useEffect(() => {
    if (isAdmin) setEmployee(dummyEmployeeData)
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