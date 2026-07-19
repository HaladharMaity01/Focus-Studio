'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Clock, CheckSquare, BarChart3, Settings, Home, Zap, LogOut } from 'lucide-react'

const navLinks = [
  { href: '/',         label: 'Dashboard', icon: Home        },
  { href: '/focus',    label: 'Focus',     icon: Clock       },
  { href: '/tasks',    label: 'Tasks',     icon: CheckSquare },
  { href: '/stats',    label: 'Stats',     icon: BarChart3   },
  { href: '/settings', label: 'Settings',  icon: Settings    },
]

export function Navigation() {
  const pathname  = usePathname()
  const router    = useRouter()
  const [name, setName] = useState('')
  const [initials, setInitials] = useState('?')

  useEffect(() => {
    authClient.getSession().then(res => {
      const n = res.data?.user?.name || ''
      setName(n)
      const parts = n.trim().split(' ').filter(Boolean)
      setInitials(parts.length >= 2
        ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
        : (parts[0]?.[0] || '?').toUpperCase())
    })
  }, [])

  const handleSignOut = async () => {
    await authClient.signOut()
    router.push('/sign-in')
  }

  const isActive = (path: string) => pathname === path

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-4 left-4 right-4 z-40 md:fixed md:top-4 md:left-4 md:bottom-4 md:right-auto md:w-56 liquid-glass rounded-3xl flex md:flex-col p-2 md:p-4 justify-around md:justify-start md:gap-1"
    >
      {/* ── Brand — desktop only ─────────────────────── */}
      <div className="hidden md:flex items-center gap-3 px-1 py-2 mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
          style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
          aria-hidden="true"
        >
          <Zap className="w-4 h-4 text-white" fill="white" />
        </div>
        <div>
          <p className="text-[15px] font-black text-gray-900 tracking-tight leading-none">Focus Studio</p>
          <p className="text-[11px] text-gray-400 font-medium mt-0.5">Deep Work Workspace</p>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden md:block h-px bg-gray-900/8 mx-1 mb-3" />

      {/* ── Nav links ───────────────────────────────── */}
      {navLinks.map(({ href, label, icon: Icon }) => {
        const active = isActive(href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`
              relative flex flex-col items-center gap-0.5
              md:flex-row md:gap-3 md:px-3
              px-2 py-2 md:py-3
              rounded-2xl md:rounded-xl
              min-w-[48px] min-h-[48px]
              transition-all duration-200 group
              ${active
                ? 'bg-gray-900 text-white shadow-sm'
                : 'text-gray-500 hover:bg-gray-900/6 hover:text-gray-900'
              }
            `}
          >
            <Icon
              className={`w-5 h-5 md:w-[18px] md:h-[18px] shrink-0 transition-transform duration-200 ${!active ? 'group-hover:scale-110' : ''}`}
              strokeWidth={active ? 2.5 : 2}
              aria-hidden="true"
            />
            {/* Mobile label */}
            <span className={`text-[10px] font-semibold leading-none md:hidden ${active ? 'text-white' : 'text-gray-400'}`}>
              {label}
            </span>
            {/* Desktop label */}
            <span className="hidden md:inline text-[13px] font-semibold">{label}</span>
            {/* Active dot */}
            {active && (
              <span
                className="hidden md:block absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-orange-400"
                aria-hidden="true"
              />
            )}
          </Link>
        )
      })}

      {/* ── User footer — desktop only ───────────────── */}
      <div className="hidden md:flex flex-col gap-1 mt-auto pt-4 border-t border-gray-100/70">
        {/* User identity */}
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl">
          {/* Avatar */}
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white text-xs font-black shadow-sm"
            style={{ background: 'linear-gradient(135deg, #f26522 0%, #ff8c52 100%)' }}
            aria-hidden="true"
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-gray-900 truncate leading-tight">{name || 'User'}</p>
            <p className="text-[11px] text-gray-400">Pro plan</p>
          </div>
        </div>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 w-full text-left min-h-[44px]"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-[13px] font-semibold">Sign out</span>
        </button>
      </div>
    </nav>
  )
}
