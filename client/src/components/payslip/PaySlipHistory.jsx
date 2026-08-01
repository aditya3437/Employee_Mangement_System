import React from 'react'
import { DownloadIcon } from 'lucide-react'

const formatPeriod = (month, year) => {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  return `${monthNames[month - 1]} ${year}`;
}

const formatCurrency = (amount) => `$${amount.toLocaleString()}`

const PaySlipHistory = ({ payslips, isAdmin }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/60">
              {isAdmin && (
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">
                  Employee
                </th>
              )}
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">
                Period
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">
                Basic Salary
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">
                Net Salary
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {payslips.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 5 : 4} className="px-5 py-8 text-center text-slate-400 text-sm">
                  No payslip records found.
                </td>
              </tr>
            ) : (
              payslips.map((payslip, index) => {
                const fullName = [payslip.employee?.firstName, payslip.employee?.lastName]
                  .filter(Boolean)
                  .join(' ') || '-';

                return (
                  <tr
                    key={payslip._id || index}
                    className="border-t border-slate-50 hover:bg-slate-50/40 transition-colors"
                  >
                    {isAdmin && (
                      <td className="px-5 py-4 font-medium text-slate-900 whitespace-nowrap">
                        {fullName}
                      </td>
                    )}
                    <td className="px-5 py-4 text-slate-400 whitespace-nowrap">
                      {formatPeriod(payslip.month, payslip.year)}
                    </td>
                    <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                      {formatCurrency(payslip.basicSalary)}
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-900 whitespace-nowrap">
                      {formatCurrency(payslip.netSalary)}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <button
                        onClick={() => window.open(`/print/payslip/${payslip._id || payslip.id}`, '_blank')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                                   bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                      >
                        <DownloadIcon className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PaySlipHistory