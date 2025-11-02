'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Moon, Sun, Clock, User, Activity, Scale, History, Brain, Zap, RotateCcw } from 'lucide-react'
import AdBanner from './components/AdBanner'

type CalculationMode = 'sleep' | 'wake'
type AgeGroup = 'infant' | 'child' | 'teen' | 'young-adult' | 'adult' | 'senior'
type BodyType = 'slim' | 'medium' | 'overweight' | 'obese'
type Gender = 'male' | 'female'

interface SleepData {
  ageGroup: AgeGroup
  bodyType: BodyType
  gender: Gender
}

interface CalculationHistory {
  id: string
  mode: CalculationMode
  inputTime: string
  resultTime: string
  sleepHours: number
  ageGroup: AgeGroup
  bodyType: BodyType
  gender: Gender
  timestamp: number
}

const ageGroups = [
  { value: 'infant' as AgeGroup, label: 'Infant (0-3 years)', hours: 14 },
  { value: 'child' as AgeGroup, label: 'Child (4-6 years)', hours: 12 },
  { value: 'teen' as AgeGroup, label: 'Teen (7-18 years)', hours: 9 },
  { value: 'young-adult' as AgeGroup, label: 'Young Adult (18-30 years)', hours: 8 },
  { value: 'adult' as AgeGroup, label: 'Adult (30-50 years)', hours: 7.5 },
  { value: 'senior' as AgeGroup, label: 'Senior (50-80 years)', hours: 7 },
]

const bodyTypes = [
  { value: 'slim' as BodyType, label: 'Slim', adjustment: 0 },
  { value: 'medium' as BodyType, label: 'Medium', adjustment: 0 },
  { value: 'overweight' as BodyType, label: 'Overweight', adjustment: 0.5 },
  { value: 'obese' as BodyType, label: 'Obese', adjustment: 1 },
]

const genders = [
  { value: 'male' as Gender, label: 'Male', adjustment: 0 },
  { value: 'female' as Gender, label: 'Female', adjustment: 0.25 },
]

