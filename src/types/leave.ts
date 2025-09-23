import type { FieldValue } from 'firebase/firestore'

// Richer set of leave types mapped from Maldives CSC rules and common statutory leaves.
// Includes the recent 30-day special family health leave and common HR types.
export type LeaveType =
  | 'ANNUAL'
  | 'SICK'
  | 'SICK_MC'
  | 'FRL' // Family Responsibility Leave
  | 'SPECIAL_FAMILY_HEALTH' // e.g. 30-day leave for family health care
  | 'MATERNITY'
  | 'PATERNITY'
  | 'BEREAVEMENT'
  | 'UNPAID'
  | 'SUSPENSION'
  | 'HAJJ'
  | 'UMRA'
  | 'OTHER'

// Workflow status for a leave request
export type LeaveStatus = 'PENDING' | 'APPROVED' | 'DECLINED' | 'CANCELLED'

// Summary status values used by processed attendance logic. These mirror the
// application's existing attendance status literals and are centralized here
// so leave-related statuses (like ANNUAL_LEAVE, HAJJ) are defined alongside
// LeaveType.

export type AttendanceStatus =
  | 'PRESENT'
  | 'ABSENT'
  | 'SL_FORM'
  | 'SL_MC'
  | 'FRL'
  | 'ANNUAL_LEAVE'
  | 'HAJJ'
  | 'UMRA'
  | 'NOPAY_LEAVE'
  | 'SPECIAL_LEAVE'
  | 'MATERNITY_LEAVE'
  | 'PATERNITY_LEAVE'
  | 'BEREAVEMENT_LEAVE'
  | 'SPECIAL_FAMILY_HEALTH_LEAVE'
  | 'OTHER_LEAVE'
  | 'SUSPENDED'

// ========== Summary View Structure ==========
export type AttendanceSummary = {
  daysAttended: number
  slForm: number
  slMc: number
  frl: number
  annualLeave: number
  hajjLeave: number
  umraLeave: number
  nopayLeave: number
  specialLeave: number
  maternityLeave: number
  paternityLeave: number
  bereavementLeave: number
  specialFamilyHealthLeave: number
  otherLeave: number
  suspensionDays: number
  absents: number
}


// Used to track a user's daily status (AttendanceStatus is re-exported above)
export interface AttendanceSummaryRecord {
  user_id: string
  date: string
  status: AttendanceStatus
}

// A date-only leave record (dates as YYYY-MM-DD)
export interface Leave {
  docId?: string
  user_id: string
  type: LeaveType
  startDate: string // format: YYYY-MM-DD (inclusive)
  endDate: string // format: YYYY-MM-DD (inclusive)
  reason?: string
  status: LeaveStatus
  // Whether this leave is paid (can be derived but useful to store per-record)
  paid?: boolean
  // Evidence fields (e.g., medical certificate) — store URLs or storage refs
  evidence?: {
    mcUrl?: string
    attachments?: string[]
  }
  createdAt?: Date | FieldValue
  updatedAt?: Date | FieldValue
  metadata?: Record<string, unknown>
}

// Convenience: leave with guaranteed docId
export type StoredLeave = Leave & { docId: string }



// Normalized shape for AppSheet / external leaves converted for app usage
export interface NormalizedLeave {
  id: string            // RequestId or generated id
  idNumber?: string
  staffName?: string
  leaveType: string
  status: string        // 'Complete' | 'Reject' | 'Pending' etc.
  requestedOn?: string | null // ISO date
  approvedOn?: string | null
  startDate?: string | null   // YYYY-MM-DD
  endDate?: string | null     // YYYY-MM-DD
  durationDays?: number | null
  reason?: string
  source?: 'moeAppSheet' | 'manual' | string
  raw?: unknown           // keep original raw record for debugging
}
