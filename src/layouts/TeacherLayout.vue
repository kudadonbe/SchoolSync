<!-- Teacher Dashboard Layout -->
<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <!-- Teacher Sidebar (simplified for teachers) -->
    <div class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div class="p-6">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Teacher Portal</h2>
        <!-- Teacher navigation items would go here -->
        <nav class="mt-6 space-y-2">
          <router-link
            to="/teacher/classes"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            My Classes
          </router-link>
          <router-link
            to="/teacher/attendance"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Attendance
          </router-link>
          <router-link
            to="/teacher/grades"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Grades
          </router-link>
        </nav>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Reusable Dashboard Header -->
      <DashboardHeader />

      <!-- Content -->
      <main class="flex-1 p-6 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import DashboardHeader from '@/components/shared/DashboardHeader.vue'
</script>
