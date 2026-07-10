# Phonebook App — Frontend

A responsive React single-page application for managing personal contacts with authentication, photo uploads, contact sharing, and role-based user management.

🔗 **Live demo:** https://phonebook-sample.netlify.app
🔌 **Backend API:** https://phonebook-backend-0xa8.onrender.com

---

## Features

- **Authentication** — sign up, log in, forgot/reset password, with JWT persisted across reloads
- **Route protection** — unauthenticated users are redirected to login; authenticated users can't revisit auth pages
- **Role-based UI** — navigation and pages adapt to the user's role (`user`, `admin`, `super_admin`)
- **Contact management** — create, edit, delete, and search contacts, each with an optional profile photo
- **Contact sharing** — share a contact with another user by email; shared contacts show a badge and are read-only
- **User management** *(admin / super_admin)* — approve, deactivate, edit, and delete users
- **Activity logs** *(super_admin)* — read-only audit table of recent actions
- **Responsive layout** — sidebar navigation on desktop; top bar + bottom tab navigation on mobile
- **UX polish** — inline form validation, loading skeletons, toast notifications, and a global 401 handler

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | React 19 (JSX — no TypeScript) |
| Build tool | Vite |
| Routing | React Router v7 |
| Server state | TanStack Query (React Query) |
| Auth state | Zustand (persisted to `localStorage`) |
| HTTP client | Axios (single instance with JWT + 401 interceptors) |
| Styling | Tailwind CSS + shadcn/ui |
| Forms | react-hook-form + Zod |
| Icons / toasts | lucide-react · Sonner |
| Deploy | Netlify |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- The backend API running (locally or deployed)

### Install

```bash
cd frontend
npm install
```

### Environment Variables

Create a `.env` file (see values below). The app reads a single variable:

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API (no trailing slash, no `/api`) | `http://localhost:3000` |

```bash
# .env (local development)
VITE_API_URL=http://localhost:3000
```

> The app appends `/api` automatically, so set the host only.

### Run (development)

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173`.

### Build (production)

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

---

## Project Structure

Feature-based — each vertical slice owns its pages, API calls, hooks, and validation schemas.

```
frontend/
├── src/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   ├── ResetPasswordPage.jsx
│   │   │   ├── api.js              Auth API calls
│   │   │   └── schemas.js          Zod form schemas
│   │   ├── contacts/
│   │   │   ├── ContactsPage.jsx    Grid + search + "Add Contact"
│   │   │   ├── ContactCard.jsx     Photo, details, owner actions
│   │   │   ├── ContactFormModal.jsx  Create/edit + photo upload
│   │   │   ├── ShareModal.jsx      Share / unshare by email
│   │   │   ├── api.js
│   │   │   ├── hooks.js            TanStack Query hooks
│   │   │   └── schemas.js
│   │   ├── users/
│   │   │   ├── UsersPage.jsx       Table with role/status badges
│   │   │   ├── UserFormModal.jsx
│   │   │   ├── api.js
│   │   │   ├── hooks.js
│   │   │   └── schemas.js
│   │   └── activity-logs/
│   │       ├── ActivityLogsPage.jsx
│   │       ├── api.js
│   │       └── hooks.js
│   ├── components/
│   │   ├── ui/                     shadcn/ui primitives
│   │   ├── AppLayout.jsx           Sidebar (desktop) + bottom nav (mobile)
│   │   ├── ProtectedRoute.jsx      Redirects unauthenticated users to /login
│   │   ├── PublicRoute.jsx         Redirects authenticated users to /contacts
│   │   ├── RoleRoute.jsx           Renders 403 if the role is not allowed
│   │   └── DeleteConfirmDialog.jsx Reusable confirm dialog
│   ├── lib/
│   │   ├── api.js                  Axios instance + interceptors
│   │   └── utils.js                cn() helper
│   ├── store/
│   │   └── authStore.js            Zustand auth store (persisted)
│   ├── App.jsx                     Router + route definitions
│   └── main.jsx                    QueryClientProvider + RouterProvider
├── netlify.toml
├── vite.config.js
└── package.json
```

---

## Routing & Guards

| Path | Page | Guard |
|---|---|---|
| `/login`, `/signup`, `/forgot-password` | Auth pages | `PublicRoute` — redirects to `/contacts` if already logged in |
| `/reset-password/:token` | Reset password | Public (token-based) |
| `/contacts` | Contacts | `ProtectedRoute` — all roles |
| `/users` | User management | `ProtectedRoute` + `RoleRoute` — admin, super_admin |
| `/activity-logs` | Activity logs | `ProtectedRoute` + `RoleRoute` — super_admin |

---

## State Management

- **Server state** (contacts, users, logs) is owned entirely by **TanStack Query** — no manual caching. Mutations invalidate their list query on success so the UI stays fresh.
- **Auth state** (`user`, `token`) lives in a small **Zustand** store, persisted to `localStorage`, so sessions survive reloads.
- **API access** goes through a single Axios instance ([src/lib/api.js](src/lib/api.js)) that attaches the JWT on every request and, on a `401`, clears auth and redirects to `/login`.

---

## Deployment (Netlify)

Deployment is configured via [netlify.toml](netlify.toml):

- **Build:** `npm run build` → publishes `dist/`
- **SPA fallback:** all routes rewrite to `/index.html` so client-side routing works on refresh

Set the backend URL as an environment variable in the Netlify dashboard (**Site settings → Environment variables**):

```
VITE_API_URL = https://phonebook-backend-0xa8.onrender.com
```

> Vite bakes env vars at **build time** — after changing `VITE_API_URL`, trigger a redeploy for it to take effect.
