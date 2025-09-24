<template>
  <div class="bg-gray-50 min-h-screen">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-4 py-4">
      <div class="flex justify-between items-center">
  <h1 class="text-xl font-semibold text-green-800">Attendance Records</h1>
        <div class="flex gap-2">
          <button
            @click="() => refreshData(false)"
            :disabled="!selectedUserId"
            class="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 transition-colors text-sm font-medium"
          >
            <ArrowPathIcon class="w-4 h-4 inline mr-1" />
            Refresh
          </button>
          <button
            @click="() => refreshData(true)"
            :disabled="!selectedUserId"
            class="px-3 py-2 bg-emerald-700 text-white rounded-md hover:bg-emerald-800 disabled:bg-gray-400 transition-colors text-sm font-medium"
            title="Force fetch full range (bypass cache)"
          >
            <ArrowPathIcon class="w-4 h-4 inline mr-1" />
            Force Fetch Range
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
      <div class="bg-white rounded-lg shadow-md p-4">
  <h3 class="text-lg font-semibold text-green-700 mb-4">Date Range</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">From Date</label>
            <input
              v-model="startDate"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">To Date</label>
            <input
              v-model="endDate"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
            />
          </div>

          <div class="flex flex-col md:flex-row gap-2 w-full">
            <div class="flex-1">
              <div class="flex items-center mb-2 md:mb-1">
                <label class="block text-sm font-medium text-gray-700">Current</label>
                <div class="flex-1 border-b border-gray-300 ml-2"></div>
              </div>
              <div class="flex gap-2">
                <button
                  @click="setCurrentMonth"
                  class="w-full px-3 py-2 text-sm rounded-md bg-green-50 text-green-800 border border-green-100 hover:bg-green-100 transition-colors font-semibold"
                  title="Current month"
                >
                  Month
                </button>
                <button
                  @click="setNormalYear"
                  class="w-full px-3 py-2 text-sm rounded-md bg-blue-50 text-blue-800 border border-blue-100 hover:bg-blue-100 transition-colors font-semibold"
                  title="Calendar year (Jan-Dec)"
                >
                  Year
                </button>
              </div>
            </div>
            <div class="flex-1">
              <div class="flex items-center mb-2 md:mb-1">
                <label class="block text-sm font-medium text-gray-700">Payable</label>
                <div class="flex-1 border-b border-gray-300 ml-2"></div>
              </div>
              <div class="flex gap-2">
                <button
                  @click="setPayablePeriod"
                  class="w-full px-3 py-2 text-sm rounded-md bg-yellow-50 text-yellow-800 border border-yellow-100 hover:bg-yellow-100 transition-colors font-semibold"
                  title="Payable period (last month 16th to this month 15th)"
                >
                  Month
                </button>
                <button
                  @click="setServedYear"
                  class="w-full px-3 py-2 text-sm rounded-md bg-purple-50 text-purple-800 border border-purple-100 hover:bg-purple-100 transition-colors font-semibold"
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
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="px-4 py-3 bg-green-50 border-b border-green-200">
          <h3 class="text-lg font-semibold text-green-700">Attendance Records</h3>
        </div>

        <div v-if="!selectedUserId" class="text-center py-12">
          <CalendarDaysIcon class="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 class="text-lg font-medium text-gray-900 mb-2">No Staff Selected</h3>
          <p class="text-gray-500">Please select a staff member to view attendance records.</p>
        </div>

        <div v-else-if="attendanceRecords.length === 0" class="text-center py-12">
          <CalendarDaysIcon class="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 class="text-lg font-medium text-gray-900 mb-2">No Records Found</h3>
          <p class="text-gray-500">No attendance records found for the selected period.</p>
        </div>

        <!-- Mobile View -->
        <div v-else class="md:hidden">
          <div v-for="record in attendanceRecords" :key="record.date" class="border-b border-gray-100 p-4" :class="getRowClass(record)">
            <div class="flex justify-between items-start mb-3">
              <div>
                <div :class="[
                  'font-medium',
                  (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
                ]">{{ formatDate(record.date) }}</div>
                <div :class="[
                  'text-sm',
                  (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-500'
                ]">{{ getDayName(record.date) }}</div>
              </div>
              <span :class="getStatusBadgeClass(record.status)" class="px-2 py-1 text-xs font-medium rounded-md">
                {{ getStatusLabel(record.status) }}
              </span>
            </div>

            <!-- Time Information (stacked in order: Check In -> Breaks -> Check Out) -->
            <div class="mb-3 text-sm space-y-3">
              <div v-if="record.inTime">
                <span class="text-gray-500">Check In:</span>
                <div :class="record.correctedIn ? 'text-amber-700' : ''">{{ record.inTime }}</div>
                <div v-if="record.lateMinutes > 0" class="text-xs text-red-500">
                  +{{ record.lateMinutes }}m late
                </div>
              </div>

              <!-- Break Times -->
              <div v-if="record.breaks && record.breaks.length > 0">
                <div class="text-sm text-gray-500 mb-1">Break Times:</div>
                <div class="text-sm">
                  <template v-for="(breakTime, i) in record.breaks" :key="breakTime.time + i">
                    <span :class="breakTime.corrected
                      ? 'text-amber-700'
                      : (breakTime.type==='IN' ? 'text-green-700' : 'text-blue-700')
                    ">{{ breakTime.time }}</span>
                    <span v-if="i < record.breaks.length - 1" class="text-gray-400">, </span>
                  </template>
                </div>
              </div>

              <div v-if="record.outTime">
                <span class="text-gray-500">Check Out:</span>
                <div :class="record.correctedOut ? 'text-amber-700' : ''">{{ record.outTime }}</div>
                <div v-if="record.earlyMinutes > 0" class="text-xs text-orange-500">
                  -{{ record.earlyMinutes }}m early
                </div>
              </div>
            </div>

            <!-- Break Times (legacy position removed; now included above between in/out) -->


            <!-- Leave/Remarks (no correction badge, we color corrected times instead) -->
            <div v-if="record.leaveInfo || record.isHoliday || record.rowMessageType === 'absent'">
              <div v-if="record.leaveInfo" class="mb-2 text-green-700 text-sm">
                <span v-for="line in formatLeaveMessage(record.leaveInfo, true).split('\n')" :key="line">{{ line }}<br v-if="line !== ''"/></span>
              </div>
              <div v-if="record.isHoliday" class="mb-2">
                <span class="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                  Holiday
                </span>
              </div>
              <div v-if="record.rowMessageType === 'absent'" class="text-center text-sm text-red-700">Absent</div>
            </div>
          </div>
        </div>

        <!-- Desktop Table View -->
        <div class="hidden md:block overflow-x-auto">
          <table class="w-full">
            <thead class="bg-green-50 border-b border-green-200">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-semibold text-green-700 uppercase">Day</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-green-700 uppercase">Date</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-green-700 uppercase">Check In</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-green-700 uppercase">Break Times</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-green-700 uppercase">Check Out</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <template v-for="record in attendanceRecords" :key="record.date">
                <!-- Merge across Check In/Out/Breaks/Remarks for Absent and Leave when no punches (not for holiday/weekend) -->
                <tr
                  v-if="(record.rowMessageType === 'leave' || record.rowMessageType === 'absent')
                        && !record.inTime && !record.outTime
                        && (!record.breaks || record.breaks.length === 0)"
                  :class="getRowClass(record)"
                >
                  <!-- Day -->
                  <td class="px-4 py-3 whitespace-nowrap">
                    <div :class="[
                      'text-sm font-medium',
                      (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
                    ]">{{ getDayName(record.date) }}</div>
                  </td>
                  <!-- Date -->
                  <td class="px-4 py-3 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">{{ formatDate(record.date) }}</div>
                  </td>
                  <!-- Merged message cell (Check In + Check Out + Break Times + Remarks) -->
                  <td class="px-4 py-3 text-right text-sm" :colspan="3">
                    <div class="font-medium"
                         :class="{
                           'text-green-700': record.rowMessageType==='leave',
                           'text-orange-700': record.rowMessageType==='absent',
                           'bg-yellow-50': record.rowMessageType==='leave',
                         }"
                         style="border-radius:0.375rem; padding:0.25rem 0.5rem; display:inline-block;">
                      {{ record.rowMessage }}
                    </div>
                  </td>
                </tr>

                <!-- Normal row -->
                <tr v-else :class="getRowClass(record)">
                <!-- Date -->
                <td class="px-4 py-3 whitespace-nowrap">
                  <div :class="[
                    'text-sm font-medium',
                    (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
                  ]">{{ getDayName(record.date) }}</div>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <div :class="[
                    'text-sm font-medium',
                    (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
                  ]">{{ formatDate(record.date) }}</div>
                </td>

                <!-- Check In -->
                <td class="px-4 py-3 whitespace-nowrap text-center text-sm">
                  <div v-if="record.inTime" :class="record.correctedIn ? 'text-amber-700' : ''">
                    {{ record.inTime }}
                    <div v-if="record.lateMinutes > 0" class="text-xs text-red-500">
                      +{{ record.lateMinutes }}m late
                    </div>
                  </div>
                </td>

                <!-- Break Times -->
                <td class="px-4 py-3 text-center text-sm">
                  <div v-if="record.breaks && record.breaks.length > 0" class="text-sm">
                    <template v-for="(breakTime, i) in record.breaks" :key="breakTime.time + i">
                      <span :class="breakTime.corrected
                        ? 'text-amber-700'
                        : (breakTime.type==='IN' ? 'text-green-700' : 'text-blue-700')
                      ">{{ breakTime.time }}</span>
                      <span v-if="i < record.breaks.length - 1" class="text-gray-400">, </span>
                    </template>
                  </div>
                </td>

                <!-- Check Out -->
                <td class="px-4 py-3 whitespace-nowrap text-center text-sm">
                  <div v-if="record.outTime" :class="record.correctedOut ? 'text-amber-700' : ''">
                    {{ record.outTime }}
                    <div v-if="record.earlyMinutes > 0" class="text-xs text-orange-500">
                      -{{ record.earlyMinutes }}m early
                    </div>
                  </div>
                </td>

                <!-- Remarks column removed for normal rows -->
                </tr>
              </template>
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div v-if="attendanceRecords.length > 0" class="px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div class="text-sm text-green-700 text-center font-medium">
            Showing {{ attendanceDaysWithRecordsCount }} records from {{ formatDate(startDate) }} to {{ formatDate(endDate) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template><script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useDataStore } from '@/stores/dataStore'
import { useAttendanceStore } from '@/stores/data/attendance'
import { useAttendanceCorrectionsStore } from '@/stores/data/attendanceCorrections'
import { storeToRefs } from 'pinia'
import { getLeavesForStaffByField } from '@/composables/useLeaveMapping'
// (imports already present above)
import { useDateRange, formatDateLocal, formatDateDDMMYYYY, getCurrentMonth, getCurrentYear, getPayablePeriod } from '@/utils'
import { getScheduledInTime, getScheduledOutTime, calculateLateMinutes, isHoliday } from '@/utils/attendanceHelpers'
import {
  CalendarDaysIcon,
  ArrowPathIcon
} from '@heroicons/vue/24/outline'
import AttendanceStaffSelector from './AttendanceStaffSelector.vue'
import AttendancePeriodSummary from './AttendancePeriodSummary.vue'
import type { AttendanceCorrectionLog } from '@/types'
// import type { AppSheetLeaveRecord } from '@/types/moeAppSheet' // unused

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

const { staffList, dutyRoster, attendancePolicies } = storeToRefs(dataStore)
const { logs: attendanceLogsList } = storeToRefs(attendanceDataStore)
const { corrections: attendanceCorrections } = storeToRefs(attendanceCorrectionDataStore)

// Date range
const { from, to } = useDateRange()
const startDate = ref(from)
const endDate = ref(to)

// Interface for break times and enhanced attendance record
interface BreakTime {
  time: string
  type: 'OUT' | 'IN'
  corrected?: boolean
}

interface EnhancedAttendanceRecord {
  date: string
  status: 'present' | 'absent' | 'leave' | 'holiday' | 'late' | 'weekend' | 'future'
  inTime?: string
  outTime?: string
  workingHours?: string
  lateMinutes: number
  earlyMinutes: number
  isHoliday: boolean
  isWeekend?: boolean
  breaks: BreakTime[]
  correctedIn?: boolean
  correctedOut?: boolean
  leaveInfo?: {
    type: string
    label: string
    duration?: number
    reason?: string
  }
  corrections?: AttendanceCorrectionLog[]
  attendanceLog?: {
    id?: string
    user_id: string
    date: string
    time: string
    status: string
  }
  rowMessage?: string
  rowMessageType?: 'leave' | 'absent' | 'holiday'
}

// Computed properties


// Map user_id to staff, then to user, then get email for leave mapping
// import { useUserStore } from '@/stores/userStore' // File not found, comment out to fix error
// const userStore = useUserStore()
// const { users } = storeToRefs(userStore)

// User lookup by email is disabled due to missing userStore

// Leave mapping by email using shared composable

// Setup user lookup: staff.user_id -> user.staffId -> user.email
import type { User } from '@/types/user'
import { getUserAndEmailForStaff } from '@/composables/useStaffUserEmail'
const users = ref<User[]>([])

onMounted(async () => {
  users.value = await dataStore.getUserList()
})

const selectedStaff = computed(() => {
  if (!props.selectedUserId) return null
  return staffList.value.find(s => s.user_id === props.selectedUserId) || null
})

const mappedUserAndEmail = computed(() => {
  if (!selectedStaff.value) return { user: null, email: null }
  return getUserAndEmailForStaff(selectedStaff.value.user_id, users.value)
})

const allLeaves = computed(() => {
  if (!mappedUserAndEmail.value.email) return []
  return getLeavesForStaffByField(mappedUserAndEmail.value.email, 'RequestedBy')
})

const leaveDateMap = computed(() => {
  const map: Record<string, string> = {}
  for (const leave of allLeaves.value) {
    if (leave.status !== 'Complete' || !leave.startDate) continue
    // Fill all dates in the leave range
    const start = new Date(leave.startDate)
    const end = leave.endDate ? new Date(leave.endDate) : start
    const cur = new Date(start)
    while (cur <= end) {
      const key = formatDateLocal(cur)
      map[key] = leave.leaveType
      cur.setDate(cur.getDate() + 1)
    }
  }
  return map
})

const leaveReasonMap = computed(() => {
  const map: Record<string, string> = {}
  for (const leave of allLeaves.value) {
    if (leave.status !== 'Complete' || !leave.startDate) continue
    const start = new Date(leave.startDate)
    const end = leave.endDate ? new Date(leave.endDate) : start
    const cur = new Date(start)
    while (cur <= end) {
      const key = formatDateLocal(cur)
      map[key] = leave.reason || ''
      cur.setDate(cur.getDate() + 1)
    }
  }
  return map
})

const completeLeaveDateSet = computed(() => {
  const set = new Set<string>()
  for (const leave of allLeaves.value) {
    if (leave.status !== 'Complete' || !leave.startDate) continue
    const start = new Date(leave.startDate)
    const end = leave.endDate ? new Date(leave.endDate) : start
    const cur = new Date(start)
    while (cur <= end) {
      set.add(formatDateLocal(cur))
      cur.setDate(cur.getDate() + 1)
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

// Build a natural-language leave message from leave type/label and optional reason
const formatLeaveMessage = (info?: { type?: string; label?: string; reason?: string }, splitLines = false): string => {
  const raw = (info?.label || info?.type || '').toLowerCase()
  if (!raw) return splitLines ? 'On leave' : 'On leave'

  const has = (s: string) => raw.includes(s)

  let main = ''
  // Professional/natural phrasing for common leave types
  if (has('salaam') && has('mc')) {
    main = 'On medical sick leave (with medical certificate)'
  } else if (has('salaam')) {
    main = 'On medical sick leave'
  } else if (has('sick')) {
    if (has('mc') || has('medical certificate')) main = 'On sick leave (with medical certificate)'
    else if (has('form')) main = 'On sick leave (with form)'
    else main = 'On sick leave'
  } else if (has('family') && has('responsibility')) main = 'On family responsibility leave'
  else if (has('annual')) main = 'On annual leave'
  else if (has('maternity')) main = 'On maternity leave'
  else if (has('paternity')) main = 'On paternity leave'
  else if (has('bereave')) main = 'On bereavement leave'
  else if (has('special') && has('family')) main = 'On special family health leave'
  else if (has('suspension')) main = 'On suspension'
  else if (has('unpaid')) main = 'On unpaid leave'
  else {
    const label = info?.label || info?.type || 'leave'
    main = `On ${label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()} leave`
  }
  const reason = info?.reason && info.reason.trim().length > 0 ? info.reason.trim() : ''
  if (splitLines && reason) {
    return `${main}.\n${reason}`
  } else if (splitLines) {
    return main
  } else if (reason) {
    return `${main}, ${reason}`
  } else {
    return main
  }
}

// Enhanced attendance records with leave integration
const attendanceRecords = computed((): EnhancedAttendanceRecord[] => {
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
    const approvedCorrections = corrections.filter(c => c.status === 'approved')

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
        time: log.time,
        type: log.status === 'BREAK IN' ? 'IN' as const : 'OUT' as const
      }))
      .sort((a, b) => a.time.localeCompare(b.time))

    // Overlay break corrections (approved)
    approvedCorrections.forEach(c => {
      if (c.correctionType === 'breakIn' || c.correctionType === 'breakOut') {
        breaks.push({
          time: c.requestedTime,
          type: c.correctionType === 'breakIn' ? 'IN' : 'OUT',
          corrected: true,
        })
      }
    })
    breaks = breaks.sort((a, b) => a.time.localeCompare(b.time))

  // Calculate working hours and late/early using policy & roster
    let workingHours = '--:--'
    let lateMinutes = 0
    let earlyMinutes = 0
    let inTimeStr: string | undefined = checkInLog?.time
    let outTimeStr: string | undefined = checkOutLog?.time
    let correctedIn = false
    let correctedOut = false

    // Overlay check-in/out corrections (approved)
    const checkInCorrection = approvedCorrections.find(c => c.correctionType === 'checkIn')
    if (checkInCorrection) {
      inTimeStr = checkInCorrection.requestedTime
      correctedIn = true
    }
    const checkOutCorrection = approvedCorrections.find(c => c.correctionType === 'checkOut')
    if (checkOutCorrection) {
      outTimeStr = checkOutCorrection.requestedTime
      correctedOut = true
    }

    if (inTimeStr && outTimeStr) {
      const inTime = new Date(`${date}T${inTimeStr}`)
      const outTime = new Date(`${date}T${outTimeStr}`)
      let diffMs = outTime.getTime() - inTime.getTime()

      // Subtract break time if any
      for (let i = 0; i < breaks.length - 1; i += 2) {
        if (breaks[i].type === 'OUT' && breaks[i + 1]?.type === 'IN') {
          const breakOut = new Date(`${date}T${breaks[i].time}`)
          const breakIn = new Date(`${date}T${breaks[i + 1].time}`)
          diffMs -= (breakIn.getTime() - breakOut.getTime())
        }
      }

      const hours = Math.floor(diffMs / (1000 * 60 * 60))
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
      workingHours = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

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
      const expectedEnd = new Date(`${date}T${scheduledOut}:00`)
      if (outTime < expectedEnd) {
        earlyMinutes = Math.floor((expectedEnd.getTime() - outTime.getTime()) / (1000 * 60))
      }
    }

  // Determine status
  let status: EnhancedAttendanceRecord['status'] = 'absent'
    if (leaveLabel && !inTimeStr && !outTimeStr) {
      status = 'leave'
    } else if (inTimeStr) {
      status = lateMinutes > 0 ? 'late' : 'present'
    }

    // Check if it's a holiday or weekend (Fri/Sat)
    const holiday = isHoliday(
      date,
      dutyRoster.value.publicHolidays,
      dutyRoster.value.specialHolidays,
    )
    const weekend = (() => {
      const d = new Date(date)
      const day = d.getDay() // 0=Sun,1=Mon,...,5=Fri,6=Sat
      return day === 5 || day === 6
    })()

    if (holiday && !inTimeStr && !leaveLabel) {
      status = 'holiday'
    } else if (weekend && !inTimeStr && !leaveLabel) {
      // Do not mark as absent on weekend with no punches
      status = 'weekend'
    }

    // For future dates (no data and no issues), keep row clean (no absent styling)
    const todayISO = formatDateLocal(new Date())
    if (!inTimeStr && !outTimeStr && !leaveLabel && !holiday && !weekend) {
      if (date > todayISO) {
        status = 'future'
      }
    }

    // Row message (merged cell UI)
    let rowMessage: string | undefined
    let rowMessageType: 'leave' | 'absent' | 'holiday' | undefined
    if (leaveLabel && !inTimeStr && !outTimeStr) {
      rowMessage = formatLeaveMessage({ type: leaveLabel.toLowerCase().replace(/\s+/g, '_'), label: leaveLabel, reason: leaveReason })
      rowMessageType = 'leave'
    } else if (holiday) {
      rowMessage = 'Holiday'
      rowMessageType = 'holiday'
    } else if (!checkInLog && !checkOutLog && !weekend) {
      // Only show 'Absent' for today or past dates
      const today = formatDateLocal(new Date())
      if (date <= today) {
        rowMessage = 'Absent'
        rowMessageType = 'absent'
      }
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
        duration: 1, // This could be calculated from leave records
        reason: leaveReason
      } : undefined,
      corrections: corrections.length > 0 ? corrections : undefined,
      attendanceLog: checkInLog || checkOutLog ? {
        id: checkInLog?.id || checkOutLog?.id,
        user_id: props.selectedUserId!,
        date,
        time: inTimeStr || outTimeStr || '',
        status: (checkInLog?.status || checkOutLog?.status || '') as string
      } : undefined,
      rowMessage,
      rowMessageType
    }
  })
})

