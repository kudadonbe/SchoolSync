// src/stores/index.ts

// ===============================
// 🏗️  STORE ARCHITECTURE GUIDE
// ===============================
//
// 📋 MIGRATION TO NEW API STRUCTURE
// We are transitioning from legacy Firebase services to a modular API structure.
// When creating or updating stores, follow these guidelines:
//
// ✅ NEW STORES (Recommended Pattern):
// Use: import firebaseApi from '@/services/api/firebase'
// Call: await firebaseApi.[domain].[method]()
//
// 🔄 LEGACY STORES (Being Migrated):
// Avoid: import { someFunction } from '@/services/firebaseServices'
// Replace with: firebaseApi.[domain].[method]()
//
// 📁 AVAILABLE API MODULES:
// • firebaseApi.leave     - ✅ Fully migrated (see: leaveRecords.ts)
// • firebaseApi.attendance - 🔄 Partially available
// • firebaseApi.staff     - ❌ Not yet created (coming soon)
// • firebaseApi.user      - ❌ Not yet created (coming soon)
//
// 🛠️ STORE CREATION CHECKLIST:
// 1. Import: firebaseApi from '@/services/api/firebase'
// 2. Create corresponding API interface in '@/types/api.ts'
// 3. Implement API module in '@/services/api/firebase/[domain].ts'
// 4. Add domain to main API index
// 5. Use TypeScript interfaces for type safety
// 6. Follow IndexedDB → Firebase fallback pattern for offline support
//
// 📖 Documentation:
// See: docs/firebase-migration-plan.md for complete migration guide
//
// ===============================

export * from './data/attendance'
export * from './data/leaveRecords'  // ✅ Migrated to new API structure
// export * from './data/corrections'  // 🔄 TODO: Create attendance corrections store
// export * from './data/staff'        // 🔄 TODO: Migrate staff management store
// export * from './data/users'        // 🔄 TODO: Create user management store
// Add other stores here as needed
