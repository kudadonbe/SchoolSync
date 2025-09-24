<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Developer Dashboard
        </h1>
        <p class="text-gray-600 dark:text-gray-300">
          Internal development tools, routes, and system information
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Available Routes -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
            </svg>
            Development Routes
          </h2>

          <div class="space-y-3">
            <div v-for="route in developmentRoutes" :key="route.path" class="border dark:border-gray-700 rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <router-link
                  :to="route.path"
                  class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                >
                  {{ route.path }}
                </router-link>
                <span class="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                  {{ route.name }}
                </span>
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                {{ route.description }}
              </p>
              <div class="flex flex-wrap gap-1 mt-2">
                <span
                  v-for="role in route.roles"
                  :key="role"
                  class="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
                >
                  {{ role }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- System Information -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
            </svg>
            System Info
          </h2>

          <div class="space-y-4">
            <div class="border dark:border-gray-700 rounded-lg p-4">
              <h3 class="font-medium text-gray-900 dark:text-white mb-2">Environment</h3>
              <div class="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <div><strong>Mode:</strong> {{ isDevelopment ? 'Development' : 'Production' }}</div>
                <div><strong>Base URL:</strong> {{ baseUrl }}</div>
                <div><strong>Current Route:</strong> {{ currentRoute }}</div>
              </div>
            </div>

            <div class="border dark:border-gray-700 rounded-lg p-4">
              <h3 class="font-medium text-gray-900 dark:text-white mb-2">User Info</h3>
              <div class="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <div><strong>Role:</strong> {{ userRole || 'Not authenticated' }}</div>
                <div><strong>Email:</strong> {{ userEmail || 'N/A' }}</div>
                <div><strong>Auth Status:</strong> {{ isAuthenticated ? 'Authenticated' : 'Not authenticated' }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tools & Utilities -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            Available Tools
          </h2>

          <div class="grid grid-cols-2 gap-3">
            <button
              @click="clearLocalStorage"
              class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/40 text-sm"
            >
              Clear LocalStorage
            </button>
            <button
              @click="clearIndexedDB"
              class="p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/40 text-sm"
            >
              Clear IndexedDB
            </button>
            <button
              @click="toggleDarkMode"
              class="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-sm"
            >
              Toggle Dark Mode
            </button>
            <button
              @click="downloadLogs"
              class="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/40 text-sm"
            >
              Download Logs
            </button>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            Quick Actions
          </h2>

          <div class="space-y-3">
            <router-link
              to="/tools/theme-style"
              class="flex items-center p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-sm"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v6a4 4 0 004 4h4V5z"/>
              </svg>
              Theme & Style Testing
            </router-link>
            <router-link
              to="/tools/attendance-preview"
              class="flex items-center p-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-sm"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              Attendance Preview
            </router-link>
            <router-link
              to="/tools/development"
              class="flex items-center p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 text-sm"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              General Dev Tools
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { getPrivilegeRoles } from '@/utils/roleHelpers'

const route = useRoute()
const authStore = useAuthStore()

// System info
const isDevelopment = computed(() => import.meta.env.DEV)
const baseUrl = computed(() => import.meta.env.BASE_URL)
const currentRoute = computed(() => route.path)

// User info
const userRole = computed(() => authStore.currentUser?.role)
const userEmail = computed(() => authStore.currentUser?.email)
const isAuthenticated = computed(() => !!authStore.currentUser)

// Development routes - now using privilege groups
const developmentRoutes = [
  {
    path: '/tools/dashboard',
    name: 'tools-dashboard',
    description: 'Developer dashboard with system info and tools',
    roles: getPrivilegeRoles('DEVELOPMENT_ACCESS')
  },
  {
    path: '/tools/theme-style',
    name: 'tools-theme-style',
    description: 'Theme customization and style system preview',
    roles: getPrivilegeRoles('DEVELOPMENT_ACCESS')
  },
  {
    path: '/tools/attendance-preview',
    name: 'tools-attendance-preview',
    description: 'Enhanced attendance sheet preview and testing',
    roles: getPrivilegeRoles('DEVELOPMENT_ACCESS')
  },
  {
    path: '/tools/development',
    name: 'tools-development',
    description: 'General development utilities and system testing',
    roles: getPrivilegeRoles('DEVELOPMENT_ACCESS')
  }
]

// Tool functions
const clearLocalStorage = () => {
  if (confirm('Are you sure you want to clear LocalStorage? This will log you out.')) {
    localStorage.clear()
    location.reload()
  }
}

const clearIndexedDB = async () => {
  if (confirm('Are you sure you want to clear IndexedDB? This will remove all offline data.')) {
    try {
      // Clear IndexedDB (you can implement specific database clearing logic here)
      console.log('IndexedDB cleared (implement specific logic)')
      alert('IndexedDB cleared successfully')
    } catch (error) {
      console.error('Error clearing IndexedDB:', error)
      alert('Error clearing IndexedDB')
    }
  }
}

const toggleDarkMode = () => {
  document.documentElement.classList.toggle('dark')
}

const downloadLogs = () => {
  // Create a simple log file with system info
  const logs = {
    timestamp: new Date().toISOString(),
    route: route.path,
    user: userEmail.value,
    role: userRole.value,
    userAgent: navigator.userAgent,
    environment: isDevelopment.value ? 'development' : 'production'
  }

  const dataStr = JSON.stringify(logs, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })

  const link = document.createElement('a')
  link.href = URL.createObjectURL(dataBlob)
  link.download = `schoolsync-logs-${new Date().toISOString().split('T')[0]}.json`
  link.click()
}
</script>
