<template>
  <div class="w-full">
    <div class="mb-6">
      <div class="flex justify-between items-center mb-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Staged Leave Records</h2>
          <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Review and manage leave records ready for backend synchronization
          </p>
        </div>
        <div class="flex items-center space-x-3">
          <!-- Action Buttons -->
          <div v-if="stagedRecords.length > 0" class="flex space-x-2">
            <button
              @click="syncAllToBackend"
              :disabled="syncing"
              class="px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 transition-colors font-medium disabled:opacity-50"
            >
              {{ syncing ? 'Syncing...' : 'Sync All to Backend' }}
            </button>
            <button
              @click="clearAllStaged"
              class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium"
            >
              Clear All
            </button>
          </div>
        </div>

      <!-- Filter Controls -->
      <div v-if="stagedRecords.length > 0" class="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div class="flex items-center space-x-2">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by Staff:</label>
          <input
            v-model="selectedStaff"
            type="text"
            placeholder="Type staff name to filter..."
            class="px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
          />
          <button
            v-if="selectedStaff"
            @click="selectedStaff = ''"
            class="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            title="Clear filter"
          >
            ✕
          </button>
        </div>
        <div class="text-sm text-gray-600 dark:text-gray-400">
          Showing {{ filteredRecords.length }} of {{ stagedRecords.length }} records
        </div>
      </div>
    </div>

    <!-- Staged Records Table using RecordsTable Component -->
    <div v-if="filteredRecords.length > 0">
        <RecordsTable
          :records="filteredRecords"
          :current-page="1"
          :total-pages="1"
          :total-records="filteredRecords.length"
          :actions="tableActions"
          title="Staged Records Ready for Sync"
          :show-select-column="false"
          :show-status="true"
          :show-reason="true"
          :show-status-summary="true"
          :show-bulk-actions="false"
          :page-size="9999"
          empty-state-message="No records match the current filter."
          @action-click="handleActionClick"
        />
      </div>

      <!-- Empty State (Clean and Simple) -->
      <div v-else-if="stagedRecords.length === 0" class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400 mb-4">No staged records</p>
        <router-link
          to="/hr/leaves/upload"
          class="text-green-600 hover:text-green-700 font-medium"
        >
          Upload records in Leave Management →
        </router-link>
      </div>

      <!-- No Results After Filter -->
      <div v-else class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400 mb-4">No records match the selected filter</p>
        <button
          @click="selectedStaff = ''"
          class="text-green-600 hover:text-green-700 font-medium"
        >
          Clear Filter
        </button>
      </div>

      <!-- Edit Modal -->
      <div
        v-if="editingRecord"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeEditModal"
      >
        <div
          class="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full mx-4"
          @click.stop
        >
          <h3 class="text-lg font-medium mb-4 text-gray-800 dark:text-white">Edit Record</h3>
          <div class="space-y-3 max-h-96 overflow-y-auto">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Request ID <span class="text-xs text-gray-500">(Read-only)</span>
              </label>
              <input
                v-model="editingRecord.RequestId"
                class="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 bg-gray-100 dark:bg-gray-600 cursor-not-allowed"
                readonly
                title="Request ID cannot be modified"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Staff Name</label>
              <input
                v-model="editingRecord.StaffName"
                class="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Leave Type</label>
              <select
                v-model="editingRecord.LeaveType"
                class="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              >
                <option value="Family Leave">Family Leave</option>
                <option value="Salaam">Sick Leave</option>
                <option value="Salaam w/ MC">Sick Leave (MC)</option>
                <option value="Annual Leave">Annual Leave</option>
                <option value="Maternity Leave">Maternity Leave</option>
                <option value="Paternity Leave">Paternity Leave</option>
                <option value="Hajj">Hajj Leave</option>
                <option value="Umra">Umra Leave</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Start Date</label>
              <input
                :value="formatDateForInput(editingRecord.StartDate)"
                @input="updateStartDate"
                type="date"
                class="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
              <input
                :value="formatDateForInput(editingRecord.EndDate)"
                @input="updateEndDate"
                type="date"
                class="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Reason</label>
              <textarea
                v-model="editingRecord.Reason"
                class="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                rows="2"
              ></textarea>
            </div>
          </div>
          <div class="mt-4 flex justify-end space-x-2">
            <button
              @click="closeEditModal"
              class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              @click="saveRecord"
              class="px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 transition-colors font-medium"
            >
              Save Changes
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

