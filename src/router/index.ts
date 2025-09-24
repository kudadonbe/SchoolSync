// File: src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { getPrivilegeRoles } from '@/utils/roleHelpers'

// All component imports are lazy-loaded for better performance and code splitting

const routes: RouteRecordRaw[] = [
  // ============================================================================
  // PUBLIC ROUTES
  // ============================================================================
  // These routes are accessible to all users without authentication

  {
    path: '/',
    name: 'home',
    component: () => import('@/views/public/HomeView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/public/AboutView.vue')
  },
  {
    path: '/notice-board',
    name: 'notice-board',
    component: () => import('@/views/public/NoticeBoardView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/public/LoginView.vue')
  },


  // ============================================================================
  // HR & STAFF MANAGEMENT ROUTES
  // ============================================================================
  // Routes for human resources and staff management features

  {
    path: '/hr',
    name: 'HR-dashboard',
    component: () => import('@/views/admin/HrManagmentView.vue'),
    meta: {
      requiresAuth: true,
      roles: ['developer', 'administrator', 'administrative_officer', 'hr'],
    },
  },
  {
    path: '/hr/staff/new',
    name: 'hr-staff-new',
    component: () => import('@/views/admin/StaffEditView.vue'),
    meta: {
      requiresAuth: true,
      roles: ['developer', 'administrator', 'administrative_officer', 'hr'],
    },
  },
  {
    path: '/hr/staff/:id/edit',
    name: 'hr-staff-edit',
    component: () => import('@/views/admin/StaffEditView.vue'),
    props: true,
    meta: {
      requiresAuth: true,
      roles: ['developer', 'administrator', 'administrative_officer', 'hr'],
    },
  },

  // ============================================================================
  // ADMIN & MANAGEMENT ROUTES
  // ============================================================================
  // Administrative features and management dashboards

  {
    path: '/dashboard',
    name: 'academic-dashboard',
    component: () => import('@/views/admin/AdminDashboardView.vue'),
    meta: {
      requiresAuth: true,
      roles: ['developer', 'administrator', 'principal', 'leading_teacher'],
    },
  },
  {
    path: '/admin/stock',
    name: 'admin-stock',
    component: () => import('@/views/admin/StockManagementView.vue'),
    meta: {
      requiresAuth: true,
      roles: ['administrative_officer', 'administrator', 'principal', 'developer'],
    },
  },
  {
    path: '/admin/users',
    name: 'admin-users',
    component: () => import('@/views/admin/UsersManagementView.vue'),
    meta: {
      requiresAuth: true,
      roles: ['administrator', 'principal', 'developer'],
    },
  },
  {
    path: '/admin/settings',
    name: 'admin-settings',
    component: () => import('@/views/admin/SettingsView.vue'),
    meta: { requiresAuth: true, roles: ['administrator', 'developer'] },
  },

  // ============================================================================
  // ATTENDANCE & TIME TRACKING ROUTES
  // ============================================================================
  // Staff attendance management and time tracking features

  {
    path: '/attendance',
    name: 'staff-attendance',
    component: () => import('@/views/admin/AttendanceView.vue'),
    meta: {
      requiresAuth: true,
      roles: [
        'developer',
        'principal',
        'administrator',
        'administrative_officer',
        'leading_teacher',
        'teacher',
        'labor',
      ],
    },
  },
  {
    path: '/missing',
    name: 'staff-attendance-issues',
    component: () => import('@/views/admin/AttendanceIssuesView.vue'),
    meta: {
      requiresAuth: true,
      roles: [
        'developer',
        'principal',
        'administrator',
        'administrative_officer',
        'leading_teacher',
        'teacher',
        'labor',
      ],
    },
  },
  {
    path: '/dayrecords',
    name: 'staff-attendance-dayrecords',
    component: () => import('@/views/admin/AttendanceDayView.vue'),
    meta: {
      requiresAuth: true,
      roles: [
        'developer',
        'principal',
        'administrator',
        'administrative_officer',
        'leading_teacher',
        'teacher',
        'labor',
      ],
    },
  },


  // ============================================================================
  // TOOLS & INTERNAL DEVELOPMENT ROUTES
  // ============================================================================
  // These routes provide access to internal tools, testing utilities, and
  // development features. Access is restricted to developers and authorized personnel.

  {
    path: '/tools',
    name: 'tools-dashboard',
    component: () => import('@/tools/views/DeveloperDashboard.vue'),
    meta: {
      requiresAuth: true,
      roles: getPrivilegeRoles('DEVELOPMENT_ACCESS'),
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      description: 'Developer dashboard with system info and available tools'
    },
  },

  {
    path: '/tools/development',
    name: 'tools-development',
    component: () => import('@/tools/views/DevTestView.vue'),
    meta: {
      requiresAuth: true,
      roles: getPrivilegeRoles('DEVELOPMENT_ACCESS'),
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      description: 'General development utilities and system testing'
    },
  },

  {
    path: '/tools/attendance-preview',
    name: 'tools-attendance-preview',
    component: () => import('@/tools/views/EnhancedAttendanceTestView.vue'),
    meta: {
      requiresAuth: true,
      roles: getPrivilegeRoles('DEVELOPMENT_ACCESS'),
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      description: 'Enhanced attendance sheet preview and testing'
    },
  },

  {
    path: '/tools/theme-style',
    name: 'tools-theme-style',
    component: () => import('@/tools/views/ThemeStyleView.vue'),
    meta: {
      requiresAuth: true,
      roles: getPrivilegeRoles('DEVELOPMENT_ACCESS'),
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      description: 'Theme customization and style system preview'
    },
  },

  // End Tools & Internal Testing Routes

  // 404 Page
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/public/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // Clean URLs
  routes,
})

// Global Navigation Guard for Admin Routes
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Wait until Firebase auth state is resolved
  if (authStore.loading) {
    await new Promise((resolve) => {
      const stop = watch(
        () => authStore.loading,
        (val) => {
          if (!val) {
            stop()
            resolve(true)
          }
        },
      )
    })
  }

  const allowedRoles = to.meta.roles as string[] | undefined
  const userRole = authStore.currentUser?.role

  const isLoggedIn = !!authStore.currentUser

  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else if (allowedRoles && !allowedRoles.includes(userRole ?? '')) {
    // ✅ Redirect if role is not allowed (including 'public')
    next({ path: '/' })
  } else {
    next()
  }
})

export default router
