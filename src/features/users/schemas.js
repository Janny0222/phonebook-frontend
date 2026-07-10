import { z } from 'zod'

export const userSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName:  z.string().min(1, 'Last name is required'),
  email:     z.email('Invalid email'),
  password:  z.union([z.string().min(8, 'Min. 8 characters'), z.literal('')]).optional(),
  role:      z.enum(['user', 'admin', 'super_admin']),
  status:    z.enum(['active', 'pending', 'inactive']),
})
