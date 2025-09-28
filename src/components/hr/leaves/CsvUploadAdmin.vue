<template>
  <div class="w-full">
    <div class="mb-6 flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white">CSV Leave Records Upload</h2>
        <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
          Upload AppSheet CSV files, review data, and stage for backend sync
        </p>
      </div>

      <!-- Quick Access Buttons -->
      <div class="flex items-center space-x-3">
        <button
          v-if="blockedRecordsList.length > 0"
          @click="emit('switchTab', 'blocked')"
          class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium flex items-center space-x-2"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          <span>Archived ({{ blockedRecordsList.length }})</span>
        </button>

        <button
          @click="emit('switchTab', 'synced')"
          class="px-3 py-2 text-sm rounded-md bg-blue-50 text-blue-800 border border-blue-300 hover:bg-blue-100 transition-colors font-semibold"
        >
          Ready to Sync
        </button>
      </div>
    </div>

    <!-- Upload Section -->
    <div v-if="!uploadedData.length" class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
      <input
        ref="fileInput"
        type="file"
        accept=".csv,.xlsx"
        @change="handleFileUpload"
        class="hidden"
      />
      <button
        @click="fileInput?.click()"
        class="px-4 py-3 text-sm rounded-md bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 transition-colors font-medium"
      >
        Choose CSV/Excel File
      </button>
      <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
        Supported: .csv, .xlsx files
      </p>

      <div v-if="loading" class="mt-4">
        <div class="text-green-600">Processing file...</div>
      </div>

      <div v-if="error" class="mt-4 p-3 bg-red-100 text-red-800 rounded">
        {{ error }}
      </div>
    </div>

    <!-- Archived Records Information Section -->
    <div v-if="blockedRecordsList.length > 0" class="mb-4">
      <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
        <div class="flex justify-between items-start">
          <div class="flex items-start space-x-3">
            <div class="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <svg class="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-sm font-medium text-gray-700 dark:text-gray-300">Archived Records</h3>
              <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
                <strong>{{ blockedRecordsList.length }} records</strong> are safely archived and will be automatically filtered from uploads.
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">
                These records are kept for reference and won't interfere with new uploads.
              </p>
            </div>
          </div>
          <button
            @click="emit('switchTab', 'blocked')"
            class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium flex items-center space-x-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span>View Archived</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Messages that should show regardless of uploadedData.length -->
    <!-- No New Records Message -->
    <div v-if="hasUploadedFile && duplicateCount > 0 && uploadedData.length === 0" class="mt-6 mb-4 p-4 bg-green-50 dark:bg-green-900 rounded-lg border border-green-200 dark:border-green-700">
      <h3 class="font-semibold text-green-800 dark:text-green-200 mb-2">CSV Upload Results</h3>
      <div class="text-sm text-green-700 dark:text-green-300 space-y-1">
        <p><span class="font-medium">New records ready for review:</span> 0</p>
        <p><span class="font-medium">Duplicates filtered out:</span> {{ duplicateCount }}</p>
        <div v-if="stagedDuplicateCount > 0 || syncedDuplicateCount > 0 || blockedDuplicateCount > 0" class="ml-4 text-xs space-y-1">
          <p v-if="stagedDuplicateCount > 0" class="text-yellow-700 dark:text-yellow-300">
            • Already in staging: {{ stagedDuplicateCount }} records
          </p>
          <p v-if="syncedDuplicateCount > 0" class="text-blue-700 dark:text-blue-300">
            • Already synced: {{ syncedDuplicateCount }} records
          </p>
          <p v-if="blockedDuplicateCount > 0" class="text-gray-600 dark:text-gray-400">
            • Archived: {{ blockedDuplicateCount }} records
          </p>
        </div>
        <div class="mt-2 p-2 bg-green-100 dark:bg-green-800 rounded text-green-700 dark:text-green-300 text-xs">
          <strong>All records already processed:</strong> {{ duplicateCount }} records were automatically filtered out because they already exist in staging, have been synced, or are archived.
        </div>
      </div>
    </div>
    <!-- Review Section -->
    <div v-if="uploadedData.length" class="space-y-6">
      <div class="flex justify-between items-center">
        <h3 class="text-lg font-medium text-gray-800 dark:text-white">
          Review Uploaded Data ({{ uploadedData.length }} records)
        </h3>
        <div class="space-x-2">
          <button
            @click="clearData"
            class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium"
          >
            Clear
          </button>
          <button
            @click="stageAllRecords"
            :disabled="finalizing"
            class="px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 transition-colors font-medium disabled:opacity-50"
          >
            {{ finalizing ? 'Staging...' : 'Stage All Records' }}
          </button>
        </div>
      </div>

      <!-- Upload Summary - Show when there are new records -->
      <div v-if="uploadedData.length > 0 && duplicateCount > 0" class="mb-4 p-4 bg-green-50 dark:bg-green-900 rounded-lg border border-green-200 dark:border-green-700">
        <h3 class="font-semibold text-green-800 dark:text-green-200 mb-2">CSV Upload Results</h3>
        <div class="text-sm text-green-700 dark:text-green-300 space-y-1">
          <p><span class="font-medium">New records ready for review:</span> {{ uploadedData.length }}</p>
          <p><span class="font-medium">Duplicates filtered out:</span> {{ duplicateCount }}</p>
          <div v-if="stagedDuplicateCount > 0 || syncedDuplicateCount > 0 || blockedDuplicateCount > 0" class="ml-4 text-xs space-y-1">
            <p v-if="stagedDuplicateCount > 0" class="text-yellow-700 dark:text-yellow-300">
              • Already in staging: {{ stagedDuplicateCount }} records
            </p>
            <p v-if="syncedDuplicateCount > 0" class="text-blue-700 dark:text-blue-300">
              • Already synced: {{ syncedDuplicateCount }} records
            </p>
            <p v-if="blockedDuplicateCount > 0" class="text-gray-600 dark:text-gray-400">
              • Archived: {{ blockedDuplicateCount }} records
            </p>
          </div>
          <div class="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900 rounded text-yellow-700 dark:text-yellow-300 text-xs">
            <strong>Smart filtering:</strong> {{ duplicateCount }} records were automatically filtered out because they already exist in staging, have been synced, or are archived. Only new records are shown below.
          </div>
        </div>
      </div>

      <!-- Data Table using RecordsTable Component -->
      <div v-if="uploadedData.length > 0">
        <RecordsTable
          :records="uploadedData"
          :current-page="currentPage"
          :total-pages="totalPages"
          :total-records="uploadedData.length"
          :actions="tableActions"
          title="Review CSV Upload"
          :show-select-column="false"
          :show-status="true"
          :show-reason="true"
          :show-status-summary="false"
          :show-bulk-actions="false"
          :page-size="pageSize"
          empty-state-message="No records to review."
          @page-change="handlePageChange"
          @action-click="handleActionClick"
        />
      </div>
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
        <div class="mt-6 flex justify-end space-x-2">
                      <button
              @click="closeEditModal"
              class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium"
            >
              Cancel
            </button>
          <button
            @click="saveEdit"
            class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>

    <!-- Block Record Modal -->
    <div
      v-if="showBlockModal && blockingRecord"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="closeBlockModal"
    >
      <div
        class="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full mx-4"
        @click.stop
      >
        <h3 class="text-lg font-medium mb-4 text-gray-800 dark:text-white">Block Record</h3>

        <div class="mb-4 p-3 bg-orange-50 dark:bg-orange-900 rounded">
          <p class="text-sm text-orange-700 dark:text-orange-300">
            <strong>Request ID:</strong> {{ blockingRecord.RequestId }}<br>
            <strong>Staff:</strong> {{ blockingRecord.StaffName }}<br>
            <strong>Leave Type:</strong> {{ blockingRecord.LeaveType }}
          </p>
        </div>

        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Reason for Blocking <span class="text-red-500">*</span>
          </label>
          <textarea
            v-model="blockReason"
            class="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-red-500"
            rows="3"
            placeholder="Explain why this record is being blocked..."
            required
          ></textarea>
        </div>

        <div class="flex justify-end space-x-2">
          <button
            @click="closeBlockModal"
            class="px-3 py-2 text-sm rounded-md bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors font-medium"
          >
            Cancel
          </button>
                    <button
            @click="confirmBlock"
            :disabled="!blockReason.trim()"
            class="px-3 py-2 text-sm rounded-md bg-orange-50 text-orange-800 border border-orange-300 hover:bg-orange-100 transition-colors font-medium disabled:opacity-50"
          >
            Block Record
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useLeaveRecordsStore } from '@/stores/data/leaveRecords'
import * as XLSX from 'xlsx'
import RecordsTable from './RecordsTable.vue'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'

