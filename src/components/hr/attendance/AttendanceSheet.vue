<script setup lang="ts">
// src/components/AttendanceSheet.vue
import type { ProcessedAttendance, AttendanceCorrectionLog, DisplayAttendanceRecord, RemovedPunchLog, BreakType, BreakPunch } from '@/types'
import { ref, computed, watch, onMounted } from 'vue'
import { getScheduledInTime, getScheduledOutTime, normalizePunchStatus, calculateLateMinutes, isHoliday } from '@/utils'
import { getCurrentWeek, sortPunchRecords, newAttendanceRecord, formatDateLocal, getCurrentMonth } from '@/utils'
import { getCurrentYear, getPayablePeriod, getPaidPeriod, formatTimeHHMMSS, extractHHMM, cleanDisplayAttendanceLogs } from '@/utils'
import { formatDateDDMMYYYY, formatBreakPairs, useDateRange, formatDateYYYYMMDD } from '@/utils'

import { useDataStore } from '@/stores/dataStore'
import { useAttendanceStore } from '@/stores/data/attendance';
import { useAttendanceCorrectionsStore } from '@/stores/data/attendanceCorrections';
import { storeToRefs } from 'pinia'

import { buildMoeLeaveDateMapForStaff } from '@/composables'

const props = defineProps<{ selectedUserId: string | null }>()
const { from, to } = useDateRange()
const startDate = ref(from)
const endDate = ref(to)

const dataStore = useDataStore()
const attendanceDataStore = useAttendanceStore()
const attendanceCorrectionDataStore = useAttendanceCorrectionsStore()

const { staffList, dutyRoster, attendancePolicies } = storeToRefs(dataStore)
const { logs: attendanceLogs } = storeToRefs(attendanceDataStore)
const { corrections: attendanceCorrections } = storeToRefs(attendanceCorrectionDataStore)

// const mockLeaveDateMap: { [key: string]: string } = {
//   // Examples from your CSV converted to YYYY-MM-DD
//   '2025-09-14': 'FRL',     // Family Leave
//   '2025-09-15': 'SL (MC)', // Sick w/ MC
//   '2025-09-16': 'FRL',
//   '2025-09-18': 'FRL',
// }


// compute leave date map for current staff & visible range
// Resolve selected user id to staff name (if available) so we can match AppSheet `StaffName` reliably
const resolvedStaffName = computed(() => {
  if (!props.selectedUserId) return null
  const staff = staffList.value.find((s) => s.user_id === props.selectedUserId)
  return staff ? staff.name : null
})

const leaveDateMap = computed(() => {
  const staffMatchValue = resolvedStaffName.value ?? props.selectedUserId ?? null
  return buildMoeLeaveDateMapForStaff(
    staffMatchValue,
    // startDate/endDate in this component are strings (formatDateLocal) so pass them directly
    typeof startDate.value === 'string' ? startDate.value : (startDate.value ? formatDateYYYYMMDD(startDate.value) : null),
    typeof endDate.value === 'string' ? endDate.value : (endDate.value ? formatDateYYYYMMDD(endDate.value) : null),
    'StaffName' // match by StaffName (we resolve selectedUserId -> staff.name above)
  )
})




function isLeaveDate(dateStr: string) {
  return !!leaveDateMap.value[dateStr]
}
function leaveLabelFor(dateStr: string) {
  return leaveDateMap.value[dateStr]
}

// // Helper accessors (keeps template tidy)
// function leaveLabelFor(dateStr: string) {
//   return mockLeaveDateMap[dateStr]
// }
// function isLeaveDate(dateStr: string) {
//   return !!mockLeaveDateMap[dateStr]
// }


const correctionsMap = computed(() => {
  const map = new Map<string, AttendanceCorrectionLog[]>()
  attendanceCorrections.value
    .filter((c) => c.staffId === props.selectedUserId)
    .forEach((c) => {
      const key = `${c.date}_${c.correctionType}`
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(c)
    })
  return map
})


