<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-2">
          Theme Colors & Style System
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-300">
          Test and preview theme colors, typography, and basic styling system
        </p>

        <!-- Dark Mode Toggle -->
        <button
          @click="toggleDarkMode"
          class="mt-6 inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200"
        >
          {{ isDarkMode ? 'Light Mode' : 'Dark Mode' }}
        </button>
      </div>

      <!-- Color Palette -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Theme Color Palette</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <!-- Primary Colors -->
          <div class="space-y-3">
            <h3 class="text-lg font-semibold text-primary">Primary</h3>
            <div class="bg-primary text-white p-4 rounded-lg text-center font-medium">Primary</div>
            <div class="bg-primary-light text-primary-dark p-3 rounded-md text-center">Primary Light</div>
            <div class="bg-primary-dark text-white p-3 rounded-md text-center">Primary Dark</div>
          </div>

          <!-- Secondary Colors -->
          <div class="space-y-3">
            <h3 class="text-lg font-semibold text-secondary">Secondary</h3>
            <div class="bg-secondary text-white p-4 rounded-lg text-center font-medium">Secondary</div>
            <div class="bg-secondary-light text-secondary-dark p-3 rounded-md text-center">Secondary Light</div>
            <div class="bg-secondary-dark text-white p-3 rounded-md text-center">Secondary Dark</div>
          </div>

          <!-- Accent Colors -->
          <div class="space-y-3">
            <h3 class="text-lg font-semibold text-accent">Accent</h3>
            <div class="bg-accent text-white p-4 rounded-lg text-center font-medium">Accent</div>
            <div class="bg-accent-light text-accent-dark p-3 rounded-md text-center">Accent Light</div>
            <div class="bg-accent-dark text-white p-3 rounded-md text-center">Accent Dark</div>
          </div>

          <!-- Status Colors -->
          <div class="space-y-3">
            <h3 class="text-lg font-semibold text-gray-700 dark:text-gray-300">Status</h3>
            <div class="bg-success text-white p-3 rounded-md text-center text-sm">Success</div>
            <div class="bg-warning text-white p-3 rounded-md text-center text-sm">Warning</div>
            <div class="bg-error text-white p-3 rounded-md text-center text-sm">Error</div>
            <div class="bg-info text-white p-3 rounded-md text-center text-sm">Info</div>
          </div>
        </div>
      </section>

      <!-- Typography -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Typography System</h2>
        <div class="space-y-6">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <h1 class="text-4xl font-bold text-primary mb-2">Heading 1</h1>
            <h2 class="text-3xl font-bold text-secondary mb-2">Heading 2</h2>
            <h3 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Heading 3</h3>
            <h4 class="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">Heading 4</h4>
            <h5 class="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">Heading 5</h5>
            <h6 class="text-base font-medium text-gray-600 dark:text-gray-400">Heading 6</h6>
          </div>

          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <p class="text-lg text-gray-900 dark:text-white mb-4">
              This is a large paragraph demonstrating the body text styling with <strong class="text-primary font-semibold">primary colored emphasis</strong> and <em class="text-secondary">secondary colored italic text</em>.
            </p>
            <p class="text-base text-gray-700 dark:text-gray-300 mb-4">
              Regular paragraph text with normal sizing. This shows how content looks in the default reading experience.
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Small text for captions, footnotes, and secondary information.
            </p>
          </div>
        </div>
      </section>

      <!-- Buttons & Controls -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Buttons & Controls</h2>
        <div class="space-y-6">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Primary Buttons</h3>
            <div class="flex flex-wrap gap-4">
              <button class="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 font-medium transition-colors">Primary Button</button>
              <button class="px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary/90 font-medium transition-colors">Secondary Button</button>
              <button class="px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 font-medium transition-colors">Accent Button</button>
              <button class="px-4 py-2 border-2 border-primary text-primary rounded-md hover:bg-primary hover:text-white font-medium transition-colors">Outline Button</button>
              <button class="px-4 py-2 text-primary hover:bg-primary/10 font-medium transition-colors rounded-md">Ghost Button</button>
            </div>
          </div>

          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Status Buttons</h3>
            <div class="flex flex-wrap gap-4">
              <button class="px-4 py-2 bg-success text-white rounded-md hover:bg-success/90 font-medium transition-colors">Success</button>
              <button class="px-4 py-2 bg-warning text-white rounded-md hover:bg-warning/90 font-medium transition-colors">Warning</button>
              <button class="px-4 py-2 bg-error text-white rounded-md hover:bg-error/90 font-medium transition-colors">Error</button>
              <button class="px-4 py-2 bg-info text-white rounded-md hover:bg-info/90 font-medium transition-colors">Info</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Form Elements -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Form Elements</h2>
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Text Input</label>
              <input
                type="text"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white"
                placeholder="Enter text here..."
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Dropdown</label>
              <select class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white">
                <option>Choose an option...</option>
                <option>Option 1</option>
                <option>Option 2</option>
                <option>Option 3</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Textarea</label>
              <textarea
                rows="3"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white"
                placeholder="Enter your message..."
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Checkboxes</label>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input type="checkbox" class="rounded border-gray-300 text-primary focus:ring-primary" />
                  <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Option 1</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" class="rounded border-gray-300 text-primary focus:ring-primary" />
                  <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Option 2</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Status Badges -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Status Badges</h2>
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div class="flex flex-wrap gap-4 items-center">
            <span class="px-3 py-1 rounded-full bg-success/10 text-success font-medium text-sm">Success</span>
            <span class="px-3 py-1 rounded-full bg-warning/10 text-warning font-medium text-sm">Warning</span>
            <span class="px-3 py-1 rounded-full bg-error/10 text-error font-medium text-sm">Error</span>
            <span class="px-3 py-1 rounded-full bg-info/10 text-info font-medium text-sm">Info</span>
            <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm">Primary</span>
            <span class="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium text-sm">Secondary</span>
          </div>
        </div>
      </section>

      <!-- Cards & Containers -->
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Cards & Containers</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Simple Card</h3>
            <p class="text-gray-600 dark:text-gray-300">This is a basic card component with shadow and border styling.</p>
          </div>

          <div class="bg-gradient-to-br from-primary to-primary-dark rounded-lg shadow-lg p-6 text-white">
            <h3 class="text-lg font-semibold mb-2">Gradient Card</h3>
            <p class="text-white/90">This card uses primary gradient colors for a vibrant look.</p>
          </div>

          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg border-l-4 border-accent p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Accent Border Card</h3>
            <p class="text-gray-600 dark:text-gray-300">This card features an accent color left border.</p>
          </div>
        </div>
      </section>

      <!-- Theme Settings -->
      <section class="mb-8">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Theme Settings</h2>
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div class="space-y-4">
            <label class="flex items-center justify-between cursor-pointer">
              <div>
                <span class="text-sm font-medium text-gray-900 dark:text-white">Dark Mode</span>
                <p class="text-sm text-gray-500 dark:text-gray-400">Toggle between light and dark theme</p>
              </div>
              <input
                type="checkbox"
                class="rounded border-gray-300 text-primary focus:ring-primary"
                v-model="darkMode"
                @change="toggleDarkMode"
              />
            </label>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Dark mode
const darkMode = ref(false)
const isDarkMode = computed(() => darkMode.value)

const toggleDarkMode = () => {
  darkMode.value = !darkMode.value
  document.documentElement.classList.toggle('dark')
}
</script>
