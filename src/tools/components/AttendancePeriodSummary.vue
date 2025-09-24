<template>
  <div class="bg-white rounded-lg shadow-md p-4">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-gray-800">Period Summary</h3>
      <div class="text-sm text-gray-500">
        {{ formatDateRange() }}
      </div>
    </div>

    <div v-if="!selectedUserId" class="text-center py-8 text-gray-500">
      <ChartBarIcon class="w-16 h-16 mx-auto mb-4 text-gray-300" />
      <p>Select a staff member to view summary</p>
    </div>

    <div v-else>
      <!-- Summary Cards (soft colors like Leave Balance & Usage) -->
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div class="text-center p-3 bg-green-50 rounded-lg">
          <div class="text-xl font-bold text-green-600">{{ summary.present }}</div>
          <div class="text-gray-600 text-xs">Present</div>
        </div>

        <div class="text-center p-3 bg-red-50 rounded-lg">
          <div class="text-xl font-bold text-red-600">{{ summary.absent }}</div>
          <div class="text-gray-600 text-xs">Absent</div>
        </div>

        <div class="text-center p-3 bg-yellow-50 rounded-lg">
          <div class="text-xl font-bold text-yellow-600">{{ summary.leaves }}</div>
          <div class="text-gray-600 text-xs">On Leave</div>
        </div>

        <div class="text-center p-3 bg-orange-50 rounded-lg">
          <div class="text-xl font-bold text-orange-600">{{ summary.late }}</div>
          <div class="text-gray-600 text-xs">Late</div>
        </div>
      </div>

      <!-- Detailed Stats -->
      <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 class="text-sm font-semibold text-gray-700 mb-3">Period Details</h4>
        <div class="grid grid-cols-2 gap-3 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600">Total Days:</span>
            <span class="font-medium">{{ summary.total }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Working Days:</span>
            <span class="font-medium">{{ summary.workingDays }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Attendance Rate:</span>
            <span class="font-medium text-green-600">{{ attendanceRate }}%</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Punctuality:</span>
            <span class="font-medium" :class="punctualityRate >= 90 ? 'text-green-600' : 'text-orange-600'">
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
import { formatDateDDMMYYYY } from '@/utils'
import { ChartBarIcon } from '@heroicons/vue/24/outline'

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
