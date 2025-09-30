<template>
  <div class="hidden md:block overflow-x-auto">
    <table class="w-full">
      <thead>
        <tr>
          <th class="px-4 py-3 text-left text-sm font-bold dark:text-gray-200 w-24">Day</th>
          <th class="px-4 py-3 text-left text-sm font-bold dark:text-gray-200 w-32">Date</th>
            <th :colspan="hasLateMinutes ? 2 : 1" class="px-4 py-3 text-center text-sm font-bold dark:text-gray-200 min-w-28">Check In</th>
            <th :colspan="hasEarlyMinutes ? 2 : 1" class="px-4 py-3 text-center text-sm font-bold dark:text-gray-200 min-w-28">Check Out</th>
          <th class="px-4 py-3 text-center text-sm font-bold dark:text-gray-200">Break Times</th>
          <th class="px-4 py-3 text-left text-sm font-bold dark:text-gray-200">Remarks</th>
        </tr>
      </thead>
      <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
        <template v-for="({ record, message }) in recordsWithMessages" :key="record.date">
          <tr :class="getRowClass(record)">
            <!-- Day column -->
            <td class="px-4 py-3 text-left w-24">
              <div class="text-sm font-medium" :class="getDateTextClass(record)">
                {{ getDayName(record.date) }}
              </div>
            </td>
            <!-- Date column -->
            <td class="px-4 py-3 text-left w-32">
              <div class="text-sm font-medium" :class="getDateTextClass(record)">
                {{ formatDate(record.date) }}
              </div>
            </td>
            <!-- Check In -->
            <td class="px-4 py-3 whitespace-nowrap text-center text-sm w-20">
              <div v-if="record.inTime" :class="record.correctedIn ? 'text-amber-700 dark:text-amber-400 tabular-nums' : 'text-gray-900 dark:text-gray-100 tabular-nums'">
                {{ record.inTime }}
              </div>
            </td>

            <!-- Late Minutes -->
            <td v-if="hasLateMinutes" class="px-2 py-3 whitespace-nowrap text-left text-sm w-20">
              <div v-if="record.lateMinutes > 0" class="text-red-500 dark:text-red-400">
                {{ record.lateMinutes }}m late
              </div>
            </td>

            <!-- Check Out -->
            <td class="px-4 py-3 whitespace-nowrap text-center text-sm w-20">
              <div v-if="record.outTime" :class="record.correctedOut ? 'text-amber-700 dark:text-amber-400 tabular-nums' : 'text-gray-900 dark:text-gray-100 tabular-nums'">
                {{ record.outTime }}
              </div>
            </td>

            <!-- Early Minutes -->
            <td v-if="hasEarlyMinutes" class="px-2 py-3 whitespace-nowrap text-left text-sm w-20">
              <div v-if="record.earlyMinutes > 0" class="text-orange-500 dark:text-orange-400">
                {{ record.earlyMinutes }}m early
              </div>
            </td>

            <!-- Break Times -->
            <td class="px-4 py-3 text-left text-sm" :colspan="shouldOverflowBreaks(record, message) ? 2 : 1">
              <div v-if="record.breaks && record.breaks.length > 0" class="text-sm">
                <template v-for="(breakTime, i) in record.breaks" :key="breakTime.time + i">
                  <span :class="[
                    'tabular-nums',
                    breakTime.corrected
                      ? 'text-amber-700 dark:text-amber-400'
                      : (breakTime.type==='IN' ? 'text-green-700 dark:text-green-400' : 'text-blue-700 dark:text-blue-400')
                  ]">{{ breakTime.time }}</span>
                  <span v-if="i < record.breaks.length - 1" class="text-gray-400 dark:text-gray-500">, </span>
                </template>
              </div>
            </td>

            <!-- Remarks (only show if not overflowed by breaks) -->
            <td v-if="!shouldOverflowBreaks(record, message)" class="px-4 py-3 text-left text-sm">
              <!-- Correction Messages -->
              <div v-if="record.correctionMessages && record.correctionMessages.length > 0" class="space-y-1 mb-2">
                <div v-for="msg in record.correctionMessages" :key="msg" class="text-amber-600 dark:text-amber-400">
                  {{ msg }}
                </div>
              </div>

              <!-- Status Messages only for special cases (Holiday, Leave, etc.) when no attendance data -->
              <template v-if="!record.inTime && !record.outTime && (!record.breaks || record.breaks.length === 0)">
                <MessageWithLinks
                  v-if="message.processedMessage?.parts"
                  :message-parts="message.processedMessage.parts"
                  :class-name="message.className"
                />
                <div v-else-if="message.text && message.text !== 'No Data Available'" :class="message.className">
                  {{ message.text }}
                </div>
              </template>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { formatDateDDMMYYYY } from '@/utils'
