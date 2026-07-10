import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

// Guest-only guard: if already authenticated, redirect into the app.
// Mirror of ProtectedRoute (which redirects unauthenticated users to /login).
export default function PublicRoute({ children }) {
  const token = useAuthStore((s) => s.token)
  if (token) return <Navigate to="/contacts" replace />
  return children
}
