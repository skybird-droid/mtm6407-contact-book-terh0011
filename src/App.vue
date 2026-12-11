<template>
  <header class="topbar">
    <div class="container topbar-inner">
      <RouterLink to="/" class="brand">
        <span class="brand-logo" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4" /><path d="M4 21c1.2-4 4.2-6 8-6s6.8 2 8 6" /></svg>
        </span>
        Contact Book
      </RouterLink>
      <RouterLink v-if="route.name !== 'contact-new'" to="/contacts/new" class="btn btn-primary">
        <span aria-hidden="true">＋</span> New contact
      </RouterLink>
    </div>
  </header>

  <main class="container">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" :key="route.fullPath.split('?')[0]" />
      </Transition>
    </RouterView>
  </main>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
