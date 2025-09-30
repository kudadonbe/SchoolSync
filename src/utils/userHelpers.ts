// src/utils/userHelpers.ts

import type { UserRole } from '@/types/user'

/**
 * Formats a user role for display purposes
 * Converts system role values to user-friendly labels
 */
export function formatUserRole(role: UserRole | string): string {
  switch (role) {
    case 'public':
      return 'Public User'
    case 'parent':
      return 'Parent'
    case 'student':
      return 'Student'
    case 'labor':
      return 'Labor Staff'
    case 'teacher':
      return 'Teacher'
    case 'administrative_officer':
      return 'Administrative Officer'
    case 'hr':
      return 'HR Manager'
    case 'leading_teacher':
      return 'Leading Teacher'
    case 'administrator':
      return 'Administrator'
    case 'principal':
      return 'Principal'
    case 'developer':
      return 'Developer'
    // Legacy/backward compatibility cases
    case 'admin':
      return 'Administrator'
    case 'vice_principal':
      return 'Vice Principal'
    case 'hr_manager':
      return 'HR Manager'
    default:
      // Fallback: capitalize first letter and replace underscores with spaces
      return role.charAt(0).toUpperCase() + role.slice(1).replace(/_/g, ' ')
  }
}

/**
 * Gets user initials from display name or email
 * Returns up to 2 characters for avatar display
 */
export function getUserInitials(displayName?: string, email?: string): string {
  const name = displayName || email || 'U'
  
  if (name.includes(' ')) {
    const parts = name.split(' ')
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
  }
  
  if (name.includes('@')) {
    // Extract from email if no display name
    const emailPart = name.split('@')[0]
    return emailPart.slice(0, 2).toUpperCase()
  }
  
  return name.slice(0, 2).toUpperCase()
}

/**
 * Formats display name from user data
 * Converts email to friendly name if no display name available
 */
export function getDisplayName(displayName?: string, email?: string): string {
  if (displayName) {
    return displayName
  }
  
  if (email) {
    // Extract name from email if no display name
    const emailPart = email.split('@')[0]
    return emailPart.replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }
  
  return 'User'
}