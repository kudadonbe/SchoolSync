<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-200">Staff Information</h3>
    </div>

    <!-- Staff Search (only for authorized roles) -->
    <div v-if="canSearchStaff" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search Staff</label>
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search staff by name or ID..."
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
          <!-- Suggestions -->
          <div
            v-if="searchQuery && filteredStaff.length > 0"
            class="absolute w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg mt-1 max-h-48 overflow-y-auto z-50"
          >
            <div
              v-for="s in filteredStaff"
              :key="s.user_id"
              @click="selectStaff(s.user_id)"
              class="p-2 hover:bg-green-50 dark:hover:bg-green-900/20 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
            >
              <div class="font-medium text-gray-900 dark:text-gray-100">{{ s.name }}</div>
              <div class="text-xs text-gray-500 dark:text-gray-400">{{ s.position }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Show message when no staff selected -->
      <div v-if="!selectedStaff" class="text-center py-4 text-gray-500 dark:text-gray-400">
        <UserIcon class="w-12 h-12 mx-auto mb-2 text-gray-300 dark:text-gray-600" />
        <p class="text-sm">Search and select a staff member to view their attendance</p>
      </div>
    </div>

    <!-- For users without search permission and no staff selected -->
    <div v-else-if="!selectedStaff" class="text-center py-8 text-gray-500 dark:text-gray-400">
      <UserIcon class="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
      <p>No staff member selected</p>
    </div>

    <!-- Selected Staff Details -->
    <div v-if="selectedStaff" class="mt-6">
      <!-- Staff Details Card -->
      <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
        <div class="grid grid-cols-1 gap-2 text-sm">
          <div class="flex justify-between">
            <span class="font-medium text-green-700 dark:text-green-400">Name:</span>
            <span class="text-green-600 dark:text-green-300">{{ selectedStaff.name }}</span>
          </div>
          <div class="flex justify-between">
            <span class="font-medium text-green-700 dark:text-green-400">Position:</span>
            <span class="text-green-600 dark:text-green-300">{{ selectedStaff.position }}</span>
          </div>
          <div class="flex justify-between">
            <span class="font-medium text-green-700 dark:text-green-400">Department:</span>
            <span class="text-green-600 dark:text-green-300">{{ selectedStaff.department }}</span>
          </div>
          <div v-if="selectedStaff.join_date" class="flex justify-between">
            <span class="font-medium text-green-700 dark:text-green-400">Join Date:</span>
            <span class="text-green-600 dark:text-green-300">{{ formatDate(selectedStaff.join_date) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { UserIcon } from '@heroicons/vue/24/outline'

import { useDataStore } from '@/stores/dataStore'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'
import { formatDateDDMMYYYY } from '@/utils'

import type { Staff } from '@/types'

// Props
const props = defineProps<{
  selectedUserId: string | null
}>()

// Emits
const emit = defineEmits<{
  (e: 'updateUser', userId: string): void
}>()

// Stores
const dataStore = useDataStore()
const authStore = useAuthStore()
const { staffList } = storeToRefs(dataStore)

// Local state
const searchQuery = ref('')

// Check if user has permission to search staff using privilege system
const canSearchStaff = computed(() => {
  const userRole = authStore.currentUser?.role
  return hasPrivilege(userRole, 'STAFF_MANAGEMENT') || hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')
})

// Auto-select current user's staff ID if not already selected and they have one
const currentUserStaffId = computed(() => authStore.currentUser?.staffId)

// Load staff list and handle auto-selection
onMounted(async () => {
  // Load staff list first
  await dataStore.loadStaffList()

  // Then auto-select current user's staff ID if they have one and no staff is selected
  if (currentUserStaffId.value && !props.selectedUserId) {
    emit('updateUser', currentUserStaffId.value)
  }
})

// Watch for current user staff ID changes after initial load
watch(currentUserStaffId, (newStaffId) => {
  if (newStaffId && !props.selectedUserId && staffList.value.length > 0) {
    emit('updateUser', newStaffId)
  }
})

// Computed
const selectedStaff = computed((): Staff | null => {
  if (!props.selectedUserId) return null
  return staffList.value.find(s => s.user_id === props.selectedUserId) || null
})

const filteredStaff = computed(() => {
  if (!searchQuery.value) return []
  const q = searchQuery.value.toLowerCase()
  return staffList.value.filter(s =>
    s.name.toLowerCase().includes(q) || s.user_id.toLowerCase().includes(q)
  )
})

// Methods
const formatDate = (dateStr: string): string => {
  try {
    return formatDateDDMMYYYY(dateStr)
  } catch {
    return dateStr
  }
}

const selectStaff = (userId: string) => {
  searchQuery.value = ''
  emit('updateUser', userId)
}
</script>
