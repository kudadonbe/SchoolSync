<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Enhanced Attendance Sheet Test</h1>
        <p class="text-gray-600">Test the new enhanced attendance sheet component with better leave integration</p>
      </div>

      <!-- Enhanced Attendance Sheet -->
      <EnhancedAttendanceSheet :selectedUserId="selectedUserId" @updateUser="handleUserUpdate" />

      <!-- Comparison Note -->
      <div class="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-yellow-800 mb-2">📝 Testing Notes</h3>
        <div class="text-yellow-700 space-y-2">
          <p><strong>New Features in Enhanced Attendance Sheet:</strong></p>
          <ul class="list-disc list-inside space-y-1 ml-4">
            <li>Better visual design with gradients and improved layout</li>
            <li>Integrated leave information display in the main table</li>
            <li>Staff information panel with attendance summary</li>
            <li>Enhanced status badges and color coding</li>
            <li>Working hours calculation and late/early indicators</li>
            <li>Leave type badges with proper CSC categorization</li>
            <li>Attendance corrections integration</li>
            <li>Holiday detection and weekend handling</li>
            <li>Period navigation and export functionality</li>
            <li>Responsive design for mobile and desktop</li>
          </ul>
          <p class="mt-4"><strong>Next Steps:</strong> Test with different staff members and date ranges, then replace the original AttendanceSheet.vue when satisfied.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useDataStore } from '@/stores/dataStore'
import EnhancedAttendanceSheet from '@/tools/components/EnhancedAttendanceSheet.vue'

// Stores
const authStore = useAuthStore()
const dataStore = useDataStore()

const staffId = computed(() => authStore.currentUser?.staffId ?? '')

// State - Start with current user's staff ID
const selectedUserId = ref<string>(staffId.value)

// Watch for auth changes and update selectedUserId if it's empty
watch(staffId, (newStaffId) => {
  if (newStaffId && !selectedUserId.value) {
    selectedUserId.value = newStaffId
  }
}, { immediate: true })

// Ensure necessary data is loaded
onMounted(async () => {
  // Load staff list if not already loaded
  if (dataStore.staffList.length === 0) {
    await dataStore.loadStaffList()
  }
})

// Methods
const handleUserUpdate = (userId: string) => {
  selectedUserId.value = userId
}
</script>
