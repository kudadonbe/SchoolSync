<template>
  <div class="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
        Developer Settings
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Development tools and database utilities for SchoolSync administrators
      </p>
    </div>

    <!-- Navigation Tabs -->
    <div class="border-b border-gray-200 dark:border-gray-700 mb-8">
      <nav class="-mb-px flex space-x-8" aria-label="Settings sections">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'py-2 px-1 border-b-2 font-medium text-sm transition-colors',
            activeTab === tab.id
              ? 'border-green-500 text-green-600 dark:text-green-400'
              : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300'
          ]"
        >
          <component :is="tab.icon" class="h-4 w-4 mr-2 inline" />
          {{ tab.name }}
        </button>
      </nav>
    </div>

    <!-- Tab Content -->
    <div class="space-y-8">
      <!-- Database Tab -->
      <div v-if="activeTab === 'database'">
        <div class="mb-6">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Database Management
          </h2>
          <p class="text-gray-600 dark:text-gray-400">
            Export database collections for backup, migration, or development purposes.
          </p>
        </div>

        <DatabaseExport />
      </div>

      <!-- Platform Tab -->
      <div v-if="activeTab === 'platform'" class="space-y-6">
        <div class="mb-6">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Platform Information
          </h2>
          <p class="text-gray-600 dark:text-gray-400">
            Current platform configuration and build details.
          </p>
        </div>

        <!-- Platform Config Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Platform Configuration
          </h3>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Platform</dt>
              <dd class="text-sm text-gray-900 dark:text-white font-mono">
                {{ platformInfo.platform }}
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Project ID</dt>
              <dd class="text-sm text-gray-900 dark:text-white font-mono">
                {{ platformInfo.projectId }}
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Build Environment</dt>
              <dd class="text-sm text-gray-900 dark:text-white font-mono">
                {{ buildEnvironment }}
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Firebase Region</dt>
              <dd class="text-sm text-gray-900 dark:text-white font-mono">
                {{ platformInfo.storageBucket?.replace('.appspot.com', '') || 'Unknown' }}
              </dd>
            </div>
          </dl>
        </div>

        <!-- Environment Variables Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Environment Status
          </h3>

          <div class="space-y-3">
            <div v-for="envVar in environmentStatus" :key="envVar.name" class="flex items-center justify-between">
              <span class="text-sm font-medium text-gray-900 dark:text-white">
                {{ envVar.name }}
              </span>
              <div class="flex items-center space-x-2">
                <div class="w-2 h-2 rounded-full" :class="envVar.status ? 'bg-green-400' : 'bg-red-400'"></div>
                <span class="text-sm" :class="envVar.status ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
                  {{ envVar.status ? 'Configured' : 'Missing' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- System Tab -->
      <div v-if="activeTab === 'system'" class="space-y-6">
        <div class="mb-6">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            System Information
          </h2>
          <p class="text-gray-600 dark:text-gray-400">
            Application version, build details, and runtime information.
          </p>
        </div>

        <!-- System Info Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Application Details
          </h3>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Framework</dt>
              <dd class="text-sm text-gray-900 dark:text-white">Vue 3 + TypeScript</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Build Tool</dt>
              <dd class="text-sm text-gray-900 dark:text-white">Vite</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">State Management</dt>
              <dd class="text-sm text-gray-900 dark:text-white">Pinia</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">UI Framework</dt>
              <dd class="text-sm text-gray-900 dark:text-white">Tailwind CSS</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Backend</dt>
              <dd class="text-sm text-gray-900 dark:text-white">Firebase</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">Offline Storage</dt>
              <dd class="text-sm text-gray-900 dark:text-white">IndexedDB</dd>
            </div>
          </dl>
        </div>

        <!-- Links Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Developer Resources
          </h3>

          <div class="space-y-3">
            <a
              href="/tools"
              class="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 text-sm font-medium"
            >
              <CodeBracketIcon class="h-4 w-4 mr-2" />
              Developer Tools
            </a>
            <br>
            <a
              href="https://github.com/yourusername/schoolsync"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 text-sm font-medium"
            >
              <LinkIcon class="h-4 w-4 mr-2" />
              GitHub Repository
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  CircleStackIcon,
  ServerIcon,
  InformationCircleIcon,
  CodeBracketIcon,
  LinkIcon
} from '@heroicons/vue/24/outline'
import DatabaseExport from '@/components/admin/DatabaseExport.vue'
import { platformConfig } from '@/firebase'

// ===================================
// LOCAL STATE
// ===================================

const activeTab = ref('database')

// ===================================
// COMPUTED PROPERTIES
// ===================================

const tabs = computed(() => [
  {
    id: 'database',
    name: 'Database',
    icon: CircleStackIcon
  },
  {
    id: 'platform',
    name: 'Platform',
    icon: ServerIcon
  },
  {
    id: 'system',
    name: 'System',
    icon: InformationCircleIcon
  }
])

const platformInfo = computed(() => {
  let projectId = 'Unknown'
  let storageBucket = 'Unknown'

  if (platformConfig.isKd) {
    projectId = import.meta.env.VITE_KD_FIREBASE_PROJECT_ID || 'kd-schoolsync'
    storageBucket = import.meta.env.VITE_KD_FIREBASE_STORAGE_BUCKET || 'kd-schoolsync.appspot.com'
  } else if (platformConfig.isGs97) {
    projectId = import.meta.env.VITE_GS97_FIREBASE_PROJECT_ID || 'schoolsync-4277c'
    storageBucket = import.meta.env.VITE_GS97_FIREBASE_STORAGE_BUCKET || 'schoolsync-4277c.appspot.com'
  } else {
    projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || 'legacy'
    storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'legacy.appspot.com'
  }

  return {
    platform: platformConfig.isKd ? 'KD Platform' : platformConfig.isGs97 ? 'GS97 - Makunudhoo' : 'Legacy',
    projectId,
    storageBucket
  }
})

const buildEnvironment = computed(() => {
  return import.meta.env.MODE || 'development'
})

const environmentStatus = computed(() => {
  const envVars = []

  if (platformConfig.isKd) {
    envVars.push(
      { name: 'VITE_KD_FIREBASE_API_KEY', status: !!import.meta.env.VITE_KD_FIREBASE_API_KEY },
      { name: 'VITE_KD_FIREBASE_PROJECT_ID', status: !!import.meta.env.VITE_KD_FIREBASE_PROJECT_ID },
      { name: 'VITE_KD_FIREBASE_STORAGE_BUCKET', status: !!import.meta.env.VITE_KD_FIREBASE_STORAGE_BUCKET }
    )
  } else if (platformConfig.isGs97) {
    envVars.push(
      { name: 'VITE_GS97_FIREBASE_API_KEY', status: !!import.meta.env.VITE_GS97_FIREBASE_API_KEY },
      { name: 'VITE_GS97_FIREBASE_PROJECT_ID', status: !!import.meta.env.VITE_GS97_FIREBASE_PROJECT_ID },
      { name: 'VITE_GS97_FIREBASE_STORAGE_BUCKET', status: !!import.meta.env.VITE_GS97_FIREBASE_STORAGE_BUCKET }
    )
  }

  envVars.push(
    { name: 'VITE_BUILD_PLATFORM', status: !!import.meta.env.VITE_BUILD_PLATFORM }
  )

  return envVars
})
</script>
