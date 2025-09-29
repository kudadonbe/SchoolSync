<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'
import type { Component } from 'vue'
import {
  AcademicCapIcon,
  UsersIcon,
  CogIcon,
  ClockIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/vue/24/outline'
import {
  BuildingOfficeIcon as BuildingOfficeSolidIcon,
  CogIcon as CogSolidIcon
} from '@heroicons/vue/24/solid'
import SchoolSyncLayout from '@/layouts/SchoolSyncLayout.vue'

// Module type definition
interface ModuleInfo {
  id: string
  title: string
  description: string
  icon: Component
  route: string | null
  status: 'active' | 'coming-soon' | 'inactive'
  features: string[]
  requiredPrivilege: string | null
}

const router = useRouter()
const authStore = useAuthStore()

// Available modules based on current implementation
const modules = computed(() => {
  const userRole = authStore.currentUser?.role
  const modules: ModuleInfo[] = []

  // Administrative Dashboard - Working (HR, Staff, Attendance)
  if (hasPrivilege(userRole, 'ADMIN_FEATURES') || hasPrivilege(userRole, 'HR_MANAGEMENT')) {
    modules.push({
      id: 'admin',
      title: 'Administrative Dashboard',
      description: 'HR, staff management, attendance tracking, and administrative functions',
      icon: BuildingOfficeSolidIcon,
      route: '/admin/hr',
      status: 'active' as const,
      features: ['Staff Management', 'Attendance Tracking', 'Leave Management', 'HR Dashboard'],
      requiredPrivilege: 'HR_MANAGEMENT'
    })
  }

  // Technical Console - Working (Development Tools)
  if (hasPrivilege(userRole, 'DEVELOPMENT_ACCESS')) {
    modules.push({
      id: 'technical',
      title: 'Technical Console',
      description: 'System configuration, monitoring, and development tools',
      icon: CogSolidIcon,
      route: '/tools',
      status: 'active' as const,
      features: ['Developer Tools', 'System Monitoring', 'Debug Console', 'Component Showcase'],
      requiredPrivilege: 'DEVELOPMENT_ACCESS'
    })
  }

  // Coming Soon Modules (Layouts exist but no functionality)
  const comingSoonModules: ModuleInfo[] = [
    {
      id: 'teacher',
      title: 'Teacher Dashboard',
      description: 'Class management, attendance, grading, and academic tools',
      icon: AcademicCapIcon,
      route: null,
      status: 'coming-soon' as const,
      features: ['Class Management', 'Student Attendance', 'Grading System', 'Lesson Planning'],
      requiredPrivilege: null
    },
    {
      id: 'parent',
      title: 'Parent Dashboard',
      description: 'Child progress, communication, payments, and school updates',
      icon: UsersIcon,
      route: null,
      status: 'coming-soon' as const,
      features: ['Child Progress', 'Teacher Communication', 'Fee Payments', 'School Updates'],
      requiredPrivilege: null
    },
    {
      id: 'student',
      title: 'Student Dashboard',
      description: 'Grades, assignments, resources, and academic progress',
      icon: DocumentTextIcon,
      route: null,
      status: 'coming-soon' as const,
      features: ['Academic Records', 'Assignment Submissions', 'Resource Library', 'Progress Tracking'],
      requiredPrivilege: null
    }
  ]

  return [...modules, ...comingSoonModules]
})

// Platform statistics
const platformStats = computed(() => [
  {
    label: 'Active Modules',
    value: modules.value.filter(m => m.status === 'active').length,
    total: modules.value.length,
    icon: CheckCircleIcon,
    color: 'text-green-600 dark:text-green-400'
  },
  {
    label: 'In Development',
    value: modules.value.filter(m => m.status === 'coming-soon').length,
    total: modules.value.length,
    icon: ClockIcon,
    color: 'text-blue-600 dark:text-blue-400'
  },
  {
    label: 'User Access Level',
    value: authStore.currentUser?.role || 'Unknown',
    total: '',
    icon: UsersIcon,
    color: 'text-purple-600 dark:text-purple-400'
  }
])

// Quick actions for accessible modules
const quickActions = computed(() => {
  const userRole = authStore.currentUser?.role
  const actions: Array<{
    title: string
    description: string
    route: string
    icon: Component
    color: string
  }> = []

  if (hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')) {
    actions.push({
      title: 'View Staff Attendance',
      description: 'Check current attendance records',
      route: '/admin/hr/attendance',
      icon: ClockIcon,
      color: 'bg-green-600 hover:bg-green-700'
    })
  }

  if (hasPrivilege(userRole, 'STAFF_MANAGEMENT')) {
    actions.push({
      title: 'Manage Staff',
      description: 'Add or edit staff members',
      route: '/admin/hr/staff',
      icon: UsersIcon,
      color: 'bg-blue-600 hover:bg-blue-700'
    })
  }

  if (hasPrivilege(userRole, 'HR_MANAGEMENT')) {
    actions.push({
      title: 'Leave Management',
      description: 'Process leave requests',
      route: '/admin/hr/leaves',
      icon: DocumentTextIcon,
      color: 'bg-purple-600 hover:bg-purple-700'
    })
  }

  if (hasPrivilege(userRole, 'DEVELOPMENT_ACCESS')) {
    actions.push({
      title: 'Developer Tools',
      description: 'Access development console',
      route: '/tools',
      icon: CogIcon,
      color: 'bg-gray-600 hover:bg-gray-700'
    })
  }

  return actions
})

// Navigate to module
const navigateToModule = (module: ModuleInfo) => {
  if (module.route && module.status === 'active') {
    router.push(module.route)
  }
}

// Status indicator component props
const getStatusConfig = (status: string) => {
  switch (status) {
    case 'active':
      return {
        icon: CheckCircleIcon,
        color: 'text-green-600 dark:text-green-400',
        bgColor: 'bg-green-100 dark:bg-green-900/30',
        label: 'Active'
      }
    case 'coming-soon':
      return {
        icon: ClockIcon,
        color: 'text-blue-600 dark:text-blue-400',
        bgColor: 'bg-blue-100 dark:bg-blue-900/30',
        label: 'Coming Soon'
      }
    default:
      return {
        icon: XCircleIcon,
        color: 'text-gray-600 dark:text-gray-400',
        bgColor: 'bg-gray-100 dark:bg-gray-700',
        label: 'Inactive'
      }
  }
}

// Recent activity (placeholder for now)
const recentActivity = [
  {
    action: 'Administrative module accessed',
    user: authStore.currentUser?.displayName || 'User',
    timestamp: 'Just now',
    type: 'access'
  },
  {
    action: 'SchoolSync platform dashboard viewed',
    user: authStore.currentUser?.displayName || 'User',
    timestamp: 'Now',
    type: 'navigation'
  }
]
</script>

<template>
  <SchoolSyncLayout>
    <div class="max-w-7xl mx-auto p-6 space-y-8">
      <!-- Header -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
              SchoolSync Platform Dashboard
            </h1>
            <p class="text-gray-600 dark:text-gray-300 mt-2">
              Welcome back, {{ authStore.currentUser?.displayName }}. Access your available modules below.
            </p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              Platform Status: <span class="text-green-600 dark:text-green-400 font-medium">Active Development</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Platform Statistics -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="stat in platformStats"
          :key="stat.label"
          class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6"
        >
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <component :is="stat.icon" :class="['h-8 w-8', stat.color]" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-300">
                {{ stat.label }}
              </p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ stat.value }}{{ stat.total ? `/${stat.total}` : '' }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Available Modules -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Available Modules
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="module in modules"
            :key="module.id"
            class="relative border border-gray-200 dark:border-gray-700 rounded-lg p-6 transition-all duration-200"
            :class="{
              'hover:border-green-500 hover:shadow-md cursor-pointer': module.status === 'active',
              'opacity-60 cursor-not-allowed': module.status !== 'active'
            }"
            @click="navigateToModule(module)"
          >
            <!-- Status Indicator -->
            <div class="absolute top-4 right-4">
              <div :class="[getStatusConfig(module.status).bgColor, 'px-2 py-1 rounded-full flex items-center space-x-1']">
                <component :is="getStatusConfig(module.status).icon" :class="['h-3 w-3', getStatusConfig(module.status).color]" />
                <span :class="['text-xs font-medium', getStatusConfig(module.status).color]">
                  {{ getStatusConfig(module.status).label }}
                </span>
              </div>
            </div>

            <!-- Module Icon -->
            <div class="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <component :is="module.icon" class="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>

            <!-- Module Info -->
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {{ module.title }}
            </h3>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">
              {{ module.description }}
            </p>

            <!-- Features List -->
            <ul class="space-y-1">
              <li
                v-for="feature in module.features"
                :key="feature"
                class="flex items-center text-xs text-gray-500 dark:text-gray-400"
              >
                <CheckCircleIcon class="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                {{ feature }}
              </li>
            </ul>

            <!-- Action Indicator -->
            <div v-if="module.status === 'active'" class="mt-4 text-green-600 dark:text-green-400 text-sm font-medium">
              Click to access →
            </div>
            <div v-else class="mt-4 text-gray-400 dark:text-gray-500 text-sm">
              {{ module.status === 'coming-soon' ? 'In Development' : 'Unavailable' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div v-if="quickActions.length > 0" class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Quick Actions
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <router-link
            v-for="action in quickActions"
            :key="action.title"
            :to="action.route"
            :class="[action.color, 'text-white rounded-lg p-4 transition-colors group']"
          >
            <div class="flex items-center space-x-3">
              <component :is="action.icon" class="h-6 w-6 flex-shrink-0" />
              <div>
                <p class="font-medium">{{ action.title }}</p>
                <p class="text-sm opacity-90">{{ action.description }}</p>
              </div>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Recent Activity
        </h2>
        <div class="space-y-3">
          <div
            v-for="activity in recentActivity"
            :key="activity.action"
            class="flex items-center space-x-3 text-sm"
          >
            <div class="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
            <div class="flex-1">
              <span class="text-gray-900 dark:text-white">{{ activity.action }}</span>
              <span class="text-gray-500 dark:text-gray-400"> by {{ activity.user }}</span>
            </div>
            <span class="text-gray-400 dark:text-gray-500 text-xs">{{ activity.timestamp }}</span>
          </div>
        </div>
      </div>

      <!-- System Status -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          System Status
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="flex items-center space-x-3">
            <CheckCircleIcon class="h-5 w-5 text-green-500" />
            <div>
              <p class="text-sm font-medium text-gray-900 dark:text-white">Administrative Module</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">Operational</p>
            </div>
          </div>
          <div class="flex items-center space-x-3">
            <CheckCircleIcon class="h-5 w-5 text-green-500" />
            <div>
              <p class="text-sm font-medium text-gray-900 dark:text-white">Authentication</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">Active</p>
            </div>
          </div>
          <div class="flex items-center space-x-3">
            <ClockIcon class="h-5 w-5 text-blue-500" />
            <div>
              <p class="text-sm font-medium text-gray-900 dark:text-white">Multi-Portal Platform</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">In Development</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SchoolSyncLayout>
</template>
