<template>
  <div class="hidden md:block overflow-x-auto">
    <table class="w-full">
      <thead class="bg-green-600 text-white">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-bold uppercase tracking-wider" style="min-width: 6rem;">Day</th>
          <th class="px-4 py-3 text-center text-sm font-bold uppercase tracking-wider" style="min-width: 7rem;">Date</th>
          <th class="px-4 py-3 text-center text-sm font-bold uppercase tracking-wider" style="min-width: 8.5rem;">Check In</th>
          <th class="px-4 py-3 text-center text-sm font-bold uppercase tracking-wider" style="min-width: 8.5rem;">Check Out</th>
          <th class="px-4 py-3 text-left text-sm font-bold uppercase tracking-wider">Break Times</th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        <template v-for="record in attendanceRecords" :key="record.date">
          <!-- Merge across Check In/Out/Breaks/Remarks for Absent, No Record, and Leave when no punches (not for holiday/weekend) -->
          <tr
            v-if="(record.rowMessageType === 'leave' || record.rowMessageType === 'absent' || record.rowMessageType === 'no_record')
                  && !record.inTime && !record.outTime
                  && (!record.breaks || record.breaks.length === 0)"
            :class="getRowClass(record)"
          >
            <!-- Day -->
            <td class="px-4 py-3 whitespace-nowrap" style="width: 6rem;">
              <div :class="[
                'text-sm font-medium',
                (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
              ]">{{ getDayName(record.date) }}</div>
            </td>
            <!-- Date -->
            <td class="px-4 py-3 whitespace-nowrap text-center" style="min-width: 7rem;">
              <div class="text-sm font-medium text-gray-900">{{ formatDate(record.date) }}</div>
            </td>
            <!-- Merged message cell (Check In + Check Out + Break Times + Remarks) -->
            <td class="px-4 py-3 text-left text-sm" :colspan="3">
              <div class="font-medium"
                   :class="{
                     'text-green-700': record.rowMessageType==='leave',
                     'text-orange-700': record.rowMessageType==='absent',
                     'text-gray-600': record.rowMessageType==='no_record',
                     'bg-yellow-50': record.rowMessageType==='leave',
                   }"
                   style="border-radius:0.375rem; padding:0.25rem 0.5rem; display:inline-block;">
                {{ record.rowMessage }}
              </div>
            </td>
          </tr>

          <!-- Normal row -->
          <tr v-else :class="getRowClass(record)">
            <!-- Day -->
            <td class="px-4 py-3 whitespace-nowrap" style="width: 6rem;">
              <div :class="[
                'text-sm font-medium',
                (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
              ]">{{ getDayName(record.date) }}</div>
            </td>
            <!-- Date -->
            <td class="px-4 py-3 whitespace-nowrap text-center" style="min-width: 7rem;">
              <div :class="[
                'text-sm font-medium',
                (record.isHoliday || record.isWeekend) ? 'text-red-600' : 'text-gray-900'
              ]">{{ formatDate(record.date) }}</div>
            </td>

            <!-- Check In -->
            <td class="px-4 py-3 whitespace-nowrap text-center text-sm" style="min-width: 8.5rem;">
              <div v-if="record.inTime" :class="record.correctedIn ? 'text-amber-700' : ''">
                {{ record.inTime }}
                <div v-if="record.lateMinutes > 0" class="text-xs text-red-500">
                  +{{ record.lateMinutes }}m late
                </div>
              </div>
            </td>

            <!-- Check Out -->
            <td class="px-4 py-3 whitespace-nowrap text-center text-sm" style="min-width: 8.5rem;">
              <div v-if="record.outTime" :class="record.correctedOut ? 'text-amber-700' : ''">
                {{ record.outTime }}
                <div v-if="record.earlyMinutes > 0" class="text-xs text-orange-500">
                  -{{ record.earlyMinutes }}m early
                </div>
              </div>
            </td>

            <!-- Break Times -->
            <td class="px-4 py-3 text-left text-sm">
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
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { formatDateDDMMYYYY } from '@/utils'
import type { EnhancedAttendanceRecord } from './types'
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
</script>
