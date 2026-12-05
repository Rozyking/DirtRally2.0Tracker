<script>
/**
 * One number with a small label. Used for the Profile totals now and the
 * Stage Times stats row (best / average / latest / runs) later.
 */
export default {
  name: 'StatCard',
  props: {
    label: { type: String, required: true },
    /** Pass a string, e.g. String(count), so formatted times work too. */
    value: { type: String, required: true },
    hint: { type: String, default: '' }
  },
  emits: []
}
</script>

<template>
  <div class="stat-card card h-100">
    <div class="card-body py-2">
      <div class="small text-uppercase text-body-secondary">{{ label }}</div>
      <div class="fs-4 fw-semibold">{{ value }}</div>
      <div v-if="hint" class="small text-body-secondary">{{ hint }}</div>
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  border-left: 4px solid var(--brand-primary-dark);
}
</style>