<template>
  <div class="bg-white p-4 text-sm">
    <h2 class="text-lg font-semibold text-green-700 mb-4">Attendance Summary</h2>

    <div>
      <!-- Summary Table -->
      <table class="w-full border border-gray-200">
        <thead class="bg-green-600 text-white">
          <tr>
            <th class="p-3 text-left">Detail</th>
            <th class="p-3 text-center">Used</th>
            <th class="p-3 text-center">Balance</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="key in visibleKeys" :key="key">
            <td class="p-3">{{ leaveLabels[key as keyof typeof leaveLabels] }}</td>
            <td class="p-3 text-center">{{ summary[key as keyof AttendanceSummary] }}</td>
            <td class="p-3 text-center">{{ leaveLimits[key as keyof AttendanceSummary] !== null ? (leaveLimits[key as keyof AttendanceSummary]! - summary[key as keyof AttendanceSummary]) : '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AttendanceSummary } from '@/types'

const leaveLabels: Record<keyof AttendanceSummary, string> = {
  absents: 'Absences',
  slForm: 'Sick Leave - Form',
  slMc: 'Sick Leave - Medical Certificate',
  frl: 'Family Responsibility Leave',
  annualLeave: 'Annual Leave',
  hajjLeave: 'Hajj Leave',
  umraLeave: 'Umrah Leave',
  nopayLeave: 'Nopay Leave',
  specialLeave: 'Special Leave',
  maternityLeave: 'Maternity Leave',
  paternityLeave: 'Paternity Leave',
  bereavementLeave: 'Bereavement Leave',
  specialFamilyHealthLeave: 'Special Family Health Leave',
  otherLeave: 'Other Leave',
  suspensionDays: 'Suspension Days',
  daysAttended: 'Attended',
}

// Hard-coded HR demo limits and usage. Update these numbers as needed.
const leaveLimits: Record<keyof AttendanceSummary, number | null> = {
  slForm: 15,
  slMc: 15,
  frl: 6,
  annualLeave: 30,
  hajjLeave: 40,
  umraLeave: 40,
  nopayLeave: null,
  specialLeave: null,
  maternityLeave: 90,
  paternityLeave: 14,
  bereavementLeave: 5,
  specialFamilyHealthLeave: 30,
  otherLeave: null,
  suspensionDays: null,
  daysAttended: null,
  absents: null,
}

const summary: AttendanceSummary = {
  slForm: 2,
  slMc: 1,
  frl: 0,
  annualLeave: 5,
  hajjLeave: 0,
  umraLeave: 0,
  nopayLeave: 0,
  specialLeave: 0,
  maternityLeave: 0,
  paternityLeave: 0,
  bereavementLeave: 0,
  specialFamilyHealthLeave: 0,
  otherLeave: 0,
  suspensionDays: 0,
  daysAttended: 98,
  absents: 4,
}

// Only show certain leave rows when they have been used.
// Some statutory or rarely-used leaves (hajj, umra, special family health, other)
// should be hidden until the staff has an approved application for them.
const hiddenUnlessUsed: Array<keyof AttendanceSummary> = [
  'hajjLeave',
  'umraLeave',
  'specialLeave',
  'specialFamilyHealthLeave',
  'otherLeave',
  'maternityLeave',
  'paternityLeave',
  'bereavementLeave',
  'suspensionDays',
  'nopayLeave',
]

const visibleKeys = computed(() => {
  // Always show attended and absents and core leave counters
  const alwaysShow: Array<keyof AttendanceSummary> = [
    'daysAttended',
    'absents',
    'slForm',
    'slMc',
    'frl',
    'annualLeave',
  ]

  const keys = Object.keys(leaveLimits) as Array<keyof AttendanceSummary>
  return keys.filter((k) => {
    if (alwaysShow.includes(k)) return true
    if (hiddenUnlessUsed.includes(k)) return (summary[k] ?? 0) > 0
    // default: show if policy limit exists or used > 0
    return (leaveLimits[k] !== null) || ((summary[k] ?? 0) > 0)
  })
})
</script>
