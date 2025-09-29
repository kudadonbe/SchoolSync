<script setup lang="ts">
import { ref } from 'vue'
import AdminSidebar from '@/components/AdminSidebar.vue'

// Mobile sidebar states
const showSidebar = ref(false)
const showIconBar = ref(false)
let hideTimeout: number | null = null

// Edge touch detection
const handleEdgeTouch = (event: TouchEvent) => {
  if (event.touches[0].clientX < 20) {
    showIconBar.value = true
  }
}

// Icon bar interactions
const hideIconBarDelayed = () => {
  if (hideTimeout) clearTimeout(hideTimeout)
  hideTimeout = setTimeout(() => {
    showIconBar.value = false
  }, 200)
}

const handleIconNavigation = () => {
  showIconBar.value = false
  // Navigation handled by AdminSidebar
}

const handleFullNavigation = () => {
  showSidebar.value = false
  // Navigation handled by AdminSidebar
}
</script>

<template>
  <div class="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Mobile Header with Menu Button -->
    <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
      <button
        @click="showSidebar = true"
        class="p-2 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      
      <div class="text-center">
        <h1 class="text-lg font-semibold text-gray-900 dark:text-white">SchoolSync</h1>
        <p class="text-xs text-gray-600 dark:text-gray-400">Admin Panel</p>
      </div>
      
      <div class="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
        <span class="text-white text-sm font-medium">A</span>
      </div>
    </header>

    <!-- Left Edge Trigger (Invisible) -->
    <div
      @touchstart="handleEdgeTouch"
      @mouseenter="showIconBar = true"
      class="fixed left-0 top-0 h-full w-8 z-30 bg-transparent"
    ></div>

    <!-- Icon-Only Sidebar (Edge Hover) -->
    <div
      v-if="showIconBar"
      @mouseleave="showIconBar = false"
      @touchend="hideIconBarDelayed"
      class="fixed left-0 top-0 h-full w-16 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-40 shadow-lg"
    >
      <AdminSidebar 
        :collapsed="true" 
        @navigate="handleIconNavigation"
      />
    </div>

    <!-- Full Sidebar Overlay -->
    <div
      v-if="showSidebar"
      class="fixed inset-0 z-50 flex"
    >
      <!-- Backdrop -->
      <div
        @click="showSidebar = false"
        class="fixed inset-0 bg-black bg-opacity-50"
      ></div>
      
      <!-- Sidebar Panel -->
      <div class="relative w-80 max-w-sm bg-white dark:bg-gray-800 shadow-xl">
        <!-- Sidebar Header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Menu</h2>
          <button
            @click="showSidebar = false"
            class="p-2 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Full Sidebar Content -->
        <div class="flex-1 overflow-y-auto">
          <AdminSidebar 
            :collapsed="false" 
            @navigate="handleFullNavigation"
          />
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <main class="flex-1 overflow-auto">
      <div class="p-4">
        <slot />
      </div>
    </main>

    <!-- Mobile Bottom Tab Bar (Quick Access) -->
    <div class="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2">
      <div class="flex justify-around">
        <button 
          @click="$router.push('/admin')"
          class="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
        >
          <svg class="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
          </svg>
          <span class="text-xs">Dashboard</span>
        </button>
        
        <button 
          @click="$router.push('/admin/hr/staff')"
          class="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
        >
          <svg class="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span class="text-xs">Staff</span>
        </button>
        
        <button 
          @click="$router.push('/admin/hr/leaves')"
          class="flex flex-col items-center p-2 text-green-600"
        >
          <svg class="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <span class="text-xs">Leaves</span>
        </button>
        
        <button 
          @click="$router.push('/admin/settings')"
          class="flex flex-col items-center p-2 text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
        >
          <svg class="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span class="text-xs">Settings</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Mobile-optimized scrollbar */
:deep(.overflow-auto) {
  scrollbar-width: thin;
  scrollbar-color: rgb(156 163 175) transparent;
}

:deep(.overflow-auto::-webkit-scrollbar) {
  width: 6px;
  height: 6px;
}

:deep(.overflow-auto::-webkit-scrollbar-track) {
  background: transparent;
}

:deep(.overflow-auto::-webkit-scrollbar-thumb) {
  background-color: rgb(156 163 175);
  border-radius: 3px;
}

:deep(.overflow-auto::-webkit-scrollbar-thumb:hover) {
  background-color: rgb(107 114 128);
}
</style>