import { getAttendanceTableRowClass, getAttendanceDateTextClass, getAttendanceMessage } from '@/utils/styleHelpers'

import type { DailyContextualRecord } from '@/types'

import MessageWithLinks from '@/components/shared/MessageWithLinks.vue'

// Props
const props = defineProps<{
  attendanceRecords: DailyContextualRecord[]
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

const getRowClass = getAttendanceTableRowClass
const getDateTextClass = getAttendanceDateTextClass
const getMessage = getAttendanceMessage

// Helper function to determine if breaks should overflow to remarks column
const shouldOverflowBreaks = (record: DailyContextualRecord, message: ReturnType<typeof getMessage>) => {
  // Only overflow if there are breaks AND no meaningful remarks content
  const hasBreaks = record.breaks && record.breaks.length > 0
  const hasCorrections = record.correctionMessages && record.correctionMessages.length > 0

  // Don't consider "No Data Available" as a real status message when there's actual attendance data
  const hasRealStatusMessage = message.text &&
    message.text.trim() !== '' &&
    message.text !== 'No Data Available' &&
    (!record.inTime && !record.outTime && (!record.breaks || record.breaks.length === 0))

  const hasWorkingHours = record.inTime && record.outTime && record.workingHours && (!record.breaks || record.breaks.length === 0)

  return hasBreaks && !hasCorrections && !hasRealStatusMessage && !hasWorkingHours
}

const messageCache = new Map<string, ReturnType<typeof getMessage>>()

const getCacheKey = (record: DailyContextualRecord): string => {
  const holidayKey = record.holidayInfo
    ? [
        record.holidayInfo.name,
        record.holidayInfo.type,
        record.holidayInfo.category,
        record.holidayInfo.isAcademicBreak ? 'academic' : 'regular'
      ].join(':')
    : ''

  const leaveKey = record.leaveInfo
    ? [
        record.leaveInfo.type,
        record.leaveInfo.label,
        record.leaveInfo.duration ?? '',
        record.leaveInfo.reason ?? ''
      ].join(':')
    : ''

  const attendanceKey = record.attendanceContext
    ? [
        record.attendanceContext.hasCheckIn ? '1' : '0',
        record.attendanceContext.hasCheckOut ? '1' : '0',
        record.attendanceContext.isPresent ? '1' : '0',
        record.attendanceContext.isWorking ? '1' : '0',
        record.attendanceContext.workDuration || '',
        record.attendanceContext.workPattern || '',
        record.attendanceContext.isOvertime ? '1' : '0',
        record.attendanceContext.isEarlyStart ? '1' : '0',
        record.attendanceContext.hasBreaks ? '1' : '0'
      ].join(':')
    : ''

  return [
    record.date || '',
    record.status || '',
    record.rowMessageType || '',
    record.inTime || '',
    record.outTime || '',
    record.workingHours || '',
    record.lateMinutes,
    record.earlyMinutes,
    record.isHoliday ? '1' : '0',
    record.isWeekend ? '1' : '0',
    holidayKey,
    leaveKey,
    attendanceKey
  ].join('|')
}

const getMessageForRecord = (record: DailyContextualRecord, activeKeys?: Set<string>) => {
  const cacheKey = getCacheKey(record)
  if (activeKeys) {
    activeKeys.add(cacheKey)
  }

  if (messageCache.has(cacheKey)) {
    return messageCache.get(cacheKey)!
  }

  const message = getMessage(record)
  messageCache.set(cacheKey, message)
  return message
}

// Check if there are any late or early minutes in the data
const hasLateMinutes = computed(() => {
  return props.attendanceRecords.some(record => record.lateMinutes > 0)
})

const hasEarlyMinutes = computed(() => {
  return props.attendanceRecords.some(record => record.earlyMinutes > 0)
})

const recordsWithMessages = computed(() => {
  const activeKeys = new Set<string>()
  const records = props.attendanceRecords.map((record: DailyContextualRecord) => ({
    record,
    message: getMessageForRecord(record, activeKeys)
  }))

  if (messageCache.size > activeKeys.size) {
    for (const key of messageCache.keys()) {
      if (!activeKeys.has(key)) {
        messageCache.delete(key)
      }
    }
  }

  return records
})
</script>
