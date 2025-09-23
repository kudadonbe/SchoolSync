// src/composables/useLeaveMapping.ts

import { getMoeLeavesForStaff } from '@/composables/useMoeLeaves'
import type { NormalizedLeave, AppSheetLeaveRecord } from '@/types'
import type { MatchBy } from '@/composables/useMoeLeaves'

/**
 * Returns leave records for a staff member by matching a field (e.g., email) in the leave data.
 * @param staffFieldValue The value to match (e.g., staff email)
 * @param leaveField The field in the leave record to match against (e.g., 'RequestedBy')
 * @returns Array of normalized leave records
 */
export function getLeavesForStaffByField(
  staffFieldValue: string,
  leaveField: MatchBy
): NormalizedLeave[] {
  if (!staffFieldValue) return []
  // Get raw leave records matching the field
  const leaves: AppSheetLeaveRecord[] = getMoeLeavesForStaff(staffFieldValue, leaveField)
  // Normalize for display
  return leaves.map(leave => ({
    id: leave.RequestId,
    idNumber: leave.IdNumber,
    staffName: leave.StaffName,
    leaveType: leave.LeaveType,
    status: leave.Status,
    requestedOn: leave.RequestedOn,
    approvedOn: leave.ApprovedOn,
    startDate: leave.StartDate,
    endDate: leave.EndDate,
    durationDays: typeof leave.DurationDays === 'number' ? leave.DurationDays : null,
    reason: leave.Reason,
    source: 'moeAppSheet' as const,
    raw: leave
  }))
}
