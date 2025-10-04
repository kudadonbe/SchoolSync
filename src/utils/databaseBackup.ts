import {
  getFirestore,
  collection,
  getDocs,
  type Firestore
} from 'firebase/firestore'
import type { FirebaseApp } from 'firebase/app'

/**
 * Database backup utilities for SchoolSync
 * Provides platform-agnostic backup functionality for any SchoolSync instance
 */

// ===================================
// TYPE DEFINITIONS
// ===================================

export interface DocumentData {
  id: string
  data: Record<string, unknown>
}

export interface CollectionBackup {
  [collectionName: string]: DocumentData[]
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

export interface BackupResult {
  success: boolean
  collections: string[]
  totalDocuments: number
  timestamp: string
  error?: string
  metadata: BackupMetadata
}

// ===================================
// CONSTANTS
// ===================================

/**
 * SchoolSync collection names used across all instances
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

// ===================================
// CORE EXPORT FUNCTIONS
// ===================================

/**
 * Export a single collection from Firestore
 */
async function exportCollection(
  db: Firestore,
  collectionName: string,
  onProgress?: (collection: string, count: number) => void
): Promise<DocumentData[]> {
  try {
    const collectionRef = collection(db, collectionName)
    const snapshot = await getDocs(collectionRef)

    const documents: DocumentData[] = snapshot.docs.map(doc => ({
      id: doc.id,
      data: doc.data()
    }))

    onProgress?.(collectionName, documents.length)
    return documents
  } catch (error) {
    console.error(`Error exporting collection ${collectionName}:`, error)
    onProgress?.(collectionName, 0)
    return []
  }
}

/**
 * Export all specified collections from Firebase app
 */
export async function exportCollections(
  firebaseApp: FirebaseApp,
  collections: string[] = [...SCHOOLSYNC_COLLECTIONS],
  onProgress?: (collection: string, count: number) => void
): Promise<{ data: CollectionBackup; result: BackupResult }> {
  const db = getFirestore(firebaseApp)
  const backup: CollectionBackup = {}
  let totalDocuments = 0
  const timestamp = new Date().toISOString()

  // Detect platform from Firebase app
  const firebaseProject = firebaseApp.options.projectId || 'unknown'
  const platform = detectPlatformFromProject(firebaseProject)

  try {
    // Export each collection
    for (const collectionName of collections) {
      const documents = await exportCollection(db, collectionName, onProgress)
      backup[collectionName] = documents
      totalDocuments += documents.length
    }

    // Create metadata
    const metadata: BackupMetadata = {
      platform,
      timestamp,
      version: '1.0.0',
      totalDocuments,
      collections,
      firebaseProject
    }

    return {
      data: backup,
      result: {
        success: true,
        collections,
        totalDocuments,
        timestamp,
        metadata
      }
    }
  } catch (error) {
    const metadata: BackupMetadata = {
      platform,
      timestamp,
      version: '1.0.0',
      totalDocuments,
      collections,
      firebaseProject
    }

    return {
      data: backup,
      result: {
        success: false,
        collections,
        totalDocuments,
        timestamp,
        error: error instanceof Error ? error.message : 'Unknown error',
        metadata
      }
    }
  }
}

/**
 * Create a complete backup file with metadata
 */
export function createBackupFile(
  backupData: CollectionBackup,
  metadata: BackupMetadata
): BackupFile {
  return {
    metadata,
    data: backupData
  }
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Detect platform type from Firebase project ID
 */
function detectPlatformFromProject(projectId: string): string {
  if (projectId.includes('kd-schoolsync')) return 'kd'
  if (projectId.includes('schoolsync-4277c')) return 'gs97'
  return 'unknown'
}

/**
 * Generate backup filename with timestamp
 */
export function generateBackupFilename(platform: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  return `schoolsync-${platform}-backup-${timestamp}.json`
}

/**
 * Calculate backup file size in bytes
 */
export function calculateBackupSize(backupFile: BackupFile): number {
  return new Blob([JSON.stringify(backupFile, null, 2)]).size
}
