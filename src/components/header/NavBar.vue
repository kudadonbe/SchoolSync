<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { Bars3Icon, XMarkIcon, UserIcon, SunIcon, MoonIcon } from '@heroicons/vue/24/outline'

import { useAuthStore } from "@/stores/authStore";
import { useDarkMode } from '@/composables/useDarkMode';
import { hasPrivilege } from '@/utils/roleHelpers';

import logo from '@/assets/logo.png';

const logoUrl = logo;

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore()  // Initialize auth store
const { isDarkMode, toggleDarkMode } = useDarkMode() // Initialize dark mode

// Global keyboard shortcut for developer tools
const handleKeydown = (event: KeyboardEvent) => {
  // Ctrl+Shift+D (Windows/Linux) or Cmd+Shift+D (Mac)
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'D') {
    event.preventDefault()
    if (hasPrivilege(userRole.value, 'DEVELOPMENT_ACCESS')) {
      router.push('/tools')
    }
  }
}

// Add/remove keyboard listener
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

const userName = computed(() => authStore.currentUser?.displayName ?? 'User')
const userPhoto = computed(() => authStore.currentUser?.photoURL ?? null)
const userEmail = computed(() => authStore.currentUser?.email ?? '')

const userRole = computed(() => authStore.currentUser?.role ?? 'public')

const imageFailed = ref(false)

const handleImageError = () => {
  console.warn('Profile image failed to load. Fallback will be shown.')
  imageFailed.value = true
}


const baseNavigation = [
  { name: 'Home', href: '/' },
  // { name: 'About', href: '/about' },
]


// Conditionally add the "Admin" link
const navigation = computed(() => {
  const base = [...baseNavigation]

  if (authStore.isAuthenticated) {
    if (['developer', 'administrator'].includes(userRole.value)) {
      base.push({ name: 'Administration', href: '/dashboard' })
    }
    if (['developer', 'administrator', 'administrative_officer', 'hr'].includes(userRole.value)) {
      base.push({ name: 'Human Resources', href: '/hr' })
      base.push({ name: 'Leave Management', href: '/hr/leaves/upload' })
    }
    if (!['public', 'parent', 'student'].includes(userRole.value)) {
      base.push({ name: 'Attendance', href: '/attendance' })
      base.push({ name: 'Issues', href: '/missing' })
      base.push({ name: 'Day Records', href: '/dayrecords' })
    }
  }
  return base
})

// console.log(navigation.value);


</script>

