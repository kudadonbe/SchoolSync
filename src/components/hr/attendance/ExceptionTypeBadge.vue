<template>
  <span :class="badgeClasses" class="px-2 py-1 text-xs font-medium rounded-full">
    {{ displayText }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type: 'missing_punch' | 'incomplete_record' | 'late_arrival' | 'early_departure' | 'long_break'
}

const props = defineProps<Props>()

const badgeClasses = computed(() => {
  switch (props.type) {
    case 'missing_punch':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
    case 'incomplete_record':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    case 'late_arrival':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    case 'early_departure':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
    case 'long_break':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
  }
})

const displayText = computed(() => {
  const typeMap = {
    'missing_punch': 'Missing Punch',
    'incomplete_record': 'Incomplete Record',
    'late_arrival': 'Late Arrival',
    'early_departure': 'Early Departure',
    'long_break': 'Extended Break'
  }
  return typeMap[props.type] || props.type
})
</script>
