<template>
  <div class="attendance-period-staff-selector">
    <div class="mb-6 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
      <div class="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        <!-- Date Range -->
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Period Selection
          </label>
          <div class="flex gap-2">
            <input
              v-model="startDate"
              type="date"
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
              @change="onDateChange"
            >
            <span class="flex items-center text-gray-500 dark:text-gray-400">to</span>
            <input
              v-model="endDate"
              type="date"
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
              @change="onDateChange"
            >
          </div>
        </div>

        <!-- Quick Period Buttons -->
        <div class="flex flex-wrap gap-2">
          <button
            @click="setLast7Days"
            :class="[
              'px-3 py-2 text-sm border rounded-lg transition-colors font-medium',
              isLast7Days ? 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white'
            ]"
          >
            Last 7 Days
          </button>
          <button
            @click="setCurrentMonth"
            :class="[
              'px-3 py-2 text-sm border rounded-lg transition-colors font-medium',
              isCurrentMonth ? 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white'
            ]"
          >
            This Month
          </button>
          <button
            @click="setPayablePeriod"
            :class="[
              'px-3 py-2 text-sm border rounded-lg transition-colors font-medium',
              isPayablePeriod ? 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white'
            ]"
          >
            Payable Month
          </button>
          <button
            @click="setPayableYear"
            :class="[
              'px-3 py-2 text-sm border rounded-lg transition-colors font-medium',
              isPayableYear ? 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white'
            ]"
          >
            Payable Year
          </button>
        </div>

        <!-- Staff Selection with Search -->
        <div v-if="canSearchOtherStaff" class="lg:w-64">
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Staff Member
          </label>
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="selectedStaff ? `${selectedStaff.name} (${selectedStaff.user_id})` : 'Search staff by name, ID...'"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-800 dark:text-white"
              @focus="showDropdown = true"
              @blur="handleBlur"
            >

            <!-- Search Results Dropdown -->
            <div
              v-if="showDropdown && (searchQuery || !selectedStaff)"
              class="absolute w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto z-50"
            >
              <div
                v-for="staff in filteredStaff"
                :key="staff.user_id"
                @mousedown="selectStaff(staff)"
                class="p-3 hover:bg-green-50 dark:hover:bg-green-900/20 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
              >
                <div class="font-medium text-gray-900 dark:text-gray-100">{{ staff.name }}</div>
                <div class="text-xs text-gray-500 dark:text-gray-400">
                  {{ staff.user_id }} • {{ staff.position }} • {{ staff.department }}
                </div>
              </div>

              <!-- No results -->
              <div v-if="filteredStaff.length === 0" class="p-3 text-center text-gray-500 dark:text-gray-400">
                <div class="text-sm">No staff found</div>
                <div class="text-xs">Try searching by name, ID, position, or department</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Current Staff Display (for non-admin users) -->
        <div v-else-if="selectedStaff" class="lg:w-64">
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Staff Member
          </label>
          <div class="px-3 py-2 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300">
            {{ selectedStaff.name }} ({{ selectedStaff.user_id }})
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useDataStore } from '@/stores/dataStore'
import { useAuthStore } from '@/stores/authStore'
import { hasPrivilege } from '@/utils/roleHelpers'
import { formatDateLocal, getCurrentMonth } from '@/utils'
import type { Staff } from '@/types'

// Props and Emits
interface Props {
  modelStartDate?: string
  modelEndDate?: string
  modelSelectedStaff?: Staff | null
}

const props = withDefaults(defineProps<Props>(), {
  modelStartDate: '',
  modelEndDate: '',
  modelSelectedStaff: null
})

const emit = defineEmits<{
  'update:modelStartDate': [value: string]
  'update:modelEndDate': [value: string]
  'update:modelSelectedStaff': [value: Staff | null]
  'periodChange': [startDate: string, endDate: string]
  'staffChange': [staff: Staff | null]
}>()

// Data store
const dataStore = useDataStore()
const authStore = useAuthStore()
const { staffList } = storeToRefs(dataStore)

// Local state
const today = new Date()
const defaultSevenDaysAgo = new Date(today)
defaultSevenDaysAgo.setDate(today.getDate() - 6) // 7 days including today

const startDate = ref(props.modelStartDate || formatDateLocal(defaultSevenDaysAgo))
const endDate = ref(props.modelEndDate || formatDateLocal(today))
const selectedStaff = ref<Staff | null>(props.modelSelectedStaff)
const searchQuery = ref('')
const showDropdown = ref(false)

// Computed properties
const canSearchOtherStaff = computed(() => {
  const currentUser = authStore.currentUser
  if (!currentUser?.role) return false

  // Allow search for admin, principal, leading teacher, and administrator
  return hasPrivilege(currentUser.role, 'STAFF_MANAGEMENT') ||
         hasPrivilege(currentUser.role, 'ATTENDANCE_MANAGEMENT')
})

