<template>
  <div class="w-full">
    <!-- Header Section -->
    <div class="mb-6 flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Synced Leave Records</h2>
        <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
          View and manage finalized leave records that have been synced to the backend
        </p>
      </div>
      <div class="flex items-center space-x-3">
        <button
          @click="refreshRecords"
          :disabled="loading"
          class="px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 transition-colors font-medium disabled:opacity-50"
        >
          {{ loading ? 'Refreshing...' : 'Refresh' }}
        </button>
        <button
          v-if="selectedRecords.length > 0"
          @click="handleBulkUnSync"
          class="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
        >
          Un-Sync Selected ({{ selectedRecords.length }})
        </button>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600">
        <div class="flex items-center">
          <div class="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
            <svg class="w-6 h-6 text-green-600 dark:text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Synced</p>
            <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ totalRecords }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600">
        <div class="flex items-center">
          <div class="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
            <svg class="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <div class="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg">
            <svg class="w-6 h-6 text-purple-600 dark:text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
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
          <div class="p-2 bg-orange-100 dark:bg-orange-800 rounded-lg">
            <svg class="w-6 h-6 text-orange-600 dark:text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Duration</p>
            <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ averageDuration }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-4 mb-6">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex-1 min-w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by staff name, request ID, or reason..."
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div class="flex items-center space-x-3">
          <select
            v-model="statusFilter"
            class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="">All Statuses</option>
            <option value="Complete">Complete</option>
            <option value="Pending">Pending</option>
            <option value="Reject">Rejected</option>
            <option value="Approved">Approved</option>
          </select>
          <select
            v-model="leaveTypeFilter"
            class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="">All Leave Types</option>
            <option value="Annual Leave">Annual Leave</option>
            <option value="Family Leave">Family Leave</option>
            <option value="Salaam">Sick Leave</option>
            <option value="Salaam w/ MC">Sick Leave (MC)</option>
            <option value="Maternity Leave">Maternity Leave</option>
            <option value="Paternity Leave">Paternity Leave</option>
            <option value="Hajj">Hajj Leave</option>
            <option value="Umra">Umra Leave</option>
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

    <!-- Records Table -->
    <div v-if="!loading">
      <RecordsTable
        :records="paginatedRecords"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total-records="filteredRecords.length"
        :actions="tableActions"
        :bulk-actions="bulkActions"
        title="Synced Leave Records"
        :show-select-column="true"
        :show-status="true"
        :show-reason="true"
        :show-status-summary="true"
        :show-bulk-actions="true"
        :page-size="pageSize"
        empty-state-message="No synced records found. Records will appear here after they are synced from staging."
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
        Loading synced records...
      </div>
    </div>

    <!-- View/Edit Modal -->
    <div
      v-if="viewingRecord"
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
              {{ isEditing ? 'Edit Record' : 'View Record' }}
            </h3>
            <div class="flex items-center space-x-2">
              <button
                v-if="!isEditing"
                @click="startEditing"
                class="px-3 py-2 text-sm rounded-md bg-yellow-50 text-yellow-800 border border-yellow-100 hover:bg-yellow-100 transition-colors font-semibold"
              >
                Edit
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
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Request ID <span class="text-xs text-gray-500">(Read-only)</span>
              </label>
              <input
                v-model="viewingRecord.RequestId"
                readonly
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 cursor-not-allowed dark:text-white"
                title="Request ID cannot be modified"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Staff Name</label>
              <input
                v-model="viewingRecord.StaffName"
                :readonly="!isEditing"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                :class="{ 'bg-gray-100 dark:bg-gray-600': !isEditing }"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Leave Type</label>
              <select
                v-if="isEditing"
                v-model="viewingRecord.LeaveType"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="Annual Leave">Annual Leave</option>
                <option value="Family Leave">Family Leave</option>
                <option value="Salaam">Sick Leave</option>
                <option value="Salaam w/ MC">Sick Leave (MC)</option>
                <option value="Maternity Leave">Maternity Leave</option>
                <option value="Paternity Leave">Paternity Leave</option>
                <option value="Hajj">Hajj Leave</option>
                <option value="Umra">Umra Leave</option>
              </select>
              <input
                v-else
                :value="viewingRecord.LeaveType"
                readonly
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <input
                :value="viewingRecord.Status"
                readonly
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
              <input
                v-model="viewingRecord.StartDate"
                :readonly="!isEditing"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                :class="{ 'bg-gray-100 dark:bg-gray-600': !isEditing }"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
              <input
                v-model="viewingRecord.EndDate"
                :readonly="!isEditing"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                :class="{ 'bg-gray-100 dark:bg-gray-600': !isEditing }"
              />
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
              <textarea
                v-model="viewingRecord.Reason"
                :readonly="!isEditing"
                rows="3"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                :class="{ 'bg-gray-100 dark:bg-gray-600': !isEditing }"
              />
            </div>
          </div>

          <!-- Modal Actions -->
          <div class="mt-6 flex justify-end space-x-3">
            <button
              v-if="isEditing"
              @click="cancelEdit"
              class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-100 hover:bg-gray-100 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              v-if="isEditing"
              @click="saveEdit"
              class="px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-100 hover:bg-green-100 transition-colors font-semibold"
            >
              Save Changes
            </button>
            <button
              v-if="!isEditing"
              @click="unSyncRecord(viewingRecord)"
              class="px-3 py-2 text-sm rounded-md bg-red-50 text-red-800 border border-red-100 hover:bg-red-100 transition-colors font-semibold"
            >
              Un-Sync Record
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import RecordsTable from './RecordsTable.vue'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'

