import { useQuery } from '@tanstack/react-query'
import { getActivityLogs } from './api'

export const useActivityLogs = () =>
  useQuery({ queryKey: ['activity-logs'], queryFn: getActivityLogs })
