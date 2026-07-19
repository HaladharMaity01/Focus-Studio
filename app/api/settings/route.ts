'use server'

import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function POST(request: Request) {
  try {
    const userId = await getUserId()
    const settings = await request.json()

    // In a production app, save settings to database
    // For now, return success
    return NextResponse.json({ success: true, settings })
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
}

export async function GET() {
  try {
    const userId = await getUserId()

    // In a production app, fetch settings from database
    // For now, return default settings
    return NextResponse.json({
      notifications: true,
      soundEnabled: true,
      blockNotifications: false,
      dndMode: false,
      breakDuration: 5,
    })
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
}
