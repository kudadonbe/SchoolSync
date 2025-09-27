<template>
  <div class="w-full">
    <!-- Header Section -->
    <div class="mb-6 flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Archived Leave Records</h2>
        <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
          View and manage archived leave records
        </p>
      </div>
      <div class="flex items-center space-x-3">
        <button
          @click="() => refreshRecords(true)"
          :disabled="loading"
          class="px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 transition-colors font-medium disabled:opacity-50"
        >
          {{ loading ? 'Refreshing...' : 'Refresh' }}
        </button>
        <button
          v-if="selectedRecords.length > 0"
          @click="handleBulkUnblock"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Restore Selected ({{ selectedRecords.length }})
        </button>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600">
        <div class="flex items-center">
          <div class="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <svg class="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Archived</p>
            <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ totalRecords }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600">
        <div class="flex items-center">
          <div class="p-2 bg-orange-100 dark:bg-orange-800 rounded-lg">
            <svg class="w-6 h-6 text-orange-600 dark:text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</p>
            <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ monthlyCount }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600">
        <div class="flex items-center">
          <div class="p-2 bg-yellow-100 dark:bg-yellow-800 rounded-lg">
            <svg class="w-6 h-6 text-yellow-600 dark:text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Unique Staff</p>
            <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ uniqueStaffCount }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600">
        <div class="flex items-center">
          <div class="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Most Common</p>
            <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ mostCommonReason }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Search and Filters -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-4 mb-6">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex-1 min-w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by staff name, request ID, or archive reason..."
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div class="flex items-center space-x-3">
          <select
            v-model="dateFilter"
            class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="">All Dates</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <select
            v-model="adminFilter"
            class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="">All Admins</option>
            <option v-for="admin in uniqueAdmins" :key="admin" :value="admin">{{ admin }}</option>
          </select>
          <button
            @click="clearFilters"
            class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium"
          >
            Clear
          </button>
        </div>
      </div>
    </div>

    <!-- Blocked Records Table -->
    <div v-if="!loading">
      <RecordsTable
        :records="displayRecords"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total-records="filteredRecords.length"
        :actions="tableActions"
        :bulk-actions="bulkActions"
        title="Archived Leave Records"
        :show-select-column="true"
        :show-status="true"
        :show-reason="true"
        :show-status-summary="false"
        :show-bulk-actions="true"
        :page-size="pageSize"
        empty-state-message="No archived records found. Records will appear here when archived during upload review."
        @page-change="handlePageChange"
        @action-click="handleActionClick"
        @bulk-action="handleBulkAction"
        @selection-change="handleSelectionChange"
      />
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center py-12">
      <div class="text-green-600 dark:text-green-400">
        <svg class="animate-spin h-8 w-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
        Loading archived records...
      </div>
    </div>

    <!-- View/Edit Block Reason Modal -->
    <div
      v-if="viewingBlock"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="closeViewModal"
    >
      <div
        class="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-screen overflow-y-auto"
        @click.stop
      >
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-xl font-semibold text-gray-800 dark:text-white">
              {{ isEditingReason ? 'Edit Block Details' : 'View Block Details' }}
            </h3>
            <div class="flex items-center space-x-2">
              <button
                v-if="!isEditingReason"
                @click="startEditingReason"
                class="px-3 py-2 text-sm rounded-md bg-yellow-50 text-yellow-800 border border-yellow-100 hover:bg-yellow-100 transition-colors font-semibold"
              >
                Edit Reason
              </button>
              <button
                @click="closeViewModal"
                class="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Record Details -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Request ID</label>
              <div class="w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-lg text-gray-900 dark:text-white">
                {{ viewingBlock.record.RequestId }}
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Staff Name</label>
              <div class="w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-lg text-gray-900 dark:text-white">
                {{ viewingBlock.record.StaffName }}
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Leave Type</label>
              <div class="w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-lg text-gray-900 dark:text-white">
                {{ viewingBlock.record.LeaveType }}
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <div class="w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-lg text-gray-900 dark:text-white">
                {{ viewingBlock.record.Status }}
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
              <div class="w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-lg text-gray-900 dark:text-white">
                {{ viewingBlock.record.StartDate || 'Not set' }}
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
              <div class="w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-lg text-gray-900 dark:text-white">
                {{ viewingBlock.record.EndDate || 'Not set' }}
              </div>
            </div>
          </div>

          <!-- Block Information -->
          <div class="bg-red-50 dark:bg-red-900 rounded-lg p-4 mb-6">
            <h4 class="font-semibold text-red-800 dark:text-red-200 mb-3">Block Information</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-red-700 dark:text-red-300 mb-1">Blocked By</label>
                <div class="text-red-800 dark:text-red-200">{{ viewingBlock.blockedBy }}</div>
              </div>
              <div>
                <label class="block text-sm font-medium text-red-700 dark:text-red-300 mb-1">Blocked On</label>
                <div class="text-red-800 dark:text-red-200">{{ formatDate(viewingBlock.blockedOn) }}</div>
              </div>
            </div>
            <div class="mt-4">
              <label class="block text-sm font-medium text-red-700 dark:text-red-300 mb-1">Block Reason</label>
              <textarea
                v-if="isEditingReason"
                v-model="editingReason"
                rows="3"
                class="w-full px-3 py-2 border border-red-300 dark:border-red-600 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-red-800 dark:text-red-100"
              />
              <div v-else class="bg-white dark:bg-red-800 p-3 rounded border border-red-200 dark:border-red-700 text-red-800 dark:text-red-200">
                {{ viewingBlock.reason }}
              </div>
            </div>
          </div>

          <!-- Modal Actions -->
          <div class="flex justify-end space-x-3">
            <button
              v-if="isEditingReason"
              @click="cancelEditReason"
              class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-100 hover:bg-gray-100 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              v-if="isEditingReason"
              @click="saveEditReason"
              class="px-3 py-2 text-sm rounded-md bg-yellow-50 text-yellow-800 border border-yellow-100 hover:bg-yellow-100 transition-colors font-semibold"
            >
              Save Changes
            </button>
            <button
              v-if="!isEditingReason"
              @click="unblockRecord(viewingBlock)"
              class="px-3 py-2 text-sm rounded-md bg-blue-50 text-blue-800 border border-blue-100 hover:bg-blue-100 transition-colors font-semibold"
            >
              Restore Record
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useLeaveRecordsStore } from '@/stores/data/leaveRecords'
import RecordsTable from './RecordsTable.vue'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'

