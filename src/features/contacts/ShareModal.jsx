import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { shareSchema } from './schemas'
import { useContactShares, useShareContact, useUnshareContact } from './hooks'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '../../components/ui/dialog'
import {
  Form, FormControl, FormField, FormItem, FormMessage,
} from '../../components/ui/form'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'
import { Separator } from '../../components/ui/separator'
import { X } from 'lucide-react'

export default function ShareModal({ open, onOpenChange, contact }) {
  const { data: shares = [], isLoading } = useContactShares(contact?._id, open)
  const shareContact   = useShareContact(contact?._id)
  const unshareContact = useUnshareContact(contact?._id)

  const form = useForm({
    resolver: zodResolver(shareSchema),
    defaultValues: { email: '' },
  })

  function onShare(values) {
    shareContact.mutate(values, { onSuccess: () => form.reset() })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            Share "{contact?.firstName} {contact?.lastName}"
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onShare)} className="flex gap-2">
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input type="email" placeholder="Enter user's email to share with" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" disabled={shareContact.isPending}>
              {shareContact.isPending ? 'Sharing…' : 'Share'}
            </Button>
          </form>
        </Form>

        {(isLoading || shares.length > 0) && (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Shared with</p>
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Loading…</p>
              ) : (
                shares.map((s) => (
                  <div key={s.userId} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{s.firstName} {s.lastName}</p>
                      <p className="text-xs text-muted-foreground">{s.email}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => unshareContact.mutate(s.userId)}
                      disabled={unshareContact.isPending}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
