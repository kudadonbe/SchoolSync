<script setup lang="ts">
// src/views/admin/StaffView.vue

import AttendanceSummary from "@/components/hr/attendance/AttendanceSummary.vue";
import StaffInfo from "@/components/StaffInfo.vue";
import AttendanceSheet from "@/components/hr/attendance/AttendanceSheet.vue";
import EnhancedAttendanceSheet from "@/components/hr/attendance/EnhancedAttendanceSheet.vue";
import { ref, computed, onMounted, onUnmounted } from "vue";


import { useAuthStore } from '@/stores/authStore'

const isMobilePortrait = ref(false)

const checkWidth = () => {
  isMobilePortrait.value = window.innerWidth <= 412
}

onMounted(() => {
  checkWidth()
  window.addEventListener('resize', checkWidth)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkWidth)
})

const authStore = useAuthStore()

const staffId = computed(() => authStore.currentUser?.staffId ?? null)
// console.log("staffId", staffId.value);


// ✅ Track the selected user across components
const selectedUserId = ref(staffId.value); // Default to the first user

// ✅ Toggle between original and enhanced attendance sheet
const useEnhanced = ref(false); // Start with original for comparison

// ✅ Update selected user when changed in StaffInfo
const updateUser = (userId: string) => {
  selectedUserId.value = userId;
};

</script>

<template>
  <div :class="[isMobilePortrait ? 'p-0 m-0 w-full' : 'p-6 max-w-6xl mx-auto', 'transition-all duration-200']">
    <!-- <h1 class="text-3xl font-semibold text-green-700 mb-6">Overview</h1> -->

    <!-- Two-column layout -->
    <div class="grid grid-cols-1 md:grid-cols-7 gap-6 shadow-md rounded-lg">
      <!-- Left: Staff Information -->
      <div class="md:col-span-4">
        <StaffInfo :selectedUserId="selectedUserId" @updateUser="updateUser" />
      </div>

      <!-- Right: Attendance Summary (Small font) -->
      <div class="md:col-span-3">
        <AttendanceSummary :selectedUserId="selectedUserId" />
      </div>
    </div>

    <!-- Full width: Attendance Sheet -->
    <div class="mt-6">
      <!-- Toggle between Original and Enhanced Attendance Sheet -->
      <div class="mb-4 flex gap-2">
        <button
          @click="useEnhanced = false"
          :class="[
            'px-4 py-2 rounded-md text-sm font-medium transition-colors',
            !useEnhanced
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          ]"
        >
          Original AttendanceSheet
        </button>
        <button
          @click="useEnhanced = true"
          :class="[
            'px-4 py-2 rounded-md text-sm font-medium transition-colors',
            useEnhanced
              ? 'bg-green-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          ]"
        >
          Enhanced AttendanceSheet
        </button>
      </div>

      <!-- Original AttendanceSheet -->
      <AttendanceSheet v-if="!useEnhanced" :selectedUserId="selectedUserId" />

      <!-- Enhanced AttendanceSheet -->
      <EnhancedAttendanceSheet
        v-if="useEnhanced"
        :selectedUserId="selectedUserId"
        @updateUser="updateUser"
      />
    </div>
  </div>
</template>