// Define emits
const emit = defineEmits<{
  switchTab: [tab: 'upload' | 'synced' | 'blocked']
}>()

// Store
const leaveStore = useLeaveRecordsStore()

// Refs
const fileInput = ref<HTMLInputElement>()

// State
const uploadedData = ref<AppSheetLeaveRecord[]>([])
const finalizedRecords = ref<Set<string>>(new Set())
const stagedRecords = ref<Set<string>>(new Set())
const duplicateCount = ref(0)
const stagedDuplicateCount = ref(0)
const syncedDuplicateCount = ref(0)
const blockedDuplicateCount = ref(0)
const loading = ref(false)
const error = ref<string | null>(null)
const finalizing = ref(false)
const hasUploadedFile = ref(false) // Track if user has uploaded a file
const editingRecord = ref<AppSheetLeaveRecord | null>(null)
const editingIndex = ref<number>(-1)
const currentPage = ref(1)
const pageSize = 20

// RecordsTable configuration
const tableActions = [
  {
    label: 'Edit',
    class: 'bg-yellow-50 text-yellow-800 border border-yellow-300 hover:bg-yellow-100 font-medium',
    action: 'edit',
    tooltip: 'Edit this record'
  },
  {
    label: 'Stage',
    class: 'bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 font-medium',
    action: 'stage',
    tooltip: 'Move to staging for sync'
  },
  {
    label: 'Archive',
    class: 'bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100 font-medium',
    action: 'block',
    tooltip: 'Archive record (remove from processing)'
  }
]

