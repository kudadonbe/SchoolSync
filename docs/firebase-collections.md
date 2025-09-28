# Firebase Collections Structure

## Leave Records Collection

### Collection: `leaveRecords`

This collection stores all synchronized leave records from the MOE AppSheet system.

#### Document Structure

```typescript
interface LeaveRecordDocument {
  // Original AppSheet data
  RequestId: string              // Primary identifier from AppSheet
  IdNumber: string              // Staff ID/passport number
  StaffName: string             // Full staff name
  Designation: string           // Job title/position
  StaffDomain: string          // Staff domain/department
  Session: string              // Academic session/year
  LeaveType: string            // Type of leave (Annual, Sick, etc.)
  Status: string               // Complete, Pending, Reject
  RequestedBy: string          // Email of requestor
  RequestedOn?: string         // ISO date string of request
  ImmediateSupervisor: string  // Supervisor name
  ApprovedBy?: string          // Approver name
  ApprovedOn?: string          // ISO date string of approval
  CompletedBy?: string         // Completion handler
  CompletedOn?: string         // ISO date string of completion
  StartDate: string            // Leave start date (DD/MM/YYYY)
  EndDate: string              // Leave end date (DD/MM/YYYY)
  DurationDays?: number        // Number of leave days
  Reason?: string              // Leave reason/description
  
  // Firebase-specific metadata
  createdAt: Timestamp         // When record was added to Firebase
  updatedAt: Timestamp         // Last update timestamp
  syncedAt: Timestamp          // When synced from AppSheet
  source: 'moe_appsheet'       // Data source identifier
  
  // Optional tracking fields
  firebaseId?: string          // Firebase document ID (for reference)
  lastModified?: string        // Original AppSheet modification date
}
```

#### Indexes Required

To optimize queries, the following indexes should be created in Firebase Console:

1. **Staff Name Index** (for staff-specific queries):
   - `StaffName` (Ascending)
   - `createdAt` (Descending)

2. **Date Range Index** (for date filtering):
   - `StartDate` (Ascending)
   - `EndDate` (Ascending)
   - `createdAt` (Descending)

3. **Status Index** (for filtering by approval status):
   - `Status` (Ascending)
   - `createdAt` (Descending)

4. **Request Date Index** (for chronological sorting):
   - `RequestedOn` (Ascending)
   - `createdAt` (Descending)

#### Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Leave Records - Admin and HR access
    match /leaveRecords/{recordId} {
      allow read: if request.auth != null 
        && (resource.data.RequestedBy == request.auth.token.email
            || hasRole(['administrator', 'hr', 'leading_teacher', 'principal']));
      
      allow write: if request.auth != null 
        && hasRole(['administrator', 'hr', 'leading_teacher', 'principal']);
    }
    
    function hasRole(roles) {
      return request.auth.token.role in roles;
    }
  }
}
```

#### Query Patterns

Common query patterns used by the application:

1. **Load all synced records**:
   ```typescript
   collection(db, 'leaveRecords')
     .orderBy('createdAt', 'desc')
   ```

2. **Filter by staff member**:
   ```typescript
   collection(db, 'leaveRecords')
     .where('StaffName', '==', staffName)
     .orderBy('createdAt', 'desc')
   ```

3. **Filter by date range**:
   ```typescript
   collection(db, 'leaveRecords')
     .where('StartDate', '>=', startDate)
     .where('EndDate', '<=', endDate)
     .orderBy('StartDate', 'asc')
   ```

4. **Filter by status**:
   ```typescript
   collection(db, 'leaveRecords')
     .where('Status', '==', 'Complete')
     .orderBy('createdAt', 'desc')
   ```

#### Data Flow

1. **Upload Phase**: Records uploaded via CSV are staged locally
2. **Auto-Stage Phase**: Records are automatically moved to staging after deduplication
3. **Sync Phase**: Records are submitted to this Firebase collection via `submitLeaveRecord()`
4. **History Phase**: Records are loaded from this collection for leave history viewing

#### Backup Strategy

- **Primary Storage**: Firebase Firestore
- **Secondary Cache**: localStorage (temporary fallback)
- **Tertiary Cache**: IndexedDB (planned future enhancement)

#### Performance Considerations

- Records are paginated in the UI (20 per page)
- Queries include date range filters to limit result sets
- Composite indexes optimize multi-field queries
- Firebase offline persistence enabled for better UX
