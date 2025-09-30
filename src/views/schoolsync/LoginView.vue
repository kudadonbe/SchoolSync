<template>
  <PublicLayout>
    <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        <!-- SchoolSync Branding -->
        <div class="text-center">
          <div class="flex justify-center mb-6">
            <div class="bg-green-600 p-3 rounded-xl">
              <HomeModernIcon class="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to SchoolSync
          </h1>
          <p class="text-gray-600 dark:text-gray-300 text-sm">
            Sign in to access your dashboard and school management tools
          </p>
        </div>

        <!-- Login Card -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <div class="space-y-6">
            <!-- Login Benefits -->
            <div class="text-center">
              <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Access Your Tools
              </h2>
              <div class="grid grid-cols-1 gap-3 text-sm text-gray-600 dark:text-gray-300">
                <div class="flex items-center space-x-2">
                  <CheckCircleIcon class="h-4 w-4 text-green-500 flex-shrink-0" />
                  <span>Administrative Dashboard</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircleIcon class="h-4 w-4 text-green-500 flex-shrink-0" />
                  <span>Staff & Attendance Management</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircleIcon class="h-4 w-4 text-green-500 flex-shrink-0" />
                  <span>Real-time School Data</span>
                </div>
              </div>
            </div>

            <!-- Google Sign In Button -->
            <div>
              <button
                @click="authStore.loginWithGoogle"
                class="w-full flex items-center justify-center gap-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <img
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  alt="Google"
                  class="h-5 w-5"
                />
                <span>Sign in with Google</span>
              </button>
            </div>

            <!-- Security Note -->
            <div class="text-center">
              <p class="text-xs text-gray-500 dark:text-gray-400">
                Secure authentication powered by Google. Your dashboard access is determined by your role and privileges.
              </p>
            </div>
          </div>
        </div>

        <!-- Platform Information -->
        <div class="text-center">
          <p class="text-sm text-gray-600 dark:text-gray-300">
            Part of the SchoolSync platform for modern school management
          </p>
          <div class="flex justify-center space-x-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
            <span>• Secure Authentication</span>
            <span>• Role-based Access</span>
            <span>• Real-time Data</span>
          </div>
        </div>
      </div>
    </div>
  </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from '@/layouts/SchoolSyncLayout.vue'
import { useAuthStore } from '@/stores/authStore'
import { watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  CheckCircleIcon,
  HomeModernIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const authStore = useAuthStore()

// Watch for changes in currentUser and redirect to SchoolSync dashboard
watch(
  () => authStore.currentUser, // this is the value we're watching
  (user) => {
    if (user) {
      // Redirect to SchoolSync dashboard or specified redirect URL
      const redirect = router.currentRoute.value.query.redirect || '/schoolsync'
      router.push(redirect as string)
    }
  },
  { immediate: true }
)
</script>
