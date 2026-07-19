'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = isSignUp
      ? await authClient.signUp.email({ email, password, name })
      : await authClient.signIn.email({ email, password })

    setLoading(false)

    if (error) {
      setError(error.message ?? 'Something went wrong')
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <main className="min-h-svh flex items-center justify-center px-4 bg-transparent relative z-20">
      <div className="w-full max-w-sm liquid-glass-strong rounded-2xl p-6 sm:p-8 shadow-xl">
        {/* Logo */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="w-12 h-12 mx-auto bg-gray-900 rounded-full flex items-center justify-center mb-3">
            <span className="text-white text-sm font-bold">FC</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            {isSignUp ? 'Get started' : 'Welcome back'}
          </h1>
          <p className="text-sm text-gray-500 mt-1.5 font-medium">
            {isSignUp
              ? 'Create your account to begin focusing'
              : 'Sign in to your account to continue'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name" className="text-sm font-semibold text-gray-800">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                placeholder="John Doe"
                className="bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 rounded-xl h-11 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 focus:bg-white transition-colors"
              />
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="text-sm font-semibold text-gray-800">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 rounded-xl h-11 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 focus:bg-white transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password" className="text-sm font-semibold text-gray-800">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              placeholder="••••••••"
              className="bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 rounded-xl h-11 focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20 focus:bg-white transition-colors"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 p-3 rounded-xl font-medium" role="alert">
              {error}
            </p>
          )}

          <Button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-[#F26522] hover:bg-[#e05a1a] text-white h-11 rounded-xl font-semibold text-base transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-sm"
          >
            {loading
              ? 'Please wait...'
              : isSignUp
                ? 'Create account'
                : 'Sign in'}
          </Button>
        </form>

        <p className="text-sm text-gray-500 text-center mt-6 font-medium">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <Link
            href={isSignUp ? '/sign-in' : '/sign-up'}
            className="text-[#F26522] font-semibold hover:text-[#e05a1a] transition-colors"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </Link>
        </p>
      </div>
    </main>
  )
}
