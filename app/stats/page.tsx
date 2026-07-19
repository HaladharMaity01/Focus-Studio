'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Navigation } from '@/components/navigation'
import {
  Clock, Flame, TrendingUp, Zap,
  Target, Calendar, Award, BarChart3,
  Download, ArrowUpRight, CheckCircle2
} from 'lucide-react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/* Simulated weekly data until real API is wired */
const MOCK_WEEK = [1.5, 3.2, 2.0, 0, 4.5, 1.0, 2.8]

export default function Stats() {
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const s = await authClient.getSession()
      if (!s.data?.session) { router.push('/sign-in'); return }
      try {
        const r = await fetch('/api/stats')
        if (r.ok) setStats(await r.json())
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    init()
  }, [router])

  if (loading) return null

  const totalHours   = stats?.totalFocusHours  ?? 0
  const sessions     = stats?.totalSessions    ?? 0
  const streak       = stats?.currentStreak    ?? 0
  const bestStreak   = stats?.longestStreak    ?? 0
  const weekPct      = Math.min(Math.round((totalHours / 40) * 100), 100)
  const monthPct     = Math.min(Math.round((totalHours / 160) * 100), 100)
  const allTimePct   = Math.min(Math.round((totalHours / 500) * 100), 100)
  const maxBar       = Math.max(...MOCK_WEEK, 1)

  return (
    <div className="min-h-screen bg-transparent text-gray-900" style={{ display: 'block' }}>
      <Navigation />

      <main className="md:pl-64 md:pr-6 pt-6 pb-28 md:pb-8 w-full px-4 md:px-0">

        {/* ── Header ─────────────────────────────────────────────────── */}
        <div className="liquid-glass rounded-3xl px-8 py-6 mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Analytics</h1>
            <p className="text-sm text-gray-500 mt-1">Your productivity at a glance</p>
          </div>
          <button
            className="inline-flex items-center gap-2 liquid-glass hover:bg-white/80 rounded-2xl px-5 py-3 text-sm font-bold text-gray-600 transition-all duration-200 min-h-[44px]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Export JSON
          </button>
        </div>

        {/* ── Stat Cards ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-5">

          {/* Focus Time */}
          <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)' }}>
              <Clock className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                {totalHours.toFixed(1)}<span className="text-lg font-bold text-gray-400 ml-1">hrs</span>
              </p>
              <p className="text-sm text-gray-500 font-medium mt-1.5">Total focus time</p>
            </div>
            <div>
              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min((totalHours / 100) * 100, 100)}%`, background: 'linear-gradient(90deg, #fb923c, #f97316)' }} />
              </div>
              <p className="text-xs text-gray-400 mt-2">Goal: 100 hrs</p>
            </div>
          </div>

          {/* Sessions */}
          <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #e9d5ff 0%, #a855f7 100%)' }}>
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                {sessions}<span className="text-lg font-bold text-gray-400 ml-1">sessions</span>
              </p>
              <p className="text-sm text-gray-500 font-medium mt-1.5">Completed sessions</p>
            </div>
            <div>
              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min((sessions / 100) * 100, 100)}%`, background: 'linear-gradient(90deg, #c084fc, #9333ea)' }} />
              </div>
              <p className="text-xs text-gray-400 mt-2">Goal: 100 sessions</p>
            </div>
          </div>

          {/* Current Streak */}
          <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)' }}>
              <Flame className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                {streak}<span className="text-lg font-bold text-gray-400 ml-1">days</span>
              </p>
              <p className="text-sm text-gray-500 font-medium mt-1.5">Current streak</p>
            </div>
            <div>
              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min((streak / 30) * 100, 100)}%`, background: 'linear-gradient(90deg, #fbbf24, #d97706)' }} />
              </div>
              <p className="text-xs text-gray-400 mt-2">Goal: 30 days</p>
            </div>
          </div>

          {/* Best Streak */}
          <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-5 min-w-0 overflow-hidden">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)' }}>
              <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900 tabular-nums leading-none">
                {bestStreak}<span className="text-lg font-bold text-gray-400 ml-1">days</span>
              </p>
              <p className="text-sm text-gray-500 font-medium mt-1.5">Personal best</p>
            </div>
            <div>
              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min((bestStreak / 30) * 100, 100)}%`, background: 'linear-gradient(90deg, #60a5fa, #2563eb)' }} />
              </div>
              <p className="text-xs text-gray-400 mt-2">Target: 30 days</p>
            </div>
          </div>
        </div>

        {/* ── Middle Row: Activity Chart + Progress Rings ─────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">

          {/* Weekly Activity Bar Chart */}
          <div className="liquid-glass rounded-3xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)' }}>
                  <BarChart3 className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-sm font-black text-gray-900">Weekly Activity</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Focus hours per day</p>
                </div>
              </div>
              <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1.5 rounded-xl">This week</span>
            </div>

            <div className="flex items-end gap-3 h-40">
              {DAYS.map((day, i) => {
                const val = MOCK_WEEK[i]
                const pct = (val / maxBar) * 100
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <p className="text-xs font-bold text-gray-500 tabular-nums">{val > 0 ? `${val}h` : ''}</p>
                    <div className="w-full rounded-xl overflow-hidden bg-gray-100" style={{ height: '96px' }}>
                      <div
                        className="w-full rounded-xl transition-all duration-700"
                        style={{
                          height: `${pct}%`,
                          marginTop: `${100 - pct}%`,
                          background: val > 3
                            ? 'linear-gradient(180deg, #fb923c, #f97316)'
                            : val > 0
                              ? 'linear-gradient(180deg, #fed7aa, #fb923c)'
                              : 'transparent'
                        }}
                      />
                    </div>
                    <p className="text-xs font-semibold text-gray-400">{day}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Progress Rings */}
          <div className="liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)' }}>
                <Target className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-sm font-black text-gray-900">Progress</h2>
                <p className="text-xs text-gray-500 mt-0.5">Goal completion</p>
              </div>
            </div>

            {[
              { label: 'This Week',  pct: weekPct,    goal: '40 hrs',  color: '#fb923c' },
              { label: 'This Month', pct: monthPct,   goal: '160 hrs', color: '#a855f7' },
              { label: 'All Time',   pct: allTimePct, goal: '500 hrs', color: '#10b981' },
            ].map(({ label, pct, goal, color }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-semibold text-gray-600">{label}</p>
                  <span className="text-xs font-black tabular-nums" style={{ color }}>{pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Goal: {goal}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom Row: Achievements + Milestones ───────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Achievements */}
          <div className="liquid-glass rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)' }}>
                <Award className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-sm font-black text-gray-900">Achievements</h2>
                <p className="text-xs text-gray-500 mt-0.5">Milestones unlocked</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🔥', label: 'First Streak',   desc: 'Complete 3 days',      locked: streak < 3   },
                { icon: '⚡', label: 'Speed Runner',    desc: 'Complete 10 sessions', locked: sessions < 10 },
                { icon: '🎯', label: 'Century',         desc: '100 hours focused',    locked: totalHours < 100 },
                { icon: '🏆', label: 'Iron Focus',      desc: '30 day streak',        locked: bestStreak < 30 },
                { icon: '🌅', label: 'Early Bird',      desc: 'Focus before 8am',     locked: true         },
                { icon: '🌙', label: 'Night Owl',       desc: 'Focus after 10pm',     locked: true         },
              ].map(({ icon, label, desc, locked }) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 ${
                    locked ? 'opacity-40 bg-gray-50' : 'bg-orange-50 border border-orange-100/80'
                  }`}
                >
                  <span className="text-2xl leading-none">{icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">{label}</p>
                    <p className="text-[11px] text-gray-500 truncate">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones + Export */}
          <div className="flex flex-col gap-5">
            {/* Quick milestones */}
            <div className="liquid-glass rounded-3xl p-6 flex-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)' }}>
                  <Calendar className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-sm font-black text-gray-900">Milestones</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Next targets</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'First 10 hrs',   target: 10,  current: totalHours,   unit: 'hrs',     color: '#fb923c' },
                  { label: 'First 10 sessions', target: 10, current: sessions,    unit: 'sessions', color: '#a855f7' },
                  { label: '7-day streak',   target: 7,   current: streak,       unit: 'days',    color: '#f59e0b' },
                ].map(({ label, target, current, unit, color }) => {
                  const pct = Math.min(Math.round((current / target) * 100), 100)
                  return (
                    <div key={label}>
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-semibold text-gray-700">{label}</p>
                        <span className="text-xs font-black tabular-nums text-gray-500">{Math.min(current, target)}/{target} {unit}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Export */}
            <div className="liquid-glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-black text-gray-900">Export Data</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Download your focus history</p>
                </div>
                <button
                  className="inline-flex items-center gap-2 text-white rounded-2xl px-5 py-3 text-sm font-bold transition-all duration-200 hover:scale-[1.02] min-h-[44px] shadow-sm shadow-orange-200/50"
                  style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Export
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}
