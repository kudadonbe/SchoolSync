// src/services/firebaseServices.ts
//
// ⚠️  MIGRATION NOTICE ⚠️
// This file contains legacy Firebase services that are being migrated to the new API structure.
// New services should use the modular API in: src/services/api/firebase/
//
// Migration Status:
// ✅ Leave Management → Migrated to src/services/api/firebase/leave.ts
// 🔄 Attendance → Being used (consider migrating to src/services/api/firebase/attendance.ts)
// 🔄 Staff Management → Legacy (consider migration)
// 🔄 User Management → Legacy (consider migration)
//
// DO NOT add new functions to this file. Use the new API structure instead.
//

import {
  collection,
  query,
  where,
  getDocs,
  Timestamp,
  updateDoc,
  doc,
  addDoc,
  deleteDoc,
} from 'firebase/firestore'
import { db } from '@/firebase' // Adjust the path if needed

import type { StaffAttendanceLog, User, Staff, AttendanceCorrectionLog } from '@/types' // Adjust path if needed

// ===========================
// 🔄 ATTENDANCE SERVICES (Legacy)
// ===========================
// Status: Active but consider migrating to src/services/api/firebase/attendance.ts
// These functions are currently used by the attendance system

export async function fetchAttendanceForUser(
  staffId: string,
  startDate: Date,
  endDate: Date,
): Promise<StaffAttendanceLog[]> {
  const start = Timestamp.fromDate(new Date(new Date(startDate).setHours(0, 0, 0, 0)))
  const end = Timestamp.fromDate(new Date(new Date(endDate).setHours(23, 59, 59, 999)))

  const attendanceRef = collection(db, 'staffAttendanceLogs')

  const q = query(
    attendanceRef,
    where('staffId', '==', staffId),
    where('timestamp', '>=', start),
    where('timestamp', '<=', end),
  )

  const querySnapshot = await getDocs(q)

  const records: StaffAttendanceLog[] = []

  querySnapshot.forEach((doc) => {
    records.push({
      id: doc.id,
      ...doc.data(),
    } as StaffAttendanceLog)
  })
  // console.log('fetching attendance for user:', staffId, 'to', endDate.toLocaleDateString())
  return records
}

export const fetchAttendanceCorrectionsForUser = async (
  staffId: string,
  startDate: string,
  endDate: string,
): Promise<AttendanceCorrectionLog[]> => {
  try {
    const correctionsRef = collection(db, 'attendanceCorrectionLog')

    const q = query(
      correctionsRef,
      where('staffId', '==', staffId),
      where('date', '>=', startDate),
      where('date', '<=', endDate),
    )

    const querySnapshot = await getDocs(q)

    const records: AttendanceCorrectionLog[] = []

    querySnapshot.forEach((doc) => {
      records.push({
        id: doc.id,
        ...doc.data(),
      } as AttendanceCorrectionLog)
    })

    console.log(
      `✅ Fetched ${records.length} attendance corrections for user:`,
      staffId,
      'from',
      startDate,
      'to',
      endDate,
    )

    return records
  } catch (error) {
    console.error('❌ Failed to fetch attendance corrections:', {
      staffId,
      startDate,
      endDate,
      error,
    })
    throw error // let the caller (store or component) decide how to handle it
  }
}

// ===========================
// 🔄 USER MANAGEMENT SERVICES (Legacy)
// ===========================
// Status: Active but consider migrating to src/services/api/firebase/user.ts
// These functions handle user CRUD operations

export async function fetchUsers(): Promise<User[]> {
  const usersRef = collection(db, 'user')
  const q = query(usersRef)

  const querySnapshot = await getDocs(q)

  const users: User[] = []

  querySnapshot.forEach((doc) => {
    users.push({
      uid: doc.id,
      ...doc.data(),
    } as User)
  })

  console.log(`Fetched ${users.length} users from Firestore`)
  return users
}

export async function updateUserInFirestore(user: User) {
  try {
    const userRef = doc(db, 'user', user.uid)
    await updateDoc(userRef, {
      staffId: user.staffId ?? null,
      role: user.role,
    })
    console.log('User updated in Firestore:', user.email)
  } catch (error) {
    console.error('❌ Failed to update user:', error)
    throw error
  }
}

// ===========================
// 🔄 STAFF MANAGEMENT SERVICES (Legacy)
// ===========================
// Status: Active but consider migrating to src/services/api/firebase/staff.ts
// These functions handle staff CRUD operations and should be consolidated

export const fetchStaffList = async (): Promise<Staff[]> => {
  try {
    const staffRef = collection(db, 'staffList')
    const q = query(staffRef)

    const querySnapshot = await getDocs(q)

    const staffList: Staff[] = []

    querySnapshot.forEach((doc) => {

      const data = doc.data() as Omit<Staff, 'docId'>
      const staff: Staff = {
        ...data,
        docId: doc.id,       // Firestore doc id
        user_id: data.user_id, // keep your manual iClock id
      }

      staffList.push(staff)
    })

    console.log(`Fetched ${staffList.length} staff members from Firestore`)
    return staffList
  } catch (error) {
    console.error('Error fetching staff list:', error)
    throw error
  }
}

