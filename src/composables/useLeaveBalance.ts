import { computed } from 'vue'
import { getMoeLeavesForStaff } from './useMoeLeaves'
import type { Staff, NormalizedLeave } from '@/types'

export interface LeaveBalance {
  annual: { used: number; remaining: number; total: number }
  sickForm: { used: number; remaining: number; total: number }
  sickMc: { used: number; remaining: number; total: number }
  sickTotal: { used: number; remaining: number; total: number }
  family: { used: number; remaining: number; total: number }
  maternity: { used: number; remaining: number; total: number }
  paternity: { used: number; remaining: number; total: number }
  hajj: { used: number; remaining: number; total: number }
  umra: { used: number; remaining: number; total: number }
  specialFamilyHealth: { used: number; remaining: number; total: number }
  bereavement: { used: number; remaining: number; total: number }
  unpaid: { used: number; remaining: number; total: number }
}

export interface LeaveStatistics {
  totalApplications: number
  approvedApplications: number
  pendingApplications: number
  rejectedApplications: number
  totalDaysUsed: number
  currentYearDays: number
  mostUsedLeaveType: string
}

// CSC (Civil Service Commission) leave entitlements based on Maldivian regulations
const CSC_LEAVE_ENTITLEMENTS = {
  annual: 30,              // Annual leave: 30 days per year
  sickTotal: 30,           // Total sick leave allocation: 30 days
  sickForm: 15,            // Sick leave without MC: maximum 15 days per year
  sickMc: 30,              // Sick leave with MC: can use remaining from total (30 - form used)
  family: 10,              // Family Responsibility Leave (FRL): 10 days per year
  maternity: 60,           // Maternity leave: 60 days (can be extended)
  paternity: 30,           // Paternity leave: 30 days
  hajj: 45,                // Hajj leave: 45 days (once in lifetime)
  umra: 15,                // Umra leave: 15 days
  specialFamilyHealth: 30, // Special family health leave: 30 days
  bereavement: 7,          // Bereavement leave: 7 days
  unpaid: 0                // Unpaid leave: no limit but subject to approval
}

/**
 * Calculate the leave year date range for a staff member based on their leave count date
 */
function getLeaveYearRange(staff: Staff): { startDate: Date; endDate: Date; leaveYear: string } {
  const today = new Date()
  let leaveCountDate: Date

  // Priority: leave_count_date > join_date > Jan 1
  if (staff.leave_count_date) {
    // Parse the leave count date (assuming format YYYY-MM-DD or similar)
    leaveCountDate = new Date(staff.leave_count_date)
  } else if (staff.join_date) {
    // Use join date if leave count date is missing
    leaveCountDate = new Date(staff.join_date)
  } else {
    // Default to January 1 if both are missing
    leaveCountDate = new Date(today.getFullYear(), 0, 1) // Jan 1 of current year
  }

  // Extract month and day from the leave count date
  const countMonth = leaveCountDate.getMonth()
  const countDay = leaveCountDate.getDate()

  // Determine the current leave year
  const currentYear = today.getFullYear()
  const thisYearCountDate = new Date(currentYear, countMonth, countDay)

  let leaveYearStart: Date
  let leaveYearEnd: Date

  if (today >= thisYearCountDate) {
    // We're past this year's count date, so current leave year started this year
    leaveYearStart = thisYearCountDate
    leaveYearEnd = new Date(currentYear + 1, countMonth, countDay - 1) // Day before next year's count date
  } else {
    // We haven't reached this year's count date, so current leave year started last year
    leaveYearStart = new Date(currentYear - 1, countMonth, countDay)
    leaveYearEnd = new Date(currentYear, countMonth, countDay - 1) // Day before this year's count date
  }

  const leaveYear = `${leaveYearStart.getFullYear()}-${leaveYearEnd.getFullYear()}`

  return {
    startDate: leaveYearStart,
    endDate: leaveYearEnd,
    leaveYear
  }
}

/**
 * Calculate leave balance for a staff member
 */
