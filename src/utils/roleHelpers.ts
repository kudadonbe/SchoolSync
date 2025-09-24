// Role-based access control with privilege groups
// This system allows for flexible role management without hardcoding roles everywhere

export type UserRole =
  | 'developer'
  | 'administrator'
  | 'principal'
  | 'deputy_principal'
  | 'administrative_officer'
  | 'leading_teacher'
  | 'teacher'
  | 'labor'
  | 'accountant'
  | 'internal_auditor'
  | 'external_auditor'
  | 'compliance_officer'
  | 'student'
  | 'parent'
  | 'public'

export type PrivilegeGroup =
  | 'FULL_ACCESS'
  | 'DEVELOPMENT_ACCESS'
  | 'ADMIN_FEATURES'
  | 'HR_MANAGEMENT'
  | 'ATTENDANCE_MANAGEMENT'
  | 'FINANCIAL_ACCESS'
  | 'FINANCIAL_AUDIT'
  | 'STAFF_CONDUCT_AUDIT'
  | 'COMPLIANCE_OVERSIGHT'
  | 'ACADEMIC_MANAGEMENT'
  | 'STAFF_MANAGEMENT'
  | 'SYSTEM_SETTINGS'

// Define privilege groups - easily maintainable in one place
export const PRIVILEGE_GROUPS: Record<PrivilegeGroup, UserRole[]> = {
  // Full system access - developers have access to everything
  FULL_ACCESS: [
    'developer'
  ],

  // Development and testing access - for feedback and review
  DEVELOPMENT_ACCESS: [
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
    'administrator',
    'principal',
    'deputy_principal',
    'administrative_officer'
  ],

  // Staff attendance tracking and management
  ATTENDANCE_MANAGEMENT: [
    'principal',
    'administrator',
    'administrative_officer',
    'leading_teacher',
    'teacher',
    'labor'
  ],

  // Financial and budget access
  FINANCIAL_ACCESS: [
    'administrator',
    'principal',
    'accountant'
  ],

  // Financial auditing - internal and external audit access
  FINANCIAL_AUDIT: [
    'internal_auditor',
    'external_auditor',
    'compliance_officer',
    'administrator',
    'principal'
  ],

  // Staff conduct and disciplinary auditing
  STAFF_CONDUCT_AUDIT: [
    'internal_auditor',
    'compliance_officer',
    'administrator',
    'principal',
    'administrative_officer'
  ],

  // Compliance and regulatory oversight
  COMPLIANCE_OVERSIGHT: [
    'compliance_officer',
    'internal_auditor',
    'external_auditor',
    'administrator',
    'principal'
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
    'administrator',
    'principal',
    'deputy_principal',
    'administrative_officer'
  ],

  // System-wide settings and configuration
  SYSTEM_SETTINGS: [
    'administrator',
    'principal'
  ]
}

/**
 * Check if a user role has access to a specific privilege group
 */
export function hasPrivilege(userRole: UserRole | string | undefined, privilegeGroup: PrivilegeGroup): boolean {
  if (!userRole) return false

  // Check for full access first (developer gets access to everything)
  if (PRIVILEGE_GROUPS.FULL_ACCESS.includes(userRole as UserRole)) {
    return true
  }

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
