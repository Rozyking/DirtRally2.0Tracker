<script>
/**
 * Pill tabs for switching between event groups, each with a count badge.
 */
export default {
  name: 'EventCategoryTabs',
  props: {
    /** The selected option's value. */
    modelValue: { type: String, required: true },
    /** @type {{ value: string, label: string, icon: string, count: number }[]} */
    options: { type: Array, required: true }
  },
  emits: ['update:modelValue']
}
</script>

<template>
  <ul class="nav nav-pills nav-fill mb-3" role="tablist" aria-label="Event groups">
    <li v-for="option in options" :key="option.value" class="nav-item" role="presentation">
      <button type="button" class="nav-link" :class="{ active: option.value === modelValue }" role="tab"
        :aria-selected="option.value === modelValue" @click="$emit('update:modelValue', option.value)">
        <i :class="'bi bi-' + option.icon" class="me-1"></i>{{ option.label }}
        <span class="badge rounded-pill ms-1" :class="option.value === modelValue ? 'text-bg-light' : 'text-bg-secondary'">{{ option.count }}</span>
      </button>
    </li>
  </ul>
</template>