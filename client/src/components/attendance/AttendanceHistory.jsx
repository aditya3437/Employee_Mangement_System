import React from "react"

const statusStyles = {
  PRESENT: "bg-emerald-50 text-emerald-600",
  LATE: "bg-amber-50 text-amber-600",
  ABSENT: "bg-red-50 text-red-600",
  HALF_DAY: "bg-blue-50 text-blue-600",
}

const dayTypeStyles = {
  "Full Day": "bg-emerald-50 text-emerald-600",
  "Half Day": "bg-blue-50 text-blue-600",
  "Absent": "bg-red-50 text-red-600",
}

const formatDate = (dateStr) => {
  if (!dateStr) return "-"
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const formatTime = (dateStr) => {
  if (!dateStr) return "-"
  return new Date(dateStr).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
}

const getWorkingHours = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return "-"
  const diffMs = new Date(checkOut) - new Date(checkIn)
  if (diffMs <= 0) return "-"
  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
  return `${hours}h ${minutes}m`
}

const AttendanceHistory = ({ history = [] }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-900">Recent Activity</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50/60">
              {["Date", "Check In", "Check Out", "Working Hours", "Day Type", "Status"].map((col) => (
                <th
                  key={col}
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 tracking-wider uppercase whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-slate-400 text-sm">
                  No attendance records found.
                </td>
              </tr>
            ) : (
              history.map((record, index) => (
                <tr
                  key={record._id || index}
                  className="border-t border-slate-50 hover:bg-slate-50/40 transition-colors"
                >
                  <td className="px-5 py-4 font-medium text-slate-900 whitespace-nowrap">
                    {formatDate(record.date)}
                  </td>
                  <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                    {formatTime(record.checkIn)}
                  </td>
                  <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                    {formatTime(record.checkOut)}
                  </td>
                  <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                    {record.workingHours || getWorkingHours(record.checkIn, record.checkOut)}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        dayTypeStyles[record.dayType] || "bg-slate-50 text-slate-500"
                      }`}
                    >
                      {record.dayType || "-"}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        statusStyles[record.status] || "bg-slate-50 text-slate-500"
                      }`}
                    >
                      {record.status || "-"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AttendanceHistory