// Blocking system state
const blockedRecords = ref<Set<string>>(new Set())
const blockingRecord = ref<AppSheetLeaveRecord | null>(null)
const blockReason = ref('')
const showBlockModal = ref(false)
const blockedRecordsList = ref<Array<{
  record: AppSheetLeaveRecord
  reason: string
  blockedBy: string
  blockedOn: string
  isPermanent: boolean
}>>([])

// Computed
const totalPages = computed(() => Math.ceil(uploadedData.value.length / pageSize))

// Table event handlers
const handlePageChange = (page: number) => {
  currentPage.value = page
}

const handleActionClick = (action: string, index: number) => {
  if (action === 'edit') {
    editRecord(index)
  } else if (action === 'stage') {
    stageRecord(index)
  } else if (action === 'block') {
    blockRecord(index)
  }
}

// Load finalized and staged records on component mount
const loadFinalizedRecords = async () => {
  try {
    // Load records using the store
    await leaveStore.loadSyncedLeaveRecords()
    await leaveStore.loadStagedLeaveRecords()

    // Update the sets for duplicate detection
    finalizedRecords.value = leaveStore.getSyncedRecordIds()
    stagedRecords.value = leaveStore.getStagedRecordIds()

    console.log('Loaded finalized records:', finalizedRecords.value.size, 'staged:', stagedRecords.value.size)
  } catch (err) {
    console.error('Failed to load finalized records:', err)
  }
}

// Check if record is already staged or finalized
const isRecordFinalized = (requestId: string): boolean => {
  return finalizedRecords.value.has(requestId)
}

const isRecordStaged = (requestId: string): boolean => {
  return stagedRecords.value.has(requestId)
}

// Check if record is blocked
const isRecordBlocked = (requestId: string): boolean => {
  return blockedRecords.value.has(requestId)
}

// Load blocked records from localStorage
const loadBlockedRecords = async () => {
  try {
    // Load archived records using the store
    await leaveStore.loadArchivedLeaveRecords()

    // Update the blocked records list and set
    blockedRecordsList.value = leaveStore.archivedRecords
    blockedRecords.value = leaveStore.getArchivedRecordIds()

    console.log(`Loaded ${leaveStore.archivedRecords.length} archived records`)
  } catch (err) {
    console.error('Failed to load archived records:', err)
  }
}

