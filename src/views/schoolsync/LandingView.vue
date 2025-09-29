<script setup lang="ts">
/*
  ICON AND SVG USAGE GUIDELINES FOR SCHOOLSYNC
  ============================================

  1. HEROICONS PRIORITY
     - Always use Heroicons first when available
     - Import from @heroicons/vue/24/outline or @heroicons/vue/24/solid
     - Use outline for most UI elements, solid for emphasis

  2. CUSTOM SVG ICONS
     - Create custom SVGs only when Heroicons don't have suitable icons
     - Save custom SVGs in src/assets/icons/ directory
     - Use descriptive filenames (e.g., school-building.svg, attendance-check.svg)
     - Ensure SVGs use currentColor for proper theming

  3. ICON MANAGEMENT
     - Use useIcons composable for centralized icon access
     - Add new icons to the composable's mapping
     - Use TypeScript IconName type for type safety

  4. NO EMOJIS IN UI
     - Never use emojis in production UI components
     - Replace emojis with proper SVG icons or Heroicons
     - Emojis cause accessibility and cross-platform issues

  5. ICON SIZING
     - Use consistent sizing: h-4 w-4, h-5 w-5, h-6 w-6
     - Maintain proper aspect ratios
     - Use flex-shrink-0 for icons in flex layouts

  6. ACCESSIBILITY
     - Provide aria-labels for standalone icons
     - Use proper semantic HTML with icons
     - Ensure sufficient color contrast
*/

import { ref } from 'vue'
import { useIcons, type IconName } from '@/composables/useIcons'
import { ArrowRightIcon, CheckIcon, ClockIcon } from '@heroicons/vue/24/outline'
import { StarIcon } from '@heroicons/vue/24/solid'
import PublicLayout from '@/layouts/SchoolSyncLayout.vue'

const { getIcon } = useIcons()

// Feature data for SchoolSync - Current Development Status
const features = [
  {
    title: 'Staff Management (In Development)',
    description: 'HR management system currently being developed with attendance tracking, leave management, and staff records.',
    icon: 'users' as IconName,
    benefits: ['Real-time attendance tracking (Completed)', 'Leave management system (In Progress)', 'Staff records & profiles (Completed)'],
    status: 'active'
  },
  {
    title: 'Student Information System (Planned)',
    description: 'Comprehensive student management planned for future development phases.',
    icon: 'academic-cap' as IconName,
    benefits: ['Student enrollment system', 'Academic records management', 'Parent communication portal'],
    status: 'planned'
  },
  {
    title: 'Financial Management (Planned)',
    description: 'Financial operations and fee management system in planning phase.',
    icon: 'currency-dollar' as IconName,
    benefits: ['Fee collection system', 'Budget management', 'Financial reporting'],
    status: 'planned'
  },
  {
    title: 'Communication Hub (Future)',
    description: 'Integrated communication platform for all school stakeholders.',
    icon: 'chat-bubble-left-right' as IconName,
    benefits: ['Messaging system', 'Announcements', 'Parent-teacher communication'],
    status: 'future'
  },
  {
    title: 'Academic Planning (Future)',
    description: 'Curriculum and timetable management system for academic operations.',
    icon: 'calendar-days' as IconName,
    benefits: ['Curriculum planning', 'Timetable management', 'Resource allocation'],
    status: 'future'
  },
  {
    title: 'Analytics & Reporting (Future)',
    description: 'Data insights and reporting capabilities across all school operations.',
    icon: 'chart-bar' as IconName,
    benefits: ['Performance analytics', 'Custom reports', 'Data visualization'],
    status: 'future'
  }
]

// Currently collecting real feedback from Makunudhoo School pilot users
const testimonials = [
  {
    name: 'Collecting Feedback',
    role: 'Makunudhoo School Team',
    content: 'We are currently collecting genuine feedback from our pilot school users - principals, teachers, and administrative staff. Real testimonials from actual users will be featured here soon.',
    avatar: 'FB',
    rating: 0,
    isPlaceholder: true
  }
]