<template>
  <Disclosure as="nav" class="bg-green-800 dark:bg-gray-800" v-slot="{ open, close }">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="relative flex h-16 items-center justify-between">
        <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
          <!-- Mobile menu button-->
          <DisclosureButton
            class="relative inline-flex items-center justify-center rounded-md p-2 text-green-400 dark:text-gray-400 hover:bg-green-700 dark:hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset">
            <span class="absolute -inset-0.5" />
            <span class="sr-only">Open main menu</span>
            <Bars3Icon v-if="!open" class="block size-6" aria-hidden="true" />
            <XMarkIcon v-else class="block size-6" aria-hidden="true" />
          </DisclosureButton>
        </div>
        <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
          <div class="flex shrink-0 items-center">
            <RouterLink to="/">
              <img class="h-8 w-auto" :src="logoUrl" alt="Makunudhoo School" />
            </RouterLink>
          </div>
          <div class="hidden sm:ml-6 sm:block">
            <div class="flex space-x-4">
              <RouterLink v-for="item in navigation" :key="item.name" :to="item.href" :class="[route.path === item.href ? 'bg-green-900 dark:bg-gray-900 text-white' : 'text-green-300 dark:text-gray-300 hover:bg-green-700 dark:hover:bg-gray-700 hover:text-white',
                'rounded-md px-3 py-2 text-sm font-medium']" :aria-current="item.name ? 'page' : undefined">{{
                  item.name }}
              </RouterLink>
            </div>
          </div>
        </div>
        <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
          <!-- Dark Mode Toggle Button -->
          <button
            @click="toggleDarkMode"
            type="button"
            class="relative rounded-full bg-green-800 dark:bg-gray-800 p-1 text-green-400 dark:text-gray-400 hover:text-white focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green-800 dark:focus:ring-offset-gray-800 focus:outline-hidden mr-3"
            title="Toggle dark mode"
          >
            <span class="absolute -inset-1.5" />
            <span class="sr-only">Toggle dark mode</span>
            <SunIcon v-if="isDarkMode" class="block size-6" aria-hidden="true" />
            <MoonIcon v-else class="block size-6" aria-hidden="true" />
          </button>

          <button v-if="!authStore.isAuthenticated" type="button"
            class="text-green-300 dark:text-gray-300 hover:bg-green-700 dark:hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium">
            <RouterLink to="/login">Sign in</RouterLink>
          </button>
          <!-- Profile dropdown -->
          <Menu v-if="authStore.isAuthenticated" as="div" class="relative ml-3" v-slot="{ close }">
            <div>
              <MenuButton
                class="relative flex rounded-full bg-green-800 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-green focus:ring-offset-2 focus:ring-offset-green-800 dark:focus:ring-offset-gray-800 focus:outline-hidden">
                <span class="absolute -inset-1.5" />
                <span class="sr-only">Open user menu</span>
                <img v-if="userPhoto && !imageFailed" :src="userPhoto" @error="handleImageError"
                  class="h-8 w-8 rounded-full" alt="User Photo" referrerpolicy="no-referrer" />
                <UserIcon v-else class="block size-6 text-white" aria-hidden="true" />
              </MenuButton>
            </div>
            <transition enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95">
              <MenuItems
                class="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 py-1 ring-1 shadow-lg ring-black/5 dark:ring-gray-600 focus:outline-hidden">

                <MenuItem disabled>
                <div class="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                  <div class="font-medium text-green-800 dark:text-green-400">{{ userName }}</div>
                  <div class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ userEmail }}</div>
                </div>
                </MenuItem>

                <MenuItem v-slot="{ active }">
                <a href="#"
                  :class="[active ? 'bg-green-100 dark:bg-gray-700 outline-hidden' : '', 'block px-4 py-2 text-sm text-green-700 dark:text-green-400']">Your
                  Profile</a>
                </MenuItem>
                <MenuItem v-slot="{ active }">
                <RouterLink to="/admin/settings" @click="close"
                  :class="[active ? 'bg-green-100 dark:bg-gray-700 outline-hidden' : '', 'block px-4 py-2 text-sm text-green-700 dark:text-green-400']">
                  Settings</RouterLink>
                </MenuItem>

                <!-- Developer Tools (show for users with development access) -->
                <MenuItem v-if="hasPrivilege(userRole, 'DEVELOPMENT_ACCESS')" v-slot="{ active }">
                <RouterLink to="/tools" @click="close"
                  :class="[active ? 'bg-green-100 dark:bg-gray-700 outline-hidden' : '', 'block px-4 py-2 text-sm text-green-700 dark:text-green-400 font-medium']">
                  Developer Tools</RouterLink>
                </MenuItem>

                <MenuItem v-slot="{ active }">
                <div @click="authStore.logout"
                  :class="[active ? 'bg-green-100 dark:bg-gray-700 outline-hidden' : '', 'block px-4 py-2 text-sm text-green-700 dark:text-green-400']">Sign
                  out</div>
                </MenuItem>
              </MenuItems>
            </transition>
          </Menu>
        </div>
      </div>
    </div>

    <DisclosurePanel class="sm:hidden">
      <div class="space-y-1 px-2 pt-2 pb-3">
        <RouterLink v-for="item in navigation" :key="item.name" as="a" :to="item.href" @click="close" :class="[route.path === item.href ? 'bg-green-900 dark:bg-gray-900 text-white' : 'text-green-300 dark:text-gray-300 hover:bg-green-700 dark:hover:bg-gray-700 hover:text-white',
          'block rounded-md px-3 py-2 text-base font-medium']" :aria-current="item.name ? 'page' : undefined">{{
            item.name }}</RouterLink>

        <!-- Developer Tools for mobile -->
        <RouterLink v-if="hasPrivilege(userRole, 'DEVELOPMENT_ACCESS')" to="/tools" @click="close"
          :class="[route.path === '/tools' ? 'bg-green-900 dark:bg-gray-900 text-white' : 'text-green-300 dark:text-gray-300 hover:bg-green-700 dark:hover:bg-gray-700 hover:text-white',
            'block rounded-md px-3 py-2 text-base font-medium']">Developer Tools</RouterLink>
      </div>
    </DisclosurePanel>
  </Disclosure>
</template>
