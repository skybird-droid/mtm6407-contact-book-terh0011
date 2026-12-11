import { reactive, computed } from 'vue'

const STORAGE_KEY = 'contact-book.contacts'

// A few sample contacts so the app isn't empty on first visit.
const SEED = [
  { firstName: 'Ada', lastName: 'Lovelace', email: 'ada@analytical.engine', phone: '613-555-0142', company: 'Analytical Engines Ltd.', jobTitle: 'Mathematician', address: '12 St James Square, London', birthday: '1815-12-10', notes: 'Wrote the first published algorithm.' },
  { firstName: 'Alan', lastName: 'Turing', email: 'alan@bletchley.org', phone: '613-555-0199', company: 'Bletchley Park', jobTitle: 'Cryptanalyst', address: 'Bletchley, Milton Keynes', birthday: '1912-06-23', notes: '' },
  { firstName: 'Grace', lastName: 'Hopper', email: 'grace@navy.mil', phone: '613-555-0117', company: 'US Navy', jobTitle: 'Rear Admiral', address: 'Arlington, Virginia', birthday: '1906-12-09', notes: 'Popularized the term "debugging".' },
  { firstName: 'Tim', lastName: 'Berners-Lee', email: 'tim@w3.org', phone: '', company: 'W3C', jobTitle: 'Director', address: '', birthday: '1955-06-08', notes: '' },
  { firstName: 'Margaret', lastName: 'Hamilton', email: 'margaret@mit.edu', phone: '613-555-0168', company: 'MIT Instrumentation Lab', jobTitle: 'Software Engineer', address: 'Cambridge, Massachusetts', birthday: '1936-08-17', notes: 'Led Apollo flight software.' },
]

function newId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2)
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Corrupt data: fall through to the seed list.
  }
  const now = new Date().toISOString()
  return SEED.map((c) => ({ ...c, id: newId(), createdAt: now, updatedAt: now }))
}

const state = reactive({ contacts: load() })

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.contacts))
}
save() // persist the seed on first run

function clean(data) {
  const out = {}
  for (const [k, v] of Object.entries(data)) out[k] = typeof v === 'string' ? v.trim() : v
  return out
}

export function fullName(c) {
  return `${c.firstName} ${c.lastName}`.trim()
}

export function compareByLastName(a, b) {
  const opts = { sensitivity: 'base' }
  return (
    a.lastName.localeCompare(b.lastName, undefined, opts) ||
    a.firstName.localeCompare(b.firstName, undefined, opts)
  )
}

export const sortedContacts = computed(() => [...state.contacts].sort(compareByLastName))

export function getContact(id) {
  return state.contacts.find((c) => c.id === id)
}

export function createContact(data) {
  const now = new Date().toISOString()
  const contact = { ...clean(data), id: newId(), createdAt: now, updatedAt: now }
  state.contacts.push(contact)
  save()
  return contact
}

export function updateContact(id, data) {
  const index = state.contacts.findIndex((c) => c.id === id)
  if (index === -1) return null
  const existing = state.contacts[index]
  state.contacts[index] = { ...existing, ...clean(data), id, createdAt: existing.createdAt, updatedAt: new Date().toISOString() }
  save()
  return state.contacts[index]
}

export function deleteContact(id) {
  const index = state.contacts.findIndex((c) => c.id === id)
  if (index === -1) return false
  state.contacts.splice(index, 1)
  save()
  return true
}
