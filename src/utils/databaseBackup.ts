import {
  collection,
  getDocs,
  doc,
  writeBatch,
  type Firestore
} from 'firebase/firestore'

/**
 * Database backup/restore utilities for SchoolSync
 * Can be used for data migration and in-app backup functionality
 */

export interface CollectionBackup {
  [collectionName: string]: Array<{
    id: string
    data: Record<string, unknown>
  }>
}

export interface BackupResult {
  success: boolean
  collections: string[]
  totalDocuments: number
  timestamp: string
  error?: string
}

export interface RestoreResult {
  success: boolean
  collectionsRestored: string[]
  totalDocuments: number
  skippedCollections: string[]
  error?: string
}

export interface BackupMetadata {
  platform: string
  timestamp: string
  version: string
  totalDocuments: number
  collections: string[]
  firebaseProject: string
}

export interface BackupFile {
  metadata: BackupMetadata
  data: CollectionBackup
}

/**
 * SchoolSync collection names used in the application
 */
export const SCHOOLSYNC_COLLECTIONS = [
  'staffAttendanceLogs',
  'attendanceCorrectionLog',
  'userActivityLogs',
  'leaveRecords',
  'staffList',
  'user'
] as const

export type SchoolSyncCollection = typeof SCHOOLSYNC_COLLECTIONS[number]

/**
 * Export all documents from specified collections using existing Firestore instance
 */
export async function exportCollections(
  firestore: Firestore,
  collections: string[] = [...SCHOOLSYNC_COLLECTIONS],
  onProgress?: (collection: string, count: number) => void
): Promise<{ data: CollectionBackup; result: BackupResult }> {
  console.log(`[databaseBackup] Starting exportCollections...`)
  console.log(`[databaseBackup] Collections to export:`, collections)
  console.log(`[databaseBackup] Using Firestore instance:`, firestore)

  const backup: CollectionBackup = {}
  let totalDocuments = 0
  const timestamp = new Date().toISOString()

  // Get project ID from Firestore instance
  const firebaseProject = (firestore as { _delegate?: { _databaseId?: { projectId?: string } } })._delegate?._databaseId?.projectId || 'unknown'
  console.log(`[databaseBackup] Firebase project ID:`, firebaseProject)

  try {
    for (const collectionName of collections) {
      try {
        console.log(`[databaseBackup] Exporting collection: ${collectionName}`)
        const collectionRef = collection(firestore, collectionName)
        console.log(`[databaseBackup] Collection reference created:`, collectionRef)

        const snapshot = await getDocs(collectionRef)
        console.log(`[databaseBackup] Got snapshot for ${collectionName}, size: ${snapshot.size}`)

        const documents = snapshot.docs.map(doc => ({
          id: doc.id,
          data: doc.data()
        }))

        backup[collectionName] = documents
        totalDocuments += documents.length

        console.log(`[databaseBackup] Exported ${collectionName}: ${documents.length} documents`)
        onProgress?.(collectionName, documents.length)
      } catch (error) {
        console.error(`❌ [databaseBackup] Error exporting collection ${collectionName}:`, error)
        backup[collectionName] = []
      }
    }

    console.log(`[databaseBackup] Export completed successfully!`)
    console.log(`[databaseBackup] Total documents exported: ${totalDocuments}`)

    return {
      data: backup,
      result: {
        success: true,
        collections,
        totalDocuments,
        timestamp
      }
    }
  } catch (error) {
    console.error('[databaseBackup] Export failed with error:', error)
    return {
      data: backup,
      result: {
        success: false,
        collections,
        totalDocuments,
        timestamp,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }
}

/**
 * Import documents to specified Firestore instance
 */
export async function importCollections(
  firestore: Firestore,
  backupData: CollectionBackup,
  options: {
    skipCollections?: string[]
    onProgress?: (collection: string, count: number) => void
    batchSize?: number
  } = {}
): Promise<RestoreResult> {
  const { skipCollections = [], onProgress, batchSize = 500 } = options
  console.log('[databaseBackup] Starting importCollections...')
  console.log('[databaseBackup] Skip collections:', skipCollections)
  console.log('[databaseBackup] Batch size:', batchSize)

  const collectionsRestored: string[] = []
  const skippedCollections: string[] = []
  let totalDocuments = 0

  try {
    for (const [collectionName, documents] of Object.entries(backupData)) {
      if (skipCollections.includes(collectionName)) {
        console.log(`[databaseBackup] Skipping collection: ${collectionName}`)
        skippedCollections.push(collectionName)
        continue
      }

      if (documents.length === 0) {
        console.log(`[databaseBackup] Empty collection: ${collectionName}`)
        skippedCollections.push(collectionName)
        continue
      }

      console.log(`[databaseBackup] Importing ${documents.length} documents to ${collectionName}`)

      // Batch import to avoid Firebase limits
      for (let i = 0; i < documents.length; i += batchSize) {
        const batch = writeBatch(firestore)
        const batchDocs = documents.slice(i, i + batchSize)

        batchDocs.forEach((document) => {
          const docRef = doc(firestore, collectionName, document.id)
          batch.set(docRef, document.data)
        })

        await batch.commit()
        console.log(`[databaseBackup] Committed batch ${Math.floor(i/batchSize) + 1} for ${collectionName}`)
      }

      collectionsRestored.push(collectionName)
      totalDocuments += documents.length
      onProgress?.(collectionName, documents.length)
      console.log(`[databaseBackup] Successfully imported ${collectionName}: ${documents.length} documents`)
    }

    console.log(`[databaseBackup] Import completed successfully!`)
    console.log(`[databaseBackup] Total documents imported: ${totalDocuments}`)

    return {
      success: true,
      collectionsRestored,
      totalDocuments,
      skippedCollections
    }
  } catch (error) {
    console.error('[databaseBackup] Import failed with error:', error)
    return {
      success: false,
      collectionsRestored,
      totalDocuments,
      skippedCollections,
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

/**
 * Create a downloadable backup file (for browser use)
 */
export function createBackupFile(
  backupData: CollectionBackup,
  filename?: string
): { blob: Blob; filename: string } {
  console.log('[databaseBackup] Creating backup file...')
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const finalFilename = filename || `schoolsync-backup-${timestamp}.json`
  console.log('[databaseBackup] Filename:', finalFilename)

  const blob = new Blob([JSON.stringify(backupData, null, 2)], {
    type: 'application/json'
  })

  console.log('[databaseBackup] Blob size:', blob.size, 'bytes')
  return { blob, filename: finalFilename }
}/**
 * Download backup file in browser
 */
export function downloadBackupFile(backupData: CollectionBackup, filename?: string): void {
  console.log('[databaseBackup] Starting file download...')
  const { blob, filename: finalFilename } = createBackupFile(backupData, filename)

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = finalFilename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)

  console.log('[databaseBackup] File download initiated:', finalFilename)
}/**
 * Generate timestamped filename for backup files
 */
export function generateBackupFilename(platform: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const filename = `schoolsync-${platform}-backup-${timestamp}.json`
  console.log('[databaseBackup] Generated filename:', filename)
  return filename
}

/**
 * Calculate approximate size of backup data
 */
export function calculateBackupSize(backupData: CollectionBackup): number {
  const jsonString = JSON.stringify(backupData, null, 2)
  const bytes = new Blob([jsonString]).size
  console.log('[databaseBackup] Backup size calculated:', bytes, 'bytes')
  return bytes
}
