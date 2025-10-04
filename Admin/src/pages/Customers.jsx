import React, { useMemo, useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Filter, Users, User, Mail, Calendar, Shield, Eye, Phone, Activity, CheckCircle, XCircle, Clock, Trash2 } from 'lucide-react'
import Table from '../components/Table'
import Pagination from '../components/Pagination'
import { getUsersRequest, deleteUserRequest } from '../api/userApi'
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'

function Customers() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [showUserModal, setShowUserModal] = useState(false)
  const [filterRole, setFilterRole] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const tableRef = useRef(null)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalUsers, setTotalUsers] = useState(0)
  const [itemsPerPage] = useState(10)
  const [searchTerm, setSearchTerm] = useState('')

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const response = await getUsersRequest({
          page: currentPage,
          limit: itemsPerPage,
          search: searchTerm
        })
        if (response.success) {
          setUsers(response.data.users || [])
          setTotalPages(response.data.pagination.totalPages || 1)
          setTotalUsers(response.data.pagination.totalUsers || 0)
        } else {
          toast.error('Failed to fetch users')
        }
      } catch (error) {
        console.error('Error fetching users:', error)
        toast.error('Error fetching users')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [currentPage, itemsPerPage, searchTerm])

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  // Handle search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCurrentPage(1) // Reset to first page when searching
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  const filteredUsers = useMemo(() => {
    let list = users
    if (filterRole) {
      list = list.filter((u) => u.role === filterRole)
    }
    if (filterStatus) {
      list = list.filter((u) => u.status === filterStatus)
    }
    return list
  }, [users, filterRole, filterStatus])

  // Handle view user details
  const handleViewUser = (user) => {
    setSelectedUser(user)
    setShowUserModal(true)
  }

  // Handle delete user
  const handleDeleteUser = async (user) => {
    // Show confirmation dialog
    const isConfirmed = window.confirm(
      `Are you sure you want to delete user "${user.name || user.mobile}"? This action cannot be undone.`
    )

    if (!isConfirmed) return

    try {
      const response = await deleteUserRequest(user._id)
      if (response.success) {
        toast.success('User deleted successfully')
        // Refresh the users list
        const updatedResponse = await getUsersRequest({
          page: currentPage,
          limit: itemsPerPage,
          search: searchTerm
        })
        if (updatedResponse.success) {
          setUsers(updatedResponse.data.users || [])
          setTotalPages(updatedResponse.data.pagination.totalPages || 1)
          setTotalUsers(updatedResponse.data.pagination.totalUsers || 0)
        }
      } else {
        toast.error(response.message || 'Failed to delete user')
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      toast.error('Error deleting user')
    }
  }



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
        duration: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    },
  }

  // Table columns configuration for users
  const tableColumns = [
    {
      key: 'serial',
      label: 'Sr.',
      width: 'w-10',
      render: (item, index) => {
        const serialNumber = (currentPage - 1) * itemsPerPage + index + 1
        return (
          <div className="text-slate-500 text-sm">{serialNumber}</div>
        )
      }
    },
    {
      key: 'name',
      label: 'Name',
      width: 'w-32 sm:w-40',
      render: (item) => (
        <div className="font-medium text-slate-900 text-sm">
          {item.name || 'Unknown User'}
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      width: 'w-40 sm:w-48',
      render: (item) => (
        <div className="text-slate-600 text-sm flex items-center gap-2">
          <Mail className="w-4 h-4 text-slate-400" />
          {item.email || 'No email'}
        </div>
      )
    },
    {
      key: 'mobile',
      label: 'Mobile',
      width: 'w-32 sm:w-36',
      render: (item) => (
        <div className="text-slate-600 text-sm flex items-center gap-2">
          <Phone className="w-4 h-4 text-slate-400" />
          {item.mobile || 'No mobile'}
        </div>
      )
    },
    {
      key: 'dailySteps',
      label: 'Daily Steps',
      width: 'w-24 sm:w-28',
      render: (item) => (
        <div className="text-slate-600 text-sm flex items-center gap-2">
          <Activity className="w-4 h-4 text-slate-400" />
          {item.dailySteps || 0}
        </div>
      )
    },
    {
      key: 'dietaryPreference',
      label: 'Diet Preference',
      width: 'w-24 sm:w-28',
      render: (item) => (
        <div className="text-slate-600 text-sm flex items-center gap-2">
          <Activity className="w-4 h-4 text-slate-400" />
          {item.preferences?.dietaryPreference || 'N/A'}
        </div>
      )
    },
    {
      key: 'isVerified',
      label: 'Verified',
      width: 'w-20 sm:w-24',
      render: (item) => (
        <div className="flex items-center gap-2">
          {item.isVerified ? (
            <CheckCircle className="w-4 h-4 text-green-500" />
          ) : (
            <XCircle className="w-4 h-4 text-red-500" />
          )}
          <span className={`text-xs font-medium ${item.isVerified ? 'text-green-600' : 'text-red-600'
            }`}>
            {item.isVerified ? 'Yes' : 'No'}
          </span>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      width: 'w-32 sm:w-36',
      render: (item) => (
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleViewUser(item)}
            className="bg-gray-900 hover:bg-zinc-600 text-white px-2 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
          >
            <Eye className="w-3 h-3" />
            View
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleDeleteUser(item)}
            className="bg-red-600 hover:bg-red-700 text-white px-2 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3 h-3" />
            Delete
          </motion.button>
        </div>
      )
    }
  ]



  // User Details Modal Component
  const UserDetailsModal = () => {
    if (!showUserModal || !selectedUser) return null

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0  bg-black/40 backdrop-blur-sm   bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowUserModal(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">User Details</h2>
                <button
                  onClick={() => setShowUserModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              {/* User Info */}
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Name</label>
                      <p className="text-gray-900 font-medium">{selectedUser.name || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-900 font-medium">{selectedUser.email || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Mobile</label>
                      <p className="text-gray-900 font-medium">{selectedUser.mobile || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Daily Steps</label>
                      <p className="text-gray-900 font-medium">{selectedUser.dailySteps || 0}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Dietary Preference</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.dietaryPreference || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Verified</label>
                      <div className="flex items-center gap-2">
                        {selectedUser.isVerified ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span className={`font-medium ${selectedUser.isVerified ? 'text-green-600' : 'text-red-600'
                          }`}>
                          {selectedUser.isVerified ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Profile Complete</label>
                      <div className="flex items-center gap-2">
                        {selectedUser.isProfileComplete ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span className={`font-medium ${selectedUser.isProfileComplete ? 'text-green-600' : 'text-red-600'
                          }`}>
                          {selectedUser.isProfileComplete ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Preferences (always render with safe fallbacks) */}
                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">User Preferences</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Activity Type</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.activityType || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Service Type</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.serviceType || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Dietary Preference</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.dietaryPreference || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Age</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.age ?? 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Gender</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.gender || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Height (CM)</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.height ? `${selectedUser.preferences.height} cm` : 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Weight (KG)</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.weight ? `${selectedUser.preferences.weight} kg` : 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Smoking</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.smoking === true ? 'Yes' : selectedUser?.preferences?.smoking === false ? 'No' : 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Drinking Alcohol</label>
                      <p className="text-gray-900 font-medium">{selectedUser?.preferences?.drinkingAlcohol === true ? 'Yes' : selectedUser?.preferences?.drinkingAlcohol === false ? 'No' : 'N/A'}</p>
                    </div>
                    {(selectedUser?.preferences?.healthConditions?.length ?? 0) > 0 ? (
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-gray-500">Health Conditions</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {(selectedUser?.preferences?.healthConditions ?? []).map((condition, index) => (
                            <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                              {condition}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-gray-500">Health Conditions</label>
                        <p className="text-gray-900 font-medium">N/A</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timestamps */}
                <div className="bg-blue-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Created At</label>
                      <p className="text-gray-900 font-medium">
                        {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleString() : 'N/A'}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Updated At</label>
                      <p className="text-gray-900 font-medium">
                        {selectedUser.updatedAt ? new Date(selectedUser.updatedAt).toLocaleString() : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowUserModal(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full min-h-screen bg-slate-50 p-3 sm:p-5 lg:p-8"
    >
      <Toaster position="top-center" />

      {/* Header Section */}
      <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
        <div className="bg-blue-50 rounded-xl sm:rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
          <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6">
            {/* Title Section */}
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shadow-sm"
              >
                <Users className="w-6 h-6 text-slate-700" />
              </motion.div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  User's
                </h1>
                <p className="text-slate-600 mt-1 text-sm sm:text-base">
                  Manage and view all your users
                </p>
              </div>
            </div>

            {/* Search Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search users by name, email, or mobile..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-80 px-4 py-2 pl-10 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Loading State */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-8 sm:p-12 flex items-center justify-center"
          >
            <div className="flex flex-col items-center justify-center text-slate-600">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-slate-300 border-t-slate-600 rounded-full mb-4"
              />
              <p className="font-medium">Loading users...</p>
            </div>
          </motion.div>
        )}

        {/* Table Section */}
        {!loading && (
          <motion.div
            key="table"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl sm:rounded-2xl shadow-sm overflow-hidden"
          >
            <Table
              data={filteredUsers}
              columns={tableColumns}
              loading={loading}
            />
          </motion.div>
        )}

        {/* Pagination Section */}
        {!loading && totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-6"
          >
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              loading={loading}
              totalItems={totalUsers}
              itemsPerPage={itemsPerPage}
              showInfo={true}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Details Modal */}
      <UserDetailsModal />

    </motion.div>
  )
}

export default Customers

