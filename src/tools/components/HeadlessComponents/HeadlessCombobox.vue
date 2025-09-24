<template>
  <Combobox v-model="localValue">
    <div class="relative mt-1">
      <div class="relative w-full cursor-default overflow-hidden rounded-lg bg-white text-left shadow-md focus:outline-none sm:text-sm">
        <ComboboxInput
          :class="inputClass"
          :display-value="(item: unknown) => displayValue(item)"
          @input="onInput"
        />
        <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
          <slot name="button-icon">⌄</slot>
        </ComboboxButton>
      </div>
      <transition
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <ComboboxOptions class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-10">
          <slot name="options">
            <ComboboxOption
              v-for="option in options as Array<{id: string|number, name: string}>"
              :key="option.id"
              :value="option"
              v-slot="{ active, selected }"
              as="template"
            >
              <li :class="[active ? 'bg-indigo-600 text-white' : 'text-gray-900', 'relative cursor-default select-none py-2 pl-10 pr-4']">
                <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">{{ (option as {name: string}).name }}</span>
                <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3 text-indigo-600">
                  <slot name="selected-icon">✓</slot>
                </span>
              </li>
            </ComboboxOption>
          </slot>
        </ComboboxOptions>
      </transition>
    </div>
  </Combobox>
</template>

<script setup lang="ts">
import { Combobox, ComboboxInput, ComboboxButton, ComboboxOptions, ComboboxOption } from '@headlessui/vue'
import { watch, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: [Object, String, Number],
    required: true
  },
  options: {
    type: Array as () => Array<{id: string|number, name: string}>,
    required: true
  },
  inputClass: {
    type: String,
    default: 'w-full border-none py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 focus:ring-0'
  },
  displayValue: {
    type: Function as unknown as () => (item: unknown) => string,
    default: (item: unknown) => {
      if (typeof item === 'object' && item && 'name' in item && typeof (item as Record<string, unknown>).name === 'string') {
        return (item as {name: string}).name
      }
      return ''
    }
  }
})
const emit = defineEmits(['update:modelValue'])
const localValue = ref(props.modelValue)
watch(() => props.modelValue, (val) => { localValue.value = val })
watch(localValue, (val) => { emit('update:modelValue', val) })
function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>
