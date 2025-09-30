<template>
  <!-- Sidebar User Section - Reusable component for all layouts -->
  <div v-show="!collapsed" class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
    <!-- User Info - Minimal & Professional -->
    <div class="flex items-center mb-4">
      <!-- User Avatar Container - Fixed Width -->
      <div class="w-8 h-8 mr-3">
        <img
          v-if="userPhotoURL && !imageError"
          :src="userPhotoURL"
          :alt="userName"
          class="h-8 w-8 rounded-full object-cover border border-gray-200 dark:border-gray-600"
          referrerpolicy="no-referrer"
          @error="handleImageError"
        />
        <div v-else class="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
          <span class="text-white text-sm font-medium">
            {{ userInitials }}
          </span>
        </div>
      </div>

      <!-- User Details -->
      <div class="min-w-0 flex-1">
        <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
          {{ displayName }}
        </p>
        <p class="text-xs text-gray-500 dark:text-gray-400">
          {{ formattedRole }}
        </p>
      </div>
    </div>

    <!-- Sign Out Button - Same Structure -->
    <button
      @click="handleSignOut"
      class="w-full flex items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors group p-0"
    >
      <!-- Icon Container - Same Width as Avatar -->
      <div class="w-8 h-8 mr-3 flex items-center justify-center">
        <ArrowRightStartOnRectangleIcon class="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-red-500 transition-colors" />
      </div>

      <!-- Sign Out Text -->
      <div class="flex-1 text-left text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-red-600 dark:group-hover:text-red-400 py-2 transition-colors">
        Sign Out
      </div>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/authStore'
import { formatUserRole, getUserInitials, getDisplayName } from '@/utils/userHelpers'

// Props
interface Props {
  collapsed?: boolean
  variant?: 'default' | 'compact'
}

withDefaults(defineProps<Props>(), {
  collapsed: false,
  variant: 'default'
})

// Emits
const emit = defineEmits<{
  'sign-out': []
}>()

// Composables
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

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

const userPhotoURL = computed(() => currentUser.value?.photoURL || null)

const userInitials = computed(() =>
  getUserInitials(currentUser.value?.displayName, currentUser.value?.email)
)

const formattedRole = computed(() => {
  if (!currentUser.value?.role) return 'User'
  return formatUserRole(currentUser.value.role)
})

// Methods
const handleImageError = () => {
  imageError.value = true
}

const handleSignOut = async () => {
  try {
    await authStore.logout()
    emit('sign-out')
  } catch (error) {
    console.error('Sign out failed:', error)
  }
}
</script>
