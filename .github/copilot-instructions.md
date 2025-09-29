# GitHub Copilot Instructions for SchoolSync

## Project Overview
SchoolSync is a Vue 3 + TypeScript school management system with Firebase backend and offline-first architecture. The system handles staff attendance tracking, HR management, and administrative functions with a privilege-based access control system.

**Commercial Product Vision**: SchoolSync is being developed as a commercial SaaS platform for educational institutions worldwide, with multi-tenancy support and white-label customization capabilities.

## SchoolSync Platform Architecture

### Dashboard Terminology (Professional Standard)
**CRITICAL**: Always use "Dashboard" instead of "Portal" for all user interfaces:
- ✅ Administrative Dashboard (not Admin Portal)
- ✅ Teacher Dashboard (not Teacher Portal) 
- ✅ Parent Dashboard (not Parent Portal)
- ✅ Student Dashboard (not Student Portal)
- ✅ Technical Console (for system configuration)

**Rationale**: "Dashboard" is industry-standard terminology that aligns with user expectations, provides SEO/marketing benefits, and matches modern educational software conventions.

### Multi-Portal Platform Structure
```
SchoolSync Platform:
├── Public Website (marketing/information)
├── Parent Dashboard (child progress, communication, payments)
├── Student Dashboard (grades, assignments, resources)
├── Teacher Dashboard (class management, attendance, grading)
├── Administrative Dashboard (HR, staff, financial management)
└── Technical Console (system config, monitoring, development)
```

### Commercial SaaS Considerations
- **Multi-tenancy**: School-specific domains (schoolname.schoolsync.app)
- **Custom branding**: Per-school logos, colors, themes
- **Subscription tiers**: Feature sets based on pricing plans
- **Data isolation**: Secure separation between institutions
- **Regional focus**: Maldivian/Islamic calendar, Dhivehi language support
- **Target market**: Private schools, charter schools, international institutions

## Development Workflow

### Essential First Steps
1. **ALWAYS read `.ai-instructions` and `PROJECT_STYLE_GUIDE.md`** - These contain critical project rules
2. **Run development server**: `pnpm dev` 
3. **Build for production**: `pnpm build`
4. **Deploy to Firebase**: `pnpm fire` (builds + deploys)
5. **Type checking**: `pnpm type-check` (uses vue-tsc)

### Project Commands
- `pnpm format` - Format code with Prettier
- `pnpm lint` - ESLint with auto-fix

## Architecture Patterns

### Layout-View-Component Pattern (MANDATORY)
**CRITICAL**: Follow this exact pattern for all new features:
```
Layout (Shell + Navigation) → View (Page Controller) → Components (Features)
AdminLayout.vue → AttendanceView.vue → AttendanceSheet.vue
```

**Implementation Rules**:
- **Layouts**: Handle navigation, shell UI, and user context
- **Views**: Page controllers with data coordination and routing logic
- **Components**: Reusable business logic and UI elements

### Context-Aware Layout System
**CRITICAL**: Each user context has its own layout:
- **PublicLayout**: Marketing website with public navigation (unguarded routes)
- **AdminLayout**: Administrative interface with domain-based navigation
- **TeacherLayout**: Teacher-focused interface and navigation
- **ParentLayout**: Parent-focused interface for child monitoring
- **StudentLayout**: Student-focused interface for learning

### Multi-Role User Navigation
**CRITICAL**: Users can have multiple roles (teacher + parent, admin + parent):
- **UserDropdown**: Shows all accessible dashboards based on user privileges
- **Context switching**: No logout required between public website and dashboards
- **Public routes**: Always accessible to everyone (logged in or not)

### Privilege-Based Access Control (NOT Roles)
**Critical**: Use privilege groups from `src/utils/roleHelpers.ts`, never hardcoded role arrays.

```typescript
// ✅ Correct - Use privilege groups
import { hasPrivilege } from '@/utils/roleHelpers'
if (hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')) { /* ... */ }

// ❌ Wrong - Hardcoded roles
if (['admin', 'principal'].includes(userRole)) { /* ... */ }
```