// Attendance summary with working days calculation
const attendanceSummaryWithWorkingDays = computed(() => {
  const summary = {
    present: 0,
    absent: 0,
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
  try {
    return formatDateDDMMYYYY(dateStr)
  } catch {
    return dateStr
  }
}

const getDayName = (dateStr: string): string => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { weekday: 'long' })
}

const getRowClass = (record: EnhancedAttendanceRecord): string => {
  switch (record.status) {
    case 'leave':
      return 'bg-yellow-50 border-l-4 border-yellow-400'
    case 'absent':
      return 'bg-orange-50 border-l-4 border-orange-400'
    case 'late':
      return 'bg-orange-100 border-l-4 border-orange-300'
    case 'holiday':
      return 'bg-red-100/60 border-l-4 border-red-300'
    case 'weekend':
      return 'bg-red-100/60 border-l-4 border-red-300'
    case 'future':
      return 'hover:bg-gray-50'
    default:
      return 'hover:bg-gray-50'
  }
}

const getStatusBadgeClass = (status: string): string => {
  const classes = {
    present: 'bg-green-100 text-green-800',
    late: 'bg-orange-100 text-orange-800',
    absent: 'bg-red-100 text-red-800',
    leave: 'bg-yellow-100 text-yellow-800',
    holiday: 'bg-purple-100 text-purple-800 opacity-80',
    weekend: 'bg-indigo-100 text-indigo-800 opacity-80',
    future: 'bg-gray-100 text-gray-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusLabel = (status: string): string => {
  const labels = {
    present: 'Present',
    late: 'Late',
    absent: 'Absent',
    leave: 'On Leave',
    holiday: 'Holiday',
    weekend: 'Weekend',
    future: ''
  }
  return labels[status as keyof typeof labels] || status
}

// no badge classes needed; we use natural language message for leave in Remarks

const refreshData = async (forceAll = false) => {
  if (!props.selectedUserId) return

  if (forceAll) {
    // Force-refresh entire range (bypass cache)
    await attendanceDataStore.loadAttendanceLogs(
      props.selectedUserId,
      startDate.value,
      endDate.value,
      true,
    )
    await attendanceCorrectionDataStore.loadCorrections(
      props.selectedUserId,
      startDate.value,
      endDate.value,
      true,
    )
  } else {
    // Load full range from cache (no force)
    await attendanceDataStore.loadAttendanceLogs(
      props.selectedUserId,
      startDate.value,
      endDate.value,
      false,
    )
    await attendanceCorrectionDataStore.loadCorrections(
      props.selectedUserId,
      startDate.value,
      endDate.value,
      false,
    )

    // Force-refresh today's logs if in range (live data)
    const today = formatDateLocal(new Date())
    if (today >= startDate.value && today <= endDate.value) {
      await attendanceDataStore.loadAttendanceLogs(
        props.selectedUserId,
        today,
        today,
        true,
      )
      await attendanceCorrectionDataStore.loadCorrections(
        props.selectedUserId,
        today,
        today,
        true,
      )
    }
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
}// Watch for staff changes
watch(() => props.selectedUserId, async () => {
  if (props.selectedUserId) {
    await refreshData(false)
  }
})

// Initialize
onMounted(async () => {
  if (props.selectedUserId) {
    await refreshData(false)
  }
})
</script>
