# SchoolSync Project Style Guide

This document defines the coding standards, UI/UX preferences, and architectural patterns for the SchoolSync project. **All contributors and AI assistants must follow these guidelines.**

## 📚 Related Documentation

- **[UX/UI Architecture Decisions](./docs/UX-UI-ARCHITECTURE.md)** - Design system and user experience architecture
- **[Database Schema](./docs/firebase-collections.md)** - Firebase collections and data structure
- **[Contributing Guidelines](./CONTRIBUTING.md)** - How to contribute to the project

---

## 🎯 SchoolSync Product Vision

### Commercial SaaS Platform
SchoolSync is being developed as a **commercial SaaS platform** for educational institutions worldwide, with multi-tenancy support and white-label customization capabilities.

**Target Market**: Private schools, charter schools, international institutions, and training centers globally, with regional expertise in Maldivian/Islamic educational systems.

### Dashboard Terminology (Professional Standard)
**CRITICAL**: Always use "Dashboard" instead of "Portal" for all user interfaces:
- ✅ **Administrative Dashboard** (not Admin Portal)
- ✅ **Teacher Dashboard** (not Teacher Portal) 
- ✅ **Parent Dashboard** (not Parent Portal)
- ✅ **Student Dashboard** (not Student Portal)
- ✅ **Technical Console** (for system configuration)

**Rationale**: "Dashboard" is industry-standard terminology that aligns with user expectations, provides SEO/marketing benefits, and matches modern educational software conventions.

### Platform Architecture
```
SchoolSync Platform:
├── Public Website (marketing/information)
├── Parent Dashboard (child progress, communication, payments)
├── Student Dashboard (grades, assignments, resources)
├── Teacher Dashboard (class management, attendance, grading)
├── Administrative Dashboard (HR, staff, financial management)
└── Technical Console (system config, monitoring, development)
```

### Multi-Tenancy Features
- **School-specific domains**: schoolname.schoolsync.app
- **Custom branding**: Per-school logos, colors, themes
- **Subscription tiers**: Feature sets based on pricing plans
- **Data isolation**: Secure separation between institutions
- **Regional support**: Maldivian/Islamic calendar, Dhivehi language

## 🚫 UI/UX Restrictions

### NO Emojis Policy
- **NEVER** use emojis in any UI components, text, or code
- **NEVER** use emojis in comments, documentation within code files, or user-facing text
- Use SVG icons, Heroicons, or CSS-based visual elements instead
- Replace any existing emojis with appropriate alternatives

### Icon and SVG Usage Standards
**CRITICAL**: Follow these guidelines for all icon usage in SchoolSync

#### 1. Icon Priority System
- **PRIMARY**: Use Heroicons from `@heroicons/vue/24/outline` or `@heroicons/vue/24/solid`
- **SECONDARY**: Custom SVG icons only when Heroicons don't have suitable alternatives
- **NEVER**: Use emojis, icon fonts, or external icon libraries

#### 2. Heroicons Implementation
```vue
<!-- Correct Heroicons usage -->
<script setup lang="ts">
import { UserGroupIcon, CheckIcon } from '@heroicons/vue/24/outline'
import { StarIcon } from '@heroicons/vue/24/solid'
</script>

<template>
  <!-- Use outline for most UI elements -->
  <UserGroupIcon class="h-5 w-5 text-gray-600 dark:text-gray-300" />
  
  <!-- Use solid for emphasis or active states -->
  <StarIcon class="h-4 w-4 text-yellow-400" />
</template>
```

#### 3. Custom SVG Icons
- **Location**: Save in `src/assets/icons/` directory
- **Naming**: Use descriptive kebab-case (e.g., `school-building.svg`, `attendance-check.svg`)
- **Format**: Ensure SVGs use `currentColor` for proper theming
- **Size**: Design at 24×24px base size for consistency

```svg
<!-- Example custom SVG with proper theming -->
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2"/>
</svg>
```

#### 4. Icon Management System
- **Composable**: Use `useIcons()` composable for centralized icon access
- **Type Safety**: Use `IconName` type for TypeScript safety
- **Registration**: Add new icons to the composable's mapping

```vue
<script setup lang="ts">
import { useIcons, type IconName } from '@/composables/useIcons'

const { getIcon } = useIcons()
const iconName: IconName = 'users' // TypeScript enforced

// Dynamic icon usage
const IconComponent = getIcon('school-building')
</script>

<template>
  <component :is="getIcon('users')" class="h-6 w-6" />
</template>
```