export default function Home() {
  const [mode, setMode] = useState<CalculationMode>('sleep')
  const [sleepData, setSleepData] = useState<SleepData>({
    ageGroup: 'young-adult',
    bodyType: 'medium',
    gender: 'male',
  })
  const [wakeTime, setWakeTime] = useState('07:00')
  const [sleepTime, setSleepTime] = useState('')
  const [calculatedTime, setCalculatedTime] = useState<string>('')
  const [history, setHistory] = useState<CalculationHistory[]>([])
  const [bedTime, setBedTime] = useState<string>('')
  const [sleepCycles, setSleepCycles] = useState<number>(0)

  useEffect(() => {
    const now = new Date()
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    setSleepTime(`${hours}:${minutes}`)
    
    // Load saved preferences from localStorage
    if (typeof window !== 'undefined') {
      const savedPreferences = localStorage.getItem('sleepPreferences')
      if (savedPreferences) {
        try {
          const prefs = JSON.parse(savedPreferences)
          setSleepData({
            ageGroup: prefs.ageGroup || 'young-adult',
            bodyType: prefs.bodyType || 'medium',
            gender: prefs.gender || 'male',
          })
        } catch (e) {
          console.error('Failed to load preferences:', e)
        }
      }
      
      // Load calculation history
      const savedHistory = localStorage.getItem('calculationHistory')
      if (savedHistory) {
        try {
          const historyData = JSON.parse(savedHistory)
          setHistory(historyData)
        } catch (e) {
          console.error('Failed to load history:', e)
        }
      }
    }
  }, [])

  const calculateSleepHours = (): number => {
    const baseHours = ageGroups.find(ag => ag.value === sleepData.ageGroup)?.hours || 8
    const bodyAdjustment = bodyTypes.find(bt => bt.value === sleepData.bodyType)?.adjustment || 0
    const genderAdjustment = genders.find(g => g.value === sleepData.gender)?.adjustment || 0
    
    return baseHours + bodyAdjustment + genderAdjustment
  }

  const restoreFromHistory = (item: CalculationHistory) => {
    // Restore mode
    setMode(item.mode)
    
    // Restore user conditions
    setSleepData({
      ageGroup: item.ageGroup,
      bodyType: item.bodyType,
      gender: item.gender,
    })
    
    // Restore time input
    if (item.mode === 'sleep') {
      setWakeTime(item.inputTime)
    } else {
      setSleepTime(item.inputTime)
    }
    
    // Scroll to top to show the calculator
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const calculateTime = () => {
    const sleepHours = calculateSleepHours()
    const sleepOnsetMinutes = 15 // Average time to fall asleep
    let resultTime = ''
    let calculatedBedTime = ''
    
    if (mode === 'sleep') {
      // Calculate sleep time based on wake time
      const [hours, minutes] = wakeTime.split(':').map(Number)
      const wakeDate = new Date()
      wakeDate.setHours(hours, minutes, 0, 0)
      
      // Calculate actual sleep time (when you fall asleep)
      const sleepDate = new Date(wakeDate.getTime() - sleepHours * 60 * 60 * 1000)
      const sleepHour = String(sleepDate.getHours()).padStart(2, '0')
      const sleepMinute = String(sleepDate.getMinutes()).padStart(2, '0')
      resultTime = `${sleepHour}:${sleepMinute}`
      
      // Calculate bedtime (accounting for sleep onset)
      const bedDate = new Date(sleepDate.getTime() - sleepOnsetMinutes * 60 * 1000)
      const bedHour = String(bedDate.getHours()).padStart(2, '0')
      const bedMinute = String(bedDate.getMinutes()).padStart(2, '0')
      calculatedBedTime = `${bedHour}:${bedMinute}`
      
      setCalculatedTime(resultTime)
      setBedTime(calculatedBedTime)
    } else {
      // Calculate wake time based on sleep time
      const [hours, minutes] = sleepTime.split(':').map(Number)
      const bedDate = new Date()
      bedDate.setHours(hours, minutes, 0, 0)
      
      // Calculate actual sleep time (after sleep onset)
      const sleepDate = new Date(bedDate.getTime() + sleepOnsetMinutes * 60 * 1000)
      
      // Calculate wake time
      const wakeDate = new Date(sleepDate.getTime() + sleepHours * 60 * 60 * 1000)
      const wakeHour = String(wakeDate.getHours()).padStart(2, '0')
      const wakeMinute = String(wakeDate.getMinutes()).padStart(2, '0')
      resultTime = `${wakeHour}:${wakeMinute}`
      
      calculatedBedTime = sleepTime
      setCalculatedTime(resultTime)
      setBedTime(calculatedBedTime)
    }
    
    // Calculate sleep cycles (each cycle is ~90 minutes)
    const totalSleepMinutes = sleepHours * 60
    const cycles = Math.round(totalSleepMinutes / 90)
    setSleepCycles(cycles)
    
    // Save preferences to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('sleepPreferences', JSON.stringify(sleepData))
      
      // Save to history
      const newHistoryItem: CalculationHistory = {
        id: Date.now().toString(),
        mode,
        inputTime: mode === 'sleep' ? wakeTime : sleepTime,
        resultTime,
        sleepHours,
        ageGroup: sleepData.ageGroup,
        bodyType: sleepData.bodyType,
        gender: sleepData.gender,
        timestamp: Date.now(),
      }
      
      const updatedHistory = [newHistoryItem, ...history].slice(0, 5)
      setHistory(updatedHistory)
      localStorage.setItem('calculationHistory', JSON.stringify(updatedHistory))
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Top Banner Ad */}
        <AdBanner 
          dataAdSlot="1234567890"
          dataAdFormat="horizontal"
          className="mb-8"
        />

        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-purple-600 p-3 rounded-full">
              <Moon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Sleep Time Calculator
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            Optimize your sleep schedule for better health and energy
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700">
          {/* Mode Toggle */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={() => setMode('sleep')}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                mode === 'sleep'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              <Moon className="w-5 h-5" />
              Calculate Sleep Time
            </button>
            <button
              onClick={() => setMode('wake')}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                mode === 'wake'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              <Sun className="w-5 h-5" />
              Calculate Wake Time
            </button>
          </div>

          {/* Time Input */}
          <div className="mb-8">
            <label className="block text-gray-300 mb-2 font-medium flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {mode === 'sleep' ? 'Wake Time' : 'Sleep Time'}
            </label>
            <input
              type="time"
              value={mode === 'sleep' ? wakeTime : sleepTime}
              onChange={(e) => mode === 'sleep' ? setWakeTime(e.target.value) : setSleepTime(e.target.value)}
              className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-lg"
            />
          </div>

          {/* User Conditions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Age Group */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium flex items-center gap-2">
                <User className="w-5 h-5" />
                Age Group
              </label>
              <select
                value={sleepData.ageGroup}
                onChange={(e) => setSleepData({ ...sleepData, ageGroup: e.target.value as AgeGroup })}
                className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {ageGroups.map((ag) => (
                  <option key={ag.value} value={ag.value}>
                    {ag.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Body Type */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Body Type
              </label>
              <select
                value={sleepData.bodyType}
                onChange={(e) => setSleepData({ ...sleepData, bodyType: e.target.value as BodyType })}
                className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {bodyTypes.map((bt) => (
                  <option key={bt.value} value={bt.value}>
                    {bt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Gender
              </label>
              <select
                value={sleepData.gender}
                onChange={(e) => setSleepData({ ...sleepData, gender: e.target.value as Gender })}
                className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {genders.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Calculate Button */}
          <button
            onClick={calculateTime}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
          >
            Calculate
          </button>

          {/* Result */}
          {calculatedTime && (
            <div className="mt-8 space-y-4">
              {/* Main Result */}
              <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/50 rounded-xl p-6 text-center">
                <p className="text-gray-300 mb-2">
                  {mode === 'sleep' ? 'You should go to sleep at:' : 'You should wake up at:'}
                </p>
                <p className="text-5xl md:text-6xl font-bold text-white mb-4">
                  {calculatedTime}
                </p>
                
                {/* Sleep Onset Info */}
                {mode === 'sleep' && (
                  <div className="bg-slate-800/50 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-300">Go to bed at:</span>
                      <span className="text-blue-400 font-bold text-lg">{bedTime}</span>
                      <span className="text-gray-500 text-xs">(~15 min to fall asleep)</span>
                    </div>
                  </div>
                )}
                
                <div className="text-sm text-gray-400 bg-slate-800/50 rounded-lg p-4">
                  <p className="mb-1">
                    <span className="font-semibold text-purple-400">Recommended sleep duration:</span>{' '}
                    {calculateSleepHours().toFixed(1)} hours
                  </p>
                  <p className="text-xs mt-2 text-gray-500">
                    Based on your age group, body type, and gender
                  </p>
                </div>
              </div>
              
              {/* Sleep Cycle Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Sleep Cycles */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-5 h-5 text-purple-400" />
                    <h3 className="text-lg font-semibold text-white">Sleep Cycles</h3>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-purple-400">{sleepCycles}</span>
                    <span className="text-gray-400">complete cycles</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Each cycle lasts ~90 minutes and includes light, deep, and REM sleep stages
                  </p>
                </div>
                
                {/* Sleep Onset Time */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-lg font-semibold text-white">Sleep Onset</h3>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-yellow-400">~15</span>
                    <span className="text-gray-400">minutes</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Average time to fall asleep. This varies by individual and conditions
                  </p>
                </div>
              </div>
              
              {/* Sleep Stages Breakdown */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-3">Sleep Stages Breakdown</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                  <div className="bg-slate-700/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-blue-400">
                      {Math.round(calculateSleepHours() * 0.5 * 10) / 10}h
                    </div>
                    <div className="text-xs text-gray-400 mt-1">Light Sleep</div>
                    <div className="text-xs text-gray-500">~50%</div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-purple-400">
                      {Math.round(calculateSleepHours() * 0.2 * 10) / 10}h
                    </div>
                    <div className="text-xs text-gray-400 mt-1">Deep Sleep</div>
                    <div className="text-xs text-gray-500">~20%</div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-pink-400">
                      {Math.round(calculateSleepHours() * 0.25 * 10) / 10}h
                    </div>
                    <div className="text-xs text-gray-400 mt-1">REM Sleep</div>
                    <div className="text-xs text-gray-500">~25%</div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-gray-400">
                      {Math.round(calculateSleepHours() * 0.05 * 10) / 10}h
                    </div>
                    <div className="text-xs text-gray-400 mt-1">Awake</div>
                    <div className="text-xs text-gray-500">~5%</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3 text-center">
                  Typical distribution of sleep stages throughout the night
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Recent Calculations History */}
        {history.length > 0 && (
          <div className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <History className="w-6 h-6 text-purple-400" />
              Recent Calculations
            </h2>
            <p className="text-sm text-gray-400 mb-4">Click on any calculation to restore its conditions</p>
            <div className="space-y-4">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => restoreFromHistory(item)}
                  className="w-full bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all cursor-pointer text-left group relative"
                >
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <RotateCcw className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {item.mode === 'sleep' ? (
                          <Moon className="w-4 h-4 text-purple-400" />
                        ) : (
                          <Sun className="w-4 h-4 text-yellow-400" />
                        )}
                        <span className="text-sm font-semibold text-purple-400">
                          {item.mode === 'sleep' ? 'Sleep Time' : 'Wake Time'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-gray-400">
                            {item.mode === 'sleep' ? 'Wake at:' : 'Sleep at:'}
                          </span>
                          <span className="text-white font-semibold ml-2">{item.inputTime}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">
                            {item.mode === 'sleep' ? 'Sleep at:' : 'Wake at:'}
                          </span>
                          <span className="text-white font-semibold ml-2">{item.resultTime}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="bg-slate-600 px-2 py-1 rounded text-gray-300">
                        {ageGroups.find(ag => ag.value === item.ageGroup)?.label.split('(')[0].trim()}
                      </span>
                      <span className="bg-slate-600 px-2 py-1 rounded text-gray-300">
                        {bodyTypes.find(bt => bt.value === item.bodyType)?.label}
                      </span>
                      <span className="bg-slate-600 px-2 py-1 rounded text-gray-300">
                        {genders.find(g => g.value === item.gender)?.label}
                      </span>
                      <span className="bg-purple-600/50 px-2 py-1 rounded text-purple-200">
                        {item.sleepHours.toFixed(1)}h
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Middle Banner Ad */}
        <AdBanner 
          dataAdSlot="0987654321"
          dataAdFormat="rectangle"
          className="my-8"
        />

        {/* Sleep Articles Section */}
        <div className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Sleep Knowledge Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link 
              href="/articles/sleep-at-10pm"
              className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all group"
            >
              <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 mb-2">
                If I Sleep at 10 PM, How Many Hours?
              </h3>
              <p className="text-sm text-gray-400">Discover optimal sleep duration when going to bed at 10 PM</p>
            </Link>
            
            <Link 
              href="/articles/sleep-cycles-explained"
              className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all group"
            >
              <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 mb-2">
                Understanding Sleep Cycles
              </h3>
              <p className="text-sm text-gray-400">Learn about 90-minute cycles and sleep stages</p>
            </Link>
            
            <Link 
              href="/articles/best-wake-up-time"
              className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all group"
            >
              <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 mb-2">
                What's the Best Time to Wake Up?
              </h3>
              <p className="text-sm text-gray-400">Find your optimal wake time based on science</p>
            </Link>
            
            <Link 
              href="/articles/how-much-sleep-do-i-need"
              className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all group"
            >
              <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 mb-2">
                How Much Sleep Do I Need?
              </h3>
              <p className="text-sm text-gray-400">Age-based sleep requirements and guidelines</p>
            </Link>
            
            <Link 
              href="/articles/improve-sleep-quality"
              className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all group"
            >
              <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 mb-2">
                10 Ways to Improve Sleep Quality
              </h3>
              <p className="text-sm text-gray-400">Proven strategies for better rest tonight</p>
            </Link>
            
            <Link 
              href="/articles/sleep-deprivation-effects"
              className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-purple-500/50 hover:bg-slate-700 transition-all group"
            >
              <h3 className="font-semibold text-purple-400 group-hover:text-purple-300 mb-2">
                Sleep Deprivation Effects
              </h3>
              <p className="text-sm text-gray-400">What happens when you don't sleep enough</p>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-gray-400 text-sm space-y-3">
          <p>
            Sleep recommendations are based on general guidelines. Consult a healthcare professional for personalized advice.
          </p>
          <div className="flex items-center justify-center gap-4 text-xs">
            <Link 
              href="/privacy" 
              className="text-purple-400 hover:text-purple-300 transition-colors underline"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-600">|</span>
            <span className="text-gray-500">© 2025 Sleep Time Calculator</span>
          </div>
        </footer>
      </div>
    </main>
  )
}
