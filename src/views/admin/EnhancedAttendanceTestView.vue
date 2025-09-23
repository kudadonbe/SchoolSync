<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Enhanced Attendance Sheet Test</h1>
        <p class="text-gray-600">Test the new enhanced attendance sheet component with better leave integration</p>
      </div>

      <!-- Staff Selection -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Select Staff Member</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Staff Search/Select -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Staff Member</label>
            <select
              v-model="selectedUserId"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">-- Select Staff Member --</option>
              <option
                v-for="staff in staffList"
                :key="staff.user_id"
                :value="staff.user_id"
              >
                {{ staff.name }} ({{ staff.user_id }})
              </option>
            </select>
          </div>

          <!-- Quick Actions -->
          <div class="flex items-end gap-2">
            <button
              @click="loadSampleData"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Load Sample Data
            </button>
            <button
              @click="clearSelection"
              class="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <!-- Enhanced Attendance Sheet -->
      <EnhancedAttendanceSheet :selectedUserId="selectedUserId" />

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
import { ref } from 'vue'
import { useDataStore } from '@/stores/dataStore'
import { storeToRefs } from 'pinia'
import EnhancedAttendanceSheet from '@/components/hr/attendance/EnhancedAttendanceSheet.vue'

// Store
const dataStore = useDataStore()
const { staffList } = storeToRefs(dataStore)

// State
const selectedUserId = ref<string>('')

// Methods
const loadSampleData = () => {
  // Select the first staff member for testing
  if (staffList.value.length > 0) {
    selectedUserId.value = staffList.value[0].user_id
  }
}

const clearSelection = () => {
  selectedUserId.value = ''
}
</script>
