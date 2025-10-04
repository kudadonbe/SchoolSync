# SchoolSync Backup System Strategy

## Discussion Summary & Implementation Plan

*Generated from backup system optimization discussion*

---

## Current Situation Analysis

### Original Problem
- Downloaded backup file is too large (many lines, not data size)
- Contains excessive metadata 
- `staffAttendanceLogs` has many records with empty `staffId` (uploaded via iClock sync tool bug)
- Need Firebase upload-ready format for easy restoration
- Backup process consuming 45K Firebase reads (near 50K daily limit)

### Current Backup Structure
```typescript
// Current format in src/utils/databaseBackup.ts
export interface CollectionBackup {
  [collectionName: string]: Array<{
    id: string
    data: Record<string, unknown>
  }>
}

// Current file format uses JSON.stringify(data, null, 2) - lots of indentation
```

---

## Data Architecture Assessment

### SchoolSync Data Sources & Criticality

#### **Truly Irreplaceable Data (Firebase Only)**
- ✅ **`attendanceCorrectionLog`** - User-generated corrections, cannot be recreated
- ✅ **`user`** - User accounts, roles, auth (though auto-created on login + manual role assignment)

#### **Recoverable from External Sources**
- ⚠️ **`staffList`** - Available in office records (different format)
- ⚠️ **`staffAttendanceLogs`** - Available in iClock system (source of truth)
- ⚠️ **`leaveRecords`** - Available from MOE AppSheet as CSV uploads
- ⚠️ **`userActivityLogs`** - Operational data (less critical)

#### **Collections Defined**
```typescript
export const SCHOOLSYNC_COLLECTIONS = [
  'staffAttendanceLogs',      // iClock source of truth
  'attendanceCorrectionLog',  // Firebase only - CRITICAL
  'userActivityLogs',         // Operational logs
  'leaveRecords',            // MOE AppSheet CSV source
  'staffList',               // Office records available
  'user'                     // Auto-created + manual role assignment
] as const
```

---

## Proposed Solution Strategy

### 1. **Smart Collection-Aware Backup System**

#### **Format Strategy by Collection Size**
- **Large collections** (like `staffAttendanceLogs`) → Always encode with MessagePack/CBOR
- **Small collections** → Keep readable JSON
- **Mixed format support** for optimal balance
- **Size-based thresholds** for automatic decisions

#### **Industry Standards Approach**
- **Full DB backups** → Encoded/compressed (MessagePack, CBOR, or gzipped JSON)
- **Single collection exports** → Human-readable JSON for inspection/debugging
- **Multi-collection (but not full DB)** → Encoded if total size > threshold (e.g., 1MB)

#### **Collection Size Thresholds**
```typescript
const COLLECTION_SIZE_THRESHOLDS = {
  ALWAYS_ENCODE: ['staffAttendanceLogs', 'userActivityLogs'], // Known large collections
  SIZE_THRESHOLD: 100 * 1024, // 100KB - encode if larger
  DOCUMENT_COUNT_THRESHOLD: 1000 // 1000+ docs - encode
} as const
```

### 2. **Firebase Upload-Ready Format**

#### **Target Format for Firebase Import**
```json
{
  "staffAttendanceLogs": {
    "doc1": {...docData...},
    "doc2": {...docData...}
  },
  "staffList": {
    "doc3": {...docData...}
  }
}
```

#### **Smart Backup File Structure**
```typescript
interface SmartBackupFile {
  metadata: {
    version: '2.0.0'
    timestamp: string
    totalCollections: number
    totalDocuments: number
    format: 'mixed' | 'json' | 'messagepack'
    encodedCollections: string[]
    sizingStrategy: 'smart'
  }
  collections: {
    [collectionName]: {
      format: 'messagepack' | 'json'
      data: any // Binary data as base64 for MessagePack, or direct data for JSON
      originalCount: number
      compressed: boolean
    }
  }
}
```

### 3. **Data Cleaning Strategy**

#### **Post-Processing Approach** (Energy Efficient)
- Keep backup export unchanged (no filtering during backup to avoid delays)
- Create separate cleaning utility for downloaded backup files
- Clean during import process (optional flag)

