<!-- Internal Dashboard Header Component -->
<!-- Used across all internal layouts: Admin, Teacher, Parent, Student -->
<template>
  <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3">
    <div class="flex items-center justify-between">
      <!-- Breadcrumb Location Indicator -->
      <nav class="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
        <span>{{ dashboardType }}</span>
        <ChevronRightIcon v-if="currentPage" class="h-4 w-4" />
        <span v-if="currentPage" class="text-gray-900 dark:text-white font-medium">
          {{ currentPage }}
        </span>
      </nav>

      <!-- User Dropdown - Compact variant for internal layouts -->
      <UserDropdown variant="compact" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronRightIcon } from '@heroicons/vue/24/outline'
import UserDropdown from '@/components/shared/UserDropdown.vue'

// Props
interface Props {
  dashboardType?: string // Override automatic detection
}

const props = withDefaults(defineProps<Props>(), {
  dashboardType: ''
})

// Get current route for automatic breadcrumb generation
const route = useRoute()

// Determine dashboard type from route or props
const dashboardType = computed(() => {
  if (props.dashboardType) return props.dashboardType

  // Auto-detect from route path
  const pathParts = route.path.split('/')
  const firstPart = pathParts[1] // e.g., 'admin', 'teacher', 'parent', 'student'

  switch (firstPart) {
    case 'admin':
      return 'Administrative Dashboard'
    case 'teacher':
      return 'Teacher Dashboard'
    case 'parent':
      return 'Parent Dashboard'
    case 'student':
      return 'Student Dashboard'
    case 'tools':
      return 'Technical Console'
    default:
      return 'Dashboard'
  }
})

// Generate current page name from route
const currentPage = computed(() => {
  // Get the last meaningful part of the route
  const pathParts = route.path.split('/').filter(part => part.length > 0)

  if (pathParts.length <= 1) return null

  // Convert route segment to readable name
  const lastPart = pathParts[pathParts.length - 1]

  // Handle common route patterns
  const pageNames: Record<string, string> = {
    'hr': 'Human Resources',
    'attendance': 'Attendance Management',
    'staff': 'Staff Management',
    'leaves': 'Leave Management',
    'dashboard': 'Overview',
    'profile': 'Profile',
    'settings': 'Settings',
    'reports': 'Reports',
    'analytics': 'Analytics'
  }

  return pageNames[lastPart] || formatPageName(lastPart)
})

// Format route segment to readable page name
const formatPageName = (segment: string): string => {
  return segment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
</script>
