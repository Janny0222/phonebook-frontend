import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema } from './schemas'
import { useCreateContact, useUpdateContact } from './hooks'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '../../components/ui/dialog'
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '../../components/ui/form'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar'

export default function ContactFormModal({ open, onOpenChange, contact }) {
  const isEdit        = !!contact
  const createContact = useCreateContact()
  const updateContact = useUpdateContact()
  const isPending     = createContact.isPending || updateContact.isPending
  const fileRef       = useRef(null)
  const [preview, setPreview] = useState(null)

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { firstName: '', lastName: '', contactNumber: '', email: '' },
  })

  useEffect(() => {
    if (open) {
      form.reset({
        firstName:     contact?.firstName     ?? '',
        lastName:      contact?.lastName      ?? '',
        contactNumber: contact?.contactNumber ?? '',
        email:         contact?.email         ?? '',
      })
      setPreview(contact?.profilePhoto ?? null)
    }
  }, [open, contact])

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  function onSubmit(values) {
    const formData = new FormData()
    Object.entries(values).forEach(([k, v]) => { if (v) formData.append(k, v) })
    if (fileRef.current?.files[0]) {
      formData.append('profilePhoto', fileRef.current.files[0])
    }
    if (isEdit) {
      updateContact.mutate(
        { id: contact._id, formData },
        { onSuccess: () => onOpenChange(false) }
      )
    } else {
      createContact.mutate(formData, { onSuccess: () => onOpenChange(false) })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Contact' : 'Add Contact'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Photo upload */}
            <div className="flex items-center gap-4">
              <Avatar
                className="h-16 w-16 cursor-pointer"
                onClick={() => fileRef.current?.click()}
              >
                <AvatarImage src={preview} />
                <AvatarFallback className="text-xs text-muted-foreground">Photo</AvatarFallback>
              </Avatar>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileRef.current?.click()}
                >
                  {preview ? 'Change Photo' : 'Upload Photo'}
                </Button>
                <p className="text-xs text-muted-foreground mt-1">Optional</p>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="firstName" render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="lastName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="contactNumber" render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number</FormLabel>
                <FormControl><Input placeholder="09171234567" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel>Email <span className="text-muted-foreground">(optional)</span></FormLabel>
                <FormControl>
                  <Input type="email" placeholder="contact@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending
                  ? (isEdit ? 'Saving…' : 'Creating…')
                  : (isEdit ? 'Save Changes' : 'Add Contact')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
