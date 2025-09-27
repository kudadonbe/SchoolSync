// src/stores/data/leaveRecords.ts

import { defineStore } from 'pinia'
import { ref } from 'vue'

// TODO: Import IndexedDB service when created
// import { leaveRecordsCache } from '@/services/indexeddb/leaveRecords'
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

        const lastFetchedStr = lastFetched.value[cacheKey] || ''
        const shouldFetch = force || !lastFetchedStr

        if (shouldFetch) {
          // For now, load from localStorage with filtering
          const staged = localStorage.getItem('staged_finalized_records')
          if (staged) {
            let records: AppSheetLeaveRecord[] = JSON.parse(staged)

            // Apply user filter
            if (userId) {
              records = records.filter(r =>
                r.RequestedBy?.includes(userId) || r.StaffName?.includes(userId)
              )
            }

            // Apply date range filter
            if (startDate || endDate) {
              records = records.filter(r => {
                if (!r.RequestedOn) return false
                const recordDate = r.RequestedOn.split('T')[0]
                return (
                  (!startDate || recordDate >= startDate) &&
                  (!endDate || recordDate <= endDate)
                )
              })
            }

            stagedRecords.value = records
          } else {
            stagedRecords.value = []
          }

          lastFetched.value[cacheKey] = formatDateLocal(new Date())
        } else {
          // Use cached data
          const staged = localStorage.getItem('staged_finalized_records')
          stagedRecords.value = staged ? JSON.parse(staged) : []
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
     * Submit leave record to Firebase
     */
    async function submitLeaveToFirebase(record: AppSheetLeaveRecord): Promise<void> {
      try {
        // TODO: Submit to Firebase
        // await firebaseServices.submitLeaveRecord(record)

        // For now, simulate Firebase submission
        await new Promise(resolve => setTimeout(resolve, 500))

        console.log('Leave record submitted to Firebase:', record.RequestId)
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

        const lastFetchedStr = lastFetched.value[cacheKey] || ''
        const lastFetchedDate = lastFetchedStr ? new Date(lastFetchedStr) : null
        const shouldFetch = force || !lastFetchedDate

        // TODO: Try loading from IndexedDB first with filters
        // const local = await leaveRecordsCache.getSyncedRecords(userId, startDate, endDate)
        // console.log('Loaded from IndexedDB:', local.length, 'synced records')

        if (shouldFetch) {
          // TODO: Fetch from Firebase with filters
          // const freshRecords = await leaveRecordsCache.getSyncedRecords(userId, startDate, endDate, true)
          // syncedRecords.value = mergeLeaveRecords(syncedRecords.value, freshRecords)
          // await leaveRecordsCache.saveSyncedRecords(freshRecords)

          // For now, load from localStorage (temporary)
          const synced = localStorage.getItem('synced_leave_records')
          let fetchSuccessful = false

          if (synced) {
            let records: AppSheetLeaveRecord[] = JSON.parse(synced)

            // Apply filters if provided
            if (userId) {
              records = records.filter(r =>
                r.RequestedBy?.includes(userId) || r.StaffName?.includes(userId)
              )
            }
            if (startDate || endDate) {
              records = records.filter(r => {
                if (!r.RequestedOn) return false
                const recordDate = r.RequestedOn.split('T')[0] // Get YYYY-MM-DD part
                return (
                  (!startDate || recordDate >= startDate) &&
                  (!endDate || recordDate <= endDate)
                )
              })
            }

            syncedRecords.value = records
            fetchSuccessful = true
          } else {
            // No data available - possible fetch failure or empty result
            console.warn('No synced records found - possible fetch failure or empty dataset')
            syncedRecords.value = []
            // Don't mark as successful if no data was retrieved
          }

          // 🛡️ CRITICAL FIX: Only update cache timestamp on successful fetch
          if (fetchSuccessful) {
            lastFetched.value[cacheKey] = formatDateLocal(new Date())
            console.log(`✅ Cache updated for key: ${cacheKey}`)
          } else {
            console.warn(`❌ Cache NOT updated due to fetch failure for key: ${cacheKey}`)
          }
        } else {
          // Use cached data - load from localStorage for now
          const synced = localStorage.getItem('synced_leave_records')
          if (synced) {
            syncedRecords.value = JSON.parse(synced)
          }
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

        const lastFetchedStr = lastFetched.value['archivedRecords'] || ''
        const lastFetchedDate = lastFetchedStr ? new Date(lastFetchedStr) : null
        const shouldFetch = force || !lastFetchedDate

        // TODO: Try loading from IndexedDB first
        // const local = await leaveRecordsCache.getArchivedRecords()

        if (shouldFetch) {
          // TODO: Fetch from Firebase
          // const freshRecords = await leaveRecordsCache.getArchivedRecords(true)
          // archivedRecords.value = freshRecords
          // await leaveRecordsCache.saveArchivedRecords(freshRecords)

          // For now, load from localStorage (temporary)
          const archived = localStorage.getItem('blocked_leave_records')
          if (archived) {
            archivedRecords.value = JSON.parse(archived)
          }

          lastFetched.value['archivedRecords'] = formatDateLocal(new Date())
        } else {
          // Use cached data
          // archivedRecords.value = local

          // For now, load from localStorage
          const archived = localStorage.getItem('blocked_leave_records')
          if (archived) {
            archivedRecords.value = JSON.parse(archived)
          }
        }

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
        // TODO: Save to IndexedDB
        // await leaveRecordsCache.saveStagedRecord(record)

        // For now, update localStorage
        const existing = [...stagedRecords.value]
        existing.push(record)
        stagedRecords.value = existing
        localStorage.setItem('staged_finalized_records', JSON.stringify(existing))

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

        // TODO: Save to IndexedDB
        // await leaveRecordsCache.saveArchivedRecord(archivedEntry)

        // For now, update localStorage
        const existing = [...archivedRecords.value]
        existing.push(archivedEntry)
        archivedRecords.value = existing
        localStorage.setItem('blocked_leave_records', JSON.stringify(existing))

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

          // TODO: Update in IndexedDB
          // await leaveRecordsCache.updateSyncedRecord(record)

          // TODO: Update in Firebase
          // await firebaseServices.updateLeaveRecord(record)

          // For now, save to localStorage
          localStorage.setItem('synced_leave_records', JSON.stringify(syncedRecords.value))

          console.log('Synced record updated:', record.RequestId)
        }
      } catch (err) {
        console.error('Failed to update synced record:', err)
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

        const record = syncedRecords.value[recordIndex]

        // Remove from synced
        syncedRecords.value.splice(recordIndex, 1)
        localStorage.setItem('synced_leave_records', JSON.stringify(syncedRecords.value))

        // Add back to staged
        stagedRecords.value.push(record)
        localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords.value))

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
          archivedRecords.value[index].reason = newReason

          // TODO: Update in IndexedDB and Firebase

          // For now, save to localStorage
          localStorage.setItem('blocked_leave_records', JSON.stringify(archivedRecords.value))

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

        // Remove from archived
        archivedRecords.value.splice(archiveIndex, 1)
        localStorage.setItem('blocked_leave_records', JSON.stringify(archivedRecords.value))

        // Add back to staged
        stagedRecords.value.push(archivedItem.record)
        localStorage.setItem('staged_finalized_records', JSON.stringify(stagedRecords.value))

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
