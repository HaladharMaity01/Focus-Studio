'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import {
  Clock,
  CheckSquare,
  BarChart3,
  Play,
  Flame,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Target,
  Zap,
  Sparkles,
} from 'lucide-react'

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

const STAT_GOAL_HOURS  = 100
const STAT_GOAL_STREAK = 30

/* Priority styling */
const priorityBadge: Record<string, string> = {
  high:   'bg-red-50   text-red-600   ring-1 ring-red-200',
  medium: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  low:    'bg-sky-50   text-sky-600   ring-1 ring-sky-200',
}
const priorityBar: Record<string, string> = {
  high:   'bg-red-400',
  medium: 'bg-amber-400',
  low:    'bg-sky-400',
}

export default function Dashboard() {
  const router = useRouter()
  const [session,    setSession]    = useState<any>(null)
  const [stats,      setStats]      = useState({ totalSessions: 0, totalFocusHours: 0, currentStreak: 0, longestStreak: 0 })
  const [tasks,      setTasks]      = useState<any[]>([])
  const [loading,    setLoading]    = useState(true)
  const [mounted,    setMounted]    = useState(false)
  const [londonTime, setLondonTime] = useState({ hh: '00', mm: '00', ss: '00', colon: true })
  const [localTime,  setLocalTime]  = useState({ hh: '00', mm: '00', ss: '00' })
  const [dateInfo,   setDateInfo]   = useState({ day: '', date: '', month: '' })

  useEffect(() => {
    setMounted(true)
    const tick = () => {
      const now = new Date()
      const lonStr = now.toLocaleString('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      const [lH, lM, lS] = lonStr.split(':')
      setLondonTime(prev => ({ hh: lH, mm: lM, ss: lS, colon: !prev.colon }))
      const locStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      const [locH, locM, locS] = locStr.split(':')
      setLocalTime({ hh: locH, mm: locM, ss: locS })
      const lonDt = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }))
      setDateInfo({ day: DAYS[lonDt.getDay()], date: String(lonDt.getDate()).padStart(2, '0'), month: MONTHS[lonDt.getMonth()] })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const init = async () => {
      const res = await authClient.getSession()
      if (!res.data?.session) { router.push('/sign-in'); return }
      setSession(res.data)
      try {
        const [sR, tR] = await Promise.all([fetch('/api/stats'), fetch('/api/tasks')])
        if (sR.ok) setStats(await sR.json())
        if (tR.ok) setTasks(await tR.json())
      } catch (e) { console.error(e) }
      finally { setLoading(false) }
    }
    init()
  }, [router])




  if (loading) return null

  const firstName  = (session?.user?.name || 'Focus User').split(' ')[0]
  const pending    = tasks.filter(t => !t.completed)
  const doneCount  = tasks.filter(t => t.completed).length
  const taskPct    = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0
  const londonHour = parseInt(mounted ? londonTime.hh : '12', 10)
  const greeting   = londonHour < 12 ? 'Good morning' : londonHour < 17 ? 'Good afternoon' : 'Good evening'
  const greetingEmoji = londonHour < 12 ? '🌤️' : londonHour < 17 ? '⚡' : '🌙'

  return (
    <div className="min-h-screen bg-transparent text-gray-900" style={{ display: 'block' }}>
      <Navigation />

      <main className="md:pl-64 md:pr-6 pt-6 pb-32 md:pb-8 w-full px-4 md:px-0">

        {/* ── HERO ROW: Welcome + Clock ─────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* Welcome card */}
          <div className="liquid-glass rounded-3xl p-8 md:col-span-2 flex flex-col justify-between min-h-[200px] relative overflow-hidden">
            {/* Subtle decorative gradient blob */}
            <div
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(242,101,34,0.08) 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <span className="text-xs font-bold text-amber-600 tracking-wide">Pro Workspace</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
                {greeting}, {firstName}! {greetingEmoji}
              </h1>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed max-w-md">
                {pending.length > 0
                  ? <>You have <strong className="text-gray-800 font-bold">{pending.length} task{pending.length > 1 ? 's' : ''}</strong> pending today. Pick one and get into flow. 🎯</>
                  : "All tasks complete — you're on fire today. Start a deep work session! 🔥"}
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 mt-8 flex-wrap">
              <Link
                href="/focus"
                className="inline-flex items-center gap-2.5 text-white rounded-2xl px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-md shadow-orange-200/50 min-h-[48px]"
                style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
              >
                <Play className="w-4 h-4 shrink-0" fill="white" aria-hidden="true" />
                Start Focus Session
              </Link>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 liquid-glass hover:bg-gray-100/80 rounded-2xl px-5 py-3.5 text-sm font-semibold text-gray-600 transition-all duration-200 min-h-[48px]"
              >
                View Tasks
              </Link>
            </div>
          </div>

          {/* Dither Clock */}
          <div className="relative overflow-hidden liquid-glass rounded-3xl p-6 md:col-span-1 flex flex-col justify-between min-h-[200px]">
            <div className="absolute inset-0 pointer-events-none opacity-[0.18]" aria-hidden="true" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Ccircle cx='1' cy='1' r='0.8' fill='%23f26522' fill-opacity='1'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat' }} />
            {/* Warm tint */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at top right, rgba(242,101,34,0.06) 0%, transparent 60%)' }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-xs font-black text-orange-500 uppercase tracking-widest">London · GMT</p>
                {mounted && (
                  <p className="text-sm font-semibold text-gray-600 mt-1">{dateInfo.day}, {dateInfo.date} {dateInfo.month}</p>
                )}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="text-xs text-emerald-600 font-bold">Live</span>
              </div>
            </div>

            <div
              className="relative z-10 flex-1 flex items-center justify-center py-4"
              role="timer"
              aria-label={`London time: ${mounted ? londonTime.hh : '00'}:${mounted ? londonTime.mm : '00'}`}
            >
              <span
                className="font-mono font-black text-gray-900 select-none tabular-nums"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 3.5rem)', letterSpacing: '-0.04em' }}
              >
                {mounted ? londonTime.hh : '00'}
                <span className={`text-orange-400 mx-1 transition-opacity duration-100 ${londonTime.colon ? 'opacity-100' : 'opacity-10'}`} aria-hidden="true">:</span>
                {mounted ? londonTime.mm : '00'}
                <span className={`text-orange-400 mx-1 transition-opacity duration-100 ${londonTime.colon ? 'opacity-100' : 'opacity-10'}`} aria-hidden="true">:</span>
                <span className="text-gray-400" style={{ fontSize: '60%' }}>{mounted ? londonTime.ss : '00'}</span>
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-gray-200/50 pt-4">
              <p className="text-xs font-semibold text-gray-400">Your local time</p>
              <p className="font-mono text-sm font-bold text-gray-600 tabular-nums">
                {mounted ? `${localTime.hh}:${localTime.mm}:${localTime.ss}` : '--:--:--'}
              </p>
            </div>
          </div>
        </div>

        {/* ── STATS GRID ───────────────────────────────────────────── */}
        <section aria-label="Performance overview" className="mb-8">
          <div className="flex items-center gap-2 mb-4 px-1">
            <Zap className="w-4 h-4 text-gray-400" aria-hidden="true" />
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">Your Overview</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 overflow-hidden">

            {/* Focus Hours */}
            <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)' }}
                aria-hidden="true"
              >
                <Clock className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                  {stats.totalFocusHours.toFixed(1)}
                  <span className="text-lg font-bold text-gray-400 ml-1">hrs</span>
                </p>
                <p className="text-sm text-gray-500 font-medium mt-1.5">Total focus time</p>
              </div>
              <div>
                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${Math.min((stats.totalFocusHours / STAT_GOAL_HOURS) * 100, 100)}%`, background: 'linear-gradient(90deg, #fb923c, #f97316)' }}
                    role="progressbar" aria-valuenow={stats.totalFocusHours} aria-valuemax={STAT_GOAL_HOURS}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">Goal: {STAT_GOAL_HOURS} hrs</p>
              </div>
            </div>

            {/* Current Streak */}
            <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)' }}
                aria-hidden="true"
              >
                <Flame className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                  {stats.currentStreak}
                  <span className="text-lg font-bold text-gray-400 ml-1">days</span>
                </p>
                <p className="text-sm text-gray-500 font-medium mt-1.5">Current streak</p>
              </div>
              <div>
                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${Math.min((stats.currentStreak / STAT_GOAL_STREAK) * 100, 100)}%`, background: 'linear-gradient(90deg, #fbbf24, #d97706)' }}
                    role="progressbar" aria-valuenow={stats.currentStreak} aria-valuemax={STAT_GOAL_STREAK}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">Goal: {STAT_GOAL_STREAK} days</p>
              </div>
            </div>

            {/* Task Completion */}
            <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)' }}
                  aria-hidden="true"
                >
                  <Target className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-sm font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-xl">{taskPct}%</span>
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                  {doneCount}
                  <span className="text-lg font-bold text-gray-400 ml-1">/ {tasks.length}</span>
                </p>
                <p className="text-sm text-gray-500 font-medium mt-1.5">Tasks completed</p>
              </div>
              <div>
                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${taskPct}%`, background: 'linear-gradient(90deg, #34d399, #059669)' }}
                    role="progressbar" aria-valuenow={taskPct} aria-valuemax={100}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">Today's completion rate</p>
              </div>
            </div>

            {/* Longest Streak */}
            <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)' }}
                aria-hidden="true"
              >
                <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                  {stats.longestStreak}
                  <span className="text-lg font-bold text-gray-400 ml-1">days</span>
                </p>
                <p className="text-sm text-gray-500 font-medium mt-1.5">Personal best</p>
              </div>
              <div>
                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${Math.min((stats.longestStreak / STAT_GOAL_STREAK) * 100, 100)}%`, background: 'linear-gradient(90deg, #60a5fa, #2563eb)' }}
                    role="progressbar" aria-valuenow={stats.longestStreak} aria-valuemax={STAT_GOAL_STREAK}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">Target: {STAT_GOAL_STREAK} days</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── QUICK NAV + TASK LIST ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* Quick Access */}
          <section className="lg:col-span-2 flex flex-col gap-3" aria-label="Quick access">
            <div className="flex items-center gap-2 mb-1 px-1">
              <BarChart3 className="w-4 h-4 text-gray-400" aria-hidden="true" />
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">Quick Access</h2>
            </div>

            {[
              {
                href: '/focus',
                label: 'Focus Session',
                desc: 'Start a deep work timer',
                icon: Clock,
                gradient: 'linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)',
                badge: 'Ready',
                badgeColor: 'text-orange-600 bg-orange-50',
              },
              {
                href: '/tasks',
                label: 'Task Manager',
                desc: 'Add and organize your tasks',
                icon: CheckSquare,
                gradient: 'linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)',
                badge: `${pending.length} pending`,
                badgeColor: pending.length > 0 ? 'text-amber-700 bg-amber-50' : 'text-emerald-600 bg-emerald-50',
              },
              {
                href: '/stats',
                label: 'Analytics',
                desc: 'Review productivity trends',
                icon: BarChart3,
                gradient: 'linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)',
                badge: 'Reports',
                badgeColor: 'text-blue-600 bg-blue-50',
              },
            ].map(({ href, label, desc, icon: Icon, gradient, badge, badgeColor }) => (
              <Link
                key={href}
                href={href}
                className="group liquid-glass hover:bg-white/70 rounded-3xl p-5 flex items-center gap-4 transition-all duration-200 hover:shadow-md active:scale-[0.99] min-h-[80px]"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-200"
                  style={{ background: gradient }}
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 leading-tight">{label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${badgeColor}`}>{badge}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all duration-200" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </section>

          {/* Task List */}
          <section className="lg:col-span-3 liquid-glass rounded-3xl p-6 flex flex-col" aria-label="Today's tasks">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #e9d5ff 0%, #a855f7 100%)' }}
                  aria-hidden="true"
                >
                  <CheckCircle2 className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-sm font-black text-gray-900">Focus Targets</h2>
                  <p className="text-xs text-gray-500 mt-0.5">{pending.length > 0 ? `${pending.length} remaining today` : 'All done!'}</p>
                </div>
              </div>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors px-3 py-2 rounded-xl hover:bg-gray-100/70 min-h-[36px]"
              >
                View all <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>

            {pending.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-10 text-center">
                <div
                  className="w-16 h-16 rounded-3xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)' }}
                  aria-hidden="true"
                >
                  <CheckCircle2 className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-base font-black text-gray-800">All caught up! 🎉</p>
                  <p className="text-sm text-gray-500 mt-1">No pending tasks. Great work today.</p>
                </div>
                <Link
                  href="/tasks"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white rounded-2xl px-5 py-3 min-h-[44px] transition-all duration-200 hover:scale-[1.02]"
                  style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                >
                  + Create a new task
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                {pending.slice(0, 5).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-4 px-3 py-3.5 rounded-2xl hover:bg-white/60 transition-all duration-150 group"
                  >
                    <div
                      className={`w-1 self-stretch min-h-[44px] rounded-full shrink-0 ${priorityBar[task.priority] ?? 'bg-gray-300'}`}
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{task.title}</p>
                      <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full mt-1.5 ${priorityBadge[task.priority] ?? ''}`}>
                        {task.priority} priority
                      </span>
                    </div>
                    <Link
                      href="/focus"
                      aria-label={`Start focus session for ${task.title}`}
                      className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-105"
                      style={{ background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)' }}
                    >
                      <Play className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors duration-200" fill="currentColor" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
                {pending.length > 5 && (
                  <Link
                    href="/tasks"
                    className="text-center text-xs font-bold text-gray-400 hover:text-gray-700 transition-colors py-3 flex items-center justify-center gap-1 min-h-[36px]"
                  >
                    +{pending.length - 5} more tasks
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </section>
        </div>

      </main>
    </div>
  )
}
