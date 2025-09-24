<template>
  <RadioGroup v-model="localValue">
    <slot name="label">
      <RadioGroupLabel :class="labelClass">Choose an option</RadioGroupLabel>
    </slot>
    <div :class="optionsClass">
      <slot name="options">
        <RadioGroupOption
          v-for="option in options as Array<{id: string|number, name: string}>"
          :key="option.id"
          :value="option"
          v-slot="{ checked }"
          as="template"
        >
          <div :class="[checked ? 'bg-indigo-600 text-white' : 'bg-white', 'relative rounded-lg px-5 py-4 cursor-pointer flex focus:outline-none', optionClass]">
            <div class="flex items-center justify-between w-full">
              <div class="flex items-center">
                <span class="block text-sm font-medium">{{ (option as {name: string}).name }}</span>
              </div>
              <div v-if="checked" class="shrink-0 text-white">
                <slot name="checked-icon">✓</slot>
              </div>
            </div>
          </div>
        </RadioGroupOption>
      </slot>
    </div>
  </RadioGroup>
</template>

<script setup lang="ts">
import { RadioGroup, RadioGroupLabel, RadioGroupOption } from '@headlessui/vue'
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
  labelClass: {
    type: String,
    default: 'block text-sm font-medium text-gray-700 mb-2'
  },
  optionsClass: {
    type: String,
    default: 'space-y-2'
  },
  optionClass: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:modelValue'])
const localValue = ref(props.modelValue)
watch(() => props.modelValue, (val) => { localValue.value = val })
watch(localValue, (val) => { emit('update:modelValue', val) })
</script>