#### 5. Icon Sizing Standards
- **Small**: `h-4 w-4` (16px) - Form inputs, inline text
- **Medium**: `h-5 w-5` (20px) - Buttons, navigation
- **Large**: `h-6 w-6` (24px) - Headers, primary actions
- **Extra Large**: `h-8 w-8` (32px) - Feature cards, emphasis

#### 6. Accessibility Requirements
- **Standalone icons**: Always include `aria-label`
- **Decorative icons**: Use `aria-hidden="true"`
- **Interactive icons**: Combine with text or proper labeling
- **Color contrast**: Ensure icons meet WCAG guidelines

```vue
<!-- Accessible icon examples -->
<button>
  <CheckIcon class="h-4 w-4 mr-2" aria-hidden="true" />
  Save Changes
</button>

<CheckIcon class="h-5 w-5" aria-label="Completed task" />
```

#### 7. Dark Mode Support
- **Always use**: `currentColor` or Tailwind color classes
- **Test thoroughly**: Verify icons work in both light and dark themes
- **Consistent contrast**: Maintain proper visibility ratios

```vue
<!-- Proper dark mode icon styling -->
<UserIcon class="h-5 w-5 text-gray-600 dark:text-gray-300" />
<CheckIcon class="h-4 w-4 text-green-600 dark:text-green-400" />
```

### Visual Design Principles
- Clean, professional interface
- Mobile-first responsive design approach
- Dark mode support for all components (MANDATORY)
- Accessibility-first approach (proper ARIA labels, keyboard navigation)
- No decorative elements that don't serve a functional purpose
- Touch-friendly interfaces for mobile devices

## 📱 Mobile-First Design Standards

### Responsive Design Requirements
**CRITICAL**: All components must be mobile-friendly from the start
- **Mobile-first approach**: Design for mobile, enhance for desktop
- **Touch targets**: Minimum 44px for all interactive elements
- **Readable text**: Minimum 16px font size on mobile
- **Thumb-friendly navigation**: Bottom navigation for mobile when applicable
- **Gesture support**: Swipe, pinch, tap interactions where appropriate

### Layout Breakpoints (Tailwind CSS)
```css
/* Mobile-first breakpoints */
sm: 640px   /* Small devices (landscape phones) */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices (desktop) */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X Extra large devices */
```

### Mobile Layout Patterns
- **Collapsible sidebars** that become slide-out drawers on mobile
- **Stack layouts** on mobile, side-by-side on desktop
- **Bottom navigation** for primary actions on mobile
- **Edge gestures** for secondary navigation (left edge swipe)
- **Progressive disclosure** - show essential info first

### Mobile Component Examples
```vue
<!-- Mobile-responsive button -->
<button class="w-full sm:w-auto px-4 py-3 sm:py-2 text-base sm:text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
  Mobile Friendly Button
</button>

<!-- Mobile-responsive grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Auto-stacks on mobile, multi-column on larger screens -->
</div>

<!-- Mobile navigation pattern -->
<nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t sm:hidden">
  <!-- Bottom nav for mobile, hidden on desktop -->
</nav>
```

## 🌙 Dark Mode Standards

### Dark Mode Requirements
**MANDATORY**: Every component must support dark mode
- **Automatic detection**: Respect user's system preference
- **Manual toggle**: Provide dark mode switch in settings
- **Consistent colors**: Use Tailwind's dark mode variants
- **Proper contrast**: Ensure WCAG accessibility standards
- **Test both modes**: Every feature must work in both light and dark

### Dark Mode Color Palette
```css
/* Light mode */
bg-white text-gray-900
bg-gray-50 text-gray-800
bg-gray-100 text-gray-700

/* Dark mode equivalents */
dark:bg-gray-800 dark:text-white
dark:bg-gray-900 dark:text-gray-100
dark:bg-gray-700 dark:text-gray-200
```

### Dark Mode Component Pattern
```vue
<template>
  <!-- Always include both light and dark variants -->
  <div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-lg p-4">
    <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Title</h2>
    <p class="text-gray-600 dark:text-gray-300">Description text</p>
    
    <!-- Buttons with dark mode support -->
    <button class="px-4 py-2 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white rounded-lg transition-colors">
      Action Button
    </button>
  </div>
</template>
```

