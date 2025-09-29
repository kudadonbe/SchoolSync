<template>
  <footer class="bg-gray-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- School Information -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-3 mb-4">
            <img
              :src="logoImage"
              alt="Makunudhoo School Logo"
              class="h-12 w-12 rounded-lg object-contain"
            />
            <div>
              <h3 class="text-xl font-bold">Makunudhoo School</h3>
              <p class="text-gray-300 text-sm">Learn to Live</p>
            </div>
          </div>

          <p class="text-gray-300 mb-6 max-w-md">
            Established in 1969 as "Maktab-ul-Hidaya," committed to preparing individuals
            with curiosity of learning to live in the community through Islamic values and modern education.
          </p>

          <!-- Contact Information -->
          <div class="space-y-3">
            <div class="flex items-center space-x-3">
              <MapPinIcon class="h-5 w-5 text-green-400 flex-shrink-0" />
              <div>
                <p class="font-medium">Ziyaariah Magu, HDh. Makunudhoo</p>
                <p class="text-gray-300 text-sm">Haa Dhaalu Atoll, Maldives 02160</p>
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <PhoneIcon class="h-5 w-5 text-green-400 flex-shrink-0" />
              <div>
                <p class="font-medium">+960 6520529</p>
                <p class="text-gray-300 text-sm">Office Hours: 8:00 AM - 2:00 PM</p>
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <EnvelopeIcon class="h-5 w-5 text-green-400 flex-shrink-0" />
              <div>
                <p class="font-medium">admin@makunudhooschool.edu.mv</p>
                <p class="text-gray-300 text-sm">General Inquiries</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
          <ul class="space-y-3">
            <li>
              <a href="#about" class="text-gray-300 hover:text-green-400 transition-colors flex items-center space-x-2">
                <span>About Us</span>
              </a>
            </li>
            <li>
              <a href="#programs" class="text-gray-300 hover:text-green-400 transition-colors flex items-center space-x-2">
                <span>Academic Programs</span>
              </a>
            </li>
            <li>
              <a href="#admissions" class="text-gray-300 hover:text-green-400 transition-colors flex items-center space-x-2">
                <span>Admissions</span>
              </a>
            </li>
            <li>
              <a href="#contact" class="text-gray-300 hover:text-green-400 transition-colors flex items-center space-x-2">
                <span>Contact Us</span>
              </a>
            </li>
            <li>
              <router-link to="/admin" class="text-gray-300 hover:text-green-400 transition-colors flex items-center space-x-2">
                <span>Staff Portal</span>
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Academic Information -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Academic Programs</h4>
          <ul class="space-y-3">
            <li>
              <div class="text-gray-300">
                <p class="font-medium">Foundation Stage</p>
                <p class="text-sm">Key Stage 1 (Grades 1-3)</p>
              </div>
            </li>
            <li>
              <div class="text-gray-300">
                <p class="font-medium">Primary Education</p>
                <p class="text-sm">Key Stage 2 (Grades 4-6)</p>
              </div>
            </li>
            <li>
              <div class="text-gray-300">
                <p class="font-medium">Lower Secondary</p>
                <p class="text-sm">Key Stage 3 & Grade 10</p>
              </div>
            </li>
            <li>
              <div class="text-gray-300">
                <p class="font-medium">B-Tech Stream</p>
                <p class="text-sm">Combined Curriculum</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- School Statistics -->
      <div class="border-t border-gray-700 mt-8 pt-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div class="text-2xl font-bold text-green-400">{{ currentYear - 1969 }}+</div>
            <div class="text-gray-300 text-sm">Years Since 1969</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-green-400">352+</div>
            <div class="text-gray-300 text-sm">Students</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-green-400">38+</div>
            <div class="text-gray-300 text-sm">Teachers</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-green-400">13+</div>
            <div class="text-gray-300 text-sm">Government Staff</div>
          </div>
        </div>
      </div>

      <!-- Social Media & Connect -->
      <div class="border-t border-gray-700 mt-8 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div>
            <h4 class="text-lg font-semibold mb-2">Connect With Us</h4>
            <div class="flex space-x-4">
              <a
                href="#"
                class="text-gray-300 hover:text-green-400 transition-colors"
                aria-label="Facebook"
              >
                <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href="#"
                class="text-gray-300 hover:text-green-400 transition-colors"
                aria-label="Instagram"
              >
                <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986C18.636 23.973 24.003 18.605 24.003 11.987 24.003 5.367 18.636.001 12.017.001zM8.948 16.014c-2.204 0-3.99-1.787-3.99-3.99S6.744 8.033 8.948 8.033s3.99 1.787 3.99 3.99-1.786 3.99-3.99 3.99zm7.07 0c-2.204 0-3.99-1.787-3.99-3.99s1.786-3.99 3.99-3.99 3.99 1.787 3.99 3.99-1.786 3.99-3.99 3.99z"/>
                </svg>
              </a>

              <a
                href="#"
                class="text-gray-300 hover:text-green-400 transition-colors"
                aria-label="Twitter"
              >
                <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>

              <a
                href="mailto:admin@makunudhooschool.edu.mv"
                class="text-gray-300 hover:text-green-400 transition-colors"
                aria-label="Email"
              >
                <EnvelopeIcon class="h-6 w-6" />
              </a>
            </div>
          </div>

          <!-- School Hours -->
          <div class="text-center md:text-right">
            <h4 class="text-lg font-semibold mb-2">School Hours</h4>
            <div class="text-gray-300 space-y-1">
              <p><span class="font-medium">Sunday - Thursday:</span> 8:00 AM - 2:00 PM</p>
              <p><span class="font-medium">Friday:</span> 8:00 AM - 11:30 AM</p>
              <p><span class="font-medium">Saturday:</span> Closed</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-700 mt-8 pt-8 text-center">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p class="text-gray-300 text-sm">
            © {{ currentYear }} Makunudhoo School. All rights reserved.
          </p>

          <div class="flex items-center space-x-4 text-sm text-gray-300">
            <a href="#" class="hover:text-green-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" class="hover:text-green-400 transition-colors">Terms of Service</a>
            <span>•</span>
            <span class="flex items-center space-x-1">
              <span>Powered by</span>
              <a href="/platform" class="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                SchoolSync
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import logoImage from '@/assets/logo.png'

import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/vue/24/outline'

const currentYear = computed(() => new Date().getFullYear())
</script>
