<template>
  <div class="bg-white rounded-lg shadow-md">
    <!-- Header -->
    <div class="bg-green-600 text-white p-4 rounded-t-lg">
      <h2 class="text-xl font-semibold">Staff Leave History Management</h2>
      <p class="text-green-100 text-sm mt-1">Search, filter, and manage staff leave records</p>
    </div>

    <!-- Search and Filters Section -->
    <div class="p-6 border-b border-gray-200">
      <!-- Staff Search -->
      <div class="mb-4">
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
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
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

        <!-- Status Filter -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            v-model="selectedStatus"
            class="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
          >
            <option value="">All Statuses</option>
            <option value="Complete">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Reject">Rejected</option>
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
          <span v-if="selectedStaffMember" class="text-sm text-gray-500 ml-2">
            ({{ filteredLeaveRecords.length }} records)
          </span>
        </h3>
        <div class="text-sm text-gray-500">
          Showing {{ Math.min(currentPage * pageSize, filteredLeaveRecords.length) }} of {{ filteredLeaveRecords.length }} records
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border border-gray-300 bg-white">
          <thead class="bg-green-600 text-white">
            <tr>
              <th class="border border-gray-300 p-3 text-left text-sm font-medium">Reference No</th>
              <th class="border border-gray-300 p-3 text-left text-sm font-medium">Leave Type</th>
              <th class="border border-gray-300 p-3 text-left text-sm font-medium">Start Date</th>
              <th class="border border-gray-300 p-3 text-left text-sm font-medium">End Date</th>
              <th class="border border-gray-300 p-3 text-center text-sm font-medium">Days</th>
              <th class="border border-gray-300 p-3 text-center text-sm font-medium">Status</th>
              <th class="border border-gray-300 p-3 text-center text-sm font-medium">Applied On</th>
              <th class="border border-gray-300 p-3 text-center text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="paginatedRecords.length === 0">
              <td colspan="8" class="border border-gray-300 p-8 text-center text-gray-500">
                <div v-if="!selectedStaffMember" class="text-lg flex items-center justify-center">
                  <UserIcon class="w-6 h-6 mr-2" />
                  Select a staff member to view their leave history
                </div>
                <div v-else class="text-lg flex items-center justify-center">
                  <DocumentTextIcon class="w-6 h-6 mr-2" />
                  No leave records found for the selected filters
                </div>
              </td>
            </tr>
            <tr v-for="record in paginatedRecords" :key="record.id" class="hover:bg-gray-50">
              <td class="border border-gray-300 p-3 text-sm">{{ record.id }}</td>
              <td class="border border-gray-300 p-3 text-sm">
                <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  {{ getLeaveTypeLabel(record.leaveType) }}
                </span>
              </td>
              <td class="border border-gray-300 p-3 text-sm">{{ formatDate(record.startDate) }}</td>
              <td class="border border-gray-300 p-3 text-sm">{{ formatDate(record.endDate) }}</td>
              <td class="border border-gray-300 p-3 text-center text-sm font-medium">
                {{ record.durationDays || calculateDuration(record.startDate, record.endDate) }}
              </td>
              <td class="border border-gray-300 p-3 text-center">
                <span
                  :class="getStatusBadgeClass(record.status)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ getStatusLabel(record.status) }}
                </span>
              </td>
              <td class="border border-gray-300 p-3 text-center text-sm">
                {{ formatDate(record.requestedOn) }}
              </td>
              <td class="border border-gray-300 p-3 text-center">
                <button
                  @click="viewLeaveDetails(record)"
                  class="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                >
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="mt-6 flex justify-between items-center">
        <div class="text-sm text-gray-600">
          Page {{ currentPage }} of {{ totalPages }}
        </div>
        <div class="flex gap-2">
          <button
            @click="currentPage = Math.max(1, currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="currentPage = page"
            :class="[
              'px-3 py-1 rounded text-sm',
              page === currentPage
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]"
          >
            {{ page }}
          </button>
          <button
            @click="currentPage = Math.min(totalPages, currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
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
        <div><strong>Reference No:</strong> {{ selectedLeaveRecord.id }}</div>
        <div><strong>Staff Name:</strong> {{ selectedLeaveRecord.staffName }}</div>
        <div><strong>Leave Type:</strong> {{ getLeaveTypeLabel(selectedLeaveRecord.leaveType) }}</div>
        <div><strong>Duration:</strong> {{ formatDate(selectedLeaveRecord.startDate) }} to {{ formatDate(selectedLeaveRecord.endDate) }}</div>
        <div><strong>Days:</strong> {{ selectedLeaveRecord.durationDays || calculateDuration(selectedLeaveRecord.startDate, selectedLeaveRecord.endDate) }}</div>
        <div><strong>Status:</strong> {{ getStatusLabel(selectedLeaveRecord.status) }}</div>
        <div v-if="selectedLeaveRecord.reason"><strong>Reason:</strong> {{ selectedLeaveRecord.reason }}</div>
        <div><strong>Applied On:</strong> {{ formatDate(selectedLeaveRecord.requestedOn) }}</div>
        <div v-if="selectedLeaveRecord.approvedOn"><strong>Approved On:</strong> {{ formatDate(selectedLeaveRecord.approvedOn) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useDataStore } from '@/stores/dataStore'
import { useAuthStore } from '@/stores/authStore'
import { getLeavesForStaffByField } from '@/composables/useLeaveMapping'
import { getUserAndEmailForStaff } from '@/composables/useStaffUserEmail'
import type { User } from '@/types/user'
import CSCLeaveBalanceDashboard from './CSCLeaveBalanceDashboard.vue'
import { UserIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'
import type { Staff, NormalizedLeave } from '@/types'

// Stores
const dataStore = useDataStore()
const authStore = useAuthStore()

// Reactive state
const searchQuery = ref('')
const selectedStaffMember = ref<Staff | null>(null)
const selectedLeaveType = ref('')
const selectedStatus = ref('')
const fromDate = ref('')
const toDate = ref('')
const selectedLeaveRecord = ref<NormalizedLeave | null>(null)
const currentPage = ref(1)
const pageSize = 10
const showDetailedBalance = ref(false)

// Check if user has search permissions
const canSearchAllStaff = computed(() => {
  const role = authStore.currentUser?.role
  return ['administrator', 'leading_teacher', 'principal', 'developer', 'hr', 'administrative_officer'].includes(role || '')
})

// Leave types mapping
const leaveTypes = [
  { value: 'Family Leave', label: 'Family Responsibility Leave' },
  { value: 'Salaam', label: 'Sick Leave' },
  { value: 'Salaam w/ MC', label: 'Sick Leave (MC)' },
  { value: 'Annual Leave', label: 'Annual Leave' },
  { value: 'Maternity Leave', label: 'Maternity Leave' },
  { value: 'Paternity Leave', label: 'Paternity Leave' },
  { value: 'Hajj', label: 'Hajj Leave' },
  { value: 'Umra', label: 'Umra Leave' },
  { value: 'Special Family Health Leave', label: 'Special Family Health Leave' },
  { value: 'Bereavement Leave', label: 'Bereavement Leave' },
  { value: 'Suspension', label: 'Suspension' },
  { value: 'Unpaid Leave', label: 'Unpaid Leave' }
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
onMounted(async () => {
  if (canSearchAllStaff.value) {
    await dataStore.loadStaffList()
  } else {
    // Load current user's data only
    const staffId = authStore.currentUser?.staffId
    if (staffId) {
      await dataStore.loadCurrentStaff(staffId)
      if (dataStore.currentStaff) {
        selectedStaffMember.value = dataStore.currentStaff
      }
    }
  }
  users.value = await dataStore.getUserList()
})

const mappedUserAndEmail = computed(() => {
  if (!selectedStaffMember.value) return { user: null, email: null }
  return getUserAndEmailForStaff(selectedStaffMember.value.user_id, users.value)
})

const rawLeaveRecords = computed(() => {
  if (!mappedUserAndEmail.value.email) return []
  return getLeavesForStaffByField(mappedUserAndEmail.value.email, 'RequestedBy')
})

const filteredLeaveRecords = computed(() => {
  let records = rawLeaveRecords.value

  // Filter by leave type
  if (selectedLeaveType.value) {
    records = records.filter(record => record.leaveType === selectedLeaveType.value)
  }

  // Filter by status
  if (selectedStatus.value) {
    records = records.filter(record => record.status === selectedStatus.value)
  }

  // Filter by date range
  if (fromDate.value) {
    records = records.filter(record => {
      if (!record.startDate) return false
      return new Date(record.startDate) >= new Date(fromDate.value)
    })
  }

  if (toDate.value) {
    records = records.filter(record => {
      if (!record.endDate && !record.startDate) return false
      const endDate = record.endDate || record.startDate
      return new Date(endDate!) <= new Date(toDate.value)
    })
  }

  // Sort by request date (newest first)
  return records.sort((a, b) => {
    const dateA = new Date(a.requestedOn || '1970-01-01')
    const dateB = new Date(b.requestedOn || '1970-01-01')
    return dateB.getTime() - dateA.getTime()
  })
})

const leaveStats = computed(() => {
  const records = rawLeaveRecords.value
  return {
    totalLeaves: records.length,
    approvedLeaves: records.filter(r => r.status === 'Complete').length,
    pendingLeaves: records.filter(r => r.status === 'Pending').length,
    rejectedLeaves: records.filter(r => r.status === 'Reject').length
  }
})

const totalPages = computed(() => Math.ceil(filteredLeaveRecords.value.length / pageSize))

const paginatedRecords = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return filteredLeaveRecords.value.slice(start, end)
})

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(totalPages.value, start + 4)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

// Methods
const selectStaff = (staff: Staff) => {
  selectedStaffMember.value = staff
  searchQuery.value = ''
  currentPage.value = 1
}

const clearFilters = () => {
  selectedLeaveType.value = ''
  selectedStatus.value = ''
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

const getStatusBadgeClass = (status: string): string => {
  const classes: Record<string, string> = {
    'Complete': 'bg-green-100 text-green-800',
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Reject': 'bg-red-100 text-red-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const formatDate = (dateStr: string | null | undefined): string => {
  if (!dateStr) return 'N/A'
  try {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-GB')
  } catch {
    return dateStr
  }
}

const calculateDuration = (startDate: string | null | undefined, endDate: string | null | undefined): number => {
  if (!startDate) return 0
  const start = new Date(startDate)
  const end = new Date(endDate || startDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
}

const viewLeaveDetails = (record: NormalizedLeave) => {
  selectedLeaveRecord.value = record
}

const closeModal = () => {
  selectedLeaveRecord.value = null
}

// Initialize
onMounted(async () => {
  if (canSearchAllStaff.value) {
    await dataStore.loadStaffList()
  } else {
    // Load current user's data only
    const staffId = authStore.currentUser?.staffId
    if (staffId) {
      await dataStore.loadCurrentStaff(staffId)
      if (dataStore.currentStaff) {
        selectedStaffMember.value = dataStore.currentStaff
      }
    }
  }
})
</script>
