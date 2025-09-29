<template>
  <nav class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo and Brand -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center space-x-3">
            <div class="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-lg">S</span>
            </div>
            <span class="text-xl font-bold text-gray-900 dark:text-white">SchoolSync</span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link
            v-for="item in navigationItems"
            :key="item.path"
            :to="item.path"
            class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 text-sm font-medium transition-colors"
            :class="{ 'text-green-600 dark:text-green-400': $route.path === item.path }"
          >
            {{ item.name }}
          </router-link>
        </div>

        <!-- User Menu / Auth Actions -->
        <div class="hidden md:flex items-center space-x-4">
          <!-- Authenticated User -->
          <div v-if="isAuthenticated" class="relative">
            <button
              @click="toggleUserMenu"
              class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
            >
              <div class="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center">
                <span class="text-white text-sm font-medium">
                  {{ userInitials }}
                </span>
              </div>
              <span class="text-sm font-medium">{{ userName }}</span>
              <ChevronDownIcon class="h-4 w-4" />
            </button>

            <!-- User Dropdown Menu -->
            <div
              v-if="showUserMenu"
              v-click-outside="closeUserMenu"
              class="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1"
            >
              <!-- Available Dashboards -->
              <div v-if="availableDashboards.length > 0" class="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                <p class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Dashboards</p>
              </div>
              <router-link
                v-for="dashboard in availableDashboards"
                :key="dashboard.path"
                :to="dashboard.path"
                class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                @click="closeUserMenu"
              >
                <component :is="dashboard.icon" class="h-4 w-4 mr-3 text-gray-400" />
                {{ dashboard.name }}
              </router-link>

              <!-- User Actions -->
              <div class="border-t border-gray-200 dark:border-gray-700 mt-1">
                <button
                  @click="handleLogout"
                  class="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <ArrowRightOnRectangleIcon class="h-4 w-4 mr-3" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          <!-- Unauthenticated User -->
          <div v-else class="flex items-center space-x-3">
            <router-link
              to="/login"
              class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 text-sm font-medium transition-colors"
            >
              Sign In
            </router-link>
            <router-link
              to="/contact"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Contact Us
            </router-link>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button
            @click="toggleMobileMenu"
            class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 p-2"
          >
            <Bars3Icon v-if="!showMobileMenu" class="h-6 w-6" />
            <XMarkIcon v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="showMobileMenu" class="md:hidden border-t border-gray-200 dark:border-gray-700">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <!-- Navigation Links -->
        <router-link
          v-for="item in navigationItems"
          :key="item.path"
          :to="item.path"
          @click="closeMobileMenu"
          class="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          :class="{ 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20': $route.path === item.path }"
        >
          {{ item.name }}
        </router-link>

        <!-- Mobile Auth Section -->
        <div class="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
          <!-- Authenticated User Mobile -->
          <div v-if="isAuthenticated" class="space-y-1">
            <div class="px-3 py-2">
              <div class="flex items-center space-x-3">
                <div class="h-10 w-10 bg-green-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-medium">{{ userInitials }}</span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ userName }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ userEmail }}</p>
                </div>
              </div>
            </div>

            <!-- Mobile Dashboards -->
            <div v-if="availableDashboards.length > 0" class="space-y-1">
              <div class="px-3 py-1">
                <p class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Dashboards</p>
              </div>
              <router-link
                v-for="dashboard in availableDashboards"
                :key="dashboard.path"
                :to="dashboard.path"
                @click="closeMobileMenu"
                class="flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <component :is="dashboard.icon" class="h-4 w-4 mr-3 text-gray-400" />
                {{ dashboard.name }}
              </router-link>
            </div>

            <!-- Mobile Logout -->
            <button
              @click="handleLogout"
              class="flex items-center w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ArrowRightOnRectangleIcon class="h-4 w-4 mr-3" />
              Sign Out
            </button>
          </div>

          <!-- Unauthenticated User Mobile -->
          <div v-else class="space-y-1">
            <router-link
              to="/login"
              @click="closeMobileMenu"
              class="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              Sign In
            </router-link>
            <router-link
              to="/contact"
              @click="closeMobileMenu"
              class="block px-3 py-2 text-base font-medium bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Contact Us
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightOnRectangleIcon,
  UserGroupIcon,
  AcademicCapIcon,
  UserIcon,
  CogIcon
} from '@heroicons/vue/24/outline'

import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'

// Icons for dashboards
const dashboardIcons = {
  UsersIcon: UserGroupIcon,
  AcademicCapIcon: AcademicCapIcon,
  UserIcon: UserIcon,
  CogIcon: CogIcon
}

const router = useRouter()
const authStore = useAuthStore()
const { isAuthenticated, currentUser } = storeToRefs(authStore)

// Navigation state
const showMobileMenu = ref(false)
const showUserMenu = ref(false)

// Public navigation items
const navigationItems = [
  { name: 'Home', path: '/' },
  { name: 'Platform', path: '/platform' },
  { name: 'Features', path: '/features' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
]

// User computed properties
const userName = computed(() => currentUser.value?.displayName || currentUser.value?.email || 'User')
const userEmail = computed(() => currentUser.value?.email || '')
const userInitials = computed(() => {
  const name = userName.value
  if (name.includes(' ')) {
    const parts = name.split(' ')
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
})

// Available dashboards based on user privileges
const availableDashboards = computed(() => {
  if (!isAuthenticated.value || !currentUser.value?.role) return []

  const dashboards = []
  const userRole = currentUser.value.role

  // Administrative Dashboard
  if (hasPrivilege(userRole, 'ADMIN_FEATURES')) {
    dashboards.push({
      name: 'Administrative Dashboard',
      path: '/admin',
      icon: dashboardIcons.UsersIcon
    })
  }

  // Teacher Dashboard - if they have academic management or attendance management
  if (hasPrivilege(userRole, 'ACADEMIC_MANAGEMENT') || hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')) {
    dashboards.push({
      name: 'Teacher Dashboard',
      path: '/teacher',
      icon: dashboardIcons.AcademicCapIcon
    })
  }

  // For now, we'll add placeholder logic for Parent and Student dashboards
  // These will be implemented when we add proper parent/student role support
  if (userRole === 'parent') {
    dashboards.push({
      name: 'Parent Dashboard',
      path: '/parent',
      icon: dashboardIcons.UserIcon
    })
  }

  if (userRole === 'student') {
    dashboards.push({
      name: 'Student Dashboard',
      path: '/student',
      icon: dashboardIcons.UserIcon
    })
  }

  // Technical Console
  if (hasPrivilege(userRole, 'DEVELOPMENT_ACCESS')) {
    dashboards.push({
      name: 'Technical Console',
      path: '/tools',
      icon: dashboardIcons.CogIcon
    })
  }

  return dashboards
})

// Menu toggling
const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
  if (showMobileMenu.value) {
    showUserMenu.value = false
  }
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
  if (showUserMenu.value) {
    showMobileMenu.value = false
  }
}

const closeUserMenu = () => {
  showUserMenu.value = false
}

// Authentication actions
const handleLogout = async () => {
  try {
    await authStore.logout()
    closeUserMenu()
    closeMobileMenu()
    router.push('/')
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

// Click outside directive
interface HTMLElementWithClickOutside extends HTMLElement {
  clickOutsideEvent?: (event: Event) => void
}

const vClickOutside = {
  mounted(el: HTMLElementWithClickOutside, binding: { value: () => void }) {
    el.clickOutsideEvent = (event: Event) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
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
</script>
