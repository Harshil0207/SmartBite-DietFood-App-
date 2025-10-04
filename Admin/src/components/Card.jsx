import React from 'react'

function Card({ className = '', children }) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl border border-slate-200/60
        bg-gradient-to-br from-white via-white to-slate-50
        shadow-[0_18px_45px_-18px_rgba(0,0,0,0.35)]
        ring-1 ring-white/40 hover:ring-emerald-300/40
        backdrop-blur supports-[backdrop-filter]:bg-white/75
        transition-all duration-300 will-change-transform
        ${className}
      `}
    >
      {/* subtle top highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-fuchsia-500 opacity-70" />
      <div className="p-6 md:p-8">
        {children}
      </div>
    </div>
  )
}

export default Card