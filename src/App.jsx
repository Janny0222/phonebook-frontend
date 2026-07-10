import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import ProtectedRoute     from './components/ProtectedRoute'
import PublicRoute        from './components/PublicRoute'
import RoleRoute          from './components/RoleRoute'
import AppLayout          from './components/AppLayout'
import LoginPage          from './features/auth/LoginPage'
import SignupPage         from './features/auth/SignupPage'
import ForgotPasswordPage from './features/auth/ForgotPasswordPage'
import ResetPasswordPage  from './features/auth/ResetPasswordPage'
import ContactsPage       from './features/contacts/ContactsPage'
import UsersPage          from './features/users/UsersPage'
import ActivityLogsPage   from './features/activity-logs/ActivityLogsPage'

const router = createBrowserRouter([
  { path: '/login',                  element: <PublicRoute><LoginPage /></PublicRoute> },
  { path: '/signup',                 element: <PublicRoute><SignupPage /></PublicRoute> },
  { path: '/forgot-password',        element: <PublicRoute><ForgotPasswordPage /></PublicRoute> },
  { path: '/reset-password/:token',  element: <ResetPasswordPage /> },
  {
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      { index: true,           element: <ContactsPage /> },
      { path: '/contacts',     element: <ContactsPage /> },
      {
        path: '/users',
        element: (
          <RoleRoute allowedRoles={['admin', 'super_admin']}>
            <UsersPage />
          </RoleRoute>
        ),
      },
      {
        path: '/activity-logs',
        element: (
          <RoleRoute allowedRoles={['super_admin']}>
            <ActivityLogsPage />
          </RoleRoute>
        ),
      },
    ],
  },
])

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </>
  )
}
