<template>
  <footer class="bg-gray-900 text-gray-300">
    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        <!-- Company Info -->
        <div class="col-span-1 lg:col-span-2">
          <div class="flex items-center space-x-3 mb-4">
            <div class="h-10 w-10 bg-green-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-xl">S</span>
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
              aria-label="Follow us on Twitter"
            >
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-green-400 transition-colors"
              aria-label="Follow us on LinkedIn"
            >
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="#"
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
                to="/features"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Features
              </router-link>
            </li>
            <li>
              <router-link
                to="/pricing"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Pricing
              </router-link>
            </li>
            <li>
              <router-link
                to="/demo"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Request Demo
              </router-link>
            </li>
            <li>
              <router-link
                to="/integrations"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Integrations
              </router-link>
            </li>
            <li>
              <router-link
                to="/security"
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
                to="/help"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Help Center
              </router-link>
            </li>
            <li>
              <router-link
                to="/documentation"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Documentation
              </router-link>
            </li>
            <li>
              <router-link
                to="/contact"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Contact Support
              </router-link>
            </li>
            <li>
              <router-link
                to="/training"
                class="text-gray-400 hover:text-green-400 transition-colors"
              >
                Training
              </router-link>
            </li>
            <li>
              <router-link
                to="/status"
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
                  to="/about"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  About Us
                </router-link>
              </li>
              <li>
                <router-link
                  to="/careers"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Careers
                </router-link>
              </li>
              <li>
                <router-link
                  to="/news"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  News
                </router-link>
              </li>
              <li>
                <router-link
                  to="/partners"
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
                  to="/privacy"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Privacy Policy
                </router-link>
              </li>
              <li>
                <router-link
                  to="/terms"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Terms of Service
                </router-link>
              </li>
              <li>
                <router-link
                  to="/cookies"
                  class="text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  Cookie Policy
                </router-link>
              </li>
              <li>
                <router-link
                  to="/compliance"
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
                  <a href="mailto:support@schoolsync.app" class="hover:text-green-400 transition-colors">
                    support@schoolsync.app
                  </a>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <PhoneIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div class="text-sm text-gray-400">
                  <a href="tel:+1234567890" class="hover:text-green-400 transition-colors">
                    +1 (234) 567-8900
                  </a>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <MapPinIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div class="text-sm text-gray-400">
                  San Francisco, CA<br>
                  United States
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
              to="/sitemap"
              class="text-gray-400 hover:text-green-400 transition-colors"
            >
              Sitemap
            </router-link>
            <router-link
              to="/accessibility"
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
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  LanguageIcon
} from '@heroicons/vue/24/outline'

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
