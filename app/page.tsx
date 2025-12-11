'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { differenceInYears, differenceInMonths, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds, format, addYears, isValid, parse } from 'date-fns'

interface AgeData {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
  totalDays: number
  totalHours: number
  totalMinutes: number
  totalSeconds: number
  nextBirthday: string
  daysUntilBirthday: number
}

export default function Home() {
  const [birthDate, setBirthDate] = useState('')
  const [birthTime, setBirthTime] = useState('00:00')
  const [ageData, setAgeData] = useState<AgeData | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isCalculating, setIsCalculating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      if (birthDate && ageData) {
        calculateAge()
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [birthDate, birthTime])

  const calculateAge = () => {
    if (!birthDate) return

    setIsCalculating(true)

    const birthDateTime = new Date(`${birthDate}T${birthTime}:00`)

    if (!isValid(birthDateTime)) {
      return
    }

    const now = new Date()

    const years = differenceInYears(now, birthDateTime)
    const months = differenceInMonths(now, birthDateTime) % 12
    const totalDays = differenceInDays(now, birthDateTime)

    const yearsPassed = addYears(birthDateTime, years)
    const monthsInDays = differenceInDays(now, addYears(birthDateTime, years).setMonth(birthDateTime.getMonth() + (differenceInMonths(now, birthDateTime) % 12)))

    const days = differenceInDays(now, birthDateTime) - (differenceInYears(now, birthDateTime) * 365.25)

    const totalHours = differenceInHours(now, birthDateTime)
    const totalMinutes = differenceInMinutes(now, birthDateTime)
    const totalSeconds = differenceInSeconds(now, birthDateTime)

    const nextBirthday = new Date(now.getFullYear(), birthDateTime.getMonth(), birthDateTime.getDate())
    if (nextBirthday < now) {
      nextBirthday.setFullYear(now.getFullYear() + 1)
    }
    const daysUntilBirthday = differenceInDays(nextBirthday, now)

    setAgeData({
      years,
      months,
      days: Math.floor(days % 365.25),
      hours: differenceInHours(now, birthDateTime) % 24,
      minutes: differenceInMinutes(now, birthDateTime) % 60,
      seconds: differenceInSeconds(now, birthDateTime) % 60,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      nextBirthday: format(nextBirthday, 'MMMM dd, yyyy'),
      daysUntilBirthday
    })

    setTimeout(() => setIsCalculating(false), 300)
  }

  const StatCard = ({ label, value, unit, icon, delay }: { label: string, value: number, unit: string, icon: string, delay: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, type: "spring" }}
      className="glass-effect rounded-2xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30"
    >
      <div className="text-4xl mb-3">{icon}</div>
      <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-2">
        {value.toLocaleString()}
      </div>
      <div className="text-sm text-gray-400 uppercase tracking-wider">{unit}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </motion.div>
  )

  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-shimmer shimmer-bg">
            Age Calculator
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">Discover your age in every possible dimension</p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect rounded-3xl p-8 md:p-12 mb-12 max-w-3xl mx-auto hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                📅 Birth Date
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                max={format(new Date(), 'yyyy-MM-dd')}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">
                ⏰ Birth Time
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all text-lg"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={calculateAge}
              disabled={!birthDate}
              className="w-full py-5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-500 hover:via-pink-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg uppercase tracking-wider shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              {isCalculating ? '⚡ Calculating...' : '🚀 Calculate My Age'}
            </motion.button>
          </div>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {ageData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Primary Age Display */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <StatCard label="Years Old" value={ageData.years} unit="Years" icon="🎂" delay={0.1} />
                <StatCard label="Months Old" value={ageData.months} unit="Months" icon="📆" delay={0.2} />
                <StatCard label="Days" value={ageData.days} unit="Days" icon="☀️" delay={0.3} />
                <StatCard label="Hours" value={ageData.hours} unit="Hours" icon="⏰" delay={0.4} />
              </div>

              {/* Live Counter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-effect rounded-3xl p-8 md:p-12"
              >
                <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  ⚡ Live Counter
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-white/10">
                    <div className="text-4xl font-bold text-purple-400">{ageData.minutes}</div>
                    <div className="text-sm text-gray-400 mt-2">Minutes</div>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-pink-500/10 to-blue-500/10 border border-white/10">
                    <div className="text-4xl font-bold text-pink-400">{ageData.seconds}</div>
                    <div className="text-sm text-gray-400 mt-2">Seconds</div>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 col-span-2 md:col-span-1">
                    <div className="text-4xl font-bold text-blue-400">{ageData.daysUntilBirthday}</div>
                    <div className="text-sm text-gray-400 mt-2">Days to Birthday 🎉</div>
                  </div>
                </div>
              </motion.div>

              {/* Total Time Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-effect rounded-3xl p-8 md:p-12"
              >
                <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  📊 Total Time Statistics
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center justify-between p-6 rounded-xl bg-gradient-to-r from-purple-500/10 to-transparent border border-white/10">
                    <span className="text-gray-300 text-lg">Total Days</span>
                    <span className="text-3xl font-bold text-purple-400">{ageData.totalDays.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between p-6 rounded-xl bg-gradient-to-r from-pink-500/10 to-transparent border border-white/10">
                    <span className="text-gray-300 text-lg">Total Hours</span>
                    <span className="text-3xl font-bold text-pink-400">{ageData.totalHours.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-transparent border border-white/10">
                    <span className="text-gray-300 text-lg">Total Minutes</span>
                    <span className="text-3xl font-bold text-blue-400">{ageData.totalMinutes.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between p-6 rounded-xl bg-gradient-to-r from-indigo-500/10 to-transparent border border-white/10">
                    <span className="text-gray-300 text-lg">Total Seconds</span>
                    <span className="text-3xl font-bold text-indigo-400">{ageData.totalSeconds.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>

              {/* Next Birthday Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="glass-effect rounded-3xl p-8 md:p-12 text-center"
              >
                <div className="text-6xl mb-4">🎊</div>
                <h3 className="text-2xl font-bold mb-2 text-gray-200">Next Birthday</h3>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {ageData.nextBirthday}
                </p>
                <p className="text-gray-400">
                  Only <span className="text-purple-400 font-bold">{ageData.daysUntilBirthday}</span> days to go!
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-16 text-gray-500 text-sm"
        >
          <p>Made with 💜 by Advanced Age Calculator</p>
          <p className="mt-2">Calculating moments, one second at a time</p>
        </motion.footer>
      </div>
    </div>
  )
}
