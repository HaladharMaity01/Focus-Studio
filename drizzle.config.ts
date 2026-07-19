import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './lib/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://postgres:postgres@localhost:5432/postgres',
  },
  // Only manage tables belonging to the Focus app
  tablesFilter: [
    'user',
    'session',
    'account',
    'verification',
    'focus_sessions',
    'tasks',
    'focus_streaks',
    'daily_stats',
  ],
})