#### **Cleaning Rules for `staffAttendanceLogs`**
```typescript
// Filter out records with invalid staffId
const isValidStaffId = (staffId: any) => {
  return staffId && 
    typeof staffId === 'string' && 
    staffId.trim().length > 0 &&
    staffId !== 'undefined' &&
    staffId !== 'null'
}
```

### 4. **Cost Optimization Strategy**

#### **Read Cost Analysis**
- **Current full backup**: 45K reads (near daily limit)
- **Critical collections only**: ~50-200 reads
- **Attendance corrections only**: ~10-50 reads

#### **Operational Schedule**
- **Friday backups** when school is closed (minimal DB activity)
- **No frequent scheduling needed** (attendance data in iClock, corrections are infrequent)
- **Manual collection selection** for specific needs
- **Automated schedule** only for critical corrections

---

## Implementation Plan

### Phase 1: Enhanced Backup Utils
1. **Add MessagePack/CBOR support** for large collections
2. **Implement smart format detection** based on collection size
3. **Create Firebase-ready export format** converter
4. **Add compressed JSON option** (remove indentation for 60-70% size reduction)

### Phase 2: UI Enhancements
1. **Collection selection interface** with read cost estimates
2. **Format options** (auto/manual selection)
3. **Clean backup preview** with invalid record detection
4. **Download options** (original vs Firebase-ready format)

### Phase 3: Import/Restore Enhancements
1. **Mixed format import support**
2. **Data cleaning during import** (optional staffId filtering)
3. **Batch import optimization** for large datasets
4. **Recovery validation** and reporting

---

## Recommended User Interface

```
📦 Database Backup

Manual Backup:
☐ attendanceCorrectionLog (Critical - 45 docs, ~45 reads)
☐ user (Recoverable - 12 docs, ~12 reads) 
☐ staffList (Recoverable - 25 docs, ~25 reads)
☐ leaveRecords (Recoverable - 156 docs, ~156 reads)
☐ staffAttendanceLogs (Recoverable - 44,892 docs, ~44,892 reads) ⚠️
☐ userActivityLogs (Cache - 234 docs, ~234 reads)

Estimated total: 238 reads
Format: ○ Auto (Smart) ○ JSON ○ MessagePack
[Download Selected Collections]

Scheduled Backup:
✅ Auto-backup corrections every Friday
Next backup: Oct 11, 2025
```

---

## Technical Implementation Notes

### Libraries Needed
```bash
# For MessagePack support
pnpm add @msgpack/msgpack

# For CBOR support (alternative)
pnpm add cbor-x
```

### Key Functions to Implement
1. `shouldEncodeCollection()` - Size-based encoding decision
2. `createSmartBackupFile()` - Mixed format backup creation
3. `convertToFirebaseFormat()` - Firebase import format converter
4. `importSmartBackup()` - Mixed format import handler
5. `cleanStaffAttendanceData()` - Data cleaning utility

### File Structure Enhancements
- Keep existing `databaseBackup.ts` for compatibility
- Add new smart backup functions
- Extend composable `useDataBackup` with new options
- Add cleaning utilities for post-processing

---

## Benefits Summary

### **Performance & Cost**
- **80%+ size reduction** for large collections (MessagePack)
- **90%+ read cost reduction** (focus on critical data)
- **Fast backups** (seconds instead of minutes)

### **Operational Efficiency**
- **Flexible collection selection** for specific needs
- **Smart defaults** for common use cases
- **Firebase upload-ready format** for easy restoration
- **Post-processing cleaning** for data quality

### **Industry Compliance**
- **Smart compression** aligns with database backup standards
- **Mixed format approach** balances efficiency and readability
- **Cost-aware operations** respect Firebase quotas
- **Data source awareness** focuses on irreplaceable data

---

## Next Steps

1. **Discuss implementation approach** - Which phase to start with?
2. **Choose encoding library** - MessagePack vs CBOR preference?
3. **UI design decisions** - Collection selection interface details
4. **Testing strategy** - How to validate backup/restore functionality?

---

*This document serves as the complete reference for implementing the enhanced SchoolSync backup system based on our optimization discussion.*