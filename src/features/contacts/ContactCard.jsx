import { useAuthStore } from '../../store/authStore'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar'
import { Pencil, Trash2, Share2, Phone, Mail } from 'lucide-react'

export default function ContactCard({ contact, onEdit, onDelete, onShare }) {
  const user    = useAuthStore((s) => s.user)
  const ownerId = contact.ownerId?._id ?? contact.ownerId
  const isOwner = ownerId?.toString() === user?._id?.toString()
  const initials = `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase()

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12 shrink-0">
            <AvatarImage src={contact.profilePhoto} alt={contact.firstName} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="font-semibold truncate">
                {contact.firstName} {contact.lastName}
              </h3>
              {!isOwner && (
                <Badge variant="secondary" className="text-xs shrink-0">Shared</Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Phone className="h-3 w-3 shrink-0" />
              <span>{contact.contactNumber}</span>
            </div>
            {contact.email && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Mail className="h-3 w-3 shrink-0" />
                <span className="truncate">{contact.email}</span>
              </div>
            )}
          </div>
        </div>
        {isOwner && (
          <div className="flex gap-2 mt-4 justify-end">
            <Button variant="outline" size="sm" onClick={() => onShare(contact)}>
              <Share2 className="h-3 w-3 mr-1" /> Share
            </Button>
            <Button variant="outline" size="sm" onClick={() => onEdit(contact)}>
              <Pencil className="h-3 w-3 mr-1" /> Edit
            </Button>
            <Button variant="destructive" size="sm" onClick={() => onDelete(contact)}>
              <Trash2 className="h-3 w-3 mr-1" /> Delete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
