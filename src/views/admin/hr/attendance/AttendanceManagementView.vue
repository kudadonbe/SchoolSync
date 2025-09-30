<template>
  <AdminLayout>
    <div class="mx-2 sm:mx-4 py-4">
      <!-- Page Header -->
      <div class="mb-6 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Attendance Management</h1>
          <p class="mt-2 text-gray-600 dark:text-gray-300">
            {{ canManageAttendance ? 'Monitor daily attendance, review corrections, and generate reports' : 'View your attendance records and submit correction requests' }}
          </p>
        </div>

        <!-- Quick Actions (admin users) -->
        <div v-if="canManageAttendance" class="flex space-x-3">
          <button
            class="px-3 py-2 text-sm rounded-md bg-green-200 text-green-900 border border-green-300 hover:bg-green-300 transition-colors font-medium"
          >
            Export Report
          </button>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div class="mb-4">
        <nav class="flex space-x-8" aria-label="Tabs">
          <button
            v-for="tab in availableTabs"
            :key="tab.id"
            @click="activeTab = tab.id as any"
            :class="[
              activeTab === tab.id
                ? 'border-green-500 text-green-600 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        <!-- Attendance Overview Tab -->
        <div v-if="activeTab === 'overview'" class="p-6">
          <AttendanceOverview />
        </div>

        <!-- Daily Attendance Tab -->
        <div v-else-if="activeTab === 'daily'" class="p-6">
          <DailyAttendancePlaceholder />
        </div>

        <!-- Attendance Exceptions Tab -->
        <div v-else-if="activeTab === 'exceptions'" class="p-6">
          <AttendanceExceptionsView />
        </div>

        <!-- Corrections Tab -->
        <div v-else-if="activeTab === 'corrections'" class="p-6">
          <CorrectionsView />
        </div>

        <!-- Reports Tab -->
        <div v-else-if="activeTab === 'reports' && canViewReports" class="p-6">
          <ReportsView />
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'

// Import tab components
import AttendanceOverview from './AttendanceOverview.vue'
import DailyAttendancePlaceholder from './DailyAttendancePlaceholder.vue'
import CorrectionsView from './CorrectionsView.vue'
import ReportsView from './ReportsView.vue'
import AttendanceExceptionsView from './AttendanceExceptionsView.vue'

// Authentication and permissions
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

// Permission checks
const canManageAttendance = computed(() =>
  hasPrivilege(currentUser.value?.role, 'ATTENDANCE_MANAGEMENT')
)
const canViewReports = computed(() =>
  hasPrivilege(currentUser.value?.role, 'ATTENDANCE_MANAGEMENT')
)
const canApproveCorrections = computed(() =>
  hasPrivilege(currentUser.value?.role, 'ATTENDANCE_MANAGEMENT')
)

// Tab management
type TabId = 'overview' | 'daily' | 'exceptions' | 'corrections' | 'reports'
const activeTab = ref<TabId>('overview')

// Available tabs based on user permissions
const availableTabs = computed(() => {
  const tabs = [
    {
      id: 'overview',
      name: 'Attendance Overview',
      description: 'Complete attendance records with iClock data, corrections, and leaves'
    },
    {
      id: 'daily',
      name: 'Daily Attendance',
      description: 'View current day attendance records'
    },
    {
      id: 'exceptions',
      name: 'Attendance Exceptions',
      description: 'Review missing punches and attendance discrepancies'
    }
  ]

  // Always show corrections tab (content differs by role)
  tabs.push({
    id: 'corrections',
    name: canApproveCorrections.value ? 'Corrections & Approvals' : 'My Corrections',
    description: canApproveCorrections.value ? 'Review and approve correction requests' : 'Submit and track your correction requests'
  })

  // Reports tab for users with report access
  if (canViewReports.value) {
    tabs.push({
      id: 'reports',
      name: 'Reports',
      description: 'Generate attendance reports and analytics'
    })
  }

  return tabs
})

// Initialize component
onMounted(() => {
  // Set default tab based on permissions
  if (availableTabs.value.length > 0) {
    activeTab.value = availableTabs.value[0].id as TabId
  }
})
</script>
