import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useDataStore } from '@/stores/dataStore'
import { useAttendanceStore } from '@/stores/data/attendance'
import { useAttendanceCorrectionsStore } from '@/stores/data/attendanceCorrections'
import { useLeaveRecordsStore } from '@/stores/data/leaveRecords'
import { getLeaveRecordsForStaff } from '@/utils/leaveHelpers'
import {
  formatDateLocal,
  formatTimeHHMMSS,
  calculateWorkingHours,
  calculateEarlyMinutes,
  getScheduledInTime,
  getScheduledOutTime,
  getWorkSchedulePolicyForDate,
  calculateLateMinutes,
  getHolidayName,
  isHoliday,
  isAcademicBreak,
  getAcademicBreakName,
  isWeekend,
  determineAttendanceStatus,
  cleanDisplayAttendanceLogs,
  parseTimeToMinutes
} from '@/utils'
import { getUserAndEmailForStaff } from '@/composables/useStaffUserEmail'
import type { DailyContextualRecord, BreakTime, Staff, User } from '@/types'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'

/**
 * Composable for complex attendance calculations and data processing
 * Extracted from EnhancedAttendanceSheet for reusability
 */
export function useAttendanceCalculations() {
  // Stores
  const dataStore = useDataStore()
  const attendanceDataStore = useAttendanceStore()
  const attendanceCorrectionDataStore = useAttendanceCorrectionsStore()
  const leaveStore = useLeaveRecordsStore()

  const { staffList, dutyRoster, attendancePolicies } = storeToRefs(dataStore)
  const { logs: attendanceLogsList } = storeToRefs(attendanceDataStore)
  const { corrections: attendanceCorrections } = storeToRefs(attendanceCorrectionDataStore)
  const { syncedRecords: leaveRecords } = storeToRefs(leaveStore)

  // Reactive state
  const loading = ref(false)
  const error = ref<string | null>(null)
  const users = ref<User[]>([])

  // Initialize users list
  const initializeUsers = async () => {
    try {
      users.value = await dataStore.getUserList()
    } catch (err) {
      error.value = 'Failed to load users list'
      console.error('Error loading users:', err)
    }
  }

  // Generate date range from start to end
  const generateDateRange = (startDate: string, endDate: string): string[] => {
    const dates: string[] = []
    const start = new Date(startDate)
    const end = new Date(endDate)

    const current = new Date(start)
    while (current <= end) {
      dates.push(formatDateLocal(current))
      current.setDate(current.getDate() + 1)
    }

    return dates
  }

  // Get staff by user ID
  const getSelectedStaff = (userId: string | null) => {
    if (!userId) return null
    return staffList.value.find(s => s.user_id === userId) || null
  }

  // Get user and email mapping for staff
  const getMappedUserAndEmail = (staff: Staff | null) => {
    if (!staff) return { user: null, email: null }
    return getUserAndEmailForStaff(staff.user_id, users.value)
  }

  // Get all approved leaves for staff
  const getAllLeaves = (staff: Staff | null, userEmail: string | null) => {
    if (!userEmail || !staff) return []

    const staffLeaves = getLeaveRecordsForStaff(
      staff,
      users.value,
      leaveRecords.value
    )

    return staffLeaves.filter(record => record.Status === 'Complete')
  }

  // Create leave date map
  const createLeaveDateMap = (leaves: AppSheetLeaveRecord[]): Record<string, string> => {
    const map: Record<string, string> = {}

    for (const leave of leaves) {
      if (leave.Status !== 'Complete' || !leave.StartDate) continue

      try {
        let start: Date
        let end: Date

        // Parse dates - handle DD/MM/YYYY format from AppSheet
        if (leave.StartDate.includes('/')) {
          const [day, month, year] = leave.StartDate.split('/')
          start = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
        } else {
          start = new Date(leave.StartDate)
        }

        if (leave.EndDate) {
          if (leave.EndDate.includes('/')) {
            const [day, month, year] = leave.EndDate.split('/')
            end = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
          } else {
            end = new Date(leave.EndDate)
          }
        } else {
          end = start
        }

        if (isNaN(start.getTime()) || isNaN(end.getTime())) continue

        const cur = new Date(start)
        while (cur <= end) {
          const key = formatDateLocal(cur)
          map[key] = leave.LeaveType
          cur.setDate(cur.getDate() + 1)
        }
      } catch {
        continue
      }
    }

    return map
  }

  // Create leave reason map
  const createLeaveReasonMap = (leaves: AppSheetLeaveRecord[]): Record<string, string> => {
    const map: Record<string, string> = {}

    for (const leave of leaves) {
      if (leave.Status !== 'Complete' || !leave.StartDate) continue

      try {
        let start: Date
        let end: Date

        if (leave.StartDate.includes('/')) {
          const [day, month, year] = leave.StartDate.split('/')
          start = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
        } else {
          start = new Date(leave.StartDate)
        }

        if (leave.EndDate) {
          if (leave.EndDate.includes('/')) {
            const [day, month, year] = leave.EndDate.split('/')
            end = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
          } else {
            end = new Date(leave.EndDate)
          }
        } else {
          end = start
        }

        if (isNaN(start.getTime()) || isNaN(end.getTime())) continue

        const cur = new Date(start)
        while (cur <= end) {
          const key = formatDateLocal(cur)
          map[key] = leave.Reason || ''
          cur.setDate(cur.getDate() + 1)
        }
      } catch {
        // Skip invalid dates silently
      }
    }

    return map
  }

  // Create complete leave date set
  const createCompleteLeaveDateSet = (leaves: AppSheetLeaveRecord[]): Set<string> => {
    const set = new Set<string>()

    for (const leave of leaves) {
      if (leave.Status !== 'Complete' || !leave.StartDate) continue

      try {
        let start: Date
        let end: Date

        if (leave.StartDate.includes('/')) {
          const [day, month, year] = leave.StartDate.split('/')
          start = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
        } else {
          start = new Date(leave.StartDate)
        }

        if (leave.EndDate) {
          if (leave.EndDate.includes('/')) {
            const [day, month, year] = leave.EndDate.split('/')
            end = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
          } else {
            end = new Date(leave.EndDate)
          }
        } else {
          end = start
        }

        if (isNaN(start.getTime()) || isNaN(end.getTime())) continue

        const cur = new Date(start)
        while (cur <= end) {
          set.add(formatDateLocal(cur))
          cur.setDate(cur.getDate() + 1)
        }
      } catch {
        // Skip invalid dates silently
      }
    }

    return set
  }

  // Helper function to get first check-in and last check-out using business logic
  const getFirstInLastOut = (cleanedLogs: { time: string; status: string; id?: string; user_id?: string; date?: string }[]) => {
    // Sort by time
    const sorted = [...cleanedLogs].sort((a, b) => a.time.localeCompare(b.time))

    // Get check-ins and check-outs
    const checkIns = sorted.filter(log =>
      log.status === 'CHECK IN' || log.status === 'OVERTIME IN'
    )
    const checkOuts = sorted.filter(log =>
      log.status === 'CHECK OUT' || log.status === 'OVERTIME OUT'
    )

    return {
      firstCheckIn: checkIns[0], // FIFO - First entry (can't punch in without being there)
      lastCheckOut: checkOuts[checkOuts.length - 1] // LIFO - Last exit (can't punch after leaving)
    }
  }

  /**
   * Main function to calculate DailyContextualRecord array
   */
  const calculateDailyContextualRecords = (
    userId: string | null,
    startDate: string,
    endDate: string
  ): DailyContextualRecord[] => {
    if (!userId) return []

    // Get staff and user data
    const selectedStaff = getSelectedStaff(userId)
    const mappedUserAndEmail = getMappedUserAndEmail(selectedStaff)
    const allLeaves = getAllLeaves(selectedStaff, mappedUserAndEmail.email)

    // Create leave mappings
    const leaveDateMap = createLeaveDateMap(allLeaves)
    const leaveReasonMap = createLeaveReasonMap(allLeaves)
    const completeLeaveDateSet = createCompleteLeaveDateSet(allLeaves)

    // Generate date range
    const dateRange = generateDateRange(startDate, endDate)

    return dateRange.map(date => {
      // Get attendance logs for this date
      const attendanceLogsForDate = attendanceLogsList.value.filter(log =>
        log.user_id === userId && log.date === date
      )

      // Get leave information for this date
      const isCompleteLeave = completeLeaveDateSet.has(date)
      const leaveLabel = isCompleteLeave ? leaveDateMap[date] : undefined
      const leaveReason = isCompleteLeave ? leaveReasonMap[date] : undefined

      // Get corrections for this date
      const corrections = attendanceCorrections.value.filter(correction =>
        correction.staffId === userId && correction.date === date
      )

      // ✅ Use existing helpers with controlled configuration for predictable results
      const correctionLogs = corrections.length > 0 ? corrections : []

      // Step 1: Use cleanDisplayAttendanceLogs with minimal processing
      const cleanedResult = cleanDisplayAttendanceLogs(
        attendanceLogsForDate,
        correctionLogs,
        180, // 3 minutes threshold (180 seconds) as requested
        true, // skipCancellation = true (don't remove opposite pairs)
        true  // skipNoiseFilter = true (don't apply smart sequence logic)
      )

      // Step 2: Get first check-in and last check-out from cleaned logs using business logic
      const { firstCheckIn, lastCheckOut } = getFirstInLastOut([
        ...cleanedResult.iClockLog,
        ...cleanedResult.correctionLog
      ])

      // Step 3: Extract breaks from cleaned logs and apply business logic deduplication
      const allCleanedLogs = [...cleanedResult.iClockLog, ...cleanedResult.correctionLog]
      const breakPunches = allCleanedLogs
        .filter(log => log.status === 'BREAK IN' || log.status === 'BREAK OUT')
        .sort((a, b) => a.time.localeCompare(b.time))

      // Apply business logic deduplication for breaks within 3-minute threshold
      const deduplicatedBreaks: BreakTime[] = []
      const THRESHOLD_MINUTES = 3

      for (const punch of breakPunches) {
        const punchTime = punch.time
        const punchMinutes = parseTimeToMinutes(punchTime)
        const punchType = punch.status === 'BREAK IN' ? 'IN' : 'OUT'

        const existingIndex = deduplicatedBreaks.findIndex(existing => {
          const existingMinutes = parseTimeToMinutes(existing.time)
          return Math.abs(punchMinutes - existingMinutes) <= THRESHOLD_MINUTES &&
                 existing.type === punchType
        })

        if (existingIndex === -1) {
          // No duplicate found, add new punch
          deduplicatedBreaks.push({
            time: punchTime,
            type: punchType as 'IN' | 'OUT',
            corrected: false
          })
        } else {
          // Apply business logic for duplicates within 3 minutes
          const existing = deduplicatedBreaks[existingIndex]

          if (punchType === 'OUT') {
            // BREAK OUT: Keep LAST (LIFO) - last punch before leaving
            if (punchMinutes > parseTimeToMinutes(existing.time)) {
              existing.time = punchTime
            }
          } else {
            // BREAK IN: Keep FIRST (FIFO) - first punch when arriving
            if (punchMinutes < parseTimeToMinutes(existing.time)) {
              existing.time = punchTime
            }
          }
        }
      }

      const breaks = deduplicatedBreaks.sort((a, b) => a.time.localeCompare(b.time))

      // Now use the results from business logic processing
      const checkInLog = firstCheckIn
      const checkOutLog = lastCheckOut

      // Check holidays and academic breaks first
      const regularHoliday = isHoliday(
        date,
        dutyRoster.value.publicHolidays,
        dutyRoster.value.specialHolidays,
      )

      const isAcademicBreakPeriod = isAcademicBreak(
        date,
        dutyRoster.value.academicBreaks || []
      )

      const weekend = isWeekend(date)

      // Calculate working hours and times
      let workingHours = '--:--'
      let lateMinutes = 0
      let earlyMinutes = 0
      const inTimeStr: string | undefined = checkInLog?.time ? checkInLog.time : undefined
      const outTimeStr: string | undefined = checkOutLog?.time ? checkOutLog.time : undefined
      let correctedIn = false
      let correctedOut = false

      // Check if these came from corrections
      if (cleanedResult.correctionLog.some(log => log === checkInLog)) {
        correctedIn = true
      }
      if (cleanedResult.correctionLog.some(log => log === checkOutLog)) {
        correctedOut = true
      }

      if (inTimeStr && outTimeStr) {
        workingHours = calculateWorkingHours(inTimeStr, outTimeStr, breaks, date)

        // Check if there's a work schedule policy for this date (e.g., Ramadan)
        const currentPolicy = getWorkSchedulePolicyForDate(date, dutyRoster.value.workSchedulePolicies)
        const hasWorkSchedulePolicy = currentPolicy !== null

        // Check if there's a special duty for this date
        const hasSpecialDuty = dutyRoster.value.specialDutys.some(duty =>
          date >= duty.from && date <= duty.to
        )

        // Skip late/early calculations on non-working days UNLESS there's a work schedule policy or special duty
        // Work schedule policies (like Ramadan) override holidays only if explicitly configured
        const policyOverridesHolidays = currentPolicy?.overridesHolidays || false
        const policyOverridesWeekends = currentPolicy?.overridesWeekends || false

        const isNonWorkingDay = (
          (weekend && !(hasWorkSchedulePolicy && policyOverridesWeekends) && !hasSpecialDuty) ||
          (regularHoliday && !(hasWorkSchedulePolicy && policyOverridesHolidays) && !hasSpecialDuty) ||
          (isAcademicBreakPeriod && !hasWorkSchedulePolicy && !hasSpecialDuty)
        )

        if (!isNonWorkingDay) {
          // Calculate late/early using roster + policy
          const scheduledIn = getScheduledInTime(
            userId,
            date,
            inTimeStr || '',
            dutyRoster.value,
            staffList.value,
          )
          const scheduledOut = getScheduledOutTime(scheduledIn, date, dutyRoster.value)

          // Late minutes with grace
          lateMinutes = calculateLateMinutes(
            scheduledIn,
            inTimeStr.substring(0, 5),
            attendancePolicies.value.late.grace_period_minutes,
          )

          // Early minutes
          earlyMinutes = calculateEarlyMinutes(scheduledOut, outTimeStr.substring(0, 5))
        }
        // If it's a non-working day without special duty, lateMinutes and earlyMinutes remain 0
      }

      const regularHolidayName = getHolidayName(
        date,
        dutyRoster.value.publicHolidays,
        dutyRoster.value.specialHolidays,
      )

      const academicBreakName = getAcademicBreakName(
        date,
        dutyRoster.value.academicBreaks || []
      )

      // Combined holiday status
      const holiday = regularHoliday || isAcademicBreakPeriod
      const holidayName = regularHolidayName || academicBreakName

      // Determine status
      const todayISO = formatDateLocal(new Date())
      const status = determineAttendanceStatus({
        leaveLabel,
        inTimeStr,
        outTimeStr,
        lateMinutes,
        regularHoliday,
        isAcademicBreakPeriod,
        isWeekend: weekend,
        staffType: selectedStaff?.staff_type,
        date,
        todayISO
      })

      // Generate correction messages
      const correctionMessages: string[] = []
      corrections.forEach(correction => {
        const timeFormatted = formatTimeHHMMSS(correction.requestedTime)
        const statusText = correction.status === 'approved' ? 'Approved' :
          correction.status === 'pending' ? 'Pending approval' :
            correction.status === 'rejected' ? 'Rejected' : correction.status

        let correctionType = ''
        switch (correction.correctionType) {
          case 'checkIn': correctionType = 'Check-in'; break
          case 'checkOut': correctionType = 'Check-out'; break
          case 'breakIn': correctionType = 'Break-in'; break
          case 'breakOut': correctionType = 'Break-out'; break
          default: correctionType = correction.correctionType
        }

        correctionMessages.push(`${correctionType} correction to ${timeFormatted} (${statusText})`)
      })

      // Helper function to determine work pattern with proper typing
      const getWorkPattern = (): "partial" | "overtime" | "full_day" | "half_day" | undefined => {
        if (!inTimeStr && !outTimeStr) return undefined
        if (workingHours === '--:--') return 'partial'
        if (lateMinutes < 0) return 'overtime'
        return 'full_day'
      }

      return {
        date,
        status,
        inTime: inTimeStr,
        outTime: outTimeStr,
        workingHours,
        lateMinutes,
        earlyMinutes,
        isHoliday: holiday,
        isWeekend: weekend,
        breaks,
        correctedIn,
        correctedOut,
        leaveInfo: (leaveLabel && !inTimeStr && !outTimeStr) ? {
          type: leaveLabel.toLowerCase().replace(/\s+/g, '_'),
          label: leaveLabel,
          duration: 1,
          reason: leaveReason
        } : undefined,
        corrections: corrections.length > 0 ? corrections : undefined,
        correctionMessages: correctionMessages.length > 0 ? correctionMessages : undefined,
        attendanceLog: checkInLog || checkOutLog ? {
          id: checkInLog?.id || checkOutLog?.id,
          user_id: userId,
          date,
          time: inTimeStr || outTimeStr || '',
          status: (checkInLog?.status || checkOutLog?.status || '') as string
        } : undefined,
        rowMessage: undefined,
        rowMessageType: undefined,

        // Staff context
        staffContext: {
          type: selectedStaff?.staff_type || 'Unknown',
          userId: userId,
          name: selectedStaff?.name,
          department: selectedStaff?.department,
          position: selectedStaff?.position,
        },

        // Attendance context
        attendanceContext: {
          hasCheckIn: Boolean(inTimeStr),
          hasCheckOut: Boolean(outTimeStr),
          isPresent: Boolean(inTimeStr || outTimeStr),
          isWorking: Boolean(inTimeStr || outTimeStr),
          workDuration: workingHours !== '--:--' ? workingHours : undefined,
          isOvertime: lateMinutes < 0,
          isEarlyStart: lateMinutes < 0,
          hasBreaks: breaks.length > 0,
          workPattern: getWorkPattern()
        },

        // Holiday information
        holidayInfo: holiday ? {
          name: holidayName || 'Holiday',
          type: isAcademicBreakPeriod ? 'academic_break' as const : 'public' as const,
          category: isAcademicBreakPeriod ? 'academic' : 'general',
          isAcademicBreak: isAcademicBreakPeriod,
          academicBreakName: isAcademicBreakPeriod ? (academicBreakName || undefined) : undefined
        } : undefined
      }
    })
  }

  /**
   * Calculate attendance summary with working days
   */
  const calculateAttendanceSummary = (records: DailyContextualRecord[]) => {
    const summary = {
      present: 0,
      absent: 0,
      noRecord: 0,
      leaves: 0,
      late: 0,
      total: records.length,
      workingDays: 0
    }

    records.forEach(record => {
      // Count working days (exclude holidays)
      if (!record.isHoliday) {
        summary.workingDays++
      }

      switch (record.status) {
        case 'present':
          summary.present++
          break
        case 'late':
          summary.late++
          summary.present++ // Late is still present
          break
        case 'absent':
          summary.absent++
          break
        case 'no_record':
          summary.noRecord++
          break
        case 'leave':
          summary.leaves++
          break
      }
    })

    return summary
  }

  /**
   * Load attendance data for a user and date range
   */
  const loadAttendanceData = async (
    userId: string,
    startDate: string,
    endDate: string,
    forceRefresh = false
  ) => {
    loading.value = true
    error.value = null

    try {
      // Initialize users if not done yet
      if (users.value.length === 0) {
        await initializeUsers()
      }

      // Load data from stores
      await Promise.all([
        attendanceDataStore.loadAttendanceLogs(userId, startDate, endDate, forceRefresh),
        attendanceCorrectionDataStore.loadCorrections(userId, startDate, endDate, forceRefresh),
        leaveStore.loadSyncedLeaveRecords(undefined, undefined, undefined, forceRefresh)
      ])

      // Force-refresh today's data if in range
      const today = formatDateLocal(new Date())
      if (!forceRefresh && today >= startDate && today <= endDate) {
        await Promise.all([
          attendanceDataStore.loadAttendanceLogs(userId, today, today, true),
          attendanceCorrectionDataStore.loadCorrections(userId, today, today, true)
        ])
      }
    } catch (err) {
      error.value = 'Failed to load attendance data'
      console.error('Error loading attendance data:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    // State
    loading,
    error,

    // Main calculation function
    calculateDailyContextualRecords,
    calculateAttendanceSummary,

    // Data loading
    loadAttendanceData,
    initializeUsers,

    // Utility functions
    generateDateRange,
    getSelectedStaff
  }
}
