import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as api from './api'

export const useUsers = () =>
  useQuery({ queryKey: ['users'], queryFn: api.getUsers })

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.createUser,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['users'] }); toast.success('User created') },
    onError:   (err) => toast.error(err.response?.data?.error ?? 'Failed to create user'),
  })
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => api.updateUser(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['users'] }); toast.success('User updated') },
    onError:   (err) => toast.error(err.response?.data?.error ?? 'Failed to update user'),
  })
}

export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.deleteUser,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['users'] }); toast.success('User deleted') },
    onError:   (err) => toast.error(err.response?.data?.error ?? 'Failed to delete user'),
  })
}

export function useApproveUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.approveUser,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['users'] }); toast.success('User approved') },
    onError:   (err) => toast.error(err.response?.data?.error ?? 'Failed to approve user'),
  })
}

export function useDeactivateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.deactivateUser,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['users'] }); toast.success('User deactivated') },
    onError:   (err) => toast.error(err.response?.data?.error ?? 'Failed to deactivate user'),
  })
}
