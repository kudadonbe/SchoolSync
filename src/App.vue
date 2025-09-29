<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'

import { useDarkMode } from '@/composables/useDarkMode'

// import NavBar from '@/components/header/NavBar.vue'
// import AppFooter from '@/components/footer/AppFooter.vue'

// Initialize dark mode on app startup
const { initializeDarkMode } = useDarkMode()

onMounted(() => {
  // Initialize dark mode (restores saved preference or uses system preference)
  initializeDarkMode()
})
</script>

<template>
  <!-- <NavBar /> -->
  <RouterView />
  <!-- <AppFooter /> -->
</template>
