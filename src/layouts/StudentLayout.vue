<!-- Student Dashboard Layout -->
<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <!-- Student Sidebar (focused on learning and assignments) -->
    <div class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div class="p-6">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Student Portal</h2>
        <!-- Student navigation items would go here -->
        <nav class="mt-6 space-y-2">
          <router-link
            to="/student/dashboard"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Dashboard
          </router-link>
          <router-link
            to="/student/assignments"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Assignments
          </router-link>
          <router-link
            to="/student/grades"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Grades
          </router-link>
          <router-link
            to="/student/schedule"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Schedule
          </router-link>
          <router-link
            to="/student/resources"
            class="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            Learning Resources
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
