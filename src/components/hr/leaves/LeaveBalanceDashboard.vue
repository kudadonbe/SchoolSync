<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">Leave Balance Dashboard</h3>

    <div v-if="!staff" class="text-center py-8 text-gray-500">
      <ChartBarIcon class="w-16 h-16 mx-auto mb-4 text-gray-300" />
      <p>Select a staff member to view their leave balance</p>
    </div>

    <div v-else>
      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-blue-100 text-sm">Total Applications</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.totalApplications }}</p>
            </div>
            <ClipboardDocumentListIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>

        <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-100 text-sm">Approved</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.approvedApplications }}</p>
            </div>
            <CheckCircleIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>

        <div class="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-yellow-100 text-sm">Pending</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.pendingApplications }}</p>
            </div>
            <ClockIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>

        <div class="bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-red-100 text-sm">Days Used</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.totalDaysUsed }}</p>
            </div>
            <CalendarDaysIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>
      </div>

      <!-- Leave Balance Bars -->
      <div class="space-y-4">
        <h4 class="text-md font-semibold text-gray-700 mb-3">Leave Balance Breakdown ({{ currentYear }})</h4>

        <div
          v-for="item in formattedBalance"
          :key="item.type"
          class="bg-gray-50 p-4 rounded-lg"
        >
          <div class="flex justify-between items-center mb-2">
            <span class="font-medium text-gray-700">{{ item.label }}</span>
            <span class="text-sm text-gray-600">{{ item.used }}/{{ item.total }} days</span>
          </div>

          <div class="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div
              :class="getProgressBarClass(item.percentage)"
              class="h-3 rounded-full transition-all duration-300 ease-in-out"
              :style="{ width: `${Math.min(item.percentage, 100)}%` }"
            ></div>
          </div>

          <div class="flex justify-between text-xs text-gray-500">
            <span>Used: {{ item.used }} days</span>
            <span>Remaining: {{ item.remaining }} days</span>
          </div>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="mt-6 bg-gray-50 p-4 rounded-lg">
        <h4 class="text-md font-semibold text-gray-700 mb-3">Quick Statistics</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span class="text-gray-600">Most Used Leave Type:</span>
            <span class="ml-2 font-medium">{{ leaveStatistics.mostUsedLeaveType }}</span>
          </div>
          <div>
            <span class="text-gray-600">Current Year:</span>
            <span class="ml-2 font-medium">{{ currentYear }}</span>
          </div>
          <div>
            <span class="text-gray-600">Approval Rate:</span>
            <span class="ml-2 font-medium">{{ approvalRate }}%</span>
          </div>
          <div>
            <span class="text-gray-600">Average Days per Leave:</span>
            <span class="ml-2 font-medium">{{ averageDaysPerLeave }}</span>
          </div>
        </div>
      </div>

      <!-- Year Selector -->
      <div class="mt-4 flex justify-end">
        <select
          v-model="selectedYear"
          @change="updateYear"
          class="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-green-500"
        >
          <option v-for="year in availableYears" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLeaveBalance, formatLeaveBalance } from '@/composables/useLeaveBalance'
import {
  ChartBarIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  ClockIcon,
  CalendarDaysIcon
} from '@heroicons/vue/24/outline'
import type { Staff } from '@/types'

// Props
const props = defineProps<{
  staff: Staff | null
}>()

// State
const selectedYear = ref(new Date().getFullYear())

// Composables
const { leaveBalance, leaveStatistics, currentYear } = useLeaveBalance(
  props.staff
)

// Computed properties
const formattedBalance = computed(() => {
  const formatted = formatLeaveBalance(leaveBalance.value)
  // Only show leave types that have been used or have a meaningful allocation
  return formatted.filter(item =>
    item.used > 0 || ['annual', 'sick', 'family'].includes(item.type)
  )
})

const approvalRate = computed(() => {
  const total = leaveStatistics.value.totalApplications
  if (total === 0) return 0
  return Math.round((leaveStatistics.value.approvedApplications / total) * 100)
})

const averageDaysPerLeave = computed(() => {
  const approved = leaveStatistics.value.approvedApplications
  if (approved === 0) return 0
  return Math.round((leaveStatistics.value.totalDaysUsed / approved) * 10) / 10
})

const availableYears = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let i = currentYear; i >= currentYear - 5; i--) {
    years.push(i)
  }
  return years
})

// Methods
const getProgressBarClass = (percentage: number): string => {
  if (percentage >= 90) return 'bg-red-500'
  if (percentage >= 75) return 'bg-yellow-500'
  if (percentage >= 50) return 'bg-blue-500'
  return 'bg-green-500'
}

const updateYear = () => {
  // This would trigger a re-computation of the leave balance for the selected year
  // The composable would need to be updated to be reactive to year changes
}

// Watch for staff changes to reset year selection
watch(() => props.staff, () => {
  selectedYear.value = new Date().getFullYear()
})
</script>
