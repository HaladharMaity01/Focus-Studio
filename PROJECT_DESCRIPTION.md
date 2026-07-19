# ⚡ Focus Studio — Project Description

## 🎯 Product Overview
Focus Studio is a deep-work workspace designed to eliminate cognitive friction and help users enter a flow state. Built for digital professionals, it combines a prioritized task list, focus analytics, and streak tracking with an immersive Pomodoro timer.

---

## 💎 Design Philosophy & Aesthetic Guidelines

### 1. Liquid Glass (Glassmorphism)
Focus Studio features a highly premium, glowing, transparent interface inspired by modern glassmorphism. It uses:
*   `backdrop-filter: blur(16px)` combined with subtle translucent background colors (`rgba(255, 255, 255, 0.4)` on light mode).
*   Fine borders with custom gradients to simulate refractive glass edges.
*   Deep blur glowing ambient blobs (e.g., orange/amber/purple) that float in the background to add visual depth without causing distraction.

### 2. Retro-Futuristic Details (Dither Clocks)
To contrast the soft glassmorphic curves, Focus Studio utilizes sharp retro-futuristic digital clock displays:
*   A live London GMT clock and local clock positioned side-by-side on the dashboard.
*   The London clock uses a monospace font and a SVG dot dither overlay pattern to create a classic pixelated look.
*   The colon separator flashes dynamically on every second tick.

### 3. Micro-Animations & Interactivity
*   All cards (`liquid-glass`) feature hover transitions that lift the element (`transform: scale(1.02)`) and increase shadow intensity.
*   Transitions are handled with smooth timing functions (`cubic-bezier(0.4, 0, 0.2, 1)`) for premium responsiveness.
*   Task priorities feature gradient bars that scale up on hover.

---

## 🏛️ System Architecture

### 1. Database Schema
Focus Studio uses PostgreSQL managed with Drizzle ORM. You can inspect the schema at [lib/db/schema.ts](file:///c:/Users/hacke/Downloads/focus-and-deep-work/lib/db/schema.ts). The schema is split into:

#### Better Auth Tables
*   `user`: Holds user registration data (id, name, email, emailVerified, image, createdAt, updatedAt).
*   `session`: Holds active user login sessions linked to the `user` table.
*   `account`: Stores third-party oauth provider integrations and credentials.
*   `verification`: Manages email verify codes and login session security identifier keys.

#### Focus Studio App Tables
*   `focus_sessions`: Tracks logged Pomodoro sessions (duration, completed status, session date, and title).
*   `tasks`: Manages task descriptions, priorities (high, medium, low), due dates, and completion status.
*   `focus_streaks`: Aggregates current streaks, longest streaks, last focus date, and total accumulated hours.
*   `daily_stats`: Stores aggregated hours and completed sessions per day, used to generate analytics.

```mermaid
erDiagram
    user ||--o{ session : has
    user ||--o{ account : links
    user ||--o{ focus_sessions : completes
    user ||--o{ tasks : owns
    user ||--|| focus_streaks : tracks
    user ||--o{ daily_stats : logs
```

### 2. Application Pages & Interfaces
*   **Dashboard** ([app/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/page.tsx)): The centralized workspace control room containing dither clocks, stats overview (Focus Hours, Streaks, Task completion rate), and quick action shortcuts.
*   **Focus Session** ([app/focus/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/focus/page.tsx)): The flow-state environment. Includes an immersive mode which disables layout scroll bars, expands to fullscreen, triggers glowing orange blobs, and starts the visual progress ring.
*   **Tasks** ([app/tasks/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/tasks/page.tsx)): An inline task creator with sorting/filtering controls (All, Pending, Done) and quick-launch links to start focus sessions with a specific task context.
*   **Analytics** ([app/stats/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/stats/page.tsx)): Progress tracker showing daily stats, weekly logs, and personal best milestones. Includes a JSON export utility.
*   **Settings** ([app/settings/page.tsx](file:///c:/Users/hacke/Downloads/focus-and-deep-work/app/settings/page.tsx)): Configures global settings such as Dark Mode toggles, auto-breaks, sounds, session durations, and Do-Not-Disturb modes.

---

## 🛠️ Technological Stack Decisions

*   **Next.js 16 (App Router)**: Enables server-side rendering for auth pages, fast static generation of dashboards, and optimized API routing routes.
*   **Tailwind CSS v4**: Offers class utilities, custom animations, custom font utilities, and optimized theme config directly via JS/CSS.
*   **Better Auth**: Provides secure authentication with session management and credential protection using bcrypt hashing, requiring minimal custom auth code.
*   **Drizzle ORM & pg**: A lightweight, type-safe SQL query builder designed for fast PostgreSQL queries with full TypeScript inference.
*   **Web Audio API**: Oscillator-based audio synth eliminates static MP3 resource requirements, enabling dynamic sound frequency controls in client code.
