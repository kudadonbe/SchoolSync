<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useResponsiveLayout } from '@/composables/useResponsiveLayout'
import AdminSidebar from '@/components/AdminSidebar.vue'
import AdminMobileLayout from './AdminMobileLayout.vue'
import DashboardHeader from '@/components/shared/DashboardHeader.vue'

// Responsive layout detection
const { isMobile } = useResponsiveLayout()

// Sidebar collapse state for maximum screen space
const sidebarCollapsed = ref(false)
const mainContentRef = ref<HTMLElement>()

// Auto-collapse settings
const autoCollapseEnabled = ref(true)

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

// Activity-based auto-collapse functionality
const handleUserActivity = () => {
  if (!autoCollapseEnabled.value || isMobile.value || sidebarCollapsed.value) return

  // Collapse immediately when user starts actual work
  sidebarCollapsed.value = true
}

const handleSidebarInteraction = () => {
  // Expand sidebar when user interacts with it
  if (sidebarCollapsed.value) {
    sidebarCollapsed.value = false
  }
}

// Setup event listeners for activity detection
onMounted(() => {
  if (mainContentRef.value) {
    // Activity-based events - real user work
    mainContentRef.value.addEventListener('input', handleUserActivity) // Form input
    mainContentRef.value.addEventListener('keydown', handleUserActivity) // Keyboard usage
    mainContentRef.value.addEventListener('scroll', handleUserActivity) // Scrolling content
    mainContentRef.value.addEventListener('click', handleUserActivity) // Clicking buttons/links
    mainContentRef.value.addEventListener('contextmenu', handleUserActivity) // Right-click
  }
})

onUnmounted(() => {
  if (mainContentRef.value) {
    mainContentRef.value.removeEventListener('input', handleUserActivity)
    mainContentRef.value.removeEventListener('keydown', handleUserActivity)
    mainContentRef.value.removeEventListener('scroll', handleUserActivity)
    mainContentRef.value.removeEventListener('click', handleUserActivity)
    mainContentRef.value.removeEventListener('contextmenu', handleUserActivity)
  }
})
</script>

<template>
  <!-- Mobile Layout -->
  <AdminMobileLayout v-if="isMobile">
    <slot />
  </AdminMobileLayout>

  <!-- Desktop Layout -->
  <div v-else class="h-screen bg-gray-50 dark:bg-gray-900 flex overflow-hidden">

    <!-- AdminSidebar Component - Enhanced width for longer sub-item names -->
    <div
      :class="[
        'transition-all duration-300 flex-shrink-0 relative',
        sidebarCollapsed ? 'w-16 overflow-hidden' : 'w-80'
      ]"
    >
      <!-- Use AdminSidebar Component -->
      <AdminSidebar
        :collapsed="sidebarCollapsed"
        @expand="toggleSidebar"
        @navigate="handleSidebarInteraction"
      />
    </div>

    <!-- Main Content Area -->
    <div
      ref="mainContentRef"
      class="flex-1 flex flex-col min-w-0 h-full overflow-hidden"
      tabindex="0"
    >
      <!-- Reusable Dashboard Header -->
      <DashboardHeader />

      <!-- Content -->

      <!-- Main Content - Full viewport height utilization with proper scrolling -->
      <main class="flex-1 p-6 overflow-y-auto overflow-x-hidden">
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

    SCHOOLSYNC PRODUCT ARCHITECTURE (Commercial SaaS):

    DASHBOARD TERMINOLOGY (Professional Standard):
    ✅ Use "Dashboard" instead of "Portal" for all user interfaces
    ✅ Industry-standard terminology aligns with user expectations
    ✅ SEO/Marketing friendly - users search for "school dashboard"

    SchoolSync Platform Structure:
    • 🌐 Public Website (marketing/information)
    • 👨‍👩‍👧‍👦 Parent Dashboard (child progress, communication, payments)
    • 🎓 Student Dashboard (grades, assignments, resources)
    • 👨‍🏫 Teacher Dashboard (class management, attendance, grading)
    • 🏢 Administrative Dashboard (HR, staff, financial management)
    • ⚙️ Technical Console (system config, monitoring, development)

    MULTI-TENANCY CONSIDERATIONS:
    • School-specific domains: schoolname.schoolsync.app
    • Custom branding per school (logos, colors, themes)
    • Configurable features based on subscription tiers
    • Data isolation and security between schools
    • Scalable infrastructure for multiple institutions

    TARGET MARKET:
    • Private schools, charter schools, training centers
    • Small-medium educational institutions
    • International schools (Maldivian schools globally)
    • Regional focus with local language support (Dhivehi)

    COMPETITIVE ADVANTAGES:
    • Vue 3 + TypeScript + Firebase stack
    • Progressive Web App (no app store needed)
    • Offline-first architecture
    • Regional/cultural expertise (Islamic calendar, local compliance)
    • Complete stakeholder solution in one platform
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
