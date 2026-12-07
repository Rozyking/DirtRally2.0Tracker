<script>
/**
 * Chips that filter results by weather/time conditions. Works with v-model.
 */
export default {
  name: 'ConditionFilter',
  props: {
    modelValue: { type: String, default: 'all' },
    /** @type {{ value: string, label: string }[]} */
    options: { type: Array, required: true }
  },
  emits: ['update:modelValue']
}
</script>

<template>
  <div class="d-flex flex-wrap gap-1" role="group" aria-label="Filter by conditions">
    <button v-for="option in options" :key="option.value" type="button" class="btn btn-sm"
      :class="option.value === modelValue ? 'btn-custom' : 'btn-outline-secondary'"
      :aria-pressed="option.value === modelValue" @click="$emit('update:modelValue', option.value)">
      {{ option.label }}
    </button>
  </div>
</template>