# Advanced Dashboard System — Documentation

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [Getting Started](#getting-started)
5. [Features Breakdown](#features-breakdown)
6. [Frontend Architecture](#frontend-architecture)
7. [Backend Architecture](#backend-architecture)
8. [State Management (Redux Toolkit)](#state-management-redux-toolkit)
9. [API Endpoints](#api-endpoints)
10. [Authentication Flow](#authentication-flow)
11. [Theme System (Light/Dark Mode)](#theme-system-lightdark-mode)
12. [Pages & Components](#pages--components)
13. [Key Design Decisions](#key-design-decisions)
14. [NPM Scripts](#npm-scripts)
15. [Demo Credentials](#demo-credentials)

---

## Overview

A production-ready, full-stack dashboard application demonstrating:

- JWT-based authentication with role-based access control
- Server-side pagination, search, and filtering with debounced input
- Interactive analytics charts (Area, Line, Bar, Pie)
- Light/Dark mode toggle with localStorage persistence
- Loading skeletons and comprehensive API error handling
- Fully responsive UI built with Material UI
- Node.js REST API backend serving mock data

---

## Tech Stack

| Layer         | Technology                          |
| ------------- | ----------------------------------- |
| Frontend      | React 19 (JavaScript, Vite)         |
| UI Framework  | Material UI (MUI) v7                |
| State Mgmt    | Redux Toolkit + React-Redux         |
| Routing       | React Router DOM v7                 |
| Charts        | Recharts                            |
| HTTP Client   | Axios (with interceptors)           |
| Backend       | Node.js + Express v5                |
| Auth          | JSON Web Tokens (jsonwebtoken)      |
| Build Tool    | Vite v8                             |

---

## Folder Structure

```
dashboard/
├── server/                          # Node.js backend
│   ├── index.cjs                    # Express server (auth, users, analytics routes)
│   └── mockData.cjs                 # Mock data generators (200 users, analytics)
│
├── src/                             # React frontend
│   ├── components/
│   │   ├── auth/
│   │   ��   └── ProtectedRoute.jsx   # Auth guard with role-based access
│   │   ├── common/
│   │   │   ├── ErrorAlert.jsx       # Reusable error alert with retry button
│   │   │   ├── LoadingSkeleton.jsx  # Table, Card, and Chart skeleton loaders
│   │   │   ├── SearchBar.jsx        # Search input with icon
│   │   │   └── StatCard.jsx         # Metric card with trend indicator
│   │   └── layout/
│   │       ├── Layout.jsx           # Main layout wrapper with Outlet
│   │       ├── Navbar.jsx           # Top app bar (theme toggle, notifications, profile)
│   │       └── Sidebar.jsx          # Responsive sidebar navigation drawer
│   │
│   ├── hooks/
│   │   └── useDebounce.js           # Debounce hook (400ms default)
│   │
│   ├── pages/
│   │   ├── AnalyticsPage.jsx        # Analytics dashboard with multiple chart types
│   │   ├── DashboardPage.jsx        # Main dashboard with stats + charts
│   │   ├── LoginPage.jsx            # Login form with demo credentials
│   │   ├── SettingsPage.jsx         # Profile card + preference toggles
│   │   └── UsersPage.jsx            # User table with pagination, search, filters
│   │
│   ├── services/
│   │   └── api.js                   # Axios instance with JWT interceptors
│   │
│   ├── store/
│   │   ├── slices/
│   │   │   ├── analyticsSlice.js    # Analytics async thunk + state
│   │   │   ├── authSlice.js         # Auth async thunk + login/logout
│   │   │   ├── themeSlice.js        # Light/dark mode toggle
│   │   │   └── usersSlice.js        # Users async thunk + pagination/filter state
│   │   └── store.js                 # Redux store configuration
│   │
│   ├── theme/
│   │   ├── theme.js                 # MUI theme builder (light/dark palettes)
│   │   └── ThemeWrapper.jsx         # Connects Redux theme state to MUI ThemeProvider
│   │
│   ├── utils/
│   │   └── mockData.js              # Client-side mock data (fallback when no server)
│   │
│   ├── App.jsx                      # Route definitions
│   ├── index.css                    # Base styles
│   └── main.jsx                     # App entry (Provider, ThemeWrapper, CssBaseline)
│
├── package.json
├── vite.config.js
└── DOCUMENTATION.md
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
npm install --legacy-peer-deps
```

### Running the App

```bash
# Start backend only (port 3001)
npm run server

# Start frontend only (port 5173)
npm run dev

# Start both together
npm run dev:all
```

> **Note:** The frontend works without the backend — it falls back to client-side mock data automatically.

---

## Features Breakdown

### 1. Authentication (JWT + Role-Based Access)

- **Login** — Users authenticate via `POST /api/auth/login`, receiving a JWT token
- **JWT Storage** — Token stored in `localStorage`, attached to every API request via Axios interceptor
- **Auto-logout** — 401 responses trigger automatic token removal and redirect to `/login`
- **Protected Routes** — `ProtectedRoute` component checks `isAuthenticated` from Redux
- **Role-Based Access** — Optional `allowedRoles` prop restricts pages by user role (`admin`, `user`, `editor`, `viewer`)

### 2. Server-Side Pagination

- Users table sends `page`, `limit` params to the API
- Backend returns paginated results with `total`, `totalPages` metadata
- Frontend `TablePagination` component controls page navigation
- Rows per page options: 5, 10, 25, 50

### 3. Search & Filters (Debounced)

- **Debounced Search** — `useDebounce` hook delays API calls by 400ms while user types
- **Role Filter** — Dropdown to filter by admin/editor/user/viewer
- **Status Filter** — Dropdown to filter by active/inactive/suspended
- **Column Sorting** — Clickable table headers sort by name, email, or join date (asc/desc)
- **Clear Filters** — One-click button to reset all filters

### 4. API Error Handling

- **Axios Interceptors** — Global request (attach JWT) and response (handle 401) interceptors
- **Error States** — Each Redux slice has `error` field populated on rejected thunks
- **ErrorAlert Component** — Displays error message with a "Retry" button
- **Network Fallback** — When backend is unavailable, slices fall back to client-side mock data

### 5. Loading Skeletons

- **TableSkeleton** — Shimmer rows matching table column count
- **CardSkeleton** — Grid of card-shaped skeletons for stat cards
- **ChartSkeleton** — Card with title + rectangular skeleton for chart area
- Shown during `loading: true` state in each Redux slice

### 6. Analytics Charts (Recharts)

| Chart Type | Location        | Data Shown                        |
| ---------- | --------------- | --------------------------------- |
| AreaChart  | Dashboard       | Revenue + Profit over time        |
| BarChart   | Dashboard       | Active Users vs New Users         |
| LineChart  | Analytics       | Revenue, Expenses, Profit trends  |
| PieChart   | Analytics       | Traffic Sources breakdown         |
| AreaChart  | Analytics       | User Activity + Sessions          |
| Table      | Analytics       | Top Products by sales & revenue   |

- **Period Toggle** — Switch between 7 days, 30 days, 90 days

### 7. Responsive UI (Material UI)

- **Sidebar** — Permanent drawer on desktop (md+), temporary drawer on mobile
- **Grid Layouts** — MUI Grid with responsive breakpoints (`xs`, `sm`, `md`, `lg`)
- **Navbar** — Hamburger menu appears on mobile
- **Tables** — Horizontal scroll on small screens

### 8. Light/Dark Mode

- **Toggle** — Sun/Moon icon in Navbar + Switch in Settings page
- **Persistence** — Mode saved to `localStorage`, restored on page reload
- **Redux Managed** — `themeSlice` holds mode, `ThemeWrapper` rebuilds MUI theme reactively
- **Custom Palettes** — Different background, paper, and shadow colors per mode

---

## Frontend Architecture

```
main.jsx
  └── Provider (Redux Store)
       └── ThemeWrapper (reads theme.mode from Redux → builds MUI theme)
            └── CssBaseline
                 └── App (BrowserRouter)
                      ├── /login → LoginPage
                      └── ProtectedRoute
                           └── Layout (Sidebar + Navbar + Outlet)
                                ├── / → DashboardPage
                                ├── /users → UsersPage
                                ├── /analytics → AnalyticsPage
                                └── /settings → SettingsPage
```

---

## Backend Architecture

```
server/index.cjs
  ├── Middleware: cors, express.json, authenticate (JWT verify)
  ├��─ POST /api/auth/login     → Validates credentials, returns JWT + user
  ├── GET  /api/users          ��� Paginated, filtered, sorted user list
  └── GET  /api/analytics      → Analytics data by period

server/mockData.cjs
  ├── generateUsers(200)       → Seeded random user data
  └── generateAnalytics(period)→ Revenue, activity, traffic, products data
```

---

## State Management (Redux Toolkit)

### Store Structure

```js
{
  auth: {
    user,              // { id, name, email, role }
    token,             // JWT string
    isAuthenticated,   // boolean
    loading,           // boolean
    error              // string | null
  },
  users: {
    data,              // User[] (current page)
    total,             // number
    page,              // number
    limit,             // number
    totalPages,        // number
    loading,           // boolean
    error,             // string | null
    filters: {
      search,          // string
      role,            // string
      status,          // string
      sortBy,          // string
      sortOrder        // 'asc' | 'desc'
    }
  },
  analytics: {
    overview,          // { totalUsers, activeUsers, revenue, growth }
    revenueChart,      // Array
    userActivityChart, // Array
    trafficSources,    // Array
    topProducts,       // Array
    period,            // '7d' | '30d' | '90d'
    loading,           // boolean
    error              // string | null
  },
  theme: {
    mode               // 'light' | 'dark'
  }
}
```

### Async Thunks

| Thunk              | Slice     | Trigger                                |
| ------------------ | --------- | -------------------------------------- |
| `login`            | auth      | Login form submit                      |
| `fetchUsers`       | users     | Page load, pagination, filter change   |
| `fetchAnalytics`   | analytics | Page load, period toggle               |

---

## API Endpoints

### `POST /api/auth/login`

**Request Body:**
```json
{ "email": "admin@company.com", "password": "admin123" }
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "Admin", "email": "admin@company.com", "role": "admin" }
}
```

### `GET /api/users` (Requires Auth)

**Query Params:** `page`, `limit`, `search`, `role`, `status`, `sortBy`, `sortOrder`

**Response:**
```json
{
  "users": [...],
  "total": 200,
  "page": 1,
  "limit": 10,
  "totalPages": 20
}
```

### `GET /api/analytics` (Requires Auth)

**Query Params:** `period` (`7d` | `30d` | `90d`)

**Response:**
```json
{
  "overview": { "totalUsers": 13200, "activeUsers": 9100, "revenue": 145000, "growth": 12.3 },
  "revenueChart": [...],
  "userActivityChart": [...],
  "trafficSources": [...],
  "topProducts": [...]
}
```

---

## Authentication Flow

```
User enters credentials
  → dispatch(login({ email, password }))
    → POST /api/auth/login
      → Server validates, creates JWT with { sub, role }, returns token + user
        → Redux stores token + user in state + localStorage
          → ProtectedRoute sees isAuthenticated=true → renders Layout
            → Axios interceptor attaches "Bearer <token>" to all API calls
              → If any API returns 401 → interceptor clears token, redirects to /login
```

---

## Theme System (Light/Dark Mode)

```
User clicks toggle (Navbar or Settings)
  → dispatch(toggleTheme())
    → themeSlice flips mode ('light' ↔ 'dark'), saves to localStorage
      → ThemeWrapper re-renders with new mode
        → buildTheme(mode) creates new MUI theme with appropriate palette
          → ThemeProvider propagates new theme to all MUI components
            → CssBaseline applies dark/light background globally
```

**Persistence:** On app load, `themeSlice` reads `localStorage.getItem('dashboard_theme')` as initial state.

---

## Pages & Components

### Pages

| Page           | Route        | Description                                                    |
| -------------- | ------------ | -------------------------------------------------------------- |
| LoginPage      | `/login`     | Login form with email/password, demo credentials shown         |
| DashboardPage  | `/`          | 4 stat cards, revenue area chart, user activity bar chart      |
| UsersPage      | `/users`     | Paginated table with search, role/status filters, sorting      |
| AnalyticsPage  | `/analytics` | Stats, line chart, pie chart, area chart, top products table   |
| SettingsPage   | `/settings`  | User profile card, notification toggles, dark mode switch      |

### Reusable Components

| Component        | Purpose                                                      |
| ---------------- | ------------------------------------------------------------ |
| Layout           | Sidebar + Navbar + content area (Outlet)                     |
| Sidebar          | Navigation drawer (permanent on desktop, temporary on mobile)|
| Navbar           | App bar with theme toggle, notifications, profile menu       |
| ProtectedRoute   | Auth guard, redirects unauthenticated users to /login        |
| StatCard         | Metric display with icon, value, and trend percentage        |
| SearchBar        | Text input with search icon                                  |
| ErrorAlert       | Error message with optional retry button                     |
| LoadingSkeleton  | TableSkeleton, CardSkeleton, ChartSkeleton variants          |

---

## Key Design Decisions

1. **Redux Toolkit over Context API** — Chosen for scalability, devtools support, and `createAsyncThunk` for consistent async patterns
2. **Mock data fallback** — Frontend works standalone without backend; slices catch network errors and return mock data
3. **Seeded random data** — `seededRandom(42)` ensures consistent mock data across reloads (same users every time)
4. **Axios interceptors** — Centralized auth token injection and 401 handling instead of per-request logic
5. **Debounced search** — 400ms delay prevents excessive API calls while typing
6. **Server-side pagination** — Only fetches current page from API instead of loading all 200 users at once
7. **CommonJS for server** — Server files use `.cjs` extension because `package.json` has `"type": "module"` for Vite/React
8. **localStorage persistence** — Both JWT token and theme preference survive page refreshes

---

## NPM Scripts

| Script          | Command                            | Description                        |
| --------------- | ---------------------------------- | ---------------------------------- |
| `npm run dev`   | `vite`                             | Start frontend dev server (:5173)  |
| `npm run server`| `node server/index.cjs`            | Start backend API server (:3001)   |
| `npm run dev:all`| `node server/index.cjs & vite`    | Start both servers together        |
| `npm run build` | `vite build`                       | Production build to `dist/`        |
| `npm run lint`  | `eslint .`                         | Run ESLint                         |
| `npm run preview`| `vite preview`                    | Preview production build locally   |

---

## Demo Credentials

| Role  | Email               | Password  |
| ----- | ------------------- | --------- |
| Admin | admin@company.com   | admin123  |
| User  | user@company.com    | user123   |

> Any email with "admin" in it gets the `admin` role; all others get `user` role. Password must be 4+ characters.

---

## Environment Variables

| Variable        | Default                    | Description          |
| --------------- | -------------------------- | -------------------- |
| `VITE_API_URL`  | `http://localhost:3001/api`| Frontend API base URL|
| `PORT`          | `3001`                     | Backend server port  |
| `JWT_SECRET`    | `dashboard-secret-key-dev` | JWT signing secret   |