export function useLeaveBalance(staff: Staff | null) {
  // Calculate leave year based on staff's leave count date
  const leaveYearInfo = staff ? getLeaveYearRange(staff) : null
  const currentYear = leaveYearInfo?.leaveYear || `${new Date().getFullYear()}`

  const leaveRecords = computed(() => {
    if (!staff || !leaveYearInfo) return []

    const leaves = getMoeLeavesForStaff(staff.name, 'StaffName')

    // Filter for current leave year (based on leave count date) and approved leaves only
    return leaves.filter(leave => {
      const isApproved = leave.Status === 'Complete'

      if (!leave.StartDate) return false

      const leaveDate = new Date(leave.StartDate)
      const isInLeaveYear = leaveDate >= leaveYearInfo.startDate && leaveDate <= leaveYearInfo.endDate

      return isApproved && isInLeaveYear
    })
  })

  const normalizedRecords = computed((): NormalizedLeave[] => {
    return leaveRecords.value.map(leave => ({
      id: leave.RequestId,
      staffName: leave.StaffName,
      leaveType: leave.LeaveType,
      status: leave.Status,
      startDate: leave.StartDate,
      endDate: leave.EndDate,
      durationDays: calculateLeaveDays(leave.StartDate, leave.EndDate),
      requestedOn: leave.RequestedOn,
      approvedOn: leave.ApprovedOn,
      reason: leave.Reason,
      source: 'moeAppSheet'
    }))
  })

  const leaveBalance = computed((): LeaveBalance => {
    const balance: LeaveBalance = {
      annual: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.annual, total: CSC_LEAVE_ENTITLEMENTS.annual },
      sickForm: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.sickForm, total: CSC_LEAVE_ENTITLEMENTS.sickForm },
      sickMc: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.sickTotal, total: CSC_LEAVE_ENTITLEMENTS.sickTotal },
      sickTotal: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.sickTotal, total: CSC_LEAVE_ENTITLEMENTS.sickTotal },
      family: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.family, total: CSC_LEAVE_ENTITLEMENTS.family },
      maternity: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.maternity, total: CSC_LEAVE_ENTITLEMENTS.maternity },
      paternity: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.paternity, total: CSC_LEAVE_ENTITLEMENTS.paternity },
      hajj: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.hajj, total: CSC_LEAVE_ENTITLEMENTS.hajj },
      umra: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.umra, total: CSC_LEAVE_ENTITLEMENTS.umra },
      specialFamilyHealth: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.specialFamilyHealth, total: CSC_LEAVE_ENTITLEMENTS.specialFamilyHealth },
      bereavement: { used: 0, remaining: CSC_LEAVE_ENTITLEMENTS.bereavement, total: CSC_LEAVE_ENTITLEMENTS.bereavement },
      unpaid: { used: 0, remaining: 0, total: 0 }
    }

    // Calculate used days for each leave type
    normalizedRecords.value.forEach(record => {
      const days = record.durationDays || 1
      const leaveType = record.leaveType.toLowerCase()

      if (leaveType.includes('annual')) {
        balance.annual.used += days
      } else if (leaveType.includes('salaam') || leaveType.includes('sick')) {
        // For sick leave, we need to distinguish between form and MC
        if (leaveType.includes('mc') || leaveType.includes('m.c') || leaveType.includes('w/ mc')) {
          balance.sickMc.used += days
        } else {
          balance.sickForm.used += days
        }
        // Add to total sick leave counter
        balance.sickTotal.used += days
      } else if (leaveType.includes('family')) {
        balance.family.used += days
      } else if (leaveType.includes('maternity')) {
        balance.maternity.used += days
      } else if (leaveType.includes('paternity')) {
        balance.paternity.used += days
      } else if (leaveType.includes('hajj')) {
        balance.hajj.used += days
      } else if (leaveType.includes('umra')) {
        balance.umra.used += days
      } else if (leaveType.includes('special') && leaveType.includes('family')) {
        balance.specialFamilyHealth.used += days
      } else if (leaveType.includes('bereavement')) {
        balance.bereavement.used += days
      } else if (leaveType.includes('unpaid') || leaveType.includes('no pay')) {
        balance.unpaid.used += days
      }
    })

    // Calculate remaining days with CSC rules
    balance.annual.remaining = Math.max(0, balance.annual.total - balance.annual.used)
    balance.family.remaining = Math.max(0, balance.family.total - balance.family.used)
    balance.maternity.remaining = Math.max(0, balance.maternity.total - balance.maternity.used)
    balance.paternity.remaining = Math.max(0, balance.paternity.total - balance.paternity.used)
    balance.hajj.remaining = Math.max(0, balance.hajj.total - balance.hajj.used)
    balance.umra.remaining = Math.max(0, balance.umra.total - balance.umra.used)
    balance.specialFamilyHealth.remaining = Math.max(0, balance.specialFamilyHealth.total - balance.specialFamilyHealth.used)
    balance.bereavement.remaining = Math.max(0, balance.bereavement.total - balance.bereavement.used)

    // Sick leave calculations with CSC rules:
    // - Form sick leave: Maximum 15 days per year (max 2 consecutive days)
    // - Total sick leave allocation: 30 days
    // - MC sick leave: Can use remaining days from 30-day total
    // - Combined form + MC cannot exceed 30 days
    const totalSickUsed = balance.sickForm.used + balance.sickMc.used
    balance.sickTotal.used = totalSickUsed
    balance.sickTotal.remaining = Math.max(0, balance.sickTotal.total - totalSickUsed)

    // Form sick leave: limited to 15 days maximum
    balance.sickForm.remaining = Math.max(0, balance.sickForm.total - balance.sickForm.used)

    // MC sick leave: can use remaining days from total allocation
    balance.sickMc.remaining = Math.max(0, balance.sickTotal.total - totalSickUsed)

    return balance
  })

  const leaveStatistics = computed((): LeaveStatistics => {
    const allRecords = normalizedRecords.value
    const approvedRecords = allRecords.filter(r => r.status === 'Complete')
    const pendingRecords = allRecords.filter(r => r.status === 'Pending')
    const rejectedRecords = allRecords.filter(r => r.status === 'Reject')

    // Calculate total days used
    const totalDaysUsed = approvedRecords.reduce((sum, record) =>
      sum + (record.durationDays || 1), 0
    )

    // Find most used leave type
    const leaveTypeCounts: Record<string, number> = {}
    approvedRecords.forEach(record => {
      const type = record.leaveType
      leaveTypeCounts[type] = (leaveTypeCounts[type] || 0) + (record.durationDays || 1)
    })

    const mostUsedLeaveType = Object.keys(leaveTypeCounts).reduce((a, b) =>
      leaveTypeCounts[a] > leaveTypeCounts[b] ? a : b, 'None'
    ) || 'None'

    return {
      totalApplications: allRecords.length,
      approvedApplications: approvedRecords.length,
      pendingApplications: pendingRecords.length,
      rejectedApplications: rejectedRecords.length,
      totalDaysUsed,
      currentYearDays: totalDaysUsed,
      mostUsedLeaveType
    }
  })

  return {
    leaveRecords: normalizedRecords,
    leaveBalance,
    leaveStatistics,
    currentYear,
    leaveYearInfo: leaveYearInfo || null,
    leaveYearRange: leaveYearInfo ? `${leaveYearInfo.startDate.toLocaleDateString()} - ${leaveYearInfo.endDate.toLocaleDateString()}` : null
  }
}

