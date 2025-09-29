import type { PrivilegeGroup } from '@/utils/roleHelpers'

export interface NavItem {
  id: string
  label: string
  route: string
  icon: string
  privilegeGroup?: PrivilegeGroup
  matchPattern?: string
  description?: string
  category?: 'core' | 'management' | 'tools' | 'system'
  children?: NavItem[]
  isExpandable?: boolean
}

/**
 * Admin Navigation Configuration with HR nested structure
 * This configuration makes navigation maintainable and allows for easy additions/modifications
 */
export const adminNavigationConfig: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    route: '/admin',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    description: 'Main administrative dashboard with overview and quick actions',
    category: 'core'
  },
  {
    id: 'hr',
    label: 'Human Resources',
    route: '/admin/hr',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    privilegeGroup: 'HR_MANAGEMENT',
    matchPattern: '/admin/hr',
    description: 'Human resources management and staff administration',
    category: 'management',
    isExpandable: true,
    children: [
      {
        id: 'hr-dashboard',
        label: 'HR Dashboard',
        route: '/admin/hr',
        icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z',
        privilegeGroup: 'HR_MANAGEMENT',
        description: 'HR overview and statistics',
        category: 'management'
      },
      {
        id: 'hr-attendance',
        label: 'Attendance',
        route: '/admin/hr/attendance',
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        privilegeGroup: 'ATTENDANCE_MANAGEMENT',
        description: 'Track and manage staff attendance',
        category: 'management'
      },
      {
        id: 'hr-leaves',
        label: 'Leave Management',
        route: '/admin/hr/leaves',
        icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
        privilegeGroup: 'HR_MANAGEMENT',
        description: 'Manage leave requests and approvals',
        category: 'management'
      },
      {
        id: 'hr-staff',
        label: 'Staff Management',
        route: '/admin/hr/staff',
        icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
        privilegeGroup: 'STAFF_MANAGEMENT',
        description: 'Manage staff profiles and information',
        category: 'management'
      }
    ]
  },
  {
    id: 'legacy-attendance',
    label: 'Staff Attendance',
    route: '/attendance',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    privilegeGroup: 'ATTENDANCE_MANAGEMENT',
    description: 'Legacy attendance management (redirect to HR)',
    category: 'management'
  },
  {
    id: 'stock',
    label: 'Manage Stock',
    route: '/admin/stock',
    icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    privilegeGroup: 'ADMIN_FEATURES',
    description: 'Inventory and stock management system',
    category: 'management'
  },
  {
    id: 'users',
    label: 'User Management',
    route: '/admin/users',
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
    privilegeGroup: 'ADMIN_FEATURES',
    description: 'Manage user accounts, roles, and permissions',
    category: 'management'
  },
  {
    id: 'settings',
    label: 'Settings',
    route: '/settings',
    icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
    matchPattern: '/settings',
    description: 'System settings and configuration',
    category: 'system'
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    route: '/tools',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    privilegeGroup: 'DEVELOPMENT_ACCESS',
    matchPattern: '/tools',
    description: 'Development tools and debugging utilities',
    category: 'tools'
  }
]

/**
 * Get navigation items filtered by user privileges
 */
export function getVisibleNavItems(
  navItems: NavItem[],
  hasPrivilegeCheck: (privilegeGroup: PrivilegeGroup) => boolean
): NavItem[] {
  return navItems.filter(item => {
    if (item.privilegeGroup) {
      return hasPrivilegeCheck(item.privilegeGroup)
    }
    return true // Items without privilege groups are visible to all authenticated users
  })
}

/**
 * Check if a route is active based on nav item configuration
 */
export function isNavItemActive(item: NavItem, currentPath: string): boolean {
  if (item.matchPattern) {
    return currentPath.startsWith(item.matchPattern)
  }
  return currentPath === item.route
}
