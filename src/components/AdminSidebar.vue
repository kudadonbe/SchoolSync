<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege, type PrivilegeGroup } from '@/utils/roleHelpers'
import { useRoute } from 'vue-router'
import { adminNavigationConfig, getVisibleNavItems, isNavItemActive, type NavItem } from '@/config/navigation'

// Props for layout integration
defineProps<{
  collapsed?: boolean
}>()

// Emit event for expanding sidebar when collapsed
const emit = defineEmits<{
  expand: []
  navigate: []
}>()

const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)
const route = useRoute()

// State for expandable sections
const expandedSections = ref<Record<string, boolean>>({
  hr: true // HR section expanded by default
})

// Computed navigation items filtered by user privileges
const visibleNavItems = computed(() => {
  return getVisibleNavItems(adminNavigationConfig, (privilegeGroup: PrivilegeGroup) => {
    return hasPrivilege(currentUser.value?.role, privilegeGroup)
  })
})

// Helper function to check if route is active
const isRouteActive = (item: NavItem): boolean => {
  return isNavItemActive(item, route.path)
}

// Check if any child route is active
const isAnyChildActive = (item: NavItem): boolean => {
  if (!item.children) return false
  return item.children.some(child => isRouteActive(child))
}

// Toggle expandable section
const toggleSection = (sectionId: string) => {
  expandedSections.value[sectionId] = !expandedSections.value[sectionId]
}

const handleSignOut = async () => {
  await authStore.logout()
}

// Handle collapsed sidebar click to expand
const handleExpandClick = () => {
  emit('expand')
}

// Handle navigation click
const handleNavigation = () => {
  emit('navigate')
}
</script>

<template>
  <!-- Admin Sidebar - Clickable when collapsed -->
  <div
    :class="[
      'bg-white dark:bg-gray-800 shadow-sm border-r border-gray-200 dark:border-gray-700 min-h-screen transition-all duration-300',
      collapsed ? 'w-16 overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-750' : 'w-64'
    ]"
    @click="collapsed ? handleExpandClick() : undefined"
    :title="collapsed ? 'Click to expand sidebar' : undefined"
  >
    <div :class="collapsed ? 'p-2' : 'p-6'">
      <h2 v-show="!collapsed" class="text-xl font-semibold text-gray-900 dark:text-white mb-6">Admin Panel</h2>

      <!-- Collapsed state icon -->
      <div v-show="collapsed" class="text-center mb-6 mt-4">
        <div class="w-8 h-8 mx-auto bg-green-600 rounded flex items-center justify-center">
          <span class="text-white text-sm font-bold">A</span>
        </div>
      </div>

      <!-- Full Navigation -->
      <nav v-show="!collapsed" class="space-y-1">
        <template v-for="item in visibleNavItems" :key="item.id">
          <!-- Non-expandable navigation items -->
          <router-link
            v-if="!item.isExpandable"
            :to="item.route"
            @click="handleNavigation"
            :class="[
              isRouteActive(item)
                ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
              'flex items-center px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
            ]"
          >
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
            </svg>
            {{ item.label }}
          </router-link>

          <!-- Expandable navigation items (like HR) -->
          <div v-else>
            <!-- Parent item with toggle -->
            <button
              @click="toggleSection(item.id)"
              :class="[
                isRouteActive(item) || isAnyChildActive(item)
                  ? 'bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                'w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
                </svg>
                {{ item.label }}
              </div>
              <svg
                :class="['w-4 h-4 transition-transform', expandedSections[item.id] ? 'rotate-90' : '']"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <!-- Child navigation items -->
            <div v-if="expandedSections[item.id]" class="ml-8 mt-1 space-y-1">
              <router-link
                v-for="child in item.children"
                :key="child.id"
                :to="child.route"
                @click="handleNavigation"
                :class="[
                  isRouteActive(child)
                    ? 'bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white',
                  'flex items-center px-3 py-2 text-sm rounded-l-md transition-colors'
                ]"
              >
                <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="child.icon"></path>
                </svg>
                {{ child.label }}
              </router-link>
            </div>
          </div>
        </template>
      </nav>

      <!-- Collapsed Icon Navigation -->
      <nav v-show="collapsed" class="space-y-1 mt-6">
        <router-link
          v-for="item in visibleNavItems.filter(item => !item.isExpandable)"
          :key="`collapsed-${item.id}`"
          :to="item.route"
          @click="handleNavigation"
          :class="[
            isRouteActive(item)
              ? 'bg-green-50 dark:bg-green-900 text-green-600 dark:text-green-300'
              : 'text-gray-600 dark:text-gray-400 hover:text-green-600 hover:bg-gray-50 dark:hover:bg-gray-700',
            'block p-2 rounded text-center transition-colors group'
          ]"
          :title="item.label"
        >
          <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
          </svg>
        </router-link>

        <!-- Collapsed HR icon (expandable items) -->
        <router-link
          v-for="item in visibleNavItems.filter(item => item.isExpandable)"
          :key="`collapsed-${item.id}`"
          :to="item.route"
          @click="handleNavigation"
          :class="[
            isRouteActive(item) || isAnyChildActive(item)
              ? 'bg-green-50 dark:bg-green-900 text-green-600 dark:text-green-300'
              : 'text-gray-600 dark:text-gray-400 hover:text-green-600 hover:bg-gray-50 dark:hover:bg-gray-700',
            'block p-2 rounded text-center transition-colors group'
          ]"
          :title="item.label"
        >
          <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
          </svg>
        </router-link>
      </nav>

      <!-- User Info & Sign Out -->
      <div v-show="!collapsed" class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div class="flex items-center mb-4">
          <div class="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
            <span class="text-white text-sm font-medium">
              {{ currentUser?.displayName?.charAt(0) || 'U' }}
            </span>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
              {{ currentUser?.displayName || 'User' }}
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {{ currentUser?.role?.replace('_', ' ') || 'Admin' }}
            </p>
          </div>
        </div>

        <button
          @click="handleSignOut"
          class="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-l-md transition-colors"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
          </svg>
          Sign Out
        </button>
      </div>
    </div>
  </div>
</template>
