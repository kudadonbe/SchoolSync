<template>
  <nav class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo and Brand -->
        <div class="flex items-center">
          <router-link to="/platform" class="flex items-center space-x-3">
            <div class="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
              <HomeModernIcon class="h-5 w-5 text-white" />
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
          <UserDropdown v-if="isAuthenticated" variant="compact" />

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
            <UserDropdownMobile @close="closeMobileMenu" />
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
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import {
  Bars3Icon,
  XMarkIcon,
  HomeModernIcon
} from '@heroicons/vue/24/outline'

import { useAuthStore } from '@/stores/authStore'
import UserDropdown from '@/components/shared/UserDropdown.vue'
import UserDropdownMobile from '@/components/shared/UserDropdownMobile.vue'

const authStore = useAuthStore()
const { isAuthenticated } = storeToRefs(authStore)

// Navigation state
const showMobileMenu = ref(false)

// Public navigation items
const navigationItems = [
  { name: 'Home', path: '/platform' }, // SchoolSync main platform page
  { name: 'Dashboards', path: '/schoolsync' }, // SchoolSync dashboard overview
  { name: 'Features', path: '#' }, // Platform features and capabilities
  { name: 'Support', path: '#' }, // Help and documentation
  { name: 'Contact', path: '#' } // Contact and support
]

// Public navigation items

// Menu toggling
const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}
</script>
