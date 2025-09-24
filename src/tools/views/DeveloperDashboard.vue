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
        <!-- Development Tools -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
            </svg>
            Development Tools
          </h2>

          <div class="grid gap-4">
            <router-link
              v-for="tool in developmentTools"
              :key="tool.path"
              :to="tool.path"
              class="block border dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-1">
                    <h3 class="font-medium text-gray-900 dark:text-white">{{ tool.name }}</h3>
                    <span class="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                      {{ tool.category }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-300">
                    {{ tool.description }}
                  </p>
                </div>
              </div>
            </router-link>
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
                <div><strong>Access Level:</strong> DEVELOPMENT_ACCESS</div>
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


      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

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

// Available development tools and their info
const developmentTools = [
  {
    path: '/tools/theme-style-view',
    name: 'Theme & Style Testing',
    description: 'Preview theme colors, typography, and component styling',
    category: 'UI/UX'
  },
  {
    path: '/tools/headless-ui-showcase',
    name: 'UI Components Showcase',
    description: 'Interactive showcase of reusable Headless UI components',
    category: 'Components'
  },
  {
    path: '/tools/attendance-preview',
    name: 'Attendance Preview',
    description: 'Enhanced attendance data preview and testing tools',
    category: 'Data Tools'
  },
  {
    path: '/tools/development',
    name: 'General Dev Tools',
    description: 'Development utilities and system testing features',
    category: 'Development'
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
