<template>
  <div class="correction-card">
    <div class="flex items-start justify-between">
      <!-- Correction Details -->
      <div class="flex-1">
        <div class="flex items-center gap-3 mb-2">
          <span class="text-sm font-medium text-gray-900 dark:text-white">
            {{ formatStaffId(correction.staffId) }}
          </span>
          <span class="text-xs text-gray-500 dark:text-gray-400">•</span>
          <span class="text-sm text-gray-600 dark:text-gray-300">
            {{ formatDate(correction.date) }}
          </span>
          <StatusBadge :status="correction.status" />
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
          <div>
            <span class="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Type</span>
            <div class="text-sm font-medium text-gray-900 dark:text-white capitalize">
              {{ formatCorrectionType(correction.correctionType) }}
            </div>
          </div>
          <div>
            <span class="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Requested Time</span>
            <div class="text-sm font-medium text-gray-900 dark:text-white">
              {{ formatTime(correction.requestedTime) }}
            </div>
          </div>
          <div>
            <span class="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Submitted</span>
            <div class="text-sm text-gray-600 dark:text-gray-300">
              {{ formatDateTime(correction.createdAt) }}
            </div>
          </div>
        </div>
        
        <div class="mb-3">
          <span class="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Reason</span>
          <p class="text-sm text-gray-700 dark:text-gray-300 mt-1">
            {{ correction.reason }}
          </p>
        </div>
        
        <!-- Review Information -->
        <div v-if="correction.status !== 'pending' && correction.reviewedBy" class="text-xs text-gray-500 dark:text-gray-400">
          {{ correction.status === 'approved' ? 'Approved' : 'Rejected' }} by {{ correction.reviewedBy }} 
          on {{ formatDateTime(correction.reviewedAt) }}
        </div>
      </div>
      
      <!-- Action Buttons -->
      <div class="flex flex-col gap-2 ml-4">
        <!-- Approval Buttons (Supervisors/Admins) -->
        <template v-if="canApprove && correction.status === 'pending'">
          <button
            v-if="correction.id"
            @click="$emit('approve', correction.id)"
            class="px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded hover:bg-green-700 transition-colors"
          >
            Approve
          </button>
          <button
            v-if="correction.id"
            @click="$emit('reject', correction.id)"
            class="px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded hover:bg-red-700 transition-colors"
          >
            Reject
          </button>
        </template>
        
        <!-- Edit Button (Own corrections only) -->
        <button
          v-if="canEdit && correction.id"
          @click="$emit('edit', correction.id)"
          class="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors"
        >
          Edit
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AttendanceCorrectionLog } from '@/types'
import StatusBadge from './StatusBadge.vue'

interface Props {
  correction: AttendanceCorrectionLog
  canApprove?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  canApprove: false
})

defineEmits<{
  approve: [id: string]
  reject: [id: string]
  edit: [id: string]
}>()

// Computed properties
const canEdit = computed(() => {
  return props.correction.status === 'pending'
})

// Formatting helpers
const formatStaffId = (staffId: string) => {
  return staffId // Could format to show staff name if available
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const formatTime = (time: string) => {
  return time.substring(0, 5) // Show HH:MM only
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const formatDateTime = (date: any) => {
  if (!date) return 'N/A'
  // Handle Firebase Timestamp objects
  if (date && typeof date === 'object' && 'toDate' in date) {
    return date.toDate().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  // Handle Unix timestamps (numbers)
  if (typeof date === 'number') {
    return new Date(date * 1000).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatCorrectionType = (type: string) => {
  const typeMap: Record<string, string> = {
    'checkIn': 'Check In',
    'checkOut': 'Check Out', 
    'breakIn': 'Break In',
    'breakOut': 'Break Out'
  }
  return typeMap[type] || type
}
</script>