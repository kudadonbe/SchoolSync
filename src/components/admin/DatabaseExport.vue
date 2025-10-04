<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          Database Export
        </h3>
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Export all database collections for backup or migration purposes
        </p>
      </div>
      <div class="flex items-center space-x-2">
        <div class="w-2 h-2 rounded-full" :class="statusIndicatorClass"></div>
        <span class="text-sm font-medium" :class="statusTextClass">
          {{ statusText }}
        </span>
      </div>
    </div>

    <!-- Platform Info -->
    <div class="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-4 mb-6 border border-green-200 dark:border-green-800">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
            <ServerIcon class="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p class="text-sm font-medium text-gray-900 dark:text-white">
              {{ platformInfo.name }}
            </p>
            <p class="text-xs text-gray-600 dark:text-gray-400">
              Project: {{ platformInfo.project }}
            </p>
          </div>
        </div>
        <div class="text-right">
          <div class="flex items-center space-x-2">
            <CircleStackIcon class="h-4 w-4 text-gray-400" />
            <div>
              <p class="text-sm font-medium text-gray-900 dark:text-white">
                {{ SCHOOLSYNC_COLLECTIONS.length }}
              </p>
              <p class="text-xs text-gray-600 dark:text-gray-400">
                Collections
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Export Progress -->
    <div v-if="isExporting || isComplete" class="mb-6">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium text-gray-900 dark:text-white">
          Export Progress
        </span>
        <span class="text-sm text-gray-600 dark:text-gray-400">
          {{ progressPercentage }}%
        </span>
      </div>

      <!-- Progress Bar -->
      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
        <div
          class="bg-green-600 h-2 rounded-full transition-all duration-300 ease-out"
          :style="{ width: `${progressPercentage}%` }"
        ></div>
      </div>

      <!-- Current Collection -->
      <div v-if="isExporting && progress.currentCollection" class="text-sm text-gray-600 dark:text-gray-400">
        <div class="flex items-center justify-between">
          <span>
            Exporting: <span class="font-medium">{{ progress.currentCollection }}</span>
          </span>
          <span>
            {{ progress.currentCount }} documents
          </span>
        </div>
      </div>

      <!-- Completion Status -->
      <div v-if="isComplete && lastBackup" class="text-sm text-green-600 dark:text-green-400 font-medium">
        <div class="flex items-center space-x-2">
          <CheckIcon class="h-4 w-4" />
          <span>
            Export completed: {{ lastBackup.metadata.totalDocuments }} documents exported
          </span>
        </div>
      </div>
    </div>

    <!-- Error Display -->
    <div v-if="error" class="mb-6">
      <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div class="flex items-start">
          <ExclamationTriangleIcon class="h-5 w-5 text-red-400 mt-0.5 mr-3 flex-shrink-0" />
          <div class="flex-1">
            <h4 class="text-sm font-medium text-red-800 dark:text-red-400">
              Export Failed
            </h4>
            <p class="text-sm text-red-700 dark:text-red-300 mt-1">
              {{ error }}
            </p>
          </div>
          <button
            @click="clearError"
            class="text-red-400 hover:text-red-600 dark:hover:text-red-300 ml-3"
          >
            <XMarkIcon class="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <!-- Export Button -->
        <button
          @click="handleExport"
          :disabled="!canExport"
          class="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2 font-medium shadow-sm hover:shadow-md"
        >
          <ArrowDownTrayIcon v-if="!isExporting" class="h-4 w-4" />
          <ArrowPathIcon v-else class="h-4 w-4 animate-spin" />
          <span>{{ exportButtonText }}</span>
        </button>

        <!-- Collection Selector Button -->
        <button
          @click="showCollectionSelector = !showCollectionSelector"
          :disabled="isExporting"
          class="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2 font-medium shadow-sm hover:shadow-md"
        >
          <CircleStackIcon class="h-4 w-4" />
          <span class="hidden sm:inline">Select Collections</span>
          <span class="sm:hidden">Select</span>
          <span class="text-xs bg-blue-500 px-2 py-0.5 rounded-full ml-1">
            {{ selectedCollections.length }}
          </span>
        </button>

        <!-- Download Button -->
        <button
          v-if="lastBackup && !isExporting"
          @click="downloadBackup()"
          class="inline-flex items-center px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <DocumentArrowDownIcon class="h-4 w-4 mr-2" />
          <span class="hidden sm:inline">Download Again</span>
          <span class="sm:hidden">Download</span>
        </button>

        <!-- Reset Button -->
        <button
          v-if="(isComplete || error) && !isExporting"
          @click="reset"
          class="inline-flex items-center px-3 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow-md"
          title="Reset export state"
        >
          <ArrowPathIcon class="h-4 w-4" />
        </button>
      </div>

      <!-- File Info -->
      <div v-if="lastBackup && !isExporting" class="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 px-3 py-2 rounded-lg">
        <div class="flex items-center space-x-2">
          <DocumentArrowDownIcon class="h-4 w-4" />
          <span class="font-medium">{{ formatFileSize(lastBackup) }}</span>
          <span class="text-gray-400">•</span>
          <span>{{ formatTimestamp(lastBackup.metadata.timestamp) }}</span>
        </div>
      </div>
    </div>

    <!-- Collection Selector Modal -->
    <div v-if="showCollectionSelector" class="mt-6 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4">
      <div class="flex items-center justify-between mb-4">
        <h4 class="text-sm font-medium text-gray-900 dark:text-white">
          Select Collections to Export
        </h4>
        <div class="flex items-center space-x-2">
          <button
            @click="selectAllCollections"
            class="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
          >
            Select All
          </button>
          <span class="text-gray-400">|</span>
          <button
            @click="clearAllCollections"
            class="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium"
          >
            Clear All
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
        <label
          v-for="collection in SCHOOLSYNC_COLLECTIONS"
          :key="collection"
          class="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
        >
          <input
            type="checkbox"
            :value="collection"
            v-model="selectedCollections"
            class="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 dark:border-gray-600 rounded"
          />
          <div class="flex-1 min-w-0">
            <span class="text-sm font-medium text-gray-900 dark:text-white">
              {{ collection }}
            </span>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {{ getCollectionDescription(collection) }}
            </p>
          </div>
        </label>
      </div>

      <div class="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-600">
        <p class="text-sm text-gray-600 dark:text-gray-400">
          {{ selectedCollections.length }} of {{ SCHOOLSYNC_COLLECTIONS.length }} collections selected
        </p>
        <div class="flex items-center space-x-2">
          <button
            @click="showCollectionSelector = false"
            class="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            @click="exportSelectedCollections"
            :disabled="selectedCollections.length === 0 || isExporting"
            class="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Export Selected
          </button>
        </div>
      </div>
    </div>

    <!-- Collection Details (Expandable) -->
    <div class="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
      <button
        @click="showDetails = !showDetails"
        class="flex items-center justify-between w-full text-sm font-medium text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 transition-colors p-2 -m-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
      >
        <div class="flex items-center space-x-2">
          <CircleStackIcon class="h-4 w-4" />
          <span>Collection Details</span>
          <span class="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full text-gray-600 dark:text-gray-400">
            {{ SCHOOLSYNC_COLLECTIONS.length }}
          </span>
        </div>
        <ChevronDownIcon
          class="h-4 w-4 transition-transform duration-200"
          :class="{ 'rotate-180': showDetails }"
        />
      </button>

      <div v-if="showDetails" class="mt-4 space-y-2">
        <div
          v-for="collection in SCHOOLSYNC_COLLECTIONS"
          :key="collection"
          class="flex items-center justify-between py-3 px-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-100 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        >
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 rounded-full" :class="getCollectionStatusClass(collection)"></div>
            <span class="text-sm text-gray-900 dark:text-white font-medium">
              {{ collection }}
            </span>
          </div>
          <div class="flex items-center space-x-2">
            <span v-if="getCollectionStatus(collection) === 'completed'" class="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded-full font-medium">
              {{ getCollectionCount(collection) }} docs
            </span>
            <span v-else-if="getCollectionStatus(collection) === 'current'" class="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 px-2 py-1 rounded-full font-medium animate-pulse">
              Exporting...
            </span>
            <span v-else class="text-xs text-gray-500 dark:text-gray-400">
              Pending
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowDownTrayIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  ChevronDownIcon,
  CheckIcon,
  XMarkIcon,
  DocumentArrowDownIcon,
  ServerIcon,
  CircleStackIcon
} from '@heroicons/vue/24/outline'
import { useDataBackup } from '@/composables/useDataBackup'
import { SCHOOLSYNC_COLLECTIONS, type SchoolSyncCollection } from '@/utils/databaseBackup'
import { platformConfig, db } from '@/firebase'
import type { BackupFile } from '@/utils/databaseBackup'

