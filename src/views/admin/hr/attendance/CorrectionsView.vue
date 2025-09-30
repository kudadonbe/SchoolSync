<template>
  <div class="corrections-view">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
            {{ headerTitle }}
          </h2>
          <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
            {{ headerDescription }}
          </p>
        </div>

        <!-- Create Correction Button (Staff Only) -->
        <button
          v-if="canCreateCorrections"
          @click="showCreateForm = true"
          class="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          + Request Correction
        </button>
      </div>
    </div>

    <!-- Filters and Search -->
    <div class="mb-6 flex flex-col sm:flex-row gap-4">
      <div class="flex-1">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by staff name or reason..."
          class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
      </div>
      <div class="flex gap-2">
        <select
          v-model="statusFilter"
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select
          v-model="typeFilter"
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Types</option>
          <option value="checkIn">Check-In</option>
          <option value="checkOut">Check-Out</option>
          <option value="breakIn">Break-In</option>
          <option value="breakOut">Break-Out</option>
        </select>
      </div>
    </div>

    <!-- Stats Summary -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{{ pendingCount }}</div>
        <div class="text-sm text-yellow-700 dark:text-yellow-300">Pending Review</div>
      </div>
      <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-green-600 dark:text-green-400">{{ approvedCount }}</div>
        <div class="text-sm text-green-700 dark:text-green-300">Approved</div>
      </div>
      <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-red-600 dark:text-red-400">{{ rejectedCount }}</div>
        <div class="text-sm text-red-700 dark:text-red-300">Rejected</div>
      </div>
      <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-blue-600 dark:text-blue-400">{{ totalCount }}</div>
        <div class="text-sm text-blue-700 dark:text-blue-300">Total Requests</div>
      </div>
    </div>

    <!-- Corrections List -->
    <div class="space-y-4">
      <div
        v-for="correction in filteredCorrections"
        :key="correction.id"
        class="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-shadow"
      >
        <CorrectionCard
          :correction="correction"
          :can-approve="canApproveCorrections"
          @approve="handleApprove"
          @reject="handleReject"
          @edit="handleEdit"
        />
      </div>

      <!-- Empty State -->
      <div v-if="filteredCorrections.length === 0" class="text-center py-12">
        <div class="text-gray-400 dark:text-gray-500 text-lg mb-2">No corrections found</div>
        <p class="text-gray-500 dark:text-gray-400 text-sm">
          {{ searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
             ? 'Try adjusting your filters'
             : 'No correction requests have been submitted yet' }}
        </p>
      </div>
    </div>

    <!-- Create Correction Modal Placeholder -->
    <div v-if="showCreateForm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <h3 class="text-lg font-bold mb-4 text-gray-900 dark:text-white">Request Correction</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-4">Correction form will be integrated here</p>
        <div class="flex justify-end gap-2">
          <button
            @click="showCreateForm = false"
            class="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            @click="showCreateForm = false"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'
import CorrectionCard from '@/components/hr/attendance/CorrectionCard.vue'
import type { AttendanceCorrectionLog } from '@/types'

// Mock data for development
const mockCorrections = ref<AttendanceCorrectionLog[]>([
  {
    id: '1',
    staffId: 'STAFF001',
    date: '2025-09-30',
    correctionType: 'checkIn',
    requestedTime: '08:00:00',
    reason: 'Card reader malfunction - unable to scan',
    status: 'pending',
    createdAt: new Date('2025-09-30T10:00:00Z')
  },
  {
    id: '2',
    staffId: 'STAFF002',
    date: '2025-09-29',
    correctionType: 'checkOut',
    requestedTime: '17:00:00',
    reason: 'Emergency call - left immediately',
    status: 'approved',
    reviewedBy: 'ADMIN001',
    reviewedAt: new Date('2025-09-29T18:00:00Z'),
    createdAt: new Date('2025-09-29T17:30:00Z')
  },
  {
    id: '3',
    staffId: 'STAFF003',
    date: '2025-09-28',
    correctionType: 'breakOut',
    requestedTime: '12:30:00',
    reason: 'Forgot to punch for lunch break',
    status: 'rejected',
    reviewedBy: 'ADMIN001',
    reviewedAt: new Date('2025-09-28T16:00:00Z'),
    createdAt: new Date('2025-09-28T14:00:00Z')
  }
])

// Authentication and permissions
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

// Permission checks
const canCreateCorrections = computed(() =>
  hasPrivilege(currentUser.value?.role, 'ATTENDANCE_MANAGEMENT')
)
const canApproveCorrections = computed(() =>
  hasPrivilege(currentUser.value?.role, 'ATTENDANCE_MANAGEMENT')
)

// Header content based on user role
const headerTitle = computed(() => {
  if (canApproveCorrections.value) {
    return 'Correction Requests & Approvals'
  }
  return 'My Correction Requests'
})

const headerDescription = computed(() => {
  if (canApproveCorrections.value) {
    return 'Review and approve attendance correction requests from staff'
  }
  return 'Submit and track your attendance correction requests'
})

// Filters and search
const searchQuery = ref('')
const statusFilter = ref('all')
const typeFilter = ref('all')
const showCreateForm = ref(false)

// Filtered corrections based on search and filters
const filteredCorrections = computed(() => {
  let corrections = mockCorrections.value

  // Filter by user role
  if (!canApproveCorrections.value) {
    corrections = corrections.filter(c => c.staffId === currentUser.value?.uid)
  }

  // Apply status filter
  if (statusFilter.value !== 'all') {
    corrections = corrections.filter(c => c.status === statusFilter.value)
  }

  // Apply type filter
  if (typeFilter.value !== 'all') {
    corrections = corrections.filter(c => c.correctionType === typeFilter.value)
  }

  // Apply search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    corrections = corrections.filter(c =>
      c.reason.toLowerCase().includes(query) ||
      c.staffId.toLowerCase().includes(query)
    )
  }

  return corrections.sort((a, b) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const getTime = (date: any) => {
      if (!date) return 0
      if (typeof date === 'object' && 'toDate' in date) {
        return date.toDate().getTime()
      }
      if (typeof date === 'number') {
        return date * 1000
      }
      return new Date(date).getTime()
    }
    return getTime(b.createdAt) - getTime(a.createdAt)
  })
})

// Stats computed properties
const pendingCount = computed(() =>
  filteredCorrections.value.filter(c => c.status === 'pending').length
)
const approvedCount = computed(() =>
  filteredCorrections.value.filter(c => c.status === 'approved').length
)
const rejectedCount = computed(() =>
  filteredCorrections.value.filter(c => c.status === 'rejected').length
)
const totalCount = computed(() => filteredCorrections.value.length)

// Action handlers
const handleApprove = (correctionId: string) => {
  const correction = mockCorrections.value.find(c => c.id === correctionId)
  if (correction) {
    correction.status = 'approved'
    correction.reviewedBy = currentUser.value?.uid
    correction.reviewedAt = new Date()
  }
}

const handleReject = (correctionId: string) => {
  const correction = mockCorrections.value.find(c => c.id === correctionId)
  if (correction) {
    correction.status = 'rejected'
    correction.reviewedBy = currentUser.value?.uid
    correction.reviewedAt = new Date()
  }
}

const handleEdit = (correctionId: string) => {
  console.log('Edit correction:', correctionId)
  // TODO: Implement edit functionality
}
</script>
