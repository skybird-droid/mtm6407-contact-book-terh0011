<template>
  <section>
    <div class="page-head">
      <h1>Contacts</h1>
      <span class="muted">{{ countLabel }}</span>
    </div>

    <div class="search">
      <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input
        v-model="query"
        type="search"
        placeholder="Filter by first or last name…"
        aria-label="Filter contacts by first or last name"
        autocomplete="off"
      />
      <button v-if="query" class="search-clear" type="button" aria-label="Clear filter" @click="query = ''">×</button>
    </div>

    <div v-if="!sortedContacts.length" class="empty card">
      <p class="empty-title">Your contact book is empty</p>
      <p class="muted">Add your first contact to get started.</p>
      <RouterLink to="/contacts/new" class="btn btn-primary">＋ New contact</RouterLink>
    </div>

    <div v-else-if="!filtered.length" class="empty card">
      <p class="empty-title">No matches for “{{ query }}”</p>
      <p class="muted">Try a different first or last name.</p>
      <button class="btn" type="button" @click="query = ''">Clear filter</button>
    </div>

    <div v-else class="groups">
      <section v-for="group in groups" :key="group.letter" class="group">
        <h2 class="group-letter">{{ group.letter }}</h2>
        <ul class="contact-list card">
          <li v-for="c in group.items" :key="c.id">
            <RouterLink :to="{ name: 'contact-detail', params: { id: c.id } }" class="contact-row">
              <ContactAvatar :contact="c" />
              <span class="contact-text">
                <span class="contact-name">{{ c.firstName }} <strong>{{ c.lastName }}</strong></span>
                <span class="contact-sub">{{ c.email }}</span>
              </span>
              <span class="chevron" aria-hidden="true">›</span>
            </RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ContactAvatar from '../components/ContactAvatar.vue'
import { sortedContacts, fullName } from '../store/contacts'

const route = useRoute()
const router = useRouter()

// Keep the filter in the URL (?q=) so it survives navigating to a contact and back.
const query = computed({
  get: () => (typeof route.query.q === 'string' ? route.query.q : ''),
  set: (q) => router.replace({ query: q ? { q } : {} }),
})

const filtered = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return sortedContacts.value
  return sortedContacts.value.filter((c) => {
    const first = c.firstName.toLowerCase()
    const last = c.lastName.toLowerCase()
    const full = fullName(c).toLowerCase()
    return terms.every((t) => first.includes(t) || last.includes(t) || full.includes(t))
  })
})

const groups = computed(() => {
  const map = new Map()
  for (const c of filtered.value) {
    const ch = (c.lastName[0] || '#').toUpperCase()
    const letter = /[A-Z]/.test(ch) ? ch : '#'
    if (!map.has(letter)) map.set(letter, [])
    map.get(letter).push(c)
  }
  return [...map].map(([letter, items]) => ({ letter, items }))
})

const countLabel = computed(() => {
  const total = sortedContacts.value.length
  const shown = filtered.value.length
  const noun = total === 1 ? 'contact' : 'contacts'
  return query.value ? `${shown} of ${total} ${noun}` : `${total} ${noun}`
})
</script>
