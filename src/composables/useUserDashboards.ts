// Composable for managing user dashboards based on privileges
// This provides a centralized way to define and manage available dashboards

import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import type { Component } from 'vue'
import {
  UserGroupIcon,
  AcademicCapIcon,
  UserIcon,
  CogIcon,
  WrenchScrewdriverIcon,
  HomeModernIcon,
  GlobeAltIcon
} from '@heroicons/vue/24/outline'

import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege, type PrivilegeGroup } from '@/utils/roleHelpers'

// Dashboard configuration type
export interface Dashboard {
  id: string
  name: string
  path: string
  icon: Component
  status: 'active' | 'coming-soon' | 'maintenance'
  description?: string
  requiredPrivilege?: PrivilegeGroup | PrivilegeGroup[]
  requiredRole?: string | string[]
}

// Icon mapping for dashboards
export const dashboardIcons = {
  home: HomeModernIcon,
  users: UserGroupIcon,
  academic: AcademicCapIcon,
  user: UserIcon,
  settings: CogIcon,
  tools: WrenchScrewdriverIcon,
  website: GlobeAltIcon
}

// Master dashboard configuration
export const dashboardConfig: Dashboard[] = [
  {
    id: 'school-website',
    name: 'School Website',
    path: '/',
    icon: dashboardIcons.website,
    status: 'active',
    description: 'Visit the public school website and information portal'
    // Always available for all users (authenticated or not)
  },
  {
    id: 'schoolsync-platform',
    name: 'SchoolSync Platform',
    path: '/schoolsync',
    icon: dashboardIcons.home,
    status: 'active',
    description: 'Main platform dashboard with access to all your tools'
    // Always available for authenticated users
  },
  {
    id: 'administrative',
    name: 'Administrative Dashboard',
    path: '/admin/hr',
    icon: dashboardIcons.users,
    status: 'active',
    description: 'HR, staff management, attendance tracking, and administrative functions',
    requiredPrivilege: ['ADMIN_FEATURES', 'HR_MANAGEMENT'] // User needs at least one of these
  },
  {
    id: 'teacher',
    name: 'Teacher Dashboard',
    path: '/teacher',
    icon: dashboardIcons.academic,
    status: 'coming-soon',
    description: 'Class management, attendance, grading, and academic tools',
    requiredPrivilege: ['ACADEMIC_MANAGEMENT', 'ATTENDANCE_MANAGEMENT']
  },
  {
    id: 'parent',
    name: 'Parent Dashboard',
    path: '/parent',
    icon: dashboardIcons.user,
    status: 'coming-soon',
    description: 'Child progress, communication, payments, and school updates',
    requiredRole: 'parent'
  },
  {
    id: 'student',
    name: 'Student Dashboard',
    path: '/student',
    icon: dashboardIcons.user,
    status: 'coming-soon',
    description: 'Grades, assignments, resources, and academic progress',
    requiredRole: 'student'
  },
  {
    id: 'technical',
    name: 'Technical Console',
    path: '/tools',
    icon: dashboardIcons.tools,
    status: 'active',
    description: 'System configuration, monitoring, and development tools',
    requiredPrivilege: 'DEVELOPMENT_ACCESS'
  }
]

// Composable to get available dashboards for current user
export const useUserDashboards = () => {
  const authStore = useAuthStore()
  const { currentUser } = storeToRefs(authStore)

  // Get dashboards available to the current user
  const availableDashboards = computed(() => {
    if (!currentUser.value?.role) return []

    const userRole = currentUser.value.role

    return dashboardConfig.filter(dashboard => {
      // Check if dashboard requires specific privileges
      if (dashboard.requiredPrivilege) {
        const privileges = Array.isArray(dashboard.requiredPrivilege)
          ? dashboard.requiredPrivilege
          : [dashboard.requiredPrivilege]

        // User needs at least one of the required privileges
        const hasRequiredPrivilege = privileges.some(privilege =>
          hasPrivilege(userRole, privilege as PrivilegeGroup)
        )

        if (!hasRequiredPrivilege) return false
      }

      // Check if dashboard requires specific roles
      if (dashboard.requiredRole) {
        const roles = Array.isArray(dashboard.requiredRole)
          ? dashboard.requiredRole
          : [dashboard.requiredRole]

        if (!roles.includes(userRole)) return false
      }

      return true
    })
  })

  // Get dashboards by status
  const activeDashboards = computed(() =>
    availableDashboards.value.filter(d => d.status === 'active')
  )

  const comingSoonDashboards = computed(() =>
    availableDashboards.value.filter(d => d.status === 'coming-soon')
  )

  // Get dashboard by ID
  const getDashboardById = (id: string): Dashboard | undefined => {
    return dashboardConfig.find(d => d.id === id)
  }

  // Get user's primary dashboard (first active dashboard)
  const primaryDashboard = computed(() => {
    return activeDashboards.value[0] || availableDashboards.value[0] || null
  })

  return {
    availableDashboards,
    activeDashboards,
    comingSoonDashboards,
    getDashboardById,
    primaryDashboard,
    dashboardConfig
  }
}
