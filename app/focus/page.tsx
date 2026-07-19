'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Pause, Play, RotateCcw, Home, Volume2, VolumeX } from 'lucide-react'
import { Navigation } from '@/components/navigation'

export default function FocusSession() {
  const router = useRouter()
  const [duration, setDuration] = useState(25)
  const [isRunning, setIsRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(1500)
  const [session, setSession] = useState(null)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [deepFocus, setDeepFocus] = useState(false)
  const [sessionStarted, setSessionStarted] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    const checkSession = async () => {
      const session = await authClient.getSession()
      if (!session.data?.session) {
        router.push('/sign-in')
      } else {
        setSession(session.data)
      }
    }
    checkSession()
  }, [router])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false)
      if (soundEnabled) playSound()
      setSessionStarted(false)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, timeLeft, soundEnabled])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const playSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 800
    oscillator.type = 'sine'
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const startSession = () => {
    setTimeLeft(duration * 60)
    setIsRunning(true)
    setSessionStarted(true)
    if (deepFocus) {
      document.documentElement.style.overflow = 'hidden'
    }
  }

  const pauseSession = () => {
    setIsRunning(false)
  }

  const resumeSession = () => {
    setIsRunning(true)
  }

  const resetSession = () => {
    setIsRunning(false)
    setTimeLeft(duration * 60)
    setSessionStarted(false)
    document.documentElement.style.overflow = 'auto'
  }

  const endSession = () => {
    setIsRunning(false)
    setSessionStarted(false)
    document.documentElement.style.overflow = 'auto'
  }

  if (!session) return null

  // Deep Focus Mode - Fullscreen immersive experience
  if (deepFocus && sessionStarted) {
    const progressPercent = ((duration * 60 - timeLeft) / (duration * 60)) * 100

    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-gray-950 to-black flex flex-col items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#F26522]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F26522]/10 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-4">
          {/* Timer */}
          <div className="text-center mb-12">
            <div className="text-9xl font-bold text-white font-mono tracking-tighter mb-4">
              {formatTime(timeLeft)}
            </div>
            <p className="text-gray-400 text-sm uppercase tracking-widest">Focus Mode Active</p>
          </div>

          {/* Progress Ring */}
          <div className="relative w-32 h-32 mb-16">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#F26522"
                strokeWidth="2"
                strokeDasharray={`${(progressPercent / 100) * 282.7} 282.7`}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-sm font-medium">{Math.round(progressPercent)}%</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-6">
            <button
              onClick={pauseSession}
              className="p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-300 backdrop-blur-sm border border-white/20"
              title="Pause"
            >
              <Pause className="w-6 h-6" />
            </button>

            <button
              onClick={endSession}
              className="px-8 py-4 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white font-medium transition-all duration-300"
              title="End Session"
            >
              End Session
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Normal Session View
  return (
    <div 
      className="min-h-screen bg-transparent text-gray-900 selection:bg-gray-900 selection:text-white"
      style={{ display: 'block', minHeight: '100vh' }}
    >
      <Navigation />

      <main className="md:pl-64 md:pr-4 pt-4 pb-28 md:pb-4 w-full">
        {/* Header Card */}
        <div className="liquid-glass rounded-2xl px-5 py-6 sm:px-8 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Focus Session</h1>
              <p className="text-sm text-gray-600 mt-1 font-semibold">Ready to get things done?</p>
            </div>
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 rounded-full bg-white hover:bg-gray-100 text-gray-900 text-sm font-semibold transition-all border border-gray-200 shadow-sm cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>

        {/* Timer Control Card */}
        <div className="liquid-glass rounded-2xl p-8 sm:p-12 shadow-sm max-w-xl mx-auto flex flex-col items-center gap-8 mt-6">
          {/* Duration Selector */}
          {!sessionStarted && (
            <div className="flex gap-2 sm:gap-3 bg-gray-100/80 p-1.5 rounded-full border border-gray-200/50">
              {[15, 25, 45, 60].map((min) => (
                <button
                  key={min}
                  onClick={() => {
                    setDuration(min)
                    setTimeLeft(min * 60)
                  }}
                  className={`px-4 sm:px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                    duration === min
                      ? 'bg-gray-900 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {min}m
                </button>
              ))}
            </div>
          )}

          {/* Timer Display */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-7xl sm:text-8xl font-black text-gray-900 font-mono tracking-tighter">
              {formatTime(timeLeft)}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
              {sessionStarted ? (isRunning ? 'In Progress' : 'Paused') : 'Ready to focus?'}
            </p>
          </div>

          {/* Controls */}
          {!sessionStarted ? (
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
              <button
                onClick={startSession}
                className="flex-1 group px-6 py-3 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Play className="w-5 h-5" />
                <span>Start Session</span>
              </button>

              <button
                onClick={() => setDeepFocus(!deepFocus)}
                className={`px-6 py-3 rounded-xl font-semibold text-base transition-all duration-300 cursor-pointer ${
                  deepFocus
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200/85'
                }`}
              >
                {deepFocus ? 'Deep Focus On' : 'Deep Focus Off'}
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              {isRunning ? (
                <button
                  onClick={pauseSession}
                  className="p-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-900 transition-all cursor-pointer shadow-sm border border-gray-200/50"
                  title="Pause"
                >
                  <Pause className="w-6 h-6" />
                </button>
              ) : (
                <button
                  onClick={resumeSession}
                  className="p-3.5 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white transition-all cursor-pointer shadow-sm"
                  title="Resume"
                >
                  <Play className="w-6 h-6" />
                </button>
              )}

              <button
                onClick={resetSession}
                className="p-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-900 transition-all cursor-pointer shadow-sm border border-gray-200/50"
                title="Reset"
              >
                <RotateCcw className="w-6 h-6" />
              </button>

              <button
                onClick={() => router.push('/')}
                className="p-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-900 transition-all cursor-pointer shadow-sm border border-gray-200/50"
                title="Home"
              >
                <Home className="w-6 h-6" />
              </button>
            </div>
          )}

          {/* Settings */}
          <div className="w-full border-t border-gray-100 pt-6 mt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-gray-600" />
                ) : (
                  <VolumeX className="w-5 h-5 text-gray-400" />
                )}
                <span className="text-sm text-gray-700 font-semibold">Sound Notifications</span>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  soundEnabled ? 'bg-[#F26522]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    soundEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
