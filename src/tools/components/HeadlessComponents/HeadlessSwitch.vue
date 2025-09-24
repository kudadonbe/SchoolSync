<template>
  <Switch :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" :class="switchClass">
    <slot>Toggle</slot>
  </Switch>
</template>

<script setup lang="ts">
import { Switch } from '@headlessui/vue'

defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  switchClass: {
    type: String,
    default: 'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none'
  }
})
const emit = defineEmits(['update:modelValue'])
</script>