const setCurrentWeek = () => {
  const { start, end } = getCurrentWeek()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}
const setCurrentMonth = () => {
  const { start, end } = getCurrentMonth()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}
const setCurrentYear = () => {
  const { start, end } = getCurrentYear()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}
const setPayablePeriod = () => {
  const { start, end } = getPayablePeriod()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}
const setPaidPeriod = () => {
  const { start, end } = getPaidPeriod()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
}



const load = async () => {
  if (!props.selectedUserId) return
  await attendanceDataStore.loadAttendanceLogs(props.selectedUserId as string, startDate.value, endDate.value)
  // console.log('[Debug] Loaded Logs:', attendanceDataStore.logs)
  await attendanceCorrectionDataStore.loadCorrections(props.selectedUserId as string, startDate.value, endDate.value)

}
let hasLogged = true
onMounted(() => {
  if (props.selectedUserId) load()
})

watch(
  [() => props.selectedUserId, startDate, endDate],
  () => {
    hasLogged = true
    load() // if you want to re-fetch too (optional, already handled elsewhere)
  }
);




const dataRefersh = async () => {
  if (!props.selectedUserId) return
  await attendanceDataStore.loadAttendanceLogs(
    props.selectedUserId,
    startDate.value,
    endDate.value,
    true
  )
  console.log('Attendance records refreshed');

  await attendanceCorrectionDataStore.loadCorrections(
    props.selectedUserId,
    startDate.value,
    endDate.value,
    true
  )
  console.log('Attendance corrections refreshed')
}

const refeshDayRecords = async (day: string) => {
  if (!props.selectedUserId) return
  await attendanceDataStore.loadAttendanceLogs(
    props.selectedUserId,
    day,
    day,
    true
  )
  console.log('Attendance records refreshed')
  await attendanceCorrectionDataStore.loadCorrections(
    props.selectedUserId,
    day,
    day,
    true
  )
  console.log('Attendance corrections refreshed')
}


const cleanedAttendance = computed((): { records: DisplayAttendanceRecord[]; removed: RemovedPunchLog[] } => {
  const userId = props.selectedUserId
  if (!userId) {
    return {
      records: [],
      removed: [],
    }

  }

  const rawDisplayRecords = attendanceLogs.value
  const corrections = attendanceCorrections.value.filter(c => c.staffId === userId)

  const thresholdSeconds = 60
  const skipCancellation = false
  const skipNoiseFilter = false

  const { iClockLog, correctionLog, removed } = cleanDisplayAttendanceLogs(rawDisplayRecords, corrections, thresholdSeconds, skipCancellation, skipNoiseFilter)
  const finalDisplayRecords = [...iClockLog, ...correctionLog]

  if (!hasLogged && finalDisplayRecords.length > 0) {
    console.groupCollapsed('🧹 Cleaned Attendance Logs')
    console.log('iClock:', iClockLog)
    console.log('Corrections:', correctionLog)
    console.log('Removed:', removed)
    console.groupEnd()
    hasLogged = true
  }

  return {
    records: sortPunchRecords(finalDisplayRecords),
    removed,
  }
})