### Dark Mode Testing Checklist
- ✅ All text is readable in both modes
- ✅ All interactive elements have proper hover states
- ✅ Icons and SVGs work in both modes
- ✅ Form inputs have proper styling
- ✅ Focus states are visible in both modes
- ✅ Loading states and animations work
- ✅ Charts and data visualizations are readable

## 🏗️ Architecture Standards

### Layout-View-Component Pattern (MANDATORY)
**CRITICAL**: Follow this exact pattern for all new features:
```
Layout (Shell + Navigation) → View (Page Controller) → Components (Features)
AdminLayout.vue → AttendanceView.vue → AttendanceSheet.vue
```

**Implementation Rules**:
- **Layouts**: Handle navigation, shell UI, and user context switching
- **Views**: Page controllers with data coordination, routing logic, and component orchestration
- **Components**: Reusable business logic, UI elements, and feature-specific functionality

### Context-Aware Layout System
**CRITICAL**: Each user context has its own dedicated layout:
- **PublicLayout**: Marketing website with public navigation (routes: `/`, `/about`, `/notice-board`)
- **AdminLayout**: Administrative interface with domain-based navigation (routes: `/admin/*`)
- **TeacherLayout**: Teacher-focused interface (routes: `/teacher/*`)
- **ParentLayout**: Parent-focused interface (routes: `/parent/*`)
- **StudentLayout**: Student-focused interface (routes: `/student/*`)

### Multi-Role Navigation System
**CRITICAL**: Users can access multiple dashboards based on their roles:
- **UserDropdown component**: Shows all accessible dashboards for current user
- **Context switching**: Seamless transitions without logout requirement
- **Public routes**: Always accessible (unguarded) - no authentication required
- **Dashboard routes**: Guarded by privilege-based access control

### Domain-Based Organization
**CRITICAL**: Organize features by business domain:
```
/admin (Main administrative dashboard)
├── /admin/hr/ (Human Resources domain)
│   ├── /admin/hr/attendance (Staff attendance management)
│   ├── /admin/hr/leaves (Leave request management)
│   └── /admin/hr/staff (Staff directory and profiles)
├── /admin/finance/ (Finance domain - future)
├── /admin/procurement/ (Procurement domain - future)
└── /admin/system/ (System administration)
```

### Vue 3 Composition API
- Always use `<script setup lang="ts">` syntax
- Prefer composition functions over Options API
- Use TypeScript for all new components
- Follow Vue 3 best practices for reactivity

### Route Structure
- Use privilege-based access control (not hardcoded roles)
- Implement parent routes with children for logical grouping
- All routes must have proper meta information
- Guard routes using the privilege system from `@/utils/roleHelpers`

### Component Organization
**CRITICAL**: Follow domain-based structure for scalability:
```
src/
├── components/           # Feature components by domain
│   ├── shared/           # Cross-domain components
│   │   ├── DataTable.vue # Reusable data table
│   │   ├── Modal.vue     # Reusable modal
│   │   └── UserDropdown.vue # Multi-role navigation
│   ├── hr/               # HR domain components
│   │   ├── attendance/   # Attendance-specific
│   │   │   ├── AttendanceSheet.vue
│   │   │   └── AttendanceSummary.vue
│   │   ├── leaves/       # Leave management
│   │   │   ├── LeaveRequestForm.vue
│   │   │   └── LeaveApprovalQueue.vue
│   │   └── staff/        # Staff management
│   │       ├── StaffList.vue
│   │       └── StaffProfile.vue
│   └── forms/            # Form components
├── views/                # Page controllers by domain
│   ├── admin/            # Administrative dashboard
│   │   ├── DashboardView.vue
│   │   └── hr/           # HR domain views
│   │       ├── HrDashboardView.vue
│   │       ├── AttendanceView.vue
│   │       ├── LeaveManagementView.vue
│   │       └── StaffManagementView.vue
│   ├── teacher/          # Teacher dashboard
│   ├── parent/           # Parent dashboard
│   ├── student/          # Student dashboard
│   └── public/           # Public website
├── layouts/              # Layout shells
│   ├── AdminLayout.vue   # Admin interface shell
│   ├── TeacherLayout.vue # Teacher interface shell
│   ├── ParentLayout.vue  # Parent interface shell
│   ├── StudentLayout.vue # Student interface shell
│   └── PublicLayout.vue  # Public website shell
└── tools/                # Developer tools
    ├── components/       # Tool-specific components
    └── views/            # Tool pages and dashboards
```

## 🔐 Access Control System

