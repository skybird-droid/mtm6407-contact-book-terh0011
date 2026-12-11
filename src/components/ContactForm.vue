<template>
  <form class="card form" novalidate @submit.prevent="submit">
    <fieldset>
      <legend>Name</legend>
      <div class="row">
        <div class="field">
          <label for="firstName">First name <span class="req">*</span></label>
          <input id="firstName" v-model="form.firstName" autocomplete="given-name" :aria-invalid="!!errors.firstName" />
          <p v-if="errors.firstName" class="error">{{ errors.firstName }}</p>
        </div>
        <div class="field">
          <label for="lastName">Last name <span class="req">*</span></label>
          <input id="lastName" v-model="form.lastName" autocomplete="family-name" :aria-invalid="!!errors.lastName" />
          <p v-if="errors.lastName" class="error">{{ errors.lastName }}</p>
        </div>
      </div>
    </fieldset>

    <fieldset>
      <legend>Contact</legend>
      <div class="row">
        <div class="field">
          <label for="email">Email <span class="req">*</span></label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errors.email" />
          <p v-if="errors.email" class="error">{{ errors.email }}</p>
        </div>
        <div class="field">
          <label for="phone">Phone</label>
          <input id="phone" v-model="form.phone" type="tel" autocomplete="tel" />
        </div>
      </div>
      <div class="field">
        <label for="address">Address</label>
        <textarea id="address" v-model="form.address" rows="2" autocomplete="street-address" />
      </div>
    </fieldset>

    <fieldset>
      <legend>Work &amp; more</legend>
      <div class="row">
        <div class="field">
          <label for="company">Company</label>
          <input id="company" v-model="form.company" autocomplete="organization" />
        </div>
        <div class="field">
          <label for="jobTitle">Job title</label>
          <input id="jobTitle" v-model="form.jobTitle" autocomplete="organization-title" />
        </div>
      </div>
      <div class="row">
        <div class="field">
          <label for="birthday">Birthday</label>
          <input id="birthday" v-model="form.birthday" type="date" />
        </div>
        <div class="field" />
      </div>
      <div class="field">
        <label for="notes">Notes</label>
        <textarea id="notes" v-model="form.notes" rows="3" />
      </div>
    </fieldset>

    <div class="actions">
      <button type="submit" class="btn btn-primary">{{ submitLabel }}</button>
      <button type="button" class="btn" @click="$emit('cancel')">Cancel</button>
    </div>
  </form>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Save' },
})
const emit = defineEmits(['submit', 'cancel'])

const FIELDS = ['firstName', 'lastName', 'email', 'phone', 'address', 'company', 'jobTitle', 'birthday', 'notes']
const form = reactive(Object.fromEntries(FIELDS.map((f) => [f, props.initial[f] ?? ''])))
const errors = reactive({})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.firstName.trim()) errors.firstName = 'First name is required.'
  if (!form.lastName.trim()) errors.lastName = 'Last name is required.'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) {
    document.getElementById(Object.keys(errors)[0])?.focus()
    return
  }
  emit('submit', { ...form })
}
</script>
