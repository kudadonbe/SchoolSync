<template>
  <!-- This content is displayed in the settings home page -->
  <!-- The welcome header and feature cards are already handled in SettingsLayoutView -->
  <div class="space-y-6">
    <!-- Quick Settings Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Recent Activity -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
        <div class="space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Last sign-in</span>
            <span class="text-gray-900 dark:text-white">Today at 9:30 AM</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Profile updated</span>
            <span class="text-gray-900 dark:text-white">2 days ago</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Password changed</span>
            <span class="text-gray-900 dark:text-white">Last week</span>
          </div>
        </div>
      </div>

      <!-- Account Summary -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Summary</h3>
        <div class="space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Role</span>
            <span class="text-gray-900 dark:text-white capitalize">{{ currentUser?.role }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Account type</span>
            <span class="text-gray-900 dark:text-white">Google Account</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Member since</span>
            <span class="text-gray-900 dark:text-white">{{ memberSince }}</span>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div class="space-y-2">
          <button
            @click="$router.push('/settings/profile')"
            class="w-full text-left text-sm text-green-600 dark:text-green-400 hover:underline"
          >
            Update profile info
          </button>
          <button
            @click="$router.push('/settings/preferences')"
            class="w-full text-left text-sm text-green-600 dark:text-green-400 hover:underline"
          >
            Change preferences
          </button>
          <button
            v-if="hasPrivilege(currentUser?.role, 'SYSTEM_SETTINGS')"
            @click="$router.push('/settings/security')"
            class="w-full text-left text-sm text-green-600 dark:text-green-400 hover:underline"
          >
            Manage security
          </button>
        </div>
      </div>
    </div>

    <!-- Recommendations -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Recommendations for you</h3>
      <div class="space-y-4">
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <svg class="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
          </div>
          <div class="flex-1">
            <h4 class="text-sm font-medium text-gray-900 dark:text-white">Keep your account secure</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Review your security settings and enable two-factor authentication through Google.
            </p>
            <button class="text-sm text-green-600 dark:text-green-400 hover:underline mt-2">
              Review security
            </button>
          </div>
        </div>

        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
          </div>
          <div class="flex-1">
            <h4 class="text-sm font-medium text-gray-900 dark:text-white">Complete your profile</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Add more information to your profile to help colleagues find and connect with you.
            </p>
            <button 
              @click="$router.push('/settings/profile')"
              class="text-sm text-green-600 dark:text-green-400 hover:underline mt-2"
            >
              Update profile
            </button>
          </div>
        </div>

        <div 
          v-if="hasPrivilege(currentUser?.role, 'ATTENDANCE_MANAGEMENT')"
          class="flex items-start space-x-3"
        >
          <div class="flex-shrink-0">
            <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
              <svg class="w-4 h-4 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 1.79 4 4 4h8c0-2.21-1.79-4-4-4H8c-2.21 0-4-1.79-4-4zm0 0V4c0-2.21 1.79-4 4-4h4c2.21 0 4 1.79 4 4v3M4 7h16"></path>
              </svg>
            </div>
          </div>
          <div class="flex-1">
            <h4 class="text-sm font-medium text-gray-900 dark:text-white">Manage your data</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Review what data is stored in SchoolSync and manage your privacy settings.
            </p>
            <button 
              @click="$router.push('/settings/data-management')"
              class="text-sm text-green-600 dark:text-green-400 hover:underline mt-2"
            >
              View data settings
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'

const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

const memberSince = computed(() => {
  // This could be calculated from actual user creation date
  return 'September 2024'
})
</script>
