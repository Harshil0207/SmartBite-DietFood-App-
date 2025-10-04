import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, PlusSquare, Users, Package, CalendarDays, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'
import logo from '../assets/logo.png'
import smartbite from '../assets/smartbite.png'
import useAuth from '../hooks/useAuth'

function Sidebar() {
  const navigate = useNavigate()
  const { logout } = useAuth()


  const linkBase = `
    flex items-center gap-3 px-4 py-3 text-gray-400
    hover:bg-gray-800 hover:text-gray-200
    transition-all duration-300 ease-in-out
    rounded-xl text-sm font-medium group lg:justify-center lg:group-hover/sidebar:justify-start
  `
  const activeClass = `
    flex items-center gap-3 px-4 py-3 text-gray-200
    bg-green-800 font-semibold rounded-xl text-sm
    border-l-4 border-emerald-500 shadow-sm lg:justify-center lg:group-hover/sidebar:justify-start
  `

  return (
    <aside className="w-full h-full sm:w-64 md:w-64 lg:w-16 lg:hover:w-64 overflow-hidden transition-[width] 
    duration-300 ease-in-out bg-gray-900/95 backdrop-blur-xl shadow-xl border-r border-gray-700 flex flex-col group/sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-gray-700 lg:justify-center lg:group-hover/sidebar:justify-start">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="w-15 h-15 bg-gradient-to-br bg-white rounded-xl flex items-center justify-center shadow-md ring-1 ring-emerald-500/30 shrink-0"
        >
          <img src={smartbite} alt="SmartBite" className="w-20 h-20 object-contain" />
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="block lg:hidden lg:group-hover/sidebar:block transition-opacity duration-200">
          <div className="text-lg font-bold tracking-tight text-gray-200">SmartBite</div>
          <div className="text-xs text-gray-400 -mt-0.5">Admin</div>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-4 space-y-2 px-3">
        {/* <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }}>
          <NavLink to="/home" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity
             text-gray-200 duration-200">Home</span>
          </NavLink>
        </motion.div> */}
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}>
          <NavLink to="/customers" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <Users className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity text-gray-200 duration-200">Customers</span>
          </NavLink>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}>
          <NavLink to="/add-recipe" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <PlusSquare className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity text-gray-200 duration-200">Add Recipe</span>
          </NavLink>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.11 }}>
          <NavLink to="/inventory" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <Package className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity text-gray-200 duration-200">Inventory</span>
          </NavLink>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.11 }}>
          <NavLink to="/calender" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity text-gray-200 
            duration-200">Calender</span>
          </NavLink>
        </motion.div>
      </nav>
      {/* Footer / Logout */}
      <div className="mt-auto p-3 border-t border-gray-800">
        <button
          type="button"
          onClick={async () => { try { await logout(); } finally { navigate('/login', { replace: true }) } }}
          className="w-full flex items-center justify-center gap-2 px-4 py-3
          bg-gray-800/70 hover:bg-gray-800 text-emerald-300 hover:text-emerald-200
          border border-emerald-500/30 hover:border-emerald-500/50 rounded-xl
          transition-all duration-200 shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block">Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar

