'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Navigation } from '@/components/navigation'
import {
  Bell, Volume2, Moon, Clock, Eye, Check,
  Shield, Zap, Palette, SlidersHorizontal,
  KeyRound, Trash2, Info
} from 'lucide-react'

const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
  <button
    onClick={onChange}
    role="switch"
    aria-checked={checked}
    className={`w-12 h-7 rounded-full transition-all duration-200 flex items-center cursor-pointer shrink-0 ${
      checked
        ? 'shadow-sm shadow-orange-200'
        : 'bg-gray-200'
    }`}
    style={checked ? { background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' } : {}}
  >
    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
  </button>
)

const SectionHeader = ({ icon: Icon, gradient, label }: { icon: any; gradient: string; label: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background: gradient }}>
      <Icon className="w-4 h-4 text-white" strokeWidth={2.5} />
    </div>
    <h2 className="text-sm font-black text-gray-900">{label}</h2>
  </div>
)

const SettingRow = ({ icon: Icon, label, description, control }: {
  icon?: any; label: string; description: string; control: React.ReactNode
}) => (
  <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-gray-900 leading-tight">{label}</p>
      <p className="text-xs text-gray-500 mt-0.5">{description}</p>
    </div>
    <div className="shrink-0">{control}</div>
  </div>
)

export default function Settings() {
  const router = useRouter()
  const [session, setSession] = useState<any>(null)
  const [settings, setSettings] = useState({
    notificationMode: 'all',
    soundEnabled: true,
    darkMode: false,
    defaultDuration: 25,
    dndMode: false,
    focusMode: false,
    autoBreak: true,
    compactView: false,
    weeklyDigest: true,
    sessionReminders: true,
  })
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      const session = await authClient.getSession()
      if (!session.data?.session) {
        router.push('/sign-in')
      } else {
        setSession(session.data)
        setLoading(false)
      }
    }
    checkSession()
  }, [router])

  const set = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setSaved(false)
  }
  const toggle = (key: string) => set(key, !settings[key as keyof typeof settings])

  const saveSettings = async () => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 2500) }
    } catch (e) { console.error(e) }
  }

  if (loading) return null

  const userName = session?.user?.name || 'User'
  const userEmail = session?.user?.email || ''

  return (
    <div className="min-h-screen bg-transparent text-gray-900" style={{ display: 'block' }}>
      <Navigation />

      <main className="md:pl-64 md:pr-6 pt-6 pb-28 md:pb-8 w-full px-4 md:px-0">

        {/* ── Page Header ───────────────────────────────────────────── */}
        <div className="liquid-glass rounded-3xl px-8 py-6 mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Settings</h1>
            <p className="text-sm text-gray-500 mt-1">Customize your Focus Studio experience</p>
          </div>
          <button
            onClick={saveSettings}
            className="inline-flex items-center gap-2 text-white rounded-2xl px-6 py-3 text-sm font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm shadow-orange-200/50 min-h-[44px]"
            style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
          >
            {saved ? (
              <><Check className="w-4 h-4" aria-hidden="true" /> Saved!</>
            ) : (
              <><Zap className="w-4 h-4" fill="white" aria-hidden="true" /> Save Changes</>
            )}
          </button>
        </div>

        {/* ── 2-Column Grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* ── LEFT COLUMN ─────────────────────────────────────────── */}

          {/* Session Settings */}
          <div className="liquid-glass rounded-3xl p-6">
            <SectionHeader icon={Clock} gradient="linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)" label="Session" />
            <div className="divide-y divide-gray-100/80">
              <SettingRow
                label="Default Duration"
                description="Preferred focus session length"
                control={
                  <select
                    value={settings.defaultDuration}
                    onChange={e => set('defaultDuration', Number(e.target.value))}
                    className="px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-semibold focus:outline-none focus:border-orange-400 transition-colors cursor-pointer"
                  >
                    <option value={15}>15 min</option>
                    <option value={25}>25 min</option>
                    <option value={45}>45 min</option>
                    <option value={60}>60 min</option>
                    <option value={90}>90 min</option>
                  </select>
                }
              />
              <SettingRow
                label="Focus Mode"
                description="Hide distracting UI during sessions"
                control={<ToggleSwitch checked={settings.focusMode} onChange={() => toggle('focusMode')} />}
              />
              <SettingRow
                label="Auto Break"
                description="Suggest breaks after each session"
                control={<ToggleSwitch checked={settings.autoBreak} onChange={() => toggle('autoBreak')} />}
              />
            </div>
          </div>

          {/* Notifications */}
          <div className="liquid-glass rounded-3xl p-6">
            <SectionHeader icon={Bell} gradient="linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)" label="Notifications" />
            <div className="divide-y divide-gray-100/80">
              <div className="pb-3">
                <p className="text-xs text-gray-500 mb-2.5 font-semibold">Alert mode</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'all',    label: 'All alerts'   },
                    { value: 'urgent', label: 'Urgent only'  },
                    { value: 'silent', label: 'Silent'       },
                    { value: 'none',   label: 'Disabled'     },
                  ].map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => set('notificationMode', value)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 ${
                        settings.notificationMode === value
                          ? 'text-white shadow-sm'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                      style={settings.notificationMode === value
                        ? { background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }
                        : {}
                      }
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <SettingRow
                label="Sound Effects"
                description="Play sound when session ends"
                control={<ToggleSwitch checked={settings.soundEnabled} onChange={() => toggle('soundEnabled')} />}
              />
              <SettingRow
                label="Session Reminders"
                description="Get nudged to start sessions"
                control={<ToggleSwitch checked={settings.sessionReminders} onChange={() => toggle('sessionReminders')} />}
              />
              <SettingRow
                label="Weekly Digest"
                description="Email summary of your progress"
                control={<ToggleSwitch checked={settings.weeklyDigest} onChange={() => toggle('weeklyDigest')} />}
              />
            </div>
          </div>

          {/* Appearance */}
          <div className="liquid-glass rounded-3xl p-6">
            <SectionHeader icon={Palette} gradient="linear-gradient(135deg, #e9d5ff 0%, #a855f7 100%)" label="Appearance" />
            <div className="divide-y divide-gray-100/80">
              <SettingRow
                label="Dark Mode"
                description="Reduce eye strain with dark theme"
                control={<ToggleSwitch checked={settings.darkMode} onChange={() => toggle('darkMode')} />}
              />
              <SettingRow
                label="Compact View"
                description="Show more content with less padding"
                control={<ToggleSwitch checked={settings.compactView} onChange={() => toggle('compactView')} />}
              />
              <div className="pt-3">
                <p className="text-xs text-gray-500 mb-2.5 font-semibold">Accent colour</p>
                <div className="flex gap-2">
                  {[
                    { color: '#f26522', label: 'Orange' },
                    { color: '#8b5cf6', label: 'Purple' },
                    { color: '#10b981', label: 'Green'  },
                    { color: '#3b82f6', label: 'Blue'   },
                    { color: '#f43f5e', label: 'Red'    },
                  ].map(({ color, label }) => (
                    <button
                      key={color}
                      aria-label={label}
                      className={`w-8 h-8 rounded-full transition-all duration-200 hover:scale-110 ${color === '#f26522' ? 'ring-2 ring-offset-2 ring-orange-400' : ''}`}
                      style={{ background: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Advanced & Privacy */}
          <div className="liquid-glass rounded-3xl p-6">
            <SectionHeader icon={Shield} gradient="linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)" label="Privacy & Advanced" />
            <div className="divide-y divide-gray-100/80">
              <SettingRow
                label="Do Not Disturb"
                description="Silence system notifications during focus"
                control={<ToggleSwitch checked={settings.dndMode} onChange={() => toggle('dndMode')} />}
              />
              <div className="py-3">
                <p className="text-sm font-semibold text-gray-900">Change Password</p>
                <p className="text-xs text-gray-500 mt-0.5 mb-2">Update your account password</p>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all duration-200 min-h-[36px]">
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  Change password
                </button>
              </div>
              <div className="pt-3">
                <p className="text-sm font-semibold text-red-600">Danger Zone</p>
                <p className="text-xs text-gray-500 mt-0.5 mb-2">Permanently delete all your data</p>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-all duration-200 min-h-[36px] border border-red-100">
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Delete account
                </button>
              </div>
            </div>
          </div>

          {/* Account Info — spans full width */}
          <div className="liquid-glass rounded-3xl p-6 lg:col-span-2">
            <SectionHeader icon={Info} gradient="linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)" label="Account" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Avatar + name */}
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-sm shrink-0"
                  style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
                >
                  {userName.trim().split(' ').map((n: string) => n[0]).slice(0, 2).join('').toUpperCase()}
                </div>
                <div>
                  <p className="text-base font-black text-gray-900">{userName}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{userEmail}</p>
                  <span className="inline-block text-xs font-bold text-orange-600 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-full mt-1">Pro plan</span>
                </div>
              </div>

              {/* Stats summary */}
              <div className="flex items-center gap-6 md:col-span-2 flex-wrap">
                {[
                  { label: 'Member since', value: 'Jul 2026' },
                  { label: 'Plan', value: 'Pro Workspace' },
                  { label: 'Data region', value: 'EU West' },
                  { label: 'Version', value: '1.0.0' },
                ].map(({ label, value }) => (
                  <div key={label} className="min-w-[100px]">
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{label}</p>
                    <p className="text-sm font-bold text-gray-900 mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
