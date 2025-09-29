<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Developer Tools</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Development utilities and debugging tools for SchoolSync
      </p>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <button
        @click="$router.push('/tools')"
        class="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-colors"
      >
        <div class="flex items-center">
          <svg class="w-8 h-8 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
          </svg>
          <div>
            <h3 class="font-medium text-gray-900 dark:text-white">Development Dashboard</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Main development tools</p>
          </div>
        </div>
      </button>

      <button
        @click="$router.push('/tools/attendance-preview')"
        class="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-colors"
      >
        <div class="flex items-center">
          <svg class="w-8 h-8 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 012 2v6a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
          </svg>
          <div>
            <h3 class="font-medium text-gray-900 dark:text-white">Attendance Preview</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Test attendance components</p>
          </div>
        </div>
      </button>

      <button
        @click="$router.push('/tools/headless-ui-showcase')"
        class="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-left transition-colors"
      >
        <div class="flex items-center">
          <svg class="w-8 h-8 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
          </svg>
          <div>
            <h3 class="font-medium text-gray-900 dark:text-white">UI Showcase</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Component gallery</p>
          </div>
        </div>
      </button>
    </div>

    <!-- Development Environment -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Development Environment</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 class="text-sm font-medium text-gray-900 dark:text-white mb-2">Environment Info</h3>
          <div class="text-sm space-y-1">
            <div class="flex justify-between">
              <span class="text-gray-500 dark:text-gray-400">Mode:</span>
              <span class="text-gray-900 dark:text-white">{{ isDev ? 'Development' : 'Production' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500 dark:text-gray-400">Version:</span>
              <span class="text-gray-900 dark:text-white">{{ appVersion }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500 dark:text-gray-400">Build:</span>
              <span class="text-gray-900 dark:text-white">{{ buildTime }}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-medium text-gray-900 dark:text-white mb-2">Debug Options</h3>
          <div class="space-y-2">
            <label class="flex items-center">
              <input
                type="checkbox"
                v-model="debugMode"
                class="rounded border-gray-300 text-green-600 shadow-sm focus:border-green-500 focus:ring-green-500"
              />
              <span class="ml-2 text-sm text-gray-900 dark:text-white">Enable debug logging</span>
            </label>
            <label class="flex items-center">
              <input
                type="checkbox"
                v-model="mockData"
                class="rounded border-gray-300 text-green-600 shadow-sm focus:border-green-500 focus:ring-green-500"
              />
              <span class="ml-2 text-sm text-gray-900 dark:text-white">Use mock data</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- API Testing -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">API Testing</h2>

      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Firebase Connection</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Test connection to Firebase services</p>
          </div>
          <button
            @click="testFirebase"
            :disabled="testing"
            class="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          >
            {{ testing ? 'Testing...' : 'Test Connection' }}
          </button>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">IndexedDB Status</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Check local database status</p>
          </div>
          <button
            @click="testIndexedDB"
            class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Check Status
          </button>
        </div>
      </div>
    </div>

    <!-- Data Management -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Management</h2>

      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Clear All Caches</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Clear all local storage and caches</p>
          </div>
          <button
            @click="clearCaches"
            class="px-3 py-1 text-sm bg-yellow-600 text-white rounded hover:bg-yellow-700"
          >
            Clear Caches
          </button>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Reset to Defaults</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Reset all settings to default values</p>
          </div>
          <button
            @click="resetToDefaults"
            class="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
          >
            Reset Settings
          </button>
        </div>
      </div>
    </div>

    <!-- Export/Import -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Export/Import</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          @click="exportData"
          class="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-green-500 dark:hover:border-green-400 transition-colors"
        >
          <div class="text-center">
            <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <p class="text-sm font-medium text-gray-900 dark:text-white">Export Data</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Download development data</p>
          </div>
        </button>

        <button
          @click="importData"
          class="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-green-500 dark:hover:border-green-400 transition-colors"
        >
          <div class="text-center">
            <svg class="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
            </svg>
            <p class="text-sm font-medium text-gray-900 dark:text-white">Import Data</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Upload development data</p>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Development environment info
const isDev = computed(() => import.meta.env.DEV)
const appVersion = computed(() => '1.0.0-dev') // This could come from package.json
const buildTime = computed(() => new Date().toLocaleDateString())

// Debug options
const debugMode = ref(false)
const mockData = ref(false)
const testing = ref(false)

// Functions
const testFirebase = async () => {
  testing.value = true
  try {
    // Simulate API test
    await new Promise(resolve => setTimeout(resolve, 2000))
    console.log('Firebase connection test completed')
  } catch (error) {
    console.error('Firebase test failed:', error)
  } finally {
    testing.value = false
  }
}

const testIndexedDB = () => {
  console.log('IndexedDB status check')
  // Add actual IndexedDB status check logic
}

const clearCaches = () => {
  if (confirm('Are you sure you want to clear all caches? This action cannot be undone.')) {
    console.log('Clearing all caches...')
    // Add cache clearing logic
  }
}

const resetToDefaults = () => {
  if (confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
    console.log('Resetting to defaults...')
    // Add reset logic
  }
}

const exportData = () => {
  console.log('Exporting development data...')
  // Add export logic
}

const importData = () => {
  console.log('Importing development data...')
  // Add import logic
}
</script>
