<template>
  <span class="avatar" :class="`avatar-${size}`" :style="{ background: color }" aria-hidden="true">{{ initials }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  contact: { type: Object, required: true },
  size: { type: String, default: 'md' },
})

const initials = computed(() =>
  ((props.contact.firstName?.[0] || '') + (props.contact.lastName?.[0] || '')).toUpperCase() || '?'
)

const PALETTE = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626', '#db2777', '#7c3aed', '#2563eb']
const color = computed(() => {
  const s = (props.contact.firstName || '') + (props.contact.lastName || '')
  let h = 0
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return PALETTE[h % PALETTE.length]
})
</script>
