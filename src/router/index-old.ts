// File: src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege, type PrivilegeGroup } from '@/utils/roleHelpers'

// All component imports are lazy-loaded for better performance and code splitting

const routes: RouteRecordRaw[] = [
  // ============================================================================
  // PUBLIC ROUTES
  // ============================================================================
  // These routes are accessible to all users without authentication

  {
    path: '/',
    name: 'home',
    component: () => import('@/views/website/HomeView.vue')
  },
  {
    path: '/platform',
    name: 'platform-landing',
    component: () => import('@/views/schoolsync/LandingView.vue')
  },
  {
    path: '/schoolsync',
    name: 'schoolsync-dashboard',
    component: () => import('@/views/schoolsync/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      title: 'SchoolSync Platform Dashboard'
    }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/website/AboutView.vue')
  },
  {
    path: '/notice-board',
    name: 'notice-board',
    component: () => import('@/views/website/NoticeBoardView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/schoolsync/LoginView.vue')
  },


  // ============================================================================
  // HR & STAFF MANAGEMENT ROUTES
  // ============================================================================
  // Routes for human resources and staff management features - organized under /admin/hr

  // HR Dashboard and main routes under /admin/hr structure
  {
    path: '/admin/hr',
    name: 'hr-dashboard',
    component: () => import('@/views/admin/hr/HrDashboardView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'HR_MANAGEMENT',
    },
  },
  {
    path: '/admin/hr/attendance',
    name: 'hr-attendance',
    component: () => import('@/views/admin/hr/attendance/AttendanceView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
    },
  },
  {
    path: '/admin/hr/leaves',
    name: 'hr-leaves',
    component: () => import('@/views/admin/hr/leaves/LeaveManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'HR_MANAGEMENT',
    },
  },
  {
    path: '/admin/hr/staff',
    name: 'hr-staff',
    component: () => import('@/views/admin/hr/StaffManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'STAFF_MANAGEMENT',
    },
  },

  // Legacy HR routes - keep for backward compatibility but redirect to new structure
  {
    path: '/hr',
    redirect: '/admin/hr'
  },
  {
    path: '/hr/staff/new',
    name: 'hr-staff-new',
    component: () => import('@/views/admin/StaffEditView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'STAFF_MANAGEMENT',
    },
  },
  {
    path: '/hr/staff/:id/edit',
    name: 'hr-staff-edit',
    component: () => import('@/views/admin/StaffEditView.vue'),
    props: true,
    meta: {
      requiresAuth: true,
      privilegeGroup: 'STAFF_MANAGEMENT',
    },
  },
  {
    path: '/hr/leaves/upload',
    redirect: '/admin/hr/leaves'
  },
  // ============================================================================
  // ADMIN & MANAGEMENT ROUTES
  // ============================================================================
  // Administrative features and management dashboards

  {
    path: '/admin',
    name: 'admin-dashboard',
    component: () => import('@/views/admin/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ADMIN_FEATURES',
      title: 'Administrative Dashboard'
    },
  },
  {
    path: '/dashboard',
    redirect: '/admin' // Redirect legacy route to new admin dashboard
  },
  {
    path: '/admin/stock',
    name: 'admin-stock',
    component: () => import('@/views/admin/StockManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ADMIN_FEATURES',
    },
  },
  {
    path: '/admin/users',
    name: 'admin-users',
    component: () => import('@/views/admin/UsersManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ADMIN_FEATURES',
    },
  },
  {
    path: '/admin/settings',
    name: 'admin-settings',
    component: () => import('@/views/admin/SettingsView.vue'),
    meta: { requiresAuth: true, privilegeGroup: 'SYSTEM_SETTINGS' },
  },

  // ============================================================================
  // TEACHER DASHBOARD ROUTES
  // ============================================================================
  {
    path: '/teacher',
    name: 'teacher-dashboard',
    component: () => import('@/views/teacher/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ACADEMIC_MANAGEMENT',
      title: 'Teacher Dashboard'
    },
  },

  // ============================================================================
  // PARENT DASHBOARD ROUTES
  // ============================================================================
  {
    path: '/parent',
    name: 'parent-dashboard',
    component: () => import('@/views/parent/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      requiredRole: 'parent',
      title: 'Parent Dashboard'
    },
  },

  // ============================================================================
  // STUDENT DASHBOARD ROUTES
  // ============================================================================
  {
    path: '/student',
    name: 'student-dashboard',
    component: () => import('@/views/student/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      requiredRole: 'student',
      title: 'Student Dashboard'
    },
  },

  // ============================================================================
  // SETTINGS ROUTES
  // ============================================================================
  // Privilege-based settings accessible to different user roles with new layout

  {
    path: '/settings',
    component: () => import('@/views/settings/SettingsLayoutView.vue'),
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        name: 'settings-main',
        component: () => import('@/views/settings/SettingsMainView.vue'),
      },
      {
        path: 'profile',
        name: 'settings-profile',
        component: () => import('@/views/settings/UserProfileView.vue'),
      },
      {
        path: 'data-management',
        name: 'settings-data-management',
        component: () => import('@/views/settings/DataManagementView.vue'),
        meta: {
          privilegeGroup: 'ATTENDANCE_MANAGEMENT', // Users who can manage attendance can view data state
        },
      },
      {
        path: 'preferences',
        name: 'settings-preferences',
        component: () => import('@/views/settings/UserPreferencesView.vue'),
      },
      {
        path: 'security',
        name: 'settings-security',
        component: () => import('@/views/settings/SecuritySettingsView.vue'),
        meta: {
          privilegeGroup: 'SYSTEM_SETTINGS',
        },
      },
      {
        path: 'system',
        name: 'settings-system',
        component: () => import('@/views/settings/SystemSettingsView.vue'),
        meta: {
          privilegeGroup: 'SYSTEM_SETTINGS',
        },
      },
      {
        path: 'developer-tools',
        name: 'settings-developer-tools',
        component: () => import('@/views/settings/DeveloperToolsView.vue'),
        meta: {
          privilegeGroup: 'DEVELOPMENT_ACCESS',
        },
      },
    ],
  },
  {
    path: '/profile',
    name: 'user-profile',
    redirect: '/settings/profile', // Redirect old profile route to settings
  },

  // ============================================================================
  // ATTENDANCE & TIME TRACKING ROUTES
  // ============================================================================
  // Staff attendance management and time tracking features

  {
    path: '/attendance',
    name: 'staff-attendance',
    component: () => import('@/views/admin/hr/attendance/AttendanceView.vue'),
    // component: () => import('@/tools/views/EnhancedAttendanceTestView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
    },
  },
  {
    path: '/missing',
    name: 'staff-attendance-issues',
    component: () => import('@/views/admin/AttendanceIssuesView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
    },
  },
  {
    path: '/dayrecords',
    name: 'staff-attendance-dayrecords',
    component: () => import('@/views/admin/AttendanceDayView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
    },
  },


  // =========================================================================
  // TOOLS & INTERNAL DEVELOPMENT ROUTES
  // =========================================================================
  // All /tools routes are accessible only to authenticated users with DEVELOPMENT_ACCESS privilege.

  // Developer Dashboard
  {
    path: '/tools',
    name: 'tools-dashboard',
    component: () => import('@/tools/views/DeveloperDashboard.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Developer Dashboard'
    }
  },

  // General development utilities
  {
    path: '/tools/development',
    name: 'tools-development',
    component: () => import('@/tools/views/DevTestView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Development Utilities'
    }
  },

  // Attendance preview/testing
  {
    path: '/tools/attendance-preview',
    name: 'tools-attendance-preview',
    component: () => import('@/tools/views/EnhancedAttendanceTestView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Attendance Preview'
    }
  },

  // Theme and style testing
  {
    path: '/tools/theme-style-view',
    name: 'ThemeStyleView',
    component: () => import('@/tools/views/ThemeStyleView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Theme & Style Test'
    }
  },

  // Dark mode debugging
  {
    path: '/tools/dark-mode-debug',
    name: 'DarkModeDebug',
    component: () => import('@/tools/components/DarkModeDebug.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Dark Mode Debug'
    }
  },

  // Headless UI components showcase
  {
    path: '/tools/headless-ui-showcase',
    name: 'HeadlessUIShowcase',
    component: () => import('@/tools/views/HeadlessUIShowcase.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Headless UI Components'
    }
  },

  // 404 Page
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/website/NotFoundView.vue'),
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

  const requiredPrivilege = to.meta.privilegeGroup as PrivilegeGroup | undefined
  const userRole = authStore.currentUser?.role
  const isLoggedIn = !!authStore.currentUser

  // Public routes that are accessible to everyone (logged in or not)
  const publicRoutes = ['/', '/about', '/notice-board', '/login', '/platform']
  const isPublicRoute = publicRoutes.includes(to.path)

  // Special case: SchoolSync dashboard route
  const isSchoolSyncDashboard = to.path === '/schoolsync'


  // If user is logged in and trying to access any non-public route other than SchoolSync dashboard,
  // redirect them to SchoolSync dashboard unless they have specific privileges for the route
  if (isLoggedIn && !isPublicRoute && !isSchoolSyncDashboard) {
    // Check if user has required privilege for this route
    if (requiredPrivilege && !hasPrivilege(userRole, requiredPrivilege)) {
      // User doesn't have privilege, redirect to SchoolSync dashboard
      next({ path: '/schoolsync' })
      return
    }
    // User has privilege, let them proceed
  }

  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
