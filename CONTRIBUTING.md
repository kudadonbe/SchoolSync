# 🚀 Contributing to SchoolSync

This guide outlines the development workflow for contributing to SchoolSync, a Vue 3 + TypeScript school management system with Firebase backend.

---

## 📋 Prerequisites

Before contributing to SchoolSync:

1. **Read required documentation**:
   - `.ai-instructions` - Critical project rules
   - `PROJECT_STYLE_GUIDE.md` - Coding standards and patterns
   - `README.md` - Project overview and setup

2. **Development environment**:
   - Node.js 18+ and pnpm
   - Firebase CLI (`npm install -g firebase-tools`)
   - VS Code with Vue/TypeScript extensions recommended

3. **Understanding SchoolSync architecture**:
   - Vue 3 Composition API with TypeScript
   - Privilege-based access control (NOT roles)
   - Firebase + IndexedDB offline-first pattern
   - Tailwind CSS with dark mode support

---

## ✅ Development Workflow

### 1. Initial Setup

```bash
# Clone and setup
git clone <repository-url>
cd SchoolSync
pnpm install

# Start development server
pnpm dev

# In a separate terminal, run type checking
pnpm type-check --watch
```

### 2. Feature Development

**Ensure you're on the correct feature branch**:

```bash
git switch feature/<feature-name>
git pull
```

**Follow SchoolSync coding standards**:
- ❌ NO emojis in code, UI, or comments
- ✅ Use privilege groups: `hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')`
- ✅ Vue 3 `<script setup lang="ts">` syntax only
- ✅ Tailwind CSS with dark mode support
- ✅ Professional, clean UI design

**Before committing, run quality checks**:

```bash
# Format code
pnpm format

# Lint and fix issues
pnpm lint

# Type checking
pnpm type-check

# Build to ensure no errors
pnpm build
```

### 3. Preparing for PR

**Rebase onto latest `main`** (to keep history linear):

```bash
git fetch origin
git rebase origin/main
# resolve conflicts if needed
git rebase --continue
```

**Push with updated history**:

```bash
git push --force-with-lease
```

### 4. Pull Request Guidelines

