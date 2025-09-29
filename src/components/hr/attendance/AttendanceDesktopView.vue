<template>
  <div class="hidden md:block overflow-x-auto">
    <table class="w-full">
      <thead class="bg-green-600 dark:bg-gray-700 text-white">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-bold uppercase tracking-wider min-w-24">Day</th>
          <th class="px-4 py-3 text-center text-sm font-bold uppercase tracking-wider min-w-32">Date</th>
          <th class="px-4 py-3 text-center text-sm font-bold uppercase tracking-wider min-w-34">Check In</th>
          <th class="px-4 py-3 text-center text-sm font-bold uppercase tracking-wider min-w-34">Check Out</th>
          <th class="px-4 py-3 text-left text-sm font-bold uppercase tracking-wider">Break Times</th>
        </tr>
      </thead>
      <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
        <template v-for="({ record, message }) in recordsWithMessages" :key="record.date">
          <tr :class="getRowClass(record)">
            <!-- Day column -->
            <td class="px-4 py-3 text-left min-w-24">
              <div class="text-sm font-medium" :class="getDateTextClass(record)">
                {{ getDayName(record.date) }}
              </div>
            </td>
            <!-- Date column -->
            <td class="px-4 py-3 text-center min-w-32">
              <div class="text-sm font-medium" :class="getDateTextClass(record)">
                {{ formatDate(record.date) }}
              </div>
            </td>
            <!-- Conditional: Show either individual data columns OR merged message area -->
            <template v-if="record.inTime || record.outTime || (record.breaks && record.breaks.length > 0)">
              <!-- Check In -->
              <td class="px-4 py-3 whitespace-nowrap text-center text-sm min-w-34">
                <div v-if="record.inTime" :class="record.correctedIn ? 'text-amber-700 dark:text-amber-400' : 'text-gray-900 dark:text-gray-100'">
                  {{ record.inTime }}
                  <div v-if="record.lateMinutes > 0" class="text-xs text-red-500 dark:text-red-400">
                    +{{ record.lateMinutes }}m late
                  </div>
                </div>
              </td>

              <!-- Check Out -->
              <td class="px-4 py-3 whitespace-nowrap text-center text-sm min-w-34">
                <div v-if="record.outTime" :class="record.correctedOut ? 'text-amber-700 dark:text-amber-400' : 'text-gray-900 dark:text-gray-100'">
                  {{ record.outTime }}
                  <div v-if="record.earlyMinutes > 0" class="text-xs text-orange-500 dark:text-orange-400">
                    -{{ record.earlyMinutes }}m early
                  </div>
                </div>
              </td>

              <!-- Break Times -->
              <td class="px-4 py-3 text-left text-sm">
                <div v-if="record.breaks && record.breaks.length > 0" class="text-sm">
                  <template v-for="(breakTime, i) in record.breaks" :key="breakTime.time + i">
                    <span :class="breakTime.corrected
                      ? 'text-amber-700 dark:text-amber-400'
                      : (breakTime.type==='IN' ? 'text-green-700 dark:text-green-400' : 'text-blue-700 dark:text-blue-400')
                    ">{{ breakTime.time }}</span>
                    <span v-if="i < record.breaks.length - 1" class="text-gray-400 dark:text-gray-500">, </span>
                  </template>
                </div>
                <div v-else-if="record.inTime && record.outTime && record.workingHours" class="text-green-600 dark:text-green-400 text-xs">
                  {{ record.workingHours }} hours
                </div>
              </td>
            </template>

            <!-- No data: Merged message area -->
            <template v-else>
              <td colspan="3" class="px-4 py-3 text-left text-sm">
                <MessageWithLinks
                  v-if="message.processedMessage?.parts"
                  :message-parts="message.processedMessage.parts"
                  :class-name="message.className"
                />
                <div v-else :class="message.className">
                  {{ message.text }}
                </div>
              </td>
            </template>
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
