<template>
  <Disclosure>
    <slot name="button">
      <DisclosureButton :class="buttonClass">Toggle</DisclosureButton>
    </slot>
    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-out"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <DisclosurePanel :class="panelClass">
        <slot>Panel content</slot>
      </DisclosurePanel>
    </transition>
  </Disclosure>
</template>

<script setup lang="ts">
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'

defineProps({
  buttonClass: {
    type: String,
    default: 'px-4 py-2 bg-indigo-600 text-white rounded-md'
  },
  panelClass: {
    type: String,
    default: 'p-4 bg-gray-100 rounded-md mt-2'
  }
})
</script>
