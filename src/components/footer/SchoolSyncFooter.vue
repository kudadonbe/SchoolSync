<template>
  <footer class="bg-gray-900 text-gray-300">
    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        <!-- Company Info -->
        <div class="col-span-1 lg:col-span-2">
          <div class="flex items-center space-x-3 mb-4">
            <div class="h-10 w-10 bg-green-600 rounded-lg flex items-center justify-center">
              <HomeModernIcon class="h-6 w-6 text-white" />
            </div>
            <span class="text-2xl font-bold text-white">SchoolSync</span>
          </div>
          <p class="text-gray-400 mb-6 max-w-md">
            Professional school management software designed for modern educational institutions.
            Streamline operations, improve communication, and enhance student success.
          </p>

          <!-- Social Links -->
          <div class="flex space-x-4">
            <a
              href="#"
              class="text-gray-400 hover:text-green-400 transition-colors"
              aria-label="Follow us on X (Twitter)"
            >
              <component :is="getIcon('x-twitter')" class="h-6 w-6" />
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-green-400 transition-colors"
              aria-label="Follow us on Facebook"
            >
              <component :is="getIcon('facebook')" class="h-6 w-6" />
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-green-400 transition-colors"
              aria-label="Follow us on Instagram"
            >
              <component :is="getIcon('instagram')" class="h-6 w-6" />
            </a>
            <a
              href="mailto:kudadonbe@outlook.com"
              class="text-gray-400 hover:text-green-400 transition-colors"
              aria-label="Email us"
            >
              <EnvelopeIcon class="h-6 w-6" />
            </a>
          </div>
        </div>

        <!-- Product Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">Product</h3>
          <ul class="space-y-3">
            <li>
              <router-link
                to="/schoolsync"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Features
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Pricing
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Request Demo
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Integrations
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Security
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Support Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">Support</h3>
          <ul class="space-y-3">
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Help Center
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Documentation
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Contact Support
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Training
              </router-link>
            </li>
            <li>
              <router-link
                to="#"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                System Status
              </router-link>
            </li>
          </ul>
        </div>
      </div>

      <!-- Secondary Footer Links -->
      <div class="mt-12 pt-8 border-t border-gray-800">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <!-- Company Links -->
          <div>
            <h4 class="text-white font-medium mb-3">Company</h4>
            <ul class="space-y-2">
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  About Us
                </router-link>
              </li>
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Careers
                </router-link>
              </li>
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  News
                </router-link>
              </li>
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Partners
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Legal Links -->
          <div>
            <h4 class="text-white font-medium mb-3">Legal</h4>
            <ul class="space-y-2">
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Privacy Policy
                </router-link>
              </li>
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Terms of Service
                </router-link>
              </li>
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Cookie Policy
                </router-link>
              </li>
              <li>
                <router-link
                  to="#"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Compliance
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h4 class="text-white font-medium mb-3">Contact</h4>
            <div class="space-y-3">
                            <div class="flex items-start space-x-3">
                <EnvelopeIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div class="text-sm text-gray-400">
                  <a href="mailto:kudadonbe@outlook.com" class="hover:text-green-400 transition-colors">
                    kudadonbe@outlook.com
                  </a>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <PhoneIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div class="text-sm text-gray-400">
                  <a href="tel:+9609898250" class="hover:text-green-400 transition-colors">
                    +960 9898250
                  </a>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <MapPinIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div class="text-sm text-gray-400">
                  Hadhuvareege<br>
                  Oidhuni Hingun<br>
                  HDh. Vaikaradhoo, Maldives
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Footer -->
    <div class="border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div class="text-sm text-gray-400">
            © {{ currentYear }} SchoolSync. All rights reserved.
          </div>

          <!-- Additional Bottom Links -->
          <div class="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
            <router-link
              to="#"
              class="text-gray-400 hover:text-green-400 transition-colors"
            >
              Sitemap
            </router-link>
            <router-link
              to="#"
              class="text-gray-400 hover:text-green-400 transition-colors"
            >
              Accessibility
            </router-link>
            <button
              @click="toggleLanguage"
              class="text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-1"
            >
              <LanguageIcon class="h-4 w-4" />
              <span>{{ currentLanguage }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useIcons } from '@/composables/useIcons'
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  LanguageIcon,
  HomeModernIcon
} from '@heroicons/vue/24/outline'

const { getIcon } = useIcons()

// Current year for copyright
const currentYear = computed(() => new Date().getFullYear())

// Language switching (placeholder for future i18n)
const currentLanguage = ref('English')

const toggleLanguage = () => {
  // Placeholder for language switching
  // In the future, this would integrate with vue-i18n
  console.log('Language toggle clicked - future i18n integration')
}
</script>
