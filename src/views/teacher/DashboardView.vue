<template>
  <TeacherLayout>
    <div class="p-4 sm:p-6 space-y-6">
      <!-- Page Header -->
      <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Teacher Dashboard
        </h1>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Welcome back! Manage your classes, attendance, and student progress.
        </p>
      </div>

      <!-- Quick Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <!-- My Classes -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">My Classes</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">5</p>
            </div>
          </div>
        </div>

        <!-- Total Students -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Students</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">127</p>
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
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">To Grade</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">23</p>
            </div>
          </div>
        </div>

        <!-- This Week's Classes -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">This Week</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">18</p>
              <p class="text-xs text-purple-600 dark:text-purple-400">Classes scheduled</p>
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
            <div class="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="flex-shrink-0">
                <div class="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Grade 10 - Mathematics</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">9:00 AM - 10:00 AM • Room 201</p>
              </div>
            </div>
            <div class="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="flex-shrink-0">
                <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Grade 9 - Mathematics</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">11:00 AM - 12:00 PM • Room 201</p>
              </div>
            </div>
            <div class="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="flex-shrink-0">
                <div class="w-3 h-3 bg-yellow-500 rounded-full"></div>
              </div>
              <div class="ml-4 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Grade 8 - Mathematics</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">2:00 PM - 3:00 PM • Room 201</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </TeacherLayout>
</template>

<script setup lang="ts">
import TeacherLayout from '@/layouts/TeacherLayout.vue'
</script>
