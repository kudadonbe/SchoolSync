<template>
  <div :class="cardClasses" class="rounded-lg p-4 border">
    <div class="flex items-center justify-between">
      <div>
        <div :class="valueClasses" class="text-2xl font-bold">
          {{ value }}{{ suffix }}
        </div>
        <div :class="titleClasses" class="text-sm">
          {{ title }}
        </div>
      </div>
      <div v-if="icon" :class="iconClasses" class="p-2 rounded">
        <component :is="iconComponent" class="h-6 w-6" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  CheckCircleIcon,
  ClockIcon,
  PencilSquareIcon,
  XCircleIcon
} from '@heroicons/vue/24/outline'

interface Props {
  title: string
  value: number | string
  suffix?: string
  color?: 'green' | 'yellow' | 'blue' | 'red'
  icon?: string
}

const props = withDefaults(defineProps<Props>(), {
  suffix: '',
  color: 'blue',
  icon: ''
})

const iconMap = {
  'CheckCircleIcon': CheckCircleIcon,
  'ClockIcon': ClockIcon,
  'PencilSquareIcon': PencilSquareIcon,
  'XCircleIcon': XCircleIcon
}

const iconComponent = computed(() => {
  return props.icon ? iconMap[props.icon as keyof typeof iconMap] : null
})

const cardClasses = computed(() => {
  const colorMap = {
    'green': 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    'yellow': 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
    'blue': 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
    'red': 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
  }
  return colorMap[props.color]
})

const valueClasses = computed(() => {
  const colorMap = {
    'green': 'text-green-600 dark:text-green-400',
    'yellow': 'text-yellow-600 dark:text-yellow-400',
    'blue': 'text-blue-600 dark:text-blue-400',
    'red': 'text-red-600 dark:text-red-400'
  }
  return colorMap[props.color]
})

const titleClasses = computed(() => {
  const colorMap = {
    'green': 'text-green-700 dark:text-green-300',
    'yellow': 'text-yellow-700 dark:text-yellow-300',
    'blue': 'text-blue-700 dark:text-blue-300',
    'red': 'text-red-700 dark:text-red-300'
  }
  return colorMap[props.color]
})

const iconClasses = computed(() => {
  const colorMap = {
    'green': 'bg-green-100 dark:bg-green-800',
    'yellow': 'bg-yellow-100 dark:bg-yellow-800',
    'blue': 'bg-blue-100 dark:bg-blue-800',
    'red': 'bg-red-100 dark:bg-red-800'
  }
  return colorMap[props.color]
})
</script>