**Open a Pull Request on GitHub**:
- From `feature/<feature-name>` → into `main`
- Use descriptive titles following [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat: add leave application system`
  - `fix: resolve attendance calculation issue`
  - `refactor: update privilege-based access control`

**PR Description should include**:
- Summary of changes
- Screenshots for UI changes
- Testing performed
- Confirmation of style guide compliance

### 5. Review & Merge Process

**Requirements for merge**:
- All CI/CD checks must pass
- Code review and approval required
- No emojis in code/UI verified
- Privilege groups used (not hardcoded roles)
- TypeScript compliance confirmed
- Dark mode support verified

**Merge strategy**: Use **Squash and merge** to maintain clean history

### 6. Release Process

After merging into `main`:

```bash
git switch main
git pull

# Deploy to Firebase (if authorized)
pnpm fire

# Tag the release
git tag -a vX.Y.Z -m "Release: <feature description>"
git push origin vX.Y.Z
```

**Follow Semantic Versioning**:
- `MAJOR` (1.0.0) = Breaking changes to API or major architecture changes
- `MINOR` (0.1.0) = New features (leave application, new attendance features)
- `PATCH` (0.0.1) = Bug fixes and minor improvements

### 7. Cleanup

**Delete the feature branch**:

```bash
git branch -d feature/<feature-name>
git push origin --delete feature/<feature-name>
```

---

## 📌 What you'll achieve

* `main` branch = always stable, production-ready SchoolSync
* Clean git history with meaningful commits
* Proper semantic versioning for releases
* Code that follows SchoolSync standards:
  - Professional UI without emojis
  - Privilege-based access control
  - Vue 3 + TypeScript best practices
  - Dark mode compatibility
  - Offline-first architecture patterns

---

## 🧾 SchoolSync-Specific Examples

### Commit Messages
Use [Conventional Commits](https://www.conventionalcommits.org/) with SchoolSync context:

```
feat: implement leave application workflow
fix: resolve attendance time calculation edge case
refactor: migrate hardcoded roles to privilege groups
chore: update Firebase dependencies
docs: update API documentation for attendance endpoints
```

### Common Development Patterns

**Privilege-based access control**:
```typescript
// ✅ Correct
import { hasPrivilege } from '@/utils/roleHelpers'
if (hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')) { /* ... */ }

// ❌ Wrong
if (['admin', 'principal'].includes(userRole)) { /* ... */ }
```

**Vue 3 component structure**:
```vue
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import type { Staff } from '@/types'

// Component logic here
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <!-- Professional UI without emojis -->
  </div>
</template>
```

**Data loading pattern**:
```typescript
const dataStore = useDataStore()
await dataStore.loadAttendance(userId, startDate, endDate, forceRefresh)
```

## 🔍 Code Review Checklist

Before submitting PR, verify:
- [ ] No emojis in code, UI, or comments
- [ ] Privilege groups used instead of hardcoded roles
- [ ] TypeScript strict compliance (no `any` types)
- [ ] Dark mode support implemented
- [ ] Responsive design with Tailwind CSS
- [ ] Proper error handling
- [ ] Unused imports removed
- [ ] Professional, accessible UI
- [ ] Follows established SchoolSync patterns

## 🛠️ Troubleshooting

### Common Issues

**Build errors**:
```bash
# Clear cache and rebuild
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

**TypeScript errors**:
```bash
# Run type checking
pnpm type-check
# Fix issues and run again
```

**Firebase deployment issues**:
```bash
# Ensure you're logged in
firebase login
# Check project configuration
firebase use --list
```

### Development Tools
Access developer tools at `/tools` (requires `DEVELOPMENT_ACCESS` privilege):
- Attendance Preview
- UI Component Showcase  
- Data Management
- Performance Monitoring

## 📚 Resources

- **Project Documentation**:
  - `README.md` - Setup and overview
  - `PROJECT_STYLE_GUIDE.md` - Detailed coding standards
  - `.ai-instructions` - AI-specific guidelines

- **External Resources**:
  - [Vue 3 Documentation](https://vuejs.org/)
  - [TypeScript Handbook](https://www.typescriptlang.org/docs/)
  - [Tailwind CSS](https://tailwindcss.com/)
  - [Firebase Documentation](https://firebase.google.com/docs)
  - [Pinia Documentation](https://pinia.vuejs.org/)

---

---

## ✅ Steps to finish a feature

1. **Ensure you’re on the feature branch**

```bash
git switch feature/<feature-name>
git pull
```

### 2. Feature Development

**Ensure you're on the correct feature branch**:

```bash
git switch feature/<feature-name>
git pull
```

**Follow SchoolSync coding standards**:
- ❌ NO emojis in code, UI, or comments
- ✅ Use privilege groups: `hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')`
- ✅ Vue 3 `<script setup lang="ts">` syntax only
- ✅ Tailwind CSS with dark mode support
- ✅ Professional, clean UI design

**Before committing, run quality checks**:

```bash
# Format code
pnpm format

# Lint and fix issues
pnpm lint

# Type checking
pnpm type-check

# Build to ensure no errors
pnpm build
```

### 3. Preparing for PR

**Rebase onto latest `main`** (to keep history linear):

```bash
git fetch origin
git rebase origin/main
# resolve conflicts if needed
git rebase --continue
```

**Push with updated history**:

```bash
git push --force-with-lease
```

### 4. Pull Request Guidelines

**Open a Pull Request on GitHub**:
- From `feature/<feature-name>` → into `main`
- Use descriptive titles following [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat: add leave application system`
  - `fix: resolve attendance calculation issue`
  - `refactor: update privilege-based access control`

**PR Description should include**:
- Summary of changes
- Screenshots for UI changes
- Testing performed
- Confirmation of style guide compliance

### 5. Review & Merge Process

**Requirements for merge**:
- All CI/CD checks must pass
- Code review and approval required
- No emojis in code/UI verified
- Privilege groups used (not hardcoded roles)
- TypeScript compliance confirmed
- Dark mode support verified

**Merge strategy**: Use **Squash and merge** to maintain clean history

### 6. Release Process

After merging into `main`:

```bash
git switch main
git pull

# Deploy to Firebase (if authorized)
pnpm fire

# Tag the release
git tag -a vX.Y.Z -m "Release: <feature description>"
git push origin vX.Y.Z
```

**Follow Semantic Versioning**:
- `MAJOR` (1.0.0) = Breaking changes to API or major architecture changes
- `MINOR` (0.1.0) = New features (leave application, new attendance features)
- `PATCH` (0.0.1) = Bug fixes and minor improvements

### 7. Cleanup

**Delete the feature branch**:

```bash
git branch -d feature/<feature-name>
git push origin --delete feature/<feature-name>
```

---

## 📌 What you’ll have after this

* `main` = always stable, production-ready
* Tags = clear release points (`v1.2.0`, `v1.3.0`, etc.)
* Clean history (linear, no unnecessary merges)
* Old feature branches removed (keeps repo tidy)

---

## 🧾 SchoolSync-Specific Examples

### Commit Messages
Use [Conventional Commits](https://www.conventionalcommits.org/) with SchoolSync context:

```
feat: implement leave application workflow
fix: resolve attendance time calculation edge case
refactor: migrate hardcoded roles to privilege groups
chore: update Firebase dependencies
docs: update API documentation for attendance endpoints
```

### Common Development Patterns

**Privilege-based access control**:
```typescript
// ✅ Correct
import { hasPrivilege } from '@/utils/roleHelpers'
if (hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')) { /* ... */ }

// ❌ Wrong
if (['admin', 'principal'].includes(userRole)) { /* ... */ }
```

**Vue 3 component structure**:
```vue
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import type { Staff } from '@/types'

// Component logic here
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <!-- Professional UI without emojis -->
  </div>
</template>
```

**Data loading pattern**:
```typescript
const dataStore = useDataStore()
await dataStore.loadAttendance(userId, startDate, endDate, forceRefresh)
```

## 🔍 Code Review Checklist

Before submitting PR, verify:
- [ ] No emojis in code, UI, or comments
- [ ] Privilege groups used instead of hardcoded roles
- [ ] TypeScript strict compliance (no `any` types)
- [ ] Dark mode support implemented
- [ ] Responsive design with Tailwind CSS
- [ ] Proper error handling
- [ ] Unused imports removed
- [ ] Professional, accessible UI
- [ ] Follows established SchoolSync patterns

---