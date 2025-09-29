<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Data & Privacy</h1>
          <p class="text-gray-600 dark:text-gray-400 mt-2">
            Monitor and manage Pinia stores, IndexedDB cache, and Firebase sync status
          </p>
        </div>
        <button
          @click="refreshAll"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Refresh All Data
        </button>
      </div>
    </div>

    <!-- Store Status Cards -->
    <div class="space-y-6">

      <!-- Auth Store -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Authentication Store</h2>
            <span class="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
              Active
            </span>
          </div>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Current User</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ authStore.currentUser ? 'Logged in' : 'Not logged in' }}
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Loading State</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ authStore.loading ? 'Loading' : 'Ready' }}
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Authentication</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ authStore.isAuthenticated ? 'Authenticated' : 'Not authenticated' }}
              </div>
            </div>
          </div>
          <div class="flex gap-2" v-if="authStore.currentUser">
            <button
              @click="authStore.logout()"
              class="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <!-- Data Store (Legacy) -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Legacy Data Store</h2>
            <span class="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full text-sm">
              Migrating
            </span>
          </div>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Staff List</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ dataStore.staffList?.length || 0 }} records
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Attendance Logs</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ dataStore.attendanceLogs?.length || 0 }} records
              </div>
              <div class="text-xs text-red-600 dark:text-red-400">Deprecated</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Corrections</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ dataStore.attendanceCorrections?.length || 0 }} records
              </div>
              <div class="text-xs text-red-600 dark:text-red-400">Deprecated</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Current Staff</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ dataStore.currentStaff ? 'Selected' : 'None' }}
              </div>
            </div>
          </div>

          <!-- Static Data -->
          <div class="mb-4">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">Static Data Sources</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                <div class="text-sm text-blue-600 dark:text-blue-400">Attendance Policies</div>
                <div class="font-medium text-blue-900 dark:text-blue-100">
                  {{ Object.keys(dataStore.attendancePolicies || {}).length }} groups
                </div>
              </div>
              <div class="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                <div class="text-sm text-blue-600 dark:text-blue-400">Duty Roster</div>
                <div class="font-medium text-blue-900 dark:text-blue-100">
                  {{ dataStore.dutyRoster?.specialDutys?.length || 0 }} special duties
                </div>
              </div>
              <div class="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                <div class="text-sm text-blue-600 dark:text-blue-400">Summary Records</div>
                <div class="font-medium text-blue-900 dark:text-blue-100">
                  {{ dataStore.attendanceSummaryRecords?.length || 0 }} records
                </div>
              </div>
            </div>
          </div>

          <div class="flex gap-2">
            <button
              @click="clearDataStore"
              class="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700"
            >
              Clear Cache
            </button>
            <button
              @click="refreshDataStore"
              class="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
            >
              Refresh Staff List
            </button>
          </div>
        </div>
      </div>

      <!-- Attendance Store (Current) -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Attendance Store</h2>
            <span class="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
              Active
            </span>
          </div>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Logs</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ attendanceStore.logs?.length || 0 }} records
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Loading State</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ attendanceStore.loading ? 'Loading' : 'Ready' }}
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Last Fetched</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ Object.keys(attendanceStore.lastFetched || {}).length }} users tracked
              </div>
            </div>
          </div>
          <div class="flex gap-2">
            <button
              @click="clearAttendanceStore"
              class="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700"
            >
              Clear Logs
            </button>
          </div>
        </div>
      </div>

      <!-- Leave Store -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Leave Management Store</h2>
            <span class="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
              Active
            </span>
          </div>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Leave Records</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ leaveStore.leaves?.length || 0 }} records
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Loading State</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ leaveStore.loading ? 'Loading' : 'Ready' }}
              </div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Error Status</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ leaveStore.error ? 'Error' : 'No errors' }}
              </div>
            </div>
          </div>
          <div class="flex gap-2">
            <button
              @click="clearLeaveStore"
              class="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700"
            >
              Clear Leaves
            </button>
            <button
              @click="refreshLeaveStore"
              class="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
            >
              Refresh Leaves
            </button>
          </div>
        </div>
      </div>

      <!-- IndexedDB Status -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">IndexedDB Cache Status</h2>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Staff Table</div>
              <div class="font-medium text-gray-900 dark:text-white">~30 records</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Attendance Table</div>
              <div class="font-medium text-gray-900 dark:text-white">~1000 records</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Leaves Table</div>
              <div class="font-medium text-gray-900 dark:text-white">~200 records</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Corrections Table</div>
              <div class="font-medium text-gray-900 dark:text-white">~50 records</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Activity Logs Table</div>
              <div class="font-medium text-gray-900 dark:text-white">~500 records</div>
            </div>
          </div>
          <div class="flex gap-2">
            <button
              @click="clearIndexedDB"
              class="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
              Clear All IndexedDB
            </button>
            <button
              @click="rebuildIndexedDB"
              class="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
            >
              Rebuild Cache
            </button>
          </div>
        </div>
      </div>

      <!-- Firebase Status -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Firebase Collections Status</h2>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Users Collection</div>
              <div class="font-medium text-gray-900 dark:text-white">~30 documents</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Staff Collection</div>
              <div class="font-medium text-gray-900 dark:text-white">~30 documents</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Attendance Collection</div>
              <div class="font-medium text-gray-900 dark:text-white">~5000 documents</div>
            </div>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="text-sm text-gray-600 dark:text-gray-400">Leave Records</div>
              <div class="font-medium text-gray-900 dark:text-white">~300 documents</div>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Firebase operations require network connection and appropriate permissions
          </p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'
import { useDataStore } from '@/stores/dataStore'
import { useAttendanceStore } from '@/stores/data/attendance'
import { useLeaveStore } from '@/stores/leaveStore'

const authStore = useAuthStore()
const dataStore = useDataStore()
const attendanceStore = useAttendanceStore()
const leaveStore = useLeaveStore()

// Actions for clearing/refreshing stores
const refreshAll = async () => {
  try {
    await Promise.all([
      dataStore.refreshStaffList(),
      leaveStore.fetchLeaves()
    ])
    console.log('All stores refreshed')
  } catch (error) {
    console.error('Error refreshing stores:', error)
  }
}

const clearDataStore = () => {
  // Clear reactive data (keep static data)
  dataStore.attendanceLogs = []
  dataStore.attendanceCorrections = []
  dataStore.currentStaff = null
  console.log('Data store cache cleared')
}

const refreshDataStore = async () => {
  await dataStore.refreshStaffList()
  console.log('Staff list refreshed')
}

const clearAttendanceStore = () => {
  attendanceStore.logs = []
  attendanceStore.lastFetched = {}
  console.log('Attendance store cleared')
}

const clearLeaveStore = () => {
  leaveStore.leaves = []
  localStorage.removeItem('leaves')
  console.log('Leave store cleared')
}

const refreshLeaveStore = async () => {
  await leaveStore.fetchLeaves()
  console.log('Leaves refreshed')
}

const clearIndexedDB = () => {
  // TODO: Implement IndexedDB clearing
  console.log('IndexedDB clear requested - implement with indexedDB service')
}

const rebuildIndexedDB = () => {
  // TODO: Implement IndexedDB rebuild
  console.log('IndexedDB rebuild requested - implement with indexedDB service')
}
</script>