// Filter out staged and finalized records
const filterNewRecords = (records: AppSheetLeaveRecord[]): {
  newRecords: AppSheetLeaveRecord[]
  duplicates: AppSheetLeaveRecord[]
  stagedDuplicates: AppSheetLeaveRecord[]
  syncedDuplicates: AppSheetLeaveRecord[]
  blockedDuplicates: AppSheetLeaveRecord[]
} => {
  const newRecords: AppSheetLeaveRecord[] = []
  const duplicates: AppSheetLeaveRecord[] = []
  const stagedDuplicates: AppSheetLeaveRecord[] = []
  const syncedDuplicates: AppSheetLeaveRecord[] = []
  const blockedDuplicates: AppSheetLeaveRecord[] = []

  records.forEach(record => {
    if (record.RequestId) {
      if (isRecordBlocked(record.RequestId)) {
        duplicates.push(record)
        blockedDuplicates.push(record)
      } else if (isRecordFinalized(record.RequestId)) {
        duplicates.push(record)
        syncedDuplicates.push(record)
      } else if (isRecordStaged(record.RequestId)) {
        duplicates.push(record)
        stagedDuplicates.push(record)
      } else {
        // Only show Complete records or status changes (future enhancement)
        if (record.Status === 'Complete') {
          newRecords.push(record)
        }
      }
    } else {
      // Records without RequestId are treated as new
      if (record.Status === 'Complete') {
        newRecords.push(record)
      }
    }
  })

  return { newRecords, duplicates, stagedDuplicates, syncedDuplicates, blockedDuplicates }
}

// Initialize staged and finalized records
onMounted(async () => {
  await loadFinalizedRecords()
  await loadBlockedRecords()
})

const updateStartDate = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (editingRecord.value && target.value) {
    editingRecord.value.StartDate = formatDateFromInput(target.value)
  }
}

const updateEndDate = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (editingRecord.value && target.value) {
    editingRecord.value.EndDate = formatDateFromInput(target.value)
  }
}

// Helper functions
const formatDateForInput = (dateStr: string | null | undefined): string => {
  if (!dateStr || dateStr === '' || dateStr === 'null' || dateStr === 'undefined') return ''

  try {
    // Handle Excel serial numbers (like 45755)
    if (/^\d+$/.test(dateStr.trim())) {
      const serialNumber = parseInt(dateStr.trim(), 10)
      if (serialNumber > 1 && serialNumber < 100000) { // Reasonable range for Excel dates
        // Excel epoch is January 1, 1900 (with a leap year bug)
        const excelEpoch = new Date(1900, 0, 1)
        const days = serialNumber - 2 // Adjust for Excel's leap year bug
        const date = new Date(excelEpoch.getTime() + days * 24 * 60 * 60 * 1000)
        if (!isNaN(date.getTime())) {
          const year = date.getFullYear()
          const month = (date.getMonth() + 1).toString().padStart(2, '0')
          const day = date.getDate().toString().padStart(2, '0')
          return `${year}-${month}-${day}`
        }
      }
    }

    // Handle dd/MM/yyyy format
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

    // Handle yyyy-MM-dd format (already correct)
    if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return dateStr
    }

    console.warn('Could not parse date:', dateStr)
    return ''
  } catch (error) {
    console.warn('Date parsing error:', error, 'for date:', dateStr)
    return ''
  }
}

const formatDateFromInput = (dateStr: string): string => {
  if (!dateStr || dateStr === '') return ''

  // Convert yyyy-MM-dd to dd/MM/yyyy
  if (dateStr.includes('-')) {
    const parts = dateStr.split('-')
    if (parts.length === 3) {
      const [year, month, day] = parts
      return `${day}/${month}/${year}`
    }
  }

  return dateStr
}

