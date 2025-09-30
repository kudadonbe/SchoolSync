<template>
  <ParentLayout>
    <div class="p-4 sm:p-6 space-y-6">
      <!-- Page Header -->
      <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Parent Dashboard
        </h1>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Stay connected with your child's education and school activities.
        </p>
      </div>

      <!-- Children Overview -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Child Progress Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Ahmed Ibrahim</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Grade 10 • Class A</p>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <!-- Attendance -->
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Attendance Rate</span>
                <span class="text-sm font-medium text-green-600 dark:text-green-400">95%</span>
              </div>
              <!-- Grade Average -->
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Grade Average</span>
                <span class="text-sm font-medium text-blue-600 dark:text-blue-400">A-</span>
              </div>
              <!-- Assignments -->
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600 dark:text-gray-400">Pending Assignments</span>
                <span class="text-sm font-medium text-yellow-600 dark:text-yellow-400">3</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Common parent tasks</p>
          </div>
          <div class="p-6">
            <div class="space-y-3">
              <button class="w-full flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                  <svg class="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <span class="text-sm text-gray-900 dark:text-white">Message Teachers</span>
              </button>
              <button class="w-full flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3">
                  <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span class="text-sm text-gray-900 dark:text-white">View Report Card</span>
              </button>
              <button class="w-full flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mr-3">
                  <svg class="w-4 h-4 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <span class="text-sm text-gray-900 dark:text-white">Make Payment</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Updates -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Updates</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Latest news about your child's progress</p>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900 dark:text-white">Mathematics test score: 85% (B+)</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">2 days ago</p>
              </div>
            </div>
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900 dark:text-white">Assignment submitted: English Essay</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">3 days ago</p>
              </div>
            </div>
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900 dark:text-white">Parent-teacher conference scheduled</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">1 week ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </ParentLayout>
</template>

<script setup lang="ts">
import ParentLayout from '@/layouts/ParentLayout.vue'
</script>
