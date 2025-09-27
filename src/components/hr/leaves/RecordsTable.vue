<template>
  <div>
    <!-- Table Container -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 overflow-hidden">
      <!-- Table Header -->
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
            {{ title }}
          </h3>
          <span class="text-sm text-gray-600 dark:text-gray-300">
            {{ totalRecords }} records
          </span>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-600">
              <th v-if="showSelectColumn" class="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  @change="toggleSelectAll"
                  class="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Request ID
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Staff Name
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Leave Type
              </th>
              <th v-if="showStatus" class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Status
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Start Date
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                End Date
              </th>
              <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Duration
              </th>
              <th v-if="showReason" class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-200">
                Reason
              </th>
              <th class="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-200">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-600">
            <tr
              v-for="(record, index) in records"
              :key="record.RequestId || index"
              class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <td v-if="showSelectColumn" class="px-4 py-3">
                <input
                  type="checkbox"
                  :checked="selectedRecords.has(index)"
                  @change="toggleSelect(index)"
                  class="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center">
                  <span class="text-sm text-gray-900 dark:text-white">
                    {{ record.RequestId || 'N/A' }}
                  </span>
                </div>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-gray-900 dark:text-white">
                  {{ record.StaffName || 'Unknown' }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-gray-900 dark:text-gray-300">
                  {{ record.LeaveType || 'Unknown' }}
                </span>
              </td>
              <td v-if="showStatus" class="px-4 py-3">
                <span class="text-sm text-gray-900 dark:text-gray-300">
                  {{ record.Status || 'Unknown' }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-gray-900 dark:text-gray-300">
                  {{ formatDisplayDate(record.StartDate) }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-gray-900 dark:text-gray-300">
                  {{ formatDisplayDate(record.EndDate) }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm text-gray-900 dark:text-gray-300">
                  {{ calculateDuration(record.StartDate, record.EndDate) }}
                </span>
              </td>
              <td v-if="showReason" class="px-4 py-3 max-w-xs">
                <div class="text-sm text-gray-600 dark:text-gray-400 truncate" :title="record.Reason">
                  {{ record.Reason || 'No reason provided' }}
                </div>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-center space-x-2">
                  <button
                    v-for="action in actions"
                    :key="action.action"
                    @click="handleAction(action.action, index, record)"
                    :title="action.tooltip || action.label"
                    :class="[
                      'px-3 py-1 text-sm font-medium rounded',
                      action.class
                    ]"
                  >
                    {{ action.label }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="records.length === 0" class="text-center py-12">
          <div class="text-gray-400 dark:text-gray-500 mb-3">
            <svg class="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 48 48">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M34 40h10v-4a6 6 0 00-10.712-3.714M34 40H14m20 0v-4a9.971 9.971 0 00-.712-3.714M14 40H4v-4a6 6 0 0110.712-3.714M14 40v-4a9.971 9.971 0 01.712-3.714m0 0A9.973 9.973 0 0118 32a9.973 9.973 0 013.288 4.286m0 0A9.971 9.971 0 0114 40v-4z"/>
            </svg>
          </div>
          <h3 class="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">No records found</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ emptyStateMessage || 'There are no leave records to display.' }}</p>
        </div>
      </div>
    </div>

    <!-- Simplified Pagination -->
    <div v-if="totalPages > 1" class="mt-6 flex justify-between items-center">
      <div class="flex items-center space-x-4">
        <div class="text-sm text-gray-700 dark:text-gray-300">
          Page {{ currentPage }} of {{ totalPages }}
        </div>
        <div v-if="showBulkActions && selectedRecords.size > 0" class="flex items-center space-x-2">
          <span class="text-sm text-green-600 dark:text-green-400 font-medium">
            {{ selectedRecords.size }} selected
          </span>
          <button
            v-for="bulkAction in bulkActions"
            :key="bulkAction.action"
            @click="handleBulkAction(bulkAction.action)"
            :class="['px-3 py-1 text-sm font-medium rounded', bulkAction.class]"
          >
            {{ bulkAction.label }}
          </button>
        </div>
      </div>
      <div class="flex items-center space-x-2">
        <button
          @click="$emit('page-change', currentPage - 1)"
          :disabled="currentPage <= 1"
          class="px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <span class="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">
          {{ currentPage }} / {{ totalPages }}
        </span>
        <button
          @click="$emit('page-change', currentPage + 1)"
          :disabled="currentPage >= totalPages"
          class="px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'

// Props with enhanced configuration
const props = withDefaults(defineProps<{
  records: AppSheetLeaveRecord[]
  currentPage: number
  totalPages: number
  totalRecords?: number
  title?: string
  actions: Array<{
    label: string
    class: string
    action: string
    tooltip?: string
  }>
  bulkActions?: Array<{
    label: string
    class: string
    action: string
  }>
  showSelectColumn?: boolean
  showStatus?: boolean
  showReason?: boolean
  showStatusSummary?: boolean
  showBulkActions?: boolean
  emptyStateMessage?: string
  pageSize?: number
}>(), {
  totalRecords: 0,
  title: 'Records',
  bulkActions: () => [],
  showSelectColumn: false,
  showStatus: true,
  showReason: true,
  showStatusSummary: false,
  showBulkActions: false,
  emptyStateMessage: '',
  pageSize: 20
})

// Emits
const emit = defineEmits<{
  'page-change': [page: number]
  'edit-record': [index: number]
  'action-click': [action: string, index: number, record: AppSheetLeaveRecord]
  'bulk-action': [action: string, selectedIndexes: number[]]
  'selection-change': [selectedIndexes: number[]]
}>()

// Selection state
const selectedRecords = ref<Set<number>>(new Set())

// Computed properties
const allSelected = computed(() => {
  return props.records.length > 0 && selectedRecords.value.size === props.records.length
})

// Selection methods
const toggleSelectAll = () => {
  if (allSelected.value) {
    selectedRecords.value.clear()
  } else {
    selectedRecords.value = new Set(props.records.map((_, index) => index))
  }
  emit('selection-change', Array.from(selectedRecords.value))
}

const toggleSelect = (index: number) => {
  if (selectedRecords.value.has(index)) {
    selectedRecords.value.delete(index)
  } else {
    selectedRecords.value.add(index)
  }
  emit('selection-change', Array.from(selectedRecords.value))
}

// Action handlers
const handleAction = (action: string, index: number, record: AppSheetLeaveRecord) => {
  if (action === 'edit' || action === 'view') {
    emit('edit-record', index)
  }
  emit('action-click', action, index, record)
}

const handleBulkAction = (action: string) => {
  const selectedIndexes = Array.from(selectedRecords.value)
  emit('bulk-action', action, selectedIndexes)
  selectedRecords.value.clear()
  emit('selection-change', [])
}

// Utility methods
const formatDisplayDate = (dateStr: string | null | undefined): string => {
  if (!dateStr || dateStr === '' || dateStr === 'null') return 'Not set'

  try {
    // Handle dd/MM/yyyy format
    if (dateStr.includes('/')) {
      const parts = dateStr.split('/')
      if (parts.length === 3) {
        const [day, month, year] = parts
        const dayNum = parseInt(day, 10)
        const monthNum = parseInt(month, 10)
        const yearNum = parseInt(year, 10)

        if (dayNum > 0 && dayNum <= 31 && monthNum > 0 && monthNum <= 12 && yearNum > 1900) {
          return `${day}/${month}/${year}`
        }
      }
    }

    // Handle yyyy-MM-dd format
    if (dateStr.includes('-')) {
      const parts = dateStr.split('-')
      if (parts.length === 3) {
        const [year, month, day] = parts
        return `${day}/${month}/${year}`
      }
    }

    return dateStr
  } catch {
    return dateStr || 'Invalid date'
  }
}

const calculateDurationDays = (startDate: string | null | undefined, endDate: string | null | undefined): number => {
  if (!startDate || !endDate || startDate === '' || endDate === '' || startDate === 'null' || endDate === 'null') {
    return 0
  }

  try {
    let start: Date
    let end: Date

    // Convert dd/MM/yyyy to Date
    if (startDate.includes('/') && endDate.includes('/')) {
      const startParts = startDate.split('/')
      const endParts = endDate.split('/')

      if (startParts.length === 3 && endParts.length === 3) {
        start = new Date(parseInt(startParts[2]), parseInt(startParts[1]) - 1, parseInt(startParts[0]))
        end = new Date(parseInt(endParts[2]), parseInt(endParts[1]) - 1, parseInt(endParts[0]))
      } else {
        return 0
      }
    } else {
      start = new Date(startDate)
      end = new Date(endDate)
    }

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return 0
    }

    const diffTime = Math.abs(end.getTime() - start.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
  } catch {
    return 0
  }
}

const calculateDuration = (startDate: string | null | undefined, endDate: string | null | undefined): string => {
  const days = calculateDurationDays(startDate, endDate)

  if (days <= 0) return 'Unknown'
  if (days === 1) return '1 day'
  return `${days} days`
}
</script>
