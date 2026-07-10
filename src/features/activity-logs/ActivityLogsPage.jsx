import { useActivityLogs } from './hooks'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '../../components/ui/table'
import { Skeleton } from '../../components/ui/skeleton'

function formatDate(str) {
  return new Date(str).toLocaleString()
}

export default function ActivityLogsPage() {
  const { data: logs = [], isLoading } = useActivityLogs()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Activity Logs</h1>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-10 rounded" />
          ))}
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No activity logs found.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log, i) => (
                  <TableRow key={log._id ?? i}>
                    <TableCell>{log.userId?.email ?? 'Unknown'}</TableCell>
                    <TableCell className="font-medium">{log.action}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {log.targetType}: {log.targetId}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {formatDate(log.createdAt)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
