<template>
  <div class="empty card">
    <p class="empty-title">Not found</p>
    <p class="muted">{{ message }}</p>
    <RouterLink to="/" class="btn btn-primary">Back to contacts</RouterLink>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, default: "The page you're looking for doesn't exist." },
})
</script>
