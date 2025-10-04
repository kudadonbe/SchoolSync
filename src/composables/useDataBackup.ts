import { ref, computed, readonly, type Ref } from 'vue'
import {
  exportCollections,
  generateBackupFilename,
  SCHOOLSYNC_COLLECTIONS,
  type CollectionBackup,
  type BackupResult
} from '@/utils/databaseBackup'
import { platformConfig, db } from '@/firebase'
import type { BackupFile } from '@/utils/databaseBackup'

/**
 * Vue composable for database backup functionality
 * Uses existing authenticated Firebase instance for secure data export
 */

interface BackupProgress {
  currentCollection: string
  currentCount: number
  completedCollections: number
}

interface UseDataBackupReturn {
  isExporting: Readonly<Ref<boolean>>
  progress: Readonly<Ref<BackupProgress>>
  error: Readonly<Ref<string | null>>
  lastBackup: Readonly<Ref<BackupFile | null>>
  progressPercentage: Readonly<Ref<number>>
  isComplete: Readonly<Ref<boolean>>
  canExport: Readonly<Ref<boolean>>
  exportDatabase: () => Promise<void>
  downloadBackup: (backupFile?: BackupFile) => void
  clearError: () => void
  reset: () => void
}

export function useDataBackup(): UseDataBackupReturn {
  // Reactive state
  const isExporting = ref(false)
  const progress = ref<BackupProgress>({
    currentCollection: '',
    currentCount: 0,
    completedCollections: 0
  })
  const error = ref<string | null>(null)
  const lastBackup = ref<BackupFile | null>(null)

  // Computed properties
  const progressPercentage = computed(() => {
    if (!isExporting.value && !lastBackup.value) return 0
    const total = SCHOOLSYNC_COLLECTIONS.length
    const percentage = Math.round((progress.value.completedCollections / total) * 100)
    return percentage
  })

  const isComplete = computed(() => {
    const complete = !!lastBackup.value && !isExporting.value && !error.value
    return complete
  })

  const canExport = computed(() => {
    const canStart = !isExporting.value
    return canStart
  })  // Helper functions
  const createBackupFile = (data: CollectionBackup, result: BackupResult): BackupFile => {
    console.log('[useDataBackup] Creating backup file structure...')

    const platform = platformConfig.isKd ? 'kd' : platformConfig.isGs97 ? 'gs97' : 'legacy'
    console.log('[useDataBackup] Platform detected:', platform)

    const backupFile: BackupFile = {
      metadata: {
        platform,
        timestamp: result.timestamp,
        version: '1.0.0',
        totalDocuments: result.totalDocuments,
        collections: [...result.collections] as string[],
        firebaseProject: platform === 'kd' ? 'kd-schoolsync' :
                        platform === 'gs97' ? 'schoolsync-4277c' : 'legacy'
      },
      data
    }

    console.log('[useDataBackup] Backup file structure created:', {
      platform: backupFile.metadata.platform,
      totalDocuments: backupFile.metadata.totalDocuments,
      collections: backupFile.metadata.collections.length
    })

    return backupFile
  }

  // Methods
  const exportDatabase = async () => {
    console.log('[useDataBackup] Starting database export...')
    console.log('[useDataBackup] Using existing authenticated Firebase instance')
    console.log('[useDataBackup] Platform config:', platformConfig)
    console.log('[useDataBackup] Database instance:', db)

    isExporting.value = true
    error.value = null
    progress.value = {
      currentCollection: '',
      currentCount: 0,
      completedCollections: 0
    }

    try {
      console.log('[useDataBackup] Calling exportCollections with authenticated db...')

      const { data: backupData, result: exportResult } = await exportCollections(
        db, // Use existing authenticated Firestore instance
        [...SCHOOLSYNC_COLLECTIONS],
        (collection, count) => {
          console.log(`[useDataBackup] Progress callback - ${collection}: ${count} documents`)
          progress.value = {
            currentCollection: collection,
            currentCount: count,
            completedCollections: progress.value.completedCollections + 1
          }
        }
      )

      console.log('[useDataBackup] Export result:', exportResult)

      if (!exportResult.success) {
        throw new Error(exportResult.error || 'Export failed without specific error')
      }

      // Create backup file metadata
      const backupFile = createBackupFile(backupData, exportResult)
      lastBackup.value = backupFile as BackupFile

      console.log('[useDataBackup] Backup file created, starting auto-download...')

      // Auto-download the backup file
      downloadBackup(backupFile)

      console.log('[useDataBackup] Export completed successfully!')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      error.value = errorMessage
      console.error('[useDataBackup] Export failed:', err)
      console.error('[useDataBackup] Error details:', {
        message: errorMessage,
        type: typeof err,
        stack: err instanceof Error ? err.stack : 'No stack trace'
      })
    } finally {
      isExporting.value = false
      console.log('[useDataBackup] Export process finished')
    }
  }

  const downloadBackup = (backupFile?: BackupFile): void => {
    const fileToDownload = backupFile || lastBackup.value
    if (!fileToDownload) {
      console.warn('[useDataBackup] No backup file to download')
      return
    }

    try {
      console.log('[useDataBackup] Starting file download...')
      console.log('[useDataBackup] File metadata:', fileToDownload.metadata)

      const filename = generateBackupFilename(fileToDownload.metadata.platform)
      console.log('[useDataBackup] Generated filename:', filename)

      const blob = new Blob([JSON.stringify(fileToDownload, null, 2)], {
        type: 'application/json'
      })

      console.log('[useDataBackup] Blob created, size:', blob.size, 'bytes')

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      console.log('[useDataBackup] File download initiated successfully')
    } catch (err) {
      console.error('[useDataBackup] Download failed:', err)
      error.value = 'Failed to download backup file'
    }
  }

  const clearError = () => {
    console.log('[useDataBackup] Clearing error state')
    error.value = null
  }

  const reset = () => {
    console.log('[useDataBackup] Resetting all state')
    isExporting.value = false
    error.value = null
    lastBackup.value = null
    progress.value = {
      currentCollection: '',
      currentCount: 0,
      completedCollections: 0
    }
    console.log('[useDataBackup] State reset completed')
  }

  console.log('[useDataBackup] Composable initialization complete')

  return {
    isExporting: readonly(isExporting),
    progress: readonly(progress),
    error: readonly(error),
    lastBackup: readonly(lastBackup) as Readonly<Ref<BackupFile | null>>,
    progressPercentage,
    isComplete,
    canExport,
    exportDatabase,
    downloadBackup,
    clearError,
    reset
  }
}
