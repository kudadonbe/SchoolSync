<template>
  <div class="bg-gray-50 dark:bg-gray-900 min-h-screen">
    <!-- Header -->
    <div class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-4">
      <div class="flex justify-between items-center">
        <h1 class="text-xl font-semibold text-green-800 dark:text-green-400">Attendance Records</h1>
        <div class="flex gap-2">
          <button
            @click="confirmForceFetch"
            :disabled="!selectedUserId"
            class="p-2 bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200 rounded-full hover:bg-emerald-300 dark:hover:bg-emerald-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 transition-colors cursor-pointer"
            title="Force fetch full range (bypass cache)"
          >
            <ArrowPathIcon class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <div class="p-4 space-y-4">
      <!-- Staff Information & Period Summary -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AttendanceStaffSelector
          :selectedUserId="selectedUserId"
          @updateUser="updateUser"
        />
        <AttendancePeriodSummary
          :selectedUserId="selectedUserId"
          :startDate="startDate"
          :endDate="endDate"
          :summary="attendanceSummaryWithWorkingDays"
        />
      </div>

      <!-- Date Range Controls -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
        <h3 class="text-lg font-semibold text-green-700 dark:text-green-400 mb-4">Date Range</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">From Date</label>
            <input
              v-model="startDate"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">To Date</label>
            <input
              v-model="endDate"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div class="flex flex-col md:flex-row gap-2 w-full">
            <div class="flex-1">
              <div class="flex items-center mb-2 md:mb-1">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Current</label>
                <div class="flex-1 border-b border-gray-300 dark:border-gray-600 ml-2"></div>
              </div>
              <div class="flex gap-2">
                <button
                  @click="setCurrentMonth"
                  class="w-full px-3 py-2 text-sm rounded-md bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-400 border border-green-100 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors font-semibold"
                  title="Current month"
                >
                  Month
                </button>
                <button
                  @click="setNormalYear"
                  class="w-full px-3 py-2 text-sm rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 border border-blue-100 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors font-semibold"
                  title="Calendar year (Jan-Dec)"
                >
                  Year
                </button>
              </div>
            </div>
            <div class="flex-1">
              <div class="flex items-center mb-2 md:mb-1">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Payable</label>
                <div class="flex-1 border-b border-gray-300 dark:border-gray-600 ml-2"></div>
              </div>
              <div class="flex gap-2">
                <button
                  @click="setPayablePeriod"
                  class="w-full px-3 py-2 text-sm rounded-md bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 border border-yellow-100 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors font-semibold"
                  title="Payable period (last month 16th to this month 15th)"
                >
                  Month
                </button>
                <button
                  @click="setServedYear"
                  class="w-full px-3 py-2 text-sm rounded-md bg-purple-50 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400 border border-purple-100 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors font-semibold"
                  title="Served year (from leave count date)"
                >
                  Year
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Attendance Records -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div class="px-4 py-3 bg-green-50 dark:bg-green-900/20 border-b border-green-200 dark:border-green-800">
          <h3 class="text-lg font-semibold text-green-700 dark:text-green-400">Attendance Records</h3>
        </div>

        <div v-if="!selectedUserId" class="text-center py-12">
          <CalendarDaysIcon class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h3 class="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No Staff Selected</h3>
          <p class="text-gray-500 dark:text-gray-400">Please select a staff member to view attendance records.</p>
        </div>

        <div v-else-if="attendanceRecords.length === 0" class="text-center py-12">
          <CalendarDaysIcon class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h3 class="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No Records Found</h3>
          <p class="text-gray-500 dark:text-gray-400">No attendance records found for the selected period.</p>
        </div>

        <!-- Mobile and Desktop Views -->
        <AttendanceMobileView v-else :attendance-records="attendanceRecords" />
        <AttendanceDesktopView :attendance-records="attendanceRecords" />

        <!-- Footer -->
        <div v-if="attendanceRecords.length > 0" class="px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
          <div class="text-sm text-green-700 dark:text-green-400 text-center font-medium">
            Showing {{ attendanceDaysWithRecordsCount }} records from {{ formatDate(startDate) }} to {{ formatDate(endDate) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { CalendarDaysIcon, ArrowPathIcon } from '@heroicons/vue/24/outline'

import { useDataStore } from '@/stores/dataStore'
import { useAttendanceStore } from '@/stores/data/attendance'
import { useAttendanceCorrectionsStore } from '@/stores/data/attendanceCorrections'
import { useLeaveRecordsStore } from '@/stores/data/leaveRecords'
import {
  useDateRange,
  formatDateLocal,
  getCurrentMonth,
  getCurrentYear,
  getPayablePeriod,
  formatTimeHHMMSS,
  calculateWorkingHours,
  calculateEarlyMinutes,
  getScheduledInTime,
  getScheduledOutTime,
  calculateLateMinutes,
  getHolidayName,
  isHoliday,
  isAcademicBreak,
  getAcademicBreakName,
  isWeekend,
  determineAttendanceStatus
} from '@/utils'
import { getLeaveRecordsForStaff } from '@/utils/leaveHelpers'
import { getUserAndEmailForStaff } from '@/composables/useStaffUserEmail'

import type { DailyContextualRecord, BreakTime, User } from '@/types'

import AttendanceStaffSelector from '@/components/hr/attendance/AttendanceStaffSelector.vue'
import AttendancePeriodSummary from '@/components/hr/attendance/AttendancePeriodSummary.vue'
import AttendanceMobileView from '@/components/hr/attendance/AttendanceMobileView.vue'
import AttendanceDesktopView from '@/components/hr/attendance/AttendanceDesktopView.vue'

// Props
const props = defineProps<{ selectedUserId: string | null }>()

// Emits
const emit = defineEmits<{
  updateUser: [userId: string]
}>()

// Stores
const dataStore = useDataStore()
const attendanceDataStore = useAttendanceStore()
const attendanceCorrectionDataStore = useAttendanceCorrectionsStore()
const leaveStore = useLeaveRecordsStore()

const { staffList, dutyRoster, attendancePolicies } = storeToRefs(dataStore)
const { logs: attendanceLogsList } = storeToRefs(attendanceDataStore)
const { corrections: attendanceCorrections } = storeToRefs(attendanceCorrectionDataStore)
const { syncedRecords: leaveRecords } = storeToRefs(leaveStore)

// Date range
const { from, to } = useDateRange()
const startDate = ref(from)
const endDate = ref(to)

// User list for email mapping
const users = ref<User[]>([])

const selectedStaff = computed(() => {
  if (!props.selectedUserId) return null
  return staffList.value.find(s => s.user_id === props.selectedUserId) || null
})

const mappedUserAndEmail = computed(() => {
  if (!selectedStaff.value) return { user: null, email: null }
  return getUserAndEmailForStaff(selectedStaff.value.user_id, users.value)
})

const allLeaves = computed(() => {
  if (!mappedUserAndEmail.value.email || !selectedStaff.value) {
    return []
  }

  // Use the real leave store data and filter for this staff member
  const staffLeaves = getLeaveRecordsForStaff(
    selectedStaff.value,
    users.value,
    leaveRecords.value
  )

  const approvedLeaves = staffLeaves.filter(record => record.Status === 'Complete')

  return approvedLeaves
})

const leaveDateMap = computed(() => {
  const map: Record<string, string> = {}

  for (const leave of allLeaves.value) {
    if (leave.Status !== 'Complete' || !leave.StartDate) {
      continue
    }

    // Parse dates - handle DD/MM/YYYY format from AppSheet
    let start: Date
    let end: Date

    try {
      // Check if date is in DD/MM/YYYY format
      if (leave.StartDate.includes('/')) {
        const [day, month, year] = leave.StartDate.split('/')
        start = new Date(parseInt(year), parseInt(month) - 1, parseInt(day)) // Month is 0-based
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

      // Validate dates
      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        continue
      }
    } catch {
      continue
    }

    const cur = new Date(start)
    while (cur <= end) {
      const key = formatDateLocal(cur)
      map[key] = leave.LeaveType
      cur.setDate(cur.getDate() + 1)
    }
  }

  return map
})

const leaveReasonMap = computed(() => {
  const map: Record<string, string> = {}
  for (const leave of allLeaves.value) {
    if (leave.Status !== 'Complete' || !leave.StartDate) continue

    try {
      // Parse dates - handle DD/MM/YYYY format from AppSheet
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
})

const completeLeaveDateSet = computed(() => {
  const set = new Set<string>()
  for (const leave of allLeaves.value) {
    if (leave.Status !== 'Complete' || !leave.StartDate) continue

    try {
      // Parse dates - handle DD/MM/YYYY format from AppSheet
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
})

// Generate date range
const dateRange = computed(() => {
  const dates: string[] = []
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)

  const current = new Date(start)
  while (current <= end) {
    dates.push(formatDateLocal(current))
    current.setDate(current.getDate() + 1)
  }

  return dates
})

// Enhanced attendance records with leave integration
const attendanceRecords = computed((): DailyContextualRecord[] => {
  if (!props.selectedUserId) return []

  return dateRange.value.map(date => {
    // Get attendance logs for this date - DisplayAttendanceRecord has user_id, not staffId
    const attendanceLogsForDate = attendanceLogsList.value.filter(log =>
      log.user_id === props.selectedUserId && log.date === date
    )

    // Get leave information for this date, but only keep if COMPLETE
    const isCompleteLeave = completeLeaveDateSet.value.has(date)
    const leaveLabel = isCompleteLeave ? leaveDateMap.value[date] : undefined
    const leaveReason = isCompleteLeave ? leaveReasonMap.value[date] : undefined

    // Get corrections for this date - AttendanceCorrectionLog has staffId
    const corrections = attendanceCorrections.value.filter(correction =>
      correction.staffId === props.selectedUserId && correction.date === date
    )

    // Process attendance logs to extract check-in/out times and breaks
    const checkInLog = attendanceLogsForDate.find(log =>
      log.status === 'CHECK IN' || log.status === 'OVERTIME IN'
    )
    const checkOutLog = attendanceLogsForDate.find(log =>
      log.status === 'CHECK OUT' || log.status === 'OVERTIME OUT'
    )

    // Extract break times
    let breaks: BreakTime[] = attendanceLogsForDate
      .filter(log => log.status === 'BREAK IN' || log.status === 'BREAK OUT')
      .map(log => ({
        time: formatTimeHHMMSS(log.time),
        type: log.status === 'BREAK IN' ? 'IN' as const : 'OUT' as const,
        corrected: false
      }))
      .sort((a, b) => a.time.localeCompare(b.time))

    // Overlay break corrections (both approved and pending)
    corrections.forEach(c => {
      if (c.correctionType === 'breakIn' || c.correctionType === 'breakOut') {
        breaks.push({
          time: formatTimeHHMMSS(c.requestedTime),
          type: c.correctionType === 'breakIn' ? 'IN' : 'OUT',
          corrected: c.status !== 'approved', // Only show color if not approved
        })
      }
    })
    breaks = breaks.sort((a, b) => a.time.localeCompare(b.time))

    // Calculate working hours and late/early using policy & roster
    let workingHours = '--:--'
    let lateMinutes = 0
    let earlyMinutes = 0
    let inTimeStr: string | undefined = checkInLog?.time ? formatTimeHHMMSS(checkInLog.time) : undefined
    let outTimeStr: string | undefined = checkOutLog?.time ? formatTimeHHMMSS(checkOutLog.time) : undefined
    let correctedIn = false
    let correctedOut = false

    // Overlay check-in/out corrections (both approved and pending)
    const checkInCorrection = corrections.find(c => c.correctionType === 'checkIn')
    if (checkInCorrection) {
      inTimeStr = formatTimeHHMMSS(checkInCorrection.requestedTime)
      correctedIn = checkInCorrection.status !== 'approved' // Only show color if not approved
    }
    const checkOutCorrection = corrections.find(c => c.correctionType === 'checkOut')
    if (checkOutCorrection) {
      outTimeStr = formatTimeHHMMSS(checkOutCorrection.requestedTime)
      correctedOut = checkOutCorrection.status !== 'approved' // Only show color if not approved
    }

    if (inTimeStr && outTimeStr) {
      workingHours = calculateWorkingHours(inTimeStr, outTimeStr, breaks, date)
      // Calculate late/early using roster + policy
      const scheduledIn = getScheduledInTime(
        props.selectedUserId!,
        date,
        inTimeStr || '',
        dutyRoster.value,
        staffList.value,
      ) // HH:mm
      const scheduledOut = getScheduledOutTime(scheduledIn) // HH:mm

      // Late minutes with grace
      lateMinutes = calculateLateMinutes(
        scheduledIn,
        inTimeStr.substring(0, 5),
        attendancePolicies.value.late.grace_period_minutes,
      )

      // Early minutes (before scheduled out)
      earlyMinutes = calculateEarlyMinutes(scheduledOut, outTimeStr.substring(0, 5))
    }

    // Check if it's a holiday or weekend (Fri/Sat)
    // Check for regular holidays and academic breaks separately
    const regularHoliday = isHoliday(
      date,
      dutyRoster.value.publicHolidays,
      dutyRoster.value.specialHolidays,
    )

    // Check for academic breaks (display for everyone)
    const isAcademicBreakPeriod = isAcademicBreak(
      date,
      dutyRoster.value.academicBreaks || []
    )

    const regularHolidayName = getHolidayName(
      date,
      dutyRoster.value.publicHolidays,
      dutyRoster.value.specialHolidays,
    )

    const academicBreakName = getAcademicBreakName(
      date,
      dutyRoster.value.academicBreaks || []
    )

    // Combined holiday status and name
    const holiday = regularHoliday || isAcademicBreakPeriod
    const holidayName = regularHolidayName || academicBreakName
    const weekend = isWeekend(date)

    // Determine status using helper function
    const todayISO = formatDateLocal(new Date())
    const status = determineAttendanceStatus({
      leaveLabel,
      inTimeStr,
      outTimeStr,
      lateMinutes,
      regularHoliday,
      isAcademicBreakPeriod,
      isWeekend: weekend,
      staffType: selectedStaff.value?.staff_type,
      date,
      todayISO
    })

    // Row message (merged cell UI)
    let rowMessage: string | undefined
    let rowMessageType: 'leave' | 'absent' | 'holiday' | 'no_record' | 'academic_break' | undefined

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
        duration: 1, // This could be calculated from leave records
        reason: leaveReason
      } : undefined,
      corrections: corrections.length > 0 ? corrections : undefined,
      correctionMessages: correctionMessages.length > 0 ? correctionMessages : undefined,
      attendanceLog: checkInLog || checkOutLog ? {
        id: checkInLog?.id || checkOutLog?.id,
        user_id: props.selectedUserId!,
        date,
        time: inTimeStr || outTimeStr || '',
        status: (checkInLog?.status || checkOutLog?.status || '') as string
      } : undefined,
      rowMessage,
      rowMessageType,

      // NEW: Required fields for DailyContextualRecord
      staffContext: {
        type: selectedStaff.value?.staff_type || 'Unknown',
        userId: props.selectedUserId!,
        name: selectedStaff.value?.name,
        department: selectedStaff.value?.department,
        position: selectedStaff.value?.position,
        // TODO: Add these fields when available in Staff interface
        // isLeadingStaff: selectedStaff.value?.isLeading || false,
        // yearsOfService: selectedStaff.value?.yearsOfService
      },

      attendanceContext: {
        hasCheckIn: Boolean(inTimeStr),
        hasCheckOut: Boolean(outTimeStr),
        isPresent: Boolean(inTimeStr || outTimeStr),
        isWorking: Boolean(inTimeStr || outTimeStr),
        workDuration: workingHours !== '--:--' ? workingHours : undefined,
        isOvertime: lateMinutes < 0, // Negative late means early, could indicate overtime
        isEarlyStart: lateMinutes < 0,
        hasBreaks: breaks.length > 0,
        workPattern: !inTimeStr && !outTimeStr ? undefined :
                    workingHours === '--:--' ? 'partial' :
                    lateMinutes < 0 ? 'overtime' : 'full_day'
      },

      // NEW: Enhanced holiday information
      holidayInfo: holiday ? {
        name: holidayName || 'Holiday',
        type: isAcademicBreakPeriod ? 'academic_break' as const : 'public' as const,
        category: isAcademicBreakPeriod ? 'academic' : 'general',
        isAcademicBreak: isAcademicBreakPeriod,
        academicBreakName: isAcademicBreakPeriod ? (academicBreakName || undefined) : undefined
      } : undefined
    }
  })
})

// Attendance summary with working days calculation
const attendanceSummaryWithWorkingDays = computed(() => {
  const summary = {
    present: 0,
    absent: 0,
    noRecord: 0,
    leaves: 0,
    late: 0,
    total: attendanceRecords.value.length,
    workingDays: 0
  }

  attendanceRecords.value.forEach(record => {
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
})

// Count unique days that have at least one attendance record in the selected range
const attendanceDaysWithRecordsCount = computed(() => {
  if (!props.selectedUserId) return 0
  const days = new Set<string>()
  attendanceLogsList.value.forEach((log) => {
    if (
      log.user_id === props.selectedUserId &&
      log.date >= startDate.value &&
      log.date <= endDate.value
    ) {
      days.add(log.date)
    }
  })
  return days.size
})

// Methods
const updateUser = (userId: string) => {
  emit('updateUser', userId)
}

const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString()
}

const refreshData = async (forceAll = false) => {
  if (!props.selectedUserId) return

  if (forceAll) {
    // Force-refresh entire range (bypass cache)
    await Promise.all([
      attendanceDataStore.loadAttendanceLogs(
        props.selectedUserId,
        startDate.value,
        endDate.value,
        true,
      ),
      attendanceCorrectionDataStore.loadCorrections(
        props.selectedUserId,
        startDate.value,
        endDate.value,
        true,
      ),
      leaveStore.loadSyncedLeaveRecords(undefined, undefined, undefined, true)
    ])
  } else {
    // Load full range from cache (no force)
    await Promise.all([
      attendanceDataStore.loadAttendanceLogs(
        props.selectedUserId,
        startDate.value,
        endDate.value,
        false,
      ),
      attendanceCorrectionDataStore.loadCorrections(
        props.selectedUserId,
        startDate.value,
        endDate.value,
        false,
      ),
      leaveStore.loadSyncedLeaveRecords()
    ])

    // Force-refresh today's logs if in range (live data)
    const today = formatDateLocal(new Date())
    if (today >= startDate.value && today <= endDate.value) {
      await Promise.all([
        attendanceDataStore.loadAttendanceLogs(
          props.selectedUserId,
          today,
          today,
          true,
        ),
        attendanceCorrectionDataStore.loadCorrections(
          props.selectedUserId,
          today,
          today,
          true,
        )
      ])
    }
  }
}

// Confirm before force fetch
const confirmForceFetch = () => {
  if (!props.selectedUserId) return;
  const start = new Date(startDate.value);
  const end = new Date(endDate.value);
  const days = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  // Estimate: 4 records per day (check-in, check-out, break-in, break-out)
  const approxRecords = days * 4;
  const msg = `You are about to fetch attendance data for ${days} day${days > 1 ? 's' : ''} (approx. ${approxRecords} records).\nAre you sure you want to proceed?`;
  if (window.confirm(msg)) {
    refreshData(true);
  }
}

// Quick date filter methods
const setPayablePeriod = () => {
  const { start, end } = getPayablePeriod()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}

const setCurrentMonth = () => {
  const { start, end } = getCurrentMonth()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}

const setServedYear = () => {
  // For served year, we'll use the staff's leave count date if available
  // Otherwise, default to 12 months from today's date
  const today = new Date()

  // Try to get leave count date from staff record (if available)
  let leaveCountDate = today
  if (selectedStaff.value?.leave_count_date) {
    leaveCountDate = new Date(selectedStaff.value.leave_count_date)
  }

  // If leave count date is in the future, use previous year's date
  if (leaveCountDate > today) {
    leaveCountDate.setFullYear(leaveCountDate.getFullYear() - 1)
  }

  const start = new Date(leaveCountDate)
  const end = new Date(leaveCountDate)
  end.setFullYear(end.getFullYear() + 1)
  end.setDate(end.getDate() - 1) // 12 months minus 1 day

  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}

const setNormalYear = () => {
  const { start, end } = getCurrentYear()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}

// Watch for staff changes
watch(() => props.selectedUserId, async () => {
  if (props.selectedUserId) {
    await leaveStore.loadSyncedLeaveRecords() // Load leave data for new staff
    await refreshData(false)
  }
})

// Watch for date range changes
watch([startDate, endDate], async () => {
  if (props.selectedUserId) {
    await refreshData(false)
  }
})

// Initialize
onMounted(async () => {
  users.value = await dataStore.getUserList()

  // Load leave records for the selected staff
  if (props.selectedUserId) {
    await leaveStore.loadSyncedLeaveRecords()
    await refreshData(false)
  }
})
</script>
