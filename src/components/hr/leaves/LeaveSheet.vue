<template>
  <StaffDetals :selectedUserId="selectedUserId" @updateUser="updateUser" />
  <div class="my-4 font-semibold text-lg text-green-700 text-bold">Leave History</div>
  <table class="w-full table-auto border border-gray-300 text-xs md:text-sm">
        <thead class="bg-green-600 text-white">
          <tr>
            <th class="">REFERENCE NO</th>
            <th class="">LEAVE TYPE</th>
            <th class="">FROM</th>
            <th class="">TO</th>
            <th class="">DAYS</th>
            <th class="">STATUS</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(leave, index) in leaves" :key="index">
            <td class="p-2 text-center">{{ leave.referenceNo }}</td>
            <td class="p-2 text-left">{{ leave.leaveType }}</td>
            <td class="p-2 text-center">{{ leave.from }}</td>
            <td class="p-2 text-center">{{ leave.to }}</td>
            <td class="p-2 text-center">{{ leave.days }}</td>
            <td class="p-2 text-center">
              <span class="px-2 py-1 bg-yellow-200 text-yellow-800 rounded-full text-xs font-semibold">Pending</span>
            </td>
          </tr>
        </tbody>
      </table>
</template>



<script setup lang="ts">
import { ref } from 'vue';
// import StaffInfo from '@/components/StaffInfo.vue';
import StaffDetals from '@/views/admin/StaffDetals.vue';

const selectedUserId = ref<string | null>(null); // Replace with actual selected user ID logic
const updateUser = (userId: string) => {
  selectedUserId.value = userId;
};

const leaves = ref([
  // Example leave data
  {
    referenceNo: 'SLR/GS97/2025/1',
    ref: 'N/A',
    leaveType: 'Annual Leave',
    from: '01-05-2025',
    to: '05-05-2025',
    days: 5,
    status: 'Pending',
  },
  // Add more leave records as needed
]);
</script>
