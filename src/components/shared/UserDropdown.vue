<template>
  <!-- Desktop User Dropdown -->
  <div class="relative">
    <button
      @click.stop="toggleDropdown"
      class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 focus:outline-none rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
      :class="buttonClass"
      type="button"
    >
      <!-- User Avatar with Photo Support -->
      <div class="relative">
        <img
          v-if="userPhotoURL && !imageError"
          :src="userPhotoURL"
          :alt="userName"
          class="h-8 w-8 rounded-full object-cover border border-gray-200 dark:border-gray-600"
          referrerpolicy="no-referrer"
          @error="handleImageError"
        />
        <div v-else class="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center">
          <span class="text-white text-sm font-medium">
            {{ userInitials }}
          </span>
        </div>
      </div>
      <!-- User Name -->
      <span v-if="showName" class="text-sm font-medium hidden sm:block">{{ displayName }}</span>
      <!-- Dropdown Arrow -->
      <ChevronDownIcon class="h-4 w-4 transition-transform" :class="{ 'rotate-180': isOpen }" />
    </button>

    <!-- Dropdown Menu -->
    <div
      v-if="isOpen"
      v-click-outside="closeDropdown"
      class="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1"
      style="z-index: 9999;"
      :class="dropdownClass"
    >
      <!-- User Info Section -->
      <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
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
            <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
              {{ displayName }}
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
              {{ userEmail }}
            </p>
            <p v-if="userRole" class="text-xs text-green-600 dark:text-green-400 font-medium">
              {{ formatUserRole(userRole) }}
            </p>
          </div>
        </div>
      </div>

      <!-- Available Dashboards -->
      <div v-if="availableDashboards.length > 0">
        <div class="px-4 py-2">
          <p class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Dashboards
          </p>
        </div>
        <router-link
          v-for="dashboard in availableDashboards"
          :key="dashboard.path"
          :to="dashboard.path"
          class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          @click="handleDashboardClick(dashboard)"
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
      <div v-if="showQuickActions">
        <div class="border-t border-gray-200 dark:border-gray-700 px-4 py-2">
          <p class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Quick Actions
          </p>
        </div>
        <button
          class="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          @click="$emit('profile-click')"
        >
          <UserIcon class="h-4 w-4 mr-3 text-gray-400" />
          View Profile
        </button>
        <router-link
          to="/settings"
          class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          @click="closeDropdown"
        >
          <CogIcon class="h-4 w-4 mr-3 text-gray-400" />
          Settings
        </router-link>
      </div>

      <!-- Logout Section -->
      <div class="border-t border-gray-200 dark:border-gray-700 mt-1">
        <button
          @click="handleLogout"
          class="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ArrowRightStartOnRectangleIcon class="h-4 w-4 mr-3" />
          Sign Out
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ChevronDownIcon,
  ArrowRightStartOnRectangleIcon,
  UserIcon,
  CogIcon
} from '@heroicons/vue/24/outline'

import { useAuthStore } from '@/stores/authStore'
import { useUserDashboards, type Dashboard } from '@/composables/useUserDashboards'
import { formatUserRole, getUserInitials, getDisplayName } from '@/utils/userHelpers'

// Props
interface Props {
  showName?: boolean
  showQuickActions?: boolean
  buttonClass?: string
  dropdownClass?: string
  variant?: 'default' | 'compact'
}

withDefaults(defineProps<Props>(), {
  showName: true,
  showQuickActions: true,
  buttonClass: '',
  dropdownClass: '',
  variant: 'default'
})

// Emits
const emit = defineEmits<{
  'dropdown-open': []
  'dropdown-close': []
  'dashboard-click': [dashboard: Dashboard]
  'profile-click': []
  'logout': []
}>()

// Composables
const router = useRouter()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)
const { availableDashboards } = useUserDashboards()

// State
const isOpen = ref(false)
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

// Methods
const toggleDropdown = () => {
  isOpen.value = !isOpen.value
  console.log('Dropdown toggled:', isOpen.value) // Debug log
  if (isOpen.value) {
    emit('dropdown-open')
  } else {
    emit('dropdown-close')
  }
}

const closeDropdown = () => {
  isOpen.value = false
  console.log('Dropdown closed') // Debug log
  emit('dropdown-close')
}

const handleImageError = () => {
  imageError.value = true
}

// Role formatting is now handled by the formatUserRole utility
// Available dashboards based on user privileges
// Note: Now using useUserDashboards() composable instead of inline logic

const handleDashboardClick = (dashboard: Dashboard) => {
  emit('dashboard-click', dashboard)
  closeDropdown()
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    closeDropdown()
    emit('logout')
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

// Click outside directive
interface HTMLElementWithClickOutside extends HTMLElement {
  clickOutsideEvent?: (event: Event) => void
}

const vClickOutside = {
  mounted(el: HTMLElementWithClickOutside, binding: { value: () => void }) {
    el.clickOutsideEvent = (event: Event) => {
      const target = event.target as Node
      if (!(el === target || el.contains(target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el: HTMLElementWithClickOutside) {
    if (el.clickOutsideEvent) {
      document.removeEventListener('click', el.clickOutsideEvent)
    }
  }
}

// Expose methods for parent components
defineExpose({
  closeDropdown,
  toggleDropdown,
  isOpen: computed(() => isOpen.value)
})
</script>
