<template>
  <div class="attendance-overview">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
            Attendance Overview
          </h2>
          <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Complete attendance records with iClock data, corrections, and leave integration
          </p>
        </div>

        <!-- Control Actions -->
        <div class="flex gap-2">
          <button class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Sync Data
          </button>
          <button class="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
            Export Sheet
          </button>
        </div>
      </div>
    </div>

    <!-- Period Selection and Staff Filter -->
    <AttendancePeriodStaffSelector
      v-model:modelStartDate="startDate"
      v-model:modelEndDate="endDate"
      v-model:modelSelectedStaff="selectedStaff"
      @periodChange="onPeriodChange"
      @staffChange="onStaffChange"
    />    <!-- Attendance Sheet Heading -->
    <div class="mb-4 flex items-center justify-between">
      <div>
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          Attendance Sheet - {{ displayStaffName }}<span v-if="displayStaffId"> ({{ displayStaffId }})</span>
        </h3>
        <p class="text-sm text-gray-600 dark:text-gray-300">
          {{ displayDateRange }}<span v-if="displayDepartment"> • {{ displayDepartment }}</span>
        </p>
      </div>
      <div class="text-sm text-gray-600 dark:text-gray-300">
        <span class="font-medium">Summary:</span>
        {{ attendanceSummary.present === 0 ? 'No present days' : `Present: ${attendanceSummary.present} days` }} • {{ attendanceSummary.late === 0 ? 'No late days' : `Late: ${attendanceSummary.late} days` }} • {{ attendanceSummary.leaves === 0 ? 'No leaves' : `Leaves: ${attendanceSummary.leaves} days` }}
      </div>
    </div>

    <!-- Attendance Records -->
    <div class="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
      <div v-if="!selectedStaff" class="text-center py-12">
        <CalendarDaysIcon class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Staff Selected</h3>
        <p class="text-gray-500 dark:text-gray-400">Please select a staff member to view attendance records.</p>
      </div>



      <div v-else-if="error" class="text-center py-12">
        <CalendarDaysIcon class="w-16 h-16 mx-auto text-red-300 mb-4" />
        <h3 class="text-lg font-medium text-red-600 dark:text-red-400 mb-2">Error Loading Data</h3>
        <p class="text-gray-500 dark:text-gray-400">{{ error }}</p>
        <button
          @click="selectedStaff?.user_id && loadAttendanceData(selectedStaff.user_id, startDate, endDate, true)"
          class="mt-4 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          Retry
        </button>
      </div>

      <div v-else-if="!error && attendanceRecords.length === 0" class="text-center py-12">
        <CalendarDaysIcon class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No Records Found</h3>
        <p class="text-gray-500 dark:text-gray-400">No attendance records found for the selected period.</p>
      </div>

      <!-- Mobile and Desktop Views -->
      <div v-else>
        <AttendanceMobileView :attendance-records="attendanceRecords" />
        <AttendanceDesktopView :attendance-records="attendanceRecords" />
      </div>

      <!-- Footer -->
      <div v-if="attendanceRecords.length > 0" class="px-4 py-3 border-t border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
        <div class="text-sm text-green-700 dark:text-green-300 text-center font-medium">
          Showing {{ attendanceRecords.length }} records from {{ formatDate(startDate) }} to {{ formatDate(endDate) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { formatDateLocal } from '@/utils'
import { CalendarDaysIcon } from '@heroicons/vue/24/outline'
import AttendancePeriodStaffSelector from '@/components/hr/attendance/AttendancePeriodStaffSelector.vue'
import AttendanceMobileView from '@/components/hr/attendance/AttendanceMobileView.vue'
import AttendanceDesktopView from '@/components/hr/attendance/AttendanceDesktopView.vue'
import { useAttendanceCalculations } from '@/composables/useAttendanceCalculations'
import { useAuthStore } from '@/stores/authStore'
import { useDataStore } from '@/stores/dataStore'
import type { Staff } from '@/types'

// Reactive state - Use Last 7 Days as default to match child component
const today = new Date()
const defaultSevenDaysAgo = new Date(today)
defaultSevenDaysAgo.setDate(today.getDate() - 6) // 7 days including today

const startDate = ref(formatDateLocal(defaultSevenDaysAgo))
const endDate = ref(formatDateLocal(today))
const selectedStaff = ref<Staff | null>(null)

// Get current user and data store
const authStore = useAuthStore()
const dataStore = useDataStore()

// Initialize attendance calculations composable
const {
  calculateDailyContextualRecords,
  calculateAttendanceSummary,
  loadAttendanceData,
  error
} = useAttendanceCalculations()

// Computed properties for header display
const displayStaffName = computed(() => {
  return selectedStaff.value ? selectedStaff.value.name : 'No Staff Selected'
})

const displayStaffId = computed(() => {
  return selectedStaff.value ? selectedStaff.value.user_id : ''
})

const displayDepartment = computed(() => {
  return selectedStaff.value ? selectedStaff.value.department : ''
})

const displayDateRange = computed(() => {
  if (!startDate.value || !endDate.value) return 'No Period Selected'

  const start = new Date(startDate.value)
  const end = new Date(endDate.value)

  const formatOptions: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }

  return `${start.toLocaleDateString('en-US', formatOptions)} - ${end.toLocaleDateString('en-US', formatOptions)}`
})

// Computed property for attendance records using real calculations
const attendanceRecords = computed(() => {
  if (!selectedStaff.value?.user_id) return []

  return calculateDailyContextualRecords(
    selectedStaff.value.user_id,
    startDate.value,
    endDate.value
  )
})

// Computed property for attendance summary
const attendanceSummary = computed(() => {
  return calculateAttendanceSummary(attendanceRecords.value)
})

// Computed property for date formatting
const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString()
}

// Event handlers
const onPeriodChange = async (newStartDate: string, newEndDate: string) => {
  console.log('Period changed:', newStartDate, 'to', newEndDate)
  if (selectedStaff.value?.user_id) {
    await loadAttendanceData(selectedStaff.value.user_id, newStartDate, newEndDate)
  }
}

const onStaffChange = async (staff: Staff | null) => {
  console.log('Staff changed:', staff?.name)
  if (staff?.user_id) {
    await loadAttendanceData(staff.user_id, startDate.value, endDate.value)
  }
}

// Initialize component
onMounted(async () => {
  console.log('Attendance Overview mounted')

  // Load staff list and find current user's staff record
  await dataStore.loadStaffList()

  const currentUser = authStore.currentUser
  if (currentUser?.staffId) {
    // Find the staff record for the current user
    const currentUserStaff = dataStore.staffList.find(staff => staff.user_id === currentUser.staffId)
    if (currentUserStaff) {
      selectedStaff.value = currentUserStaff
      // Load attendance data for the current user
      await loadAttendanceData(currentUserStaff.user_id, startDate.value, endDate.value)
    }
  }
})
</script>
