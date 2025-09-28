<template>
  <div class="bg-white rounded-lg shadow-md">
    <!-- Header -->
    <div class="bg-green-600 text-white p-4 rounded-t-lg">
      <h2 class="text-xl font-semibold">Staff Leave History Management</h2>
      <p class="text-green-100 text-sm mt-1">Search, filter, and manage staff leave records</p>
    </div>

    <!-- Search and Filters Section -->
    <div class="p-6 border-b border-gray-200">
      <!-- Staff Search (only show for admin users) -->
      <div v-if="canSearchAllStaff" class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Search Staff</label>
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search staff by name..."
            class="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
          <!-- Search Dropdown -->
          <div
            v-if="searchQuery && filteredStaff.length > 0"
            class="absolute w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto z-50"
          >
            <div
              v-for="staff in filteredStaff"
              :key="staff.user_id"
              @click="selectStaff(staff)"
              class="p-3 hover:bg-green-50 cursor-pointer border-b border-gray-100 last:border-b-0"
            >
              <div class="font-medium">{{ staff.name }}</div>
              <div class="text-sm text-gray-500">{{ staff.position }} - ID: {{ staff.user_id }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Leave Type Filter -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Leave Type</label>
          <select
            v-model="selectedLeaveType"
            class="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
          >
            <option value="">All Leave Types</option>
            <option v-for="type in leaveTypes" :key="type.value" :value="type.value">
              {{ type.label }}
            </option>
          </select>
        </div>

        <!-- Date Range -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">From Date</label>
          <input
            v-model="fromDate"
            type="date"
            class="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">To Date</label>
          <input
            v-model="toDate"
            type="date"
            class="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <!-- Clear Filters Button -->
      <div class="mt-4">
        <button
          @click="clearFilters"
          class="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors text-sm"
        >
          Clear Filters
        </button>
      </div>
    </div>

    <!-- Selected Staff Info & Leave Balance -->
    <div v-if="selectedStaffMember" class="p-6 bg-gray-50 border-b border-gray-200">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Staff Details -->
        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-3">Staff Details</h3>
          <div class="bg-white p-4 rounded-lg shadow-sm">
            <div class="grid grid-cols-2 gap-3 text-sm">
              <div><span class="font-medium text-gray-600">Name:</span> {{ selectedStaffMember.name }}</div>
              <div><span class="font-medium text-gray-600">ID:</span> {{ selectedStaffMember.user_id }}</div>
              <div><span class="font-medium text-gray-600">Position:</span> {{ selectedStaffMember.position }}</div>
              <div><span class="font-medium text-gray-600">Department:</span> {{ selectedStaffMember.department }}</div>
            </div>
          </div>
        </div>

        <!-- Leave Balance Summary -->
        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-3">Leave Balance & Usage</h3>
          <div class="bg-white p-4 rounded-lg shadow-sm">
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div class="text-center p-3 bg-blue-50 rounded-lg">
                <div class="text-2xl font-bold text-blue-600">{{ leaveStats.totalLeaves }}</div>
                <div class="text-gray-600">Total Leaves</div>
              </div>
              <div class="text-center p-3 bg-green-50 rounded-lg">
                <div class="text-2xl font-bold text-green-600">{{ leaveStats.approvedLeaves }}</div>
                <div class="text-gray-600">Approved</div>
              </div>
              <div class="text-center p-3 bg-yellow-50 rounded-lg">
                <div class="text-2xl font-bold text-yellow-600">{{ leaveStats.pendingLeaves }}</div>
                <div class="text-gray-600">Pending</div>
              </div>
              <div class="text-center p-3 bg-red-50 rounded-lg">
                <div class="text-2xl font-bold text-red-600">{{ leaveStats.rejectedLeaves }}</div>
                <div class="text-gray-600">Rejected</div>
              </div>
            </div>

            <!-- View Detailed Balance Button -->
            <div class="mt-4 text-center">
              <button
                @click="showDetailedBalance = !showDetailedBalance"
                class="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm"
              >
                {{ showDetailedBalance ? 'Hide' : 'Show' }} CSC Leave Balance Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Detailed Leave Balance Dashboard -->
    <div v-if="selectedStaffMember && showDetailedBalance" class="p-6 bg-gray-50 border-b border-gray-200">
      <CSCLeaveBalanceDashboard :staff="selectedStaffMember" />
    </div>

    <!-- Leave History Table -->
    <div class="p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-semibold text-gray-800">
          Leave Records
          <span v-if="canSearchAllStaff && !selectedStaffMember" class="text-sm text-gray-500 ml-2">
            ({{ filteredLeaveRecords.length }} total records)
          </span>
          <span v-else-if="selectedStaffMember" class="text-sm text-gray-500 ml-2">
            ({{ filteredLeaveRecords.length }} records for {{ selectedStaffMember.name }})
          </span>
        </h3>
        <div class="text-sm text-gray-500">
          Showing {{ Math.min(currentPage * pageSize, filteredLeaveRecords.length) }} of {{ filteredLeaveRecords.length }} records
        </div>
      </div>

      <!-- Records Table Component -->
      <div v-if="filteredLeaveRecords.length > 0">
        <RecordsTable
          :records="filteredLeaveRecords"
          :current-page="currentPage"
          :total-pages="totalPages"
          :total-records="filteredLeaveRecords.length"
          :actions="tableActions"
          title="Leave History Records"
          :show-select-column="false"
          :show-status="true"
          :show-reason="true"
          :show-status-summary="false"
          :show-bulk-actions="false"
          :page-size="pageSize"
          empty-state-message="No leave records found for the selected filters."
          @page-change="handlePageChange"
          @action-click="handleActionClick"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <div v-if="!selectedStaffMember && canSearchAllStaff" class="text-lg flex items-center justify-center">
          <DocumentTextIcon class="w-6 h-6 mr-2" />
          All leave records loaded. Use filters or search to narrow results.
        </div>
        <div v-else-if="!selectedStaffMember" class="text-lg flex items-center justify-center">
          <UserIcon class="w-6 h-6 mr-2" />
          Select a staff member to view their leave history
        </div>
        <div v-else class="text-lg flex items-center justify-center">
          <DocumentTextIcon class="w-6 h-6 mr-2" />
          No leave records found for the selected filters
        </div>
      </div>
    </div>
  </div>

  <!-- Leave Details Modal -->
  <div
    v-if="selectedLeaveRecord"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    @click="closeModal"
  >
    <div
      class="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full mx-4"
      @click.stop
    >
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-semibold">Leave Details</h3>
        <button
          @click="closeModal"
          class="text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          ×
        </button>
      </div>
      <div class="space-y-3 text-sm">
        <div><strong>Reference No:</strong> {{ selectedLeaveRecord.RequestId }}</div>
        <div><strong>Staff Name:</strong> {{ selectedLeaveRecord.StaffName }}</div>
        <div><strong>Leave Type:</strong> {{ getLeaveTypeLabel(selectedLeaveRecord.LeaveType) }}</div>
        <div><strong>Duration:</strong> {{ formatDate(selectedLeaveRecord.StartDate) }} to {{ formatDate(selectedLeaveRecord.EndDate) }}</div>
        <div><strong>Days:</strong> {{ selectedLeaveRecord.DurationDays || calculateDuration(selectedLeaveRecord.StartDate, selectedLeaveRecord.EndDate) }}</div>
        <div><strong>Status:</strong> {{ getStatusLabel(selectedLeaveRecord.Status) }}</div>
        <div v-if="selectedLeaveRecord.Reason"><strong>Reason:</strong> {{ selectedLeaveRecord.Reason }}</div>
        <div><strong>Applied On:</strong> {{ formatDate(selectedLeaveRecord.RequestedOn) }}</div>
        <div v-if="selectedLeaveRecord.ApprovedOn"><strong>Approved On:</strong> {{ formatDate(selectedLeaveRecord.ApprovedOn) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useDataStore } from '@/stores/dataStore'
import { useAuthStore } from '@/stores/authStore'
import { useLeaveRecordsStore } from '@/stores/data/leaveRecords'
import type { User } from '@/types/user'
import CSCLeaveBalanceDashboard from './CSCLeaveBalanceDashboard.vue'
import { UserIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'
import type { Staff, AppSheetLeaveRecord } from '@/types'
import RecordsTable from './RecordsTable.vue'
import { getLeaveRecordsForStaff } from '@/utils/leaveHelpers'

// Props
interface Props {
  staffOnly?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  staffOnly: false
})

// Stores
const dataStore = useDataStore()
const authStore = useAuthStore()
const leaveStore = useLeaveRecordsStore()

// Reactive state
const searchQuery = ref('')
const selectedStaffMember = ref<Staff | null>(null)
const selectedLeaveType = ref('')
const fromDate = ref('')
const toDate = ref('')
const selectedLeaveRecord = ref<AppSheetLeaveRecord | null>(null)
const currentPage = ref(1)
const pageSize = 10
const showDetailedBalance = ref(false)

// RecordsTable configuration - dynamically include Delete for admin users
const tableActions = computed(() => {
  const actions = [
    {
      label: 'View Details',
      class: 'bg-green-50 text-green-800 border border-green-300 hover:bg-green-100 font-medium',
      action: 'view',
      tooltip: 'View detailed leave information'
    }
  ]

  // Add Delete action for admin users only
  if (canSearchAllStaff.value) {
    actions.push({
      label: 'Delete',
      class: 'bg-red-50 text-red-800 border border-red-300 hover:bg-red-100 font-medium hover:text-red-900',
      action: 'delete',
      tooltip: 'Permanently delete this leave record (Admin only)'
    })
  }

  return actions
})

// Table event handlers
const handlePageChange = (page: number) => {
  currentPage.value = page
}

const handleActionClick = (action: string, index: number) => {
  const actualIndex = (currentPage.value - 1) * pageSize + index
  const record = filteredLeaveRecords.value[actualIndex]

  if (action === 'view') {
    viewLeaveDetails(record)
  } else if (action === 'delete' && canSearchAllStaff.value) {
    deleteLeaveRecord(record)
  }
}

// Check if user has search permissions
const canSearchAllStaff = computed(() => {
  // If staffOnly prop is true, disable search for all staff
  if (props.staffOnly) return false

  const role = authStore.currentUser?.role
  return ['administrator', 'leading_teacher', 'principal', 'developer', 'hr', 'administrative_officer'].includes(role || '')
})

// Leave types mapping for new system
const leaveTypes = [
  { value: 'Family Leave', label: 'Family Responsibility Leave' },
  { value: 'Salaam', label: 'Sick Leave' },
  { value: 'Salaam w/ MC', label: 'Sick Leave (MC)' },
  { value: 'Annual Leave', label: 'Annual Leave' },
  { value: 'Maternity Leave', label: 'Maternity Leave' },
  { value: 'Paternity Leave', label: 'Paternity Leave' },
  { value: 'Hajj', label: 'Hajj Leave' },
  { value: 'Umra', label: 'Umra Leave' }
]

// Computed properties
const staffList = computed(() => {
  return canSearchAllStaff.value ? dataStore.staffList : []
})

const filteredStaff = computed(() => {
  if (!searchQuery.value || !canSearchAllStaff.value) return []
  return staffList.value.filter(staff =>
    staff.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    staff.user_id.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const users = ref<User[]>([])

// Load synced leave records from the new leave management system
const rawLeaveRecords = computed(() => {
  console.log('🔍 Debug rawLeaveRecords:', {
    selectedStaff: selectedStaffMember.value,
    totalSyncedRecords: leaveStore.syncedRecords.length,
    totalUsers: users.value.length,
    canSearchAllStaff: canSearchAllStaff.value
  })

  // For admin users: show all records if no staff is selected, or filtered records if staff is selected
  if (canSearchAllStaff.value) {
    if (!selectedStaffMember.value) {
      console.log('✅ Admin user - showing all synced records:', leaveStore.syncedRecords.length)
      return leaveStore.syncedRecords
    } else {
      // Admin selected a specific staff member - filter by that staff
      const filtered = getLeaveRecordsForStaff(
        selectedStaffMember.value,
        users.value,
        leaveStore.syncedRecords
      )
      console.log('✅ Admin user - filtered records for selected staff:', filtered.length, filtered)
      return filtered
    }
  }

  // For staff users: must have a staff member selected (should be auto-selected)
  if (!selectedStaffMember.value) {
    console.log('⚠️ Staff user - no staff member selected, returning empty array')
    return []
  }

  // Use helper function for staff-to-leave mapping
  const filtered = getLeaveRecordsForStaff(
    selectedStaffMember.value,
    users.value,
    leaveStore.syncedRecords
  )

  console.log('✅ Staff user - filtered records using helper function:', filtered.length, filtered)
  return filtered
})

const filteredLeaveRecords = computed(() => {
  let records = rawLeaveRecords.value

  // Filter by leave type
  if (selectedLeaveType.value) {
    records = records.filter(record => record.LeaveType === selectedLeaveType.value)
  }

  // Filter by date range
  if (fromDate.value) {
    records = records.filter(record => {
      if (!record.StartDate) return false
      const startDate = record.StartDate.includes('/')
        ? record.StartDate.split('/').reverse().join('-')
        : record.StartDate
      return new Date(startDate) >= new Date(fromDate.value)
    })
  }

  if (toDate.value) {
    records = records.filter(record => {
      const endDate = record.EndDate || record.StartDate
      if (!endDate) return false
      const formattedEndDate = endDate.includes('/')
        ? endDate.split('/').reverse().join('-')
        : endDate
      return new Date(formattedEndDate) <= new Date(toDate.value)
    })
  }

  // Sort by request date (newest first)
  return records.sort((a, b) => {
    const dateA = new Date(a.RequestedOn || '1970-01-01')
    const dateB = new Date(b.RequestedOn || '1970-01-01')
    return dateB.getTime() - dateA.getTime()
  })
})

const leaveStats = computed(() => {
  const records = rawLeaveRecords.value
  return {
    totalLeaves: records.length,
    approvedLeaves: records.filter(r => r.Status === 'Complete').length,
    pendingLeaves: records.filter(r => r.Status === 'Pending').length,
    rejectedLeaves: records.filter(r => r.Status === 'Reject').length
  }
})

const totalPages = computed(() => Math.ceil(filteredLeaveRecords.value.length / pageSize))

// Methods
const selectStaff = (staff: Staff) => {
  selectedStaffMember.value = staff
  searchQuery.value = ''
  currentPage.value = 1
}

const clearFilters = () => {
  selectedLeaveType.value = ''
  fromDate.value = ''
  toDate.value = ''
  currentPage.value = 1
}

const getLeaveTypeLabel = (type: string): string => {
  const leaveType = leaveTypes.find(lt => lt.value === type)
  return leaveType ? leaveType.label : type
}

const getStatusLabel = (status: string): string => {
  const statusMap: Record<string, string> = {
    'Complete': 'Approved',
    'Pending': 'Pending',
    'Reject': 'Rejected'
  }
  return statusMap[status] || status
}

const formatDate = (dateStr: string | null | undefined): string => {
  if (!dateStr) return 'N/A'
  try {
    // Handle DD/MM/YYYY format from AppSheet data
    if (dateStr.includes('/')) {
      const [day, month, year] = dateStr.split('/')
      const date = new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`)
      return date.toLocaleDateString('en-GB')
    }
    // Handle ISO date format
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-GB')
  } catch {
    return dateStr
  }
}

const calculateDuration = (startDate: string | null | undefined, endDate: string | null | undefined): number => {
  if (!startDate) return 0

  const parseDate = (dateStr: string): Date => {
    if (dateStr.includes('/')) {
      const [day, month, year] = dateStr.split('/')
      return new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`)
    }
    return new Date(dateStr)
  }

  const start = parseDate(startDate)
  const end = parseDate(endDate || startDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
}

const viewLeaveDetails = (record: AppSheetLeaveRecord) => {
  selectedLeaveRecord.value = record
}

const closeModal = () => {
  selectedLeaveRecord.value = null
}

// Delete leave record (admin only)
const deleteLeaveRecord = async (record: AppSheetLeaveRecord) => {
  if (!canSearchAllStaff.value) {
    console.warn('Delete action not allowed for non-admin users')
    return
  }

  const staffName = record.StaffName || 'Unknown Staff'
  const leaveType = getLeaveTypeLabel(record.LeaveType)
  const startDate = formatDate(record.StartDate)
  const endDate = formatDate(record.EndDate)

  const confirmMessage = `⚠️ DELETE LEAVE RECORD ⚠️

Staff: ${staffName}
Leave Type: ${leaveType}
Duration: ${startDate} to ${endDate}
Status: ${getStatusLabel(record.Status)}

This will permanently delete this leave record from the system.
This action cannot be undone.

Are you sure you want to continue?`

  const confirmDelete = confirm(confirmMessage)

  if (!confirmDelete) return

  try {
    // Debug: Log the record details before deletion
    const recordWithId = record as AppSheetLeaveRecord & { id?: string }
    console.log('🗑️ Attempting to delete record:', {
      RequestId: record.RequestId,
      StaffName: record.StaffName,
      hasFirebaseId: !!recordWithId.id,
      firebaseId: recordWithId.id
    })
    
    // Delete from the store (which will handle IndexedDB and Firebase)
    await leaveStore.deleteSyncedRecord(record.RequestId)

    // Force refresh to update the UI
    await leaveStore.loadSyncedLeaveRecords(undefined, undefined, undefined, true)

    console.log('Leave record deleted successfully:', record.RequestId)

    // Show success message
    alert(`✅ Leave record deleted successfully!\n\nStaff: ${staffName}\nRecord ID: ${record.RequestId}`)
  } catch (error) {
    console.error('Failed to delete leave record:', error)
    alert(`❌ Failed to delete leave record.\n\nError: ${error instanceof Error ? error.message : 'Unknown error'}\n\nPlease try again.`)
  }
}// Initialize
onMounted(async () => {
  try {
    // Load staff list if user has permissions
    if (canSearchAllStaff.value) {
      await dataStore.loadStaffList()
    } else {
      // Load current user's data only (for staff users or when staffOnly is true)
      const staffId = authStore.currentUser?.staffId
      if (staffId) {
        await dataStore.loadCurrentStaff(staffId)
        if (dataStore.currentStaff) {
          selectedStaffMember.value = dataStore.currentStaff
        }
      } else {
        // Fallback: try to find staff by matching current user
        await dataStore.loadStaffList()
        const currentUserStaff = dataStore.staffList.find(staff =>
          staff.user_id === authStore.currentUser?.staffId ||
          staff.name === authStore.currentUser?.displayName
        )
        if (currentUserStaff) {
          selectedStaffMember.value = currentUserStaff
        }
      }
    }

    // Load users list
    users.value = await dataStore.getUserList()

    // Load synced leave records from the new leave management system
    await leaveStore.loadSyncedLeaveRecords()
    console.log('🚀 Loaded synced leave records:', leaveStore.syncedRecords.length)
    console.log('📋 Sample records:', leaveStore.syncedRecords.slice(0, 2))
    console.log('👤 Selected staff member:', selectedStaffMember.value)
  } catch (error) {
    console.error('❌ Failed to initialize leave history view:', error)
  }
})
</script>
