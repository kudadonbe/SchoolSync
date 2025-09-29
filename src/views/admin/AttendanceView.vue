<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import EnhancedAttendanceSheet from '@/components/hr/attendance/EnhancedAttendanceSheet.vue'

// Handle user selection state
const selectedUserId = ref<string | null>(null)

// Function to update selected user (can be passed to child components)
const handleUpdateUser = (userId: string) => {
  selectedUserId.value = userId
}
</script>

<template>
  <AdminLayout>
    <EnhancedAttendanceSheet
      :selectedUserId="selectedUserId"
      @updateUser="handleUpdateUser"
    />
  </AdminLayout>
</template>
