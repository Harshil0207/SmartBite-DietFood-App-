import React from 'react'

function Button({ text, onClick, disabled, loading, className = '', variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-800 to-blue-600 text-white hover:from-gray-500 hover:to-gray-500 shadow-lg shadow-fuchsia-600/30',
    outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50',
    subtle: 'bg-slate-100 text-slate-800 hover:bg-slate-200',
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5
        transition-all duration-200 active:scale-[0.99]
        ${variants[variant]}
        ${disabled ? 'opacity-60 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Saving...
        </span>
      ) : (
        text
      )}
    </button>
  )
}

export default Button