// Development phase statistics
const stats = [
  { number: '1', label: 'Pilot School (Makunudhoo)' },
  { number: '50+', label: 'Users Testing' },
  { number: 'HR', label: 'Module in Development' },
  { number: '2024', label: 'Development Started' }
]

// Development phase access tiers
const pricingTiers = [
  {
    name: 'Early Access',
    price: 'Free',
    period: '',
    description: 'For pilot schools during development',
    features: [
      'Access to HR module (in development)',
      'Staff attendance tracking',
      'Leave management system',
      'Direct feedback channel',
      'Early feature access',
      'Development support'
    ],
    highlighted: false
  },
  {
    name: 'Beta Partner',
    price: 'Free',
    period: '',
    description: 'Join our development journey',
    features: [
      'All Early Access features',
      'Influence feature roadmap',
      'Priority support',
      'Training sessions',
      'Custom configuration',
      'Migration assistance'
    ],
    highlighted: true
  },
  {
    name: 'Future Release',
    price: 'TBA',
    period: '',
    description: 'Full platform launch (2025)',
    features: [
      'Complete school management suite',
      'All modules included',
      'Professional support',
      'Custom integrations',
      'White-label options',
      'Enterprise features'
    ],
    highlighted: false
  }
]

// Form handling
const email = ref('')
const handleNewsletterSignup = () => {
  if (email.value) {
    console.log('Newsletter signup:', email.value)
    // Here you would integrate with your email service
    alert('Thank you for subscribing!')
    email.value = ''
  }
}
</script>

