import { useState } from 'react'
import { useContacts, useDeleteContact } from './hooks'
import ContactCard from './ContactCard'
import ContactFormModal from './ContactFormModal'
import ShareModal from './ShareModal'
import DeleteConfirmDialog from '../../components/DeleteConfirmDialog'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Skeleton } from '../../components/ui/skeleton'
import { Plus, Search } from 'lucide-react'

export default function ContactsPage() {
  const { data: contacts = [], isLoading } = useContacts()
  const deleteContact = useDeleteContact()

  const [search,       setSearch]       = useState('')
  const [formModal,    setFormModal]    = useState({ open: false, contact: null })
  const [shareModal,   setShareModal]   = useState({ open: false, contact: null })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, contact: null })

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase()
    return (
      c.firstName.toLowerCase().includes(q) ||
      c.lastName.toLowerCase().includes(q)  ||
      c.contactNumber.includes(q)
    )
  })

  function handleDelete() {
    deleteContact.mutate(deleteDialog.contact._id, {
      onSuccess: () => setDeleteDialog({ open: false, contact: null }),
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Contacts</h1>
        <Button onClick={() => setFormModal({ open: true, contact: null })}>
          <Plus className="h-4 w-4 mr-2" /> Add Contact
        </Button>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Search by name or number…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          {search
            ? 'No contacts match your search.'
            : 'No contacts yet. Add your first one!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <ContactCard
              key={c._id}
              contact={c}
              onEdit={(c)   => setFormModal({ open: true, contact: c })}
              onDelete={(c) => setDeleteDialog({ open: true, contact: c })}
              onShare={(c)  => setShareModal({ open: true, contact: c })}
            />
          ))}
        </div>
      )}

      <ContactFormModal
        open={formModal.open}
        onOpenChange={(open) => setFormModal((s) => ({ ...s, open }))}
        contact={formModal.contact}
      />
      <ShareModal
        open={shareModal.open}
        onOpenChange={(open) => setShareModal((s) => ({ ...s, open }))}
        contact={shareModal.contact}
      />
      <DeleteConfirmDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog((s) => ({ ...s, open }))}
        onConfirm={handleDelete}
        isPending={deleteContact.isPending}
        label="contact"
      />
    </div>
  )
}
