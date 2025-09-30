<template>
  <StudentLayout>
    <div class="p-4 sm:p-6 space-y-6">
      <!-- Page Header -->
      <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Student Dashboard
        </h1>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Welcome back, Ahmed! Here's your academic overview and upcoming tasks.
        </p>
      </div>

      <!-- Academic Overview -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <!-- GPA -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Current GPA</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">3.7</p>
              <p class="text-xs text-blue-600 dark:text-blue-400">A- Average</p>
            </div>
          </div>
        </div>

        <!-- Attendance -->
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Attendance</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">95%</p>
              <p class="text-xs text-green-600 dark:text-green-400">Excellent</p>
            </div>
          </div>
        </div>

        <!-- Pending Assignments -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Due Soon</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">3</p>
              <p class="text-xs text-yellow-600 dark:text-yellow-400">Assignments</p>
            </div>
          </div>
        </div>

        <!-- Next Class -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Next Class</p>
              <p class="text-lg font-bold text-gray-900 dark:text-white">Math</p>
              <p class="text-xs text-purple-600 dark:text-purple-400">in 45 minutes</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Today's Schedule -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Today's Schedule</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Your classes for today</p>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div class="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div class="flex-shrink-0">
                <div class="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Mathematics</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">9:00 AM - 10:00 AM • Room 201 • Ms. Sarah</p>
              </div>
              <span class="text-xs px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">In Progress</span>
            </div>
            <div class="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="flex-shrink-0">
                <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Science</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">10:30 AM - 11:30 AM • Lab 1 • Mr. Ahmed</p>
              </div>
              <span class="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">Next</span>
            </div>
            <div class="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="flex-shrink-0">
                <div class="w-3 h-3 bg-gray-400 rounded-full"></div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">English</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">1:00 PM - 2:00 PM • Room 105 • Ms. Fatima</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Assignments & Announcements -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Upcoming Assignments -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Assignments</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Due this week</p>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Math Problem Set 5</p>
                  <p class="text-xs text-red-600 dark:text-red-400">Due tomorrow</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Science Lab Report</p>
                  <p class="text-xs text-yellow-600 dark:text-yellow-400">Due in 3 days</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">English Essay</p>
                  <p class="text-xs text-green-600 dark:text-green-400">Due next week</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Grades -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Grades</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Latest test results</p>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Mathematics Quiz</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">October 28, 2025</p>
                </div>
                <span class="text-sm font-bold text-green-600 dark:text-green-400">A (92%)</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">Science Test</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">October 25, 2025</p>
                </div>
                <span class="text-sm font-bold text-blue-600 dark:text-blue-400">B+ (87%)</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">English Essay</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">October 22, 2025</p>
                </div>
                <span class="text-sm font-bold text-green-600 dark:text-green-400">A- (89%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </StudentLayout>
</template>

<script setup lang="ts">
import StudentLayout from '@/layouts/StudentLayout.vue'
</script>
