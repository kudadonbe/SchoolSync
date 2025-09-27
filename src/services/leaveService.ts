// src/services/leaveService.ts
import type { Leave, StoredLeave } from '@/types/leave'

// For demo: use localStorage.
// TODO: Replace with IndexedDB logic for offline-first caching.
// TODO: Add Firebase integration for remote sync.
const STORAGE_KEY = 'leaves'

export async function fetchLeaves(): Promise<StoredLeave[]> {
  // TODO: Replace with IndexedDB fetch logic
  // TODO: Add Firebase sync logic here
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

export async function addLeave(leave: Omit<Leave, 'docId'>): Promise<StoredLeave> {
  // TODO: Replace with IndexedDB add logic
  // TODO: Add Firebase create logic here
  const leaves: StoredLeave[] = await fetchLeaves()
  const newLeave: StoredLeave = {
    ...leave,
    docId: Math.random().toString(36).slice(2),
  }
  leaves.push(newLeave)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leaves))
  return newLeave
}

export async function updateLeave(docId: string, update: Partial<Leave>): Promise<StoredLeave> {
  // TODO: Replace with IndexedDB update logic
  // TODO: Add Firebase update logic here
  const leaves: StoredLeave[] = await fetchLeaves()
  const idx = leaves.findIndex(l => l.docId === docId)
  if (idx === -1) throw new Error('Leave not found')
  leaves[idx] = { ...leaves[idx], ...update }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leaves))
  return leaves[idx]
}

export async function deleteLeave(docId: string): Promise<void> {
  // TODO: Replace with IndexedDB delete logic
  // TODO: Add Firebase delete logic here
  const leaves: StoredLeave[] = await fetchLeaves()
  const filtered = leaves.filter(l => l.docId !== docId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}
