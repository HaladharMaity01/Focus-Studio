# ⚡ Focus Studio

Focus Studio is an ultra-premium, glassmorphic productivity and deep work workspace built to help developers and professionals enter the "flow state" effortlessly. Built with Next.js 16, React 19, Tailwind CSS v4, Drizzle ORM, PostgreSQL, and Better Auth.

---

## 🎨 Visual Identity & Design System

Focus Studio uses a custom **Liquid Glass (Glassmorphism)** aesthetics system. You can inspect the global styles at [app/globals.css](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/globals.css).

Key Design Highlights:
*   **Translucent Frosted Panels**: Created using CSS backdrop filters, thin borders, and radial/linear orange-to-amber gradients.
*   **Dither Clocks**: Retro-futuristic digital clock displays with custom SVG dot dither overlays.
*   **Haptic Audio Effects**: Sine wave oscillators built with Web Audio API that generate feedback without heavy audio assets.
*   **Liquid Glass Cards**: Smooth hovering, card scale micro-animations, and dynamic borders that react to user inputs.

---

## 📂 Key Codebase Components

Here are links to the core architecture components:

*   **Database Schema**: [lib/db/schema.ts](file:///c:/Users/hacke/Downloads/focus-and-deep-work/lib/db/schema.ts) — Defines user accounts, sessions, tasks, focus streaks, and daily stats.
*   **Main Dashboard**: [app/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/page.tsx) — Displays greeting, local & GMT London clocks, and quick navigation.
*   **Focus Session**: [app/focus/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/focus/page.tsx) — Immersive, fullscreen Pomodoro timer with progress ring and oscillator-based audio alerts.
*   **Task Manager**: [app/tasks/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/tasks/page.tsx) — Prioritized task list with progress percentages.
*   **Productivity Analytics**: [app/stats/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/stats/page.tsx) — Displays focus streaks, completed sessions, and export options.
*   **Workspace Settings**: [app/settings/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/settings/page.tsx) — Comprehensive customizations for sound, focus times, and Do-Not-Disturb modes.
*   **Auth Configuration**: [lib/auth.ts](file:///c:/Users/hacke/Downloads/focus-and-deep-work/lib/auth.ts) & [lib/auth-client.ts](file:///c:/Users/hacke/Downloads/focus-and-deep-work/lib/auth-client.ts) — Handles session management using Better Auth.
*   **Database Configuration**: [drizzle.config.ts](file:///c:/Users/hacke/Downloads/focus-and-deep-work/drizzle.config.ts) & [lib/db/index.ts](file:///c:/Users/hacke/Downloads/focus-and-deep-work/lib/db/index.ts) — Connects to PostgreSQL and configures migration files.

---

## ✨ Features

### 1. Interactive Dashboard
*   **Dynamic Greeting**: Adjusts based on GMT London timezone clock (e.g. Good Morning, Good Afternoon, Good Evening).
*   **Synchronized Dither Clocks**: Displays live London (GMT) time with ticking colon separators and user's local timezone clock.
*   **Weekly Goal Progress**: Displays progress indicators for total focus hours, streak completion, and task completion rates.
*   **Quick Access Cards**: Direct links to start sessions, manage tasks, or view reports.

### 2. Immersive Focus Session (Pomodoro)
*   **Immersive Deep Focus Mode**: A distraction-free fullscreen timer that hides navigation tabs, sets document body scrolling constraints, and shows animated background blur blobs.
*   **Web Audio Alerts**: Play custom sound effects synthesized dynamically via the browser Web Audio API oscillator node, requiring zero external MP3 assets.
*   **Adjustable Durations**: Choose between 15, 25, 45, or 60-minute sessions.
*   **Progress Rings**: Interactive SVG circle indicating current focus progress.

### 3. Task Manager
*   **Priority Categories**: Assign priority levels (High, Medium, Low) that map to styled badges and colored indicators.
*   **Real-time Progress Indicator**: Dynamic progress bar that calculates the task completion rate in real-time.
*   **Quick-Start Focus**: Play button next to pending tasks immediately takes you into a focus session targeting that specific task.

### 4. Productivity Stats & Analytics
*   **Focus Streaks Tracking**: Persists current streak, longest streak, and last focus date in database to incentivize consistency.
*   **Simulation & Live Reports**: Displays weekly progress metrics, hours logged, and completion percentages.
*   **JSON Data Export**: One-click download of user's stats history.

---

## 🛠️ Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (App Router, Version 16.2.6)
*   **Language**: TypeScript (Version 5.7.3)
*   **Styling**: Tailwind CSS (Version 4.3.3) with PostCSS
*   **Database ORM**: Drizzle ORM (Version 0.45.2) with pg driver
*   **Authentication**: Better Auth (Version 1.6.23)
*   **Icons**: Lucide React
*   **Package Manager**: Bun (using `bun.lock`)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
bun install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<database>
BETTER_AUTH_SECRET=your_auth_secret_here
BETTER_AUTH_URL=http://localhost:3000
```

### 3. Run Database Migrations
```bash
bun drizzle-kit push
```

### 4. Run Development Server
```bash
bun dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see Focus Studio.