export const fetchStaff = async (staffId: string): Promise<Staff | null> => {
  try {
    const staffRef = collection(db, 'staffList')
    const q = query(staffRef, where('user_id', '==', staffId))

    const querySnapshot = await getDocs(q)
    if (querySnapshot.empty) {
      console.warn('No staff found with user_id:', staffId)
      return null
    }
    if (querySnapshot.size > 1) {
      console.error(`Duplicate user_id "${staffId}" found. Please resolve.`)
      // choose: either throw, or return the first — throwing is safer:
      throw new Error(`Duplicate user_id "${staffId}" found`)
    }
    const docSnap = querySnapshot.docs[0]
    const data = docSnap.data() as Omit<Staff, 'docId'>
    const staff: Staff = { ...data, docId: docSnap.id }
    staff.docId = docSnap.id
    console.log(`Fetched staff member: ${docSnap.data().name}`)
    return staff



  } catch (error) {
    console.error('Error fetching staff by user_id:', error)
    throw error
  }
}

export const createStaffInFirestore = async (staff: Staff): Promise<Staff> => {
  try {
    if (!staff.user_id) {
      throw new Error('Staff user_id is required to create a record in Firestore')
    }

    // Before creating, check if a document with the same user_id already exists.
    const staffCollectionRef = collection(db, 'staffList')
    const staffQuery = query(staffCollectionRef, where('user_id', '==', staff.user_id))
    const querySnapshot = await getDocs(staffQuery)

    if (!querySnapshot.empty) {
      // A staff with this user_id already exists. Creating a new staff with the same
      // user_id would cause ambiguity. Reject the creation and let the caller handle it.
      throw new Error(`A staff member with user_id "${staff.user_id}" already exists.`)
    }

    // No existing document found — create with an auto-generated id
    const docRef = await addDoc(staffCollectionRef, staff)
    staff.docId = docRef.id
    console.log(`Created staff member in Firestore: ${staff.user_id} (docId=${staff.docId})`)
    return staff
  } catch (error) {
    console.error('Error creating staff member in Firestore:', error)
    throw error
  }
}


export const saveStaffInFirestore = async (staff: Staff): Promise<Staff> => {


  try {
    if (!staff.user_id) {
      throw new Error('Staff user_id is required to save a record in Firestore')
    }

    const staffRef = collection(db, 'staffList')

    // If this object already has a Firestore docId, update that document.
    if (staff.docId) {
      const targetDocRef = doc(db, 'staffList', staff.docId)

      // Ensure the new user_id (if changed) does not belong to a different document
      const conflictQuery = query(staffRef, where('user_id', '==', staff.user_id))
      const conflictSnapshot = await getDocs(conflictQuery)
      if (!conflictSnapshot.empty) {
        const otherDoc = conflictSnapshot.docs[0]
        if (otherDoc.id !== staff.docId) {
          throw new Error(`user_id "${staff.user_id}" is already used by another staff (docId=${otherDoc.id})`)
        }
      }

      await updateDoc(targetDocRef, { ...staff })
      return staff
    }

    // No docId provided: try to find by user_id
    const staffQuery = query(staffRef, where('user_id', '==', staff.user_id))
    const querySnapshot = await getDocs(staffQuery)

    if (!querySnapshot.empty) {
      const existingDocRef = querySnapshot.docs[0].ref
      await updateDoc(existingDocRef, { ...staff })
      // ensure docId is present on the returned object
      staff.docId = existingDocRef.id
      return staff
    }

    // No existing document found — create with an auto-generated id
    const newDocRef = await addDoc(staffRef, staff)
    staff.docId = newDocRef.id
    return staff
  } catch (error) {
    console.error('Error saving staff member in Firestore:', error)
    throw error
  }

}

export const removeStaffFromFirestore  = async (userId: string): Promise<Staff | null> => {
  try {
    if (!userId) {
      throw new Error('Staff ID is required to remove the record')
    }
    const staff = await fetchStaff(userId)
    if (!staff || !staff.docId) {
      throw new Error(`No staff found with user_id "${userId}"`)
    }
    await deleteDoc(doc(db, 'staffList', staff.docId))
    console.log(`Removed: ${userId} - ${staff.name}`)

    return staff

  } catch (error) {
    console.error('Error removing staff member from Firestore:', error)
    throw error
  }
}

// ===========================
// 🔄 ATTENDANCE CORRECTIONS (Legacy)
// ===========================
// Status: Active but should be part of attendance.ts module
// These functions handle attendance correction workflows

export async function submitAttendanceCorrection(data: {
  staffId: string
  date: string
  correctionType: string
  requestedTime: string
  reason: string
}) {
  const correctionRef = collection(db, 'attendanceCorrectionLog')
  await addDoc(correctionRef, {
    staffId: data.staffId,
    date: data.date,
    correctionType: data.correctionType,
    requestedTime: data.requestedTime,
    reason: data.reason,
    status: 'pending',
  })
}

// Approve or reject an existing attendance correction
export async function updateAttendanceCorrectionStatus(
  docId: string,
  status: 'approved' | 'rejected',
  reviewedBy: string,
) {
  const docRef = doc(db, 'attendanceCorrectionLog', docId)
  await updateDoc(docRef, {
    status,
    reviewedBy,
    reviewedAt: new Date(),
  })
}

/**
 * Update an existing attendance‐correction’s fields.
 */
export async function updateAttendanceCorrection(params: {
  id: string
  data: {
    correctionType?: string
    requestedTime?: string
    reason?: string
    status?: string
  }
}) {
  const { id, data } = params
  const docRef = doc(db, 'attendanceCorrectionLog', id)
  await updateDoc(docRef, {
    ...data,
    // optionally: reviewedAt: new Date() if you want timestamps
  })
}

/**
 * Delete an attendance‐correction by its document ID.
 */
export async function deleteAttendanceCorrection(id: string) {
  const docRef = doc(db, 'attendanceCorrectionLog', id)
  await deleteDoc(docRef)
}
