<template>
  <AdminLayout>
    <div class="mx-2 sm:mx-4 py-4">
      <!-- Page Header -->
      <div class="mb-6 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Leave Management</h1>
          <p class="mt-2 text-gray-600 dark:text-gray-300">
            Upload and manage staff leave records from MOE AppSheet
          </p>
        </div>

        <!-- Navigation Links -->
        <div class="flex space-x-3">
          <router-link
            to="/hr/leaves/history"
            class="px-3 py-2 text-sm rounded-md bg-green-200 text-green-900 border border-green-300 hover:bg-green-300 transition-colors font-medium"
          >
            View Staged Records
          </router-link>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div class="mb-4">
        <nav class="flex space-x-8" aria-label="Tabs">
          <button
            @click="activeTab = 'upload'"
            :class="[
              activeTab === 'upload'
                ? 'border-green-500 text-green-600 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            CSV Upload & Review
          </button>
          <button
            @click="activeTab = 'history'"
            :class="[
              activeTab === 'history'
                ? 'border-green-500 text-green-600 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            Staged Records
          </button>
          <button
            @click="activeTab = 'synced'"
            :class="[
              activeTab === 'synced'
                ? 'border-green-500 text-green-600 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            Synced Records
          </button>
          <button
            @click="activeTab = 'blocked'"
            :class="[
              activeTab === 'blocked'
                ? 'border-green-500 text-green-600 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            Archived Records
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        <!-- CSV Upload Tab -->
        <div v-if="activeTab === 'upload'" class="p-6">
          <CsvUploadAdmin @switch-tab="switchTab" />
        </div>

        <!-- Leave History Tab -->
        <div v-else-if="activeTab === 'history'" class="p-6">
          <StagedLeaveRecords />
        </div>

        <!-- Synced Records Tab -->
        <div v-else-if="activeTab === 'synced'" class="p-6">
          <SyncedLeaveRecords />
        </div>

        <!-- Blocked Records Tab -->
        <div v-else-if="activeTab === 'blocked'" class="p-6">
          <BlockedLeaveRecords />
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import CsvUploadAdmin from '@/components/hr/leaves/CsvUploadAdmin.vue'
import StagedLeaveRecords from '@/components/hr/leaves/StagedLeaveRecords.vue'
import SyncedLeaveRecords from '@/components/hr/leaves/SyncedLeaveRecords.vue'
import BlockedLeaveRecords from '@/components/hr/leaves/BlockedLeaveRecords.vue'

const activeTab = ref<'upload' | 'history' | 'synced' | 'blocked'>('upload')

// Handle tab switching from child components
const switchTab = (tab: 'upload' | 'history' | 'synced' | 'blocked') => {
  activeTab.value = tab
}
</script>
