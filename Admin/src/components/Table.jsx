import React from 'react'
import { Package, Edit, Trash2, User, Mail, Phone, Activity, CheckCircle, XCircle } from 'lucide-react'
import { motion } from 'framer-motion'

function Table({
  data = [],
  columns = [],
  loading = false,
  emptyMessage = "No data found",
  emptyDescription = "Try adjusting your filter criteria",
  onEdit,
  onDelete,
  className = ""
}) {

  const getColumnClass = (column) => {
    const baseClass = "px-3 sm:px-4 py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-600 uppercase tracking-wider"

    if (column.hideOnMobile) {
      return `${baseClass} hidden sm:table-cell`
    }
    if (column.hideOnTablet) {
      return `${baseClass} hidden md:table-cell`
    }

    return baseClass
  }

  const getCellClass = (column) => {
    const baseClass = "px-3 sm:px-4 py-3 align-top"

    if (column.hideOnMobile) {
      return `${baseClass} hidden sm:table-cell`
    }
    if (column.hideOnTablet) {
      return `${baseClass} hidden md:table-cell`
    }

    return baseClass
  }

  const renderCellContent = (item, column, index) => {
    if (column.render) {
      return column.render(item, index)
    }

    if (column.key) {
      const value = column.key.split('.').reduce((obj, key) => obj?.[key], item)
      return value || 'N/A'
    }

    return ''
  }

  const renderMobileInfo = (item, columns) => {
    const mobileColumns = columns.filter(col => col.hideOnMobile || col.hideOnTablet)

    if (mobileColumns.length === 0) return null

    return (
      <div className="sm:hidden mt-2 space-y-1">
        {mobileColumns.map((column, index) => (
          <div key={index} className="text-xs text-gray-600">
            <span className="font-medium">{column.label}:</span> {renderCellContent(item, column, index)}
          </div>
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-10 sm:p-12 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center text-gray-600">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full mb-4 animate-spin"></div>
          <p className="font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden ${className}`}>
      {/* Table for desktop */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={getColumnClass(column)}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <motion.tr
                key={item._id || item.id || index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                whileHover={{ backgroundColor: '#f8fafc' }}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className={getCellClass(column)}
                  >
                    {renderCellContent(item, column, index)}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card layout for mobile and tablet */}
      <div className="lg:hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
          {data.map((item, index) => (
            <motion.div
              key={item._id || item.id || index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative group bg-white/80 backdrop-blur-lg border border-white/40 rounded-2xl p-5 shadow-lg hover:shadow-emerald-200/70 transition-all duration-300 ring-1 ring-gray-100 hover:ring-emerald-400/50"
            >
              <div className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-br from-emerald-50/40 via-transparent to-indigo-50/40" aria-hidden="true"></div>
              <div className="absolute -top-8 -right-8 w-28 h-28 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

              <div className="relative z-10">
                {/* User Avatar */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-500 rounded-xl flex items-center justify-center shadow-md ring-2 ring-white/60">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {item.name || 'Unknown User'}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {item.email || 'No email'}
                    </p>
                  </div>
                </div>

                {/* User Details */}
                <div className="space-y-2">
                  {/* Highlighted Dietary Preference */}
                  <div className="inline-flex items-center gap-2 text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 mb-1">
                    <Activity className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{item.preferences?.dietaryPreference || 'No diet preference'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{item.mobile || 'No mobile'}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{item.dailySteps || 0} steps</span>
                  </div>


                  <div className="flex items-center gap-2 text-sm">
                    {item.isVerified ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`font-medium ${item.isVerified ? 'text-emerald-600' : 'text-red-600'
                      }`}>
                      {item.isVerified ? 'Verified' : 'Not Verified'}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-4">
                  {columns.find(col => col.key === 'actions')?.render(item, index)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {!data.length && !loading && (
        <div className="text-center text-gray-500 py-12">
          <div className="flex flex-col items-center justify-center">
            <User className="w-12 h-12 mb-4 text-gray-300" />
            <p className="text-lg font-medium">{emptyMessage}</p>
            <p className="text-sm">{emptyDescription}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Table
