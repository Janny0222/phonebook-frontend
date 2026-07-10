import { useAuthStore } from '../store/authStore'

export default function RoleRoute({ allowedRoles, children }) {
  const user = useAuthStore((s) => s.user)
  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-2">403</h2>
          <p className="text-muted-foreground mb-4">
            You don't have permission to view this page.
          </p>
          <button
            className="text-sm text-primary underline"
            onClick={() => window.history.back()}
          >
            Go back
          </button>
        </div>
      </div>
    )
  }
  return children
}