interface BlockedRecord {
  record: AppSheetLeaveRecord
  reason: string
  blockedBy: string
  blockedOn: string
  isPermanent: boolean
}

// Store
const leaveStore = useLeaveRecordsStore()

// State
const blockedRecords = ref<BlockedRecord[]>([])
const loading = ref(false)
const currentPage = ref(1)
const pageSize = 20
const searchQuery = ref('')
const dateFilter = ref('')
const adminFilter = ref('')
const selectedRecords = ref<number[]>([])
const viewingBlock = ref<BlockedRecord | null>(null)
const isEditingReason = ref(false)
const editingReason = ref('')

// Table configuration
const tableActions = [
  {
    label: 'View',
    class: 'bg-blue-50 text-blue-800 border border-blue-300 hover:bg-blue-100 font-medium',
    action: 'view',
    tooltip: 'View archive details'
  },
  {
    label: 'Restore',
    class: 'bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 font-medium',
    action: 'unblock',
    tooltip: 'Restore this record'
  }
]

const bulkActions = [
  {
    label: 'Restore Selected',
    class: 'bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 font-medium',
    action: 'bulk-unblock'
  }
]

// Computed properties
const displayRecords = computed(() => {
  return filteredRecords.value.map(blockedItem => ({
    ...blockedItem.record,
    // Add block information for display
    BlockReason: blockedItem.reason,
    BlockedBy: blockedItem.blockedBy,
    BlockedOn: blockedItem.blockedOn
  }))
})

const filteredRecords = computed(() => {
  let filtered = blockedRecords.value

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(blockedItem =>
      blockedItem.record.StaffName?.toLowerCase().includes(query) ||
      blockedItem.record.RequestId?.toLowerCase().includes(query) ||
      blockedItem.reason?.toLowerCase().includes(query)
    )
  }

  // Date filter
  if (dateFilter.value) {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    filtered = filtered.filter(blockedItem => {
      const blockDate = new Date(blockedItem.blockedOn)

      switch (dateFilter.value) {
        case 'today':
          return blockDate >= today
        case 'week':
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
          return blockDate >= weekAgo
        case 'month':
          const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
          return blockDate >= monthAgo
        default:
          return true
      }
    })
  }

  // Admin filter
  if (adminFilter.value) {
    filtered = filtered.filter(blockedItem => blockedItem.blockedBy === adminFilter.value)
  }

  return filtered
})

const totalPages = computed(() => Math.ceil(filteredRecords.value.length / pageSize))

const totalRecords = computed(() => blockedRecords.value.length)

const monthlyCount = computed(() => {
  const now = new Date()
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  return blockedRecords.value.filter(blockedItem => {
    const blockDate = new Date(blockedItem.blockedOn)
    return blockDate >= monthAgo
  }).length
})

const uniqueStaffCount = computed(() => {
  const uniqueStaff = new Set(blockedRecords.value.map(item => item.record.StaffName).filter(Boolean))
  return uniqueStaff.size
})

const uniqueAdmins = computed(() => {
  const admins = new Set(blockedRecords.value.map(item => item.blockedBy).filter(Boolean))
  return Array.from(admins).sort()
})

