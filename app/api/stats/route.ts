'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { focusSessions, focusStreaks, dailyStats } from '@/lib/db/schema'
import { eq, count, sum } from 'drizzle-orm'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function GET() {
  try {
    const userId = await getUserId()

    // Get total sessions
    const sessionCount = await db
      .select({ count: count() })
      .from(focusSessions)
      .where(eq(focusSessions.userId, userId))

    // Get total focus hours
    const focusHours = await db
      .select({ total: sum(focusSessions.duration) })
      .from(focusSessions)
      .where(eq(focusSessions.userId, userId))

    // Get streak data
    const streakData = await db
      .select()
      .from(focusStreaks)
      .where(eq(focusStreaks.userId, userId))
      .limit(1)

    const streak = streakData[0] || {
      currentStreak: 0,
      longestStreak: 0,
      totalFocusHours: 0,
    }

    return NextResponse.json({
      totalSessions: sessionCount[0]?.count || 0,
      totalFocusHours: (focusHours[0]?.total || 0) / 60,
      currentStreak: streak.currentStreak || 0,
      longestStreak: streak.longestStreak || 0,
    })
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
}
