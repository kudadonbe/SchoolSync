// src/stores/data/leaveRecords.ts

import { defineStore } from 'pinia'
import { ref } from 'vue'

// Firebase services for leave records
import { api } from '@/services/api'
// IndexedDB service for leave records
import { leaveRecordsCache } from '@/services/indexeddb/leave'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'

import { formatDateLocal } from '@/utils'

/**
 * Pinia store for managing leave records state
 * Follows the modern architecture: IndexedDB → Firebase with smart caching
 */
export const useLeaveRecordsStore = defineStore(
  'leaveRecords',
  () => {
    // ===========================
    // State
    // ===========================
    const stagedRecords = ref<AppSheetLeaveRecord[]>([])
    const syncedRecords = ref<AppSheetLeaveRecord[]>([])
    const archivedRecords = ref<Array<{
      record: AppSheetLeaveRecord
      reason: string
      blockedBy: string
      blockedOn: string
      isPermanent: boolean
    }>>([])
    const loading = ref(false)
    const lastFetched = ref<Record<string, string>>({})

    // ===========================
    // Actions - Staged Records
    // ===========================

    /**
     * Load staged leave records with smart caching and granular refresh
     * @param userId Optional - filter by specific user
     * @param startDate Optional - start date filter (YYYY-MM-DD)
     * @param endDate Optional - end date filter (YYYY-MM-DD)
     * @param force Force refresh from Firebase
     */
    async function loadStagedLeaveRecords(
      userId?: string,
      startDate?: string,
      endDate?: string,
      force = false
    ) {
      loading.value = true
      try {
        const cacheKey = `staged_${userId || 'all'}_${startDate || 'any'}_${endDate || 'any'}`

        if (force) {
          console.log('Force refreshing staged records', { userId, startDate, endDate })
        }

        // Use IndexedDB cache with force option
        stagedRecords.value = await leaveRecordsCache.getStagedLeaveRecords(userId, startDate, endDate, force)

        // Update cache timestamp only if we got data
        if (stagedRecords.value.length > 0 || force) {
          lastFetched.value[cacheKey] = formatDateLocal(new Date())
        }

        console.log('Loaded staged records:', stagedRecords.value.length, { userId, startDate, endDate, force })
      } catch (err) {
        console.error('Failed to load staged records:', err)
        stagedRecords.value = []
      } finally {
        loading.value = false
      }
    }

    /**
     * Submit leave record to Firebase backend
     */
    async function submitLeaveToFirebase(record: AppSheetLeaveRecord): Promise<void> {
      try {
        // Submit to Firebase
        const firebaseId = await api.leave.submitLeaveRecord(record)

        // Add Firebase ID to record for tracking
        const updatedRecord = { ...record, firebaseId }

        // Update the synced records locally in IndexedDB
        await leaveRecordsCache.saveSyncedRecord(updatedRecord)

        // Update in-memory state
        const index = syncedRecords.value.findIndex(r => r.RequestId === record.RequestId)
        if (index !== -1) {
          syncedRecords.value[index] = updatedRecord
        } else {
          syncedRecords.value.push(updatedRecord)
        }

        console.log('Leave record submitted to Firebase:', record.RequestId, '-> Firebase ID:', firebaseId)
      } catch (err) {
        console.error('Failed to submit leave to Firebase:', err)
        throw err
      }
    }

    // ===========================
    // Actions - Synced Records
    // ===========================

    /**
     * Load synced leave records with IndexedDB → Firebase fallback
     * @param userId Optional - filter by specific user (email or staffId)
     * @param startDate Optional - start date filter (YYYY-MM-DD)
     * @param endDate Optional - end date filter (YYYY-MM-DD)
     * @param force Force refresh from Firebase (default: false)
     */
    async function loadSyncedLeaveRecords(
      userId?: string,
      startDate?: string,
      endDate?: string,
      force = false
    ) {
      loading.value = true
      try {
        // Create cache key for this specific request
        const cacheKey = `synced_${userId || 'all'}_${startDate || 'any'}_${endDate || 'any'}`

        if (force) {
          console.log('Force refreshing synced records from Firebase', { userId, startDate, endDate })
        }

        // Use IndexedDB cache with force option
        syncedRecords.value = await leaveRecordsCache.getSyncedLeaveRecords(userId, startDate, endDate, force)

        // Update cache timestamp only if we got data or forced refresh
        if (syncedRecords.value.length > 0 || force) {
          lastFetched.value[cacheKey] = formatDateLocal(new Date())
        }

        console.log('Loaded synced records:', syncedRecords.value.length, { userId, startDate, endDate, force })
      } catch (err) {
        console.error('Failed to load synced records:', err)
        syncedRecords.value = []
      } finally {
        loading.value = false
      }
    }

    // ===========================
    // Actions - Archived Records
    // ===========================

    /**
     * Load archived leave records with IndexedDB → Firebase fallback
     */
    async function loadArchivedLeaveRecords(force = false) {
      loading.value = true
      try {
        if (force) {
          console.log('Force refreshing archived records from Firebase')
        }

        // Use IndexedDB cache
        archivedRecords.value = await leaveRecordsCache.getArchivedLeaveRecords(force)

        // Update cache timestamp
        lastFetched.value['archivedRecords'] = formatDateLocal(new Date())

        console.log('Loaded archived records:', archivedRecords.value.length)
      } catch (err) {
        console.error('Failed to load archived records:', err)
        archivedRecords.value = []
      } finally {
        loading.value = false
      }
    }

    // ===========================
    // Actions - CRUD Operations
    // ===========================

    /**
     * Create/Stage a leave record
     */
    async function stageLeaveRecord(record: AppSheetLeaveRecord): Promise<void> {
      try {
        // Save to IndexedDB
        await leaveRecordsCache.saveStagedRecord(record)

        // Update in-memory state
        stagedRecords.value.push(record)

        console.log('Leave record staged:', record.RequestId)
      } catch (err) {
        console.error('Failed to stage leave record:', err)
        throw err
      }
    }

    /**
     * Archive a leave record
     */
    async function archiveLeaveRecord(
      record: AppSheetLeaveRecord,
      reason: string,
      blockedBy: string
    ): Promise<void> {
      try {
        const archivedEntry = {
          record,
          reason,
          blockedBy,
          blockedOn: new Date().toISOString(),
          isPermanent: false
        }

        // Save to IndexedDB
        await leaveRecordsCache.saveArchivedRecord(archivedEntry)

        // Update in-memory state
        archivedRecords.value.push(archivedEntry)

        console.log('Leave record archived:', record.RequestId)
      } catch (err) {
        console.error('Failed to archive leave record:', err)
        throw err
      }
    }

    // ===========================
    // Getters
    // ===========================

    /**
     * Update a synced record
     */
    async function updateSyncedRecord(record: AppSheetLeaveRecord) {
      try {
        const index = syncedRecords.value.findIndex(r => r.RequestId === record.RequestId)
        if (index !== -1) {
          syncedRecords.value[index] = { ...record }

          // Update in IndexedDB
          await leaveRecordsCache.updateSyncedRecord(record)

          // Update in Firebase if record has document ID
          const recordWithId = record as AppSheetLeaveRecord & { id?: string }
          if (recordWithId.id) {
            await api.leave.updateLeaveRecord(recordWithId.id, record)
          }

          console.log('Synced record updated:', record.RequestId)
        }
      } catch (err) {
        console.error('Failed to update synced record:', err)
        throw err
      }
    }

    /**
     * Delete a synced leave record (admin only)
     */
    async function deleteSyncedRecord(requestId: string): Promise<void> {
      try {
        // Find the record in memory
        const recordIndex = syncedRecords.value.findIndex(r => r.RequestId === requestId)
        if (recordIndex === -1) {
          throw new Error(`Synced record not found: ${requestId}`)
        }

        const record = syncedRecords.value[recordIndex]

        // Delete from Firebase using the document ID (stored in 'id' field)
        const recordWithId = record as AppSheetLeaveRecord & { id?: string }
        if (recordWithId.id) {
          console.log('Deleting from Firebase with document ID:', recordWithId.id)
          await api.leave.deleteLeaveRecord(recordWithId.id)
        } else {
          console.warn('Record does not have Firebase document ID, skipping Firebase deletion:', recordWithId)
        }

        // Delete from IndexedDB
        await leaveRecordsCache.deleteRecord(requestId, 'syncedLeaveRecords')

        // Remove from in-memory state
        syncedRecords.value.splice(recordIndex, 1)

        console.log('Synced record deleted:', requestId)
      } catch (err) {
        console.error('Failed to delete synced record:', err)
        throw err
      }
    }

    /**
     * Move a synced record back to staging
     */
    async function moveSyncedToStaged(requestId: string) {
      try {
        const recordIndex = syncedRecords.value.findIndex(r => r.RequestId === requestId)
        if (recordIndex === -1) {
          throw new Error(`Synced record not found: ${requestId}`)
        }

        // Use IndexedDB to move record between stores
        const movedRecord = await leaveRecordsCache.moveRecord(
          requestId,
          'syncedLeaveRecords',
          'stagedLeaveRecords'
        )

        if (movedRecord) {
          // Update in-memory state
          syncedRecords.value.splice(recordIndex, 1)
          stagedRecords.value.push(movedRecord)
        }

        console.log('Record moved from synced to staged:', requestId)
      } catch (err) {
        console.error('Failed to move synced record to staged:', err)
        throw err
      }
    }

    /**
     * Update an archived record's reason
     */
    async function updateArchivedReason(requestId: string, newReason: string) {
      try {
        const index = archivedRecords.value.findIndex(item => item.record.RequestId === requestId)
        if (index !== -1) {
          const updatedEntry = { ...archivedRecords.value[index], reason: newReason }
          archivedRecords.value[index] = updatedEntry

          // Update in IndexedDB
          await leaveRecordsCache.saveArchivedRecord(updatedEntry)

          console.log('Archived record reason updated:', requestId)
        }
      } catch (err) {
        console.error('Failed to update archived record reason:', err)
        throw err
      }
    }

    /**
     * Restore an archived record (move it back to staging)
     */
    async function restoreArchivedRecord(requestId: string) {
      try {
        const archiveIndex = archivedRecords.value.findIndex(item => item.record.RequestId === requestId)
        if (archiveIndex === -1) {
          throw new Error(`Archived record not found: ${requestId}`)
        }

        const archivedItem = archivedRecords.value[archiveIndex]

        // Delete from archived records in IndexedDB
        await leaveRecordsCache.deleteRecord(requestId, 'archivedLeaveRecords')

        // Save to staged records in IndexedDB
        await leaveRecordsCache.saveStagedRecord(archivedItem.record)

        // Update in-memory state
        archivedRecords.value.splice(archiveIndex, 1)
        stagedRecords.value.push(archivedItem.record)

        console.log('Record restored from archive to staging:', requestId)
      } catch (err) {
        console.error('Failed to restore archived record:', err)
        throw err
      }
    }

    // ===========================
    // Cache Management for Manual Control
    // ===========================

    /**
     * Invalidate cache when other HR staff update records
     * Call this when you detect external changes (e.g., via Firestore listeners)
     */
    function invalidateCache(cachePattern?: string) {
      if (cachePattern) {
        // Invalidate specific cache keys matching pattern
        Object.keys(lastFetched.value).forEach(key => {
          if (key.includes(cachePattern)) {
            delete lastFetched.value[key]
            console.log(`🔄 Invalidated cache key: ${key}`)
          }
        })
      } else {
        // Invalidate ALL cache keys
        lastFetched.value = {}
        console.log('🔄 Invalidated ALL cache keys')
      }
    }

    /**
     * Set cache expiry time (for automatic invalidation)
     * @param minutes Cache validity in minutes (default: 30)
     */
    function setCacheExpiry(minutes = 30) {
      const expiryTime = minutes * 60 * 1000 // Convert to milliseconds

      Object.keys(lastFetched.value).forEach(key => {
        const fetchTime = new Date(lastFetched.value[key]).getTime()
        const now = Date.now()

        if (now - fetchTime > expiryTime) {
          delete lastFetched.value[key]
          console.log(`⏰ Cache expired for key: ${key}`)
        }
      })
    }    /**
     * Force refresh all data (ignoring cache)
     * Use when you know data has been updated externally
     */
    async function forceRefreshAll() {
      console.log('🔄 Force refreshing all leave records...')

      // Clear all cache
      invalidateCache()

      // Force reload all record types
      await Promise.all([
        loadStagedLeaveRecords(undefined, undefined, undefined, true),
        loadSyncedLeaveRecords(undefined, undefined, undefined, true),
        loadArchivedLeaveRecords(true) // This one uses old signature
      ])

      console.log('✅ All leave records force refreshed')
    }

    /**
     * Get synced records as Set of RequestIds for duplicate checking
     */
    function getSyncedRecordIds(): Set<string> {
      return new Set(syncedRecords.value.map(r => r.RequestId).filter(Boolean))
    }

    // ===========================
    // Getters
    // ===========================

    /**
     * Get staged records as Set of RequestIds for duplicate checking
     */
    function getStagedRecordIds(): Set<string> {
      return new Set(stagedRecords.value.map(r => r.RequestId).filter(Boolean))
    }

    /**
     * Get archived records as Set of RequestIds for duplicate checking
     */
    function getArchivedRecordIds(): Set<string> {
      return new Set(archivedRecords.value.map(item => item.record.RequestId).filter(Boolean))
    }

    return {
      // State
      stagedRecords,
      syncedRecords,
      archivedRecords,
      loading,
      lastFetched,

      // Actions - Loading
      loadStagedLeaveRecords,
      loadSyncedLeaveRecords,
      loadArchivedLeaveRecords,
      submitLeaveToFirebase,

      // Actions - CRUD
      stageLeaveRecord,
      archiveLeaveRecord,
      updateSyncedRecord,
      deleteSyncedRecord,
      moveSyncedToStaged,
      updateArchivedReason,
      restoreArchivedRecord,

      // Cache Management
      invalidateCache,
      setCacheExpiry,
      forceRefreshAll,

      // Getters
      getStagedRecordIds,
      getSyncedRecordIds,
      getArchivedRecordIds,
    }
  },
  {
    persist: {
      storage: localStorage,
      pick: ['lastFetched'],
    },
  },
)
