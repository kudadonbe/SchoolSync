<template>
  <div class="reports-view">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
            Attendance Reports & Analytics
          </h2>
          <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Generate reports and view attendance analytics
          </p>
        </div>

        <!-- Export Button -->
        <button
          @click="exportReport"
          class="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          Export Report
        </button>
      </div>
    </div>

    <!-- Date Range Selector -->
    <div class="mb-6 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
      <div class="flex flex-col sm:flex-row gap-4 items-end">
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Date Range
          </label>
          <div class="flex gap-2">
            <input
              v-model="startDate"
              type="date"
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
            >
            <span class="flex items-center text-gray-500 dark:text-gray-400">to</span>
            <input
              v-model="endDate"
              type="date"
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
            >
          </div>
        </div>
        <div class="flex gap-2">
          <button
            @click="setCurrentWeek"
            class="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white"
          >
            This Week
          </button>
          <button
            @click="setCurrentMonth"
            class="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white"
          >
            This Month
          </button>
        </div>
      </div>
    </div>

    <!-- Summary Statistics -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard
        title="Total Attendance"
        :value="summaryStats.totalAttendance"
        suffix="%"
        color="green"
        icon="CheckCircleIcon"
      />
      <StatCard
        title="Average Late Arrivals"
        :value="summaryStats.lateArrivals"
        suffix=" staff/day"
        color="yellow"
        icon="ClockIcon"
      />
      <StatCard
        title="Pending Corrections"
        :value="summaryStats.pendingCorrections"
        suffix=" requests"
        color="blue"
        icon="PencilSquareIcon"
      />
      <StatCard
        title="Absence Rate"
        :value="summaryStats.absenceRate"
        suffix="%"
        color="red"
        icon="XCircleIcon"
      />
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Attendance Trend Chart -->
      <div class="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Daily Attendance Trend
        </h3>
        <ChartPlaceholder
          type="line"
          :data="attendanceTrendData"
          height="300px"
        />
      </div>

      <!-- Department Comparison -->
      <div class="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Department Comparison
        </h3>
        <ChartPlaceholder
          type="bar"
          :data="departmentData"
          height="300px"
        />
      </div>
    </div>

    <!-- Detailed Reports Table -->
    <div class="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          Staff Attendance Summary
        </h3>
        <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Individual staff attendance metrics for the selected period
        </p>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
          <thead class="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Staff Member
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Present Days
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Late Arrivals
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Corrections
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Attendance %
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-700 divide-y divide-gray-200 dark:divide-gray-600">
            <tr v-for="staff in staffReportData" :key="staff.id" class="hover:bg-gray-50 dark:hover:bg-gray-600">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900 dark:text-white">{{ staff.name }}</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">{{ staff.department }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ staff.presentDays }}/{{ staff.totalDays }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ staff.lateArrivals }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ staff.corrections }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="[
                  staff.attendancePercentage >= 95 ? 'text-green-600 dark:text-green-400' :
                  staff.attendancePercentage >= 90 ? 'text-yellow-600 dark:text-yellow-400' :
                  'text-red-600 dark:text-red-400',
                  'text-sm font-medium'
                ]">
                  {{ staff.attendancePercentage }}%
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import StatCard from '@/components/hr/attendance/StatCard.vue'
import ChartPlaceholder from '@/components/hr/attendance/ChartPlaceholder.vue'
import { formatDateLocal, getCurrentWeek, getCurrentMonth } from '@/utils'

// Date range management
const today = new Date()
const startDate = ref(formatDateLocal(new Date(today.getFullYear(), today.getMonth(), 1)))
const endDate = ref(formatDateLocal(today))

// Set date range helpers
const setCurrentWeek = () => {
  const { start, end } = getCurrentWeek()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}

const setCurrentMonth = () => {
  const { start, end } = getCurrentMonth()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}

// Mock summary statistics
const summaryStats = ref({
  totalAttendance: 92.5,
  lateArrivals: 3.2,
  pendingCorrections: 8,
  absenceRate: 7.5
})

// Mock chart data
const attendanceTrendData = ref({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  datasets: [{
    label: 'Attendance %',
    data: [95, 87, 92, 89, 94]
  }]
})

const departmentData = ref({
  labels: ['Teaching', 'Administration', 'Support', 'Management'],
  datasets: [{
    label: 'Attendance %',
    data: [94, 91, 88, 96]
  }]
})

// Mock staff report data
const staffReportData = ref([
  {
    id: 'STAFF001',
    name: 'Ahmed Hassan',
    department: 'Teaching',
    presentDays: 18,
    totalDays: 20,
    lateArrivals: 2,
    corrections: 1,
    attendancePercentage: 90
  },
  {
    id: 'STAFF002',
    name: 'Aminath Ali',
    department: 'Administration',
    presentDays: 19,
    totalDays: 20,
    lateArrivals: 0,
    corrections: 0,
    attendancePercentage: 95
  },
  {
    id: 'STAFF003',
    name: 'Ibrahim Mohamed',
    department: 'Support',
    presentDays: 17,
    totalDays: 20,
    lateArrivals: 4,
    corrections: 3,
    attendancePercentage: 85
  }
])

// Export functionality
const exportReport = () => {
  console.log('Exporting report for date range:', startDate.value, 'to', endDate.value)
  // TODO: Implement actual export functionality
  alert('Export functionality will be implemented')
}

// Initialize component
onMounted(() => {
  // Load initial data or perform setup
  console.log('Reports view mounted')
})
</script>