const filteredStaff = computed(() => {
  if (!searchQuery.value) {
    return staffList.value.slice(0, 10) // Show first 10 staff when no search
  }

  const query = searchQuery.value.toLowerCase()
  return staffList.value.filter(staff =>
    staff.name.toLowerCase().includes(query) ||
    staff.user_id.toLowerCase().includes(query) ||
    staff.position.toLowerCase().includes(query) ||
    staff.department.toLowerCase().includes(query)
  )
})

// Quick period checks
const isLast7Days = computed(() => {
  return startDate.value === formatDateLocal(defaultSevenDaysAgo) && endDate.value === formatDateLocal(today)
})

const isCurrentMonth = computed(() => {
  const { start, end } = getCurrentMonth()
  return startDate.value === formatDateLocal(start) && endDate.value === formatDateLocal(end)
})

const isPayablePeriod = computed(() => {
  // From 16th of last month to 15th of this month
  const today = new Date()
  const thisMonth = today.getMonth()
  const thisYear = today.getFullYear()

  const startDate16 = new Date(thisYear, thisMonth - 1, 16) // 16th of last month
  const endDate15 = new Date(thisYear, thisMonth, 15) // 15th of this month

  return startDate.value === formatDateLocal(startDate16) && endDate.value === formatDateLocal(endDate15)
})

const isPayableYear = computed(() => {
  if (!selectedStaff.value?.leave_count_date) return false

  const leaveCountDate = new Date(selectedStaff.value.leave_count_date)
  const leaveCountMonth = leaveCountDate.getMonth()
  const leaveCountDay = leaveCountDate.getDate()
  const currentYear = new Date().getFullYear()

  // From leave count day/month of last year to day before leave count day/month of this year
  const payableStart = new Date(currentYear - 1, leaveCountMonth, leaveCountDay)
  const payableEnd = new Date(currentYear, leaveCountMonth, leaveCountDay - 1)

  return startDate.value === formatDateLocal(payableStart) && endDate.value === formatDateLocal(payableEnd)
})

// Methods
const setLast7Days = () => {
  const today = new Date()
  const sevenDaysAgo = new Date(today)
  sevenDaysAgo.setDate(today.getDate() - 6) // 7 days including today

  startDate.value = formatDateLocal(sevenDaysAgo)
  endDate.value = formatDateLocal(today)
  onDateChange()
}

const setCurrentMonth = () => {
  const { start, end } = getCurrentMonth()
  startDate.value = formatDateLocal(start)
  endDate.value = formatDateLocal(end)
  onDateChange()
}

const setPayablePeriod = () => {
  // From 16th of last month to 15th of this month
  const today = new Date()
  const thisMonth = today.getMonth()
  const thisYear = today.getFullYear()

  const startDate16 = new Date(thisYear, thisMonth - 1, 16) // 16th of last month
  const endDate15 = new Date(thisYear, thisMonth, 15) // 15th of this month

  startDate.value = formatDateLocal(startDate16)
  endDate.value = formatDateLocal(endDate15)
  onDateChange()
}

const setPayableYear = () => {
  if (!selectedStaff.value?.leave_count_date) {
    alert('Please select a staff member with a leave count date first to calculate payable year')
    return
  }

  const leaveCountDate = new Date(selectedStaff.value.leave_count_date)
  const leaveCountMonth = leaveCountDate.getMonth()
  const leaveCountDay = leaveCountDate.getDate()
  const currentYear = new Date().getFullYear()

  // From leave count day/month of last year to day before leave count day/month of this year
  const payableStart = new Date(currentYear - 1, leaveCountMonth, leaveCountDay)
  const payableEnd = new Date(currentYear, leaveCountMonth, leaveCountDay - 1)

  startDate.value = formatDateLocal(payableStart)
  endDate.value = formatDateLocal(payableEnd)
  onDateChange()
}

const selectStaff = (staff: Staff) => {
  selectedStaff.value = staff
  searchQuery.value = ''
  showDropdown.value = false
  emit('update:modelSelectedStaff', staff)
  emit('staffChange', staff)
}

const handleBlur = () => {
  // Delay hiding dropdown to allow click events
  setTimeout(() => {
    showDropdown.value = false
    if (!selectedStaff.value) {
      searchQuery.value = ''
    }
  }, 200)
}

const onDateChange = () => {
  emit('update:modelStartDate', startDate.value)
  emit('update:modelEndDate', endDate.value)
  emit('periodChange', startDate.value, endDate.value)
}

// Watch for prop changes
watch(() => props.modelStartDate, (newValue) => {
  if (newValue !== startDate.value) {
    startDate.value = newValue
  }
})

watch(() => props.modelEndDate, (newValue) => {
  if (newValue !== endDate.value) {
    endDate.value = newValue
  }
})

watch(() => props.modelSelectedStaff, (newValue) => {
  selectedStaff.value = newValue
  if (!newValue) {
    searchQuery.value = ''
  }
})

// Initialize
onMounted(async () => {
  await dataStore.loadStaffList()
})
</script>
