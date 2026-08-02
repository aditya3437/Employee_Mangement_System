import React, { useState } from 'react'
import { CheckIcon, XIcon } from 'lucide-react'

const typeStyles = {
  Annual: "bg-indigo-50 text-indigo-600",
  Casual: "bg-slate-100 text-slate-600",
  Sick: "bg-rose-50 text-rose-600",
}

const statusStyles = {
  Approved: "bg-emerald-50 text-emerald-600",
  Rejected: "bg-rose-50 text-rose-600",
  Pending: "bg-amber-50 text-amber-600",
}

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const LeaveHistory = ({ leaves, isAdmin, onUpdate }) => {
  const [processing, setProcessing] = useState(null)

  const handleStatusUpdate = async (id, status) => {
    setProcessing(id)
    try {
      await onUpdate?.(id, status)
    } finally {
      setProcessing(null)
    }
  }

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
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">Type</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">Dates</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">Reason</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wide">Status</th>
              {isAdmin && (
                <th className="px-5 py-3 text-center text-xs font-medium text-slate-400 uppercase tracking-wide">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 4} className="px-5 py-8 text-center text-slate-400 text-sm">
                  No Leave records found.
                </td>
              </tr>
            ) : (
              leaves.map((leave, index) => (
                <tr
                  key={leave._id || index}
                  className="border-t border-slate-50 hover:bg-slate-50/40 transition-colors"
                >
                  {isAdmin && (
                    <td className="px-5 py-4 font-medium text-slate-900 whitespace-nowrap">
                      {leave.employee?.name || leave.employeeName || "-"}
                    </td>
                  )}
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        typeStyles[leave.type] || "bg-slate-50 text-slate-500"
                      }`}
                    >
                      {leave.type}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                    {formatDate(leave.startDate)} — {formatDate(leave.endDate)}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {leave.reason}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        statusStyles[leave.status] || "bg-slate-50 text-slate-500"
                      }`}
                    >
                      {leave.status}
                    </span>
                  </td>
                  {isAdmin && (
                    <td className="px-5 py-4">
                      {leave.status === "Pending" ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            disabled={processing === leave._id}
                            onClick={() => handleStatusUpdate(leave._id, "Approved")}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 disabled:opacity-50 transition-colors"
                          >
                            <CheckIcon size={14} />
                          </button>
                          <button
                            disabled={processing === leave._id}
                            onClick={() => handleStatusUpdate(leave._id, "Rejected")}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 disabled:opacity-50 transition-colors"
                          >
                            <XIcon size={14} />
                          </button>
                        </div>
                      ) : (
                        <div className="text-center text-slate-300">—</div>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default LeaveHistory
