<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-200">Period Summary</h3>
      <div class="text-sm text-gray-500 dark:text-gray-400">
        {{ formatDateRange() }}
      </div>
    </div>

    <div v-if="!selectedUserId" class="text-center py-8 text-gray-500 dark:text-gray-400">
      <ChartBarIcon class="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
      <p>Select a staff member to view summary</p>
    </div>

    <div v-else>
      <!-- Summary Cards (soft colors like Leave Balance & Usage) -->
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div class="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div class="text-xl font-bold text-green-600 dark:text-green-400">{{ summary.present }}</div>
          <div class="text-gray-600 dark:text-gray-400 text-xs">Present</div>
        </div>

        <div class="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <div class="text-xl font-bold text-red-600 dark:text-red-400">{{ summary.absent }}</div>
          <div class="text-gray-600 dark:text-gray-400 text-xs">Absent</div>
        </div>

        <div class="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <div class="text-xl font-bold text-yellow-600 dark:text-yellow-400">{{ summary.leaves }}</div>
          <div class="text-gray-600 dark:text-gray-400 text-xs">On Leave</div>
        </div>

        <div class="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
          <div class="text-xl font-bold text-orange-600 dark:text-orange-400">{{ summary.late }}</div>
          <div class="text-gray-600 dark:text-gray-400 text-xs">Late</div>
        </div>
      </div>

      <!-- Detailed Stats -->
      <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
        <h4 class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Period Details</h4>
        <div class="grid grid-cols-2 gap-3 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Total Days:</span>
            <span class="font-medium text-gray-900 dark:text-gray-100">{{ summary.total }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Working Days:</span>
            <span class="font-medium text-gray-900 dark:text-gray-100">{{ summary.workingDays }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Attendance Rate:</span>
            <span class="font-medium text-green-600 dark:text-green-400">{{ attendanceRate }}%</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Punctuality:</span>
            <span class="font-medium" :class="punctualityRate >= 90 ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'">
              {{ punctualityRate }}%
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChartBarIcon } from '@heroicons/vue/24/outline'

import { formatDateDDMMYYYY } from '@/utils'

// Props
const props = defineProps<{
  selectedUserId: string | null
  startDate: string
  endDate: string
  summary: {
    present: number
    absent: number
    leaves: number
    late: number
    total: number
    workingDays: number
  }
}>()

// Computed properties
const attendanceRate = computed(() => {
  if (props.summary.workingDays === 0) return 0
  return Math.round(((props.summary.present + props.summary.late) / props.summary.workingDays) * 100)
})

const punctualityRate = computed(() => {
  if (props.summary.present + props.summary.late === 0) return 0
  return Math.round((props.summary.present / (props.summary.present + props.summary.late)) * 100)
})

// Methods
const formatDateRange = (): string => {
  try {
    return `${formatDateDDMMYYYY(props.startDate)} - ${formatDateDDMMYYYY(props.endDate)}`
  } catch {
    return `${props.startDate} - ${props.endDate}`
  }
}
</script>
