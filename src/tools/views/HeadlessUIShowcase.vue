<template>
  <div class="space-y-8 p-8">
    <h1 class="text-3xl font-bold mb-6">Headless UI Custom Components Showcase</h1>

    <!-- Menu -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Menu (Dropdown)</h2>
      <HeadlessMenu>
        <template #button>Open Menu</template>
        <template #items>
          <button class="block w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
          <button class="block w-full text-left px-4 py-2 hover:bg-gray-100">Settings</button>
          <button class="block w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
        </template>
      </HeadlessMenu>
    </section>

    <!-- Listbox -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Listbox (Select)</h2>
      <HeadlessListbox v-model="selectedPerson" :options="people" />
    </section>

    <!-- Combobox -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Combobox (Autocomplete)</h2>
      <HeadlessCombobox v-model="selectedPerson" :options="people" />
    </section>

    <!-- Switch -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Switch (Toggle)</h2>
      <HeadlessSwitch v-model="switchOn">Enable feature</HeadlessSwitch>
    </section>

    <!-- Disclosure -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Disclosure</h2>
      <HeadlessDisclosure>
        <template #button>Show Details</template>
        <template #default>
          <div class="p-2">Here are some details inside the disclosure panel.</div>
        </template>
      </HeadlessDisclosure>
    </section>

    <!-- Dialog -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Dialog (Modal)</h2>
      <button class="px-4 py-2 bg-indigo-600 text-white rounded" @click="showDialog = true">Open Dialog</button>
      <HeadlessDialog :show="showDialog" :onClose="val => showDialog = false">
        <template #title>Dialog Title</template>
        <template #default>
          <div>This is a modal dialog content.</div>
        </template>
        <template #actions>
          <button class="mt-4 px-4 py-2 bg-gray-200 rounded" @click="showDialog = false">Close</button>
        </template>
      </HeadlessDialog>
    </section>

    <!-- Popover -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Popover</h2>
      <HeadlessPopover>
        <template #button>Open Popover</template>
        <template #default>
          <div class="p-2">Popover content goes here.</div>
        </template>
      </HeadlessPopover>
    </section>

    <!-- Radio Group -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Radio Group</h2>
      <HeadlessRadioGroup v-model="selectedPerson" :options="people" />
    </section>

    <!-- Tabs -->
    <section>
      <h2 class="text-xl font-semibold mb-2">Tabs</h2>
      <HeadlessTabs v-model="selectedTab" :tabs="tabs" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import HeadlessMenu from '../components/HeadlessComponents/HeadlessMenu.vue'
import HeadlessListbox from '../components/HeadlessComponents/HeadlessListbox.vue'
import HeadlessCombobox from '../components/HeadlessComponents/HeadlessCombobox.vue'
import HeadlessSwitch from '../components/HeadlessComponents/HeadlessSwitch.vue'
import HeadlessDisclosure from '../components/HeadlessComponents/HeadlessDisclosure.vue'
import HeadlessDialog from '../components/HeadlessComponents/HeadlessDialog.vue'
import HeadlessPopover from '../components/HeadlessComponents/HeadlessPopover.vue'
import HeadlessRadioGroup from '../components/HeadlessComponents/HeadlessRadioGroup.vue'
import HeadlessTabs from '../components/HeadlessComponents/HeadlessTabs.vue'

const people = [
  { id: 1, name: 'Wade Cooper' },
  { id: 2, name: 'Arlene Mccoy' },
  { id: 3, name: 'Devon Webb' },
  { id: 4, name: 'Tom Cook' },
  { id: 5, name: 'Tanya Fox' },
]
const tabs = [
  { id: 1, name: 'Tab One' },
  { id: 2, name: 'Tab Two' },
  { id: 3, name: 'Tab Three' },
]
const selectedPerson = ref(people[0])
const selectedTab = ref(tabs[0])
const switchOn = ref(false)
const showDialog = ref(false)
</script>
