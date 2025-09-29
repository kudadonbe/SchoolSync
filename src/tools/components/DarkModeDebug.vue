<template>
  <div class="fixed bottom-4 right-4 p-4 bg-red-500 text-white rounded-lg shadow-lg z-50">
    <h3 class="font-bold mb-2">Dark Mode Debug</h3>
    <div class="text-xs space-y-1">
      <div>isDarkMode: {{ isDarkMode }}</div>
      <div>HTML has dark class: {{ htmlHasDarkClass }}</div>
      <div>Document ready: {{ documentReady }}</div>
      <div>LocalStorage value: {{ localStorageValue }}</div>
    </div>
    <button
      @click="testToggle"
      class="mt-2 px-2 py-1 bg-white text-red-500 rounded text-xs"
    >
      Test Toggle
    </button>
    <button
      @click="forceInit"
      class="mt-2 ml-2 px-2 py-1 bg-yellow-500 text-white rounded text-xs"
    >
      Force Init
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useDarkMode } from '@/composables/useDarkMode'

const { isDarkMode, toggleDarkMode, initializeDarkMode } = useDarkMode()

const htmlHasDarkClass = ref(false)
const documentReady = ref(false)
const localStorageValue = ref('')

const checkDocumentState = () => {
  if (typeof document !== 'undefined') {
    documentReady.value = true
    htmlHasDarkClass.value = document.documentElement.classList.contains('dark')
    localStorageValue.value = localStorage.getItem('schoolsync-dark-mode') || 'null'
  }
}

const testToggle = () => {
  console.log('Before toggle:', document.documentElement.classList.contains('dark'))
  toggleDarkMode()
  console.log('After toggle:', document.documentElement.classList.contains('dark'))
  setTimeout(checkDocumentState, 100)
}

const forceInit = () => {
  console.log('Force initializing dark mode...')
  initializeDarkMode()
  setTimeout(checkDocumentState, 100)
}

onMounted(() => {
  checkDocumentState()
})

// Watch for changes
watch(isDarkMode, () => {
  setTimeout(checkDocumentState, 100)
})
</script>
