<template>
  <AdminLayout>
    <div class="mx-2 sm:mx-4 py-4">
      <!-- Page Header -->
      <div class="mb-6 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Leave Management</h1>
          <p class="mt-2 text-gray-600 dark:text-gray-300">
            {{ canManageLeaves ? 'Upload and manage staff leave records from MOE AppSheet' : 'View your leave history and balance information' }}
          </p>
        </div>

        <!-- Navigation Links (only for admin users) -->
        <div v-if="canManageLeaves" class="flex space-x-3">
          <router-link
            to="/hr/leaves/history"
            class="px-3 py-2 text-sm rounded-md bg-green-200 text-green-900 border border-green-300 hover:bg-green-300 transition-colors font-medium"
          >
            View Synced Records
          </router-link>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div class="mb-4">
        <nav class="flex space-x-8" aria-label="Tabs">
          <button
            v-for="tab in availableTabs"
            :key="tab.id"
            @click="activeTab = tab.id as any"
            :class="[
              activeTab === tab.id
                ? 'border-green-500 text-green-600 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
        <!-- CSV Upload Tab -->
        <div v-if="activeTab === 'upload' && canManageLeaves" class="p-6">
          <CsvUploadAdmin @switch-tab="switchTab" />
        </div>

        <!-- Ready to Sync Tab (Previously Staged Records) -->
        <div v-else-if="activeTab === 'synced' && canManageLeaves" class="p-6">
          <StagedLeaveRecords />
        </div>

        <!-- Archived Records Tab -->
        <div v-else-if="activeTab === 'blocked' && canManageLeaves" class="p-6">
          <BlockedLeaveRecords />
        </div>

        <!-- Leave History Tab -->
        <div v-else-if="activeTab === 'history'" class="p-6">
          <LeaveHistoryView :staff-only="!canManageLeaves" />
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { useAuthStore } from '@/stores/authStore'
import CsvUploadAdmin from '@/components/hr/leaves/CsvUploadAdmin.vue'
import StagedLeaveRecords from '@/components/hr/leaves/StagedLeaveRecords.vue'
import BlockedLeaveRecords from '@/components/hr/leaves/BlockedLeaveRecords.vue'
import LeaveHistoryView from '@/components/hr/leaves/LeaveHistoryView.vue'
import { hasPrivilege } from '@/utils/roleHelpers'

// Stores
const authStore = useAuthStore()

const activeTab = ref<'upload' | 'synced' | 'blocked' | 'history'>('upload')

// Role-based tab visibility
const canManageLeaves = computed(() => {
  const userRole = authStore.currentUser?.role
  return hasPrivilege(userRole, 'STAFF_MANAGEMENT')
})

const availableTabs = computed(() => {
  if (canManageLeaves.value) {
    // Admin users see all management tabs + history
    return [
      { id: 'upload', name: 'CSV Upload & Review' },
      { id: 'synced', name: 'Ready to Sync' },
      { id: 'blocked', name: 'Archived Records' },
      { id: 'history', name: 'Leave History' }
    ]
  } else {
    // Staff users only see their leave history
    return [
      { id: 'history', name: 'My Leave History' }
    ]
  }
})

// Initialize appropriate tab based on role
onMounted(() => {
  if (!canManageLeaves.value) {
    activeTab.value = 'history'
  }
})

// Handle tab switching from child components
const switchTab = (tab: 'upload' | 'synced' | 'blocked' | 'history') => {
  activeTab.value = tab
}
</script>
