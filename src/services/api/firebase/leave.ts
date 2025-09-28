// src/services/api/firebase/leave.ts

import {
  collection,
  query,
  where,
  getDocs,
  getDoc,
  Timestamp,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  orderBy,
  limit as limitQuery,
} from 'firebase/firestore'

import { db } from '@/firebase'

import type { LeaveAPI } from '@/types/api'
import type { AppSheetLeaveRecord } from '@/types'

/**
 * Firestore collection references
 */
const leaveRecordsRef = collection(db, 'leaveRecords')

/**
 * Extended type for Firebase leave records with metadata
 */
type FirebaseLeaveRecord = AppSheetLeaveRecord & {
  id?: string
  createdAt?: string
  updatedAt?: string
  syncedAt?: string
  source?: string
}

/**
 * Firebase-backed implementation of LeaveAPI
 */
export const leave: LeaveAPI = {
  async submitLeaveRecord(record: AppSheetLeaveRecord): Promise<string> {
    try {
      // Add Firebase-specific metadata
      const firebaseRecord = {
        ...record,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        syncedAt: Timestamp.now(),
        source: 'moe_appsheet'
      }

      const docRef = await addDoc(leaveRecordsRef, firebaseRecord)
      console.log('[API] Leave record submitted to Firebase:', record.RequestId, '-> ID:', docRef.id)
      return docRef.id
    } catch (error) {
      console.error('[API] Error submitting leave record to Firebase:', error)
      throw error
    }
  },

  async getLeaveRecords(
    staffId?: string,
    startDate?: string,
    endDate?: string,
    limit?: number
  ): Promise<AppSheetLeaveRecord[]> {
    try {
      let q = query(leaveRecordsRef, orderBy('createdAt', 'desc'))

      // Add filters if provided
      if (staffId) {
        q = query(q, where('StaffName', '==', staffId))
      }

      if (startDate && endDate) {
        const start = Timestamp.fromDate(new Date(startDate))
        const end = Timestamp.fromDate(new Date(endDate))
        q = query(q, where('StartDate', '>=', start), where('EndDate', '<=', end))
      }

      if (limit) {
        q = query(q, limitQuery(limit))
      }

      const querySnapshot = await getDocs(q)
      const records: FirebaseLeaveRecord[] = []

      querySnapshot.forEach((doc) => {
        const data = doc.data()
        const record: FirebaseLeaveRecord = {
          ...(data as AppSheetLeaveRecord),
          id: doc.id,
          createdAt: data.createdAt?.toDate?.()?.toISOString?.(),
          updatedAt: data.updatedAt?.toDate?.()?.toISOString?.(),
          syncedAt: data.syncedAt?.toDate?.()?.toISOString?.()
        }

        records.push(record)
      })

      console.log(`[API] Fetched ${records.length} leave records from Firebase`)
      return records as AppSheetLeaveRecord[]
    } catch (error) {
      console.error('[API] Error fetching leave records from Firebase:', error)
      throw error
    }
  },

  async updateLeaveRecord(recordId: string, updates: Partial<AppSheetLeaveRecord>): Promise<AppSheetLeaveRecord> {
    try {
      const docRef = doc(leaveRecordsRef, recordId)
      const updateData = {
        ...updates,
        updatedAt: Timestamp.now()
      }

      await updateDoc(docRef, updateData)

      // Get updated document
      const updatedDoc = await getDoc(docRef)
      if (!updatedDoc.exists()) {
        throw new Error(`[API] Leave record not found after update: ${recordId}`)
      }

      const data = updatedDoc.data()
      console.log('[API] Leave record updated in Firebase:', recordId)

      return {
        ...(data as AppSheetLeaveRecord),
      } as AppSheetLeaveRecord & { id: string }
    } catch (error) {
      console.error('[API] Error updating leave record in Firebase:', error)
      throw error
    }
  },

  async deleteLeaveRecord(recordId: string): Promise<{ success: boolean; deleted?: AppSheetLeaveRecord }> {
    try {
      const docRef = doc(leaveRecordsRef, recordId)

      // Get the document before deletion
      const snapshot = await getDoc(docRef)
      const deleted = snapshot.exists() ? (snapshot.data() as AppSheetLeaveRecord) : undefined

      await deleteDoc(docRef)
      console.log('[API] Leave record deleted from Firebase:', recordId)

      return { success: true, deleted }
    } catch (error) {
      console.error('[API] Error deleting leave record from Firebase:', error)
      throw error
    }
  },

  async getLeaveRecordById(recordId: string): Promise<AppSheetLeaveRecord | null> {
    try {
      const docRef = doc(leaveRecordsRef, recordId)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const data = docSnap.data()
        return {
          ...(data as AppSheetLeaveRecord),
        } as AppSheetLeaveRecord & { id: string }
      } else {
        console.log('[API] No leave record found with ID:', recordId)
        return null
      }
    } catch (error) {
      console.error('[API] Error fetching leave record by ID:', error)
      throw error
    }
  }
}