<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Personal Info</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        Manage your personal information and account settings
      </p>
    </div>

      <!-- Profile Card - Full Width at Top -->
      <div class="mb-8">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <div class="flex flex-col items-center">
            <div class="relative">
              <img
                v-if="currentUser?.photoURL && !imageFailed"
                :src="currentUser.photoURL"
                @error="handleImageError"
                class="w-32 h-32 rounded-full object-cover"
                alt="Profile Photo"
                referrerpolicy="no-referrer"
              />
              <div
                v-else
                class="w-32 h-32 rounded-full bg-green-600 flex items-center justify-center"
              >
                <svg class="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
            <h2 class="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
              {{ currentUser?.displayName || 'User' }}
            </h2>
            <p class="text-lg text-gray-600 dark:text-gray-400 mt-2">{{ userRoleDisplay }}</p>
            <div class="mt-3 max-w-md">
              <p class="text-sm text-gray-500 dark:text-gray-500 text-center break-words">
                {{ currentUser?.email }}
              </p>
            </div>

            <!-- Quick Stats - Horizontal Layout -->
            <div class="mt-8 flex gap-8">
              <div class="text-center">
                <div class="text-2xl font-bold text-gray-900 dark:text-white">
                  {{ accountAge }}
                </div>
                <div class="text-sm text-gray-600 dark:text-gray-400">Days Active</div>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold text-gray-900 dark:text-white">
                  {{ lastLoginDisplay }}
                </div>
                <div class="text-sm text-gray-600 dark:text-gray-400">Last Login</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Personal Information -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Personal Information</h3>
        </div>

        <div class="p-6">
          <div class="space-y-6">
            <!-- Display Name (Read-only) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Display Name
              </label>
              <input
                :value="currentUser?.displayName || 'Not provided'"
                type="text"
                readonly
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white"
              />
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Display name comes from your Google account.
              </p>
            </div>

            <!-- Email (Read-only) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                :value="currentUser?.email"
                type="email"
                readonly
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white text-sm break-all"
                style="word-break: break-all; overflow-wrap: break-word;"
              />
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Email comes from your Google account and cannot be changed.
              </p>
            </div>

            <!-- Role (Read-only) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Role
              </label>
              <input
                :value="userRoleDisplay"
                type="text"
                readonly
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white"
              />
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Role is assigned by administrators and cannot be changed.
              </p>
            </div>

            <!-- Account Information -->
            <div class="grid grid-cols-1 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Account Created
                </label>
                <input
                  :value="accountCreatedDisplay"
                  type="text"
                  readonly
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <!-- Future Additional Information Placeholder -->
            <div class="mt-8 p-4 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <p class="text-sm font-medium text-blue-800 dark:text-blue-200">Additional Profile Information</p>
                  <p class="text-xs text-blue-600 dark:text-blue-400">More customizable profile fields will be available in future updates.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Account Actions -->
      <div class="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Account Actions</h3>
        </div>

        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Settings -->
            <button
              @click="$router.push('/settings/preferences')"
              class="flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              User Preferences
            </button>

            <!-- Sign Out -->
            <button
              @click="handleSignOut"
              class="flex items-center justify-center px-4 py-3 border border-red-300 dark:border-red-600 rounded-lg text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      </div>

    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

// State
const imageFailed = ref(false)

// Handle image error
const handleImageError = () => {
  imageFailed.value = true
}

// Computed properties
const userRoleDisplay = computed(() => {
  const role = currentUser.value?.role
  if (!role) return 'Unknown Role'

  // Convert role to display format
  return role.split('_').map(word =>
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ')
})

const accountAge = computed(() => {
  if (!currentUser.value?.createdAt) return '0'

  const created = currentUser.value.createdAt instanceof Date ?
    currentUser.value.createdAt :
    new Date()
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - created.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  return diffDays.toString()
})

const lastLoginDisplay = computed(() => {
  if (!currentUser.value?.lastLoginAt) return 'Today'

  const lastLogin = currentUser.value.lastLoginAt instanceof Date ?
    currentUser.value.lastLoginAt :
    new Date()
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - lastLogin.getTime())
  const diffHours = Math.floor(diffTime / (1000 * 60 * 60))

  if (diffHours < 1) return 'Now'
  if (diffHours < 24) return `${diffHours}h ago`

  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
})

const accountCreatedDisplay = computed(() => {
  if (!currentUser.value?.createdAt) return 'Unknown'

  const created = currentUser.value.createdAt instanceof Date ?
    currentUser.value.createdAt :
    new Date()
  return created.toLocaleDateString()
})

// Actions
const handleSignOut = async () => {
  await authStore.logout()
  router.push('/')
}
</script>
