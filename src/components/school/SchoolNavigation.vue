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
          <UserDropdown
            v-if="currentUser"
            :show-name="true"
            :show-quick-actions="true"
            @dashboard-click="handleDashboardClick"
            @logout="handleLogout"
          />

          <!-- Login Button if not authenticated -->
          <div v-else class="flex items-center space-x-3">
            <router-link
              to="/login"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Sign In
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

          <UserDropdownMobile
            v-if="currentUser"
            :show-quick-actions="true"
            @dashboard-click="handleDashboardClick"
            @logout="handleLogout"
            @close="closeMobileMenu"
          />

          <div v-else class="space-y-1">
            <router-link
              to="/login"
              @click="closeMobileMenu"
              class="block px-3 py-2 text-center bg-green-600 hover:bg-green-700 text-white rounded-lg text-base font-medium transition-colors"
            >
              Sign In
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import logoImage from '@/assets/logo.png'

import { useAuthStore } from '@/stores/authStore'
import { useDarkMode } from '@/composables/useDarkMode'

import UserDropdown from '@/components/shared/UserDropdown.vue'
import UserDropdownMobile from '@/components/shared/UserDropdownMobile.vue'

import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)
const { isDarkMode, toggleDarkMode } = useDarkMode()

// State
const showMobileMenu = ref(false)





const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const handleDashboardClick = () => {
  // Dashboard click handling is managed by the UserDropdown component
  // The component will handle navigation automatically
  closeMobileMenu()
}



const handleLogout = async () => {
  try {
    await authStore.logout()
    showMobileMenu.value = false
    router.push('/')
  } catch (error) {
    console.error('Logout error:', error)
  }
}

// Close dropdowns when clicking outside
const handleClickOutside = (event: Event) => {
  const target = event.target as Element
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
