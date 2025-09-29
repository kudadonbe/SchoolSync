<script setup lang="ts">
import { ArrowRightIcon, AcademicCapIcon, UserGroupIcon, CalendarDaysIcon, ChartBarIcon } from '@heroicons/vue/24/outline'
import { StarIcon } from '@heroicons/vue/24/solid'
import SchoolLayout from '@/layouts/SchoolLayout.vue'

// School information
const schoolInfo = {
  name: 'Makunudhoo School',
  motto: 'Learn to Live',
  established: '1969',
  originalName: 'Maktab-ul-Hidaya',
  principalMessage: 'Welcome to Makunudhoo School, established in 1969 as "Maktab-ul-Hidaya." We are committed to preparing individuals with curiosity of learning to live in the community through Islamic values and modern education. Our vision is to be recognized as an exemplary school that nurtures responsible citizens.',
  vision: 'Be recognized as an exemplary school, committed to prepare individuals with curiosity of learning to live in the community.',
  mission: 'Promote Islamic and social values • Aspire to live in a globalized community • Encourage safe, inclusive and nurturing environment • Dedicate to developing productive and responsible citizens • Strive to reach individual potential with lifelong learning'
}

// Quick stats (Real ministry data)
const schoolStats = [
  { number: '352+', label: 'Students Enrolled' },
  { number: '38+', label: 'Dedicated Teachers' },
  { number: '13+', label: 'Government Staff' },
  { number: '56+', label: 'Years Since 1969' }
]

// Key features/programs (Current curriculum)
const programs = [
  {
    title: 'Foundation & Primary Education',
    description: 'Key Stage 1 (Grades 1-3) and Key Stage 2 (Grades 4-6) with national curriculum.',
    icon: AcademicCapIcon,
    highlights: ['Key Stage 1 Curriculum', 'Key Stage 2 Curriculum', 'Islamic Studies', 'Dhivehi Language']
  },
  {
    title: 'Lower Secondary Education',
    description: 'Key Stage 3 and Grade 10 programs preparing students for higher education.',
    icon: UserGroupIcon,
    highlights: ['Key Stage 3', 'Grade 10 Programs', 'Cambridge O\'Level', 'SSC Preparation']
  },
  {
    title: 'B-Tech & Combined Stream',
    description: 'Technical education and combined curriculum covering diverse subjects.',
    icon: CalendarDaysIcon,
    highlights: ['B-Tech Stream', 'Business Studies', 'Accounting', 'Science Subjects']
  },
  {
    title: 'Special Education Support',
    description: 'Dedicated support for students with special needs with qualified teachers.',
    icon: ChartBarIcon,
    highlights: ['Special Education Teacher', 'Inclusive Environment', 'Individual Support', 'Adaptive Learning']
  }
]

// Recent news/announcements
const announcements = [
  {
    id: 1,
    title: 'Academic Year 2025 Registration Open',
    date: '2025-01-15',
    category: 'Admission',
    excerpt: 'Registration for the new academic year is now open. Foundation to Grade 10 programs available.',
    urgent: true
  },
  {
    id: 2,
    title: 'Special Education Program Expansion',
    date: '2025-02-01',
    category: 'Program',
    excerpt: 'We are proud to expand our special education support with additional qualified teachers.',
    urgent: false
  },
  {
    id: 3,
    title: 'Parent-Teacher Meeting Scheduled',
    date: '2025-02-20',
    category: 'Meeting',
    excerpt: 'Important meeting to discuss student progress in Key Stage programs.',
    urgent: false
  }
]

// School achievements
const achievements = [
  {
    year: '2018',
    title: 'Key Stage 3 Implementation',
    description: 'Successfully implemented Key Stage 3 curriculum, completing national curriculum adoption'
  },
  {
    year: '2015',
    title: 'B-Tech & Dhasvaaru Programs',
    description: 'Introduced B-Tech stream and Dhasvaaru curriculum, expanding educational opportunities'
  },
  {
    year: '2006',
    title: 'Cambridge O\'Level Success',
    description: 'First batch of students successfully completed Cambridge O\'Level and SSC examinations'
  }
]
</script>

