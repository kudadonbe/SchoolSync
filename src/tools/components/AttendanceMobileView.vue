<template>
  <div class="md:hidden">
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
        <span :class="getStatusBadgeClass(record.status)" class="px-3 py-2 text-xs font-medium rounded-md w-28 text-center inline-block">
          {{ getStatusLabel(record.status) }}
        </span>
      </div>

      <!-- Two-Column Layout for Better Space Utilization -->
      <div class="grid grid-cols-2 gap-4 mb-3 text-sm">
        <!-- Left Column: Time Information -->
        <div class="space-y-3">
          <div v-if="record.inTime">
            <span class="text-gray-500 text-xs">Check In:</span>
            <div :class="record.correctedIn ? 'text-amber-700 font-medium' : 'font-medium'">{{ record.inTime }}</div>
            <div v-if="record.lateMinutes > 0" class="text-xs text-red-500">
              +{{ record.lateMinutes }}m late
            </div>
          </div>

          <div v-if="record.outTime">
            <span class="text-gray-500 text-xs">Check Out:</span>
            <div :class="record.correctedOut ? 'text-amber-700 font-medium' : 'font-medium'">{{ record.outTime }}</div>
            <div v-if="record.earlyMinutes > 0" class="text-xs text-orange-500">
              -{{ record.earlyMinutes }}m early
            </div>
          </div>

          <!-- Break Times (Compact) -->
          <div v-if="record.breaks && record.breaks.length > 0">
            <span class="text-gray-500 text-xs">Breaks:</span>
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
        </div>

        <!-- Right Column: Status Indicators -->
        <div class="space-y-2 text-right relative">
          <!-- Perfect Attendance Background Icon (Random Positive Icon) -->
          <div v-if="record.inTime && record.outTime && !record.lateMinutes"
               class="absolute bottom-0 right-0 opacity-10">
            <component :is="'svg'" class="w-36 h-36 text-green-600" viewBox="0 0 24 24" fill="currentColor">
              <!-- Randomly selected positive achievement icon -->
              <path v-if="getRandomPerfectIcon(record.date) === 'star'" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
              <path v-else-if="getRandomPerfectIcon(record.date) === 'trophy'" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h9.284c.414 0 .75-.336.75-.75a2.25 2.25 0 0 0-2.25-2.25H11.5v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Z"/>
              <path v-else-if="getRandomPerfectIcon(record.date) === 'badge'" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
              <path v-else-if="getRandomPerfectIcon(record.date) === 'heart'" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
              <path v-else-if="getRandomPerfectIcon(record.date) === 'fire'" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18Z"/>
              <path v-else-if="getRandomPerfectIcon(record.date) === 'sparkles'" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.091 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/>
              <path v-else d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
            </component>
          </div>

          <!-- Status Indicators -->
          <div class="space-y-1 relative z-10">
            <!-- Late Indicator -->
            <div v-if="record.lateMinutes > 0"
                 class="flex items-center justify-end text-orange-600 text-xs">
              <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"/>
              </svg>
              {{ record.lateMinutes }}m Late
            </div>

            <!-- Overtime/Weekend Work -->
            <div v-if="(record.isWeekend || record.isHoliday) && (record.inTime || record.outTime)"
                 class="flex items-center justify-end text-blue-600 text-xs">
              <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              Overtime
            </div>

            <!-- Correction Indicators -->
            <div v-if="record.correctedIn || record.correctedOut"
                 class="flex items-center justify-end text-amber-600 text-xs">
              <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a1 1 0 100-2 1 1 0 000 2z"/>
              </svg>
              Corrected
            </div>
          </div>

          <!-- Smart Quick Actions (Only for Regular Working Days) -->
          <div v-if="!record.isWeekend && !record.isHoliday && !record.leaveInfo" class="mt-2 space-y-1">
            <!-- Missing Check-in -->
            <button v-if="!record.inTime" class="text-xs bg-orange-100 text-orange-800 px-3 py-2 rounded w-28 text-center block ml-auto font-medium">
              Add Check-in
            </button>

            <!-- Missing Check-out -->
            <button v-if="record.inTime && !record.outTime" class="text-xs bg-orange-100 text-orange-800 px-3 py-2 rounded w-28 text-center block ml-auto font-medium">
              Add Check-out
            </button>

            <!-- Smart Break Suggestions -->
            <button v-if="record.breaks && hasBreakOut(record.breaks) && !hasBreakIn(record.breaks)"
                    class="text-xs bg-blue-100 text-blue-800 px-3 py-2 rounded w-28 text-center block ml-auto font-medium">
              Add Break-in
            </button>

            <button v-if="record.breaks && hasBreakIn(record.breaks) && !hasBreakOut(record.breaks)"
                    class="text-xs bg-blue-100 text-blue-800 px-3 py-2 rounded w-28 text-center block ml-auto font-medium">
              Add Break-out
            </button>
          </div>
        </div>
      </div>

      <!-- Working Hours Summary (Bottom) -->
      <div v-if="record.inTime && record.outTime" class="mt-3 bg-green-50 p-3 rounded text-center text-green-800">
        <div class="text-xs text-green-600 mb-1">Total Working Hours</div>
        <div class="font-semibold text-lg">{{ record.workingHours || 'Calculated' }}</div>
      </div>

      <!-- Leave/Holiday/Weekend/Status Messages (consistent styling) -->
      <div v-if="record.leaveInfo || record.isHoliday || record.isWeekend || record.rowMessageType === 'absent' || record.rowMessageType === 'no_record'" class="mt-2">
        <!-- Leave Message -->
        <div v-if="record.leaveInfo" class="mb-2 text-green-700 text-sm">
          <span v-for="line in formatLeaveMessage(record.leaveInfo, true).split('\n')" :key="line">{{ line }}<br v-if="line !== ''"/></span>
        </div>

        <!-- Holiday Message (styled like leave) -->
        <div v-else-if="record.isHoliday" class="mb-2 text-red-700 text-sm">
          <span v-if="record.inTime || record.outTime">Working on holiday - Thank you for your dedication!</span>
          <span v-else>Public holiday - Enjoy your well-deserved rest!</span>
        </div>

        <!-- Weekend Message (styled like leave) -->
        <div v-else-if="record.isWeekend" class="mb-2 text-red-700 text-sm">
          <span v-if="record.inTime || record.outTime">Weekend overtime - Thank you for your commitment!</span>
          <span v-else>Weekend rest day - Enjoy your time off!</span>
        </div>

        <!-- Status Messages -->
        <div v-else-if="record.rowMessageType === 'absent'" class="text-center text-sm text-red-700">Absent</div>
        <div v-else-if="record.rowMessageType === 'no_record'" class="text-center text-sm text-gray-600">No Attendance Record</div>
      </div>

      <!-- Correction Messages -->
      <div v-if="record.correctionMessages && record.correctionMessages.length > 0" class="mt-2 bg-amber-50 p-2 rounded">
        <div class="text-xs font-medium text-amber-800 mb-1">Applied Corrections:</div>
        <div v-for="message in record.correctionMessages" :key="message" class="text-xs text-amber-700 mb-1">
          • {{ message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatDateDDMMYYYY } from '@/utils'
import type { EnhancedAttendanceRecord, BreakTime } from './types'
import { getAttendanceRowClass } from '@/utils/styleHelpers'

// Props
defineProps<{
  attendanceRecords: EnhancedAttendanceRecord[]
}>()

// Helper functions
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

const getRowClass = getAttendanceRowClass

const getStatusBadgeClass = (status: string): string => {
  const classes = {
    present: 'bg-green-100 text-green-800',
    late: 'bg-amber-100 text-amber-800',
    absent: 'bg-red-100 text-red-800',
    no_record: 'bg-gray-100 text-gray-800',
    leave: 'bg-yellow-100 text-yellow-800',
    holiday: 'bg-purple-100 text-purple-800 opacity-80',
    weekend: 'bg-red-100 text-red-800 opacity-80',
    future: 'bg-gray-100 text-gray-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusLabel = (status: string): string => {
  const labels = {
    present: 'Present',
    late: 'Late',
    absent: 'Absent',
    no_record: 'No Record',
    leave: 'On Leave',
    holiday: 'Holiday',
    weekend: 'Weekend',
    future: 'Future'
  }
  return labels[status as keyof typeof labels] || status
}

const getRandomPerfectIcon = (dateStr: string): string => {
  const icons = ['star', 'trophy', 'badge', 'heart', 'fire', 'sparkles']

  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    const char = dateStr.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }

  const index = Math.abs(hash) % icons.length
  return icons[index]
}

const hasBreakIn = (breaks: BreakTime[]): boolean => {
  return breaks.some(b => b.type === 'IN')
}

const hasBreakOut = (breaks: BreakTime[]): boolean => {
  return breaks.some(b => b.type === 'OUT')
}

const formatLeaveMessage = (info?: { type?: string; label?: string; reason?: string }, splitLines = false): string => {
  const raw = (info?.label || info?.type || '').toLowerCase()
  if (!raw) return splitLines ? 'On leave' : 'On leave'

  const has = (s: string) => raw.includes(s)

  let main = ''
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
</script>
