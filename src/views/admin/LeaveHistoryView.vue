<template>
  <AdminLayout>
    <div class="p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Page Header -->
        <div class="mb-6 flex justify-between items-center">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Leave History</h1>
            <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
              View and manage staged and finalized leave records
            </p>
          </div>

          <!-- Navigation Links -->
          <div class="flex space-x-4">
            <router-link
              to="/hr/leaves/upload"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Back to Leave Management
            </router-link>
          </div>
        </div>

        <!-- Breadcrumb -->
        <nav class="flex mb-6" aria-label="Breadcrumb">
          <ol class="inline-flex items-center space-x-1 md:space-x-3">
            <li class="inline-flex items-center">
              <router-link to="/hr" class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400">
                Human Resources
              </router-link>
            </li>
            <li>
              <div class="flex items-center">
                <span class="text-gray-400 mx-1.5">/</span>
                <router-link to="/hr/leaves/upload" class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400">
                  Leave Management
                </router-link>
              </div>
            </li>
            <li aria-current="page">
              <div class="flex items-center">
                <span class="text-gray-400 mx-1.5">/</span>
                <span class="text-gray-500 dark:text-gray-400">Leave History</span>
              </div>
            </li>
          </ol>
        </nav>

        <!-- Main Content -->
        <StagedLeaveRecords />
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import StagedLeaveRecords from '@/components/hr/leaves/StagedLeaveRecords.vue'
</script>
