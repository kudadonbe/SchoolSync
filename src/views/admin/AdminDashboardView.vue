<script setup lang="ts">
// src/views/admin/AdminDashboardView.vue
import AdminLayout from '@/layouts/AdminLayout.vue';
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-bold">Admin Dashboard</h1>
    <RouterLink to="/admin/users" class="text-blue-600 hover:underline ml-4">Users Management</RouterLink>
  </AdminLayout>
</template>
