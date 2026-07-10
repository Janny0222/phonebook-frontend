import { z } from 'zod'

export const contactSchema = z.object({
  firstName:     z.string().min(1, 'First name is required'),
  lastName:      z.string().min(1, 'Last name is required'),
  contactNumber: z.string().min(1, 'Contact number is required'),
  email:         z.union([z.email('Invalid email'), z.literal('')]).optional(),
})

export const shareSchema = z.object({
  email: z.email('Invalid email'),
})