const filteredRecords = computed<ProcessedAttendance[]>(() => {
  const cleaned = cleanedAttendance.value as { records: DisplayAttendanceRecord[]; removed: RemovedPunchLog[] }
  // console.log('cleaned records', cleaned);


  const userRecords = sortPunchRecords(cleaned.records)

  const removedKeys = new Set(
    cleaned.removed.map(r => `${r.record.date}_${formatTimeHHMMSS(r.record.time)}_${r.record.status}`)
  )

  const recordsMap = new Map<string, ProcessedAttendance>()

  userRecords.forEach((record) => {
    const originalStatus = record.status
    record.time = formatTimeHHMMSS(record.time)
    if (!recordsMap.has(record.date)) {
      recordsMap.set(record.date, newAttendanceRecord(record.date))
    }
    const dayRecord = recordsMap.get(record.date)!

    const scheduledInTime = getScheduledInTime(
      record.user_id,
      record.date,
      dayRecord.firstCheckIn,
      dutyRoster.value,
      staffList.value,
    )
    const scheduledOutTime = getScheduledOutTime(scheduledInTime)

    record.status = normalizePunchStatus(
      record.time,
      scheduledInTime,
      scheduledOutTime,
      record.status,
    )

    if (record.status === 'CHECK IN' && !dayRecord.firstCheckIn)
      dayRecord.firstCheckIn = record.time

    if (
      dayRecord.firstCheckIn &&
      !dayRecord.isWeekend &&
      !isHoliday(record.date, dutyRoster.value.publicHolidays, dutyRoster.value.specialHolidays)
    ) {
      dayRecord.lateMinutes = calculateLateMinutes(
        scheduledInTime,
        dayRecord.firstCheckIn,
        attendancePolicies.value.late.grace_period_minutes,
      )
    }

    if (record.status === 'CHECK OUT') dayRecord.lastCheckOut = record.time

    if (originalStatus === 'BREAK IN' || originalStatus === 'BREAK OUT') {
      dayRecord.breaks.push({
        time: record.time,
        type: originalStatus === 'BREAK IN' ? '(IN)' : '(OUT)' as BreakType,
        missing: false,
      })
    }
  })

  const daysArray: ProcessedAttendance[] = []
  const currentDate = new Date(startDate.value)
  const end = new Date(endDate.value)

  while (currentDate <= end) {
    const dateStr = currentDate.toISOString().split('T')[0]
    const dayName = currentDate.toLocaleString('en-us', { weekday: 'long' })
    const isWeekend = dayName === 'Friday' || dayName === 'Saturday'
    const isHolidayDate = isHoliday(
      dateStr,
      dutyRoster.value.publicHolidays,
      dutyRoster.value.specialHolidays,
    )

    const record = recordsMap.get(dateStr) || newAttendanceRecord(dateStr)
    record.isHoliday = isHolidayDate
    record.day = dayName
    record.isWeekend = isWeekend
    record.missingCheckIn = !record.firstCheckIn && !isWeekend && !isHolidayDate
    record.missingCheckOut = !record.lastCheckOut && !isWeekend && !isHolidayDate

    const checkInCorrection = correctionsMap.value.get(`${dateStr}_checkIn`)?.[0]
    if (checkInCorrection) {
      record.firstCheckIn = formatTimeHHMMSS(checkInCorrection.requestedTime)
      record.correctedCheckIn = true
      record.missingCheckIn = false
    }

    const checkOutCorrection = correctionsMap.value.get(`${dateStr}_checkOut`)?.[0]
    if (checkOutCorrection) {
      record.lastCheckOut = formatTimeHHMMSS(checkOutCorrection.requestedTime)
      record.correctedCheckOut = true
      record.missingCheckOut = false
    }

    record.correctedBreaks = {}

    const breakInCorrections = correctionsMap.value.get(`${dateStr}_breakIn`) || []
    const breakOutCorrections = correctionsMap.value.get(`${dateStr}_breakOut`) || []

    const corrections = [...breakInCorrections, ...breakOutCorrections]
    const correctedHHMMs = new Set<string>()
    corrections.forEach(c => {
      const fullKey = `${c.date}_${formatTimeHHMMSS(c.requestedTime)}_${c.correctionType}`
      if (!removedKeys.has(fullKey)) {
        correctedHHMMs.add(extractHHMM(c.requestedTime))
      }
    })

    record.breaks = record.breaks.map<BreakPunch>((b) => {
      const hhmm = extractHHMM(b.time)
      if (correctedHHMMs.has(hhmm)) {
        record.correctedBreaks![b.time] = true
      }
      // Ensure type is strictly "(IN)" or "(OUT)"
      let breakType: BreakType
      if (b.type === '(IN)' || b.type === '(OUT)') {
        breakType = b.type
      } else if (b.type === 'BREAK IN') {
        breakType = '(IN)'
      } else if (b.type === 'BREAK OUT') {
        breakType = '(OUT)'
      } else {
        breakType = '(IN)' // fallback, should not happen
      }
      return {
        time: b.time,
        type: breakType,
        missing: b.missing,
      }
    })

    breakInCorrections.forEach((c) => {
      const fullKey = `${c.date}_${formatTimeHHMMSS(c.requestedTime)}_breakIn`
      if (removedKeys.has(fullKey)) return
      const fullTime = record.breaks.find(b => extractHHMM(b.time) === extractHHMM(c.requestedTime))?.time
      const timeToUse = fullTime || formatTimeHHMMSS(c.requestedTime)
      if (!record.correctedBreaks![timeToUse]) {
        record.breaks.push({ time: timeToUse, type: '(IN)' as BreakType, missing: false })
        record.correctedBreaks![timeToUse] = true
      }
      // console.log('adding breakOut', fullKey, removedKeys.has(fullKey) ? 'REMOVED (SKIP)' : 'ADDED')

    })

    breakOutCorrections.forEach((c) => {
      const fullKey = `${c.date}_${formatTimeHHMMSS(c.requestedTime)}_breakOut`
      if (removedKeys.has(fullKey)) return
      const fullTime = record.breaks.find(b => extractHHMM(b.time) === extractHHMM(c.requestedTime))?.time
      const timeToUse = fullTime || formatTimeHHMMSS(c.requestedTime)
      if (!record.correctedBreaks![timeToUse]) {
        record.breaks.push({ time: timeToUse, type: '(OUT)' as BreakType, missing: false })
        record.correctedBreaks![timeToUse] = true
      }
    })

    let breakOutCount = 0
    let breakInCount = 0
    record.breaks.forEach((b) => {
      if (b.type === '(OUT)') breakOutCount++
      if (b.type === '(IN)') breakInCount++
    })
    if (breakOutCount !== breakInCount) {
      const lastBreak = record.breaks[record.breaks.length - 1]
      const isCorrected = record.correctedBreaks?.[lastBreak.time]
      if (!isCorrected) lastBreak.missing = true
    }

    record.breaks.sort((a, b) => a.time.localeCompare(b.time))

    // --- annotate row message (single place to change logic later) ---

    if (isLeaveDate(dateStr)) {
      // leave takes precedence over absent
      record.rowMessage = leaveLabelFor(dateStr)
      record.rowMessageType = 'leave'
      record.onLeave = true
      record.absent = false
    } else if (record.missingCheckIn && record.missingCheckOut && !record.isWeekend && !record.isHoliday) {
      record.rowMessage = 'Absent'
      record.rowMessageType = 'absent'
      record.absent = true
      record.onLeave = false
    } else {
      record.rowMessage = undefined
      record.rowMessageType = undefined
      record.onLeave = false
      record.absent = false
    }
    // -------------------------------------------------------------

    daysArray.push(record)
    currentDate.setDate(currentDate.getDate() + 1)
  }

  return daysArray
})



