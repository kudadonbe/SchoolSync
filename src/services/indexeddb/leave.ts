// src/services/indexeddb/leave.ts

import { getDB, STORE_KEYS } from './indexedDBInit'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'
import { api } from '@/services/api'

/**
 * IndexedDB-backed leave records caching helpers
 * Follows the same pattern as attendance.ts: IndexedDB → API fallback
 */

// Archive entry type for blocked leave records
interface ArchivedLeaveEntry {
  record: AppSheetLeaveRecord
  reason: string
  blockedBy: string
  blockedOn: string
  isPermanent: boolean
}

async function saveLeaveRecordToIDB(record: AppSheetLeaveRecord, storeKey: string) {
  const db = await getDB()
  const tx = db.transaction(storeKey, 'readwrite')
  const store = tx.store
  await store.put(record)
  await tx.done
}

async function saveArchivedRecordToIDB(archivedEntry: ArchivedLeaveEntry) {
  const db = await getDB()
  const tx = db.transaction(STORE_KEYS.archivedLeaveRecords, 'readwrite')
  const store = tx.store
  await store.put(archivedEntry)
  await tx.done
}

export const leaveRecordsCache = {
  /**
   * Get staged leave records with IndexedDB → Firebase fallback
   */
  async getStagedLeaveRecords(
    userId?: string,
    startDate?: string,
    endDate?: string,
    force = false,
  ): Promise<AppSheetLeaveRecord[]> {
    const db = await getDB()

    if (!force) {
      try {
        const store = db.transaction(STORE_KEYS.stagedLeaveRecords).store
        let cached: AppSheetLeaveRecord[] = []

        if (userId) {
          // Search by StaffName or RequestedBy indices
          const staffIndex = store.index('StaffName')
          const requestedByIndex = store.index('RequestedBy')

          const [byStaff, byRequestedBy] = await Promise.all([
            staffIndex.getAll(userId),
            requestedByIndex.getAll(userId)
          ])

          // Combine and deduplicate by RequestId
          const combined = [...byStaff, ...byRequestedBy]
          const unique = combined.reduce((acc, record) => {
            if (!acc.find((r: AppSheetLeaveRecord) => r.RequestId === record.RequestId)) {
              acc.push(record)
            }
            return acc
          }, [] as AppSheetLeaveRecord[])

          cached = unique
        } else {
          // Get all staged records
          cached = await store.getAll()
        }

        // Apply date filters
        if (startDate || endDate) {
          cached = cached.filter(record => {
            if (!record.StartDate) return false
            const recordDate = record.StartDate.split('T')[0] // Get YYYY-MM-DD part
            return (
              (!startDate || recordDate >= startDate) &&
              (!endDate || recordDate <= endDate)
            )
          })
        }

        if (cached.length > 0) {
          console.log(`[IndexedDB] Staged records → ${cached.length} entries`)
          return cached
        }
      } catch (error) {
        console.warn('[IndexedDB] Failed to fetch staged records:', error)
      }
    }

    // No IndexedDB data or force refresh - return empty array for staged records
    // (staged records are typically only created locally)
    console.log('[IndexedDB] No staged records found (expected for fresh loads)')
    return []
  },

  /**
   * Get synced leave records with IndexedDB → Firebase fallback
   */
  async getSyncedLeaveRecords(
    userId?: string,
    startDate?: string,
    endDate?: string,
    force = false,
  ): Promise<AppSheetLeaveRecord[]> {
    const db = await getDB()

    if (!force) {
      try {
        const store = db.transaction(STORE_KEYS.syncedLeaveRecords).store
        let cached: AppSheetLeaveRecord[] = []

        if (userId) {
          // Search by StaffName or RequestedBy indices
          const staffIndex = store.index('StaffName')
          const requestedByIndex = store.index('RequestedBy')

          const [byStaff, byRequestedBy] = await Promise.all([
            staffIndex.getAll(userId),
            requestedByIndex.getAll(userId)
          ])

          // Combine and deduplicate by RequestId
          const combined = [...byStaff, ...byRequestedBy]
          const unique = combined.reduce((acc, record) => {
            if (!acc.find((r: AppSheetLeaveRecord) => r.RequestId === record.RequestId)) {
              acc.push(record)
            }
            return acc
          }, [] as AppSheetLeaveRecord[])

          cached = unique
        } else {
          // Get all synced records
          cached = await store.getAll()
        }

        // Apply date filters
        if (startDate || endDate) {
          cached = cached.filter(record => {
            if (!record.StartDate) return false
            const recordDate = record.StartDate.split('T')[0] // Get YYYY-MM-DD part
            return (
              (!startDate || recordDate >= startDate) &&
              (!endDate || recordDate <= endDate)
            )
          })
        }

        if (cached.length > 0) {
          console.log(`[IndexedDB] Synced records → ${cached.length} entries`)
          return cached
        }
      } catch (error) {
        console.warn('[IndexedDB] Failed to fetch synced records:', error)
      }
    }

    // Fallback to Firebase API
    let recordsFromApi: AppSheetLeaveRecord[] = []
    try {
      recordsFromApi = await api.leave.getLeaveRecords(userId, startDate, endDate)
      console.log(`[API] Synced records → ${recordsFromApi.length} entries`)
    } catch (error) {
      console.error('[API] Failed to fetch synced records:', error)
      return [] // Return empty array if API also fails
    }

    // Cache the API results in IndexedDB
    try {
      const tx = db.transaction(STORE_KEYS.syncedLeaveRecords, 'readwrite')
      const store = tx.objectStore(STORE_KEYS.syncedLeaveRecords)

      for (const record of recordsFromApi) {
        if (!record.RequestId) {
          console.warn('[IndexedDB] Skipping record without RequestId:', record)
          continue
        }
        await store.put(record)
      }

      await tx.done
      console.log(`[IndexedDB] Cached ${recordsFromApi.length} synced records`)
    } catch (error) {
      console.warn('[IndexedDB] Failed to cache synced records:', error)
    }

    return recordsFromApi
  },

  /**
   * Get archived leave records with IndexedDB → Firebase fallback
   */
  async getArchivedLeaveRecords(force = false): Promise<ArchivedLeaveEntry[]> {
    const db = await getDB()

    if (!force) {
      try {
        const store = db.transaction(STORE_KEYS.archivedLeaveRecords).store
        const cached = await store.getAll()

        if (cached.length > 0) {
          console.log(`[IndexedDB] Archived records → ${cached.length} entries`)
          return cached
        }
      } catch (error) {
        console.warn('[IndexedDB] Failed to fetch archived records:', error)
      }
    }

    // For archived records, we might not have a Firebase API endpoint yet
    // Return empty array for now
    console.log('[IndexedDB] No archived records found (expected for fresh loads)')
    return []
  },

  /**
   * Save staged leave record to IndexedDB
   */
  async saveStagedRecord(record: AppSheetLeaveRecord): Promise<void> {
    await saveLeaveRecordToIDB(record, STORE_KEYS.stagedLeaveRecords)
    console.log(`[IndexedDB] Staged record saved: ${record.RequestId}`)
  },

  /**
   * Save synced leave record to IndexedDB
   */
  async saveSyncedRecord(record: AppSheetLeaveRecord): Promise<void> {
    await saveLeaveRecordToIDB(record, STORE_KEYS.syncedLeaveRecords)
    console.log(`[IndexedDB] Synced record saved: ${record.RequestId}`)
  },

  /**
   * Save multiple synced records to IndexedDB
   */
  async saveSyncedRecords(records: AppSheetLeaveRecord[]): Promise<void> {
    const db = await getDB()
    const tx = db.transaction(STORE_KEYS.syncedLeaveRecords, 'readwrite')
    const store = tx.store

    for (const record of records) {
      if (!record.RequestId) {
        console.warn('[IndexedDB] Skipping record without RequestId:', record)
        continue
      }
      await store.put(record)
    }

    await tx.done
    console.log(`[IndexedDB] Bulk saved ${records.length} synced records`)
  },

  /**
   * Save archived leave record to IndexedDB
   */
  async saveArchivedRecord(archivedEntry: ArchivedLeaveEntry): Promise<void> {
    await saveArchivedRecordToIDB(archivedEntry)
    console.log(`[IndexedDB] Archived record saved: ${archivedEntry.record.RequestId}`)
  },

  /**
   * Update synced leave record in IndexedDB
   */
  async updateSyncedRecord(record: AppSheetLeaveRecord): Promise<void> {
    if (!record.RequestId) {
      throw new Error('Cannot update record without RequestId')
    }
    await saveLeaveRecordToIDB(record, STORE_KEYS.syncedLeaveRecords)
    console.log(`[IndexedDB] Synced record updated: ${record.RequestId}`)
  },

  /**
   * Move record between stores (e.g., staged to synced)
   */
  async moveRecord(
    requestId: string,
    fromStore: string,
    toStore: string,
    updatedRecord?: Partial<AppSheetLeaveRecord>
  ): Promise<AppSheetLeaveRecord | null> {
    const db = await getDB()

    // Get the record from source store
    const sourceTransaction = db.transaction(fromStore, 'readonly')
    const sourceStore = sourceTransaction.store
    const record = await sourceStore.get(requestId)

    if (!record) {
      console.warn(`[IndexedDB] Record not found for move: ${requestId}`)
      return null
    }

    // Apply updates if provided
    const finalRecord = updatedRecord ? { ...record, ...updatedRecord } : record

    // Start transaction for both stores
    const moveTransaction = db.transaction([fromStore, toStore], 'readwrite')

    // Remove from source
    const sourceStoreWrite = moveTransaction.objectStore(fromStore)
    await sourceStoreWrite.delete(requestId)

    // Add to destination
    const targetStore = moveTransaction.objectStore(toStore)
    await targetStore.put(finalRecord)

    await moveTransaction.done

    console.log(`[IndexedDB] Moved record ${requestId}: ${fromStore} → ${toStore}`)
    return finalRecord
  },

  /**
   * Delete record from specific store
   */
  async deleteRecord(requestId: string, storeKey: string): Promise<boolean> {
    try {
      const db = await getDB()
      const tx = db.transaction(storeKey, 'readwrite')
      const store = tx.store
      await store.delete(requestId)
      await tx.done

      console.log(`[IndexedDB] Deleted record ${requestId} from ${storeKey}`)
      return true
    } catch (error) {
      console.error(`[IndexedDB] Failed to delete record ${requestId}:`, error)
      return false
    }
  },

  /**
   * Clear all leave records from IndexedDB (for testing or reset)
   */
  async clearAllLeaveRecords(): Promise<void> {
    const db = await getDB()
    const storeKeys = [
      STORE_KEYS.stagedLeaveRecords,
      STORE_KEYS.syncedLeaveRecords,
      STORE_KEYS.archivedLeaveRecords
    ]

    const tx = db.transaction(storeKeys, 'readwrite')

    for (const storeKey of storeKeys) {
      const store = tx.objectStore(storeKey)
      await store.clear()
    }

    await tx.done
    console.log('[IndexedDB] All leave records cleared')
  }
}
