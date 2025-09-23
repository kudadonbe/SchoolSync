<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold text-gray-800">CSC Leave Balance & Regulations</h3>
      <div class="text-sm text-gray-500">
        <div>Leave Year: {{ currentYear }}</div>
        <div v-if="leaveYearRange" class="text-xs mt-1">{{ leaveYearRange }}</div>
      </div>
    </div>

    <div v-if="!staff" class="text-center py-8 text-gray-500">
      <ChartBarIcon class="w-16 h-16 mx-auto mb-4 text-gray-300" />
      <p>Select a staff member to view their CSC leave balance</p>
    </div>

    <div v-else class="space-y-6">
      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-blue-100 text-sm">Total Applications</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.totalApplications }}</p>
            </div>
            <ClipboardDocumentListIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>

        <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-100 text-sm">Approved</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.approvedApplications }}</p>
            </div>
            <CheckCircleIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>

        <div class="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-yellow-100 text-sm">Pending</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.pendingApplications }}</p>
            </div>
            <ClockIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>

        <div class="bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-red-100 text-sm">Days Used</p>
              <p class="text-2xl font-bold">{{ leaveStatistics.totalDaysUsed }}</p>
            </div>
            <CalendarDaysIcon class="w-8 h-8 opacity-80" />
          </div>
        </div>
      </div>

      <!-- CSC Leave Balance Details -->
      <div class="space-y-4">
        <h4 class="text-md font-semibold text-gray-700 mb-3">CSC Leave Entitlements & Usage</h4>

        <!-- Annual Leave -->
        <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div class="flex justify-between items-center mb-2">
            <span class="font-medium text-blue-800">Annual Leave</span>
            <span class="text-sm text-blue-600">{{ leaveBalance.annual.used }}/{{ leaveBalance.annual.total }} days</span>
          </div>
          <div class="w-full bg-blue-200 rounded-full h-3 mb-2">
            <div
              class="h-3 rounded-full bg-blue-600 transition-all duration-300"
              :style="{ width: `${Math.min((leaveBalance.annual.used / leaveBalance.annual.total) * 100, 100)}%` }"
            ></div>
          </div>
          <div class="text-xs text-blue-600">
            <strong>CSC Rule:</strong> 30 days per year • Remaining: {{ leaveBalance.annual.remaining }} days
          </div>
        </div>

        <!-- Sick Leave (Complex Rules) -->
        <div class="bg-red-50 p-4 rounded-lg border border-red-200">
          <div class="mb-3">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-red-800">Sick Leave (Total)</span>
              <span class="text-sm text-red-600">{{ leaveBalance.sickTotal.used }}/{{ leaveBalance.sickTotal.total }} days</span>
            </div>
            <div class="w-full bg-red-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-red-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.sickTotal.used / leaveBalance.sickTotal.total) * 100, 100)}%` }"
              ></div>
            </div>
          </div>

          <!-- Sick Leave Breakdown -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="bg-white p-3 rounded border">
              <div class="font-medium text-gray-700 mb-1">Form Sick Leave</div>
              <div class="text-lg font-bold text-red-600">{{ leaveBalance.sickForm.used }}/15 days</div>
              <div class="text-gray-600">Maximum allowed per year</div>
              <div class="text-gray-600">Max 2 consecutive days without MC</div>
            </div>
            <div class="bg-white p-3 rounded border">
              <div class="font-medium text-gray-700 mb-1">MC Sick Leave</div>
              <div class="text-lg font-bold text-red-600">{{ leaveBalance.sickMc.used }} days</div>
              <div class="text-gray-600">Remaining total: {{ leaveBalance.sickTotal.remaining }} days</div>
            </div>
          </div>

          <div class="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
            <div class="text-xs text-yellow-800">
              <strong>CSC Rule:</strong> Total sick leave allocation is 30 days. Form sick leave is limited to 15 days maximum per year (max 2 consecutive days). MC sick leave can use the remaining allocation. From 3rd consecutive day, MC is required.
            </div>
          </div>
        </div>

        <!-- Family Responsibility Leave -->
        <div class="bg-green-50 p-4 rounded-lg border border-green-200">
          <div class="flex justify-between items-center mb-2">
            <span class="font-medium text-green-800">Family Responsibility Leave (FRL)</span>
            <span class="text-sm text-green-600">{{ leaveBalance.family.used }}/{{ leaveBalance.family.total }} days</span>
          </div>
          <div class="w-full bg-green-200 rounded-full h-3 mb-2">
            <div
              class="h-3 rounded-full bg-green-600 transition-all duration-300"
              :style="{ width: `${Math.min((leaveBalance.family.used / leaveBalance.family.total) * 100, 100)}%` }"
            ></div>
          </div>
          <div class="text-xs text-green-600">
            <strong>CSC Rule:</strong> 10 days per year • Remaining: {{ leaveBalance.family.remaining }} days
          </div>
        </div>

        <!-- Maternity/Paternity Leave -->
        <div v-if="leaveBalance.maternity.used > 0 || leaveBalance.paternity.used > 0" class="space-y-3">
          <div v-if="leaveBalance.maternity.used > 0" class="bg-pink-50 p-4 rounded-lg border border-pink-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-pink-800">Maternity Leave</span>
              <span class="text-sm text-pink-600">{{ leaveBalance.maternity.used }}/{{ leaveBalance.maternity.total }} days</span>
            </div>
            <div class="w-full bg-pink-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-pink-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.maternity.used / leaveBalance.maternity.total) * 100, 100)}%` }"
              ></div>
            </div>
            <div class="text-xs text-pink-600">
              <strong>CSC Rule:</strong> 60 days per childbirth • Remaining: {{ leaveBalance.maternity.remaining }} days
            </div>
          </div>

          <div v-if="leaveBalance.paternity.used > 0" class="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-indigo-800">Paternity Leave</span>
              <span class="text-sm text-indigo-600">{{ leaveBalance.paternity.used }}/{{ leaveBalance.paternity.total }} days</span>
            </div>
            <div class="w-full bg-indigo-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-indigo-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.paternity.used / leaveBalance.paternity.total) * 100, 100)}%` }"
              ></div>
            </div>
            <div class="text-xs text-indigo-600">
              <strong>CSC Rule:</strong> 30 days per childbirth • Remaining: {{ leaveBalance.paternity.remaining }} days
            </div>
          </div>
        </div>

        <!-- Religious Leave -->
        <div v-if="leaveBalance.hajj.used > 0 || leaveBalance.umra.used > 0" class="space-y-3">
          <div v-if="leaveBalance.hajj.used > 0" class="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-purple-800">Hajj Leave</span>
              <span class="text-sm text-purple-600">{{ leaveBalance.hajj.used }}/{{ leaveBalance.hajj.total }} days</span>
            </div>
            <div class="w-full bg-purple-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-purple-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.hajj.used / leaveBalance.hajj.total) * 100, 100)}%` }"
              ></div>
            </div>
            <div class="text-xs text-purple-600">
              <strong>CSC Rule:</strong> 45 days (once in lifetime) • Remaining: {{ leaveBalance.hajj.remaining }} days
            </div>
          </div>

          <div v-if="leaveBalance.umra.used > 0" class="bg-teal-50 p-4 rounded-lg border border-teal-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-teal-800">Umra Leave</span>
              <span class="text-sm text-teal-600">{{ leaveBalance.umra.used }}/{{ leaveBalance.umra.total }} days</span>
            </div>
            <div class="w-full bg-teal-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-teal-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.umra.used / leaveBalance.umra.total) * 100, 100)}%` }"
              ></div>
            </div>
            <div class="text-xs text-teal-600">
              <strong>CSC Rule:</strong> 15 days per Umra • Remaining: {{ leaveBalance.umra.remaining }} days
            </div>
          </div>
        </div>

        <!-- Other Leave Types -->
        <div v-if="hasOtherLeaves" class="space-y-3">
          <div v-if="leaveBalance.specialFamilyHealth.used > 0" class="bg-orange-50 p-4 rounded-lg border border-orange-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-orange-800">Special Family Health Leave</span>
              <span class="text-sm text-orange-600">{{ leaveBalance.specialFamilyHealth.used }}/{{ leaveBalance.specialFamilyHealth.total }} days</span>
            </div>
            <div class="w-full bg-orange-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-orange-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.specialFamilyHealth.used / leaveBalance.specialFamilyHealth.total) * 100, 100)}%` }"
              ></div>
            </div>
            <div class="text-xs text-orange-600">
              <strong>CSC Rule:</strong> 30 days for family health care • Remaining: {{ leaveBalance.specialFamilyHealth.remaining }} days
            </div>
          </div>

          <div v-if="leaveBalance.bereavement.used > 0" class="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-gray-800">Bereavement Leave</span>
              <span class="text-sm text-gray-600">{{ leaveBalance.bereavement.used }}/{{ leaveBalance.bereavement.total }} days</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div
                class="h-3 rounded-full bg-gray-600 transition-all duration-300"
                :style="{ width: `${Math.min((leaveBalance.bereavement.used / leaveBalance.bereavement.total) * 100, 100)}%` }"
              ></div>
            </div>
            <div class="text-xs text-gray-600">
              <strong>CSC Rule:</strong> 7 days per bereavement • Remaining: {{ leaveBalance.bereavement.remaining }} days
            </div>
          </div>

          <div v-if="leaveBalance.unpaid.used > 0" class="bg-red-50 p-4 rounded-lg border border-red-200">
            <div class="flex justify-between items-center mb-2">
              <span class="font-medium text-red-800">Unpaid Leave</span>
              <span class="text-sm text-red-600">{{ leaveBalance.unpaid.used }} days used</span>
            </div>
            <div class="text-xs text-red-600">
              <strong>CSC Rule:</strong> No limit but subject to approval and affects salary
            </div>
          </div>
        </div>
      </div>

      <!-- Leave Year Explanation -->
      <div v-if="staff" class="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-4">
        <h4 class="text-md font-semibold text-blue-700 mb-2">
          <CalendarDaysIcon class="w-5 h-5 inline mr-2" />
          Leave Year Calculation
        </h4>
        <div class="text-sm text-blue-600 space-y-1">
          <div><strong>Staff:</strong> {{ staff.name }}</div>
          <div><strong>Leave Count Date:</strong> {{ staff.leave_count_date || 'Not set' }}</div>
          <div><strong>Join Date:</strong> {{ staff.join_date || 'Not set' }}</div>
          <div v-if="leaveYearRange"><strong>Current Leave Year:</strong> {{ leaveYearRange }}</div>
          <div class="text-xs mt-2 p-2 bg-blue-100 rounded">
            <InformationCircleIcon class="w-4 h-4 inline mr-1" />
            <strong>Note:</strong> Leave balances are calculated based on the leave count date. If no leave count date is set, join date is used. If neither is available, January 1st is used as the default.
          </div>
        </div>
      </div>

      <!-- CSC Regulations Summary -->
      <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 class="text-md font-semibold text-gray-700 mb-3">
          <ClipboardDocumentListIcon class="w-5 h-5 inline mr-2" />
          CSC Leave Regulations Summary
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <ul class="space-y-1">
              <li>• <strong>Annual Leave:</strong> 30 days per year</li>
              <li>• <strong>Sick Leave (Form):</strong> Maximum 15 days per year, max 2 consecutive</li>
              <li>• <strong>Sick Leave (Total):</strong> 30 days including MC</li>
              <li>• <strong>Family Responsibility:</strong> 10 days per year</li>
            </ul>
          </div>
          <div>
            <ul class="space-y-1">
              <li>• <strong>Maternity:</strong> 60 days per childbirth</li>
              <li>• <strong>Paternity:</strong> 30 days per childbirth</li>
              <li>• <strong>Hajj:</strong> 45 days (lifetime)</li>
              <li>• <strong>Umra:</strong> 15 days per pilgrimage</li>
            </ul>
          </div>
        </div>

        <div class="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <p class="text-xs text-yellow-800">
            <strong>Important:</strong> Form sick leave is limited to 15 days maximum per year and only 2 consecutive days at a time. From the 3rd consecutive day onwards, a medical certificate is required. Total sick leave (form + MC) cannot exceed 30 days per year.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLeaveBalance } from '@/composables/useLeaveBalance'
import {
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  CalendarDaysIcon,
  ClipboardDocumentListIcon,
  InformationCircleIcon
} from '@heroicons/vue/24/outline'
import type { Staff } from '@/types'

// Props
const props = defineProps<{
  staff: Staff | null
}>()

// Composables
const { leaveBalance, leaveStatistics, currentYear, leaveYearRange } = useLeaveBalance(props.staff)

// Computed properties
const hasOtherLeaves = computed(() => {
  return (
    leaveBalance.value.specialFamilyHealth.used > 0 ||
    leaveBalance.value.bereavement.used > 0 ||
    leaveBalance.value.unpaid.used > 0
  )
})
</script>
