<template>
  <AdminLayout>
    <div class="p-4 sm:p-6 space-y-6">
      <!-- Breadcrumb Navigation -->
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-4">
          <li>
            <router-link to="/admin" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              Admin
            </router-link>
          </li>
          <li>
            <svg class="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </li>
          <li>
            <router-link to="/admin/hr" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              HR
            </router-link>
          </li>
          <li>
            <svg class="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </li>
          <li class="text-gray-900 dark:text-white font-medium">
            Leave Management
          </li>
        </ol>
      </nav>

      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Leave Management
          </h1>
          <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Review and approve staff leave requests
          </p>
        </div>
        <div class="mt-4 sm:mt-0">
          <button class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 transition-colors">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Leave Request
          </button>
        </div>
      </div>

      <!-- Leave Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <!-- Pending Requests -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ pendingCount }}</p>
            </div>
          </div>
        </div>

        <!-- Approved This Month -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ approvedCount }}</p>
            </div>
          </div>
        </div>

        <!-- Rejected -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Rejected</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ rejectedCount }}</p>
            </div>
          </div>
        </div>

        <!-- Staff on Leave Today -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">On Leave Today</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ onLeaveToday }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Leave Requests Table -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Leave Requests</h3>
            <div class="mt-4 sm:mt-0 flex space-x-3">
              <select class="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 text-sm">
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Desktop Table -->
        <div class="hidden lg:block overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Staff Member
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Leave Type
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Start Date
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  End Date
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Days
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="request in leaveRequests" :key="request.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {{ request.staff.name.split(' ').map(n => n[0]).join('') }}
                      </span>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900 dark:text-white">{{ request.staff.name }}</div>
                      <div class="text-sm text-gray-500 dark:text-gray-400">{{ request.staff.position }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ request.leaveType }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ formatDate(request.startDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ formatDate(request.endDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ request.days }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="[
                    'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                    request.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  ]">
                    {{ request.status.charAt(0).toUpperCase() + request.status.slice(1) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button v-if="request.status === 'pending'"
                            class="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                      Approve
                    </button>
                    <button v-if="request.status === 'pending'"
                            class="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                      Reject
                    </button>
                    <button class="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                      View
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="lg:hidden p-6 space-y-4">
          <div v-for="request in leaveRequests" :key="request.id"
               class="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center">
                <div class="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                  <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {{ request.staff.name.split(' ').map(n => n[0]).join('') }}
                  </span>
                </div>
                <div class="ml-3">
                  <div class="text-sm font-medium text-gray-900 dark:text-white">{{ request.staff.name }}</div>
                  <div class="text-xs text-gray-500 dark:text-gray-400">{{ request.leaveType }}</div>
                </div>
              </div>
              <span :class="[
                'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                request.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              ]">
                {{ request.status.charAt(0).toUpperCase() + request.status.slice(1) }}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-4 text-sm mb-3">
              <div>
                <span class="text-gray-500 dark:text-gray-400">Start:</span>
                <span class="ml-2 text-gray-900 dark:text-white">{{ formatDate(request.startDate) }}</span>
              </div>
              <div>
                <span class="text-gray-500 dark:text-gray-400">End:</span>
                <span class="ml-2 text-gray-900 dark:text-white">{{ formatDate(request.endDate) }}</span>
              </div>
              <div>
                <span class="text-gray-500 dark:text-gray-400">Days:</span>
                <span class="ml-2 text-gray-900 dark:text-white">{{ request.days }}</span>
              </div>
            </div>
            <div class="flex space-x-3">
              <button v-if="request.status === 'pending'"
                      class="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 text-sm">
                Approve
              </button>
              <button v-if="request.status === 'pending'"
                      class="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 text-sm">
                Reject
              </button>
              <button class="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 text-sm">
                View
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

// Static sample leave request data
const leaveRequests = ref([
  {
    id: 1,
    staff: {
      name: 'Ahmed Mohamed',
      position: 'Math Teacher'
    },
    leaveType: 'Annual Leave',
    startDate: '2025-10-15',
    endDate: '2025-10-20',
    days: 6,
    status: 'pending',
    reason: 'Family vacation'
  },
  {
    id: 2,
    staff: {
      name: 'Fatima Ali',
      position: 'Science Teacher'
    },
    leaveType: 'Sick Leave',
    startDate: '2025-10-12',
    endDate: '2025-10-13',
    days: 2,
    status: 'approved',
    reason: 'Medical appointment'
  },
  {
    id: 3,
    staff: {
      name: 'Ibrahim Hassan',
      position: 'Principal'
    },
    leaveType: 'Emergency Leave',
    startDate: '2025-10-18',
    endDate: '2025-10-18',
    days: 1,
    status: 'pending',
    reason: 'Personal emergency'
  },
  {
    id: 4,
    staff: {
      name: 'Mariam Omar',
      position: 'English Teacher'
    },
    leaveType: 'Annual Leave',
    startDate: '2025-10-08',
    endDate: '2025-10-10',
    days: 3,
    status: 'rejected',
    reason: 'Personal reasons'
  },
  {
    id: 5,
    staff: {
      name: 'Ali Waheed',
      position: 'Accountant'
    },
    leaveType: 'Maternity Leave',
    startDate: '2025-11-01',
    endDate: '2026-01-31',
    days: 90,
    status: 'approved',
    reason: 'Maternity leave'
  },
  {
    id: 6,
    staff: {
      name: 'Aminath Laila',
      position: 'HR Manager'
    },
    leaveType: 'Training Leave',
    startDate: '2025-10-25',
    endDate: '2025-10-27',
    days: 3,
    status: 'pending',
    reason: 'Professional development'
  }
])

// Computed statistics
const pendingCount = computed(() =>
  leaveRequests.value.filter(request => request.status === 'pending').length
)

const approvedCount = computed(() =>
  leaveRequests.value.filter(request => request.status === 'approved').length
)

const rejectedCount = computed(() =>
  leaveRequests.value.filter(request => request.status === 'rejected').length
)

const onLeaveToday = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return leaveRequests.value.filter(request =>
    request.status === 'approved' &&
    request.startDate <= today &&
    request.endDate >= today
  ).length
})

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}
</script>
