<script setup lang="ts">
import { ref } from 'vue'
import AdminSidebar from '@/components/AdminSidebar.vue'

// Sidebar collapse state for maximum screen space
const sidebarCollapsed = ref(false)

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}
</script>

<template>
  <!-- Admin Layout - Optimized for large data tables with collapsible sidebar -->
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">

    <!-- AdminSidebar Component - Clean integration -->
    <div
      :class="[
        'transition-all duration-300 flex-shrink-0 relative',
        sidebarCollapsed ? 'w-16 overflow-hidden' : 'w-64'
      ]"
    >
      <!-- Toggle Button - Only visible when expanded -->
      <button
        v-show="!sidebarCollapsed"
        @click="toggleSidebar"
        class="absolute top-4 right-2 z-10 p-1 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded shadow-md border border-gray-200 dark:border-gray-600 transition-colors"
        title="Collapse Sidebar"
      >
        <svg
          class="w-4 h-4 text-gray-600 dark:text-gray-400 transition-transform duration-200"
          :class="{ 'rotate-180': sidebarCollapsed }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <!-- Use AdminSidebar Component -->
      <AdminSidebar :collapsed="sidebarCollapsed" @expand="toggleSidebar" />
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Header -->
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3">
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-600 dark:text-gray-400">Admin / Current Page</span>
          <div class="w-8 h-8 bg-green-600 rounded-full"></div>
        </div>
      </header>

      <!-- Content -->

      <!-- Main Content - Full screen width utilization -->
      <main class="flex-1 p-6 overflow-auto">
        <slot />
      </main>
    </div>
  </div>

  <!--
    TODO: Implementation Notes for AdminLayout (Optimized for Large Data):

    SCREEN SPACE OPTIMIZATIONS:
    1. ✅ Collapsible sidebar (264px → 64px saves 200px width)
    2. ✅ Compact header (reduced height)
    3. ✅ No max-width constraints on content area
    4. ✅ Minimal padding for data tables
    5. ✅ Full viewport height utilization

    LARGE DATA TABLE FEATURES NEEDED:
    6. Add horizontal scroll indicators for wide tables
    7. Sticky table headers for long data sets
    8. Column resize and reorder functionality
    9. Data export tools (Excel, PDF, CSV)
    10. Advanced filtering and search within tables
    11. Pagination controls for large datasets
    12. Full-screen mode toggle for tables
    13. Print-optimized layouts

    ADMIN-SPECIFIC FEATURES:
    14. Multi-tab support for concurrent data views
    15. Split-screen layouts for comparing data
    16. Dashboard widgets that can be minimized
    17. Quick action toolbar for bulk operations
    18. Keyboard shortcuts for power users
    19. Data refresh indicators and auto-refresh options
    20. Context menus for row-level actions
  -->
</template>

<style scoped>
/* Admin-specific styling optimized for data density */
.min-w-0 {
  /* Ensures flex items can shrink below their content size */
  min-width: 0;
}

/* Custom scrollbar for better data table experience */
:deep(.overflow-auto) {
  scrollbar-width: thin;
  scrollbar-color: rgb(156 163 175) transparent;
}

:deep(.overflow-auto::-webkit-scrollbar) {
  width: 8px;
  height: 8px;
}

:deep(.overflow-auto::-webkit-scrollbar-track) {
  background: transparent;
}

:deep(.overflow-auto::-webkit-scrollbar-thumb) {
  background-color: rgb(156 163 175);
  border-radius: 4px;
}

:deep(.overflow-auto::-webkit-scrollbar-thumb:hover) {
  background-color: rgb(107 114 128);
}
</style>
