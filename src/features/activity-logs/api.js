import api from '../../lib/api'

export const getActivityLogs = () => api.get('/users/activity-logs').then((r) => r.data.logs)