**Route guards use `privilegeGroup` in meta:**
```typescript
meta: {
  requiresAuth: true,
  privilegeGroup: 'DEVELOPMENT_ACCESS' // Single privilege group
}
```

### Data Flow Architecture
**Firebase → IndexedDB → Pinia Stores → Components**

1. **Firebase Services** (`src/services/firebaseServices.ts`) - Server data operations
2. **IndexedDB Layer** (`src/services/indexeddb/`) - Offline-first local storage
3. **Data Providers** (`src/services/dataProviders/`) - Merge Firebase + IndexedDB
4. **Pinia Stores** (`src/stores/`) - Reactive state management
5. **Components** - UI consumption

### Store Pattern
Main stores follow this pattern:
- `authStore` - Authentication state with Firebase Auth
- `dataStore` - Global app data (staff, attendance, policies)  
- `attendanceStore` - Specialized attendance data with caching
- `attendanceCorrectionsStore` - Attendance correction workflows

**Key pattern**: Stores handle both local (IndexedDB) and remote (Firebase) data with merge strategies.

### Component Organization
```
src/
├── components/          # Shared UI components
│   ├── shared/          # Cross-domain components (DataTable, Modal)
│   ├── hr/              # HR domain components
│   │   ├── attendance/  # Attendance-specific components
│   │   ├── leaves/      # Leave management components
│   │   └── staff/       # Staff management components
│   └── forms/           # Form components
├── views/               # Page controllers by domain
│   ├── admin/           # Administrative dashboard views
│   │   └── hr/          # HR domain views
│   ├── teacher/         # Teacher dashboard views
│   ├── parent/          # Parent dashboard views
│   ├── student/         # Student dashboard views
│   └── public/          # Public website views
├── layouts/             # Layout wrapper components
│   ├── AdminLayout.vue  # Administrative dashboard shell
│   ├── TeacherLayout.vue # Teacher dashboard shell
│   ├── ParentLayout.vue  # Parent dashboard shell
│   ├── StudentLayout.vue # Student dashboard shell
│   └── PublicLayout.vue  # Public website shell
└── tools/               # Developer tools (requires DEVELOPMENT_ACCESS)
    ├── components/      # Tool-specific components  
    └── views/           # Tool pages
```

## Technical Conventions

### Vue 3 Patterns
- **Always use `<script setup lang="ts">`** - No Options API
- **TypeScript required** for all new components
- **Composables pattern** for reusable logic (`src/composables/`)

### Import Order (Enforced)
```typescript
// 1. Vue imports
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

// 2. Third-party libraries  
import { storeToRefs } from 'pinia'

// 3. Internal utilities/composables
import { hasPrivilege } from '@/utils/roleHelpers'
import { useAuthStore } from '@/stores/authStore'

// 4. Types
import type { UserRole, Staff } from '@/types'

// 5. Components
import StaffList from '@/components/hr/staffList.vue'
```

### Styling Standards
- **Tailwind CSS only** - No custom CSS files
- **Dark mode required** for all components
- **Green color scheme**: `green-600`, `green-700`, `green-800`
- **NO emojis anywhere** in code or UI

```vue
<!-- Standard component pattern -->
<div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
  <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
    Action Button
  </button>
</div>
```

### Icon Usage Standards (MANDATORY)
**CRITICAL**: Follow these guidelines for all icon usage in SchoolSync

#### Priority System
1. **PRIMARY**: Heroicons (`@heroicons/vue/24/outline` or `/24/solid`)
2. **SECONDARY**: Custom SVGs in `src/assets/icons/` (only when Heroicons unavailable)
3. **NEVER**: Use emojis, icon fonts, or external icon libraries