// ===================================
// COMPOSABLE
// ===================================

const {
  isExporting,
  progress,
  error,
  lastBackup,
  progressPercentage,
  isComplete,
  canExport,
  exportDatabase,
  downloadBackup,
  clearError,
  reset
} = useDataBackup()

// ===================================
// LOCAL STATE
// ===================================

const showDetails = ref(false)
const showCollectionSelector = ref(false)
const selectedCollections = ref<string[]>([...SCHOOLSYNC_COLLECTIONS])

// ===================================
// METHODS
// ===================================

const handleExport = async () => {
  try {
    await exportDatabase()
  } catch (error) {
    console.error('[DatabaseExport] Export failed:', error)
    console.error('[DatabaseExport] Error details:', {
      message: (error as Error)?.message,
      code: (error as { code?: string })?.code,
      name: (error as Error)?.name
    })
  }
}

const selectAllCollections = () => {
  selectedCollections.value = [...SCHOOLSYNC_COLLECTIONS]
}

const clearAllCollections = () => {
  selectedCollections.value = []
}

const exportSelectedCollections = async () => {
  if (selectedCollections.value.length === 0) return

  try {
    showCollectionSelector.value = false

    // Import the exportCollections function
    const { exportCollections } = await import('@/utils/databaseBackup')

    const { data: backupData, result: exportResult } = await exportCollections(
      db,
      selectedCollections.value,
      () => {
        // Progress tracking will be handled by the composable
      }
    )

    if (!exportResult.success) {
      throw new Error(exportResult.error || 'Selected collections export failed')
    }

    // Create backup file
    const backupFile = {
      metadata: {
        platform: platformConfig.isKd ? 'kd' : platformConfig.isGs97 ? 'gs97' : 'legacy',
        timestamp: exportResult.timestamp,
        version: '1.0.0',
        totalDocuments: exportResult.totalDocuments,
        collections: selectedCollections.value,
        firebaseProject: platformConfig.isKd ? 'kd-schoolsync' :
                        platformConfig.isGs97 ? 'schoolsync-4277c' : 'legacy'
      },
      data: backupData
    }

    // Download backup
    const filename = `schoolsync-selected-export-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
    const blob = new Blob([JSON.stringify(backupFile, null, 2)], {
      type: 'application/json'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

  } catch (error) {
    console.error('[DatabaseExport] Selected collections export failed:', error)
  }
}

const getCollectionDescription = (collection: string): string => {
  const descriptions: Record<string, string> = {
    'user': 'User accounts and profiles',
    'staffList': 'Staff member information',
    'staffAttendanceLogs': 'Daily attendance records',
    'attendanceCorrectionLog': 'Attendance corrections',
    'leaveRecords': 'Leave applications and approvals',
    'userActivityLogs': 'System activity tracking'
  }
  return descriptions[collection] || 'Database collection'
}// ===================================
// COMPUTED PROPERTIES
// ===================================

const platformInfo = computed(() => {
  if (platformConfig.isKd) {
    return { name: 'KD Platform', project: 'kd-schoolsync' }
  } else if (platformConfig.isGs97) {
    return { name: 'GS97 - Makunudhoo School', project: 'schoolsync-4277c' }
  } else {
    return { name: 'Legacy Platform', project: 'legacy' }
  }
})

const statusText = computed(() => {
  if (isExporting.value) return 'Exporting...'
  if (isComplete.value) return 'Ready'
  if (error.value) return 'Error'
  return 'Ready'
})

const statusIndicatorClass = computed(() => {
  if (isExporting.value) return 'bg-yellow-400 animate-pulse'
  if (isComplete.value) return 'bg-green-400'
  if (error.value) return 'bg-red-400'
  return 'bg-gray-400'
})

const statusTextClass = computed(() => {
  if (isExporting.value) return 'text-yellow-600 dark:text-yellow-400'
  if (isComplete.value) return 'text-green-600 dark:text-green-400'
  if (error.value) return 'text-red-600 dark:text-red-400'
  return 'text-gray-600 dark:text-gray-400'
})

const exportButtonText = computed(() => {
  if (isExporting.value) return 'Exporting Database...'
  return 'Export Database'
})

// ===================================
// METHODS
// ===================================

function getCollectionStatus(collection: SchoolSyncCollection): 'pending' | 'current' | 'completed' {
  if (!isExporting.value && !isComplete.value) return 'pending'

  const completedIndex = SCHOOLSYNC_COLLECTIONS.indexOf(collection)
  if (completedIndex < progress.value.completedCollections) return 'completed'
  if (collection === progress.value.currentCollection) return 'current'
  return 'pending'
}

function getCollectionStatusClass(collection: SchoolSyncCollection): string {
  const status = getCollectionStatus(collection)
  switch (status) {
    case 'completed': return 'bg-green-400'
    case 'current': return 'bg-yellow-400 animate-pulse'
    default: return 'bg-gray-300 dark:bg-gray-600'
  }
}

function getCollectionCount(collection: SchoolSyncCollection): number {
  if (lastBackup.value && lastBackup.value.data[collection]) {
    return lastBackup.value.data[collection].length
  }
  return 0
}

function formatFileSize(backupFile: BackupFile): string {
  const bytes = new Blob([JSON.stringify(backupFile, null, 2)]).size
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  if (bytes === 0) return '0 Bytes'
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
}

function formatTimestamp(timestamp: string): string {
  return new Date(timestamp).toLocaleString()
}
</script>
