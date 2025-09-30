<template>
  <div class="daily-attendance-placeholder">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
            Daily Attendance Overview
          </h2>
          <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Monitor real-time attendance records and staff check-in/out status
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-2">
          <button class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Sync iClock Data
          </button>
          <button class="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
            Export Daily Report
          </button>
        </div>
      </div>
    </div>

    <!-- Date Selection and Quick Stats -->
    <div class="mb-6 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
      <div class="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <!-- Date Controls -->
        <div class="flex items-center gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              View Date
            </label>
            <input
              type="date"
              value="2025-09-30"
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
            >
          </div>
          <div class="flex gap-2 mt-6">
            <button class="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
              Today
            </button>
            <button class="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
              Yesterday
            </button>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="flex gap-4">
          <div class="text-center">
            <div class="text-2xl font-bold text-green-600 dark:text-green-400">24</div>
            <div class="text-xs text-gray-600 dark:text-gray-400">Present</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-red-600 dark:text-red-400">3</div>
            <div class="text-xs text-gray-600 dark:text-gray-400">Absent</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-yellow-600 dark:text-yellow-400">5</div>
            <div class="text-xs text-gray-600 dark:text-gray-400">Late</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-blue-600 dark:text-blue-400">89%</div>
            <div class="text-xs text-gray-600 dark:text-gray-400">Rate</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Staff Selection and Search -->
    <div class="mb-6 flex flex-col sm:flex-row gap-4">
      <div class="flex-1">
        <input
          type="text"
          placeholder="Search staff by name or ID..."
          class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
      </div>
      <div class="flex gap-2">
        <select class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white">
          <option>All Departments</option>
          <option>Teaching</option>
          <option>Administration</option>
          <option>Support</option>
          <option>Management</option>
        </select>
        <select class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white">
          <option>All Status</option>
          <option>Present</option>
          <option>Absent</option>
          <option>Late</option>
          <option>On Leave</option>
        </select>
      </div>
    </div>

    <!-- Attendance Table -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          Staff Attendance Records
        </h3>
        <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Real-time attendance data from iClock devices
        </p>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
          <thead class="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Staff Member
              </th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Check In
              </th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Break Times
              </th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Check Out
              </th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Total Hours
              </th>
              <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
            <!-- Sample Staff Row 1 -->
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm font-medium">AH</span>
                  </div>
                  <div class="ml-3">
                    <div class="text-sm font-medium text-gray-900 dark:text-white">Ahmed Hassan</div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">STAFF001 • Teaching</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                  Present
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                08:05
                <div class="text-xs text-red-600 dark:text-red-400">5 min late</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                12:30 - 13:30
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                --:--
                <div class="text-xs text-gray-500 dark:text-gray-400">Still in</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                7.5h
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                <button class="text-blue-600 hover:text-blue-900 dark:text-blue-400 font-medium">View</button>
                <span class="text-gray-300">|</span>
                <button class="text-green-600 hover:text-green-900 dark:text-green-400 font-medium">Correct</button>
              </td>
            </tr>

            <!-- Sample Staff Row 2 -->
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm font-medium">AA</span>
                  </div>
                  <div class="ml-3">
                    <div class="text-sm font-medium text-gray-900 dark:text-white">Aminath Ali</div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">STAFF002 • Administration</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                  Present
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                07:58
                <div class="text-xs text-green-600 dark:text-green-400">On time</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                12:00 - 13:00
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                17:02
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900 dark:text-white">
                8.0h
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                <button class="text-blue-600 hover:text-blue-900 dark:text-blue-400 font-medium">View</button>
                <span class="text-gray-300">|</span>
                <button class="text-green-600 hover:text-green-900 dark:text-green-400 font-medium">Correct</button>
              </td>
            </tr>

            <!-- Sample Staff Row 3 - Absent -->
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-8 w-8 bg-red-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm font-medium">IM</span>
                  </div>
                  <div class="ml-3">
                    <div class="text-sm font-medium text-gray-900 dark:text-white">Ibrahim Mohamed</div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">STAFF003 • Support</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300">
                  Absent
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500 dark:text-gray-400">
                --:--
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500 dark:text-gray-400">
                --:--
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500 dark:text-gray-400">
                --:--
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500 dark:text-gray-400">
                0.0h
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                <button class="text-blue-600 hover:text-blue-900 dark:text-blue-400 font-medium">View</button>
                <span class="text-gray-300">|</span>
                <button class="text-green-600 hover:text-green-900 dark:text-green-400 font-medium">Correct</button>
              </td>
            </tr>

            <!-- More rows indicator -->
            <tr class="bg-gray-50 dark:bg-gray-700">
              <td colspan="7" class="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                ... showing 3 of 32 staff members
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Bottom Summary and Actions -->
    <div class="mt-6 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
      <!-- Summary Info -->
      <div class="text-sm text-gray-600 dark:text-gray-300">
        <div class="flex gap-6">
          <span>Total Staff: 32</span>
          <span>Present: 24 (75%)</span>
          <span>Absent: 3</span>
          <span>Late: 5</span>
          <span>On Leave: 2</span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-2">
        <button class="px-4 py-2 bg-yellow-600 text-white text-sm font-medium rounded-lg hover:bg-yellow-700 transition-colors">
          Mark Bulk Attendance
        </button>
        <button class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Send Absent Notifications
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

// Initialize component
onMounted(() => {
  console.log('Daily Attendance Placeholder view mounted')
})
</script>
