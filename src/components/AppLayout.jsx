import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { BookUser, Users, ScrollText, LogOut } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '../lib/utils'

const navItems = [
  { to: '/contacts',      label: 'Contacts',        shortLabel: 'Contacts', icon: BookUser,   roles: ['user', 'admin', 'super_admin'] },
  { to: '/users',         label: 'User Management', shortLabel: 'Users',    icon: Users,      roles: ['admin', 'super_admin'] },
  { to: '/activity-logs', label: 'Activity Logs',   shortLabel: 'Logs',     icon: ScrollText, roles: ['super_admin'] },
]

export default function AppLayout() {
  const { user, clearAuth } = useAuthStore()
  const navigate = useNavigate()

  function handleLogout() {
    clearAuth()
    navigate('/login')
  }

  const filtered = navItems.filter((item) => item.roles.includes(user?.role))

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop sidebar — hidden on mobile */}
      <aside className="hidden md:flex w-64 border-r flex-col shrink-0">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold">📖 Phonebook</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {filtered.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t space-y-2">
          <div className="px-3 py-1">
            <p className="text-sm font-medium truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {user?.role?.replace('_', ' ')}
            </p>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile top bar — hidden on desktop */}
        <header className="md:hidden flex items-center justify-between gap-3 border-b px-4 h-14 shrink-0">
          <h1 className="text-lg font-bold whitespace-nowrap">📖 Phonebook</h1>
          <div className="flex items-center gap-2 min-w-0">
            <div className="text-right min-w-0">
              <p className="text-sm font-medium truncate leading-tight">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-muted-foreground capitalize leading-tight">
                {user?.role?.replace('_', ' ')}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 text-muted-foreground"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Outlet />
        </main>

        {/* Mobile bottom nav — hidden on desktop */}
        <nav className="md:hidden flex border-t shrink-0 bg-background">
          {filtered.map(({ to, shortLabel, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors',
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="truncate max-w-full px-1">{shortLabel}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