// State
const leaveStore = useLeaveRecordsStore()
const stagedRecords = ref<AppSheetLeaveRecord[]>([])
const finalizedRecords = ref<AppSheetLeaveRecord[]>([])
const syncing = ref(false)
const editingRecord = ref<AppSheetLeaveRecord | null>(null)
const editingSource = ref<'staged' | 'finalized'>('staged')
const selectedStaff = ref('')

// RecordsTable configuration
const tableActions = [
  {
    label: 'Edit',
    class: 'bg-yellow-50 text-yellow-800 border border-yellow-300 hover:bg-yellow-100 font-medium',
    action: 'edit',
    tooltip: 'Edit this record'
  },
  {
    label: 'Sync',
    class: 'bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 font-medium',
    action: 'sync',
    tooltip: 'Sync this record to backend'
  },
  {
    label: 'Archive',
    class: 'bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 font-medium',
    action: 'archive',
    tooltip: 'Archive this record (remove from ready to sync)'
  }
]

// Computed
const filteredRecords = computed(() => {
  let filtered = stagedRecords.value

  // Filter by staff name (partial match, case-insensitive)
  if (selectedStaff.value) {
    const searchTerm = selectedStaff.value.toLowerCase().trim()
    filtered = filtered.filter(record =>
      record.StaffName?.toLowerCase().includes(searchTerm)
    )
  }

  // Sort by start date (ascending - most recent last)
  return filtered.sort((a, b) => {
    const dateA = parseDate(a.StartDate)
    const dateB = parseDate(b.StartDate)
    return dateA.getTime() - dateB.getTime() // Ascending: oldest dates first, newest last
  })
})// Helper function to parse dates in dd/MM/yyyy format
const parseDate = (dateStr: string | null | undefined): Date => {
  if (!dateStr) return new Date(0)

  // Handle dd/MM/yyyy format
  if (dateStr.includes('/')) {
    const [day, month, year] = dateStr.split('/')
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
  }

  return new Date(dateStr)
}

// Table event handlers
const handleActionClick = (action: string, index: number) => {
  // Find the actual record in stagedRecords based on the filtered record
  const filteredRecord = filteredRecords.value[index]
  const actualIndex = stagedRecords.value.findIndex(r => r.RequestId === filteredRecord.RequestId)

  if (action === 'edit') {
    editStagedRecord(actualIndex)
  } else if (action === 'archive') {
    archiveRecord(actualIndex)
  } else if (action === 'sync') {
    syncSingleRecord(actualIndex)
  }
}

// Actions for table - removed as we use direct buttons now

// Methods
const loadRecords = async () => {
  try {
    console.log('=== DEBUG: Loading records using store ===')

    // Load staged records using the store
    await leaveStore.loadStagedLeaveRecords()
    stagedRecords.value = leaveStore.stagedRecords

    // Load synced records for duplicate checking
    await leaveStore.loadSyncedLeaveRecords()
    finalizedRecords.value = leaveStore.syncedRecords

    console.log('=== DEBUG: Records loaded from store ===')
    console.log('Staged records count:', stagedRecords.value.length)
    console.log('Staged records:', stagedRecords.value)
    console.log('Synced records count:', finalizedRecords.value.length)
  } catch (error) {
    console.error('Failed to load records:', error)
  }
}

const syncAllToBackend = async () => {
  if (stagedRecords.value.length === 0) return

  syncing.value = true
  try {
    // Submit to Firebase using the store
    console.log('Syncing to Firebase:', stagedRecords.value.length, 'records')

    // Submit each record to Firebase
    for (const record of stagedRecords.value) {
      await leaveStore.submitLeaveToFirebase(record)
    }

    const syncedCount = stagedRecords.value.length

    // Clear staged records after successful Firebase sync
    localStorage.removeItem('staged_finalized_records')
    stagedRecords.value = []

    // Force refresh synced data from the store
    await leaveStore.loadSyncedLeaveRecords(undefined, undefined, undefined, true) // force refresh
    console.log('Refreshed synced records from store')

    alert(`${syncedCount} records synced to Firebase successfully!`)
  } catch (err) {
    console.error('Firebase sync error:', err)
    alert('Failed to sync records to Firebase')
  } finally {
    syncing.value = false
  }
}

