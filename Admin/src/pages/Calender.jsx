import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ChevronLeft,
    ChevronRight,
    Calendar as CalendarIcon,
    Clock,
    CheckCircle,
    XCircle,
    ArrowRight
} from 'lucide-react'

function Calender() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDates, setSelectedDates] = useState({ start: null, end: null })
    const [isSelecting, setIsSelecting] = useState(false)
    const [hoveredDate, setHoveredDate] = useState(null)

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    const getDaysInMonth = (date) => {
        const year = date.getFullYear()
        const month = date.getMonth()
        const firstDay = new Date(year, month, 1)
        const lastDay = new Date(year, month + 1, 0)
        const daysInMonth = lastDay.getDate()
        const startingDayOfWeek = firstDay.getDay()

        const days = []

        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null)
        }

        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day))
        }

        return days
    }

    const isDateInRange = (date) => {
        if (!selectedDates.start || !selectedDates.end) return false
        return date >= selectedDates.start && date <= selectedDates.end
    }

    const isDateSelected = (date) => {
        if (!date) return false
        return (
            (selectedDates.start && date.getTime() === selectedDates.start.getTime()) ||
            (selectedDates.end && date.getTime() === selectedDates.end.getTime())
        )
    }

    const handleDateClick = (date) => {
        if (!date) return

        if (!selectedDates.start || (selectedDates.start && selectedDates.end)) {
            setSelectedDates({ start: date, end: null })
            setIsSelecting(true)
        } else if (selectedDates.start && !selectedDates.end) {
            if (date < selectedDates.start) {
                setSelectedDates({ start: date, end: selectedDates.start })
            } else {
                setSelectedDates({ start: selectedDates.start, end: date })
            }
            setIsSelecting(false)
        }
    }

    const clearSelection = () => {
        setSelectedDates({ start: null, end: null })
        setIsSelecting(false)
    }

    const goToPreviousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const goToNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }

    const goToToday = () => {
        setCurrentDate(new Date())
    }

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const getDaysDifference = () => {
        if (!selectedDates.start || !selectedDates.end) return 0
        const diffTime = Math.abs(selectedDates.end - selectedDates.start)
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    }

    const calendarDays = getDaysInMonth(currentDate)
    const today = new Date()
    const isToday = (date) => date && date.toDateString() === today.toDateString()

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-8 px-4">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
                <div className="absolute bottom-0 -left-10 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />
            </div>

            <div className="max-w-6xl mx-auto relative">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-r from-black to-slate-500 rounded-xl">
                            <CalendarIcon className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 bg-clip-text text-transparent">
                            Calendar
                        </h1>
                    </div>
                    <p className="text-slate-600 text-lg">Select a date range to get started</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="lg:col-span-2"
                    >
                        <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/70 shadow-xl p-8">
                            <div className="flex items-center justify-between mb-8">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={goToPreviousMonth}
                                    className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </motion.button>

                                <div className="text-center">
                                    <h2 className="text-2xl font-bold text-slate-800">
                                        {months[currentDate.getMonth()]} {currentDate.getFullYear()}
                                    </h2>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={goToToday}
                                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                    >
                                        Go to Today
                                    </motion.button>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={goToNextMonth}
                                    className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </motion.button>
                            </div>

                            <div className="grid grid-cols-7 gap-2 mb-4">
                                {days.map((day) => (
                                    <div key={day} className="text-center text-sm font-semibold text-slate-600 py-2">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-2">
                                {calendarDays.map((date, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => handleDateClick(date)}
                                        onMouseEnter={() => setHoveredDate(date)}
                                        onMouseLeave={() => setHoveredDate(null)}
                                        disabled={!date}
                                        className={`
                    relative h-12 rounded-full font-medium transition-all duration-200
                    ${!date ? 'cursor-default' : 'cursor-pointer hover:shadow-lg'}
                    ${isToday(date) ? 'bg-blue-500 text-white shadow-lg' : ''}
                    ${isDateSelected(date) ? 'bg-gradient-to-r from-black/90 to-black/90 text-white shadow-lg' : ''}
                    ${isDateInRange(date) && !isDateSelected(date) ? 'bg-blue-200 text-blue-700' : ''}
                    ${hoveredDate === date && !isDateSelected(date) && !isToday(date) ? 'bg-slate-100 text-slate-700' : ''}
                    ${!isDateSelected(date) && !isToday(date) && !isDateInRange(date) ? 'text-slate-600 hover:text-slate-800' : ''}
                    `}
                                    >
                                        {date && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ duration: 0.2 }}
                                                className="flex items-center justify-center h-full"
                                            >
                                                {date.getDate()}
                                            </motion.div>
                                        )}

                                        {isDateSelected(date) && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ duration: 0.3, delay: 0.1 }}
                                                className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center"
                                            >
                                                <CheckCircle className="w-3 h-3 text-blue-500" />
                                            </motion.div>
                                        )}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/70 shadow-xl p-6">
                            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                Selection Summary
                            </h3>

                            <AnimatePresence mode="wait">
                                {!selectedDates.start ? (
                                    <motion.div
                                        key="no-selection"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-center py-8"
                                    >
                                        <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                                        <p className="text-slate-500">Click on a date to start selecting</p>
                                    </motion.div>
                                ) : !selectedDates.end ? (
                                    <motion.div
                                        key="partial-selection"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-4"
                                    >
                                        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                                            <p className="text-sm text-blue-600 font-medium">Start Date Selected</p>
                                            <p className="text-lg font-bold text-blue-800">
                                                {formatDate(selectedDates.start)}
                                            </p>
                                        </div>
                                        <p className="text-slate-500 text-sm text-center">
                                            Click on another date to complete the range
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="complete-selection"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-4"
                                    >
                                        <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                                            <p className="text-sm text-green-600 font-medium">Date Range Selected</p>
                                            <p className="text-lg font-bold text-green-800">
                                                {getDaysDifference()} day{getDaysDifference() !== 1 ? 's' : ''}
                                            </p>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                                <div>
                                                    <p className="text-sm text-slate-600">From</p>
                                                    <p className="font-semibold text-slate-800">
                                                        {formatDate(selectedDates.start)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex justify-center">
                                                <ArrowRight className="w-4 h-4 text-slate-400" />
                                            </div>

                                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                                                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                                                <div>
                                                    <p className="text-sm text-slate-600">To</p>
                                                    <p className="font-semibold text-slate-800">
                                                        {formatDate(selectedDates.end)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {(selectedDates.start || selectedDates.end) && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mt-6 space-y-3"
                                    >
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={clearSelection}
                                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl border border-red-200 hover:bg-red-100 transition-colors"
                                        >
                                            <XCircle className="w-4 h-4" />
                                            Clear Selection
                                        </motion.button>

                                        {selectedDates.start && selectedDates.end && (
                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-500 to-gray-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                                Confirm Selection
                                            </motion.button>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Calender
