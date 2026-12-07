<script>
/**
 * A friendly message instead of a blank area. Put the call-to-action button in the default slot.
 */
export default {
  name: 'EmptyState',
  props: {
    message: { type: String, required: true },
    /** Bootstrap Icons name, e.g. "flag". */
    icon: { type: String, default: 'inbox' }
  },
  emits: []
}
</script>

<template>
  <div class="text-center text-body-secondary py-5">
    <i :class="'bi bi-' + icon" class="display-5 d-block mb-2"></i>
    <p class="mb-3">{{ message }}</p>
    <slot />
  </div>
</template>