#### Implementation Patterns
```vue
<!-- ✅ CORRECT: Direct Heroicons import -->
<script setup lang="ts">
import { UserGroupIcon, CheckIcon } from '@heroicons/vue/24/outline'
import { StarIcon } from '@heroicons/vue/24/solid'
</script>

<template>
  <!-- Outline for most UI elements -->
  <UserGroupIcon class="h-5 w-5 text-gray-600 dark:text-gray-300" />
  
  <!-- Solid for emphasis/active states -->
  <StarIcon class="h-4 w-4 text-yellow-400" />
</template>

<!-- ✅ CORRECT: Dynamic icon with useIcons composable -->
<script setup lang="ts">
import { useIcons, type IconName } from '@/composables/useIcons'
const { getIcon } = useIcons()
</script>

<template>
  <component :is="getIcon('users')" class="h-6 w-6" />
</template>

<!-- ❌ WRONG: Never use emojis -->
<div>📝 Status</div> <!-- FORBIDDEN -->
<span>✓ Complete</span> <!-- FORBIDDEN -->
```

#### Custom SVG Requirements
- **Location**: `src/assets/icons/descriptive-name.svg`
- **Format**: Use `currentColor` for theming support
- **Size**: Design at 24×24px base size
- **Registration**: Add to `useIcons()` composable mapping

#### Sizing Standards
- **Small**: `h-4 w-4` (16px) - Form inputs, inline text
- **Medium**: `h-5 w-5` (20px) - Buttons, navigation  
- **Large**: `h-6 w-6` (24px) - Headers, primary actions
- **Extra Large**: `h-8 w-8` (32px) - Feature cards, emphasis

#### Accessibility Requirements
```vue
<!-- Standalone icons need aria-label -->
<CheckIcon class="h-5 w-5" aria-label="Completed task" />

<!-- Decorative icons should be hidden -->
<CheckIcon class="h-4 w-4 mr-2" aria-hidden="true" />
<span>Save Changes</span>

<!-- Interactive icons need proper labeling -->
<button aria-label="Close dialog">
  <XMarkIcon class="h-5 w-5" />
</button>
```

## Key Services & Utilities

### Authentication Flow
```typescript
// Auth pattern with activity logging
const authStore = useAuthStore()
await authStore.loginWithGoogle() // Handles Firebase Auth + Firestore sync
await authStore.logout() // Logs activity + clears session
```

### Data Loading Pattern
```typescript
// Attendance data loading (handles caching)
const dataStore = useDataStore()
await dataStore.loadAttendance(userId, startDate, endDate, forceRefresh)

// Staff management
await dataStore.loadStaffList() // Cached
await dataStore.refreshStaffList() // Force refresh
```

### Date & Time Utilities
Core utilities in `src/utils/`:
- `formatDateLocal()` - Consistent date formatting
- `getCurrentWeek()`, `getCurrentMonth()` - Date range helpers
- `calculateLateMinutes()` - Attendance calculations

## Development Tools

### Tools Router Structure
All development tools are under `/tools` with parent-level `DEVELOPMENT_ACCESS` guard:
- `/tools` - Developer dashboard
- `/tools/attendance-preview` - Attendance testing
- `/tools/headless-ui-showcase` - UI component gallery

### Component Testing Pattern
Use tool views in `src/tools/views/` for testing new components before integrating.

## Common Patterns

### Form Submission with Store Updates
```typescript
// Standard form handling pattern
const handleSubmit = async (formData: Staff) => {
  try {
    await dataStore.updateStaffMember(formData)
    // Store automatically refreshes and updates reactively
  } catch (error) {
    console.error('Update failed:', error)
  }
}
```

### Conditional Rendering by Privilege
```vue
<template>
  <div v-if="hasPrivilege(currentUser?.role, 'STAFF_MANAGEMENT')">
    <StaffEditForm />
  </div>
</template>
```

### Error Handling Pattern
- **Firebase errors**: Caught in services, logged, and re-thrown
- **IndexedDB errors**: Handled gracefully with fallbacks
- **UI errors**: User-friendly messages, no technical details

## Critical Rules
- **NO emojis** in code, comments, or UI
- **Use privilege groups**, not hardcoded role arrays  
- **TypeScript strict mode** - no `any` types
- **Remove unused imports** before committing
- **Dark mode support** required for all new components
- **Professional UI only** - no decorative elements

## Performance Considerations
- **Lazy loading**: All route components are dynamically imported
- **IndexedDB caching**: Attendance data cached locally for offline access
- **Merge strategies**: Smart data merging prevents full reloads
- **Code splitting**: Tool components separated from main app bundle