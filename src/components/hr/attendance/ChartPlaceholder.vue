<template>
  <div
    :style="{ height }"
    class="flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800"
  >
    <div class="text-center">
      <ChartBarIcon class="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
      <div class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
        {{ chartTypeLabel }} Chart
      </div>
      <div class="text-xs text-gray-400 dark:text-gray-500">
        Chart integration coming soon
      </div>
      <!-- Mock data preview -->
      <div v-if="data" class="mt-3 text-xs text-gray-400 dark:text-gray-500">
        Data points: {{ dataPointsCount }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChartBarIcon } from '@heroicons/vue/24/outline'

interface ChartData {
  labels?: string[]
  datasets?: Array<{
    label?: string
    data?: number[]
  }>
}

interface Props {
  type?: 'line' | 'bar' | 'pie' | 'doughnut'
  data?: ChartData
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'bar',
  height: '200px'
})

const chartTypeLabel = computed(() => {
  const typeMap = {
    'line': 'Line',
    'bar': 'Bar',
    'pie': 'Pie',
    'doughnut': 'Doughnut'
  }
  return typeMap[props.type]
})

const dataPointsCount = computed(() => {
  if (!props.data) return 0
  if (props.data.datasets && props.data.datasets[0]) {
    return props.data.datasets[0].data?.length || 0
  }
  return 0
})
</script>
