<script setup lang="ts">
import SchoolSyncNavigation from '@/components/header/SchoolSyncNavigation.vue'
import SchoolSyncFooter from '@/components/footer/SchoolSyncFooter.vue'
</script>

<template>
  <!-- Public Website Layout - Professional marketing-focused design -->
  <div class="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
    <!-- Navigation Header -->
    <SchoolSyncNavigation />

    <!-- Main Content Area -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <SchoolSyncFooter />
  </div>
</template>

<style scoped>
/*
  Public Layout Styling Notes:
  - Uses flex layout for proper footer positioning
  - Supports full-width hero sections through slot content
  - Maintains consistent professional appearance
  - Optimized for marketing and informational content
*/
</style>
