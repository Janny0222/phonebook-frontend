import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as api from './api'

export const useContacts = () =>
  useQuery({ queryKey: ['contacts'], queryFn: api.getContacts })

export const useContactShares = (id, enabled) =>
  useQuery({
    queryKey: ['contacts', id, 'shares'],
    queryFn:  () => api.getContactShares(id),
    enabled:  !!id && enabled,
  })

export function useCreateContact() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.createContact,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts'] })
      toast.success('Contact created')
    },
    onError: (err) => toast.error(err.response?.data?.error ?? 'Failed to create contact'),
  })
}

export function useUpdateContact() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }) => api.updateContact(id, formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts'] })
      toast.success('Contact updated')
    },
    onError: (err) => toast.error(err.response?.data?.error ?? 'Failed to update contact'),
  })
}

export function useDeleteContact() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.deleteContact,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts'] })
      toast.success('Contact deleted')
    },
    onError: (err) => toast.error(err.response?.data?.error ?? 'Failed to delete contact'),
  })
}

export function useShareContact(contactId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.shareContact(contactId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts', contactId, 'shares'] })
      toast.success('Contact shared')
    },
    onError: (err) => toast.error(err.response?.data?.error ?? 'Failed to share contact'),
  })
}

export function useUnshareContact(contactId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (userId) => api.unshareContact(contactId, userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts', contactId, 'shares'] })
      toast.success('Unshared successfully')
    },
    onError: (err) => toast.error(err.response?.data?.error ?? 'Failed to unshare'),
  })
}
