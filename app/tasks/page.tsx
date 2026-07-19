'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Navigation } from '@/components/navigation'
import {
  Plus, Trash2, Check, CheckSquare,
  Target, Clock, Flame, ArrowRight,
  Filter, SortAsc, CheckCircle2
} from 'lucide-react'

const priorityGradient: Record<string, string> = {
  high:   'linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)',
  medium: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)',
  low:    'linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)',
}
const priorityBadge: Record<string, string> = {
  high:   'bg-red-50   text-red-600   ring-1 ring-red-200',
  medium: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  low:    'bg-sky-50   text-sky-600   ring-1 ring-sky-200',
}

type Priority = 'low' | 'medium' | 'high'
type Filter   = 'all' | 'pending' | 'done'

export default function Tasks() {
  const router = useRouter()
  const [tasks,       setTasks]       = useState<any[]>([])
  const [newTask,     setNewTask]     = useState('')
  const [newPriority, setNewPriority] = useState<Priority>('medium')
  const [filter,      setFilter]      = useState<Filter>('all')
  const [loading,     setLoading]     = useState(true)

  useEffect(() => {
    const init = async () => {
      const s = await authClient.getSession()
      if (!s.data?.session) { router.push('/sign-in'); return }
      await fetchTasks()
      setLoading(false)
    }
    init()
  }, [router])

  const fetchTasks = async () => {
    try {
      const r = await fetch('/api/tasks')
      if (r.ok) setTasks(await r.json())
    } catch (e) { console.error(e) }
  }

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTask.trim()) return
    try {
      const r = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTask, priority: newPriority }),
      })
      if (r.ok) { setNewTask(''); await fetchTasks() }
    } catch (e) { console.error(e) }
  }

  const toggleTask = async (id: string, completed: boolean) => {
    try {
      const r = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed }),
      })
      if (r.ok) await fetchTasks()
    } catch (e) { console.error(e) }
  }

  const deleteTask = async (id: string) => {
    try {
      const r = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      if (r.ok) await fetchTasks()
    } catch (e) { console.error(e) }
  }

  if (loading) return null

  const done     = tasks.filter(t => t.completed)
  const pending  = tasks.filter(t => !t.completed)
  const progress = tasks.length > 0 ? Math.round((done.length / tasks.length) * 100) : 0

  const displayed = filter === 'pending' ? pending : filter === 'done' ? done : tasks

  const highCount   = tasks.filter(t => !t.completed && t.priority === 'high').length
  const mediumCount = tasks.filter(t => !t.completed && t.priority === 'medium').length

  return (
    <div className="min-h-screen bg-transparent text-gray-900" style={{ display: 'block' }}>
      <Navigation />

      <main className="md:pl-64 md:pr-6 pt-6 pb-28 md:pb-8 w-full px-4 md:px-0">

        {/* ── Header ─────────────────────────────────────────────────── */}
        <div className="liquid-glass rounded-3xl px-8 py-6 mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Tasks</h1>
              <p className="text-sm text-gray-500 mt-1">
                {done.length} of {tasks.length} completed
                {pending.length > 0 && <> · <strong className="text-gray-700 font-bold">{pending.length} remaining</strong></>}
              </p>
            </div>
            {tasks.length > 0 && (
              <div className="text-right shrink-0">
                <p className="text-2xl font-black text-gray-900 tabular-nums">{progress}%</p>
                <p className="text-xs text-gray-400 font-semibold">complete</p>
              </div>
            )}
          </div>

          {/* Progress bar */}
          {tasks.length > 0 && (
            <div className="mt-5">
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #f26522, #ff8c52)' }}
                />
              </div>
            </div>
          )}
        </div>

        {/* ── 2-Col Layout ───────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* LEFT: Add Task + Summary ─────────────────────────────────── */}
          <div className="flex flex-col gap-5">

            {/* Add Task Form */}
            <div className="liquid-glass rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)' }}>
                  <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <h2 className="text-sm font-black text-gray-900">New Task</h2>
              </div>

              <form onSubmit={addTask} className="flex flex-col gap-3">
                <input
                  type="text"
                  value={newTask}
                  onChange={e => setNewTask(e.target.value)}
                  placeholder="What do you need to focus on?"
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 focus:bg-white transition-all text-sm font-medium"
                />
                {/* Priority selector */}
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as Priority[]).map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setNewPriority(p)}
                      className={`py-2 rounded-xl text-xs font-bold capitalize transition-all duration-200 ${
                        newPriority === p ? 'text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                      style={newPriority === p ? { background: priorityGradient[p] } : {}}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 text-white rounded-2xl px-6 py-3 text-sm font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm shadow-orange-200/50 min-h-[44px]"
                  style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Add Task
                </button>
              </form>
            </div>

            {/* Summary Card */}
            <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)' }}>
                  <Target className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <h2 className="text-sm font-black text-gray-900">Summary</h2>
              </div>

              {[
                { label: 'Pending',   value: pending.length,  color: '#f97316' },
                { label: 'Completed', value: done.length,     color: '#10b981' },
                { label: '🔴 High',   value: highCount,       color: '#ef4444' },
                { label: '🟡 Medium', value: mediumCount,     color: '#f59e0b' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-gray-600">{label}</p>
                  <span className="text-sm font-black tabular-nums" style={{ color }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Quick Action */}
            <div className="liquid-glass rounded-3xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)' }}>
                  <Clock className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Focus now</p>
                  <p className="text-xs text-gray-500">Start a work session</p>
                </div>
              </div>
              <button
                onClick={() => router.push('/focus')}
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shrink-0 transition-all duration-200 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                aria-label="Go to focus page"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* RIGHT: Task List ──────────────────────────────────────────── */}
          <div className="lg:col-span-2 liquid-glass rounded-3xl p-6 flex flex-col">

            {/* Filter tabs */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex gap-2 bg-gray-100/80 p-1 rounded-2xl">
                {(['all', 'pending', 'done'] as Filter[]).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-all duration-200 ${
                      filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {f} {f === 'all' ? `(${tasks.length})` : f === 'pending' ? `(${pending.length})` : `(${done.length})`}
                  </button>
                ))}
              </div>
            </div>

            {/* Empty state */}
            {displayed.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div className="w-16 h-16 rounded-3xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)' }}>
                  <CheckCircle2 className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-base font-black text-gray-800">
                    {filter === 'done' ? 'No completed tasks yet' : filter === 'pending' ? 'All done! 🎉' : 'No tasks yet'}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {filter === 'all' ? 'Add your first task using the form.' : 'Switch filter to see all tasks.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-gray-100/80">
                {displayed.map(task => (
                  <div
                    key={task.id}
                    className={`flex items-center gap-4 py-4 first:pt-0 last:pb-0 group transition-all duration-150 ${
                      task.completed ? 'opacity-60' : ''
                    }`}
                  >
                    {/* Priority bar */}
                    <div
                      className="w-1 self-stretch min-h-[44px] rounded-full shrink-0"
                      style={{ background: priorityGradient[task.priority] ?? '#e5e7eb' }}
                      aria-hidden="true"
                    />

                    {/* Checkbox */}
                    <button
                      onClick={() => toggleTask(task.id, task.completed)}
                      aria-label={task.completed ? 'Mark as pending' : 'Mark as complete'}
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 shrink-0 ${
                        task.completed
                          ? 'border-emerald-400 bg-emerald-400'
                          : 'border-gray-300 hover:border-orange-400'
                      }`}
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} aria-hidden="true" />}
                    </button>

                    {/* Task content */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold leading-tight truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                        {task.title}
                      </p>
                      <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full mt-1.5 ${priorityBadge[task.priority] ?? ''}`}>
                        {task.priority} priority
                      </span>
                    </div>

                    {/* Focus + Delete */}
                    <div className="flex items-center gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={() => router.push('/focus')}
                        aria-label={`Focus on ${task.title}`}
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all duration-200 hover:scale-105"
                        style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                      >
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-all duration-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  )
}
