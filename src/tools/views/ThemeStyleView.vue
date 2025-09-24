<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <h1 class="text-2xl font-bold text-primary mb-6">Theme & Style Test View</h1>

    <!-- Buttons -->
    <section class="mb-8">
      <h2 class="text-lg font-semibold text-secondary mb-2">Buttons</h2>
      <div class="flex flex-wrap gap-4">
        <button class="px-4 py-2 rounded-md bg-primary text-white font-semibold hover:bg-primary-dark">Primary</button>
        <button class="px-4 py-2 rounded-md bg-secondary text-white font-semibold hover:bg-secondary-dark">Secondary</button>
        <button class="px-4 py-2 rounded-md bg-success text-white font-semibold hover:bg-success-dark">Success</button>
        <button class="px-4 py-2 rounded-md bg-warning text-white font-semibold hover:bg-warning-dark">Warning</button>
        <button class="px-4 py-2 rounded-md bg-error text-white font-semibold hover:bg-error-dark">Error</button>
        <button class="px-4 py-2 rounded-md bg-info text-white font-semibold hover:bg-info-dark">Info</button>
      </div>
    </section>

    <!-- Table -->
    <section class="mb-8">
      <h2 class="text-lg font-semibold text-secondary mb-2">Table</h2>
      <div class="overflow-x-auto rounded-lg shadow">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead class="bg-primary/10 dark:bg-primary-dark/20">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-primary uppercase">Name</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-primary uppercase">Role</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-primary uppercase">Status</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-primary uppercase">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
            <tr>
              <td class="px-4 py-3 text-gray-900 dark:text-gray-100">Jane Doe</td>
              <td class="px-4 py-3 text-gray-700 dark:text-gray-300">Admin</td>
              <td class="px-4 py-3">
                <span class="px-2 py-1 rounded bg-success/10 text-success font-medium">Active</span>
              </td>
              <td class="px-4 py-3">
                <button class="px-3 py-1 rounded bg-primary text-white text-xs font-semibold hover:bg-primary-dark">Edit</button>
              </td>
            </tr>
            <tr>
              <td class="px-4 py-3 text-gray-900 dark:text-gray-100">John Smith</td>
              <td class="px-4 py-3 text-gray-700 dark:text-gray-300">Teacher</td>
              <td class="px-4 py-3">
                <span class="px-2 py-1 rounded bg-warning/10 text-warning font-medium">Pending</span>
              </td>
              <td class="px-4 py-3">
                <button class="px-3 py-1 rounded bg-primary text-white text-xs font-semibold hover:bg-primary-dark">Edit</button>
              </td>
            </tr>
            <tr>
              <td class="px-4 py-3 text-gray-900 dark:text-gray-100">Alice Lee</td>
              <td class="px-4 py-3 text-gray-700 dark:text-gray-300">Student</td>
              <td class="px-4 py-3">
                <span class="px-2 py-1 rounded bg-error/10 text-error font-medium">Inactive</span>
              </td>
              <td class="px-4 py-3">
                <button class="px-3 py-1 rounded bg-primary text-white text-xs font-semibold hover:bg-primary-dark">Edit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Common UI Components -->
    <section class="mb-8">
      <h2 class="text-lg font-semibold text-secondary mb-2">Common UI Components</h2>
      <div class="flex flex-wrap gap-6 items-center">
        <input class="border border-gray-300 rounded px-3 py-2 focus:ring-primary focus:border-primary text-gray-900 dark:bg-gray-800 dark:text-gray-100" placeholder="Input field" />
        <select class="border border-gray-300 rounded px-3 py-2 focus:ring-primary focus:border-primary text-gray-900 dark:bg-gray-800 dark:text-gray-100">
          <option>Option 1</option>
          <option>Option 2</option>
        </select>
        <span class="px-2 py-1 rounded bg-info/10 text-info font-medium">Info Badge</span>
        <span class="px-2 py-1 rounded bg-success/10 text-success font-medium">Success Badge</span>
        <span class="px-2 py-1 rounded bg-warning/10 text-warning font-medium">Warning Badge</span>
        <span class="px-2 py-1 rounded bg-error/10 text-error font-medium">Error Badge</span>
      </div>
    </section>

    <!-- Theme Settings (for testing) -->
    <section>
      <h2 class="text-lg font-semibold text-secondary mb-2">Theme Settings (Test)</h2>
      <div class="flex gap-4 items-center">
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" class="form-checkbox" v-model="darkMode" @change="toggleDarkMode" />
          <span>Dark Mode</span>
        </label>
        <!-- Add more theme toggles here as needed -->
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
const darkMode = ref(false)

const toggleDarkMode = () => {
  if (darkMode.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

onMounted(() => {
  // Initialize dark mode from system or user preference if needed
})
</script>
