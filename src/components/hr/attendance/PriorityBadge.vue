<template>
  <span :class="badgeClasses" class="px-2 py-1 text-xs font-medium rounded-full">
    {{ displayText }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  priority: 'critical' | 'high' | 'medium' | 'low'
}

const props = defineProps<Props>()

const badgeClasses = computed(() => {
  switch (props.priority) {
    case 'critical':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
    case 'high':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    case 'low':
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
  }
})

const displayText = computed(() => {
  return props.priority.charAt(0).toUpperCase() + props.priority.slice(1)
})
</script>
