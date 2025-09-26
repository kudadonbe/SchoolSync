<template>
  <div :class="className">
    <template v-for="(part, index) in messageParts" :key="index">
      <a
        v-if="part.type === 'link'"
        :href="part.url"
        target="_blank"
        rel="noopener noreferrer"
        class="text-inherit underline hover:no-underline"
      >
        {{ part.content }}
      </a>
      <span v-else>{{ part.content }}</span>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { MessagePart } from '@/utils/messageHelpers'

interface Props {
  messageParts: MessagePart[]
  className?: string
}

withDefaults(defineProps<Props>(), {
  className: ''
})
</script>