/**
 * Calculate number of days between two dates (inclusive)
 */
function calculateLeaveDays(startDate?: string | null, endDate?: string | null): number {
  if (!startDate) return 1

  const start = new Date(startDate)
  const end = new Date(endDate || startDate)

  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  return diffDays + 1 // Include both start and end dates
}

/**
 * Get leave type category for grouping
 */
export function getLeaveTypeCategory(leaveType: string): string {
  const type = leaveType.toLowerCase()

  if (type.includes('annual')) return 'annual'
  if (type.includes('salaam') || type.includes('sick')) {
    if (type.includes('mc') || type.includes('m.c') || type.includes('w/ mc')) {
      return 'sickMc'
    }
    return 'sickForm'
  }
  if (type.includes('family') && !type.includes('special')) return 'family'
  if (type.includes('maternity')) return 'maternity'
  if (type.includes('paternity')) return 'paternity'
  if (type.includes('hajj')) return 'hajj'
  if (type.includes('umra')) return 'umra'
  if (type.includes('special') && type.includes('family')) return 'specialFamilyHealth'
  if (type.includes('bereavement')) return 'bereavement'
  if (type.includes('unpaid') || type.includes('no pay')) return 'unpaid'

  return 'other'
}

/**
 * Format leave balance for display
 */
export function formatLeaveBalance(balance: LeaveBalance) {
  return Object.entries(balance)
    .filter(([key]) => key !== 'sickMc') // Don't show sickMc separately, it's included in sickTotal
    .map(([key, value]) => ({
      type: key,
      label: formatLeaveTypeLabel(key),
      used: value.used,
      remaining: value.remaining,
      total: value.total,
      percentage: value.total > 0 ? Math.round((value.used / value.total) * 100) : 0
    }))
}

/**
 * Format leave type labels for display
 */
function formatLeaveTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    annual: 'Annual Leave',
    sickForm: 'Sick Leave (Form)',
    sickMc: 'Sick Leave (MC)',
    sickTotal: 'Sick Leave (Total)',
    family: 'Family Responsibility Leave (FRL)',
    maternity: 'Maternity Leave',
    paternity: 'Paternity Leave',
    hajj: 'Hajj Leave',
    umra: 'Umra Leave',
    specialFamilyHealth: 'Special Family Health Leave',
    bereavement: 'Bereavement Leave',
    unpaid: 'Unpaid Leave'
  }

  return labels[type] || type
}
