# 🏫 SchoolSync

A modern school management system built with Vue 3, TypeScript, and Firebase. SchoolSync provides comprehensive staff attendance tracking, HR management, and administrative functions with a privilege-based access control system and offline-first architecture.

## ✨ Features

- 📊 **Staff Attendance Management** - Real-time attendance tracking with offline support
- 👥 **HR Management** - Staff information, leave applications, and policy management  
- 🔐 **Privilege-Based Access Control** - Granular permissions system (not role-based)
- 📱 **Offline-First Architecture** - Works seamlessly without internet connection
- 🔄 **Real-time Sync** - Automatic data synchronization with Firebase
- 🎨 **Responsive Design** - Mobile-first design with dark mode support
- 🛠️ **Development Tools** - Built-in debugging and testing utilities

## 🛠️ Tech Stack

- 🖥️ **Frontend**: Vue 3 (Composition API) + TypeScript
- 🎨 **Styling**: Tailwind CSS with dark mode support
- ☁️ **Backend**: Firebase (Firestore + Authentication)
- 🗄️ **State Management**: Pinia stores
- 💾 **Local Storage**: IndexedDB for offline functionality
- ⚡ **Build Tool**: Vite
- 🚀 **Deployment**: Firebase Hosting

## 🏗️ Architecture

```
Firebase → IndexedDB → Pinia Stores → Vue Components
```

1. 🔥 **Firebase Services** - Server-side data operations and authentication
2. 💾 **IndexedDB Layer** - Offline-first local storage with smart caching
3. 🔄 **Data Providers** - Merge and sync Firebase + IndexedDB data
4. 🗃️ **Pinia Stores** - Reactive state management across the app
5. 🎨 **Vue Components** - UI components consuming store data

## 📋 Prerequisites

- 📦 Node.js 18+ and pnpm
- 🔥 Firebase CLI (`npm install -g firebase-tools`)
- ☁️ Firebase project with Firestore and Authentication enabled

## 🚀 Quick Start

1. **Clone and install dependencies**
```bash
git clone <repository-url>
cd SchoolSync
pnpm install
```

2. **Firebase Setup**
```bash
# Login to Firebase
firebase login

# Initialize Firebase (if not already done)
firebase init

# Configure your Firebase project settings in src/firebase.ts
```

3. **Environment Setup**
Create a `.env.local` file with your Firebase configuration:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
# ... other Firebase config
```

## ⚡ Development Commands

### Essential Commands
```bash
# Start development server with hot reload
pnpm dev

# Build and deploy to Firebase in one command
pnpm fire

# Type checking (uses vue-tsc)
pnpm type-check

# Format code with Prettier
pnpm format

# Lint with ESLint (auto-fix)
pnpm lint
```

### Build Commands
```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Firebase Commands
```bash
# Deploy to Firebase Hosting
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy Firestore rules/indexes
firebase deploy --only firestore
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── hr/             # HR-specific components (attendance, leaves)
│   ├── shared/         # Cross-feature shared components
│   └── ...
├── views/              # Route-level components
│   ├── admin/          # Admin-only views (requires privileges)
│   └── public/         # Public-facing views
├── stores/             # Pinia stores for state management
├── services/           # Data services and API integrations
│   ├── dataProviders/  # Data layer abstraction
│   └── indexeddb/      # Offline storage services
├── composables/        # Vue 3 composable functions
├── utils/              # Utility functions and helpers
├── types/              # TypeScript type definitions
└── tools/              # Developer tools (requires DEVELOPMENT_ACCESS)
```

## 🔐 Access Control System

SchoolSync uses **privilege-based access control** (not roles). Access is controlled through privilege groups defined in `src/utils/roleHelpers.ts`.

### 🎯 Privilege Groups
- 📊 `ATTENDANCE_MANAGEMENT` - Attendance tracking and corrections
- 👥 `STAFF_MANAGEMENT` - Staff information and HR functions  
- 🛠️ `DEVELOPMENT_ACCESS` - Developer tools and debugging features
- 👑 `ADMIN_ACCESS` - Administrative functions

### Usage Example
```typescript
import { hasPrivilege } from '@/utils/roleHelpers'

// ✅ Correct - Use privilege groups
if (hasPrivilege(userRole, 'ATTENDANCE_MANAGEMENT')) {
  // Show attendance features
}

// ❌ Wrong - Don't hardcode role arrays
if (['admin', 'principal'].includes(userRole)) {
  // This pattern is not used
}
```

## 📖 Development Guidelines

### 🖥️ Vue 3 Patterns
- Always use `<script setup lang="ts">` (Composition API)
- TypeScript required for all new components
- Use composables for reusable logic

### 🎨 Styling Standards
- **Tailwind CSS only** - No custom CSS files
- **Dark mode required** for all components  
- **Green color scheme**: `green-600`, `green-700`, `green-800`
- **Professional UI only** - No emojis or decorative elements in code/UI

### 📥 Import Order (Auto-enforced by ESLint)
1. Vue imports (`vue`, `vue-router`)
2. Third-party libraries (`pinia`, etc.)
3. Internal utilities and composables
4. Type imports
5. Components

### ✅ Code Quality
- TypeScript strict mode (no `any` types)
- ESLint with auto-fix enabled
- Prettier formatting enforced
- Remove unused imports before committing

## 🛠️ Development Tools

Access developer tools at `/tools` (requires `DEVELOPMENT_ACCESS` privilege):

- 📊 **Attendance Preview** - Test attendance components
- 🎨 **UI Component Showcase** - View all UI components
- 🔧 **Data Management** - Debug data synchronization
- ⚡ **Performance Monitoring** - App performance metrics

## 🔄 Data Flow

### 📊 Attendance Data
```typescript
// Load attendance with caching
const dataStore = useDataStore()
await dataStore.loadAttendance(userId, startDate, endDate, forceRefresh)

// Data flows: Firebase → IndexedDB → Store → Component
```

### 🔐 Authentication
```typescript
// Login with activity logging
const authStore = useAuthStore()
await authStore.loginWithGoogle() // Firebase Auth + Firestore sync
```

## 📱 Offline Support

SchoolSync works offline through IndexedDB caching:
- 💾 Attendance data cached locally
- 🔄 Smart merge strategies prevent data loss
- 📡 Automatic sync when connection restored
- ⚡ Optimistic updates for better UX

## 🤝 Contributing

1. 📖 Read `PROJECT_STYLE_GUIDE.md` for detailed coding standards
2. 🤖 Check `.ai-instructions` for AI-specific development guidelines
3. 🔐 Use privilege groups, not hardcoded role arrays
4. ✅ Ensure TypeScript strict compliance
5. 📱 Test offline functionality
6. 🌙 Maintain dark mode compatibility

## 🚀 Deployment

### 🔥 Firebase Hosting
```bash
# Build and deploy in one command
pnpm fire

# Or step by step
pnpm build
firebase deploy --only hosting
```

### 🌍 Environment Variables
Production deployment requires proper Firebase configuration in environment variables or Firebase hosting configuration.

## 📄 License

[Add your license information here]

## 💬 Support

For development questions, refer to:
- 📖 `PROJECT_STYLE_GUIDE.md` - Detailed coding standards
- 🤖 `.github/copilot-instructions.md` - AI development guidelines
- 🔥 Firebase documentation for backend integration
