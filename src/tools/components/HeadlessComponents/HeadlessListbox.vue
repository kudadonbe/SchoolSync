<template>
  <Listbox v-model="localValue" :multiple="multiple">
    <div class="relative mt-1">
      <ListboxButton :class="buttonClass">
        <slot name="button">Select</slot>
      </ListboxButton>
      <transition
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <ListboxOptions class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-10">
          <slot name="options">
            <ListboxOption
              v-for="option in options as Array<{id: string|number, name: string}>"
              :key="option.id"
              :value="option"
              v-slot="{ active, selected }"
              as="template"
            >
              <li :class="[active ? 'bg-amber-100 text-amber-900' : 'text-gray-900', 'relative cursor-default select-none py-2 pl-10 pr-4']">
                <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">{{ (option as {name: string}).name }}</span>
                <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3 text-amber-600">
                  <slot name="selected-icon">
                    <!-- Default: CheckIcon -->
                    ✓
                  </slot>
                </span>
              </li>
            </ListboxOption>
          </slot>
        </ListboxOptions>
      </transition>
    </div>
  </Listbox>
</template>

<script setup lang="ts">
import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/vue'
import { watch, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: [Object, Array],
    required: true
  },
  options: {
    type: Array as () => Array<{id: string|number, name: string}>,
    required: true
  },
  multiple: {
    type: Boolean,
    default: false
  },
  buttonClass: {
    type: String,
    default: 'relative w-full cursor-default rounded-lg bg-white py-2 pl-3 pr-10 text-left shadow-md focus:outline-none sm:text-sm'
  }
})
const emit = defineEmits(['update:modelValue'])
const localValue = ref(props.modelValue)
watch(() => props.modelValue, (val) => { localValue.value = val })
watch(localValue, (val) => { emit('update:modelValue', val) })
</script>
