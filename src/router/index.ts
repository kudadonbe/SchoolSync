// File: src/router/index-new.ts
// SchoolSync Router Configuration - Clean & Organized
// Multi-platform educational management system with role-based access control

import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege, type PrivilegeGroup } from '@/utils/roleHelpers'

// =============================================================================
// ROUTE DEFINITIONS
// =============================================================================
// All component imports are lazy-loaded for optimal performance and code splitting
// Routes are organized by functionality and access level

const routes: RouteRecordRaw[] = [

  // ===========================================================================
  // 🏫 SCHOOL WEBSITE ROUTES (Layer 1)
  // ===========================================================================
  // School's custom public website - e.g., Makunudhoo School's website

  {
    path: '/',
    name: 'home',
    component: () => import('@/views/website/HomeView.vue'),
    meta: {
      title: 'Makunudhoo School',
      description: 'Welcome to Makunudhoo School - Quality education for our community'
    }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/website/AboutView.vue'),
    meta: {
      title: 'About Makunudhoo School'
    }
  },
  {
    path: '/notice-board',
    name: 'notice-board',
    component: () => import('@/views/website/NoticeBoardView.vue'),
    meta: {
      title: 'Notice Board'
    }
  },

  // Future school website pages (commented out - create when needed)
  // {
  //   path: '/contact',
  //   name: 'contact',
  //   component: () => import('@/views/website/ContactView.vue'),
  //   meta: {
  //     title: 'Contact Makunudhoo School'
  //   }
  // },
  // {
  //   path: '/academics',
  //   name: 'academics',
  //   component: () => import('@/views/website/AcademicsView.vue'),
  //   meta: {
  //     title: 'Academic Programs'
  //   }
  // },
  // {
  //   path: '/admissions',
  //   name: 'admissions',
  //   component: () => import('@/views/website/AdmissionsView.vue'),
  //   meta: {
  //     title: 'School Admissions'
  //   }
  // },
  // {
  //   path: '/events',
  //   name: 'events',
  //   component: () => import('@/views/website/EventsView.vue'),
  //   meta: {
  //     title: 'School Events'
  //   }
  // },

  // ===========================================================================
  // ⚡ SCHOOLSYNC APP LINKS (Layer 2)
  // ===========================================================================
  // SchoolSync SaaS platform public pages and authentication

  {
    path: '/platform',
    name: 'platform-landing',
    component: () => import('@/views/schoolsync/LandingView.vue'),
    meta: {
      title: 'SchoolSync Platform Overview',
      description: 'Discover SchoolSync features and capabilities'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/schoolsync/LoginView.vue'),
    meta: {
      title: 'Sign In to SchoolSync',
      hideNavigation: true
    }
  },
  {
    path: '/schoolsync',
    name: 'schoolsync-dashboard',
    component: () => import('@/views/schoolsync/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      title: 'SchoolSync Platform Dashboard',
      description: 'Access all your SchoolSync tools and dashboards'
    }
  },

  // Future SchoolSync app public pages (commented out - create when needed)
  // {
  //   path: '/features',
  //   name: 'features',
  //   component: () => import('@/views/schoolsync/FeaturesView.vue'),
  //   meta: {
  //     title: 'SchoolSync Features'
  //   }
  // },
  // {
  //   path: '/pricing',
  //   name: 'pricing',
  //   component: () => import('@/views/schoolsync/PricingView.vue'),
  //   meta: {
  //     title: 'SchoolSync Pricing'
  //   }
  // },
  // {
  //   path: '/demo',
  //   name: 'demo',
  //   component: () => import('@/views/schoolsync/DemoView.vue'),
  //   meta: {
  //     title: 'SchoolSync Demo'
  //   }
  // },

  // ===========================================================================
  // 🔒 INTERNAL SCHOOLSYNC APP ROUTES (Layer 3)
  // ===========================================================================
  // Authenticated dashboard routes with role-based access control

  // ---------------------------------------------------------------------------
  // 👨‍💼 ADMINISTRATIVE DASHBOARD ROUTES
  // ---------------------------------------------------------------------------
  {
    path: '/admin',
    name: 'admin-dashboard',
    component: () => import('@/views/admin/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ADMIN_FEATURES',
      title: 'Administrative Dashboard',
      description: 'School administration overview and management tools'
    }
  },
  {
    path: '/admin/users',
    name: 'admin-users',
    component: () => import('@/views/admin/UsersManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ADMIN_FEATURES',
      title: 'User Management'
    }
  },
  {
    path: '/admin/stock',
    name: 'admin-stock',
    component: () => import('@/views/admin/StockManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ADMIN_FEATURES',
      title: 'Stock Management'
    }
  },
  {
    path: '/admin/settings',
    name: 'admin-settings',
    component: () => import('@/views/admin/SettingsView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'SYSTEM_SETTINGS',
      title: 'System Settings'
    }
  },
  {
    path: '/admin/developer-settings',
    name: 'admin-developer-settings',
    component: () => import('@/views/admin/settings/DeveloperSettingsView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Developer Settings'
    }
  },

  // ---------------------------------------------------------------------------
  // 👥 HUMAN RESOURCES ROUTES (/admin/hr)
  // ---------------------------------------------------------------------------
  {
    path: '/admin/hr',
    name: 'hr-dashboard',
    component: () => import('@/views/admin/hr/HrDashboardView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'HR_MANAGEMENT',
      title: 'Human Resources Dashboard'
    }
  },
  {
    path: '/admin/hr/staff',
    name: 'hr-staff',
    component: () => import('@/views/admin/hr/StaffManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'STAFF_MANAGEMENT',
      title: 'Staff Management'
    }
  },
  {
    path: '/admin/hr/attendance',
    name: 'hr-attendance-management',
    component: () => import('@/views/admin/hr/attendance/AttendanceManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT' as PrivilegeGroup,
      title: 'Attendance Management'
    }
  },
  {
    path: '/admin/hr/attendance/overview',
    name: 'hr-attendance-overview',
    component: () => import('@/views/admin/hr/attendance/AttendanceView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
      title: 'Attendance Overview'
    }
  },
  // Attendance corrections now handled by AttendanceManagementView tabs
  // Attendance approvals now handled by AttendanceManagementView tabs
  // Attendance reports now handled by AttendanceManagementView tabs
  {
    path: '/admin/hr/leaves',
    name: 'hr-leaves',
    component: () => import('@/views/admin/hr/leaves/LeaveManagementView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'HR_MANAGEMENT',
      title: 'Leave Management'
    }
  },

  // Staff CRUD operations
  {
    path: '/hr/staff/new',
    name: 'hr-staff-new',
    component: () => import('@/views/admin/StaffEditView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'STAFF_MANAGEMENT',
      title: 'Add New Staff'
    }
  },
  {
    path: '/hr/staff/:id/view',
    name: 'hr-staff-view',
    component: () => import('@/views/admin/StaffEditView.vue'),
    props: true,
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT', // View requires less privilege
      title: 'View Staff Member'
    }
  },
  {
    path: '/hr/staff/:id/edit',
    name: 'hr-staff-edit',
    component: () => import('@/views/admin/StaffEditView.vue'),
    props: true,
    meta: {
      requiresAuth: true,
      privilegeGroup: 'STAFF_MANAGEMENT',
      title: 'Edit Staff Member'
    }
  },

  // ---------------------------------------------------------------------------
  // 📊 ATTENDANCE TRACKING ROUTES
  // ---------------------------------------------------------------------------
  {
    path: '/attendance',
    name: 'staff-attendance',
    component: () => import('@/views/admin/hr/attendance/AttendanceView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
      title: 'Staff Attendance Overview'
    }
  },
  {
    path: '/missing',
    name: 'staff-attendance-issues',
    component: () => import('@/views/admin/AttendanceIssuesView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
      title: 'Attendance Issues'
    }
  },
  {
    path: '/dayrecords',
    name: 'staff-attendance-dayrecords',
    component: () => import('@/views/admin/AttendanceDayView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ATTENDANCE_MANAGEMENT',
      title: 'Daily Attendance Records'
    }
  },

  // ---------------------------------------------------------------------------
  // 👨‍🏫 TEACHER DASHBOARD ROUTES
  // ---------------------------------------------------------------------------
  {
    path: '/teacher',
    name: 'teacher-dashboard',
    component: () => import('@/views/teacher/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'ACADEMIC_MANAGEMENT',
      title: 'Teacher Dashboard',
      description: 'Classroom management and academic tools'
    }
  },

  // Future teacher sub-routes (commented out - create when needed)
  // {
  //   path: '/teacher/classes',
  //   name: 'teacher-classes',
  //   component: () => import('@/views/teacher/ClassesView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     privilegeGroup: 'ACADEMIC_MANAGEMENT',
  //     title: 'My Classes'
  //   }
  // },
  // {
  //   path: '/teacher/grades',
  //   name: 'teacher-grades',
  //   component: () => import('@/views/teacher/GradesView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     privilegeGroup: 'ACADEMIC_MANAGEMENT',
  //     title: 'Grade Management'
  //   }
  // },
  // {
  //   path: '/teacher/attendance',
  //   name: 'teacher-attendance',
  //   component: () => import('@/views/teacher/AttendanceView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     privilegeGroup: 'ACADEMIC_MANAGEMENT',
  //     title: 'Student Attendance'
  //   }
  // },

  // ---------------------------------------------------------------------------
  // 👨‍👩‍👧‍👦 PARENT DASHBOARD ROUTES
  // ---------------------------------------------------------------------------
  {
    path: '/parent',
    name: 'parent-dashboard',
    component: () => import('@/views/parent/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      requiredRole: 'parent',
      title: 'Parent Dashboard',
      description: 'Monitor your child\'s academic progress and school activities'
    }
  },

  // Future parent sub-routes (commented out - create when needed)
  // {
  //   path: '/parent/children',
  //   name: 'parent-children',
  //   component: () => import('@/views/parent/ChildrenView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'parent',
  //     title: 'My Children'
  //   }
  // },
  // {
  //   path: '/parent/progress',
  //   name: 'parent-progress',
  //   component: () => import('@/views/parent/ProgressView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'parent',
  //     title: 'Academic Progress'
  //   }
  // },
  // {
  //   path: '/parent/communication',
  //   name: 'parent-communication',
  //   component: () => import('@/views/parent/CommunicationView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'parent',
  //     title: 'Messages & Communication'
  //   }
  // },
  // {
  //   path: '/parent/payments',
  //   name: 'parent-payments',
  //   component: () => import('@/views/parent/PaymentsView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'parent',
  //     title: 'Payments & Fees'
  //   }
  // },

  // ---------------------------------------------------------------------------
  // 🎓 STUDENT DASHBOARD ROUTES
  // ---------------------------------------------------------------------------
  {
    path: '/student',
    name: 'student-dashboard',
    component: () => import('@/views/student/DashboardView.vue'),
    meta: {
      requiresAuth: true,
      requiredRole: 'student',
      title: 'Student Dashboard',
      description: 'Your academic progress, assignments, and learning resources'
    }
  },

  // Future student sub-routes (commented out - create when needed)
  // {
  //   path: '/student/assignments',
  //   name: 'student-assignments',
  //   component: () => import('@/views/student/AssignmentsView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'student',
  //     title: 'My Assignments'
  //   }
  // },
  // {
  //   path: '/student/grades',
  //   name: 'student-grades',
  //   component: () => import('@/views/student/GradesView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'student',
  //     title: 'My Grades'
  //   }
  // },
  // {
  //   path: '/student/schedule',
  //   name: 'student-schedule',
  //   component: () => import('@/views/student/ScheduleView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'student',
  //     title: 'Class Schedule'
  //   }
  // },
  // {
  //   path: '/student/resources',
  //   name: 'student-resources',
  //   component: () => import('@/views/student/ResourcesView.vue'),
  //   meta: {
  //     requiresAuth: true,
  //     requiredRole: 'student',
  //     title: 'Learning Resources'
  //   }
  // },

  // ---------------------------------------------------------------------------
  // ⚙️ USER SETTINGS ROUTES
  // ---------------------------------------------------------------------------
  {
    path: '/settings',
    component: () => import('@/views/settings/SettingsLayoutView.vue'),
    meta: {
      requiresAuth: true,
      title: 'Settings'
    },
    children: [
      {
        path: '',
        name: 'settings-main',
        component: () => import('@/views/settings/SettingsMainView.vue'),
        meta: { title: 'Settings Overview' }
      },
      {
        path: 'profile',
        name: 'settings-profile',
        component: () => import('@/views/settings/UserProfileView.vue'),
        meta: { title: 'Profile Settings' }
      },
      {
        path: 'preferences',
        name: 'settings-preferences',
        component: () => import('@/views/settings/UserPreferencesView.vue'),
        meta: { title: 'User Preferences' }
      },
      {
        path: 'data-management',
        name: 'settings-data-management',
        component: () => import('@/views/settings/DataManagementView.vue'),
        meta: {
          privilegeGroup: 'ATTENDANCE_MANAGEMENT',
          title: 'Data Management'
        }
      },
      {
        path: 'security',
        name: 'settings-security',
        component: () => import('@/views/settings/SecuritySettingsView.vue'),
        meta: {
          privilegeGroup: 'SYSTEM_SETTINGS',
          title: 'Security Settings'
        }
      },
      {
        path: 'system',
        name: 'settings-system',
        component: () => import('@/views/settings/SystemSettingsView.vue'),
        meta: {
          privilegeGroup: 'SYSTEM_SETTINGS',
          title: 'System Configuration'
        }
      },
      {
        path: 'developer-tools',
        name: 'settings-developer-tools',
        component: () => import('@/views/settings/DeveloperToolsView.vue'),
        meta: {
          privilegeGroup: 'DEVELOPMENT_ACCESS',
          title: 'Developer Tools'
        }
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // 🔧 DEVELOPMENT TOOLS ROUTES (/tools)
  // ---------------------------------------------------------------------------
  {
    path: '/tools',
    name: 'tools-dashboard',
    component: () => import('@/tools/views/DeveloperDashboard.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Developer Dashboard',
      description: 'Development utilities and testing tools'
    }
  },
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
  {
    path: '/tools/attendance-preview',
    name: 'tools-attendance-preview',
    component: () => import('@/tools/views/EnhancedAttendanceTestView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Attendance Preview Tool'
    }
  },
  {
    path: '/tools/theme-style-view',
    name: 'tools-theme-style',
    component: () => import('@/tools/views/ThemeStyleView.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Theme & Style Testing'
    }
  },
  {
    path: '/tools/dark-mode-debug',
    name: 'tools-dark-mode-debug',
    component: () => import('@/tools/components/DarkModeDebug.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Dark Mode Debugging'
    }
  },
  {
    path: '/tools/headless-ui-showcase',
    name: 'tools-headless-ui',
    component: () => import('@/tools/views/HeadlessUIShowcase.vue'),
    meta: {
      requiresAuth: true,
      privilegeGroup: 'DEVELOPMENT_ACCESS',
      title: 'Headless UI Components'
    }
  },

  // ===========================================================================
  // 🔄 LEGACY REDIRECTS
  // ===========================================================================
  // Maintain backward compatibility with old route structures

  {
    path: '/dashboard',
    redirect: '/admin',
    meta: { title: 'Redirecting to Admin Dashboard...' }
  },
  {
    path: '/hr',
    redirect: '/admin/hr',
    meta: { title: 'Redirecting to HR Dashboard...' }
  },
  {
    path: '/hr/leaves/upload',
    redirect: '/admin/hr/leaves',
    meta: { title: 'Redirecting to Leave Management...' }
  },
  {
    path: '/profile',
    redirect: '/settings/profile',
    meta: { title: 'Redirecting to Profile Settings...' }
  },

  // ===========================================================================
  // 🚫 ERROR ROUTES
  // ===========================================================================
  // Handle 404 and other error cases

  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/website/NotFoundView.vue'),
    meta: {
      title: '404 - Page Not Found',
      hideNavigation: true
    }
  }
]

// =============================================================================
// ROUTER CONFIGURATION
// =============================================================================

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Smooth scroll behavior for better UX
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// =============================================================================
// NAVIGATION GUARDS
// =============================================================================
// Global authentication and authorization logic

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Wait for Firebase authentication state to resolve
  if (authStore.loading) {
    await new Promise((resolve) => {
      const stop = watch(
        () => authStore.loading,
        (newVal) => {
          if (!newVal) {
            stop()
            resolve(true)
          }
        }
      )
    })
  }

  // Extract route metadata
  const requiredPrivilege = to.meta.privilegeGroup as PrivilegeGroup | undefined
  const requiredRole = to.meta.requiredRole as string | undefined
  const requiresAuth = to.meta.requiresAuth as boolean
  const userRole = authStore.currentUser?.role
  const isLoggedIn = !!authStore.currentUser

  // Define public routes (accessible without authentication)
  const publicRoutes = [
    '/',
    '/platform',
    '/about',
    '/notice-board',
    '/login'
  ]
  const isPublicRoute = publicRoutes.includes(to.path)

  // Authentication check
  if (requiresAuth && !isLoggedIn) {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
    return
  }

  // Privilege-based authorization
  if (isLoggedIn && requiredPrivilege && userRole) {
    if (!hasPrivilege(userRole, requiredPrivilege)) {
      // User lacks required privilege - redirect to main dashboard
      next({ path: '/schoolsync' })
      return
    }
  }

  // Role-based authorization
  if (isLoggedIn && requiredRole && userRole) {
    if (userRole !== requiredRole) {
      // User lacks required role - redirect to main dashboard
      next({ path: '/schoolsync' })
      return
    }
  }

  // Smart redirect logic for authenticated users
  if (isLoggedIn && !isPublicRoute && to.path !== '/schoolsync') {
    // If user is trying to access a route they don't have access to,
    // the above checks will redirect them to /schoolsync
    // Otherwise, let them proceed to their intended destination
  }

  // Proceed with navigation
  next()
})

// Add title management
router.afterEach((to) => {
  const title = to.meta.title as string
  if (title) {
    document.title = `${title} | SchoolSync`
  } else {
    document.title = 'SchoolSync - Modern School Management'
  }
})

export default router
