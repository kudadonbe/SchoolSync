<template>
  <AdminLayout>
    <div class="p-4 sm:p-6 space-y-6">
      <!-- Page Header -->
      <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Administrative Dashboard
        </h1>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening at your school today.
        </p>
      </div>

      <!-- Stats Overview -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <!-- Total Staff -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Staff</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ dashboardStats.totalStaff }}</p>
            </div>
          </div>
        </div>

        <!-- Present Today -->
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Present Today</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ dashboardStats.presentToday }}</p>
              <p class="text-xs text-green-600 dark:text-green-400">
                {{ Math.round((dashboardStats.presentToday / dashboardStats.totalStaff) * 100) }}% attendance
              </p>
            </div>
          </div>
        </div>

        <!-- Pending Leaves -->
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Leaves</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ dashboardStats.pendingLeaves }}</p>
              <p class="text-xs text-yellow-600 dark:text-yellow-400">Require approval</p>
            </div>
          </div>
        </div>

        <!-- This Month Expenses -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ formatCurrency(dashboardStats.monthlyExpenses) }}</p>
              <p class="text-xs text-purple-600 dark:text-purple-400">Total expenses</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Recent Activity -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Latest staff actions and system updates</p>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div v-for="activity in recentActivities" :key="activity.id"
                   class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-gray-900 dark:text-white">{{ activity.action }}</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">{{ activity.timestamp }}</p>
                </div>
              </div>
            </div>
            <div class="mt-6">
              <router-link to="/attendance"
                           class="w-full sm:w-auto inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 transition-colors">
                View All Activities
              </router-link>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Common administrative tasks</p>
          </div>
          <div class="p-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- Add New Staff -->
              <router-link to="/hr/staff/new"
                           class="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Add New Staff</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">Register new employee</p>
                </div>
              </router-link>

              <!-- Manage Attendance -->
              <router-link to="/attendance"
                           class="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Attendance</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">Track staff attendance</p>
                </div>
              </router-link>

              <!-- Leave Management -->
              <router-link to="/hr/leaves/upload"
                           class="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Leave Requests</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">Manage leave applications</p>
                </div>
              </router-link>

              <!-- System Settings -->
              <router-link to="/admin/settings"
                           class="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Settings</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">System configuration</p>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Dashboard Sections -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <!-- Attendance Chart Placeholder -->
        <div class="xl:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Attendance Overview</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Weekly attendance trends</p>
          </div>
          <div class="p-6">
            <div class="h-64 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <p class="text-gray-500 dark:text-gray-400">Chart component will be integrated here</p>
            </div>
          </div>
        </div>

        <!-- Upcoming Events -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Events</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">School calendar highlights</p>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div v-for="event in upcomingEvents" :key="event.id"
                   class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ event.title }}</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">{{ event.date }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { useDataStore } from '@/stores/dataStore'

// Dashboard state
const dashboardStats = ref({
  totalStaff: 0,
  presentToday: 0,
  pendingLeaves: 0,
  monthlyExpenses: 0
})

const recentActivities = ref([
  {
    id: 1,
    action: 'Ahmed Mohamed marked attendance',
    timestamp: '2 minutes ago'
  },
  {
    id: 2,
    action: 'Leave request submitted by Fatima Ali',
    timestamp: '15 minutes ago'
  },
  {
    id: 3,
    action: 'Monthly report generated',
    timestamp: '1 hour ago'
  },
  {
    id: 4,
    action: 'New staff member added: Ibrahim Hassan',
    timestamp: '2 hours ago'
  }
])

const upcomingEvents = ref([
  {
    id: 1,
    title: 'Staff Meeting',
    date: 'Tomorrow 9:00 AM'
  },
  {
    id: 2,
    title: 'Monthly Review',
    date: 'Oct 5, 2025'
  },
  {
    id: 3,
    title: 'Training Session',
    date: 'Oct 8, 2025'
  }
])

const dataStore = useDataStore()

// Load dashboard data
onMounted(async () => {
  await loadDashboardData()
})

const loadDashboardData = async () => {
  try {
    // Load staff data to calculate stats
    await dataStore.loadStaffList()

    // Calculate dashboard statistics
    const staffList = dataStore.staffList
    dashboardStats.value.totalStaff = staffList.length

    // Mock data for now - replace with real calculations
    dashboardStats.value.presentToday = Math.floor(staffList.length * 0.85) // 85% attendance
    dashboardStats.value.pendingLeaves = 3
    dashboardStats.value.monthlyExpenses = 125000

  } catch (error) {
    console.error('Failed to load dashboard data:', error)
  }
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'MVR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}
</script>
