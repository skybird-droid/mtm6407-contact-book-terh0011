<template>
  <section>
    <RouterLink to="/" class="back-link">‹ All contacts</RouterLink>
    <div class="page-head">
      <h1>New contact</h1>
    </div>
    <ContactForm submit-label="Create contact" @submit="create" @cancel="router.back()" />
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import { createContact } from '../store/contacts'

const router = useRouter()

function create(data) {
  const contact = createContact(data)
  router.push({ name: 'contact-detail', params: { id: contact.id } })
}
</script>
