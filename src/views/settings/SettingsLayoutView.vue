<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="flex">
      <!-- Sidebar Navigation -->
      <div class="w-64 bg-white dark:bg-gray-800 shadow-sm border-r border-gray-200 dark:border-gray-700 min-h-screen">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Settings</h2>

          <nav class="space-y-1">
            <!-- Home -->
            <router-link
              to="/settings"
              :class="[
                $route.path === '/settings'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              Home
            </router-link>

            <!-- Personal Info -->
            <router-link
              to="/settings/profile"
              :class="[
                $route.path === '/settings/profile'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
              Personal info
            </router-link>

            <!-- Data & Privacy -->
            <router-link
              to="/settings/data-management"
              :class="[
                $route.path === '/settings/data-management'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
              Data & privacy
            </router-link>

            <!-- Security -->
            <router-link
              to="/settings/security"
              v-if="hasPrivilege(currentUser?.role, 'SYSTEM_SETTINGS')"
              :class="[
                $route.path === '/settings/security'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
              Security
            </router-link>

            <!-- Preferences -->
            <router-link
              to="/settings/preferences"
              :class="[
                $route.path === '/settings/preferences'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              Preferences
            </router-link>

            <!-- System Settings (Admin only) -->
            <router-link
              to="/settings/system"
              v-if="hasPrivilege(currentUser?.role, 'SYSTEM_SETTINGS')"
              :class="[
                $route.path === '/settings/system'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
              System Settings
            </router-link>

            <!-- Developer Tools -->
            <router-link
              to="/settings/developer-tools"
              v-if="hasPrivilege(currentUser?.role, 'DEVELOPMENT_ACCESS')"
              :class="[
                $route.path === '/settings/developer-tools'
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
              Developer Tools
            </router-link>
          </nav>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="flex-1">
        <div class="max-w-4xl mx-auto px-6 py-8">
          <!-- Welcome Header -->
          <div class="mb-8" v-if="$route.path === '/settings'">
            <div class="flex items-center justify-between mb-6">
              <div>
                <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
                  Welcome, {{ currentUser?.displayName || 'User' }}
                </h1>
                <p class="text-gray-600 dark:text-gray-400 mt-2">
                  Manage your info, privacy, and security to make SchoolSync work better for you.
                  <a href="#" class="text-green-600 dark:text-green-400 hover:underline">Learn more</a>
                </p>
              </div>
              <!-- Search -->
              <div class="relative">
                <input
                  type="text"
                  placeholder="Search Account"
                  class="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <svg class="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>

            <!-- Feature Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Account Storage -->
              <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Account Data</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Monitor your SchoolSync data and storage usage
                    </p>
                    <div class="flex items-center">
                      <div class="flex-1">
                        <div class="flex items-baseline">
                          <span class="text-2xl font-bold text-gray-900 dark:text-white">{{ dataUsage }}</span>
                          <span class="text-sm text-gray-500 dark:text-gray-400 ml-1">records stored</span>
                        </div>
                        <div class="mt-2">
                          <div class="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div class="bg-green-600 h-2 rounded-full" :style="{ width: dataUsagePercent + '%' }"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button class="ml-4 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Support -->
              <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Support & Help</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Get help with SchoolSync features and troubleshooting
                    </p>
                    <button class="text-green-600 dark:text-green-400 text-sm font-medium hover:underline">
                      Contact Support
                    </button>
                  </div>
                  <button class="ml-4 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Privacy & Personalization -->
            <div class="mt-8">
              <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Privacy & personalization</h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  See the data in your SchoolSync account and choose what activity is saved to personalize your experience
                </p>
                <button
                  @click="$router.push('/settings/data-management')"
                  class="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Manage your data & privacy
                </button>
              </div>
            </div>
          </div>

          <!-- Route Content -->
          <router-view v-if="$route.path !== '/settings'" />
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

// Mock data for demo purposes
const dataUsage = computed(() => {
  // This would be calculated from actual data
  return '1,247'
})

const dataUsagePercent = computed(() => {
  // This would be calculated based on actual usage
  return 15
})
</script>
