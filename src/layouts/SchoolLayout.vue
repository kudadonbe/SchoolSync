<template>
  <div class="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
    <!-- School Navigation -->
    <SchoolNavigation />

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- School Footer -->
    <SchoolFooter />
  </div>
</template>

<script setup lang="ts">
import SchoolNavigation from '@/components/school/SchoolNavigation.vue'
import SchoolFooter from '@/components/school/SchoolFooter.vue'
</script>