### Privilege Groups (Not Roles)
Always use privilege groups from `@/utils/roleHelpers`:
- `FULL_ACCESS` - Developers only
- `DEVELOPMENT_ACCESS` - Developer tools
- `ADMIN_FEATURES` - Administrative functions
- `HR_MANAGEMENT` - Human resources
- `STAFF_MANAGEMENT` - Staff hiring/editing
- `ATTENDANCE_MANAGEMENT` - Attendance tracking
- `FINANCIAL_ACCESS` - Financial operations
- `FINANCIAL_AUDIT` - Financial auditing
- `STAFF_CONDUCT_AUDIT` - Staff conduct auditing
- `COMPLIANCE_OVERSIGHT` - Regulatory compliance
- `ACADEMIC_MANAGEMENT` - Academic programs
- `SYSTEM_SETTINGS` - System configuration

### Router Meta Usage
```typescript
meta: {
  requiresAuth: true,
  privilegeGroup: 'DEVELOPMENT_ACCESS', // Use privilege groups, not roles array
  title: 'Page Title'
}
```

## 🎨 Styling Standards

### Tailwind CSS Requirements
- **Mobile-first utility approach**: Start with mobile styles, add responsive variants
- **Consistent spacing**: `p-4`, `m-6`, `gap-4` with responsive variants (`sm:p-6`, `lg:p-8`)
- **Color scheme**: Green primary (`green-600`, `green-700`, `green-800`)
- **Dark mode**: MANDATORY dark mode variants for every component
- **Responsive design**: Use responsive breakpoints for all layouts

### Mobile-Responsive Component Patterns
```vue
<!-- Mobile-first Card Pattern -->
<div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 sm:p-6 w-full sm:w-auto">
  <!-- Content stacks on mobile, flexible on desktop -->
</div>

<!-- Mobile-first Button Pattern -->
<button class="w-full sm:w-auto px-4 py-3 sm:py-2 text-base sm:text-sm bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white rounded-lg transition-colors cursor-pointer">
  Action Button
</button>

<!-- Mobile-friendly Input Pattern -->
<input class="w-full px-4 py-3 sm:py-2 text-base sm:text-sm border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400" />

<!-- Responsive Grid Pattern -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
  <!-- Auto-responsive grid that stacks on mobile -->
</div>

<!-- Mobile Navigation Pattern -->
<nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 sm:hidden z-50">
  <!-- Bottom navigation for mobile, hidden on desktop -->
</nav>
```

### Touch-Friendly Interactive Elements
- **Minimum touch target**: 44px × 44px for all clickable elements
- **Generous padding**: Extra padding on mobile for easier tapping
- **Clear hover states**: Visible feedback for touch interactions
- **Disabled states**: Clear visual indication when elements are disabled

### Layout Component Standards
```vue
<!-- Mobile-responsive layout pattern -->
<div class="flex flex-col lg:flex-row min-h-screen">
  <!-- Sidebar: full-width drawer on mobile, fixed sidebar on desktop -->
  <aside class="lg:w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
    <!-- Sidebar content -->
  </aside>
  
  <!-- Main content: full-width on mobile, flexible on desktop -->
  <main class="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
    <!-- Page content -->
  </main>
</div>
```

### Button Interactivity Standards
- **Always add `cursor-pointer`** for clear interactivity
- **Touch-friendly sizing** on mobile devices
- **Consistent hover/focus states** across light and dark modes
- **Loading states** with proper accessibility

### Performance Considerations
- **Responsive images**: Use `srcset` and appropriate sizes
- **Lazy loading**: Implement for images and heavy components
- **Minimal bundle size**: Tree-shake unused Tailwind classes
- **Fast touch response**: Avoid 300ms click delay with proper viewport meta

## 📁 File Organization

### Import Order
1. Vue imports
2. Third-party libraries
3. Internal utilities/composables
4. Types
5. Components

```typescript
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { hasPrivilege } from '@/utils/roleHelpers'
import type { UserRole } from '@/types'
import MyComponent from '@/components/MyComponent.vue'
```

### Naming Conventions
- **Files**: PascalCase for components (`MyComponent.vue`)
- **Variables**: camelCase (`userRole`, `isAuthenticated`)
- **Constants**: SCREAMING_SNAKE_CASE (`PRIVILEGE_GROUPS`)
- **Functions**: camelCase (`hasPrivilege`, `getUserInfo`)

## 🔧 Development Tools

