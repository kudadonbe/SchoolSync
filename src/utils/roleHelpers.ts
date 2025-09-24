// Role-based access control with privilege groups
// This system allows for flexible role management without hardcoding roles everywhere

export type UserRole =
  | 'developer'
  | 'administrator'
  | 'principal'
  | 'deputy_principal'
  | 'administrative_officer'
  | 'hr'
  | 'leading_teacher'
  | 'teacher'
  | 'labor'
  | 'accountant'
  | 'student'
  | 'parent'
  | 'public'

export type PrivilegeGroup =
  | 'DEVELOPMENT_ACCESS'
  | 'ADMIN_FEATURES'
  | 'HR_MANAGEMENT'
  | 'ATTENDANCE_MANAGEMENT'
  | 'FINANCIAL_ACCESS'
  | 'ACADEMIC_MANAGEMENT'
  | 'STAFF_MANAGEMENT'
  | 'SYSTEM_SETTINGS'

// Define privilege groups - easily maintainable in one place
export const PRIVILEGE_GROUPS: Record<PrivilegeGroup, UserRole[]> = {
  // Development and testing access - for feedback and review
  DEVELOPMENT_ACCESS: [
    'developer',
    'administrator',
    'principal',
    'deputy_principal'
  ],

  // Core administrative features
  ADMIN_FEATURES: [
    'administrator',
    'principal',
    'deputy_principal'
  ],

  // Human resources management
  HR_MANAGEMENT: [
    'hr',
    'administrator',
    'principal',
    'deputy_principal'
  ],

  // Staff attendance tracking and management
  ATTENDANCE_MANAGEMENT: [
    'developer',
    'principal',
    'administrator',
    'administrative_officer',
    'leading_teacher',
    'teacher',
    'labor',
    'hr'
  ],

  // Financial and budget access
  FINANCIAL_ACCESS: [
    'administrator',
    'principal',
    'accountant'
  ],

  // Academic programs and curriculum
  ACADEMIC_MANAGEMENT: [
    'principal',
    'deputy_principal',
    'leading_teacher',
    'administrator'
  ],

  // Staff hiring, editing, management
  STAFF_MANAGEMENT: [
    'hr',
    'administrator',
    'principal',
    'deputy_principal'
  ],

  // System-wide settings and configuration
  SYSTEM_SETTINGS: [
    'developer',
    'administrator',
    'principal'
  ]
}

/**
 * Check if a user role has access to a specific privilege group
 */
export function hasPrivilege(userRole: UserRole | string | undefined, privilegeGroup: PrivilegeGroup): boolean {
  if (!userRole) return false
  return PRIVILEGE_GROUPS[privilegeGroup].includes(userRole as UserRole)
}

/**
 * Check if user role has any of the specified privileges
 */
export function hasAnyPrivilege(userRole: UserRole | string | undefined, privilegeGroups: PrivilegeGroup[]): boolean {
  if (!userRole) return false
  return privilegeGroups.some(group => hasPrivilege(userRole, group))
}

/**
 * Get all privilege groups that a user role has access to
 */
export function getUserPrivileges(userRole: UserRole | string | undefined): PrivilegeGroup[] {
  if (!userRole) return []

  return (Object.keys(PRIVILEGE_GROUPS) as PrivilegeGroup[]).filter(group =>
    hasPrivilege(userRole, group)
  )
}

/**
 * Get all roles that have access to a specific privilege group
 */
export function getRolesWithPrivilege(privilegeGroup: PrivilegeGroup): UserRole[] {
  return PRIVILEGE_GROUPS[privilegeGroup]
}

/**
 * Legacy helper for backward compatibility - converts privilege group to role array
 */
export function getPrivilegeRoles(privilegeGroup: PrivilegeGroup): string[] {
  return PRIVILEGE_GROUPS[privilegeGroup]
}