<template>
  <SchoolLayout>
    <!-- Hero Section -->
  <section class="relative bg-gradient-to-br from-green-600 to-green-800 text-white py-20 lg:py-32">
    <div class="absolute inset-0 bg-black opacity-10"></div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">
          {{ schoolInfo.name }}
        </h1>
        <p class="text-xl md:text-2xl mb-8 font-light">
          {{ schoolInfo.motto }}
        </p>
        <p class="text-lg mb-8 max-w-3xl mx-auto opacity-90">
          Originally established as "{{ schoolInfo.originalName }}" on June 23, {{ schoolInfo.established }},
          we have been serving the Makunudhoo community for over {{ new Date().getFullYear() - parseInt(schoolInfo.established) }} years,
          committed to preparing individuals with curiosity of learning to live in the community.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button class="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center">
            Learn About Admissions
            <ArrowRightIcon class="ml-2 h-5 w-5" />
          </button>
          <button class="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-lg font-semibold transition-colors">
            Virtual School Tour
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- School Statistics -->
  <section class="bg-white dark:bg-gray-800 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="stat in schoolStats" :key="stat.label" class="text-center">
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

  <!-- Principal's Message -->
  <section class="bg-gray-50 dark:bg-gray-900 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Message from the Principal
        </h2>
        <blockquote class="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 italic">
          "{{ schoolInfo.principalMessage }}"
        </blockquote>
        <div class="flex items-center justify-center">
          <div class="text-center">
            <div class="bg-green-600 rounded-full h-16 w-16 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
              P
            </div>
            <div class="font-semibold text-gray-900 dark:text-white">Principal</div>
            <div class="text-sm text-gray-600 dark:text-gray-400">Makunudhoo School</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Programs & Features -->
  <section class="bg-white dark:bg-gray-800 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Why Choose Makunudhoo School?
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          We provide comprehensive education from Foundation Stage to Grade 10,
          combining Islamic values with modern curriculum to develop well-rounded citizens.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="program in programs" :key="program.title"
             class="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 hover:shadow-lg transition-shadow">
          <div class="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <component :is="program.icon" class="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">
            {{ program.title }}
          </h3>
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            {{ program.description }}
          </p>
          <ul class="space-y-2">
            <li v-for="highlight in program.highlights" :key="highlight"
                class="flex items-center text-sm text-gray-600 dark:text-gray-300">
              <div class="h-2 w-2 bg-green-600 rounded-full mr-2 flex-shrink-0"></div>
              {{ highlight }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Vision & Mission -->
  <section class="bg-green-600 dark:bg-green-700 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div class="text-white">
          <h3 class="text-2xl font-bold mb-4">Our Vision</h3>
          <p class="text-green-100 leading-relaxed">
            {{ schoolInfo.vision }}
          </p>
        </div>
        <div class="text-white">
          <h3 class="text-2xl font-bold mb-4">Our Mission</h3>
          <div class="text-green-100 leading-relaxed space-y-2">
            <div>• Promote Islamic and social values</div>
            <div>• Aspire to live in a globalized community</div>
            <div>• Encourage safe, inclusive and nurturing environment</div>
            <div>• Dedicate to developing productive and responsible citizens</div>
            <div>• Strive to reach individual potential with lifelong learning</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Recent Announcements -->
  <section class="bg-gray-50 dark:bg-gray-900 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Latest Announcements
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300">
          Stay updated with important school news and events
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="announcement in announcements" :key="announcement.id"
             class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
          <div class="flex items-center justify-between mb-3">
            <span class="px-3 py-1 text-xs font-medium rounded-full"
                  :class="announcement.urgent
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'">
              {{ announcement.category }}
            </span>
            <span v-if="announcement.urgent" class="text-xs text-red-600 dark:text-red-400 font-medium">
              URGENT
            </span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {{ announcement.title }}
          </h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mb-3">
            {{ new Date(announcement.date).toLocaleDateString() }}
          </p>
          <p class="text-gray-600 dark:text-gray-300">
            {{ announcement.excerpt }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Achievements -->
  <section class="bg-white dark:bg-gray-800 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Our Achievements
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300">
          Celebrating excellence and recognition over the years
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="achievement in achievements" :key="achievement.year"
             class="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <div class="bg-yellow-100 dark:bg-yellow-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <StarIcon class="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div class="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
            {{ achievement.year }}
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {{ achievement.title }}
          </h3>
          <p class="text-gray-600 dark:text-gray-300">
            {{ achievement.description }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Call to Action -->
  <section class="bg-green-600 dark:bg-green-700 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
        Ready to Join Our School Community?
      </h2>
      <p class="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
        Take the first step towards your child's bright future. Contact us today to learn more about our programs and admission process.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button class="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-flex items-center">
          Apply for Admission
          <ArrowRightIcon class="ml-2 h-5 w-5" />
        </button>
        <button class="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
          Contact School Office
        </button>
      </div>

      <div class="mt-8 text-green-100">
        <p class="text-sm">
          Phone: +960 6520529 | Email: admin@makunudhooschool.edu.mv
        </p>
      </div>
    </div>
  </section>
  </SchoolLayout>
</template>
