import { defineStore } from 'pinia'
import type { Leave, StoredLeave} from '@/types/leave'
import { ref } from 'vue'

export const useLeaveStore = defineStore('leaveStore', () => {
  // State
  const leaves = ref<StoredLeave[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Actions
  async function fetchLeaves() {
    loading.value = true
    error.value = null
    try {
      // TODO: Replace with real API call (Firebase, IndexedDB, etc.)
      // For now, load from localStorage or mock
      const raw = localStorage.getItem('leaves')
      leaves.value = raw ? JSON.parse(raw) : []
    } catch {
      error.value = 'Failed to load leaves'
    } finally {
      loading.value = false
    }
  }

  async function addLeave(leave: Omit<Leave, 'docId'>) {
    const newLeave: StoredLeave = {
      ...leave,
      docId: Math.random().toString(36).slice(2),
    }
    leaves.value.push(newLeave)
    localStorage.setItem('leaves', JSON.stringify(leaves.value))
    return newLeave
  }

  async function updateLeave(docId: string, update: Partial<Leave>) {
    const idx = leaves.value.findIndex(l => l.docId === docId)
    if (idx === -1) throw new Error('Leave not found')
    leaves.value[idx] = { ...leaves.value[idx], ...update }
    localStorage.setItem('leaves', JSON.stringify(leaves.value))
    return leaves.value[idx]
  }

  async function deleteLeave(docId: string) {
    leaves.value = leaves.value.filter(l => l.docId !== docId)
    localStorage.setItem('leaves', JSON.stringify(leaves.value))
  }

  return {
    leaves,
    loading,
    error,
    fetchLeaves,
    addLeave,
    updateLeave,
    deleteLeave,
  }
})
