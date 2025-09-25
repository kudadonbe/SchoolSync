# SchoolSync Project Style Guide

This document defines the coding standards, UI/UX preferences, and architectural patterns for the SchoolSync project. **All contributors and AI assistants must follow these guidelines.**

## 🚫 UI/UX Restrictions

### NO Emojis Policy
- **NEVER** use emojis in any UI components, text, or code
- **NEVER** use emojis in comments, documentation within code files, or user-facing text
- Use SVG icons, Heroicons, or CSS-based visual elements instead
- Replace any existing emojis with appropriate alternatives

### Visual Design Principles
- Clean, professional interface
- Consistent use of Tailwind CSS classes
- Dark mode support for all components
- Accessibility-first approach (proper ARIA labels, keyboard navigation)
- No decorative elements that don't serve a functional purpose

## 🏗️ Architecture Standards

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
```
src/
├── components/           # Shared UI components
├── tools/
│   ├── components/      # Tool-specific components
│   └── views/           # Tool pages and dashboards
├── views/               # Main application views
└── layouts/             # Layout components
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

### Tailwind CSS Classes
- Use utility-first approach
- Consistent spacing: `p-4`, `m-6`, `gap-4`
- Color scheme: Green primary (`green-800`, `green-700`, etc.)
- Dark mode: Always include dark mode variants
- Responsive design: Use responsive breakpoints (`sm:`, `lg:`, etc.)


### Button Interactivity
- **Always add `cursor-pointer` to all buttons for clear interactivity.**
- Example:
  ```vue
  <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer">
    Button Text
  </button>
  ```

### Component Styling Patterns
```vue
<!-- Card Pattern -->
<div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
  <!-- Content -->
</div>

<!-- Button Pattern -->
<button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer">
  Button Text
</button>

<!-- Input Pattern -->
<input class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500" />
```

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

Before submitting any code:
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