const mostCommonReason = computed(() => {
  const reasonCounts: Record<string, number> = {}

  blockedRecords.value.forEach(item => {
    const reason = item.reason || 'No reason'
    reasonCounts[reason] = (reasonCounts[reason] || 0) + 1
  })

  let maxCount = 0
  let commonReason = 'None'

  Object.entries(reasonCounts).forEach(([reason, count]) => {
    if (count > maxCount) {
      maxCount = count
      commonReason = reason.length > 15 ? reason.substring(0, 15) + '...' : reason
    }
  })

  return commonReason
})

// Methods
const loadBlockedRecords = async () => {
  // Use refreshRecords without force refresh for initial load
  await refreshRecords(false)
}

const refreshRecords = async (forceRefresh = false) => {
  loading.value = true
  try {
    if (forceRefresh) {
      console.log('Force refreshing archived records from Firebase')
    }

    // Load using the new store
    await leaveStore.loadArchivedLeaveRecords(forceRefresh)
    blockedRecords.value = leaveStore.archivedRecords

    console.log('Archived records loaded:', blockedRecords.value.length)
  } catch (err) {
    console.error('Failed to refresh archived records:', err)
    blockedRecords.value = []
  } finally {
    loading.value = false
  }
}

const clearFilters = () => {
  searchQuery.value = ''
  dateFilter.value = ''
  adminFilter.value = ''
  currentPage.value = 1
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}

const handleActionClick = (action: string, index: number) => {
  const blockedItem = filteredRecords.value[index]
  if (!blockedItem) return

  if (action === 'view') {
    viewBlockDetails(blockedItem)
  } else if (action === 'unblock') {
    unblockRecord(blockedItem)
  }
}

const handleBulkAction = (action: string) => {
  if (action === 'bulk-unblock') {
    handleBulkUnblock()
  }
}

const handleSelectionChange = (selectedIndexes: number[]) => {
  selectedRecords.value = selectedIndexes
}

const handleBulkUnblock = () => {
  if (selectedRecords.value.length === 0) return

  if (confirm(`Are you sure you want to restore ${selectedRecords.value.length} records? They will be available for future uploads.`)) {
    const recordsToUnblock = selectedRecords.value.map(index => filteredRecords.value[index]).filter(Boolean)
    unblockMultipleRecords(recordsToUnblock)
  }
}

const viewBlockDetails = (blockedItem: BlockedRecord) => {
  viewingBlock.value = blockedItem
  isEditingReason.value = false
}

const closeViewModal = () => {
  viewingBlock.value = null
  isEditingReason.value = false
  editingReason.value = ''
}

const startEditingReason = () => {
  if (viewingBlock.value) {
    editingReason.value = viewingBlock.value.reason
    isEditingReason.value = true
  }
}

const cancelEditReason = () => {
  isEditingReason.value = false
  editingReason.value = ''
}

const saveEditReason = () => {
  if (!viewingBlock.value || !editingReason.value.trim()) return

  try {
    // Update the reason in the blocked record
    const index = blockedRecords.value.findIndex(item =>
      item.record.RequestId === viewingBlock.value?.record.RequestId
    )

    if (index !== -1) {
      blockedRecords.value[index].reason = editingReason.value.trim()
      localStorage.setItem('blocked_leave_records', JSON.stringify(blockedRecords.value))

      // Update the viewing record
      viewingBlock.value.reason = editingReason.value.trim()

      isEditingReason.value = false
      alert('Block reason updated successfully!')
    }
  } catch (err) {
    console.error('Failed to update block reason:', err)
    alert('Failed to update block reason. Please try again.')
  }
}

const unblockRecord = async (blockedItem: BlockedRecord) => {
  if (!confirm(`Are you sure you want to restore this record? It will be moved back to staging.`)) {
    return
  }

  try {
    // Restore using the store
    await leaveStore.restoreArchivedRecord(blockedItem.record.RequestId)
    blockedRecords.value = leaveStore.archivedRecords

    closeViewModal()
    alert(`Record ${blockedItem.record.RequestId} has been restored successfully!`)
  } catch (err) {
    console.error('Failed to unblock record:', err)
    alert('Failed to unblock record. Please try again.')
  }
}

const unblockMultipleRecords = async (records: BlockedRecord[]) => {
  try {
    // Restore records using the store
    for (const record of records) {
      await leaveStore.restoreArchivedRecord(record.record.RequestId)
    }
    blockedRecords.value = leaveStore.archivedRecords

    selectedRecords.value = []
    alert(`${records.length} records restored successfully!`)
  } catch (err) {
    console.error('Failed to unblock records:', err)
    alert('Failed to unblock records. Please try again.')
  }
}

const formatDate = (dateStr: string): string => {
  try {
    return new Date(dateStr).toLocaleString()
  } catch {
    return dateStr
  }
}

// Initialize
onMounted(() => {
  loadBlockedRecords()
})
</script>
