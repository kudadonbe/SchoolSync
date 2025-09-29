<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Security</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Manage your account security and authentication settings
      </p>
    </div>

    <!-- Authentication Section -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Authentication</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Google Authentication</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Your account is secured with Google Sign-In
            </p>
          </div>
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
            Active
          </span>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Managed through your Google account settings
            </p>
          </div>
          <button class="text-sm text-green-600 dark:text-green-400 hover:underline">
            Manage in Google
          </button>
        </div>
      </div>
    </div>

    <!-- Session Management -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Session Management</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Active Sessions</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Currently signed in on 1 device
            </p>
          </div>
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
            View All Sessions
          </button>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Sign Out All Devices</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Sign out of all devices except this one
            </p>
          </div>
          <button class="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700">
            Sign Out All
          </button>
        </div>
      </div>
    </div>

    <!-- Account Security -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Security</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Password</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Managed through your Google account
            </p>
          </div>
          <button class="text-sm text-green-600 dark:text-green-400 hover:underline">
            Change in Google
          </button>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Recent Security Activity</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Review recent security events on your account
            </p>
          </div>
          <button class="text-sm text-green-600 dark:text-green-400 hover:underline">
            View Activity
          </button>
        </div>
      </div>
    </div>

    <!-- Data Access -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Access & Permissions</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Third-party Access</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Apps and services that have access to your data
            </p>
          </div>
          <button class="text-sm text-green-600 dark:text-green-400 hover:underline">
            Manage Access
          </button>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900 dark:text-white">Download Your Data</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Export a copy of your SchoolSync data
            </p>
          </div>
          <button class="text-sm text-green-600 dark:text-green-400 hover:underline">
            Request Export
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Security settings component - handles security-related settings
</script>