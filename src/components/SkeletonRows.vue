<script>
/** Bootstrap placeholder rows shown while Firestore loads. */
export default {
  name: 'SkeletonRows',
  props: {
    rows: { type: Number, default: 3 },
    loading: { type: Boolean, default: false },
  },
}
</script>

<template>
  <div v-if="loading" class="placeholder-glow" aria-busy="true">
    <div v-for="n in rows" :key="n" class="mb-2">
      <span class="placeholder col-12 py-3 rounded"></span>
    </div>
  </div>
  <slot v-else />
</template>