// src/composables/useStaffUserEmail.ts
import type { User } from '@/types/user'

/**
 * Given a staff user_id and lists of users and staff, returns the user and email for leave mapping.
 * @param staffUserId staff.user_id
 * @param users User[]
 * @returns { user: User | null, email: string | null }
 */
export function getUserAndEmailForStaff(staffUserId: string, users: User[]): { user: User | null, email: string | null } {
  if (!staffUserId || !users || users.length === 0) return { user: null, email: null }
  const user = users.find(u => u.staffId === staffUserId) || null
  return { user, email: user?.email || null }
}
