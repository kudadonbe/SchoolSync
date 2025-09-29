<template>
  <nav class="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- School Logo and Name -->
        <div class="flex items-center space-x-3">
          <div class="flex-shrink-0">
            <img
              :src="logoImage"
              alt="Makunudhoo School Logo"
              class="h-12 w-12 rounded-lg object-contain"
            />
          </div>
          <div class="hidden sm:block">
            <h1 class="text-xl font-bold text-gray-900 dark:text-white">
              Makunudhoo School
            </h1>
            <p class="text-sm text-gray-600 dark:text-gray-300">
              Learn to Live
            </p>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <router-link
              to="/"
              class="text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-green-600 dark:text-green-400': $route.path === '/' }"
            >
              Home
            </router-link>

            <a
              href="#about"
              class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              About Us
            </a>

            <a
              href="#programs"
              class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Programs
            </a>

            <a
              href="#admissions"
              class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Admissions
            </a>

            <a
              href="#contact"
              class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <!-- User Actions / Portal Access -->
        <div class="hidden md:flex items-center space-x-4">
          <!-- Dark Mode Toggle Button -->
          <button
            @click="toggleDarkMode"
            type="button"
            class="relative rounded-full bg-gray-100 dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 focus:outline-none transition-colors"
            title="Toggle dark mode"
          >
            <span class="sr-only">Toggle dark mode</span>
            <SunIcon v-if="isDarkMode" class="h-5 w-5" aria-hidden="true" />
            <MoonIcon v-else class="h-5 w-5" aria-hidden="true" />
          </button>

          <!-- Dashboard Access if authenticated -->
          <div v-if="currentUser" class="relative" data-dropdown>
            <button
              @click="toggleUserDropdown"
              class="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 focus:outline-none rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
              type="button"
            >
              <img
                v-if="currentUser.photoURL && !imageError"
                :src="currentUser.photoURL"
                :alt="currentUser.displayName || 'User'"
                class="h-8 w-8 rounded-full object-cover"
                referrerpolicy="no-referrer"
                @error="handleImageError"
              />
              <UserCircleIcon v-else class="h-8 w-8" />
              <span class="hidden sm:block">{{ currentUser.displayName }}</span>
              <ChevronDownIcon class="h-4 w-4" />
            </button>

            <!-- User Dropdown -->
            <div
              v-if="showUserDropdown"
              class="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50"
            >
              <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{ currentUser.displayName }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">{{ currentUser.email }}</p>
              </div>

              <!-- Dashboard Links -->
              <div class="py-2">
                <router-link
                  to="/profile"
                  class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <UserCircleIcon class="h-4 w-4 mr-3" />
                  Your Profile
                </router-link>

                <router-link
                  to="/settings"
                  class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Cog6ToothIcon class="h-4 w-4 mr-3" />
                  Settings
                </router-link>

                <div v-if="availableDashboards.length > 0" class="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
                  <router-link
                    v-for="dashboard in availableDashboards"
                    :key="dashboard.route"
                    :to="dashboard.route"
                    class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <component :is="dashboard.icon" class="h-4 w-4 mr-3" />
                    {{ dashboard.name }}
                  </router-link>
                </div>
              </div>

              <div class="border-t border-gray-200 dark:border-gray-700 py-2">
                <button
                  @click="handleLogout"
                  class="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <ArrowRightOnRectangleIcon class="h-4 w-4 mr-3" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          <!-- Login Button if not authenticated -->
          <div v-else class="flex items-center space-x-3">
            <router-link
              to="/login"
              class="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Sign In
            </router-link>
            <router-link
              to="/login?redirect=/dashboard"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Staff Portal
            </router-link>
          </div>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden" data-mobile-menu>
          <button
            @click="toggleMobileMenu"
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Bars3Icon v-if="!showMobileMenu" class="h-6 w-6" />
            <XMarkIcon v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="showMobileMenu" class="md:hidden" data-mobile-menu>
      <div class="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <router-link
          to="/"
          @click="closeMobileMenu"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          :class="{ 'text-green-600 dark:text-green-400 bg-gray-100 dark:bg-gray-800': $route.path === '/' }"
        >
          Home
        </router-link>

        <a
          href="#about"
          @click="closeMobileMenu"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          About Us
        </a>

        <a
          href="#programs"
          @click="closeMobileMenu"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Programs
        </a>

        <a
          href="#admissions"
          @click="closeMobileMenu"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Admissions
        </a>

        <a
          href="#contact"
          @click="closeMobileMenu"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Contact
        </a>

        <!-- Mobile User Actions -->
        <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
          <!-- Dark Mode Toggle in Mobile -->
          <div class="px-3 py-2">
            <button
              @click="toggleDarkMode"
              class="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <SunIcon v-if="isDarkMode" class="h-5 w-5 mr-3" />
              <MoonIcon v-else class="h-5 w-5 mr-3" />
              {{ isDarkMode ? 'Light Mode' : 'Dark Mode' }}
            </button>
          </div>

          <div v-if="currentUser" class="space-y-1">
            <div class="px-3 py-2">
              <p class="text-sm font-medium text-gray-900 dark:text-white">{{ currentUser.displayName }}</p>
              <p class="text-sm text-gray-600 dark:text-gray-300">{{ currentUser.email }}</p>
            </div>

            <router-link
              v-for="dashboard in availableDashboards"
              :key="dashboard.route"
              :to="dashboard.route"
              @click="closeMobileMenu"
              class="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <component :is="dashboard.icon" class="h-5 w-5 mr-3" />
              {{ dashboard.name }}
            </router-link>

            <button
              @click="handleLogout"
              class="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ArrowRightOnRectangleIcon class="h-5 w-5 mr-3" />
              Sign Out
            </button>
          </div>

          <div v-else class="space-y-1">
            <router-link
              to="/login"
              @click="closeMobileMenu"
              class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Sign In
            </router-link>

            <router-link
              to="/login?redirect=/dashboard"
              @click="closeMobileMenu"
              class="block px-3 py-2 text-center bg-green-600 hover:bg-green-700 text-white rounded-lg text-base font-medium transition-colors"
            >
              Staff Portal
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import logoImage from '@/assets/logo.png'