const clearAllStaged = () => {
  if (confirm('Are you sure you want to clear all staged records? This action cannot be undone.')) {
    stagedRecords.value = []
    localStorage.removeItem('staged_finalized_records')
  }
}

const editStagedRecord = (index: number) => {
  editingRecord.value = { ...stagedRecords.value[index] }
  editingSource.value = 'staged'
}

const archiveRecord = async (index: number) => {
  const record = stagedRecords.value[index]
  const reason = prompt(`Archive record ${record.RequestId}? Please provide a reason:`, 'User requested archive from Ready to Sync')

  if (reason && reason.trim()) {
    try {
      // Archive the record using the store
      await leaveStore.archiveLeaveRecord(record, reason.trim(), 'Admin User')

      // Remove from staged records
      stagedRecords.value.splice(index, 1)
      localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords.value))

      alert(`Record ${record.RequestId} has been archived.`)
    } catch (err) {
      console.error('Archive error:', err)
      alert('Failed to archive record')
    }
  }
}

const updateEndDate = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (editingRecord.value && target.value) {
    editingRecord.value.EndDate = formatDateFromInput(target.value)
  }
}

// Functions still needed for modal functionality
const syncSingleRecord = async (index: number) => {
  const record = stagedRecords.value[index]
  if (!record) return

  const confirmMessage = `Sync this record to Firebase now?\n\nRequest ID: ${record.RequestId}\nStaff: ${record.StaffName}`
  if (!confirm(confirmMessage)) return

  try {
    // Submit to Firebase using the store
    await leaveStore.submitLeaveToFirebase(record)

    // Remove from staged after successful Firebase sync
    stagedRecords.value.splice(index, 1)
    localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords.value))

    // Refresh synced data from the store
    await leaveStore.loadSyncedLeaveRecords(undefined, undefined, undefined, true) // force refresh
    console.log('Refreshed synced records from store')

    alert(`Record ${record.RequestId} synced to Firebase successfully!`)
  } catch (err) {
    console.error('Single record Firebase sync error:', err)
    alert('Failed to sync record to Firebase')
  }
}

const closeEditModal = () => {
  editingRecord.value = null
}

const saveRecord = () => {
  if (!editingRecord.value) return

  if (editingSource.value === 'staged') {
    const index = stagedRecords.value.findIndex(r => r.RequestId === editingRecord.value?.RequestId)
    if (index >= 0) {
      stagedRecords.value[index] = { ...editingRecord.value }
      localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords.value))
    }
  } else {
    const index = finalizedRecords.value.findIndex(r => r.RequestId === editingRecord.value?.RequestId)
    if (index >= 0) {
      finalizedRecords.value[index] = { ...editingRecord.value }
      localStorage.setItem('synced_leave_records', JSON.stringify(finalizedRecords.value))
    }
  }

  closeEditModal()
  alert('Record updated successfully!')
}

// Date formatting helpers
const formatDateForInput = (dateStr: string | null | undefined): string => {
  if (!dateStr || dateStr === '' || dateStr === 'null') return ''

  if (dateStr.includes('/')) {
    const parts = dateStr.split('/')
    if (parts.length === 3) {
      const [day, month, year] = parts
      const dayNum = parseInt(day, 10)
      const monthNum = parseInt(month, 10)
      const yearNum = parseInt(year, 10)

      if (dayNum > 0 && dayNum <= 31 && monthNum > 0 && monthNum <= 12 && yearNum > 1900) {
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
      }
    }
  }

  if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
    return dateStr
  }

  return ''
}

const formatDateFromInput = (dateStr: string): string => {
  if (!dateStr || dateStr === '') return ''

  if (dateStr.includes('-')) {
    const parts = dateStr.split('-')
    if (parts.length === 3) {
      const [year, month, day] = parts
      return `${day}/${month}/${year}`
    }
  }

  return dateStr
}

const updateStartDate = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (editingRecord.value && target.value) {
    editingRecord.value.StartDate = formatDateFromInput(target.value)
  }
}

// Initialize
onMounted(() => {
  loadRecords()
})
</script>