### Tools Structure
All development tools should be under `/tools` route with:
- Parent route guard using `DEVELOPMENT_ACCESS` privilege
- Child routes for specific tools
- Professional, clean UI without decorative elements
- Consistent navigation and layout

### Code Quality
- TypeScript strict mode enabled
- No `any` types unless absolutely necessary
- Proper error handling with try-catch blocks
- Comprehensive JSDoc comments for complex functions
- Remove unused imports and variables

## 🚀 Component Development

### Headless UI Integration
- Use custom wrapper components in `@/tools/components/HeadlessComponents/`
- Slot-based API for maximum flexibility
- Proper TypeScript typing for all props and slots
- No direct Headless UI imports in views (use wrappers)

### State Management
- Use Pinia stores for global state
- Composables for reusable logic
- Local component state with `ref` and `reactive`
- Proper reactivity patterns

### Form Handling
- Use `v-model` for two-way binding
- Validate inputs appropriately
- Proper error state handling
- Accessibility considerations (labels, ARIA attributes)

## 🎯 User Experience

### Navigation
- Clear, logical menu structure
- Breadcrumbs for deep navigation
- Consistent routing patterns
- Proper loading states

### Dropdowns and Menus
- Auto-close on link clicks (use `@click="close"` pattern)
- Proper focus management
- Keyboard navigation support
- Mobile-responsive behavior

### Error Handling
- User-friendly error messages
- Proper fallback states
- Network error handling
- Form validation feedback

## 📋 Code Review Checklist

Before submitting any code, verify ALL these requirements:

### **Architecture Compliance**
- [ ] **Layout-View-Component pattern** followed correctly
- [ ] **Proper domain organization** (views in `/admin/hr/`, components in `/hr/attendance/`)
- [ ] **Context-aware layout** used (AdminLayout, TeacherLayout, etc.)
- [ ] **Multi-role navigation** considered (UserDropdown integration)

### **Mobile-First Design**
- [ ] **Responsive design** implemented (mobile → desktop enhancement)
- [ ] **Touch targets** minimum 44px for interactive elements
- [ ] **Mobile layouts** tested on small screens (320px minimum)
- [ ] **Progressive disclosure** used for complex data on mobile

### **Professional UI Standards**
- [ ] **NO emojis** anywhere in code, UI, or comments
- [ ] **Dashboard terminology** used (not "Portal")
- [ ] **Dark mode variants** included for all components
- [ ] **Professional color scheme** (green primary theme)
- [ ] **Accessibility** standards met (ARIA labels, keyboard navigation)

### **Technical Requirements**
- [ ] **Vue 3 Composition API** with `<script setup lang="ts">` syntax
- [ ] **TypeScript strict** compliance (no `any` types)
- [ ] **Privilege groups** used (not hardcoded role arrays)
- [ ] **Import order** follows established pattern
- [ ] **Unused imports** removed

### **Component Standards**
- [ ] **Props and events** properly typed with TypeScript interfaces
- [ ] **Composables** used for reusable logic
- [ ] **Error handling** implemented with user-friendly messages
- [ ] **Loading states** provided for async operations

### **Documentation Requirements**
- [ ] **Component purpose** clear from name and structure
- [ ] **UX/UI decisions** align with `/docs/UX-UI-ARCHITECTURE.md`
- [ ] **Code comments** explain business logic (no emojis)
- [ ] **README updates** if new features added
- [ ] No emojis anywhere in the code or UI
- [ ] Uses privilege groups, not hardcoded roles
- [ ] Follows TypeScript best practices
- [ ] Includes dark mode support
- [ ] Responsive design implemented
- [ ] Proper error handling
- [ ] Unused imports removed
- [ ] Follows established naming conventions
- [ ] Accessible markup (ARIA labels, semantic HTML)

## 🔄 Refactoring Guidelines

When updating existing code:
1. Remove any emojis immediately
2. Convert role arrays to privilege groups
3. Update TypeScript types
4. Add dark mode support if missing
5. Ensure accessibility compliance
6. Test responsive behavior

## 📝 Documentation Standards

### Code Comments
- Explain **why**, not **what**
- Document complex business logic
- Include examples for reusable functions
- No emojis in comments

### Component Documentation
```vue
<!--
Component: MyComponent
Purpose: Handles user authentication display
Props: user (User object), showDetails (boolean)
Emits: logout, profileClick
-->
```

---

**Note**: This guide is living documentation. Update it when adding new patterns or changing existing standards. All team members and AI assistants must refer to this guide before making code changes.