<template>
  <div class="space-y-1">
    <!-- User Info -->
    <div class="px-3 py-2">
      <div class="flex items-center space-x-3">
        <div class="relative">
          <img
            v-if="userPhotoURL && !imageError"
            :src="userPhotoURL"
            :alt="userName"
            class="h-10 w-10 rounded-full object-cover border border-gray-200 dark:border-gray-600"
            referrerpolicy="no-referrer"
            @error="handleImageError"
          />
          <div v-else class="h-10 w-10 bg-green-600 rounded-full flex items-center justify-center">
            <span class="text-white font-medium">{{ userInitials }}</span>
          </div>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-900 dark:text-white truncate">{{ displayName }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ userEmail }}</p>
          <p v-if="userRole" class="text-xs text-green-600 dark:text-green-400 font-medium">
            {{ formatUserRole(userRole) }}
          </p>
        </div>
      </div>
    </div>

    <!-- Available Dashboards -->
    <div v-if="availableDashboards.length > 0" class="space-y-1">
      <div class="px-3 py-1">
        <p class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          Dashboards
        </p>
      </div>
      <router-link
        v-for="dashboard in availableDashboards"
        :key="dashboard.path"
        :to="dashboard.path"
        @click="handleDashboardClick(dashboard)"
        class="flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
      >
        <component :is="dashboard.icon" class="h-4 w-4 mr-3 text-gray-400" />
        <span class="flex-1">{{ dashboard.name }}</span>
        <span v-if="dashboard.status" class="text-xs px-2 py-1 rounded-full"
              :class="getStatusClass(dashboard.status)">
          {{ dashboard.status }}
        </span>
      </router-link>
    </div>

    <!-- Quick Actions -->
    <div v-if="showQuickActions" class="space-y-1">
      <div class="px-3 py-1">
        <p class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          Quick Actions
        </p>
      </div>
      <button
        class="flex items-center w-full px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-left"
        @click="$emit('profile-click')"
      >
        <UserIcon class="h-4 w-4 mr-3 text-gray-400" />
        View Profile
      </button>
      <router-link
        to="/settings"
        @click="$emit('close')"
        class="flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
      >
        <CogIcon class="h-4 w-4 mr-3 text-gray-400" />
        Settings
      </router-link>
    </div>

    <!-- Logout -->
    <div class="pt-2">
      <button
        @click="handleLogout"
        class="flex items-center w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-left"
      >
        <ArrowRightStartOnRectangleIcon class="h-4 w-4 mr-3" />
        Sign Out
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ArrowRightStartOnRectangleIcon,
  UserIcon,
  CogIcon
} from '@heroicons/vue/24/outline'

import { useAuthStore } from '@/stores/authStore'
import { useUserDashboards, type Dashboard } from '@/composables/useUserDashboards'
import { formatUserRole, getUserInitials, getDisplayName } from '@/utils/userHelpers'

// Props
interface Props {
  showQuickActions?: boolean
}

withDefaults(defineProps<Props>(), {
  showQuickActions: true
})

// Emits
const emit = defineEmits<{
  'dashboard-click': [dashboard: Dashboard]
  'profile-click': []
  'logout': []
  'close': []
}>()

// Composables
const router = useRouter()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)
const { availableDashboards } = useUserDashboards()

// State
const imageError = ref(false)

// User computed properties
const userName = computed(() =>
  currentUser.value?.displayName ||
  currentUser.value?.email ||
  'User'
)

const displayName = computed(() =>
  getDisplayName(currentUser.value?.displayName, currentUser.value?.email)
)

const userEmail = computed(() => currentUser.value?.email || '')

const userPhotoURL = computed(() => currentUser.value?.photoURL || null)

const userRole = computed(() => currentUser.value?.role || null)

const userInitials = computed(() =>
  getUserInitials(currentUser.value?.displayName, currentUser.value?.email)
)

// Available dashboards based on user privileges
// Note: Now using useUserDashboards() composable instead of inline logic

// Methods
const handleImageError = () => {
  imageError.value = true
}

// Role formatting is now handled by the formatUserRole utility

const handleDashboardClick = (dashboard: Dashboard) => {
  emit('dashboard-click', dashboard)
  emit('close')
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    emit('logout')
    emit('close')
    router.push('/')
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

const getStatusClass = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    case 'coming-soon':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }
}
</script>
