<template>
  <div class="bg-white rounded-lg shadow-md p-4">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-gray-800">Staff Information</h3>
      <div v-if="selectedStaff" class="text-sm text-gray-500">
        ID: {{ selectedStaff.user_id }}
      </div>
    </div>

    <div v-if="!selectedStaff" class="text-center py-8 text-gray-500">
      <UserIcon class="w-16 h-16 mx-auto mb-4 text-gray-300" />
      <p>Select a staff member to view attendance</p>
    </div>

    <div v-else class="space-y-4">
      <!-- Staff Search (mobile-first) -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Search Staff</label>
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search staff by name or ID..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
          />
          <!-- Suggestions -->
          <div
            v-if="searchQuery && filteredStaff.length > 0"
            class="absolute w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-48 overflow-y-auto z-50"
          >
            <div
              v-for="s in filteredStaff"
              :key="s.user_id"
              @click="selectStaff(s.user_id)"
              class="p-2 hover:bg-green-50 cursor-pointer border-b border-gray-100 last:border-b-0"
            >
              <div class="font-medium">{{ s.name }}</div>
              <div class="text-xs text-gray-500">{{ s.position }} • ID: {{ s.user_id }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Selected Staff Details -->
      <div class="bg-green-50 p-4 rounded-lg border border-green-200">
        <div class="grid grid-cols-1 gap-2 text-sm">
          <div class="flex justify-between">
            <span class="font-medium text-green-700">Name:</span>
            <span class="text-green-600">{{ selectedStaff.name }}</span>
          </div>
          <div class="flex justify-between">
            <span class="font-medium text-green-700">Position:</span>
            <span class="text-green-600">{{ selectedStaff.position }}</span>
          </div>
          <div class="flex justify-between">
            <span class="font-medium text-green-700">Department:</span>
            <span class="text-green-600">{{ selectedStaff.department }}</span>
          </div>
          <div v-if="selectedStaff.join_date" class="flex justify-between">
            <span class="font-medium text-green-700">Join Date:</span>
            <span class="text-green-600">{{ formatDate(selectedStaff.join_date) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDataStore } from '@/stores/dataStore'
import { storeToRefs } from 'pinia'
import { UserIcon } from '@heroicons/vue/24/outline'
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

// Store
const dataStore = useDataStore()
const { staffList } = storeToRefs(dataStore)

// Local state
const searchQuery = ref('')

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
