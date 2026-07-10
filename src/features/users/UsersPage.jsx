import { useState } from 'react'
import { useUsers, useApproveUser, useDeactivateUser, useDeleteUser } from './hooks'
import UserFormModal from './UserFormModal'
import DeleteConfirmDialog from '../../components/DeleteConfirmDialog'
import { useAuthStore } from '../../store/authStore'
import { Button } from '../../components/ui/button'
import { Badge } from '../../components/ui/badge'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '../../components/ui/table'
import { Skeleton } from '../../components/ui/skeleton'
import { Plus, Check, UserX, Trash2, Pencil } from 'lucide-react'

const statusVariant = { active: 'default', pending: 'secondary', inactive: 'destructive' }
const roleVariant   = { super_admin: 'default', admin: 'secondary', user: 'outline' }

export default function UsersPage() {
  const { data: users = [], isLoading } = useUsers()
  const approveUser    = useApproveUser()
  const deactivateUser = useDeactivateUser()
  const deleteUser     = useDeleteUser()
  const currentUser    = useAuthStore((s) => s.user)

  const [formModal,    setFormModal]    = useState({ open: false, user: null })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, user: null })

  function handleDelete() {
    deleteUser.mutate(deleteDialog.user._id, {
      onSuccess: () => setDeleteDialog({ open: false, user: null }),
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        <Button onClick={() => setFormModal({ open: true, user: null })}>
          <Plus className="h-4 w-4 mr-2" /> Add User
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 rounded" />
          ))}
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    No users found.
                  </TableCell>
                </TableRow>
              ) : (
                users.map((u) => (
                  <TableRow key={u._id}>
                    <TableCell className="font-medium">
                      {u.firstName} {u.lastName}
                    </TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>
                      <Badge variant={roleVariant[u.role]}>
                        {u.role.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[u.status]}>{u.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1 justify-end flex-wrap">
                        {u.status === 'pending' && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={approveUser.isPending}
                            onClick={() => approveUser.mutate(u._id)}
                          >
                            <Check className="h-3 w-3 mr-1" /> Approve
                          </Button>
                        )}
                        {u.status === 'active' && u._id !== currentUser?._id && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={deactivateUser.isPending}
                            onClick={() => deactivateUser.mutate(u._id)}
                          >
                            <UserX className="h-3 w-3 mr-1" /> Deactivate
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setFormModal({ open: true, user: u })}
                        >
                          <Pencil className="h-3 w-3" />
                        </Button>
                        {currentUser?.role === 'super_admin' && u._id !== currentUser?._id && (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => setDeleteDialog({ open: true, user: u })}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <UserFormModal
        open={formModal.open}
        onOpenChange={(open) => setFormModal((s) => ({ ...s, open }))}
        user={formModal.user}
      />
      <DeleteConfirmDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog((s) => ({ ...s, open }))}
        onConfirm={handleDelete}
        isPending={deleteUser.isPending}
        label="user"
      />
    </div>
  )
}