// State
const syncedRecords = ref<AppSheetLeaveRecord[]>([])
const loading = ref(false)
const currentPage = ref(1)
const pageSize = 20
const searchQuery = ref('')
const statusFilter = ref('')
const leaveTypeFilter = ref('')
const selectedRecords = ref<number[]>([])
const viewingRecord = ref<AppSheetLeaveRecord | null>(null)
const originalRecord = ref<AppSheetLeaveRecord | null>(null)
const isEditing = ref(false)

// Table configuration
const tableActions = [
  {
    label: 'View',
    class: 'bg-blue-50 text-blue-800 border border-blue-300 hover:bg-blue-100 font-medium',
    action: 'view',
    tooltip: 'View record details'
  },
  {
    label: 'Un-Sync',
    class: 'bg-yellow-50 text-yellow-800 border border-yellow-300 hover:bg-yellow-100 font-medium',
    action: 'unsync',
    tooltip: 'Move back to staging'
  }
]

const bulkActions = [
  {
    label: 'Un-Sync Selected',
    class: 'bg-yellow-50 text-yellow-800 border border-yellow-300 hover:bg-yellow-100 font-medium',
    action: 'bulk-unsync'
  }
]

// Computed properties
const filteredRecords = computed(() => {
  let filtered = syncedRecords.value

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(record =>
      record.StaffName?.toLowerCase().includes(query) ||
      record.RequestId?.toLowerCase().includes(query) ||
      record.Reason?.toLowerCase().includes(query)
    )
  }

  // Status filter
  if (statusFilter.value) {
    filtered = filtered.filter(record => record.Status === statusFilter.value)
  }

  // Leave type filter
  if (leaveTypeFilter.value) {
    filtered = filtered.filter(record => record.LeaveType === leaveTypeFilter.value)
  }

  return filtered
})

const totalPages = computed(() => Math.ceil(filteredRecords.value.length / pageSize))

const paginatedRecords = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredRecords.value.slice(start, start + pageSize)
})

const totalRecords = computed(() => syncedRecords.value.length)

const monthlyCount = computed(() => {
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  return syncedRecords.value.filter(record => {
    if (!record.RequestedOn) return false
    try {
      const date = new Date(record.RequestedOn)
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    } catch {
      return false
    }
  }).length
})

const uniqueStaffCount = computed(() => {
  const uniqueStaff = new Set(syncedRecords.value.map(record => record.StaffName).filter(Boolean))
  return uniqueStaff.size
})

const averageDuration = computed(() => {
  const validDurations = syncedRecords.value
    .map(record => {
      const duration = record.DurationDays
      return duration && !isNaN(Number(duration)) ? Number(duration) : 0
    })
    .filter(duration => duration > 0)

  if (validDurations.length === 0) return '0 days'

  const avg = validDurations.reduce((sum, duration) => sum + duration, 0) / validDurations.length
  return `${Math.round(avg)} days`
})