// Convert Excel serial number or Date object to dd/MM/yyyy format
const convertExcelSerialToDate = (value: string | number | Date | null | undefined): string | null => {
  if (!value || value === '' || value === 'null') return null

  try {
    // Handle JavaScript Date objects (SheetJS might convert automatically)
    if (value instanceof Date) {
      if (!isNaN(value.getTime())) {
        const day = value.getDate().toString().padStart(2, '0')
        const month = (value.getMonth() + 1).toString().padStart(2, '0')
        const year = value.getFullYear()
        const convertedDate = `${day}/${month}/${year}`
        console.log(`📅 Converted Date object to ${convertedDate}`)
        return convertedDate
      }
    }

    // Handle Excel serial numbers (like 45755 or 45755.0 or 45755.5)
    if (typeof value === 'number' || /^\d+(\.\d+)?$/.test(String(value).trim())) {
      const serialNumber = typeof value === 'number' ? value : parseFloat(String(value).trim())
      if (serialNumber > 1 && serialNumber < 100000) { // Reasonable range for Excel dates
        // Excel epoch is January 1, 1900 (with a leap year bug)
        const excelEpoch = new Date(1900, 0, 1)
        const days = Math.floor(serialNumber) - 2 // Adjust for Excel's leap year bug, ignore time portion
        const date = new Date(excelEpoch.getTime() + days * 24 * 60 * 60 * 1000)
        if (!isNaN(date.getTime())) {
          const day = date.getDate().toString().padStart(2, '0')
          const month = (date.getMonth() + 1).toString().padStart(2, '0')
          const year = date.getFullYear()
          const convertedDate = `${day}/${month}/${year}`
          console.log(`✅ Converted Excel serial ${value} to ${convertedDate}`)
          return convertedDate
        }
      }
    }

    // Return as-is if not an Excel serial number or already in date format
    console.log(`⚪ Keeping date value as-is: ${value}`)
    return String(value)
  } catch (error) {
    console.warn('⚠️ Date conversion error:', error, 'for value:', value)
    return String(value) // Return original value as string on error
  }
}

