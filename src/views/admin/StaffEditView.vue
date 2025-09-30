<script setup lang="ts">
import { reactive, ref, computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'

import AdminLayout from '@/layouts/AdminLayout.vue'
import { useDataStore } from '@/stores/dataStore'
import type { Staff, StaffType } from '@/types'

interface StaffFormState {
  user_id: string
  name: string
  department: string
  position: string
  join_date: string
  leave_count_date: string
  staff_type: StaffType
  email: string
}

const defaultFormState: StaffFormState = {
  user_id: '',
  name: '',
  department: '',
  position: '',
  join_date: '',
  leave_count_date: '',
  staff_type: 'Unknown',
  email: '',
}

const dataStore = useDataStore()
const { staffList, currentStaff } = storeToRefs(dataStore)

const route = useRoute()
const router = useRouter()

const notification = ref<{ type: 'success' | 'error'; message: string } | null>(null)
const loading = ref(false)
const submitting = ref(false)
const deleting = ref(false)

const staffForm = reactive<StaffFormState>({ ...defaultFormState })
const staffTypes: StaffType[] = ['Admin', 'Academic', 'Labor', 'Unknown']

const staffId = computed(() => route.params.id as string | undefined)
const isViewMode = computed(() => route.name === 'hr-staff-view')
const isEditMode = computed(() => !!staffId.value && !isViewMode.value)
const isCreateMode = computed(() => !staffId.value)
const pageTitle = computed(() => {
  if (isViewMode.value) return 'View Staff Member'
  if (isEditMode.value) return 'Edit Staff Member'
  return 'Add New Staff Member'
})
const submitLabel = computed(() => (isEditMode.value ? 'Update Staff' : 'Create Staff'))

function resetForm() {
  Object.assign(staffForm, { ...defaultFormState })
}

function applyStaffToForm(staff: Staff) {
  staffForm.user_id = staff.user_id
  staffForm.name = staff.name
  staffForm.department = staff.department ?? ''
  staffForm.position = staff.position ?? ''
  staffForm.join_date = staff.join_date ?? ''
  staffForm.leave_count_date = staff.leave_count_date ?? ''
  staffForm.staff_type = staff.staff_type
  staffForm.email = staff.email ?? ''
}

function buildPayload(): Staff {
  const payload: Staff = {
    user_id: staffForm.user_id.trim(),
    name: staffForm.name.trim(),
    department: staffForm.department.trim(),
    position: staffForm.position.trim(),
    join_date: staffForm.join_date ? staffForm.join_date : null,
    leave_count_date: staffForm.leave_count_date ? staffForm.leave_count_date : null,
    staff_type: staffForm.staff_type,
  }

  const email = staffForm.email.trim()
  if (email) {
    payload.email = email
  }

  return payload
}

// When editing, preserve the Firestore docId on the payload so save uses the correct document
// and so we can detect conflicts when changing user_id.

async function loadStaffForEdit(id: string) {
  loading.value = true
  notification.value = null

  try {
    if (!staffList.value.length) {
      await dataStore.loadStaffList()
    }

    let staff = staffList.value.find((member) => member.user_id === id) ?? null

    if (!staff) {
      await dataStore.loadCurrentStaff(id)
      staff = currentStaff.value
    }

    if (staff) {
      applyStaffToForm(staff)
    } else {
      notification.value = {
        type: 'error',
        message: 'Unable to find the requested staff member.',
      }
    }
  } catch (error) {
    console.error('Failed to load staff member', error)
    notification.value = {
      type: 'error',
      message: 'Failed to load staff member details. Please try again.',
    }
  } finally {
    loading.value = false
  }
}

async function initialize() {
  resetForm()

  if ((isEditMode.value || isViewMode.value) && staffId.value) {
    await loadStaffForEdit(staffId.value)
  }
}

onMounted(async () => {
  await initialize()
})

watch(
  () => staffId.value,
  async (newId, oldId) => {
    if (newId === oldId) return

    if (newId) {
      await loadStaffForEdit(newId)
    } else {
      resetForm()
    }
  },
)

const goBackToList = async () => {
  await router.push({ name: 'hr-staff' })
}

const handleSubmit = async () => {
  submitting.value = true
  notification.value = null

  const payload = buildPayload()
  if (!payload.user_id || !payload.name) {
    notification.value = {
      type: 'error',
      message: 'Staff ID and name are required.',
    }
    submitting.value = false
    return
  }

  try {
    if (isEditMode.value) {
      // When editing, attach the existing docId if present
      const existing = staffList.value.find((s) => s.user_id === staffId.value) // original by route param
      if (existing?.docId) payload.docId = existing.docId

      // If user_id changed, ensure no other doc uses the new id
      const conflict = staffList.value.find((s) => s.user_id === payload.user_id && s.docId !== payload.docId)
      if (conflict) {
        notification.value = {
          type: 'error',
          message: `Cannot change Staff ID to "${payload.user_id}" because it is already in use by another staff.`,
        }
        submitting.value = false
        return
      }

      await dataStore.updateStaffMember(payload)
      notification.value = { type: 'success', message: 'Staff member updated successfully.' }
    } else {
      // Before creating, ensure user_id is not already taken
      const exists = staffList.value.some((s) => s.user_id === payload.user_id)
      if (exists) {
        notification.value = {
          type: 'error',
          message: `A staff member with ID "${payload.user_id}" already exists. Please use a different Staff ID or edit the existing record.`,
        }
        submitting.value = false
        return
      }

      await dataStore.createStaffMember(payload)
      notification.value = { type: 'success', message: 'Staff member created successfully.' }
    }

    await goBackToList()
  } catch (error) {
    console.error('Failed to save staff member', error)
    notification.value = {
      type: 'error',
      message: 'Failed to save staff member. Please try again.',
    }
  } finally {
    submitting.value = false
  }
}

const handleDelete = async () => {
  if (!isEditMode.value || !staffId.value) return

  deleting.value = true
  notification.value = null

  try {
    await dataStore.deleteStaffMember(staffId.value)
    notification.value = { type: 'success', message: 'Staff member deleted successfully.' }
    await goBackToList()
  } catch (error) {
    console.error('Failed to delete staff member', error)
    notification.value = {
      type: 'error',
      message: 'Failed to delete staff member. Please try again.',
    }
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <AdminLayout>
    <div class="mx-auto max-w-3xl">
        <div class="mb-6 flex items-center justify-between">
          <h1 class="text-2xl font-semibold text-gray-800">{{ pageTitle }}</h1>
          <div class="flex space-x-3">
            <button
              v-if="isViewMode"
              type="button"
              class="rounded-md border border-green-300 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-50"
              @click="router.push(`/hr/staff/${staffId}/edit`)"
            >
              Edit Staff
            </button>
            <button
              type="button"
              class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              @click="goBackToList"
            >
              Back to Staff List
            </button>
          </div>
        </div>      <div v-if="notification" :class="[
        'mb-4 rounded-md border px-4 py-3 text-sm',
        notification.type === 'success'
          ? 'border-green-200 bg-green-50 text-green-700'
          : 'border-red-200 bg-red-50 text-red-700',
      ]">
        {{ notification.message }}
      </div>

      <div v-if="loading" class="rounded-md border border-gray-200 bg-white p-6 text-center text-gray-600">
        Loading staff information...
      </div>

      <form
        v-else
        class="space-y-6 rounded-md border border-gray-200 bg-white p-6 shadow-sm"
        @submit.prevent="handleSubmit"
      >
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label for="user_id" class="mb-1 block text-sm font-medium text-gray-700">Staff ID</label>
            <input
              id="user_id"
              v-model="staffForm.user_id"
              type="text"
              :disabled="!isCreateMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
              required
            />
          </div>

          <div>
            <label for="name" class="mb-1 block text-sm font-medium text-gray-700">Name</label>
            <input
              id="name"
              v-model="staffForm.name"
              type="text"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
              required
            />
          </div>

          <div>
            <label for="department" class="mb-1 block text-sm font-medium text-gray-700">Department</label>
            <input
              id="department"
              v-model="staffForm.department"
              type="text"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label for="position" class="mb-1 block text-sm font-medium text-gray-700">Position</label>
            <input
              id="position"
              v-model="staffForm.position"
              type="text"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label for="staff_type" class="mb-1 block text-sm font-medium text-gray-700">Staff Type</label>
            <select
              id="staff_type"
              v-model="staffForm.staff_type"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
            >
              <option v-for="type in staffTypes" :key="type" :value="type">
                {{ type }}
              </option>
            </select>
          </div>

          <div>
            <label for="email" class="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              v-model="staffForm.email"
              type="email"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label for="join_date" class="mb-1 block text-sm font-medium text-gray-700">Join Date</label>
            <input
              id="join_date"
              v-model="staffForm.join_date"
              type="date"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label for="leave_count_date" class="mb-1 block text-sm font-medium text-gray-700">Leave Count Date</label>
            <input
              id="leave_count_date"
              v-model="staffForm.leave_count_date"
              type="date"
              :disabled="isViewMode"
              class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 disabled:bg-gray-100"
            />
          </div>
        </div>

        <div class="flex flex-wrap gap-3">
          <button
            v-if="!isViewMode"
            type="submit"
            :disabled="submitting || deleting"
            class="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
          >
            <span v-if="submitting">Saving...</span>
            <span v-else>{{ submitLabel }}</span>
          </button>

          <button
            v-if="isEditMode && !isViewMode"
            type="button"
            :disabled="submitting || deleting"
            class="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-400"
            @click="handleDelete"
          >
            <span v-if="deleting">Deleting...</span>
            <span v-else>Delete Staff</span>
          </button>

          <button
            type="button"
            class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            :disabled="submitting || deleting"
            @click="goBackToList"
          >
            {{ isViewMode ? 'Back to List' : 'Cancel' }}
          </button>
        </div>
      </form>
    </div>
  </AdminLayout>
</template>
