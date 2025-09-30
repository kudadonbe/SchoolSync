<template>
  <div class="attendance-exceptions-view">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
            Attendance Exceptions
          </h2>
          <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Review attendance discrepancies and missing punch records requiring attention
          </p>
        </div>

        <!-- Refresh Data Button -->
        <button
          @click="refreshExceptions"
          class="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          Refresh Data
        </button>
      </div>
    </div>

    <!-- Exception Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-red-600 dark:text-red-400">{{ exceptionCounts.missingPunches }}</div>
        <div class="text-sm text-red-700 dark:text-red-300">Missing Punches</div>
      </div>
      <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{{ exceptionCounts.incompleteRecords }}</div>
        <div class="text-sm text-yellow-700 dark:text-yellow-300">Incomplete Records</div>
      </div>
      <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-blue-600 dark:text-blue-400">{{ exceptionCounts.lateArrivals }}</div>
        <div class="text-sm text-blue-700 dark:text-blue-300">Late Arrivals</div>
      </div>
      <div class="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
        <div class="text-2xl font-bold text-purple-600 dark:text-purple-400">{{ exceptionCounts.earlyDepartures }}</div>
        <div class="text-sm text-purple-700 dark:text-purple-300">Early Departures</div>
      </div>
    </div>

    <!-- Filters and Search -->
    <div class="mb-6 flex flex-col sm:flex-row gap-4">
      <div class="flex-1">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by staff name or ID..."
          class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
      </div>
      <div class="flex gap-2">
        <select
          v-model="exceptionTypeFilter"
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Exceptions</option>
          <option value="missing_punch">Missing Punch</option>
          <option value="incomplete_record">Incomplete Record</option>
          <option value="late_arrival">Late Arrival</option>
          <option value="early_departure">Early Departure</option>
          <option value="long_break">Extended Break</option>
        </select>
        <select
          v-model="severityFilter"
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Priorities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>

    <!-- Exceptions List -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          Exception Details
        </h3>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
          <thead class="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Staff Member
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Date
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Exception Type
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Details
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Priority
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
            <tr
              v-for="exception in filteredExceptions"
              :key="exception.id"
              class="hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900 dark:text-white">{{ exception.staffName }}</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">{{ exception.staffId }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ formatDate(exception.date) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <ExceptionTypeBadge :type="exception.type" />
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {{ exception.description }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <PriorityBadge :priority="exception.priority" />
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                <button
                  @click="createCorrection(exception)"
                  class="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                >
                  Create Correction
                </button>
                <span class="text-gray-300 dark:text-gray-600">|</span>
                <button
                  @click="markResolved(exception.id)"
                  class="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Mark Resolved
                </button>
              </td>
            </tr>

            <!-- Empty State -->
            <tr v-if="filteredExceptions.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <div class="text-gray-400 dark:text-gray-500 text-lg mb-2">No exceptions found</div>
                <p class="text-gray-500 dark:text-gray-400 text-sm">
                  {{ searchQuery || exceptionTypeFilter !== 'all' || severityFilter !== 'all'
                     ? 'Try adjusting your filters'
                     : 'All attendance records are complete' }}
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import ExceptionTypeBadge from '@/components/hr/attendance/ExceptionTypeBadge.vue'
import PriorityBadge from '@/components/hr/attendance/PriorityBadge.vue'

// Interface for attendance exceptions
interface AttendanceException {
  id: string
  staffId: string
  staffName: string
  date: string
  type: 'missing_punch' | 'incomplete_record' | 'late_arrival' | 'early_departure' | 'long_break'
  description: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  detectedAt: Date
  resolved: boolean
}

// Mock data for development
const mockExceptions = ref<AttendanceException[]>([
  {
    id: '1',
    staffId: 'STAFF001',
    staffName: 'Ahmed Hassan',
    date: '2025-09-30',
    type: 'missing_punch',
    description: 'Missing check-out punch at end of day',
    priority: 'high',
    detectedAt: new Date('2025-09-30T18:00:00Z'),
    resolved: false
  },
  {
    id: '2',
    staffId: 'STAFF002',
    staffName: 'Aminath Ali',
    date: '2025-09-30',
    type: 'late_arrival',
    description: 'Arrived 25 minutes late (08:25 vs 08:00)',
    priority: 'medium',
    detectedAt: new Date('2025-09-30T08:25:00Z'),
    resolved: false
  },
  {
    id: '3',
    staffId: 'STAFF003',
    staffName: 'Ibrahim Mohamed',
    date: '2025-09-29',
    type: 'incomplete_record',
    description: 'Break-out punch without corresponding break-in',
    priority: 'high',
    detectedAt: new Date('2025-09-29T14:30:00Z'),
    resolved: false
  },
  {
    id: '4',
    staffId: 'STAFF004',
    staffName: 'Mariyam Didi',
    date: '2025-09-29',
    type: 'early_departure',
    description: 'Left 30 minutes early (16:30 vs 17:00)',
    priority: 'medium',
    detectedAt: new Date('2025-09-29T16:30:00Z'),
    resolved: false
  },
  {
    id: '5',
    staffId: 'STAFF005',
    staffName: 'Ali Waheed',
    date: '2025-09-28',
    type: 'long_break',
    description: 'Break duration exceeded policy (90 min vs 60 min max)',
    priority: 'low',
    detectedAt: new Date('2025-09-28T15:00:00Z'),
    resolved: false
  }
])

// Filters and search
const searchQuery = ref('')
const exceptionTypeFilter = ref('all')
const severityFilter = ref('all')

// Exception counts for summary cards
const exceptionCounts = computed(() => {
  const exceptions = mockExceptions.value.filter(e => !e.resolved)
  return {
    missingPunches: exceptions.filter(e => e.type === 'missing_punch').length,
    incompleteRecords: exceptions.filter(e => e.type === 'incomplete_record').length,
    lateArrivals: exceptions.filter(e => e.type === 'late_arrival').length,
    earlyDepartures: exceptions.filter(e => e.type === 'early_departure').length
  }
})

// Filtered exceptions based on search and filters
const filteredExceptions = computed(() => {
  let exceptions = mockExceptions.value.filter(e => !e.resolved)

  // Apply exception type filter
  if (exceptionTypeFilter.value !== 'all') {
    exceptions = exceptions.filter(e => e.type === exceptionTypeFilter.value)
  }

  // Apply severity filter
  if (severityFilter.value !== 'all') {
    exceptions = exceptions.filter(e => e.priority === severityFilter.value)
  }

  // Apply search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    exceptions = exceptions.filter(e =>
      e.staffName.toLowerCase().includes(query) ||
      e.staffId.toLowerCase().includes(query) ||
      e.description.toLowerCase().includes(query)
    )
  }

  // Sort by priority and date
  return exceptions.sort((a, b) => {
    const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 }
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
    if (priorityDiff !== 0) return priorityDiff
    return new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime()
  })
})

// Action handlers
const refreshExceptions = () => {
  console.log('Refreshing exception data...')
  // TODO: Implement refresh logic
}

const createCorrection = (exception: AttendanceException) => {
  console.log('Creating correction for exception:', exception.id)
  // TODO: Integrate with correction form
}

const markResolved = (exceptionId: string) => {
  const exception = mockExceptions.value.find(e => e.id === exceptionId)
  if (exception) {
    exception.resolved = true
  }
}

// Formatting helpers
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Initialize component
onMounted(() => {
  console.log('Attendance Exceptions view mounted')
})
</script>