const btnMouseOver =
  'text-sm md:text-lg font-semibold text-gray-200 hover:text-white hover:bg-green-700 rounded-md px-4 py-2 transition-colors duration-200 ease-in-out'
</script>



<template>
  <div class="bg-white p-4 md:p-6 shadow-md rounded-lg mt-6">
    <!-- Attendance Sheet Heading -->
    <div class="flex flex-col md:flex-row justify-between items-center mb-2 md:mb-4">
      <h2 @click="dataRefersh" class="text-xs md:text-lg font-semibold text-green-700">
        ATTENDANCE
      </h2>

      <!-- Buttons: Visible on md+ -->
      <div class="hidden md:flex gap-2">
        <button @click="setCurrentWeek" :class="btnMouseOver">Week</button>
        <button @click="setCurrentMonth" :class="btnMouseOver">Month</button>
        <button @click="setPaidPeriod" :class="btnMouseOver">Paid</button>
        <button @click="setPayablePeriod" :class="btnMouseOver">Payble</button>
        <button @click="setCurrentYear" :class="btnMouseOver">Year</button>
      </div>

      <!-- Date Range -->
      <div class="flex gap-2 md:gap-4 mt-2 md:mt-0">
        <div>
          <label class="text-xs md:text-base font-semibold text-green-700">FROM:</label>
          <input type="date" v-model="startDate" class="p-1 md:p-2 text-xs md:text-base font-semibold text-green-500" />
        </div>
        <div>
          <label class="text-xs md:text-base font-semibold text-green-700">TO:</label>
          <input type="date" v-model="endDate" class="p-1 md:p-2 text-xs md:text-base font-semibold text-green-500" />
        </div>
      </div>
    </div>



    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="w-full table-auto border border-gray-300 text-xs md:text-sm">
        <thead class="bg-green-600 text-white">
          <tr>
            <th class="p-2 text-center w-20 md:w-24">DATE</th>
            <th class="p-2 text-center hidden md:table-cell w-20">DAY</th>
            <th class="p-2 text-center w-12 md:w-16">IN</th>
            <th class="p-2 text-center hidden md:table-cell w-20">LATE</th>
            <th class="p-2 text-left w-32 md:w-auto">BREAKS</th>
            <th class="p-2 text-center w-12 md:w-16">OUT</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(record, index) in filteredRecords" :key="index"
            class="border-b border-gray-200 text-[10px] md:text-sm"
            :class="{ 'bg-gray-100 text-gray-700': record.isWeekend || record.isHoliday }">
            <!-- DATE -->
            <td @click="refeshDayRecords(record.date)" class="p-1 text-center"
              :class="record.isWeekend || record.isHoliday ? 'text-red-600' : ''">
              {{ formatDateDDMMYYYY(record.date) }}
            </td>

            <!-- DAY -->
            <td class="p-1 text-center hidden md:table-cell"
              :class="{ 'text-red-600': record.isWeekend || record.isHoliday }">
              {{ record.day }}
            </td>

            <td v-if="record.rowMessage" class="p-1 text-center text-sm md:text-base font-semibold"
              :class="record.rowMessageType === 'leave' ? '' : 'bg-red-200'" colspan="4">
              {{ record.rowMessage }}
            </td>

              <!-- CHECK IN -->
              <td v-if="!record.rowMessage" class="p-1 text-center" :class="{
                'bg-red-200 text-red-700': record.missingCheckIn,
                'bg-gray-100 text-gray-700': record.isWeekend || record.isHoliday
              }">
                <span :class="record.correctedCheckIn ? 'text-yellow-600 ' : ''">
                  {{ record.firstCheckIn || '--' }}
                </span>
              </td>

              <!-- LATE -->
              <td v-if="!record.rowMessage" class="p-1 text-center hidden md:table-cell text-red-700"
                :class="record.isWeekend || record.isHoliday ? 'bg-gray-100' : ''">
                {{ record.lateMinutes > 0 ? `${record.lateMinutes} min` : '' }}
              </td>

              <!-- BREAKS -->
              <td v-if="!record.rowMessage" class="p-1 text-left flex flex-wrap gap-1 items-center justify-start">
                <template v-for="(pair, idx) in formatBreakPairs(record.breaks)" :key="idx">
                  <span class="inline-block">
                    <span class="px-1 rounded" :class="pair[0] === '--' ? 'bg-red-200 text-red-700' : ''">{{ pair[0]
                      }}</span>
                    |
                    <span class="px-1 rounded" :class="pair[1] === '--' ? 'bg-red-200 text-red-700' : ''">{{ pair[1]
                      }}</span>
                  </span>
                  <span v-if="idx < formatBreakPairs(record.breaks).length - 1">,</span>
                </template>
              </td>


              <!-- CHECK OUT -->
              <td v-if="!record.rowMessage" class="p-1 text-center" :class="{ 'bg-red-200 text-red-700': record.missingCheckOut }">
                <span :class="record.correctedCheckOut ? 'text-yellow-600 font-semibold' : ''">
                  {{ record.lastCheckOut || '--' }}
                </span>
              </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
