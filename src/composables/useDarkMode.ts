import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'schoolsync-dark-mode'

// Shared state across all instances
const isDarkMode = ref(false)

export const useDarkMode = () => {
  // Apply dark mode class to document element
  const applyDarkMode = (dark: boolean) => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', dark)
    }
  }

  // Get system preference
  const getSystemPreference = (): boolean => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  }

  // Get stored preference or system preference
  const getInitialMode = (): boolean => {
    if (typeof localStorage === 'undefined') {
      return getSystemPreference()
    }

    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored !== null) {
      return stored === 'true'
    }

    // No stored preference, use system preference
    return getSystemPreference()
  }

  // Save preference to localStorage
  const savePreference = (dark: boolean) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, dark.toString())
    }
  }

  // Toggle dark mode
  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
  }

  // Set dark mode explicitly
  const setDarkMode = (dark: boolean) => {
    isDarkMode.value = dark
  }

  // Initialize dark mode on first use
  const initializeDarkMode = () => {
    const initialMode = getInitialMode()
    isDarkMode.value = initialMode
    applyDarkMode(initialMode)
  }

  // Watch for changes and apply them
  watch(isDarkMode, (newValue) => {
    applyDarkMode(newValue)
    savePreference(newValue)
  }, { immediate: false })

  // Listen for system theme changes
  onMounted(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

      const handleSystemChange = (e: MediaQueryListEvent) => {
        // Only follow system preference if user hasn't manually set a preference
        const hasStoredPreference = localStorage.getItem(STORAGE_KEY) !== null
        if (!hasStoredPreference) {
          setDarkMode(e.matches)
        }
      }

      // Modern browsers
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleSystemChange)
      } else {
        // Legacy browsers
        mediaQuery.addListener(handleSystemChange)
      }
    }
  })

  return {
    isDarkMode: isDarkMode,
    toggleDarkMode,
    setDarkMode,
    initializeDarkMode,
    getSystemPreference
  }
}
