# Firebase Services Migration Plan

## Overview
We are migrating from the legacy `firebaseServices.ts` monolithic approach to a modular API structure organized by domain.

## Migration Status

### ✅ Completed Migrations

#### Leave Management
- **Status**: ✅ **COMPLETED**
- **Old**: `src/services/firebaseServices.ts` (leave functions)
- **New**: `src/services/api/firebase/leave.ts`
- **Store**: `src/stores/data/leaveRecords.ts` → Updated to use `firebaseApi.leave`
- **Interface**: `LeaveAPI` defined in `src/types/api.ts`

### 🔄 Pending Migrations

#### 1. Attendance Management
- **Status**: 🔄 **IN PROGRESS**
- **Current**: `src/services/firebaseServices.ts` (attendance functions)
- **Target**: `src/services/api/firebase/attendance.ts` (partially exists)
- **Interface**: `AttendanceAPI` (already defined in `src/types/api.ts`)
- **Files to Update**:
  - `src/services/dataProviders/attendanceLogsProvider.ts`
  - `src/services/dataProviders/attendanceCorrectionsProvider.ts`

#### 2. Staff Management
- **Status**: 🔄 **PENDING**
- **Current**: `src/services/firebaseServices.ts` (staff functions)
- **Target**: `src/services/api/firebase/staff.ts` (needs creation)
- **Interface**: `StaffAPI` (partially defined in `src/types/api.ts`)
- **Files to Update**:
  - `src/services/dataProviders/staffListProvider.ts`
  - `src/stores/dataStore.ts` (staff-related functions)

#### 3. User Management
- **Status**: 🔄 **PENDING**
- **Current**: `src/services/firebaseServices.ts` (user functions)
- **Target**: `src/services/api/firebase/user.ts` (needs creation)
- **Interface**: Need to define `UserAPI` in `src/types/api.ts`
- **Files to Update**:
  - `src/stores/dataStore.ts` (`fetchUsers` import)

## Migration Guidelines

### 1. Creating New API Modules
```typescript
// src/services/api/firebase/[domain].ts
import { collection, query, where, getDocs, /* ... */ } from 'firebase/firestore'
import { db } from '@/firebase'
import type { [Domain]API } from '@/types/api'

export const [domain]: [Domain]API = {
  // Implement interface methods
}
```

### 2. Updating Type Definitions
```typescript
// src/types/api.ts
export interface [Domain]API {
  // Define method signatures
}

// Update BackendAPI interface
export interface BackendAPI {
  // Add new domain
  [domain]: [Domain]API
}
```

### 3. Updating Main API Index
```typescript
// src/services/api/firebase/index.ts
import { [domain] } from './[domain]'

const firebaseApi = {
  // Add new domain
  [domain],
}
```

### 4. Updating Stores/Providers
```typescript
// Replace old imports
import firebaseApi from '@/services/api/firebase'

// Use new API
await firebaseApi.[domain].[method]()
```

## Benefits of Migration

### ✅ **Modular Organization**
- Domain-separated concerns
- Easier to maintain and test
- Better code organization

### ✅ **Type Safety** 
- Proper TypeScript interfaces
- Compile-time error checking
- Better IDE support

### ✅ **Consistent Patterns**
- Standardized error handling
- Consistent method signatures
- Uniform API structure

### ✅ **Scalability**
- Easy to add new domains
- Independent module development
- Better team collaboration

## Next Steps

1. **Migrate Attendance Module**
   - Move remaining functions from `firebaseServices.ts`
   - Update data providers to use new API
   - Test attendance corrections workflow

2. **Create Staff Management Module**
   - Extract staff functions to new module
   - Update staff list provider
   - Test staff CRUD operations

3. **Create User Management Module**
   - Extract user functions to new module
   - Update dataStore imports
   - Test user management operations

4. **Cleanup Legacy Code**
   - Remove functions from old `firebaseServices.ts`
   - Update all remaining imports
   - Remove deprecated comments

## Files with Migration Comments

The following files have been marked with migration comments:

- ✅ `src/services/firebaseServices.ts` - Main legacy file with section headers
- ✅ `src/stores/dataStore.ts` - Import comment for user functions  
- ✅ `src/services/dataProviders/staffListProvider.ts` - Staff migration note
- ✅ `src/services/dataProviders/attendanceLogsProvider.ts` - Attendance migration note
- ✅ `src/services/dataProviders/attendanceCorrectionsProvider.ts` - Corrections migration note

Look for comments marked with 🔄 to identify files needing migration updates.