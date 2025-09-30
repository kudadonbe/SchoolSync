<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege, type PrivilegeGroup } from '@/utils/roleHelpers'
import { useRoute } from 'vue-router'
import { adminNavigationConfig, getVisibleNavItems, isNavItemActive, type NavItem } from '@/config/navigation'
import SidebarUserSection from '@/components/shared/SidebarUserSection.vue'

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

// Handle collapsed sidebar click to expand
const handleExpandClick = () => {
  emit('expand')
}

// Handle navigation click
const handleNavigation = () => {
  emit('navigate')
}

// Handle sign out from user section
const handleSignOut = async () => {
  await authStore.logout()
}
</script>

<template>
  <!-- Admin Sidebar - Clickable when collapsed -->
  <div
    :class="[
      'bg-white dark:bg-gray-800 shadow-sm border-r border-gray-200 dark:border-gray-700 h-full transition-all duration-300',
      collapsed ? 'w-16 overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-750' : 'w-80'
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
              'flex items-center px-4 py-2.5 text-sm font-medium rounded-l-md transition-colors'
            ]"
          >
            <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
            </svg>
            <span class="truncate">{{ item.label }}</span>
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
                'w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-l-md transition-colors'
              ]"
            >
              <div class="flex items-center min-w-0">
                <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
                </svg>
                <span class="truncate">{{ item.label }}</span>
              </div>
              <svg
                :class="['w-4 h-4 transition-transform flex-shrink-0 ml-2', expandedSections[item.id] ? 'rotate-90' : '']"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <!-- Child navigation items -->
            <div v-if="expandedSections[item.id]" class="ml-6 mt-1 space-y-1">
              <router-link
                v-for="child in item.children"
                :key="child.id"
                :to="child.route"
                @click="handleNavigation"
                :class="[
                  isRouteActive(child)
                    ? 'bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 border-r-2 border-green-500'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white',
                  'flex items-center px-4 py-2.5 text-sm rounded-l-md transition-colors'
                ]"
              >
                <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="child.icon"></path>
                </svg>
                <span class="truncate">{{ child.label }}</span>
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

      <!-- Reusable User Section Component -->
      <SidebarUserSection :collapsed="collapsed" @sign-out="handleSignOut" />
    </div>
  </div>
</template>