// Methods
const handleFileUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  hasUploadedFile.value = true // Mark that user has uploaded a file
  loading.value = true
  error.value = null

  try {
    console.log('Starting file upload processing...')
    const arrayBuffer = await file.arrayBuffer()
    console.log('File read successfully, size:', arrayBuffer.byteLength)

    const workbook = XLSX.read(arrayBuffer, {
      type: 'array',
      cellDates: false, // Don't auto-convert dates
      cellNF: false,    // Don't format cells
      cellText: false,  // Get raw values
      raw: true         // Get raw cell values
    })
    console.log('Workbook loaded, sheets:', workbook.SheetNames)

    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('No sheets found in the file')
    }

    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`)
    }

    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      raw: true,        // Get raw values, not formatted
      dateNF: 'raw'     // Don't format dates
    })
    console.log('Data extracted, rows:', jsonData.length)

    if (!jsonData || jsonData.length === 0) {
      throw new Error('No data found in the file')
    }

    if (jsonData.length < 2) {
      throw new Error('File must contain at least a header row and one data row')
    }

    // Convert to AppSheetLeaveRecord format
    const [headers, ...rows] = jsonData as string[][]

    // Debug: Show all CSV headers
    console.log('📋 CSV Headers found:', headers)
    console.log('📋 Date-related headers:', headers.filter(h =>
      h.toLowerCase().includes('date') ||
      h.toLowerCase().includes('start') ||
      h.toLowerCase().includes('end')
    ))

    const records: AppSheetLeaveRecord[] = rows.map(row => {
      const record: Record<string, unknown> = {}
      headers.forEach((header, index) => {
        const key = mapCsvHeaderToProperty(header)
        let value = row[index] || null

        // Debug: Log date fields before conversion
        if ((key === 'StartDate' || key === 'EndDate') && value) {
          console.log(`📅 Processing ${key} - Original value: "${value}" (${typeof value})`)
        }

        // Convert Excel serial numbers to proper dates for date fields
        if ((key === 'StartDate' || key === 'EndDate') && value) {
          const originalValue = value
          value = convertExcelSerialToDate(value as string)
          if (originalValue !== value) {
            console.log(`🔄 ${key}: "${originalValue}" → "${value}"`)
          }
        }

        record[key] = value
      })

      // Set end date to start date if end date is missing or empty
      const typedRecord = record as unknown as AppSheetLeaveRecord
      if (typedRecord.StartDate && (!typedRecord.EndDate || typedRecord.EndDate === '' || typedRecord.EndDate === 'null')) {
        typedRecord.EndDate = typedRecord.StartDate
        console.log(`Set EndDate to StartDate for record ${typedRecord.RequestId || 'unknown'}: ${typedRecord.StartDate}`)
      }

      return typedRecord
    })

    // Filter out staged and finalized records
    const { newRecords, duplicates, stagedDuplicates, syncedDuplicates, blockedDuplicates } = filterNewRecords(records)
    uploadedData.value = newRecords
    duplicateCount.value = duplicates.length
    stagedDuplicateCount.value = stagedDuplicates.length
    syncedDuplicateCount.value = syncedDuplicates.length
    blockedDuplicateCount.value = blockedDuplicates.length

    // Debug: Log the filtering results
    console.log('📊 CSV Processing Results:', {
      totalRecords: records.length,
      newRecords: newRecords.length,
      totalDuplicates: duplicates.length,
      stagedDuplicates: stagedDuplicates.length,
      syncedDuplicates: syncedDuplicates.length,
      blockedDuplicates: blockedDuplicates.length
    })

    if (duplicates.length > 0) {
      console.log(`Filtered out ${duplicates.length} duplicate records:`, {
        staged: stagedDuplicates.length,
        synced: syncedDuplicates.length,
        blocked: blockedDuplicates.length
      })
      console.log(`Showing ${newRecords.length} Complete records for review`)
    }

    localStorage.setItem('staging_leave_records', JSON.stringify(newRecords))

    // Auto-stage all uploaded records for simplified workflow
    if (newRecords.length > 0) {
      console.log(`Auto-staging ${newRecords.length} records for simplified workflow...`)

      // Stage all records using the store
      for (const record of newRecords) {
        await leaveStore.stageLeaveRecord(record)
      }

      // Clear the uploaded data since it's now staged
      uploadedData.value = []
      localStorage.removeItem('staging_leave_records')

      console.log(`Auto-staged ${newRecords.length} records successfully`)

      // Show success message and direct to Ready to Sync tab
      alert(`✅ Upload completed! ${newRecords.length} records auto-staged and ready for sync. Click "Ready to Sync" to review and sync records.`)

      // Auto-switch to the synced tab
      emit('switchTab', 'synced')
    }
  } catch (err) {
    console.error('File upload error details:', {
      error: err,
      message: err instanceof Error ? err.message : 'Unknown error',
      stack: err instanceof Error ? err.stack : undefined
    })

    // Provide more specific error messages
    if (err instanceof Error) {
      if (err.message.includes('Cannot read properties')) {
        error.value = 'File format error: Unable to read CSV/Excel structure. Please check if the file is corrupted.'
      } else if (err.message.includes('sheet_to_json')) {
        error.value = 'Parsing error: Unable to convert spreadsheet data. Please ensure the file has data.'
      } else if (err.message.includes('convertExcelSerialToDate')) {
        error.value = 'Date conversion error: Some dates could not be processed. Check date formats in the file.'
      } else {
        error.value = `File parsing error: ${err.message}`
      }
    } else {
      error.value = 'Failed to parse file. Please check the format and try again.'
    }
  } finally {
    loading.value = false
  }
}

// Map CSV headers to TypeScript properties
const mapCsvHeaderToProperty = (header: string): string => {
  const mapping: Record<string, string> = {
    'Request ID': 'RequestId',
    'ID/Passport No.': 'IdNumber',
    'Staff Name': 'StaffName',
    'Designation': 'Designation',
    'Staff Domain': 'StaffDomain',
    'Session': 'Session',
    'Leave Type': 'LeaveType',
    'Status': 'Status',
    'Requested By': 'RequestedBy',
    'Requested On': 'RequestedOn',
    'Immediate Supervisor': 'ImmediateSupervisor',
    'Approved By': 'ApprovedBy',
    'Approved On': 'ApprovedOn',
    'Completed By': 'CompletedBy',
    'Completed On': 'CompletedOn',
    'Attachment': 'Attachment',
    // Multiple possible headers for start date
    'Adjustment Start Date': 'StartDate',
    'Start Date': 'StartDate',
    'StartDate': 'StartDate',
    'Leave Start Date': 'StartDate',
    'From Date': 'StartDate',
    // Multiple possible headers for end date
    'End Date': 'EndDate',
    'EndDate': 'EndDate',
    'Leave End Date': 'EndDate',
    'To Date': 'EndDate',
    'Until Date': 'EndDate',
    'Duration (Days)': 'DurationDays',
    'Reason': 'Reason',
    'Time Informed Supervisor': 'TimeInformedSupervisor',
    'Clocked In Time': 'ClockedInTime',
    'Reject Reason': 'RejectReason',
    'Last Modified': 'LastModified',
    'MyDomain': 'MyDomain',
    'MyEmailName': 'MyEmailName',
    'Employment Type': 'EmploymentType',
    'Staff Category': 'StaffCategory',
    'School Name': 'SchoolName',
    'Is Leading Teacher?': 'IsLeadingTeacher',
    'Immediate Supervisor Name': 'ImmediateSupervisorName',
    'School GS Code': 'SchoolGSCode',
    'Grades': 'Grades',
    'GeneratedChit': 'GeneratedChit'
  }

  // Debug: Log header mapping
  const mappedKey = mapping[header] || header
  if (header.toLowerCase().includes('date') || header.toLowerCase().includes('start') || header.toLowerCase().includes('end')) {
    console.log(`📋 Header mapping: "${header}" → "${mappedKey}"`)
  }

  return mappedKey
}

const stageAllRecords = async () => {
  if (uploadedData.value.length === 0) return

  finalizing.value = true
  try {
    // Stage all records using the store
    for (const record of uploadedData.value) {
      await leaveStore.stageLeaveRecord(record)
    }

    const stagedCount = uploadedData.value.length
    uploadedData.value = []

    alert(`${stagedCount} records auto-staged successfully! Go to "Ready to Sync" to review and sync records.`)
  } catch (err) {
    error.value = 'Failed to stage records'
    console.error('Stage error:', err)
  } finally {
    finalizing.value = false
  }
}

const stageRecord = async (index: number) => {
  const actualIndex = (currentPage.value - 1) * pageSize + index
  const record = uploadedData.value[actualIndex]
  if (!record) return

  try {
    // Stage the record using the store
    await leaveStore.stageLeaveRecord(record)

    // Remove from current data
    uploadedData.value.splice(actualIndex, 1)

    alert(`Record ${record.RequestId} staged successfully!`)
  } catch (err) {
    error.value = 'Failed to stage record'
    console.error('Stage record error:', err)
  }
}

const clearData = () => {
  uploadedData.value = []
  currentPage.value = 1
  duplicateCount.value = 0
  hasUploadedFile.value = false // Reset upload flag
  localStorage.removeItem('staging_leave_records')
}

const editRecord = (index: number) => {
  const actualIndex = (currentPage.value - 1) * pageSize + index
  editingRecord.value = { ...uploadedData.value[actualIndex] }
  editingIndex.value = actualIndex
}

const closeEditModal = () => {
  editingRecord.value = null
  editingIndex.value = -1
}

const saveEdit = () => {
  if (editingRecord.value && editingIndex.value >= 0) {
    uploadedData.value[editingIndex.value] = { ...editingRecord.value }
    localStorage.setItem('staging_leave_records', JSON.stringify(uploadedData.value))
  }
  closeEditModal()
}

// Blocking functions
const blockRecord = (index: number) => {
  const actualIndex = (currentPage.value - 1) * pageSize + index
  const record = uploadedData.value[actualIndex]
  if (!record) return

  blockingRecord.value = record
  blockReason.value = ''
  showBlockModal.value = true
}

const closeBlockModal = () => {
  blockingRecord.value = null
  blockReason.value = ''
  showBlockModal.value = false
}

const confirmBlock = async () => {
  if (!blockingRecord.value || !blockReason.value.trim()) return

  try {
    // Archive the record using the store
    await leaveStore.archiveLeaveRecord(
      blockingRecord.value,
      blockReason.value.trim(),
      'Admin User' // TODO: Replace with actual user when auth is implemented
    )

    // Update local state
    blockedRecordsList.value = leaveStore.archivedRecords
    blockedRecords.value = leaveStore.getArchivedRecordIds()

    // Remove from current upload data
    const recordIndex = uploadedData.value.findIndex(r => r.RequestId === blockingRecord.value?.RequestId)
    if (recordIndex >= 0) {
      uploadedData.value.splice(recordIndex, 1)
    }

    alert(`Record ${blockingRecord.value.RequestId} has been blocked.`)
    closeBlockModal()
  } catch (err) {
    error.value = 'Failed to block record'
    console.error('Block record error:', err)
  }
}

</script>
