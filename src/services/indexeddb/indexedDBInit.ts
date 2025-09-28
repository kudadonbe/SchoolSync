// src/services/indexeddb/indexedDBInit.ts
import { openDB } from 'idb'

export const DB_NAME = 'SchoolSyncIndexedDB'
export const DB_VERSION = 2

export const STORE_KEYS = {
  attendanceLogs: 'attendanceLogs',
  attendanceCorrections: 'attendanceCorrections',
  attendanceSummaries: 'attendanceSummaries',
  staffList: 'staffList',
  dutyRosters: 'dutyRosters',
  attendancePolicies: 'attendancePolicies',
  users: 'users',
  viewTimestamps: 'viewTimestamps',
  // Leave records stores
  stagedLeaveRecords: 'stagedLeaveRecords',
  syncedLeaveRecords: 'syncedLeaveRecords',
  archivedLeaveRecords: 'archivedLeaveRecords',
}

export function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Logs: each log = 1 document, key = id
      if (!db.objectStoreNames.contains(STORE_KEYS.attendanceLogs)) {
        const store = db.createObjectStore(STORE_KEYS.attendanceLogs, { keyPath: 'id' })
        store.createIndex('user_id', 'user_id')
        store.createIndex('date', 'date')
        store.createIndex('time', 'time')
        store.createIndex('status', 'status')
        store.createIndex('user_date', ['user_id', 'date'])
      }

      // Corrections: key = id
      if (!db.objectStoreNames.contains(STORE_KEYS.attendanceCorrections)) {
        const store = db.createObjectStore(STORE_KEYS.attendanceCorrections, { keyPath: 'id' })
        store.createIndex('staffId', 'staffId')
        store.createIndex('date', 'date')
        store.createIndex('staffId_date', ['staffId', 'date'])
      }

      // Staff: key = user_id (from Firestore doc.id)
      if (!db.objectStoreNames.contains(STORE_KEYS.staffList)) {
        const store = db.createObjectStore(STORE_KEYS.staffList, { keyPath: 'user_id' })
        store.createIndex('user_id', 'user_id')
      }

      // Users: key = uid
      if (!db.objectStoreNames.contains(STORE_KEYS.users)) {
        db.createObjectStore(STORE_KEYS.users, { keyPath: 'uid' })
      }

      // All other flat data stores (e.g. summary blobs, timestamps)
      const flatStores = [
        STORE_KEYS.attendanceSummaries,
        STORE_KEYS.dutyRosters,
        STORE_KEYS.attendancePolicies,
        STORE_KEYS.viewTimestamps,
      ]
      flatStores.forEach((store) => {
        if (!db.objectStoreNames.contains(store)) {
          db.createObjectStore(store)
        }
      })

      // Leave Records Stores
      // Staged Leave Records: key = RequestId
      if (!db.objectStoreNames.contains(STORE_KEYS.stagedLeaveRecords)) {
        const store = db.createObjectStore(STORE_KEYS.stagedLeaveRecords, { keyPath: 'RequestId' })
        store.createIndex('StaffName', 'StaffName')
        store.createIndex('RequestedBy', 'RequestedBy')
        store.createIndex('LeaveType', 'LeaveType')
        store.createIndex('Status', 'Status')
        store.createIndex('RequestedOn', 'RequestedOn')
        store.createIndex('StartDate', 'StartDate')
        store.createIndex('staff_date', ['StaffName', 'StartDate'])
      }

      // Synced Leave Records: key = RequestId
      if (!db.objectStoreNames.contains(STORE_KEYS.syncedLeaveRecords)) {
        const store = db.createObjectStore(STORE_KEYS.syncedLeaveRecords, { keyPath: 'RequestId' })
        store.createIndex('StaffName', 'StaffName')
        store.createIndex('RequestedBy', 'RequestedBy')
        store.createIndex('LeaveType', 'LeaveType')
        store.createIndex('Status', 'Status')
        store.createIndex('RequestedOn', 'RequestedOn')
        store.createIndex('StartDate', 'StartDate')
        store.createIndex('staff_date', ['StaffName', 'StartDate'])
        store.createIndex('staff_status', ['StaffName', 'Status'])
      }

      // Archived Leave Records: key = RequestId (from embedded record)
      if (!db.objectStoreNames.contains(STORE_KEYS.archivedLeaveRecords)) {
        const store = db.createObjectStore(STORE_KEYS.archivedLeaveRecords, { keyPath: 'record.RequestId' })
        store.createIndex('staffName', 'record.StaffName')
        store.createIndex('blockedBy', 'blockedBy')
        store.createIndex('blockedOn', 'blockedOn')
        store.createIndex('reason', 'reason')
        store.createIndex('isPermanent', 'isPermanent')
      }
    },
  })
}
