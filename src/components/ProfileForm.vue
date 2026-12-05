<script>
import CountrySelect from './CountrySelect.vue'
import CarSelect from './CarSelect.vue'
import StatCard from './StatCard.vue'
import { rankOptions } from '@/data/options'

/**
 * Display name, defaults, theme, totals, Save and Log out.
 * Edits a local copy of the profile; nothing changes until Save is clicked.
 */
export default {
  name: 'ProfileForm',
  components: { CountrySelect, CarSelect, StatCard },
  props: {
    /** @type {import('@/models/UserProfile').UserProfile} */
    profile: { type: Object, required: true },
    countries: { type: Array, required: true },
    carGroups: { type: Array, required: true },
    eventCount: { type: Number, default: 0 },
    resultCount: { type: Number, default: 0 },
    loading: { type: Boolean, default: false },
    error: { type: String, default: '' }
  },
  emits: ['save', 'logout'],
  data() {
    return {
      // null = nothing chosen (the selects use null for their placeholder option)
      form: {
        displayName: this.profile.displayName,
        favoriteCar: this.profile.favoriteCar || null,
        defaultRank: this.profile.defaultRank || null,
        defaultCountry: this.profile.defaultCountry || null,
        theme: this.profile.theme || 'light'
      },
      errors: {},
      rankOptions
    }
  },
  methods: {
    /** @returns {boolean} True when the form can be saved. */
    validate() {
      const errors = {}
      if (!this.form.displayName.trim()) errors.displayName = 'Enter a display name.'
      this.errors = errors
      return Object.keys(errors).length === 0
    },

    /** Emits only the editable fields; empty choices are saved as ''. */
    save() {
      if (!this.validate()) return
      this.$emit('save', {
        displayName: this.form.displayName.trim(),
        favoriteCar: this.form.favoriteCar ?? '',
        defaultRank: this.form.defaultRank ?? '',
        defaultCountry: this.form.defaultCountry ?? '',
        theme: this.form.theme
      })
    }
  }
}
</script>

<template>
  <form novalidate @submit.prevent="save">
    <div class="d-flex align-items-center gap-3 mb-4">
      <span class="avatar-lg" aria-hidden="true">{{ profile.initials }}</span>
      <div>
        <div class="fw-semibold">{{ profile.displayName || 'Your name' }}</div>
        <div class="small text-body-secondary">{{ profile.email }}</div>
      </div>
    </div>

    <div v-if="error" class="alert alert-danger py-2" role="alert">{{ error }}</div>

    <div class="form-floating mb-3">
      <input id="profileName" v-model="form.displayName" class="form-control" placeholder="Display name"
        :class="{ 'is-invalid': errors.displayName }">
      <label for="profileName">Display name</label>
      <div class="invalid-feedback">{{ errors.displayName }}</div>
    </div>

    <p class="small text-body-secondary mb-2">Defaults pre-fill your event and result forms.</p>

    <car-select id="profileCar" v-model="form.favoriteCar" :car-groups="carGroups" label="Favorite car"
      class="mb-3" />

    <div class="row mb-3">
      <div class="col-6">
        <div class="form-floating">
          <select id="profileRank" v-model="form.defaultRank" class="form-select form-select-sm h-100 fs-6">
            <option :value="null">No default</option>
            <option v-for="rank in rankOptions" :key="rank.value" :value="rank.value">{{ rank.label }}</option>
          </select>
          <label for="profileRank">Default rank</label>
        </div>
      </div>
      <div class="col-6">
        <country-select id="profileCountry" v-model="form.defaultCountry" :countries="countries"
          label="Default country" placeholder="No default" allow-clear />
      </div>
    </div>

    <div class="d-flex align-items-center justify-content-between mb-3">
      <span id="themeLabel">Theme</span>
      <div class="btn-group" role="group" aria-labelledby="themeLabel">
        <input id="profileThemeLight" v-model="form.theme" type="radio" class="btn-check" value="light"
          autocomplete="off">
        <label class="btn btn-outline-secondary" for="profileThemeLight">Light</label>
        <input id="profileThemeDark" v-model="form.theme" type="radio" class="btn-check" value="dark"
          autocomplete="off">
        <label class="btn btn-outline-secondary" for="profileThemeDark">Dark</label>
      </div>
    </div>

    <div class="row g-3 mb-4">
      <div class="col-6"><stat-card label="Events" :value="String(eventCount)" /></div>
      <div class="col-6"><stat-card label="Results" :value="String(resultCount)" /></div>
    </div>

    <div class="d-flex gap-2">
      <button type="submit" class="btn btn-custom flex-grow-1" :disabled="loading">
        <span v-if="loading" class="spinner-border spinner-border-sm me-1"></span>
        Save changes
      </button>
      <button type="button" class="btn btn-outline-secondary" @click="$emit('logout')">
        <i class="bi bi-box-arrow-right me-1"></i>Log out
      </button>
    </div>
  </form>
</template>

<style scoped>
.avatar-lg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background-color: var(--brand-primary);
  color: #fff;
  font-size: 1.25rem;
  font-weight: 600;
}
</style>