<template>
  <PublicLayout>
    <!-- Hero Section -->
  <section class="bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-green-900/20 py-20 lg:py-32">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Building the Future of School Management
          <span class="text-green-600 dark:text-green-400">with SchoolSync</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto">
          Currently in active development with Makunudhoo School as our pilot partner.
          Building modern school management solutions with real educator feedback.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <router-link
            to="/demo"
            class="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-flex items-center"
          >
            Join Early Access Program
            <ArrowRightIcon class="ml-2 h-5 w-5" />
          </router-link>
          <router-link
            to="/demo"
            class="border-2 border-green-600 text-green-600 dark:text-green-400 hover:bg-green-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
          >
            View Development Progress
          </router-link>
        </div>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-4">
          Free early access • Direct developer feedback • Shape the future of SchoolSync
        </p>
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <section class="bg-white dark:bg-gray-800 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <p class="text-lg text-gray-600 dark:text-gray-300">
          Currently piloting at Makunudhoo School with positive feedback from educators
        </p>
      </div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="text-center"
        >
          <div class="text-3xl lg:text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
            {{ stat.number }}
          </div>
          <div class="text-gray-600 dark:text-gray-300 font-medium">
            {{ stat.label }}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section class="bg-gray-50 dark:bg-gray-900 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Building School Management for the Future
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Our development roadmap covers all aspects of school management,
          starting with HR modules and expanding based on real educator needs.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow relative"
        >
          <!-- Status Badge -->
          <div class="absolute top-4 right-4">
            <span
              class="px-2 py-1 text-xs font-medium rounded-full"
              :class="{
                'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400': feature.status === 'active',
                'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400': feature.status === 'planned',
                'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300': feature.status === 'future'
              }"
            >
              {{ feature.status === 'active' ? 'In Development' : feature.status === 'planned' ? 'Planned' : 'Future' }}
            </span>
          </div>

          <div class="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <component :is="getIcon(feature.icon)" class="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">
            {{ feature.title }}
          </h3>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            {{ feature.description }}
          </p>
          <ul class="space-y-2">
            <li
              v-for="benefit in feature.benefits"
              :key="benefit"
              class="flex items-center text-sm text-gray-600 dark:text-gray-300"
            >
              <CheckIcon class="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
              {{ benefit }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing Section -->
  <section class="bg-white dark:bg-gray-800 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Join Our Development Journey
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300">
          Free early access during development phase
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="tier in pricingTiers"
          :key="tier.name"
          class="rounded-xl border-2 p-8 transition-all"
          :class="tier.highlighted
            ? 'border-green-500 bg-green-50 dark:bg-green-900/20 scale-105'
            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'"
        >
          <div v-if="tier.highlighted" class="text-center">
            <span class="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Most Popular
            </span>
          </div>

          <div class="text-center mb-8" :class="tier.highlighted ? 'mt-4' : ''">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {{ tier.name }}
            </h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              {{ tier.description }}
            </p>
            <div class="flex items-baseline justify-center">
              <span class="text-4xl font-bold text-gray-900 dark:text-white">
                {{ tier.price }}
              </span>
              <span class="text-gray-600 dark:text-gray-300 ml-1">
                {{ tier.period }}
              </span>
            </div>
          </div>

          <ul class="space-y-4 mb-8">
            <li
              v-for="feature in tier.features"
              :key="feature"
              class="flex items-center text-gray-600 dark:text-gray-300"
            >
              <CheckIcon class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
              {{ feature }}
            </li>
          </ul>

          <button
            class="w-full py-3 px-6 rounded-lg font-semibold transition-colors"
            :class="tier.highlighted
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white'"
          >
            {{ tier.name === 'Future Release' ? 'Coming 2025' : tier.name === 'Beta Partner' ? 'Apply for Beta' : 'Request Access' }}
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section class="bg-gray-50 dark:bg-gray-900 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Collecting Real User Feedback
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300">
          We're gathering authentic testimonials from our Makunudhoo School pilot users
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
        <div
          v-for="testimonial in testimonials"
          :key="testimonial.name"
          class="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm text-center"
          :class="{ 'border-2 border-dashed border-gray-300 dark:border-gray-600': testimonial.isPlaceholder }"
        >
          <div v-if="!testimonial.isPlaceholder" class="flex items-center justify-center mb-4">
            <div class="flex text-yellow-400">
              <StarIcon
                v-for="i in testimonial.rating"
                :key="i"
                class="h-5 w-5"
              />
            </div>
          </div>

          <div v-if="testimonial.isPlaceholder" class="mb-6">
            <div class="flex justify-center mb-4">
              <ClockIcon class="h-12 w-12 text-gray-400 dark:text-gray-500" />
            </div>
            <div class="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">
              Development Transparency
            </div>
          </div>

          <blockquote class="text-gray-600 dark:text-gray-300 mb-6" :class="{ 'italic': testimonial.isPlaceholder }">
            {{ testimonial.isPlaceholder ? testimonial.content : `"${testimonial.content}"` }}
          </blockquote>

          <div class="flex items-center justify-center">
            <div class="rounded-full h-12 w-12 flex items-center justify-center text-white font-semibold mr-4"
                 :class="testimonial.isPlaceholder ? 'bg-gray-500' : 'bg-green-600'">
              {{ testimonial.avatar }}
            </div>
            <div>
              <div class="font-semibold text-gray-900 dark:text-white">
                {{ testimonial.name }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">
                {{ testimonial.role }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="testimonials.some(t => t.isPlaceholder)" class="text-center mt-8">
        <p class="text-sm text-gray-500 dark:text-gray-400">
          Authentic user testimonials from principals, teachers, and staff coming soon
        </p>
      </div>
    </div>
  </section>

  <!-- Final CTA Section -->
  <section class="bg-green-600 dark:bg-green-700 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
        Ready to Help Shape the Future of School Management?
      </h2>
      <p class="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
        Join Makunudhoo School and other forward-thinking educational institutions
        in developing the next generation of school management software.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
        <router-link
          to="/contact"
          class="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-flex items-center"
        >
          Become a Beta Partner
          <ArrowRightIcon class="ml-2 h-5 w-5" />
        </router-link>
        <router-link
          to="/contact"
          class="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
        >
          Contact Development Team
        </router-link>
      </div>      <!-- Newsletter Signup -->
      <div class="max-w-md mx-auto">
        <p class="text-green-100 mb-4">Get development updates and early access notifications</p>
        <form @submit.prevent="handleNewsletterSignup" class="flex gap-2">
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email"
            required
            class="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
          >
          <button
            type="submit"
            class="bg-green-800 hover:bg-green-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  </section>
  </PublicLayout>
</template>
