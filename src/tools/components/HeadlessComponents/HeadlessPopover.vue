<template>
  <Popover class="relative">
    <slot name="button">
      <PopoverButton :class="buttonClass">Open Popover</PopoverButton>
    </slot>
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <PopoverPanel :class="panelClass">
        <slot>Popover content</slot>
      </PopoverPanel>
    </transition>
  </Popover>
</template>

<script setup lang="ts">
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue'

defineProps({
  buttonClass: {
    type: String,
    default: 'px-4 py-2 bg-indigo-600 text-white rounded-md'
  },
  panelClass: {
    type: String,
    default: 'p-4 bg-white rounded-md shadow-lg mt-2'
  }
})
</script>
