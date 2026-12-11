<template>
  <section v-if="contact">
    <RouterLink to="/" class="back-link">‹ All contacts</RouterLink>

    <div class="card detail">
      <div class="detail-head">
        <ContactAvatar :contact="contact" size="lg" />
        <div>
          <h1>{{ contact.firstName }} {{ contact.lastName }}</h1>
          <p v-if="subtitle" class="muted">{{ subtitle }}</p>
        </div>
      </div>

      <dl class="detail-grid">
        <div>
          <dt>Email</dt>
          <dd><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>
            <a v-if="contact.phone" :href="`tel:${contact.phone}`">{{ contact.phone }}</a>
            <span v-else class="muted">—</span>
          </dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{{ contact.company || '—' }}</dd>
        </div>
        <div>
          <dt>Job title</dt>
          <dd>{{ contact.jobTitle || '—' }}</dd>
        </div>
        <div>
          <dt>Birthday</dt>
          <dd>{{ birthday || '—' }}</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd class="pre">{{ contact.address || '—' }}</dd>
        </div>
        <div class="span-2">
          <dt>Notes</dt>
          <dd class="pre">{{ contact.notes || '—' }}</dd>
        </div>
      </dl>

      <p class="meta muted">
        Added {{ formatDateTime(contact.createdAt) }}
        <template v-if="contact.updatedAt !== contact.createdAt"> · Updated {{ formatDateTime(contact.updatedAt) }}</template>
      </p>

      <div class="actions">
        <RouterLink :to="{ name: 'contact-edit', params: { id } }" class="btn btn-primary">Edit contact</RouterLink>
        <button type="button" class="btn btn-danger" @click="remove">Delete contact</button>
      </div>
    </div>
  </section>

  <NotFound v-else message="This contact doesn't exist or has been deleted." />
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import ContactAvatar from '../components/ContactAvatar.vue'
import NotFound from './NotFound.vue'
import { getContact, deleteContact, fullName } from '../store/contacts'

const props = defineProps({ id: { type: String, required: true } })
const router = useRouter()

const contact = computed(() => getContact(props.id))

const subtitle = computed(() =>
  [contact.value?.jobTitle, contact.value?.company].filter(Boolean).join(' at ')
)

const birthday = computed(() => {
  const b = contact.value?.birthday
  if (!b) return ''
  // Parse YYYY-MM-DD as a local date to avoid timezone shifting.
  const [y, m, d] = b.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
})

function formatDateTime(iso) {
  return iso ? new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : ''
}

function remove() {
  if (!confirm(`Delete ${fullName(contact.value)}? This cannot be undone.`)) return
  deleteContact(props.id)
  router.push({ name: 'home' })
}
</script>
