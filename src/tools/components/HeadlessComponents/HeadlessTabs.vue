<template>
  <TabGroup v-model="localValue" as="div">
    <slot name="list">
      <TabList :class="listClass" as="div">
        <Tab
          v-for="tab in tabs as Array<{id: string|number, name: string}>"
          :key="tab.id"
          v-slot="{ selected }"
          as="template"
        >
          <button :class="[selected ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500', 'px-4 py-2 focus:outline-none', tabClass]">
            {{ (tab as {name: string}).name }}
          </button>
        </Tab>
      </TabList>
    </slot>
    <slot name="panels">
      <TabPanels :class="panelsClass" as="div">
        <TabPanel
          v-for="tab in tabs as Array<{id: string|number, name: string}>"
          :key="tab.id"
          as="template"
        >
          <div :class="panelClass">
            <slot :name="`panel-${tab.id}`">Panel for {{ (tab as {name: string}).name }}</slot>
          </div>
        </TabPanel>
      </TabPanels>
    </slot>
  </TabGroup>
</template>

<script setup lang="ts">
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'
import { watch, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: [Object, String, Number],
    required: true
  },
  tabs: {
    type: Array as () => Array<{id: string|number, name: string}>,
    required: true
  },
  listClass: {
    type: String,
    default: 'flex border-b border-gray-200 mb-4'
  },
  tabClass: {
    type: String,
    default: ''
  },
  panelsClass: {
    type: String,
    default: ''
  },
  panelClass: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:modelValue'])
const localValue = ref(props.modelValue)
watch(() => props.modelValue, (val) => { localValue.value = val })
watch(localValue, (val) => { emit('update:modelValue', val) })
</script>