// Methods
const loadSyncedRecords = () => {
  loading.value = true
  try {
    const synced = localStorage.getItem('synced_leave_records')
    if (synced) {
      syncedRecords.value = JSON.parse(synced)
    } else {
      syncedRecords.value = []
    }
  } catch (err) {
    console.error('Failed to load synced records:', err)
    syncedRecords.value = []
  } finally {
    loading.value = false
  }
}

const refreshRecords = () => {
  loadSyncedRecords()
}

const clearFilters = () => {
  searchQuery.value = ''
  statusFilter.value = ''
  leaveTypeFilter.value = ''
  currentPage.value = 1
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}

const handleActionClick = (action: string, index: number, record: AppSheetLeaveRecord) => {
  if (action === 'view') {
    viewRecord(record)
  } else if (action === 'unsync') {
    unSyncRecord(record)
  }
}

const handleBulkAction = (action: string) => {
  if (action === 'bulk-unsync') {
    handleBulkUnSync()
  }
}

const handleSelectionChange = (selectedIndexes: number[]) => {
  selectedRecords.value = selectedIndexes
}

const handleBulkUnSync = () => {
  if (selectedRecords.value.length === 0) return

  if (confirm(`Are you sure you want to un-sync ${selectedRecords.value.length} records? They will be moved back to staging.`)) {
    const recordsToUnSync = selectedRecords.value.map(index => paginatedRecords.value[index]).filter(Boolean)
    unSyncMultipleRecords(recordsToUnSync)
  }
}

const viewRecord = (record: AppSheetLeaveRecord) => {
  viewingRecord.value = { ...record }
  originalRecord.value = { ...record }
  isEditing.value = false
}

const closeViewModal = () => {
  viewingRecord.value = null
  originalRecord.value = null
  isEditing.value = false
}

const startEditing = () => {
  isEditing.value = true
}

const cancelEdit = () => {
  if (originalRecord.value) {
    viewingRecord.value = { ...originalRecord.value }
  }
  isEditing.value = false
}

const saveEdit = () => {
  if (!viewingRecord.value) return

  try {
    // Find and update the record in synced records
    const index = syncedRecords.value.findIndex(r => r.RequestId === viewingRecord.value?.RequestId)
    if (index !== -1) {
      syncedRecords.value[index] = { ...viewingRecord.value }
      localStorage.setItem('synced_leave_records', JSON.stringify(syncedRecords.value))
      isEditing.value = false
      alert('Record updated successfully!')
    }
  } catch (err) {
    console.error('Failed to save record:', err)
    alert('Failed to save record. Please try again.')
  }
}

const unSyncRecord = (record: AppSheetLeaveRecord) => {
  if (!confirm(`Are you sure you want to un-sync this record? It will be moved back to staging.`)) {
    return
  }

  try {
    // Remove from synced records
    syncedRecords.value = syncedRecords.value.filter(r => r.RequestId !== record.RequestId)
    localStorage.setItem('synced_leave_records', JSON.stringify(syncedRecords.value))

    // Add back to staged records
    const existingStaged = localStorage.getItem('staged_finalized_records')
    const stagedRecords: AppSheetLeaveRecord[] = existingStaged ? JSON.parse(existingStaged) : []
    stagedRecords.push(record)
    localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords))

    closeViewModal()
    alert('Record moved back to staging successfully!')
  } catch (err) {
    console.error('Failed to un-sync record:', err)
    alert('Failed to un-sync record. Please try again.')
  }
}

const unSyncMultipleRecords = (records: AppSheetLeaveRecord[]) => {
  try {
    // Remove from synced records
    const recordIds = records.map(r => r.RequestId)
    syncedRecords.value = syncedRecords.value.filter(r => !recordIds.includes(r.RequestId))
    localStorage.setItem('synced_leave_records', JSON.stringify(syncedRecords.value))

    // Add back to staged records
    const existingStaged = localStorage.getItem('staged_finalized_records')
    const stagedRecords: AppSheetLeaveRecord[] = existingStaged ? JSON.parse(existingStaged) : []
    stagedRecords.push(...records)
    localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords))

    selectedRecords.value = []
    alert(`${records.length} records moved back to staging successfully!`)
  } catch (err) {
    console.error('Failed to un-sync records:', err)
    alert('Failed to un-sync records. Please try again.')
  }
}

// Initialize
onMounted(() => {
  loadSyncedRecords()
})
</script>