import { useAuthStore } from '@/stores/authStore'
import { useDarkMode } from '@/composables/useDarkMode'
import { hasPrivilege } from '@/utils/roleHelpers'

import {
  Bars3Icon,
  XMarkIcon,
  UserCircleIcon,
  ChevronDownIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
  AcademicCapIcon,
  UsersIcon,
  HomeIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)
const { isDarkMode, toggleDarkMode } = useDarkMode()

// Mobile menu state
const showMobileMenu = ref(false)
const showUserDropdown = ref(false)
const imageError = ref(false)

const handleImageError = () => {
  imageError.value = true
}

// Available dashboards based on user privileges
const availableDashboards = computed(() => {
  if (!currentUser.value?.role) return []

  const dashboards = []

  // Administrative Dashboard
  if (hasPrivilege(currentUser.value.role, 'ADMIN_FEATURES')) {
    dashboards.push({
      name: 'Administrative Dashboard',
      route: '/admin',
      icon: Cog6ToothIcon
    })
  }

  // Teacher Dashboard
  if (hasPrivilege(currentUser.value.role, 'ACADEMIC_MANAGEMENT')) {
    dashboards.push({
      name: 'Teacher Dashboard',
      route: '/teacher',
      icon: AcademicCapIcon
    })
  }

  // Parent Dashboard
  if (currentUser.value.role === 'parent') {
    dashboards.push({
      name: 'Parent Dashboard',
      route: '/parent',
      icon: UsersIcon
    })
  }

  // Student Dashboard
  if (currentUser.value.role === 'student') {
    dashboards.push({
      name: 'Student Dashboard',
      route: '/student',
      icon: HomeIcon
    })
  }

  return dashboards
})

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
  if (showMobileMenu.value) {
    showUserDropdown.value = false
  }
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const toggleUserDropdown = () => {
  showUserDropdown.value = !showUserDropdown.value
  console.log('User dropdown toggled:', showUserDropdown.value) // Debug log
  if (showUserDropdown.value) {
    showMobileMenu.value = false
  }
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    showUserDropdown.value = false
    showMobileMenu.value = false
    router.push('/')
  } catch (error) {
    console.error('Logout error:', error)
  }
}

// Close dropdowns when clicking outside
const handleClickOutside = (event: Event) => {
  const target = event.target as Element
  if (!target.closest('[data-dropdown]')) {
    if (showUserDropdown.value) {
      showUserDropdown.value = false
      console.log('Dropdown closed by outside click') // Debug log
    }
  }
  if (!target.closest('[data-mobile-menu]')) {
    if (showMobileMenu.value) {
      showMobileMenu.value = false
    }
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  console.log('Current user on mount:', currentUser.value) // Debug log
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
