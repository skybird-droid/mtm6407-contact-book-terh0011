<template>
  <section v-if="contact">
    <RouterLink :to="{ name: 'contact-detail', params: { id } }" class="back-link">‹ Back to contact</RouterLink>
    <div class="page-head">
      <h1>Edit {{ contact.firstName }} {{ contact.lastName }}</h1>
    </div>
    <ContactForm :initial="contact" submit-label="Save changes" @submit="save" @cancel="cancel" />
  </section>

  <NotFound v-else message="This contact doesn't exist or has been deleted." />
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import NotFound from './NotFound.vue'
import { getContact, updateContact } from '../store/contacts'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()

const contact = computed(() => getContact(props.id))

function save(data) {
  updateContact(props.id, data)
  router.push({ name: 'contact-detail', params: { id: props.id } })
}

function cancel() {
  router.push({ name: 'contact-detail', params: { id: props.id } })
}
</script>
